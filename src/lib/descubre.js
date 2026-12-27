// ── Descubrir Tuthor desde cualquier página ─────────────────────────────────
//
// Casi todo el que llega a Tuthor entra por UNA página concreta (un juego, un
// examen, la ficha de un juego) desde Google, y esa página solo hablaba de sí
// misma: nada decía que el mismo tema tenía examen, resumen u otro juego, ni
// que hay más de cien juegos y exámenes de todas las materias, gratis. Este
// módulo contesta las dos preguntas con los registros, sin listas a mano:
//
//   · relacionados(id)  → ¿de qué tema es esta página y qué más hay de él?
//   · cifrasTuthor(lang) → ¿cuánto hay en Tuthor en ese idioma?
//   · buscarEnTuthor(q) → el buscador: temas y juegos por nombre, por lo que
//     tratan y por como se piden (data/palabrasBuscador.js)
//
// El tema sale del catálogo (topicCatalog vía lib/temario.js): una página es
// de un tema si alguno de sus formatos apunta a ella. Un juego se reconoce
// también por su examen «<slug>-test».
import { construirTemario } from './temario'
import { GAMES, disponibleEn } from './games'
import { EXAMS, examRoute } from './exams'
import { destinoDeTema } from './destinoTema'
import { juegosDelDiaPosibles } from './juegoDelDia'
import { TEMA_DISCIPLINA } from '../data/ciencias'
import { DIAS_SENALADOS } from '../data/diasSenalados'
import { GAMES as CATALOGO } from '../data/constants'
import { CURSOS } from '../data/cursos'
import { JUEGOS_DE_TEMA } from '../data/juegosDeTema'
import { PALABRAS_MATERIA, PALABRAS_TEMA, PALABRAS_JUEGO, PALABRAS_CURSO, PAGINAS_SUELTAS } from '../data/palabrasBuscador'
import { busca, normaliza, preparar } from './buscador'

const CIENCIAS = new Set(['fisica', 'quimica', 'biologia', 'geologia'])
// Las regiones con página de estudio (GeografiaTema).
const GEO_TEMAS = new Set(['europa', 'america', 'asia', 'africa', 'oceania', 'espana', 'eeuu'])

const cache = {}
function temario(lang) {
  if (!cache[lang]) cache[lang] = construirTemario(lang)
  return cache[lang]
}
const tx = (o, lang) => (o && (o[lang] ?? o.es)) || ''

// Páginas de estudio de lengua, inglés y matemáticas (comprobadas contra el
// sitemap en descubre.test.js). Hasta nov-2026 paginaDelTema no las conocía y
// los exámenes y juegos de esos temas no enlazaban a su teoría: «pronombres»,
// la página con más impresiones de Google, solo la enlazaban 4 páginas.
const GRAM = '/estudiar/idiomas/espanol/gramatica/', ORTO = '/estudiar/idiomas/espanol/ortografia/', LIT = '/estudiar/idiomas/espanol/literatura/'
const LENGUA = {
  sustantivos: GRAM + 'sustantivos', verbos: GRAM + 'verbos', adjetivos: GRAM + 'adjetivos', determinantes: GRAM + 'determinantes',
  pronombres: GRAM + 'pronombres', adverbios: GRAM + 'adverbios', nexos: GRAM + 'nexos', morfologia: GRAM + 'morfologia',
  sintaxis: GRAM + 'sintaxis', complementos: GRAM + 'complemento-directo-indirecto', vocabulario: GRAM + 'prefijos-sufijos',
  acentuacion: ORTO + 'acentuacion', bv: ORTO + 'b-y-v', gj: ORTO + 'g-y-j', letras: ORTO + 'h-ll-y-c-z', puntuacion: ORTO + 'puntuacion',
  literatura: LIT + 'generos-literarios', textos: LIT + 'tipos-de-texto', figuras: LIT + 'figuras-literarias',
}
const INGLES = new Set(['adjectives', 'articles', 'can', 'conditionals', 'have-got', 'irregular-verbs', 'modals', 'passive', 'past-simple', 'possessives',
  'present-continuous', 'present-perfect', 'present-simple', 'pronouns', 'question-tags', 'relative-pronouns', 'reported-speech', 'there-is-there-are'])
const MATES = new Set(['algebra', 'cuerpos-geometricos', 'divisibilidad', 'divisiones', 'enteros-racionales', 'estadistica', 'fracciones', 'funciones', 'geometria',
  'multiplicaciones', 'numeros-decimales', 'numeros-romanos', 'porcentajes', 'potencias', 'proporcionalidad', 'sucesiones', 'sumas-restas', 'trigonometria'])

// La página de estudio del tema (resumen y puntos clave), si la tiene.
export function paginaDelTema(materia, tema) {
  if (materia === 'lengua') return LENGUA[tema] ?? null
  if (materia === 'ingles') return INGLES.has(tema) ? `/estudiar/idiomas/ingles/grammar/${tema}` : null
  if (materia === 'matematicas') return MATES.has(tema) ? `/estudiar/matematicas/${tema}` : null
  if (materia === 'economia') return tema === 'finanzas-personales' ? '/estudiar/economia/finanzas-personales' : null
  if (materia === 'historia') return `/estudiar/historia/${tema}`
  if (materia === 'geografia' && GEO_TEMAS.has(tema)) return `/estudiar/geografia/${tema}`
  if (materia === 'geografia' && tema === 'continentes-oceanos') return '/estudiar/geografia/continentes-y-oceanos'
  if (materia === 'biologia' && tema === 'los-sentidos') return '/estudiar/biologia/los-sentidos'
  if (CIENCIAS.has(materia) && TEMA_DISCIPLINA[tema] === materia) return `/estudiar/${materia}/${tema}`
  return null
}

// Los formatos del catálogo de una página de estudio (sin idioma delante).
export function formatosDePagina(ruta, lang = 'es') {
  return temario(lang).flatMap(m => m.temas.filter(t => paginaDelTema(m.id, t.id) === ruta).flatMap(t => t.formatos))
}

// Al revés: el juego propio de una página de estudio (sin idioma delante), o
// null. El primero del tema en el catálogo que se pueda jugar en ese idioma.
export function juegoDePagina(ruta, lang = 'es') {
  for (const m of temario(lang)) for (const t of m.temas) {
    if (paginaDelTema(m.id, t.id) !== ruta) continue
    // El catálogo suele apuntar al examen del juego («fuerza-neta-test»)
    const id = t.formatos.map(x => x.game?.replace(/-test$/, '')).find(x => GAMES[x]?.route?.startsWith('/juegos/') && disponibleEn(x, lang))
    if (id) return { ruta: GAMES[id].route, titulo: tx(GAMES[id].label, lang) }
  }
  return null
}

// El hub de cada materia (lengua e inglés cuelgan de /estudiar/idiomas).
const HUB = { lengua: '/estudiar/idiomas/espanol', ingles: '/estudiar/idiomas/ingles' }
export const hubDeMateria = materia => HUB[materia] || `/estudiar/${materia}`

// A dónde lleva de verdad un formato: al juego o al examen directamente (con su
// tema en la dirección si sale en varios), y si no, al puente
// /examen/<materia>/<tema>/<formato>.
function rutaDirecta(m, t, f) {
  const juego = GAMES[f.game]?.route
  if (juego?.startsWith('/juegos/')) return juego
  const d = destinoDeTema(m.id, t.id, f.id)
  return d && !d.state ? d.ruta : f.ruta
}

// temaId: el tema por el que se entró, si el examen sale en varios
export function relacionados(id, lang = 'es', temaId) {
  if (!id) return null
  const base = id.replace(/-test$/, '')
  const candidatos = new Set([id, `${id}-test`, base])
  let hallado = null, exacto = false
  for (const m of temario(lang)) {
    for (const t of m.temas) {
      const este = t.formatos.some(f => f.game === id)
      if (este ? !exacto || t.id === temaId : !hallado && t.formatos.some(f => candidatos.has(f.game))) hallado = { m, t }
      exacto ||= este
    }
  }
  if (!hallado) return null
  const { m, t } = hallado
  const items = []
  const pagina = paginaDelTema(m.id, t.id)
  if (pagina) items.push({ emoji: '📖', label: tx({ es: 'Resumen del tema', en: 'Topic summary', ca: 'Resum del tema' }, lang), ruta: pagina })
  // Desde un examen «con el juego», el juego mismo.
  if (id !== base && GAMES[base]?.route && disponibleEn(base, lang)) {
    items.push({ emoji: GAMES[base].emoji, label: tx(GAMES[base].label, lang), ruta: GAMES[base].route })
  }
  for (const f of t.formatos) {
    if (f.game === id || (f.game && !disponibleEn(f.game, lang))) continue
    // Desde el juego, su propio examen se presenta como tal, no con el nombre del juego otra vez.
    const label = f.game === `${id}-test` ? tx({ es: 'Examen de este juego (sin reloj)', en: 'This game as a quiz (no timer)', ca: 'Examen d’aquest joc (sense rellotge)' }, lang) : f.label
    items.push({ emoji: f.emoji, label, ruta: rutaDirecta(m, t, f) })
  }
  // Y siempre, la materia entera.
  items.push({ emoji: m.emoji, label: tx({ es: `Todo ${m.label}`, en: `All of ${m.label}`, ca: `Tot ${m.label}` }, lang), ruta: hubDeMateria(m.id) })
  const vistos = new Set()
  const unicos = items.filter(i => i.ruta && !vistos.has(i.ruta) && vistos.add(i.ruta))
  return { tema: t.label, materia: m.label, hub: hubDeMateria(m.id), pagina, items: unicos.slice(0, 7) }
}

// Las páginas de estudio de las que un juego es el primero (juegosDeTema.js)
const PAGINAS_DE_JUEGO = {}
for (const [pagina, slugs] of Object.entries(JUEGOS_DE_TEMA)) (PAGINAS_DE_JUEGO[slugs[0]] ??= []).push(`/estudiar/${pagina}`)

// Todos los temas en los que sale un juego, con su página de estudio si la hay,
// y las páginas de estudio que lo ofrecen el primero (Ángulo Recto, Pitágoras).
export function temasDelJuego(id, lang = 'es') {
  const ids = new Set([id, `${id}-test`])
  const temas = temario(lang).flatMap(m => m.temas.filter(t => t.formatos.some(f => ids.has(f.game)))
    .map(t => ({ tema: t.label, materia: m.label, pagina: paginaDelTema(m.id, t.id) })))
  for (const pagina of PAGINAS_DE_JUEGO[id] ?? []) {
    const e = temas.some(t => t.pagina === pagina) ? null : indice(lang).find(x => x.ruta === pagina)
    if (e && !temas.some(t => t.tema === e.label)) temas.push({ tema: e.label, materia: e.sub, pagina })
  }
  return temas
}

// Cómo se llama el sitio al que lleva un enlace de vuelta: «Todos los juegos»,
// «Álgebra», «Economía»… (dic-2026: había «← Volver» que no decían adónde).
export function nombreDeRuta(ruta, lang = 'es') {
  const r = String(ruta ?? '').replace(/^\/(en|ca)(?=\/|$)/, '').replace(/[?#].*$/, '').replace(/\/$/, '')
  if (r === '/juegos') return tx({ es: 'Todos los juegos', en: 'All games', ca: 'Tots els jocs' }, lang)
  if (r === '/estudiar') return tx({ es: 'Estudiar', en: 'Study', ca: 'Estudiar' }, lang)
  return (r && indice(lang).find(e => e.ruta === r)?.label) || null
}

// El id de la página a partir de la URL: /juegos/<slug> o /examen/<id>.
export function idDeRuta(pathname) {
  const p = pathname.replace(/^\/(en|ca)(?=\/|$)/, '')
  const m = p.match(/^\/(?:juegos|examen|info\/juegos)\/([^/?#]+)$/)
  return m ? m[1] : null
}

export function cifrasTuthor(lang = 'es') {
  return {
    // Juegos DISTINTOS del catálogo, no ids de stats: Acércate o Tuthor Time
    // guardan un id por modo y Cálculo Mental no es un juego de /juegos, así
    // que contar GAMES inflaba la cifra. Es el mismo total que «juegos
    // descubiertos» del perfil.
    // Y los de ese idioma: en inglés no están los que son solo en castellano.
    juegos: juegosDelDiaPosibles(lang).length,
    examenes: Object.keys(EXAMS).filter(id => !EXAMS[id].retired && disponibleEn(id, lang)).length,
    materias: temario(lang).length,
  }
}

// ── Buscador ────────────────────────────────────────────────────────────────
const slugDe = ruta => String(ruta ?? '').split('/').pop()

// `claves`: con qué se encuentra cada cosa, de lo que más pesa a lo que menos.
function indice(lang) {
  const key = `idx-${lang}`
  if (cache[key]) return cache[key]
  const out = []
  const mete = (cosa, ...claves) => out.push({ ...cosa, claves: preparar([cosa.label, ...claves.map(c => c || '')]) })
  const materias = Object.fromEntries(temario(lang).map(m => [m.id, m]))
  const tipoJuego = tx({ es: 'Juego', en: 'Game', ca: 'Joc' }, lang)
  const deJuego = {} // slug → de qué temas es y con qué palabras se piden
  const apunta = (slug, tema, palabras) => { const j = deJuego[slug] ??= { temas: '', palabras: '' }; j.temas += ` ${tema}`; j.palabras += ` ${palabras}` }
  for (const m of temario(lang)) {
    mete({ tipo: 'materia', label: m.label, sub: tx({ es: 'Materia', en: 'Subject', ca: 'Matèria' }, lang), emoji: m.emoji, ruta: hubDeMateria(m.id) }, PALABRAS_MATERIA[m.id])
    for (const t of m.temas) {
      const ruta = paginaDelTema(m.id, t.id) || (t.formatos[0] && rutaDirecta(m, t, t.formatos[0]))
      // Su examen, para quien busca «el examen de <tema>».
      const conExamen = t.formatos.find(f => f.game && EXAMS[f.game])
      const examen = conExamen ? rutaDirecta(m, t, conExamen) : null
      const palabras = PALABRAS_TEMA[`${m.id}/${t.id}`] ?? ''
      // Si no tiene página y lleva a un juego, que se vea a cuál
      const elJuego = Object.values(GAMES).find(g => g.route === ruta)
      if (ruta) mete({ tipo: 'tema', label: t.label, sub: elJuego ? `${tipoJuego} · ${tx(elJuego.label, lang)}` : m.label, emoji: m.emoji, ruta, examen }, `${m.label} ${palabras}`, t.formatos.map(f => f.label || '').join(' '))
      // Y cada formato del tema (29-nov): «ecuaciones» no salía porque el
      // tema se llama «Álgebra»; sus exámenes sí dicen «Ecuaciones de 2.º grado».
      // Un formato solo se encuentra por su propio nombre: si no, «fracciones»
      // sacaría «Teoría (tipo test)» y el resto de formatos del tema.
      for (const f of t.formatos) {
        const juego = GAMES[f.game?.replace(/-test$/, '')]
        if (juego?.route) apunta(slugDe(juego.route), t.label, palabras)
        const rf = rutaDirecta(m, t, f)
        if (!rf || !f.label || (f.game && GAMES[f.game] && !disponibleEn(f.game, lang))) continue
        mete({ tipo: 'tema', formato: true, label: f.label, sub: `${m.label} · ${t.label}`, emoji: f.emoji || m.emoji, ruta: rf })
      }
    }
  }
  for (const [ruta, materia, titulo, palabras, sub] of PAGINAS_SUELTAS) {
    const m = materias[materia]
    mete({ tipo: 'tema', label: tx(titulo, lang), sub: sub ? `${m.label} · ${tx(sub, lang)}` : m.label, emoji: m.emoji, ruta }, `${m.label} ${palabras}`)
    for (const slug of JUEGOS_DE_TEMA[ruta.replace('/estudiar/', '')] ?? []) apunta(slug, tx(titulo, lang), palabras)
  }
  for (const g of Object.values(GAMES)) {
    if (!g.route || (g.idiomas && !g.idiomas.includes(lang))) continue
    const slug = slugDe(g.route)
    const ficha = CATALOGO.find(c => c.path === g.route)
    const linea = tx({ es: ficha?.subtitle, en: ficha?.subtitleEn, ca: ficha?.subtitleCa }, lang)
    mete({ tipo: 'juego', label: tx(g.label, lang), sub: linea ? `${tipoJuego} · ${linea}` : tipoJuego, emoji: g.emoji, ruta: g.route },
      `${linea} ${deJuego[slug]?.temas ?? ''} ${PALABRAS_JUEGO[slug] ?? ''}`, `${materias[g.subject]?.label ?? ''} ${PALABRAS_MATERIA[g.subject] ?? ''} ${deJuego[slug]?.palabras ?? ''}`)
  }
  for (const [id, c] of Object.entries(CURSOS)) {
    mete({ tipo: 'curso', label: tx(c.titulo, lang), sub: `${c.edades} ${tx({ es: 'años', en: 'years', ca: 'anys' }, lang)}`, emoji: '🎒', ruta: `/juegos/${id}` }, PALABRAS_CURSO[id])
  }
  for (const d of DIAS_SENALADOS) {
    const sub = `${tx({ es: 'Clase preparada', en: 'Ready-made lesson', ca: 'Classe preparada' }, lang)} · ${tx(d.fecha, lang)}`
    mete({ tipo: 'clase', label: tx(d.titulo, lang), sub, emoji: d.emoji, ruta: d.path }, `${sub} ${d.buscar}`)
  }
  cache[key] = out
  return out
}

// opciones: `flexible`, para lo que escribe una persona (perdona una letra);
// `soloNombre`, sin mirar las otras palabras con las que se pide.
export function buscarEnTuthor(q, lang = 'es', max = 8, opciones = {}) {
  return busca(indice(lang), q, { max, ...opciones })
}

// Las «alternativas» de las fichas son texto libre: muchas son actividades en
// papel, pero otras nombran un juego («Estadístico Exprés») o un examen («El
// examen de Electricidad»). Devuelve la ruta solo cuando el nombre es
// inequívoco: el nombre exacto de un juego, o «el examen de <tema>» con su
// tema encontrado. Si no, null y la tarjeta se queda sin enlace.
const PREFIJO_EXAMEN = /^(?:el |the |l')?(?:examen|exam|quiz)\s+(?:de la |de los |de las |del |de |of the |of |d'|dels? )?/i
export function rutaDeAlternativa(nombre, lang = 'es') {
  const limpio = normaliza(nombre).replace(/[¿?¡!«»"]/g, '').trim()
  const juego = indice(lang).find(e => e.tipo === 'juego' && normaliza(e.label) === limpio)
  if (juego) return juego.ruta
  if (!PREFIJO_EXAMEN.test(nombre)) return null
  const tema = nombre.replace(PREFIJO_EXAMEN, '')
  // «El examen de La Fiesta»: el del juego que se llama así
  const id = Object.keys(GAMES).find(k => normaliza(tx(GAMES[k].label, lang)).replace(/[¿?¡!]/g, '') === normaliza(tema).replace(/[¿?¡!«»"]/g, '').trim())
  if (id && EXAMS[`${id}-test`] && !EXAMS[`${id}-test`].retired) return examRoute(`${id}-test`)
  // Con el nombre del tema o del examen; un juego no es un examen
  const r = buscarEnTuthor(tema, lang, 8, { soloNombre: true }).find(e => e.tipo === 'tema' && (e.examen || e.ruta.startsWith('/examen/')))
  return r ? (r.examen || r.ruta) : null
}

// Dirección que no existe (mal escrita, inventada o antigua): ¿adónde quería ir?
// `directa` solo si lo último de la dirección es el nombre exacto de UN tema o
// juego («segunda-guerra-mundial» → su página, que es /historia/wwii); si no,
// páginas parecidas para elegir.
const VACIAS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'en', 'un', 'una', 'the', 'of', 'and', 'in', 'a', 'i', 'els', 'les', 'juego', 'juegos', 'examen', 'test', 'html', 'php'])
const palabrasDe = s => normaliza(s).split(/[^a-z0-9]+/).filter(w => w && !VACIAS.has(w))
export function buscarRutaPerdida(pathname, lang = 'es') {
  let limpia = pathname
  try { limpia = decodeURIComponent(pathname) } catch { /* % suelto: se deja como está */ }
  const partes = limpia.replace(/^\/(en|ca)(?=\/|$)/, '').split('/').filter(Boolean)
  const palabras = palabrasDe(partes.at(-1) ?? '')
  const actual = '/' + partes.join('/')
  if (!palabras.length) return { directa: null, sugerencias: [], texto: '' }
  const nombre = palabras.join(' ')
  const quiere = partes[0] === 'juegos' ? ['juego'] : partes[0] === 'estudiar' ? ['tema', 'materia'] : []
  const iguales = [...new Set(indice(lang).filter(e => !e.formato && quiere.includes(e.tipo) && palabrasDe(e.label).join(' ') === nombre).map(e => e.ruta))]
  const directa = iguales.length === 1 && iguales[0] !== actual ? iguales[0] : null
  // Todas las palabras a la vez; si no sale nada, las que tengan alguna
  let sugerencias = buscarEnTuthor(nombre, lang, 6)
  if (!sugerencias.length) {
    const vistos = new Set()
    sugerencias = palabras.filter(w => w.length > 3).flatMap(w => buscarEnTuthor(w, lang, 4)).filter(e => !vistos.has(e.ruta) && vistos.add(e.ruta)).slice(0, 6)
  }
  return { directa, sugerencias: sugerencias.filter(e => e.ruta !== actual), texto: nombre }
}
