// ¿Qué Ves? 2.0 (1-dic-2026): además de las frases de gramática del parque
// (lib/queVes.js, que siguen intactas para los temas y el examen), la partida
// libre mezcla rondas de observación con las ilustraciones de public/que-ves:
//
//   observe   una de las 11 láminas y una pregunta en inglés; la respuesta
//             se monta con fichas («A kite», «He is running») o se rellena
//             el hueco (The dog ___ running.)
//   find      «Find the umbrella»: toca su dibujo entre 4 o 6 (con audio)
//   count     «How many apples can you see?»: toca todas (en difícil puede
//             no haber ninguna)
//   position  «Put the cat under the table» (tocar el sitio); en difícil al
//             revés: The cat is ___ the table.
//   grammar   las frases de siempre (there is, has got, can, -ing, his/her)
//
// Una bolsa por partida reparte las mecánicas (nunca la misma dos veces
// seguidas), no repite lámina en 4 rondas ni pregunta hasta agotarlas.
import { genRonda as genGramatica, esCorrecta as esCorrectaGramatica, TEMAS } from './queVes'
import { PREGUNTAS_ESCENA } from '../data/queVesEscenas'

const elige = (rand, xs) => xs[Math.floor(rand() * xs.length)]
function baraja(rand, xs) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const s = (l, es, en, ca) => (l === 'en' ? en : l === 'ca' ? ca : es)

// ── Vocabulario (ilustraciones de public/que-ves/<cat>/<id>.webp) ──────────
// grupo: palabras que se parecen o son casi lo mismo (car / toy car, hat /
// cap…) nunca salen juntas como distractoras. pl: plural; sin pl = no se
// cuenta (jeans, bread, grapes…).
const V = (id, cat, word, pl = null, grupo = id) => ({ id, cat, word, pl, grupo })
export const VOCAB = [
  V('dog', 'animales', 'dog', 'dogs'), V('cat', 'animales', 'cat', 'cats'), V('rabbit', 'animales', 'rabbit', 'rabbits'),
  V('bird', 'animales', 'bird', 'birds'), V('clownfish', 'animales', 'fish', 'fish'), V('turtle', 'animales', 'turtle', 'turtles'),
  V('frog', 'animales', 'frog', 'frogs'), V('butterfly', 'animales', 'butterfly', 'butterflies'), V('bee', 'animales', 'bee', 'bees'),
  V('ladybird', 'animales', 'ladybird', 'ladybirds'), V('cow', 'animales', 'cow', 'cows'), V('horse', 'animales', 'horse', 'horses'),
  V('sheep', 'animales', 'sheep', 'sheep'), V('pig', 'animales', 'pig', 'pigs'), V('hen', 'animales', 'hen', 'hens'),
  V('goat', 'animales', 'goat', 'goats', 'cabra'), V('elephant', 'animales', 'elephant', 'elephants'), V('giraffe', 'animales', 'giraffe', 'giraffes'),
  V('lion', 'animales', 'lion', 'lions'),
  V('apple', 'comida', 'apple', 'apples'), V('banana', 'comida', 'banana', 'bananas'), V('strawberry', 'comida', 'strawberry', 'strawberries'),
  V('orange', 'comida', 'orange', 'oranges'), V('grapes', 'comida', 'grapes'), V('watermelon', 'comida', 'watermelon', 'watermelons'),
  V('sandwich', 'comida', 'sandwich', 'sandwiches', 'pan'), V('burger', 'comida', 'burger', 'burgers', 'pan'), V('pizza', 'comida', 'pizza'),
  V('salad', 'comida', 'salad'), V('fried_egg', 'comida', 'fried egg', 'fried eggs'), V('cheese', 'comida', 'cheese'),
  V('bread', 'comida', 'bread', null, 'pan'), V('croissant', 'comida', 'croissant', 'croissants'), V('ice_cream', 'comida', 'ice cream'),
  V('cookie', 'comida', 'biscuit', 'biscuits'),
  V('t_shirt', 'ropa', 'T-shirt', 'T-shirts', 'arriba'), V('jeans', 'ropa', 'jeans'), V('hoodie', 'ropa', 'hoodie', 'hoodies', 'arriba'),
  V('jacket', 'ropa', 'jacket', 'jackets', 'arriba'), V('dress', 'ropa', 'dress', 'dresses'), V('skirt', 'ropa', 'skirt', 'skirts'),
  V('cap', 'ropa', 'cap', 'caps', 'gorro'), V('socks', 'ropa', 'socks'), V('trainers', 'ropa', 'trainers', null, 'calzado'),
  V('boots', 'ropa', 'boots', null, 'calzado'), V('scarf', 'ropa', 'scarf', 'scarves'), V('gloves', 'ropa', 'gloves'),
  V('sunglasses', 'ropa', 'sunglasses'), V('hat', 'ropa', 'hat', 'hats', 'gorro'), V('backpack', 'ropa', 'backpack', 'backpacks'),
  V('umbrella', 'ropa', 'umbrella', 'umbrellas'), V('watch', 'ropa', 'watch', 'watches'),
  V('bed', 'casa', 'bed', 'beds'), V('chair', 'casa', 'chair', 'chairs', 'silla'), V('table', 'casa', 'table', 'tables', 'mesa'),
  V('sofa', 'casa', 'sofa', 'sofas', 'silla'), V('armchair', 'casa', 'armchair', 'armchairs', 'silla'), V('lamp', 'casa', 'lamp', 'lamps'),
  V('bookshelf', 'casa', 'bookshelf', 'bookshelves', 'mueble'), V('wardrobe', 'casa', 'wardrobe', 'wardrobes', 'mueble'), V('desk', 'casa', 'desk', 'desks', 'mesa'),
  V('laptop', 'casa', 'laptop', 'laptops', 'pantalla'), V('television', 'casa', 'television', 'televisions', 'pantalla'), V('plant', 'casa', 'plant', 'plants'),
  V('alarm_clock', 'casa', 'alarm clock', 'alarm clocks'), V('teddy_bear', 'casa', 'teddy bear', 'teddy bears'), V('football', 'casa', 'football', 'footballs'),
  V('toy_car', 'casa', 'toy car', 'toy cars', 'coche'), V('bicycle', 'casa', 'bicycle', 'bicycles'), V('skateboard', 'casa', 'skateboard', 'skateboards'),
  V('car', 'transporte', 'car', 'cars', 'coche'), V('bus', 'transporte', 'bus', 'buses'), V('train', 'transporte', 'train', 'trains'),
  V('plane', 'transporte', 'plane', 'planes'), V('boat', 'transporte', 'boat', 'boats'), V('balloon', 'transporte', 'hot-air balloon', 'hot-air balloons'),
  V('tree', 'naturaleza', 'tree', 'trees', 'arbol'), V('fir_tree', 'naturaleza', 'fir tree', 'fir trees', 'arbol'), V('flower', 'naturaleza', 'flower', 'flowers', 'flor'),
  V('sunflower', 'naturaleza', 'sunflower', 'sunflowers', 'flor'), V('rock', 'naturaleza', 'rock', 'rocks'), V('mountain', 'naturaleza', 'mountain', 'mountains'),
  V('river', 'naturaleza', 'river', 'rivers'),
  V('sun', 'tiempo', 'sun'), V('cloud', 'tiempo', 'cloud', 'clouds', 'nube'), V('rain', 'tiempo', 'rain', null, 'nube'),
  V('rainbow', 'tiempo', 'rainbow', 'rainbows'), V('snowflake', 'tiempo', 'snowflake', 'snowflakes'),
  V('circle', 'formas', 'circle', 'circles'), V('triangle', 'formas', 'triangle', 'triangles'), V('square', 'formas', 'square', 'squares'),
  V('rectangle', 'formas', 'rectangle', 'rectangles'), V('star', 'formas', 'star', 'stars'),
  V('book', 'objetos', 'book', 'books'), V('guitar', 'objetos', 'guitar', 'guitars'),
]
export const vocab = id => VOCAB.find(v => v.id === id)
export const imagenVocab = v => `/que-ves/${v.cat}/${v.id}.webp`
export const imagenEscena = id => `/que-ves/escenas/${id}.webp`

// ── Niveles y bolsa ────────────────────────────────────────────────────────
export const MECANICAS = {
  facil: ['observe', 'find', 'count', 'grammar'],
  medio: ['observe', 'find', 'count', 'position', 'grammar'],
  dificil: ['observe', 'count', 'position', 'grammar', 'find'],
}
const NIVELES_PREGUNTA = { facil: ['facil'], medio: ['facil', 'medio'], dificil: ['medio', 'dificil'] }

export const nuevaBolsaQV = () => ({ mecs: [], ultima: null, escenas: [], vistas: new Set() })
function sacaMecanica(bolsa, nivel, rand) {
  if (!bolsa.mecs.length) {
    bolsa.mecs = baraja(rand, MECANICAS[nivel] ?? MECANICAS.facil)
    if (bolsa.mecs.length > 1 && bolsa.mecs[0] === bolsa.ultima) bolsa.mecs.push(bolsa.mecs.shift())
  }
  const m = bolsa.mecs.shift()
  bolsa.ultima = m
  return m
}

// ── Generadores ────────────────────────────────────────────────────────────
function genObserve(rand, nivel, bolsa) {
  const niveles = NIVELES_PREGUNTA[nivel] ?? NIVELES_PREGUNTA.facil
  let pool = PREGUNTAS_ESCENA.filter(p => niveles.includes(p.nivel) && !bolsa.vistas.has(p.id))
  if (!pool.length) { for (const p of PREGUNTAS_ESCENA) if (niveles.includes(p.nivel)) bolsa.vistas.delete(p.id); pool = PREGUNTAS_ESCENA.filter(p => niveles.includes(p.nivel)) }
  const sinRepetir = pool.filter(p => !bolsa.escenas.includes(p.escena))
  const p = elige(rand, sinRepetir.length ? sinRepetir : pool)
  bolsa.vistas.add(p.id)
  bolsa.escenas = [...bolsa.escenas, p.escena].slice(-4)
  if (p.pregunta.includes('___')) {
    return { mecanica: 'observe', modo: 'hueco', pid: p.id, escena: p.escena, pregunta: p.pregunta, respuesta: p.respuesta, fichas: baraja(rand, [p.respuesta, ...p.falsas]) }
  }
  // Montar la respuesta: fichas en minúscula (la mayúscula inicial chivaría
  // cuál va primero) con las palabras de la buena y de las falsas.
  const palabras = t => t.toLowerCase().split(' ')
  const fichas = [...new Set([...palabras(p.respuesta), ...p.falsas.flatMap(palabras)])]
  return { mecanica: 'observe', modo: 'montar', pid: p.id, escena: p.escena, pregunta: p.pregunta, respuesta: p.respuesta, huecos: palabras(p.respuesta).length, fichas: baraja(rand, fichas) }
}

function distractores(rand, objetivo, n, mismaCat = true) {
  const usados = new Set([objetivo.grupo]); const palabras = new Set([objetivo.word])
  const fuente = baraja(rand, VOCAB.filter(v => !mismaCat || v.cat === objetivo.cat))
  const out = []
  for (const v of fuente) {
    if (out.length >= n) break
    if (usados.has(v.grupo) || palabras.has(v.word)) continue
    usados.add(v.grupo); palabras.add(v.word); out.push(v)
  }
  // Si la categoría no da para tantas, se completa con otras
  if (out.length < n) for (const v of baraja(rand, VOCAB)) { if (out.length >= n) break; if (!usados.has(v.grupo) && !palabras.has(v.word)) { usados.add(v.grupo); palabras.add(v.word); out.push(v) } }
  return out
}

function genFind(rand, nivel) {
  const objetivo = elige(rand, VOCAB)
  const n = nivel === 'facil' ? 3 : 5
  const opciones = baraja(rand, [objetivo, ...distractores(rand, objetivo, n)]).map(v => v.id)
  return { mecanica: 'find', objetivo: objetivo.id, opciones }
}

export const CONTABLES = VOCAB.filter(v => v.pl && ['animales', 'comida', 'naturaleza', 'formas', 'tiempo', 'casa', 'objetos'].includes(v.cat) && !['bed', 'wardrobe', 'bookshelf', 'sofa', 'mountain', 'river'].includes(v.id))
const CELDAS = 12
function genCount(rand, nivel) {
  const objetivo = elige(rand, CONTABLES)
  const n = nivel === 'facil' ? (1 + Math.floor(rand() * 4)) : nivel === 'medio' ? (2 + Math.floor(rand() * 4)) : (rand() < 0.15 ? 0 : 1 + Math.floor(rand() * 5))
  const ruido = distractores(rand, objetivo, nivel === 'facil' ? 2 : 3, false)
  const nRuido = 3 + Math.floor(rand() * 3)
  const piezas = [...Array(n).fill(objetivo.id), ...Array.from({ length: nRuido }, () => elige(rand, ruido).id)]
  const celdas = baraja(rand, [...piezas, ...Array(CELDAS - piezas.length).fill(null)])
  return { mecanica: 'count', objetivo: objetivo.id, celdas, n }
}

export const MUEBLES = ['table', 'bed', 'chair', 'desk']
export const OBJETOS_POS = ['football', 'teddy_bear', 'cat', 'dog', 'toy_car', 'book', 'backpack', 'rabbit']
export const SITIOS = ['on', 'under', 'next to']
function genPosition(rand, nivel) {
  const mueble = elige(rand, MUEBLES)
  const objeto = elige(rand, OBJETOS_POS)
  const sitio = elige(rand, SITIOS)
  const lado = rand() < 0.5 ? 'izq' : 'der'
  return { mecanica: 'position', modo: nivel === 'dificil' ? 'frase' : 'colocar', mueble, objeto, sitio, lado }
}

let seq = 0
export function genMision(nivel = 'facil', { rand = Math.random, bolsa = null, tema = null } = {}) {
  const uid = ++seq
  // Desde un tema de gramática: solo frases de ese tema (como siempre)
  if (tema && TEMAS.includes(tema)) return { ...genGramatica(nivel, { rand, tema }), mecanica: 'grammar', uid }
  const b = bolsa ?? nuevaBolsaQV()
  const m = sacaMecanica(b, nivel, rand)
  if (m === 'grammar') return { ...genGramatica(nivel, { rand }), mecanica: 'grammar', uid }
  const g = { observe: genObserve, find: genFind, count: genCount, position: genPosition }[m]
  return { ...g(rand, nivel, b), nivel, uid }
}

// ── Corrección ─────────────────────────────────────────────────────────────
const norm = t => String(t ?? '').toLowerCase().replace(/\s+/g, ' ').trim()
export function esCorrectaMision(r, x) {
  switch (r.mecanica) {
    case 'grammar': return esCorrectaGramatica(r, x)
    case 'observe': return Array.isArray(x) && norm(x.join(' ')) === norm(r.respuesta)
    case 'find': return x === r.objetivo
    case 'count': {
      const buenas = r.celdas.map((c, i) => (c === r.objetivo ? i : -1)).filter(i => i >= 0)
      return Array.isArray(x) && x.length === buenas.length && buenas.every(i => x.includes(i))
    }
    case 'position': return x === r.sitio
    default: return false
  }
}

// ── Textos ─────────────────────────────────────────────────────────────────
const NUMEROS = ['no', 'one', 'two', 'three', 'four', 'five']
export function fraseCuenta(r) {
  const v = vocab(r.objetivo)
  if (r.n === 0) return `There aren't any ${v.pl}.`
  if (r.n === 1) return `There is one ${v.word}.`
  return `There are ${NUMEROS[r.n]} ${v.pl}.`
}
export function enunciadoMision(r) {
  switch (r.mecanica) {
    case 'find': return `Find the ${vocab(r.objetivo).word}.`
    case 'count': return `How many ${vocab(r.objetivo).pl} can you see?`
    case 'position': {
      const o = vocab(r.objeto).word, m = vocab(r.mueble).word
      return r.modo === 'colocar' ? `Put the ${o} ${r.sitio} the ${m}.` : `The ${o} is ___ the ${m}.`
    }
    default: return r.pregunta ?? ''
  }
}
export function notaMision(r, l) {
  switch (r.mecanica) {
    case 'observe': { const p = PREGUNTAS_ESCENA.find(q => q.id === r.pid); return p.nota[l] ?? p.nota.es }
    case 'find': return s(l, `Era «${vocab(r.objetivo).word}».`, `It was the ${vocab(r.objetivo).word}.`, `Era «${vocab(r.objetivo).word}».`)
    case 'count': return s(l,
      `${fraseCuenta(r)} — There is con uno; there are con varios; si no hay ninguno: there aren't any.`,
      `${fraseCuenta(r)} — There is for one; there are for more than one; for none: there aren't any.`,
      `${fraseCuenta(r)} — There is amb un; there are amb diversos; si no n’hi ha cap: there aren't any.`)
    case 'position': return s(l,
      'On = encima · under = debajo · next to = al lado.',
      'On = on top · under = below · next to = beside.',
      'On = a sobre · under = a sota · next to = al costat.')
    default: return ''
  }
}

// Mecánicas que se pueden pedir por voz (inglés británico del navegador)
export const textoParaOir = r => (r.mecanica === 'find' ? vocab(r.objetivo).word : r.mecanica === 'observe' && r.modo === 'montar' ? r.pregunta : null)
