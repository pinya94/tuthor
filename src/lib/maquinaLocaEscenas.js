// Escenarios de La Máquina Loca además de la máquina: LA CALLE y LOS LIBROS.
// Misma idea que la máquina (una orden en inglés y tocar lo que dice), pero
// aquí lo que se practica es DESCRIBIR: los edificios y los libros son el
// mismo dibujo con rasgos que cambian (color, ventanas, tejado, pisos;
// color, grosor, marcapáginas). El nombre («the bank») no se ve en el
// dibujo: lo pone la orden, y para saber cuál es hay que entender la
// descripción («the building opposite the yellow building with three
// windows»). Idea del usuario, 21-dic-2026.
//
// Regla de oro (la vigila el test): cada descripción señala UNA sola pieza
// en esa escena. Por eso todo se construye filtrando: una descripción solo
// se usa si, aplicada a la escena, deja exactamente la pieza buscada.

// Las frases salen en el idioma que se aprende (lib/maquinaLocaIdiomas): aquí
// solo se decide QUÉ pieza es; C() y B() dan las frases de la calle y los libros.
import { L, pule } from './maquinaLocaIdiomas'
const C = () => L().calle
const B = () => L().libros
const COLORES = ['red', 'blue', 'green', 'yellow', 'orange', 'purple']
const elige = (arr, rand) => arr[Math.floor(rand() * arr.length)]
const baraja = (arr, rand) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const mayus = s => s[0].toUpperCase() + s.slice(1)
const toque = p => ({ id: p.id, act: 'tap' })

// Combinaciones de rasgos de menos a más largas; la descripción más corta
// que deje una sola pieza es la que se usa (si hay varias del mismo largo,
// una al azar, para que salgan todas las palabras y no solo el color).
function describe(piezas, p, rasgos, frase, rand, { max = 3 } = {}) {
  const combos = []
  const n = rasgos.length
  for (let mask = 1; mask < 1 << n; mask++) {
    const rs = rasgos.filter((_, i) => mask & (1 << i))
    if (rs.length > max) continue
    if (rs.some(r => !r.vale(p))) continue
    const iguales = piezas.filter(x => rs.every(r => r.igual(x, p)))
    if (iguales.length === 1) combos.push(rs)
  }
  if (!combos.length) return null
  const corta = Math.min(...combos.map(c => c.length))
  return frase(p, elige(combos.filter(c => c.length === corta), rand))
}

// ════════════════════════════════ LA CALLE ════════════════════════════════
// Dos filas de 4 edificios con la calle en medio. Fila 1 = «this side of the
// street» (abajo, la de quien mira); fila 0 = «the other side».

export function genCalle(rand, { nivel = 'facil' } = {}) {
  const colores = nivel === 'facil' ? baraja([...COLORES, ...COLORES], rand).slice(0, 8) : Array.from({ length: 8 }, () => elige(COLORES, rand))
  const piezas = colores.map((color, i) => {
    const pisos = rand() < 0.5 ? 1 : 2
    return {
      id: i, tipo: 'edificio', fila: i < 4 ? 0 : 1, col: i % 4, color,
      pisos, tejado: rand() < 0.5 ? 'flat' : 'pointed',
      ventanas: 1 + Math.floor(rand() * (pisos === 1 ? 3 : 4)),
    }
  })
  return { escena: 'calle', letrero: C().letrero, piezas }
}

const R_EDIF = [
  { k: 'color', vale: () => true, igual: (a, b) => a.color === b.color },
  { k: 'tejado', vale: () => true, igual: (a, b) => a.tejado === b.tejado },
  { k: 'pisos', vale: () => true, igual: (a, b) => a.pisos === b.pisos },
  { k: 'ventanas', vale: () => true, igual: (a, b) => a.ventanas === b.ventanas },
]
// Solo los rasgos elegidos pasan a la frase.
const soloRasgos = (p, rs) => Object.fromEntries(rs.map(r => [r.k, p[r.k]]))
const fraseEdificio = (p, rs) => C().edificio(soloRasgos(p, rs))
const descEdif = (m, p, rand, max) => describe(m.piezas, p, R_EDIF, fraseEdificio, rand, { max })
const en = (m, fila, col) => m.piezas.find(p => p.fila === fila && p.col === col)

// Formas de señalar un edificio por su sitio: devuelve { donde, ref: [ids] }
function sitiosDe(m, p, rand) {
  const out = []
  const opuesto = en(m, 1 - p.fila, p.col)
  const d = descEdif(m, opuesto, rand, 2)
  if (d) out.push({ donde: C().enfrente(d), mira: [opuesto.id] })
  const izq = en(m, p.fila, p.col - 1), der = en(m, p.fila, p.col + 1)
  if (der) { const d2 = descEdif(m, der, rand, 2); if (d2) out.push({ donde: C().izquierda(d2), mira: [der.id] }) }
  if (izq) { const d2 = descEdif(m, izq, rand, 2); if (d2) out.push({ donde: C().derecha(d2), mira: [izq.id] }) }
  // «next to» solo si el de referencia está en una punta (un solo vecino)
  for (const v of [izq, der]) {
    if (v && (v.col === 0 || v.col === 3)) { const d2 = descEdif(m, v, rand, 2); if (d2) out.push({ donde: C().alLado(d2), mira: [v.id] }) }
  }
  if (izq && der) {
    const a = descEdif(m, izq, rand, 1), b = descEdif(m, der, rand, 1)
    if (a && b) out.push({ donde: C().entre(a, b), mira: [izq.id, der.id] })
  }
  out.push({ donde: C().enPos(p.col, p.fila), mira: [] })
  return out
}

// Un sitio (banco, cafetería…) con su artículo, distinto de los ya usados.
function nombreYOrden(rand, usados = []) {
  return { n: elige(L().sitios.filter(s => !usados.includes(s.n)), rand) }
}
const ordenCalle = (rand, sitio) => elige(C().verbos, rand)(sitio)

const PLANT_CALLE = {
  facil: [
    [1, (m, r) => {
      const p = elige(m.piezas, r)
      const d = descEdif(m, p, r, 1)
      if (!d) return null
      const { n } = nombreYOrden(r)
      return { texto: `${C().es(n, d)} ${ordenCalle(r, n)}`, pasos: [toque(p)], ids: [p.id] }
    }],
  ],
  medio: [
    [3, (m, r) => {
      const p = elige(m.piezas, r)
      const s = elige(sitiosDe(m, p, r).filter(x => x.mira.length), r)
      if (!s) return null
      const { n } = nombreYOrden(r)
      return { texto: `${C().es(n, s.donde)} ${ordenCalle(r, n)}`, pasos: [toque(p)], ids: [p.id], mira: s.mira }
    }],
    [1, (m, r) => {
      const p = elige(m.piezas, r)
      const { n } = nombreYOrden(r)
      return { texto: `${C().es(n, C().enPos(p.col, p.fila))} ${ordenCalle(r, n)}`, pasos: [toque(p)], ids: [p.id] }
    }],
  ],
  dificil: [
    // Condición sobre el edificio: si tiene…, entra; si no, el de enfrente
    [3, (m, r) => {
      const p = elige(m.piezas, r)
      const s = elige(sitiosDe(m, p, r), r)
      const opuesto = en(m, 1 - p.fila, p.col)
      const rasgo = elige(['tejado', 'pisos', 'ventanas'], r)
      let cond, si
      if (rasgo === 'tejado') { const t = elige(['flat', 'pointed'], r); cond = C().condTejado(t); si = p.tejado === t }
      else if (rasgo === 'pisos') { const f = elige([1, 2], r); cond = C().condPisos(f); si = p.pisos === f }
      else { const v = 1 + Math.floor(r() * 3); cond = C().condVentanas(v); si = p.ventanas > v }
      const { n } = nombreYOrden(r)
      const ok = si ? p : opuesto
      return { texto: C().siEntra(n, s.donde, cond), pasos: [toque(ok)], ids: [ok.id], mira: [...s.mira, p.id] }
    }],
    // El que más ventanas tiene de un lado de la calle
    [1, (m, r) => {
      const fila = r() < 0.5 ? 0 : 1
      const lado = m.piezas.filter(p => p.fila === fila)
      const max = Math.max(...lado.map(p => p.ventanas))
      const top = lado.filter(p => p.ventanas === max)
      if (top.length !== 1) return null
      const { n } = nombreYOrden(r)
      return { texto: `${C().masVentanas(n, fila)} ${ordenCalle(r, n)}`, pasos: [toque(top[0])], ids: [top[0].id], mira: lado.map(p => p.id) }
    }],
    // Negativa: no es ese, es el de enfrente
    [1, (m, r) => {
      const p = elige(m.piezas, r)
      const d = descEdif(m, p, r, 2)
      if (!d) return null
      const opuesto = en(m, 1 - p.fila, p.col)
      const { n } = nombreYOrden(r)
      return { texto: `${C().noEs(n, d)} ${ordenCalle(r, n)}`, pasos: [toque(opuesto)], ids: [opuesto.id], mira: [p.id] }
    }],
    // Dos sitios seguidos
    [1, (m, r) => {
      const [p, q] = baraja(m.piezas, r)
      const a = descEdif(m, p, r, 2), b = elige(sitiosDe(m, q, r).filter(x => x.mira.length), r)
      if (!a || !b) return null
      const n1 = nombreYOrden(r), n2 = nombreYOrden(r, [n1.n.n])
      return { texto: C().dos(n1.n, a, n2.n, b.donde), pasos: [toque(p), toque(q)], ids: [p.id, q.id], mira: b.mira }
    }],
  ],
}

// ════════════════════════════════ LOS LIBROS ═══════════════════════════════
// Tres pilas de libros tumbados sobre la mesa. `pila` 0-2 (izquierda,
// centro, derecha), `alt` 0 = abajo. Grosor 0 fino, 1 normal, 2 gordo.
const PILAS = () => B().pilas
const ALTURAS = [[3, 2, 2], [3, 3, 1], [2, 3, 2], [3, 1, 3], [2, 2, 3]]

export function genLibros(rand, { nivel = 'facil' } = {}) {
  const alturas = elige(ALTURAS, rand)
  const total = alturas.reduce((a, b) => a + b, 0)
  const colores = nivel === 'facil' ? baraja([...COLORES, ...COLORES], rand).slice(0, total) : Array.from({ length: total }, () => elige(COLORES, rand))
  const piezas = []
  let id = 0
  alturas.forEach((h, pila) => {
    for (let alt = 0; alt < h; alt++) {
      piezas.push({ id, tipo: 'libro', pila, alt, color: colores[id], grosor: Math.floor(rand() * 3), marca: rand() < 0.3 })
      id++
    }
  })
  return { escena: 'libros', piezas, alturas }
}

const R_LIBRO = [
  { k: 'color', vale: () => true, igual: (a, b) => a.color === b.color },
  // solo se dice «thin» o «thick» (el normal no tiene palabra)
  { k: 'grosor', vale: p => p.grosor !== 1, igual: (a, b) => a.grosor === b.grosor },
  { k: 'marca', vale: () => true, igual: (a, b) => a.marca === b.marca },
]
const fraseLibro = (p, rs) => B().libro(soloRasgos(p, rs))
const descLibro = (m, p, rand, max) => describe(m.piezas, p, R_LIBRO, fraseLibro, rand, { max })
const libroEn = (m, pila, alt) => m.piezas.find(p => p.pila === pila && p.alt === alt)
const altura = (m, pila) => m.piezas.filter(p => p.pila === pila).length
const PIDE = () => B().pide

function sitiosLibro(m, p, rand) {
  const out = []
  const encima = libroEn(m, p.pila, p.alt + 1), debajo = libroEn(m, p.pila, p.alt - 1)
  if (encima) { const d = descLibro(m, encima, rand, 2); if (d) out.push({ donde: B().debajo(d), mira: [encima.id] }) }
  if (debajo) { const d = descLibro(m, debajo, rand, 2); if (d) out.push({ donde: B().encima(d), mira: [debajo.id] }) }
  if (encima && debajo) {
    const a = descLibro(m, encima, rand, 1), b = descLibro(m, debajo, rand, 1)
    if (a && b) out.push({ donde: B().entre(a, b), mira: [encima.id, debajo.id] })
  }
  const h = altura(m, p.pila)
  if (h > 1 && p.alt === h - 1) out.push({ donde: B().arriba(PILAS()[p.pila]), mira: [] })
  if (h > 1 && p.alt === 0) out.push({ donde: B().abajo(PILAS()[p.pila]), mira: [] })
  if (h === 3 && p.alt === 1) out.push({ donde: B().medio(PILAS()[p.pila]), mira: [] })
  return out
}

const PLANT_LIBROS = {
  facil: [
    [1, (m, r) => {
      const p = elige(m.piezas, r)
      const d = descLibro(m, p, r, 1)
      return d ? { texto: `${elige(PIDE(), r)} ${d}.`, pasos: [toque(p)], ids: [p.id] } : null
    }],
    [1, (m, r) => {
      const p = elige(m.piezas, r)
      const d = descLibro(m, p, r, 2)
      return d ? { texto: `${elige(PIDE(), r)} ${d}.`, pasos: [toque(p)], ids: [p.id] } : null
    }],
  ],
  medio: [
    [3, (m, r) => {
      const p = elige(m.piezas, r)
      const s = elige(sitiosLibro(m, p, r), r)
      return s ? { texto: `${elige(PIDE(), r)} ${s.donde}.`, pasos: [toque(p)], ids: [p.id], mira: s.mira } : null
    }],
    [1, (m, r) => {
      const [p, q] = baraja(m.piezas, r)
      const a = descLibro(m, p, r, 2), b = descLibro(m, q, r, 2)
      return a && b ? { texto: B().luego(elige(PIDE(), r), a, b), pasos: [toque(p), toque(q)], ids: [p.id, q.id] } : null
    }],
  ],
  dificil: [
    // Superlativo dentro de un color o de una pila
    [2, (m, r) => {
      const porColor = r() < 0.5
      const grupoDe = porColor ? elige(m.piezas, r).color : Math.floor(r() * 3)
      const grupo = m.piezas.filter(p => (porColor ? p.color === grupoDe : p.pila === grupoDe))
      if (grupo.length < 2) return null
      const gordo = r() < 0.5
      const ext = gordo ? Math.max(...grupo.map(p => p.grosor)) : Math.min(...grupo.map(p => p.grosor))
      const top = grupo.filter(p => p.grosor === ext)
      if (top.length !== 1) return null
      const texto = porColor ? B().supColor(elige(PIDE(), r), gordo, grupoDe) : B().supPila(elige(PIDE(), r), gordo, PILAS()[grupoDe])
      return { texto, pasos: [toque(top[0])], ids: [top[0].id], mira: grupo.map(p => p.id) }
    }],
    // Condición sobre el libro de arriba de una pila
    [2, (m, r) => {
      const pila = Math.floor(r() * 3)
      const h = altura(m, pila)
      if (h < 2) return null
      const arriba = libroEn(m, pila, h - 1), abajo = libroEn(m, pila, h - 2)
      const rasgo = elige(['marca', 'color', 'grosor'], r)
      let cond, si
      if (rasgo === 'marca') { cond = B().condMarca; si = arriba.marca }
      else if (rasgo === 'color') { const c = r() < 0.5 ? arriba.color : elige(COLORES, r); cond = B().condColor(c); si = arriba.color === c }
      else { const g = r() < 0.5 ? 0 : 2; cond = B().condGrosor(g); si = arriba.grosor === g }
      const ok = si ? arriba : abajo
      return { texto: B().siArriba(PILAS()[pila], cond), pasos: [toque(ok)], ids: [ok.id], mira: [arriba.id] }
    }],
    // Negativa: ese no, el de debajo
    [1, (m, r) => {
      const p = elige(m.piezas.filter(x => x.alt > 0), r)
      const d = p && descLibro(m, p, r, 2)
      if (!d) return null
      const ok = libroEn(m, p.pila, p.alt - 1)
      return { texto: B().noCojas(d), pasos: [toque(ok)], ids: [ok.id], mira: [p.id] }
    }],
  ],
}

// ═══════════════════════════════════ común ═════════════════════════════════
const ESCENAS = { calle: { gen: genCalle, plant: PLANT_CALLE }, libros: { gen: genLibros, plant: PLANT_LIBROS } }
export const NOMBRES_ESCENA = Object.keys(ESCENAS)

function eligePeso(lista, rand) {
  const total = lista.reduce((s, [w]) => s + w, 0)
  let x = rand() * total
  for (const [w, f] of lista) { if ((x -= w) < 0) return f }
  return lista[0][1]
}

export function genEscena(escena, rand, nivel) {
  const { gen, plant } = ESCENAS[escena]
  for (let intento = 0; intento < 20; intento++) {
    const m = gen(rand, { nivel })
    for (let i = 0; i < 40; i++) {
      const o = eligePeso(plant[nivel] ?? plant.facil, rand)(m, rand)
      if (o) return { maquina: m, orden: { ...o, texto: pule(mayus(o.texto), L().id) } }
    }
  }
  throw new Error(`[maquina-loca] sin orden para ${escena}/${nivel}`)
}
