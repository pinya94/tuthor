// La Máquina Loca (inglés · instrucciones): una máquina con botones, luces,
// una palanca, una rueda y una pantalla, y una orden en inglés que hay que
// cumplir tocándola. Tres formas de jugar con la misma máquina:
//   · solo     sale la orden arriba y la cumples (juego y examen);
//   · clase    el examen en directo: la pizarra enseña la orden, cada móvil
//              tiene la máquina (retos, sin código propio);
//   · pareja   uno ve la máquina y el otro el manual, y lo hablan en inglés.
//              Los dos móviles generan lo mismo a partir del código, sin
//              servidor: el de la máquina, al acertar, enseña un número que
//              el del manual teclea para pasar de página.
//
// Todo lo que viaja (ronda, máquina) es JSON plano: el directo guarda la
// ronda como texto.

export const NIVELES = { facil: {}, medio: {}, dificil: {} }

export const COLORES = ['red', 'blue', 'green', 'yellow', 'orange', 'purple']
export const FORMAS = ['round', 'square', 'triangle']
export const FILAS = ['top', 'middle', 'bottom']

// Los textos (órdenes, nombres de la pantalla) salen en el idioma que se
// aprende: ver lib/maquinaLocaIdiomas. Aquí solo se decide QUÉ pieza es.
import { genEscena, NOMBRES_ESCENA } from './maquinaLocaEscenas'
import { L, usaIdioma, pule, frasesPareja } from './maquinaLocaIdiomas'
const T = () => L().maq
// Las temáticas en inglés (las de las rondas antiguas guardadas en retos).
export const TEMAS = { helados: { nombre: 'ICE-CREAM MACHINE' }, cocina: { nombre: 'ROBOT KITCHEN' } }

// ── Azar con semilla (la pareja necesita que los dos móviles saquen lo mismo)
export function semilla(texto) {
  let h = 1779033703 ^ texto.length
  for (let i = 0; i < texto.length; i++) {
    h = Math.imul(h ^ texto.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  let a = h >>> 0
  return () => {
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const elige = (arr, rand) => arr[Math.floor(rand() * arr.length)]
const baraja = (arr, rand) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

// ── La máquina ────────────────────────────────────────────────────────────
// 3 × 3 casillas: 4 botones, 2 luces, palanca, rueda y pantalla.
export function genMaquina(rand = Math.random, { nivel = 'facil', tema, unaLuz = false } = {}) {
  const t = tema ?? elige(Object.keys(TEMAS), rand)
  const tx = T().temas[t]
  const sitios = baraja([0, 1, 2, 3, 4, 5, 6, 7, 8], rand)
  const tipos = ['boton', 'boton', 'boton', 'boton', 'luz', 'luz', 'palanca', 'rueda', 'pantalla']
  // En fácil los botones son de colores distintos; luego pueden repetirse
  // (para que haga falta la forma o el sitio).
  const coloresBoton = nivel === 'facil' ? baraja(COLORES, rand).slice(0, 4) : Array.from({ length: 4 }, () => elige(COLORES, rand))
  const coloresLuz = baraja(COLORES, rand).slice(0, 2)
  const luzEncendida = rand() < 0.5 ? 0 : 1
  let b = 0, l = 0
  const piezas = tipos.map((tipo, i) => {
    const s = sitios[i]
    const p = { id: i, tipo, fila: Math.floor(s / 3), col: s % 3 }
    if (tipo === 'boton') { p.color = coloresBoton[b]; p.forma = elige(FORMAS, rand); b++ }
    if (tipo === 'luz') { p.color = coloresLuz[l]; p.on = unaLuz ? l === luzEncendida : rand() < 0.5; l++ }
    if (tipo === 'palanca') p.pos = rand() < 0.5 ? 'up' : 'down'
    if (tipo === 'rueda') p.color = elige(COLORES, rand)
    if (tipo === 'pantalla') p.texto = rand() < 0.5 ? String(1 + Math.floor(rand() * 20)) : elige(tx.palabras, rand)
    return p
  })
  return { tema: t, titulo: tx.nombre, ...(T().rotulos ? { rotulos: T().rotulos } : {}), piezas }
}

const botones = m => m.piezas.filter(p => p.tipo === 'boton')
const luces = m => m.piezas.filter(p => p.tipo === 'luz')
const una = (m, tipo) => m.piezas.find(p => p.tipo === tipo)

// ── Cómo se nombra cada pieza (siempre sin ambigüedad en ESTA máquina) ─────
// Formas sencillas: color, forma o las dos.
function nombreSimple(m, p) {
  const bs = botones(m)
  if (bs.filter(x => x.color === p.color).length === 1) return T().boton(p.color)
  if (bs.filter(x => x.forma === p.forma).length === 1) return T().boton(null, p.forma)
  if (bs.filter(x => x.color === p.color && x.forma === p.forma).length === 1) return T().boton(p.color, p.forma)
  return null
}
// Puntos de referencia: lo que solo hay uno (o luces de color distinto).
function referencias(m) {
  return m.piezas.filter(p => p.tipo !== 'boton').map(p => ({
    p,
    texto: p.tipo === 'luz' ? T().luz(p.color) : p.tipo === 'palanca' ? T().palanca : p.tipo === 'rueda' ? T().rueda : T().pantalla,
  }))
}
const RELACIONES = [
  ['under', (b, r) => b.col === r.col && b.fila === r.fila + 1],
  ['above', (b, r) => b.col === r.col && b.fila === r.fila - 1],
  ['next', (b, r) => b.fila === r.fila && Math.abs(b.col - r.col) === 1],
  ['left', (b, r) => b.fila === r.fila && b.col === r.col - 1],
  ['right', (b, r) => b.fila === r.fila && b.col === r.col + 1],
]
// Por su sitio: «the button under the screen».
function nombresPorSitio(m, p) {
  const out = []
  for (const r of referencias(m)) {
    for (const [prep, f] of RELACIONES) {
      const cumplen = botones(m).filter(b => f(b, r.p))
      if (cumplen.length === 1 && cumplen[0].id === p.id) out.push(T().botonRel(T().rel[prep], r.texto))
    }
  }
  return out
}
// Por orden en su fila: «the second button in the top row».
function nombrePorFila(m, p) {
  const fila = botones(m).filter(b => b.fila === p.fila).sort((a, b) => a.col - b.col)
  if (fila.length < 2) return null
  return T().botonFila(fila.findIndex(b => b.id === p.id), p.fila)
}

// Una acción con su texto: pulsar un botón (n veces), tirar de la palanca,
// girar la rueda.
function accionBoton(m, rand, { sitio = false, veces = 1 } = {}) {
  const bs = baraja(botones(m), rand)
  for (const p of bs) {
    const opciones = sitio ? [...nombresPorSitio(m, p), nombrePorFila(m, p)].filter(Boolean) : [nombreSimple(m, p)].filter(Boolean)
    if (!opciones.length) continue
    const nombre = elige(opciones, rand)
    return { texto: T().pulsa(nombre, veces), pasos: Array(veces).fill({ id: p.id, act: 'press' }), ids: [p.id] }
  }
  return null
}
function accionPalanca(m) {
  const p = una(m, 'palanca')
  return { texto: T().mueve(p.pos), pasos: [{ id: p.id, act: 'pull' }], ids: [p.id] }
}
function accionRueda(m, rand, veces = 1 + Math.floor(rand() * 3)) {
  const p = una(m, 'rueda')
  return { texto: T().gira(veces), pasos: Array(veces).fill({ id: p.id, act: 'turn' }), ids: [p.id] }
}
const mayus = s => s[0].toUpperCase() + s.slice(1)
const distintas = (a, b) => a && b && JSON.stringify(a.pasos) !== JSON.stringify(b.pasos)

// ── Las órdenes por nivel ─────────────────────────────────────────────────
// Cada plantilla devuelve { texto, pasos } o null si en esta máquina no se
// puede decir sin ambigüedad (entonces se prueba otra).
const PLANTILLAS = {
  facil: [
    [5, (m, r) => accionBoton(m, r)],
    [1, (m, r) => accionBoton(m, r, { veces: 2 + Math.floor(r() * 2) })],
    [1, m => accionPalanca(m)],
    [1, (m, r) => accionRueda(m, r)],
  ],
  medio: [
    [4, (m, r) => accionBoton(m, r, { sitio: true })],
    [2, (m, r) => {
      const a = accionBoton(m, r), b = elige([accionPalanca(m), accionRueda(m, r, 1 + Math.floor(r() * 2)), accionBoton(m, r)], r)
      if (!distintas(a, b)) return null
      return { texto: T().luego(a.texto, b.texto), pasos: [...a.pasos, ...b.pasos], ids: [...a.ids, ...b.ids] }
    }],
    [1, (m, r) => accionBoton(m, r, { sitio: true, veces: 2 })],
  ],
  dificil: [
    // Condición con una luz
    [3, (m, r) => {
      const luz = elige(luces(m), r)
      const a = accionBoton(m, r, { sitio: r() < 0.5 }), b = elige([accionBoton(m, r), accionRueda(m, r), accionPalanca(m)], r)
      if (!distintas(a, b)) return null
      const ok = luz.on ? a : b
      return { texto: T().siLuz(luz.color, a.texto, b.texto), pasos: ok.pasos, ids: ok.ids, mira: [luz.id] }
    }],
    // Condición con la pantalla
    [2, (m, r) => {
      const pant = una(m, 'pantalla')
      const a = accionBoton(m, r), b = elige([accionRueda(m, r), accionPalanca(m), accionBoton(m, r, { sitio: true })], r)
      if (!distintas(a, b)) return null
      const num = /^\d+$/.test(pant.texto)
      let texto, si
      if (num) { const par = r() < 0.5; texto = T().siPar(par, a.texto, b.texto); si = (+pant.texto % 2 === 0) === par }
      else {
        const otra = r() < 0.5 ? pant.texto : elige(T().temas[m.tema].palabras.filter(w => w !== pant.texto), r)
        texto = T().siDice(otra, a.texto, b.texto); si = otra === pant.texto
      }
      const ok = si ? a : b
      return { texto, pasos: ok.pasos, ids: ok.ids, mira: [pant.id] }
    }],
    // Contar luces encendidas
    [1, (m, r) => {
      const n = luces(m).filter(x => x.on).length
      if (n === 0) return null
      const a = accionBoton(m, r)
      if (!a) return null
      return { texto: T().tantas(a.texto), pasos: Array(n).fill(a.pasos[0]), ids: a.ids, mira: luces(m).map(x => x.id) }
    }],
    // Del mismo color que la luz encendida
    [1, m => {
      const on = luces(m).filter(x => x.on)
      if (on.length !== 1) return null
      const bs = botones(m).filter(b => b.color === on[0].color)
      if (bs.length !== 1) return null
      return { texto: T().mismoColor, pasos: [{ id: bs[0].id, act: 'press' }], ids: [bs[0].id], mira: [on[0].id] }
    }],
    // No toques ese: el de al lado
    [1, (m, r) => {
      for (const p of baraja(botones(m), r)) {
        const n = nombreSimple(m, p)
        const lado = botones(m).filter(b => b.fila === p.fila && Math.abs(b.col - p.col) === 1)
        if (n && lado.length === 1) return { texto: T().noPulses(n), pasos: [{ id: lado[0].id, act: 'press' }], ids: [lado[0].id], mira: [p.id] }
      }
      return null
    }],
  ],
}

function eligePeso(lista, rand) {
  const total = lista.reduce((s, [w]) => s + w, 0)
  let x = rand() * total
  for (const [w, f] of lista) { if ((x -= w) < 0) return f }
  return lista[0][1]
}

export function genOrden(m, nivel, rand = Math.random) {
  for (let i = 0; i < 60; i++) {
    const o = eligePeso(PLANTILLAS[nivel] ?? PLANTILLAS.facil, rand)(m, rand)
    if (o) return { ...o, texto: pule(mayus(o.texto) + '.', L().id) }
  }
  const a = accionPalanca(m)
  return { ...a, texto: pule(mayus(a.texto) + '.', L().id) }
}

// Cada ronda sale en un escenario al azar: la máquina, la calle o los libros
// (lib/maquinaLocaEscenas). `escena` fuerza uno (pruebas y ?escena= en DEV).
export const ESCENAS = ['maquina', ...NOMBRES_ESCENA]
// `idioma`: el que se aprende (en, es, ca). Las rondas en inglés no llevan
// campo idioma (así son también las guardadas antes del 21-dic).
export function genRonda(nivel = 'facil', { rand = Math.random, escena, idioma = 'en' } = {}) {
  usaIdioma(idioma)
  const e = escena ?? elige(ESCENAS, rand)
  const extra = idioma === 'en' ? {} : { idioma }
  if (e !== 'maquina') return { nivel, ...extra, ...genEscena(e, rand, nivel) }
  const maquina = genMaquina(rand, { nivel })
  return { nivel, ...extra, maquina, orden: genOrden(maquina, nivel, rand) }
}
export const genRound = (difficulty = 'facil') => genRonda(difficulty)

// ── Corregir ──────────────────────────────────────────────────────────────
// Las acciones se comprueban según se hacen: al primer paso que no toca, mal.
export function estado(pasos, hechas) {
  for (let i = 0; i < hechas.length; i++) {
    if (!pasos[i] || pasos[i].id !== hechas[i].id || pasos[i].act !== hechas[i].act) return 'mal'
  }
  return hechas.length === pasos.length ? 'bien' : 'sigue'
}
export const esCorrecta = (r, hechas) => Array.isArray(hechas) && estado(r.orden.pasos, hechas) === 'bien'

// Para los datos estructurados del examen (Google): la orden y qué pieza es.
export function schemaQuestion(r, l) {
  const p = r.maquina.piezas.find(x => x.id === r.orden.pasos[0]?.id)
  const q = { es: `Sigue la instrucción: ${r.orden.texto}`, en: `Follow the instruction: ${r.orden.texto}`, ca: `Segueix la instrucció: ${r.orden.texto}` }
  if (r.maquina.escena) {
    // En la calle y los libros: «el segundo edificio de abajo», etc.
    const sitio = x => x.tipo === 'edificio' ? `${x.color} building, ${['first', 'second', 'third', 'fourth'][x.col]} from the left, ${x.fila ? 'this' : 'the other'} side of the street` : `${x.color} book, ${['left', 'middle', 'right'][x.pila]} pile, ${['bottom', 'second', 'third'][x.alt]} from the bottom`
    const malas = r.maquina.piezas.filter(x => x.id !== p.id).map(sitio)
    return { question: q[l] ?? q.es, correctAnswer: sitio(p), wrongAnswers: [...new Set(malas)].slice(0, 3) }
  }
  const nombre = p ? (p.tipo === 'boton' ? `${p.color} ${p.forma} button` : p.tipo === 'palanca' ? 'lever' : 'wheel') : ''
  const malas = r.maquina.piezas.filter(x => x.tipo === 'boton' && x.id !== p?.id).map(x => `${x.color} ${x.forma} button`)
  return { question: q[l] ?? q.es, correctAnswer: nombre, wrongAnswers: [...new Set(malas)].filter(x => x !== nombre).slice(0, 3) }
}

// ── En pareja ─────────────────────────────────────────────────────────────
export const MAQUINAS_PAREJA = 5
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ'
// El código lleva al final el nivel y el idioma que se aprende en una cifra
// (1-3 inglés, 4-6 castellano, 7-9 catalán; dentro, fácil/medio/difícil):
// así quien se une no elige nada y los dos juegan lo mismo. Los códigos de
// antes (1-3) siguen siendo inglés.
const NUM_NIVEL = { facil: 1, medio: 2, dificil: 3 }
const IDIOMAS_COD = ['en', 'es', 'ca']
export const nuevoCodigo = (nivel = 'facil', rand = Math.random, idioma = 'en') => Array.from({ length: 4 }, () => elige([...LETRAS], rand)).join('') + (NUM_NIVEL[nivel] + 3 * Math.max(0, IDIOMAS_COD.indexOf(idioma)))
export const codigoValido = c => new RegExp(`^[${LETRAS}]{4}[1-9]$`).test(c)
const cifra = c => Number(c.slice(-1)) || 1
export const nivelDeCodigo = c => Object.keys(NUM_NIVEL).find(k => NUM_NIVEL[k] === ((cifra(c) - 1) % 3) + 1) ?? 'facil'
export const idiomaDeCodigo = c => IDIOMAS_COD[Math.floor((cifra(c) - 1) / 3)] ?? 'en'
export const limpiaCodigo = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)

// Una página del manual: reglas «si ves X, haz Y» sobre algo que solo ve el
// otro. Solo una rama aplica a la máquina real.
function reglaPantalla(m, rand) {
  const pant = una(m, 'pantalla')
  const otras = baraja(T().temas[m.tema].palabras.filter(w => w !== pant.texto), rand).slice(0, 2)
  const valores = baraja([pant.texto, ...otras], rand)
  return regla(m, rand, T().pregPantalla, valores.map(v => [T().condPantalla(v), v === pant.texto]))
}
function reglaLuz(m, rand, { sinPalanca = false } = {}) {
  const on = luces(m).find(x => x.on)
  const otros = baraja(COLORES.filter(c => c !== on.color), rand).slice(0, 2)
  const valores = baraja([on.color, ...otros], rand)
  return regla(m, rand, T().pregLuz, valores.map(c => [T().condLuz(c), c === on.color]), { sitio: true, sinPalanca })
}
function reglaPalanca(m, rand) {
  const p = una(m, 'palanca')
  return regla(m, rand, T().pregPalanca, baraja(['up', 'down'], rand).map(v => [T().condPalanca(v), v === p.pos]), { sinPalanca: true })
}
function regla(m, rand, pregunta, ramas, { sinPalanca = false, sitio = false } = {}) {
  const usadas = new Set()
  const out = []
  for (const [cond, vale] of ramas) {
    let a = null
    for (let i = 0; i < 30 && !a; i++) {
      const c = elige([() => accionBoton(m, rand, { sitio: sitio && rand() < 0.6 }), () => accionBoton(m, rand), () => accionRueda(m, rand), ...(sinPalanca ? [] : [() => accionPalanca(m)])], rand)()
      if (c && !usadas.has(JSON.stringify(c.pasos))) a = c
    }
    usadas.add(JSON.stringify(a.pasos))
    out.push({ texto: pule(`${cond}, ${a.texto}.`, L().id), vale, pasos: a.pasos, ids: a.ids })
  }
  return { pregunta, ramas: out }
}

// Página k del manual para el código dado. Fácil: la pantalla. Medio: qué
// luz está encendida. Difícil: dos reglas seguidas (luz y palanca).
// En la calle y los libros el manual es la orden misma: quien la tiene no ve
// el dibujo y quien ve el dibujo no tiene la orden (en difícil, además, la
// condición depende de algo que solo ve el otro).
export function genPareja(codigo, k, nivel = nivelDeCodigo(codigo)) {
  const rand = semilla(`${codigo}:${k}:${nivel}`)
  usaIdioma(idiomaDeCodigo(codigo))
  const escena = elige(ESCENAS, rand)
  if (escena !== 'maquina') {
    const { maquina, orden } = genEscena(escena, rand, nivel)
    return { maquina, orden, pasos: orden.pasos, clave: String(10 + Math.floor(rand() * 90)) }
  }
  const maquina = genMaquina(rand, { nivel, unaLuz: true })
  const reglas = nivel === 'facil' ? [reglaPantalla(maquina, rand)]
    : nivel === 'medio' ? [reglaLuz(maquina, rand)]
    // la primera no toca la palanca: la segunda pregunta cómo está
    : [reglaLuz(maquina, rand, { sinPalanca: true }), reglaPalanca(maquina, rand)]
  const pasos = reglas.flatMap(r => r.ramas.find(x => x.vale).pasos)
  const clave = String(10 + Math.floor(rand() * 90))
  return { maquina, reglas, pasos, clave }
}

// Frases de ayuda para quien no sabe por dónde empezar (por idioma y escena).
export { frasesPareja }

// Puntos de una partida en pareja: 20 por máquina y hasta 100 por rapidez.
export function puntosPareja(maquinas, segundos, fallos = 0) {
  const rapidez = Math.max(0, 100 - Math.max(0, segundos - 60) / 3 - fallos * 10)
  return Math.round(maquinas * 20 + (maquinas === MAQUINAS_PAREJA ? rapidez : 0))
}
