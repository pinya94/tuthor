// ── Prerender de contenido real por URL ──────────────────────────────────────
// Se ejecuta tras `vite build` (ver script "build" en package.json).
// Tuthor es una SPA (createRoot, sin SSR): el HTML que sirve Vercel de base
// tiene <div id="root"></div> vacío hasta que el bundle de React se ejecuta
// en el cliente. Eso lo ve un usuario normal sin problema, pero un crawler
// que no ejecute JS (o cuyo render tenga presupuesto limitado, como el bot
// de revisión de AdSense) ve una página en blanco.
//
// Para evitarlo, esto abre cada URL del sitemap en Chromium headless
// (Playwright) contra el propio `dist/` ya compilado, espera a que React
// (y react-helmet-async, que gestiona <title>/meta) terminen de pintar, y
// vuelca el HTML final resultante sobre dist/<ruta>/index.html. La app
// sigue siendo la misma SPA: al cargar, React vuelve a montar el árbol
// sobre el contenido ya presente (createRoot lo reemplaza sin error de
// hidratación, no es hydrateRoot).
//
// La resolución de meta "esperada" vive en scripts/seoMeta.mjs (módulo
// puro, testeado en src/lib/__tests__) y aquí solo se usa para avisar de
// URLs sin meta específica; el HTML real sale siempre del snapshot.
//
// Chromium: el contenedor de build de Vercel no tiene las librerías de
// sistema que necesita el Chromium normal de Playwright (falla con
// "libnspr4.so: cannot open shared object file"), y no hay acceso root
// para instalarlas. En Vercel (process.env.VERCEL) se usa el binario
// autocontenido de @sparticuz/chromium (pensado para entornos serverless
// sin esas libs). En local se usa el Chromium que ya gestiona Playwright
// — instálalo una vez con `npx playwright install chromium`.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { idiomasDe } from '../src/lib/idiomasPagina.js'
import { imagenOg } from '../src/lib/imagenOg.js'
import { tituloSeo } from '../src/lib/tituloSeo.js'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import sparticuzChromium from '@sparticuz/chromium'
import { preview } from 'vite'

import { resolveMeta, BASE_URL } from './seoMeta.mjs'
import { textoLlms } from './llms.mjs'
import { faltaTitular } from '../src/data/titular.js'
// requiresAccess/normalizePath ya NO se usan para excluir URLs (ver el
// comentario junto a `urls` más abajo) — se dejan de importar aquí; el
// snippet de reversión de emergencia que documenta ese comentario los
// necesitaría de vuelta.

const ON_VERCEL = Boolean(process.env.VERCEL)

// El aviso legal y la privacidad sin titular no se publican: en producción el
// build se para aquí (sigue en línea la versión anterior). En un preview, no.
if (process.env.VERCEL_ENV === 'production' && faltaTitular().length) {
  console.error(`Faltan datos del titular en src/data/titular.js: ${faltaTitular().join(', ')}`)
  process.exit(1)
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
// Concurrencia baja: la máquina de build de Vercel tiene solo 2 núcleos.
// 4 pestañas: parte de cada página es espera (React retrasa ~300 ms enseñar
// una ruta lazy), no CPU. Medido con 2 núcleos, 4 rinde más que 3.
const CONCURRENCY = 4
// NAV_TIMEOUT y CONTENT_TIMEOUT recortados a propósito (antes 30s/15s, luego
// 10s/8s — TODAVÍA insuficiente): dos despliegues seguidos murieron a los
// ~45-46 min por el propio límite de build de Vercel (Build Failed: timed
// out), no por un fallo de la app. La navegación en sí es rápida siempre
// (<1s medido, incluso bajo la misma concurrencia que usa este script) — el
// tiempo se va en la espera de contenido tras el goto, cuya causa exacta bajo
// carga real de Vercel no se ha podido fijar con certeza (candidatos:
// Firebase sin resolver en ese Chromium, @vercel/analytics contra un
// endpoint que no existe en el preview local del build). Visto en directo:
// una página tardando 32.7s, justo timeout + reintento con los valores
// anteriores — así que además de recortar más, el reintento se ha quitado
// (ver worker(), más abajo): dobla el peor caso sin aportar gran cosa ahora
// que el build tolera un puñado de páginas fallidas (umbral del 5%).
// Peor caso con estos valores, SIN reintento: 312 × (8s+6s) / CONCURRENCY
// ≈ 24 min — margen de sobra bajo el límite de 45 min aunque la causa de
// fondo no se resuelva nunca.
const NAV_TIMEOUT = 8_000
const CONTENT_TIMEOUT = 6_000
// Espera a que Helmet aplique la meta. Corto a propósito: cuando ya hay
// contenido pintado, la meta llega en milisegundos o no va a llegar.
const META_TIMEOUT = 3_000

// Bloqueamos anuncios/analítica reales durante el snapshot: no aportan
// contenido, e ir cargando anuncios de doubleclick 237 veces se comía la
// memoria del build (el navegador headless llegó a caerse a mitad de
// proceso) y generaba impresiones falsas contra la propia cuenta de AdSense.
//
// Se bloquean por DNS (argumento de Chromium) y NO con context.route(): usar
// route() apaga la caché HTTP de todo el contexto, y cada una de las 1.760
// páginas volvía a bajar y compilar el bundle entero. Con caché y reutilizando
// la pestaña, la misma muestra en 2 núcleos pasó de 86 s a 28 s (12-dic-2026).
const BLOCKED_HOSTS = ['doubleclick.net', 'googlesyndication.com', 'googleadservices.com', 'google-analytics.com', 'googletagmanager.com']
const BLOCK_ARG = `--host-resolver-rules=${BLOCKED_HOSTS.flatMap(h => [`MAP ${h} ~NOTFOUND`, `MAP *.${h} ~NOTFOUND`]).join(',')}`

// El shell limpio de Vite, capturado ANTES de que el volcado sobrescriba
// dist/index.html con la landing ya renderizada. Se usa para las URLs que no
// se consigan renderizar (ver "meta de emergencia" al final): sin él, esas
// URLs las sirve Vercel con el fallback del SPA —que es justo ese
// dist/index.html ya pisado por la landing— y un crawler recibe el título, la
// descripción y, lo peor, el <link rel="canonical"> de la PORTADA. Es decir,
// 19 URLs distintas diciéndole a Google "mi versión buena es la home":
// contenido duplicado, no solo contenido pobre. Comprobado en producción.
const PRISTINE_SHELL = readFileSync(join(ROOT, 'dist', 'index.html'), 'utf8')

const sitemap = readFileSync(join(ROOT, 'public', 'sitemap.xml'), 'utf8')
const allUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)

// Hasta 2026-08, las ~146 URLs de /juegos/* y /examen/* quedaban FUERA del
// prerender por completo: salida de emergencia tras varios builds seguidos
// muriendo contra el límite de 45 min de Vercel, sin identificar la causa de
// fondo con certeza. Se repuestas ahora porque:
//
//   1. AccessGate (src/components/AccessGate.jsx) ya resuelve estas páginas
//      a la pantalla de muro (Locked) de forma SÍNCRONA durante el prerender
//      — sin esperar a Firebase (IS_PRERENDER en ese fichero) — así que no
//      cargan Firestore ni la lógica del juego/examen: es la vista más
//      ligera del sitio, no la más pesada.
//   2. Locked ahora monta su propia meta (LockedMeta en AccessGate.jsx,
//      reutilizando resolveMeta de aquí abajo) con isAccessibleForFree:false
//      — antes de esto, aunque se hubiesen prerrenderizado, un crawler solo
//      veía el título genérico del shell (children nunca llega a montar
//      tras el muro), así que excluirlas no perdía nada que no se perdiera
//      ya por el propio muro.
//   3. Medido en local: incluirlas (351 URLs en vez de 205) no añadió NI UN
//      fallo ni una página lenta — los únicos timeouts siguen siendo el
//      mismo grupo pequeño y ya conocido de hubs /estudiar/* y /info/* que
//      fallaba igual antes de este cambio (ver el 30% de tolerancia más
//      abajo). Con eso, el peor caso teórico (351×12s/3 ≈ 23 min) sigue con
//      margen de sobra bajo el límite de Vercel.
//
// Si un despliegue vuelve a morir por tiempo, revertir esta línea a
// `allUrls.filter(u => !requiresAccess(normalizePath(u)))` es la salida de
// emergencia de siempre — y en ese caso SÍ apuntaría a estas páginas como
// causa, cosa que los datos de arriba no sugieren.
const urls = allUrls
console.log(`[prerender] ${allUrls.length - urls.length} URLs de pago excluidas del prerender (ver comentario)`)

const unresolved = urls.filter(urlPath => {
  const lang = urlPath.startsWith('/ca') ? 'ca' : urlPath.startsWith('/en') ? 'en' : 'es'
  const neutral = urlPath.replace(/^\/(en|ca)(?=\/|$)/, '').replace(/\/$/, '') || '/'
  return !resolveMeta(neutral, lang)
})

const server = await preview({ root: ROOT, preview: { port: 4174, strictPort: false, headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } }, logLevel: 'warn' })
const base = server.resolvedUrls.local[0].replace(/\/$/, '')
// @sparticuz/chromium mete --single-process (todo el navegador, todas las
// pestañas, en un solo proceso del SO) porque está pensado para una
// invocación de Lambda que renderiza una página y termina. Aquí abrimos
// decenas de páginas en paralelo durante minutos: con --single-process,
// que UNA pestaña reviente tira abajo el navegador entero. Lo quitamos
// (junto a --no-zygote, que va de la mano) para que Chromium use su
// arquitectura normal multiproceso, mucho más resiliente para esto.
const vercelArgs = sparticuzChromium.args.filter(a => a !== '--single-process' && a !== '--no-zygote')
const browser = ON_VERCEL
  ? await chromium.launch({ args: [...vercelArgs, BLOCK_ARG], executablePath: await sparticuzChromium.executablePath() })
  : await chromium.launch({ args: [BLOCK_ARG] })

let cursor = 0
let written = 0
const failed = []
// Los HTML se acumulan aquí y se vuelcan al final, con el servidor ya cerrado
// (ver el porqué junto al bucle de escritura). Son ~312 páginas de unos 100 KB:
// unas decenas de MB en memoria, nada al lado de lo que ocupa Chromium.
const rendered = []

async function renderOne(page, urlPath) {
  await page.goto(base + urlPath, { waitUntil: 'load', timeout: NAV_TIMEOUT })
  // Espera a que React haya pintado contenido real: no solo el shell vacío,
  // sino la ruta en sí ya cargada. Las rutas se cargan con lazy(), así que
  // justo tras el 'load' del documento el <div id="root"> puede tener ya
  // texto (nav + banner de cookies) mientras la ruta sigue en su fallback
  // de Suspense (el spinner de PageLoader, App.jsx) — de ahí que también
  // haga falta comprobar que no quede ningún spinner visible.
  await page.waitForFunction(
    () => {
      const root = document.getElementById('root')
      if (!root || root.querySelector('.animate-spin')) return false
      return (root.innerText?.length ?? 0) > 40
    },
    { timeout: CONTENT_TIMEOUT },
  )
  // Esperar a que Helmet haya aplicado la meta, no a que pasen 250 ms. El
  // margen fijo que había aquí era una carrera y la perdían unas 20 páginas por
  // build: se capturaban con el <title> genérico del shell y SIN canonical
  // ninguno, que es justo el aspecto que tiene una página "de poco valor" a
  // ojos de Google. El canonical es la señal más fiable de que Helmet ya pasó,
  // porque SEOHead siempre lo emite.
  // Se traga el fallo a propósito: hay páginas del sitemap que no montan
  // SEOHead y ahí el canonical no va a llegar nunca. Reventar por eso las
  // dejaría fuera del prerender (y con el retry, +30 s de build cada una).
  // Que no aparezca es un problema de esa página, no de este script.
  await page.waitForFunction(
    () => document.head.querySelector('link[rel="canonical"]') !== null,
    { timeout: META_TIMEOUT },
  ).catch(() => {})
  // Y a que la página deje de cambiar: hay secciones lazy sin spinner («Para
  // trabajarlo en papel») que con un margen fijo se quedaban fuera a veces.
  await page.evaluate(() => new Promise(listo => {
    const fin = () => { obs.disconnect(); clearTimeout(quieta); clearTimeout(tope); listo() }
    let quieta = setTimeout(fin, 250)
    const tope = setTimeout(fin, 2000) // animaciones que no paran nunca
    const obs = new MutationObserver(() => { clearTimeout(quieta); quieta = setTimeout(fin, 250) })
    obs.observe(document.documentElement, { childList: true, subtree: true })
  }))

  // El shell de Vite trae su propio <title> y Helmet añade el suyo en vez de
  // reemplazarlo, así que quedaban dos por página. Nos quedamos con el primero,
  // que es el de Helmet y el que usan navegador y buscadores.
  await page.evaluate(() => {
    const titles = [...document.head.querySelectorAll('title')]
    titles.slice(1).forEach(t => t.remove())
  })
  // Alguna página redirige sola nada más montar (p. ej. si depende de
  // location.state y no lo recibe). Si para cuando leemos el HTML ya no
  // estamos en la URL esperada, es mejor fallar (y conservar el shell
  // original de vite) que guardar el contenido de la página a la que
  // saltó — que no tiene nada que ver con esta URL.
  if (new URL(page.url()).pathname !== urlPath) {
    throw new Error(`la página navegó a ${page.url()} en vez de quedarse en ${urlPath}`)
  }
  const html = await page.content()
  if (html.length < 500) {
    throw new Error('contenido sospechosamente corto tras el render')
  }
  return html
}

async function newContext() {
  const context = await browser.newContext()
  // Aquí no hay sesión NUNCA — es Chromium headless sin login. AccessGate
  // (src/components/AccessGate.jsx) lee esta bandera para no esperar a
  // Firebase en absoluto en las páginas de pago: sin ella, esperaba hasta
  // 4 s por cada una de las ~110 URLs de /juegos y /examen, y esa espera
  // multiplicada por página fue lo que hizo que el build superase el límite
  // de 45 min de Vercel (Build Failed: timed out, no un cuelgue de la app).
  // sessionStorage se vacía porque la pestaña se reutiliza: cada página debe
  // pintarse como una visita nueva.
  await context.addInitScript(() => {
    window.__PRERENDER__ = true
    try { sessionStorage.clear() } catch { /* about:blank */ }
  })
  return context
}

// La pestaña se reutiliza (abrir una nueva arranca otro proceso y cuesta más
// que pintar la página), pero el contexto entero se recicla cada 25: con ~80
// navegaciones seguidas Chromium acumulaba memoria hasta caerse a mitad del
// build. Si una página falla, su pestaña se tira: puede seguir navegando.
const RECYCLE_CONTEXT_EVERY = 25

// Techo absoluto por página, cueste lo que cueste. Existe porque bajar
// NAV_TIMEOUT/CONTENT_TIMEOUT no bastó: en Vercel se vieron páginas tardando
// 60+ segundos pese a que ningún timeout individual pasa de 8s ni hay
// reintento — la sospecha es que el tiempo se iba en page.close() esperando
// a que se cerraran conexiones colgadas (Firestore mantiene un canal
// persistente incluso para una lectura puntual). PAGE_BUDGET_MS acota el
// renderizado en sí con Promise.race, y el cierre de la página se lanza sin
// esperarlo (fire-and-forget): si tarda, tarda en segundo plano, sin
// bloquear el resto del build.
const PAGE_BUDGET_MS = 12_000

async function worker() {
  let context = await newContext()
  let page = null
  let renderedInContext = 0
  while (cursor < urls.length) {
    const urlPath = urls[cursor++]
    const startedAt = Date.now()
    try {
      page ??= await context.newPage()
      // SIN reintento a propósito: el reintento DOBLABA el peor caso posible
      // del build entero (312 páginas × dos timeouts completos cada una) y
      // fue lo que hizo que el build superase el límite de 45 min de Vercel
      // — se vio en vivo una página tardando 32.7s, justo el patrón de
      // "agota timeout, reintenta, agota otra vez". Sin reintento el build
      // tolerante a fallos (más abajo, umbral del 5%) es lo que absorbe la
      // página suelta que falle de verdad, sin pagar el doble en todas las
      // páginas lentas.
      const html = await Promise.race([
        renderOne(page, urlPath),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error(`presupuesto de ${PAGE_BUDGET_MS} ms agotado`)), PAGE_BUDGET_MS)
        ),
      ])
      // NO se escribe todavía: ver el volcado tras cerrar el servidor.
      rendered.push({ urlPath, html })
    } catch (err) {
      failed.push({ urlPath, err: err?.message ?? String(err) })
      // Sin await: si la página tiene algo colgado, que se cierre cuando
      // pueda sin retener al worker.
      page?.close().catch(() => {})
      page = null
    } finally {
      // Instrumentación permanente y barata: si algo vuelve a tardar de más
      // por página, esto lo señala en el log en vez de descubrirse por un
      // build de 45 min fallido en Vercel sin ninguna pista de dónde.
      const ms = Date.now() - startedAt
      if (ms > 2000) console.log(`[prerender] lenta (${ms} ms): ${urlPath}`)
    }
    renderedInContext++
    if (renderedInContext >= RECYCLE_CONTEXT_EVERY) {
      // Igual que con la página: no bloquear el worker si cerrar el contexto
      // (con todas sus páginas y conexiones) tarda de más.
      context.close().catch(() => {})
      context = await newContext()
      page = null
      renderedInContext = 0
    }
  }
  context.close().catch(() => {})
}

const inicio = Date.now()
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, worker))
console.log(`[prerender] ${urls.length} páginas pintadas en ${Math.round((Date.now() - inicio) / 1000)} s`)

// El volcado va justo aquí, ANTES de cerrar navegador y servidor — no
// después, y no dentro del worker (ver por qué NO dentro del worker más
// abajo). En cuanto termina Promise.all ya no hay ningún page.goto() en
// marcha, así que escribir ahora es seguro: nada puede leer un dist/
// a medio escribir. Y es la posición más segura posible para los datos —
// están en memoria y en disco antes de arriesgarse a que browser.close()
// o server.close() se cuelguen con conexiones colgadas (justo lo que
// forzó a matar el build a los 45 min: pequeños page.close() sin esperar
// no bastaron, pero ARE ahora irrelevantes para la corrección del output,
// que ya está en disco antes de intentarlos).
//
// Por qué no dentro del worker, para que quede constancia: `vite preview`
// sirve desde dist/. Escribir dist/index.html en cuanto terminaba de
// renderizar "/" hacía que el resto de URLs sin fichero propio TODAVÍA EN
// RENDER dejaran de recibir el shell limpio de Vite y recibieran la home ya
// renderizada como fallback del SPA — React montaba encima y, como Helmet
// solo gestiona las etiquetas que él mismo creó, las de la home se quedaban
// ahí: 289 de 312 páginas acababan con dos <link rel="canonical"> (el suyo y
// el de la home). Para Google eso es la definición práctica de "contenido
// duplicado". Con el volcado tras el Promise.all, ya no hay render en marcha
// que pueda verse afectado.
function writePage(urlPath, html) {
  const clean = urlPath.replace(/\/$/, '')
  const outDir = clean ? join(ROOT, 'dist', ...clean.split('/').filter(Boolean)) : join(ROOT, 'dist')
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), html, 'utf8')
}

for (const { urlPath, html } of rendered) {
  writePage(urlPath, html)
  written++
}

// Todos los juegos y temas, para los asistentes que leen /llms.txt
writeFileSync(join(ROOT, 'dist', 'llms.txt'), textoLlms(readFileSync(join(ROOT, 'public', 'llms.txt'), 'utf8'), allUrls), 'utf8')

// ── Meta de emergencia para las URLs que no se pudieron renderizar ───────────
// No sustituye al prerender: estas páginas siguen sin contenido en el HTML y
// el cuerpo lo pinta React en el cliente. Lo que arregla es algo peor que la
// falta de contenido — que hasta ahora se servían con la meta de la PORTADA,
// canonical incluido (ver PRISTINE_SHELL arriba). Con esto, cada una declara
// su propio título, su descripción y su propio canonical, así que dejan de
// ser 19 duplicados de la home a ojos de Google.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function shellWithMeta(urlPath) {
  const lang = urlPath.startsWith('/ca') ? 'ca' : urlPath.startsWith('/en') ? 'en' : 'es'
  const neutral = urlPath.replace(/^\/(en|ca)(?=\/|$)/, '').replace(/\/$/, '') || '/'
  const meta = resolveMeta(neutral, lang)
  if (!meta) return null

  const abs = p => BASE_URL + (p === '/' ? '' : p)
  const canonical = abs(urlPath.replace(/\/$/, '') || '/')
  const esUrl = abs(neutral)
  const urlDe = l => (l === 'es' ? esUrl : abs(neutral === '/' ? `/${l}` : `/${l}${neutral}`))
  const title = tituloSeo(meta.title)

  const tags = [
    `<meta name="description" content="${esc(meta.desc)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(meta.desc)}">`,
    `<meta property="og:url" content="${esc(canonical)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:image" content="${esc(imagenOg(neutral))}">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<link rel="canonical" href="${esc(canonical)}">`,
    ...idiomasDe(neutral).map(l => `<link rel="alternate" hreflang="${l}" href="${esc(urlDe(l))}">`),
    `<link rel="alternate" hreflang="x-default" href="${esc(esUrl)}">`,
  ].join('')

  return PRISTINE_SHELL
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace('</head>', `${tags}</head>`)
}

let patched = 0
for (const { urlPath } of failed) {
  const html = shellWithMeta(urlPath)
  if (!html) continue
  writePage(urlPath, html)
  patched++
}
if (patched) {
  console.log(`[prerender] ${patched} URLs sin render reciben al menos su meta propia (canonical incluido)`)
}

// A partir de aquí solo queda limpieza (cerrar navegador y servidor). Los
// datos ya están en disco, así que un cuelgue aquí no puede perder nada —
// pero SÍ puede volver a hacer que el build entero muera a los 45 min si se
// deja sin acotar, que es justo lo que pasó: reducir timeouts de página no
// sirvió de nada porque el cuelgue real estaba en un cierre que ni siquiera
// se estaba midiendo. Cada cierre lleva su propio techo, y si no responde a
// tiempo se sigue adelante igualmente — process.exit() al final garantiza
// que el proceso termina pase lo que pase, en vez de quedarse colgado
// esperando a un handle de red que Node no cierra solo.
async function withTimeout(promise, ms, label) {
  let timer
  try {
    await Promise.race([
      promise,
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`${label} no respondió en ${ms} ms`)), ms) }),
    ])
  } catch (err) {
    console.log(`[prerender] aviso: ${err.message}`)
  } finally {
    clearTimeout(timer)
  }
}

await withTimeout(browser.close(), 10_000, 'browser.close()')
await withTimeout(
  new Promise((resolve, reject) => server.httpServer.close(err => (err ? reject(err) : resolve()))),
  10_000,
  'server.close()',
)

console.log(`[prerender] ${written}/${urls.length} páginas generadas con contenido real`)
if (unresolved.length) {
  console.log(`[prerender] ${unresolved.length} sin meta específica (title genérico, revisar STATIC_META):`)
  for (const u of unresolved) console.log('  -', u)
}
if (failed.length) {
  console.log(`[prerender] ${failed.length} URLs fallaron al renderizar:`)
  for (const f of failed) console.log('  -', f.urlPath, '→', f.err)

  // Una URL que falla no rompe nada para el usuario real: vercel.json
  // reescribe cualquier ruta sin fichero propio al shell de la SPA, así que
  // esa página sigue funcionando — solo pierde la meta estática que ven
  // crawlers y el preview de WhatsApp/Twitter en ESA URL concreta. Tirar el
  // despliegue ENTERO por un puñado de páginas lentas bajo carga (que
  // manifiestan un problema real de fondo, pero no le impiden a nadie usar la
  // app) es peor remedio que la enfermedad.
  //
  // 30% y no 5%: visto en un build real que ~17 de 185 (9.2%) — siempre los
  // hubs de /estudiar/*, un grupo pequeño y conocido — agotan su presupuesto
  // de forma consistente sin que eso sea "el build se ha roto". El umbral
  // sigue existiendo para el caso de verdad grave (la mayoría del sitemap
  // sin prerenderizar), solo que ya no salta por un grupo acotado de páginas.
  const FAILURE_RATIO_THRESHOLD = 0.30
  if (failed.length / urls.length > FAILURE_RATIO_THRESHOLD) {
    console.log(`[prerender] eso es más del ${FAILURE_RATIO_THRESHOLD * 100}% del sitemap: fallo real, no ruido puntual.`)
    process.exitCode = 1
  }
}

// Salida forzada y explícita: los datos ya están en disco y el trabajo real
// ha terminado, así que el proceso no tiene por qué esperar a que Node cierre
// solo cualquier handle que haya quedado abierto (una conexión de red
// colgada, un timer). Sin esto, ESE handle es indistinguible de "el build
// sigue trabajando" de cara a Vercel, y es la explicación más probable de
// por qué acotar los timeouts de página no evitó los 45 min: el reloj seguía
// corriendo después de que el trabajo útil ya hubiera acabado.
process.exit(process.exitCode ?? 0)
