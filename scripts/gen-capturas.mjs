// Capturas reales de cada juego para sus fichas y temas de estudio:
//   public/capturas/<idioma>/juego-<slug>.webp  y  src/data/capturas.js
//
// NO va en el build. A mano, con el servidor de desarrollo abierto, cuando hay
// un juego nuevo o cambia mucho uno:
//   node scripts/gen-capturas.mjs [slug,slug]
// Firebase y la analítica van bloqueados: no apunta partidas ni visitas.
import fs from 'node:fs'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { FICHAS_ES, FICHAS_EN, FICHAS_CA } from '../src/data/infoJuegosFichas.js'

const BASE = process.env.BASE ?? 'http://localhost:5173'
const W = 390, CAB = 64, H = 560
const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')
const fichas = [...sitemap.matchAll(/<loc>https:\/\/www\.tuthor\.es(?:\/(en|ca))?\/info\/juegos\/([\w-]+)<\/loc>/g)].map(m => [m[1] ?? 'es', m[2]])
const pedidos = process.argv[2] ? process.argv[2].split(',') : null
const idiomas = process.argv[3]?.split(',') ?? ['es', 'en', 'ca']
const cola = fichas.filter(([l, s]) => idiomas.includes(l) && (!pedidos || pedidos.includes(s)))
const EMPEZAR = /^\W*(Empezar|Jugar|Encender|Comenzar|Nacer|Ver mi partitura|En el restaurante|Reacciona|Start|Play|Turn on|Switch on|Begin|Be born|See my|At the restaurant|React|Començar|Comença|Encendre|Engegar|Néixer|Neix|Veure la meva|Al restaurant)/i
const fallos = []
const b = await chromium.launch()

async function una(l, slug) {
  const k = await b.newContext({ viewport: { width: W, height: CAB + H }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, locale: l === 'en' ? 'en-GB' : `${l}-ES` })
  await k.route(u => /googleapis|google-analytics|googletagmanager|firebaseapp|firebaseio/.test(u.hostname) || u.pathname.startsWith('/_vercel'), r => r.abort())
  const p = await k.newPage(); p.setDefaultTimeout(12000)
  try {
    await p.goto(`${BASE}${l === 'es' ? '' : `/${l}`}/juegos/${slug}`, { timeout: 40000 })
    const boton = p.getByRole('button', { name: EMPEZAR }).first()
    await boton.waitFor({ timeout: 25000 })
    const cookies = p.getByRole('button', { name: /Solo necesarias|Only necessary|Només necess|Necessary only/i })
    if (await cookies.count()) await cookies.first().evaluate(x => x.click())
    await boton.click()
    await p.waitForTimeout(1500)
    // Que no quede ninguna ruedecita de carga
    await p.waitForFunction(() => !document.querySelector('.animate-spin'), null, { timeout: 8000 }).catch(() => {})
    // Escape rooms: el personaje habla primero; se le deja terminar
    for (let n = 0; n < 30; n++) {
      const sigue = p.getByText(/^(Saltar escena|Skip scene|Salta l’escena|Pulsa para seguir|Tap to continue|Prem per continuar)/).first()
      if (!await sigue.count()) break
      await sigue.evaluate(x => x.closest('button')?.click() ?? x.click(), null, { timeout: 1000 }).catch(() => {}); await p.waitForTimeout(250)
    }
    await p.evaluate(() => { document.activeElement?.blur?.(); window.scrollTo(0, 0); document.body.scrollTop = 0 })
    await p.waitForTimeout(150)
    // Desde debajo del menú (en el móvil se esconde al jugar) hasta donde llega
    // el juego, sin el hueco vacío de abajo
    const cab = await p.evaluate(() => Math.max(0, ...[...document.querySelectorAll('nav, header')].map(e => e.getBoundingClientRect()).filter(r => r.height && r.top <= 0 && r.width > innerWidth * 0.9).map(r => Math.round(r.bottom))))
    const fin = await p.evaluate(CABECERA => Math.max(...[...document.querySelectorAll('button, p, span, svg, img, input, label, h2')].filter(e => !e.closest('footer, header, nav, [role=dialog]'))
      .map(e => e.getBoundingClientRect()).filter(r => r.width && r.height && r.top > CABECERA && r.top < innerHeight).map(r => r.bottom)), cab)
    const alto = Math.max(330, Math.min(H, Math.ceil(fin) - cab + 16))
    const png = await p.screenshot({ clip: { x: 0, y: cab, width: W, height: alto } })
    fs.mkdirSync(`public/capturas/${l}`, { recursive: true })
    await sharp(png).webp({ quality: 72 }).toFile(`public/capturas/${l}/juego-${slug}.webp`)
  } catch (e) { fallos.push(`${l}/${slug}: ${e.message.split('\n')[0]}`) }
  await k.close()
}
let i = 0
await Promise.all(Array.from({ length: 5 }, async () => { while (i < cola.length) { const c = cola[i++]; await una(...c) } }))
await b.close()

// El índice sale de lo que hay en la carpeta, así que se puede rehacer solo una
const datos = {}
for (const l of ['es', 'en', 'ca']) for (const f of fs.existsSync(`public/capturas/${l}`) ? fs.readdirSync(`public/capturas/${l}`).sort() : []) {
  const { width, height } = await sharp(`public/capturas/${l}/${f}`).metadata()
  const s = f.slice(6, -5), ficha = { es: FICHAS_ES, en: FICHAS_EN, ca: FICHAS_CA }[l][s]
  if (ficha) (datos[s] ??= {})[l] = [Math.round(height * W / width), ficha.titulo, ficha.subtitulo]
}
const filas = Object.keys(datos).sort().filter(s => datos[s].es).map(s => `  '${s}': ${JSON.stringify(datos[s])},`)
fs.writeFileSync('src/data/capturas.js', `// Generado por scripts/gen-capturas.mjs (no editar): [alto a ${W} de ancho, nombre, línea] por idioma.\nexport const ANCHO = ${W}\nexport const CAPTURAS = {\n${filas.join('\n')}\n}\n`)

// Y al mapa del sitio, para Google Imágenes: cada ficha con su captura
let sm = fs.readFileSync('public/sitemap.xml', 'utf8').replace(/<image:image>.*?<\/image:image>/g, '')
if (!sm.includes('xmlns:image')) sm = sm.replace('xmlns:xhtml=', 'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n        xmlns:xhtml=')
sm = sm.replace(/(<loc>https:\/\/www\.tuthor\.es(?:\/(en|ca))?\/info\/juegos\/([^<]+)<\/loc>)/g, (m, loc, l = 'es', slug) =>
  datos[slug]?.[l] ? `${loc}<image:image><image:loc>https://www.tuthor.es/capturas/${l}/juego-${slug}.webp</image:loc></image:image>` : m)
fs.writeFileSync('public/sitemap.xml', sm)

console.log('hechas', cola.length - fallos.length, 'de', cola.length); if (fallos.length) console.log(fallos.join('\n'))
