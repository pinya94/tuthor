// ── Descubrir Tuthor desde cualquier página ─────────────────────────────────
//
// Casi todo el que llega a Tuthor entra por UNA página concreta (un juego, un
// examen, la ficha de un juego) desde Google, y esa página solo hablaba de sí
// misma: nada decía que el mismo tema tenía examen, resumen u otro juego, ni
// que hay más de cien juegos y exámenes de todas las materias, gratis. Este
// módulo contesta las dos preguntas con los registros, sin listas a mano:
//
//   · relacionados(id)  → ¿de qué tema es esta página y qué más hay de él?
//   · cifrasTuthor()    → ¿cuánto hay en Tuthor? (juegos, exámenes, materias)
//   · buscarEnTuthor(q) → el buscador de la home: temas y juegos por nombre
//
// El tema sale del catálogo (topicCatalog vía lib/temario.js): una página es
// de un tema si alguno de sus formatos apunta a ella. Un juego se reconoce
// también por su examen «<slug>-test».
import { construirTemario } from './temario'
import { GAMES, disponibleEn } from './games'
import { EXAMS } from './exams'
import { destinoDeTema } from './destinoTema'
import { juegosDelDiaPosibles } from './juegoDelDia'
import { TEMA_DISCIPLINA } from '../data/ciencias'
import { DIAS_SENALADOS } from '../data/diasSenalados'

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
  'multiplicaciones', 'numeros-decimales', 'numeros-romanos', 'porcentajes', 'potencias', 'sucesiones', 'sumas-restas', 'trigonometria'])

// La página de estudio del tema (resumen y puntos clave), si la tiene.
export function paginaDelTema(materia, tema) {
  if (materia === 'lengua') return LENGUA[tema] ?? null
  if (materia === 'ingles') return INGLES.has(tema) ? `/estudiar/idiomas/ingles/grammar/${tema}` : null
  if (materia === 'matematicas') return MATES.has(tema) ? `/estudiar/matematicas/${tema}` : null
  if (materia === 'economia') return tema === 'finanzas-personales' ? '/estudiar/economia/finanzas-personales' : null
  if (materia === 'historia') return `/estudiar/historia/${tema}`
  if (materia === 'geografia' && GEO_TEMAS.has(tema)) return `/estudiar/geografia/${tema}`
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

// Todos los temas en los que sale un juego, con su página de estudio si la hay.
export function temasDelJuego(id, lang = 'es') {
  const ids = new Set([id, `${id}-test`])
  return temario(lang).flatMap(m => m.temas.filter(t => t.formatos.some(f => ids.has(f.game)))
    .map(t => ({ tema: t.label, materia: m.label, pagina: paginaDelTema(m.id, t.id) })))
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

export function cifrasTuthor() {
  return {
    // Juegos DISTINTOS del catálogo, no ids de stats: Acércate o Tuthor Time
    // guardan un id por modo y Cálculo Mental no es un juego de /juegos, así
    // que contar GAMES inflaba la cifra. Es el mismo total que «juegos
    // descubiertos» del perfil.
    juegos: juegosDelDiaPosibles('es').length,
    examenes: Object.values(EXAMS).filter(e => !e.retired).length,
    materias: temario('es').length,
  }
}

// ── Buscador ────────────────────────────────────────────────────────────────
const normaliza = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
// Cómo lo escribe un alumno → cómo se llama aquí.
const SINONIMOS = { mates: 'matematicas', mate: 'matematicas', maths: 'maths', cono: 'conocimiento', fyq: 'fisica', lengua: 'lengua', catala: 'catala', bio: 'biologia', geo: 'geografia', profe: 'profe', segundo: '2', primer: '1', primero: '1', tercer: '3' }

function indice(lang) {
  const key = `idx-${lang}`
  if (cache[key]) return cache[key]
  const out = []
  for (const m of temario(lang)) {
    out.push({ tipo: 'materia', label: m.label, sub: tx({ es: 'Materia', en: 'Subject', ca: 'Matèria' }, lang), emoji: m.emoji, ruta: hubDeMateria(m.id) })
    for (const t of m.temas) {
      const ruta = paginaDelTema(m.id, t.id) || (t.formatos[0] && rutaDirecta(m, t, t.formatos[0]))
      // Su examen, para quien busca «el examen de <tema>».
      const conExamen = t.formatos.find(f => f.game && EXAMS[f.game])
      const examen = conExamen ? rutaDirecta(m, t, conExamen) : null
      if (ruta) out.push({ tipo: 'tema', label: t.label, sub: m.label, emoji: m.emoji, ruta, examen, extra: t.formatos.map(f => f.label || '').join(' ') })
      // Y cada formato del tema (29-nov): «ecuaciones» no salía porque el
      // tema se llama «Álgebra»; sus exámenes sí dicen «Ecuaciones de 2.º grado».
      for (const f of t.formatos) {
        const rf = rutaDirecta(m, t, f)
        if (!rf || !f.label || (f.game && GAMES[f.game] && !disponibleEn(f.game, lang))) continue
        out.push({ tipo: 'tema', formato: true, label: f.label, sub: `${m.label} · ${t.label}`, emoji: f.emoji || m.emoji, ruta: rf })
      }
    }
  }
  for (const g of Object.values(GAMES)) {
    if (!g.route || (g.idiomas && !g.idiomas.includes(lang))) continue
    out.push({ tipo: 'juego', label: tx(g.label, lang), sub: tx({ es: 'Juego', en: 'Game', ca: 'Joc' }, lang), emoji: g.emoji, ruta: g.route })
  }
  for (const d of DIAS_SENALADOS) out.push({ tipo: 'clase', label: tx(d.titulo, lang), sub: `${tx({ es: 'Clase preparada', en: 'Ready-made lesson', ca: 'Classe preparada' }, lang)} · ${tx(d.fecha, lang)}`, emoji: d.emoji, ruta: d.path, extra: d.buscar })
  // Un formato solo se encuentra por su propio nombre: si no, «fracciones»
  // sacaría «Teoría (tipo test)» y el resto de formatos del tema.
  for (const e of out) e.clave = normaliza(e.formato ? e.label : `${e.label} ${e.sub} ${e.extra || ''}`)
  cache[key] = out
  return out
}

export function buscarEnTuthor(q, lang = 'es', max = 8) {
  const palabras = normaliza(q).split(/\s+/).filter(w => w.length > 1).map(w => SINONIMOS[w] || w)
  if (!palabras.length) return []
  const vistos = new Set()
  // Plurales: «ecuaciones» también encuentra «ecuación», «verbs» «verb».
  const casa = (clave, w) => clave.includes(w) || (w.length > 4 && clave.includes(w.replace(/(es|s)$/, '')))
  return indice(lang)
    .filter(e => palabras.every(w => casa(e.clave, w)))
    // Primero lo que empieza por lo escrito; dentro, materias/temas/juegos
    // antes que los formatos sueltos de un tema.
    .map(e => ({ e, peso: (normaliza(e.label).startsWith(palabras[0]) ? 0 : 2) + (e.formato ? 1 : 0) }))
    .sort((a, b) => a.peso - b.peso || a.e.label.length - b.e.label.length)
    .map(x => x.e)
    .filter(e => !vistos.has(e.ruta) && vistos.add(e.ruta) && !vistos.has('L' + e.label) && vistos.add('L' + e.label))
    .slice(0, max)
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
  const r = buscarEnTuthor(tema, lang, 1)[0]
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
