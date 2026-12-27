// La Fiesta: proporcionalidad directa e inversa preparando una fiesta de
// cumpleaños (sirve todo el año). Cada ronda se resuelve con las manos:
//
//   receta     la receta es para A personas y vienen B: llena el bol con
//              bolsitas de 500/100/50/10 g (o de 5/1 unidades)
//   compra     un paquete de n cuesta P €; con X € justos, ¿cuántos metes en
//              el carro? (se tocan los productos de la estantería)
//   tabla      tabla de proporcionalidad con dos huecos (directa o inversa)
//   inversa    A amigos tardan T minutos en inflar los globos; ¿y B?
//   clasifica  tres situaciones a su caja: directa, inversa o ninguna
//   reparto    premio de la rifa repartido según las papeletas de cada uno
//
// Todo es entero (gramos múltiplos de 10, céntimos, minutos), así que la
// comprobación es exacta y la respuesta siempre se puede construir.

import { contrae, cuantos } from './numeros'

const s = (l, es, en, ca) => contrae(l === 'en' ? en : l === 'ca' ? ca : es, l)
const ent = (rand, a, b) => a + Math.floor(rand() * (b - a + 1))
const elige = (rand, xs) => xs[Math.floor(rand() * xs.length)]
function baraja(rand, xs) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export const NIVELES = {
  facil: { tipos: ['receta', 'compra', 'clasifica', 'receta', 'compra'] },
  medio: { tipos: ['receta', 'compra', 'tabla', 'inversa', 'clasifica'] },
  dificil: { tipos: ['receta', 'tabla', 'inversa', 'reparto', 'clasifica', 'tabla'] },
}

// ── Formato ────────────────────────────────────────────────────────────────
const fmtCache = {}
export function eur(c, l = 'es') {
  const k = l
  fmtCache[k] ??= new Intl.NumberFormat(l === 'en' ? 'en-GB' : l === 'ca' ? 'ca-ES' : 'es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return `${fmtCache[k].format(c / 100)} €`
}
const numFmt = {}
export function num(n, l = 'es') {
  numFmt[l] ??= new Intl.NumberFormat(l === 'en' ? 'en-GB' : l === 'ca' ? 'ca-ES' : 'es-ES', { useGrouping: true })
  return numFmt[l].format(n)
}

// ── Recetas (por persona) ──────────────────────────────────────────────────
// unidad: 'g' | 'ml' | 'u' (unidades). porPersona en esa unidad: con gramos y
// mililitros es múltiplo de 10 para que el resultado se monte con bolsitas.
export const RECETAS = {
  limonada: { emoji: '🍋', nombre: { es: 'Limonada', en: 'Lemonade', ca: 'Llimonada' }, ing: [
    { id: 'limones', unidad: 'u', porPersona: 1, nombre: { es: 'limones', en: 'lemons', ca: 'llimones' } },
    { id: 'azucar', unidad: 'g', porPersona: 20, nombre: { es: 'azúcar', en: 'sugar', ca: 'sucre' } },
    { id: 'agua', f: true, unidad: 'ml', porPersona: 250, nombre: { es: 'agua', en: 'water', ca: 'aigua' } },
  ] },
  bizcocho: { emoji: '🎂', nombre: { es: 'Bizcocho', en: 'Sponge cake', ca: 'Pa de pessic' }, ing: [
    { id: 'harina', f: true, unidad: 'g', porPersona: 50, nombre: { es: 'harina', en: 'flour', ca: 'farina' } },
    { id: 'azucar', unidad: 'g', porPersona: 40, nombre: { es: 'azúcar', en: 'sugar', ca: 'sucre' } },
    { id: 'leche', f: true, unidad: 'ml', porPersona: 30, nombre: { es: 'leche', en: 'milk', ca: 'llet' } },
    { id: 'huevos', unidad: 'u', porPersona: 1, nombre: { es: 'huevos', en: 'eggs', ca: 'ous' } },
  ] },
  pizza: { emoji: '🍕', nombre: { es: 'Pizzas caseras', en: 'Homemade pizzas', ca: 'Pizzes casolanes' }, ing: [
    { id: 'harina', f: true, unidad: 'g', porPersona: 120, nombre: { es: 'harina', en: 'flour', ca: 'farina' } },
    { id: 'queso', unidad: 'g', porPersona: 60, nombre: { es: 'queso', en: 'cheese', ca: 'formatge' } },
    { id: 'tomate', unidad: 'g', porPersona: 40, nombre: { es: 'tomate', en: 'tomato sauce', ca: 'tomàquet' } },
  ] },
  batido: { emoji: '🍓', nombre: { es: 'Batido de fresa', en: 'Strawberry milkshake', ca: 'Batut de maduixa' }, ing: [
    { id: 'leche', f: true, unidad: 'ml', porPersona: 200, nombre: { es: 'leche', en: 'milk', ca: 'llet' } },
    { id: 'fresas', f: true, pl: true, unidad: 'u', porPersona: 4, nombre: { es: 'fresas', en: 'strawberries', ca: 'maduixes' } },
    { id: 'helado', unidad: 'g', porPersona: 50, nombre: { es: 'helado', en: 'ice cream', ca: 'gelat' } },
  ] },
  palomitas: { emoji: '🍿', nombre: { es: 'Palomitas', en: 'Popcorn', ca: 'Crispetes' }, ing: [
    { id: 'maiz', unidad: 'g', porPersona: 30, nombre: { es: 'maíz', en: 'popcorn kernels', ca: 'blat de moro' } },
    { id: 'aceite', unidad: 'ml', porPersona: 10, nombre: { es: 'aceite', en: 'oil', ca: 'oli' } },
  ] },
}
export const BOLSITAS = { g: [500, 100, 50, 10], ml: [500, 100, 50, 10], u: [5, 1] }
export const unidadTxt = (u, l) => (u === 'g' ? 'g' : u === 'ml' ? 'ml' : s(l, 'ud.', 'pcs', 'u.'))
export const cantidad = (q, u, l) => (u === 'u' ? num(q, l) : `${num(q, l)} ${unidadTxt(u, l)}`)

function genReceta(rand, nivel) {
  const receta = elige(rand, Object.keys(RECETAS))
  const ing = RECETAS[receta].ing
  const pregunta = elige(rand, ing.filter(i => i.porPersona > 1)).id // «1 por persona» sería decir B
  let A, B
  if (nivel === 'facil') {
    A = elige(rand, [2, 3, 4, 5, 6])
    const f = elige(rand, A >= 4 && A % 2 === 0 ? [2, 3, 0.5] : [2, 3])
    B = A * f
  } else {
    do { A = elige(rand, [2, 3, 4, 5, 6, 8, 10]); B = ent(rand, 3, 15) } while (B === A || B % A === 0 || A % B === 0)
  }
  return { tipo: 'receta', receta, pregunta, A, B }
}
export const ingDe = r => RECETAS[r.receta].ing.find(i => i.id === r.pregunta)

// ── Compra ─────────────────────────────────────────────────────────────────
export const PRODUCTOS = {
  patatas: { emoji: '🥔', nombre: { es: 'bolsas de patatas', en: 'bags of crisps', ca: 'bosses de patates' }, uno: { es: 'bolsa', en: 'bag', ca: 'bossa' } },
  refresco: { m: true, emoji: '🥤', nombre: { es: 'refrescos', en: 'fizzy drinks', ca: 'refrescos' }, uno: { es: 'refresco', en: 'drink', ca: 'refresc' } },
  globos: { emoji: '🎈', nombre: { es: 'bolsas de globos', en: 'packs of balloons', ca: 'bosses de globus' }, uno: { es: 'bolsa', en: 'pack', ca: 'bossa' } },
  velas: { emoji: '🕯️', nombre: { es: 'cajas de velas', en: 'boxes of candles', ca: 'capses d’espelmes' }, uno: { es: 'caja', en: 'box', ca: 'capsa' } },
  caramelos: { emoji: '🍬', nombre: { es: 'bolsas de caramelos', en: 'bags of sweets', ca: 'bosses de caramels' }, uno: { es: 'bolsa', en: 'bag', ca: 'bossa' } },
  zumo: { m: true, emoji: '🍊', nombre: { es: 'zumos', en: 'juice boxes', ca: 'sucs' }, uno: { es: 'zumo', en: 'juice box', ca: 'suc' } },
}
function genCompra(rand, nivel) {
  const producto = elige(rand, Object.keys(PRODUCTOS))
  const n = ent(rand, 2, 5)
  const u = 5 * ent(rand, 8, 50) // 40 céntimos – 2,50 € la unidad
  let m
  if (nivel === 'facil') m = n * ent(rand, 2, 3)
  else do { m = ent(rand, 3, 12) } while (m === n || m % n === 0)
  return { tipo: 'compra', producto, n, precio: n * u, presupuesto: m * u, bueno: m }
}

// ── Tabla ──────────────────────────────────────────────────────────────────
// x: primera fila; y: segunda. Directa y = k·x, inversa x·y = K.
export const TABLAS = {
  directa: [
    { x: { es: 'Invitados', en: 'Guests', ca: 'Convidats' }, y: { es: 'Trozos de pizza', en: 'Pizza slices', ca: 'Talls de pizza' }, k: [2, 3] },
    { x: { es: 'Bolsas de globos', en: 'Packs of balloons', ca: 'Bosses de globus' }, y: { es: 'Globos', en: 'Balloons', ca: 'Globus' }, k: [6, 8, 10, 12] },
    { x: { es: 'Litros de limonada', en: 'Litres of lemonade', ca: 'Litres de llimonada' }, y: { es: 'Vasos', en: 'Glasses', ca: 'Gots' }, k: [4, 5] },
    { x: { es: 'Horas de DJ', en: 'Hours of DJ', ca: 'Hores de DJ' }, y: { es: 'Euros', en: 'Euros', ca: 'Euros' }, k: [25, 30, 40] },
  ],
  inversa: [
    { x: { es: 'Amigos inflando globos', en: 'Friends blowing up balloons', ca: 'Amics inflant globus' }, y: { es: 'Minutos', en: 'Minutes', ca: 'Minuts' }, K: [60, 120] },
    { x: { es: 'Niños que se reparten la bolsa', en: 'Children sharing the bag', ca: 'Nens que es reparteixen la bossa' }, y: { es: 'Caramelos para cada uno', en: 'Sweets each', ca: 'Caramels per a cadascun' }, K: [24, 36, 48, 60] },
    { x: { es: 'Mesas', en: 'Tables', ca: 'Taules' }, y: { es: 'Invitados por mesa', en: 'Guests per table', ca: 'Convidats per taula' }, K: [24, 36, 48] },
  ],
}
const divisores = K => Array.from({ length: K }, (_, i) => i + 1).filter(d => K % d === 0)
function genTabla(rand, nivel) {
  const clase = nivel === 'dificil' && rand() < 0.5 ? 'inversa' : 'directa'
  const ctx = ent(rand, 0, TABLAS[clase].length - 1)
  const def = TABLAS[clase][ctx]
  let xs, ys
  if (clase === 'directa') {
    const k = elige(rand, def.k)
    const base = baraja(rand, [1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 4).sort((a, b) => a - b)
    xs = base; ys = xs.map(x => k * x)
  } else {
    const K = elige(rand, def.K)
    const ds = divisores(K).filter(d => d > 1 && d < K && d <= 12)
    xs = baraja(rand, ds).slice(0, 4).sort((a, b) => a - b); ys = xs.map(x => K / x)
  }
  // Huecos: nunca la primera columna (es la que da la pista)
  const huecos = baraja(rand, [1, 2, 3]).slice(0, 2).sort()
  return { tipo: 'tabla', clase, ctx, xs, ys, huecos }
}

// ── Inversa (una pregunta) ─────────────────────────────────────────────────
export const INVERSAS = {
  globos: { emoji: '🎈', K: [60, 72, 90, 120] },
  caramelos: { emoji: '🍬', K: [24, 36, 48, 60] },
  pizza: { emoji: '🍕', K: [12, 24, 36] },
  mesas: { emoji: '🍽️', K: [24, 30, 36, 48] },
}
function genInversa(rand) {
  const ctx = elige(rand, Object.keys(INVERSAS))
  const K = elige(rand, INVERSAS[ctx].K)
  const ds = divisores(K).filter(d => d >= 2 && d <= 12)
  let A, B
  do { A = elige(rand, ds); B = elige(rand, ds) } while (A === B || K / A < 2 || K / B < 2) // nunca «1 trozos»
  return { tipo: 'inversa', ctx, A, B, K, bueno: K / B }
}

// ── Clasifica ──────────────────────────────────────────────────────────────
// Solo situaciones de libro sin discusión. «Ninguna» = hay relación o no,
// pero no es proporcional (cuota fija, área del cuadrado, edad y altura).
export const SITUACIONES = [
  { id: 'entradas', c: 'directa', t: { es: 'Número de entradas del cine y lo que pagas', en: 'Number of cinema tickets and what you pay', ca: 'Nombre d’entrades del cinema i el que pagues' } },
  { id: 'naranjas', c: 'directa', t: { es: 'Kilos de naranjas y su precio', en: 'Kilos of oranges and their price', ca: 'Quilos de taronges i el seu preu' } },
  { id: 'vasos', c: 'directa', t: { es: 'Invitados y vasos que necesitas (uno cada uno)', en: 'Guests and the glasses you need (one each)', ca: 'Convidats i gots que necessites (un per cap)' } },
  { id: 'distancia', c: 'directa', t: { es: 'Tiempo andando a paso constante y distancia recorrida', en: 'Time walking at a steady pace and distance covered', ca: 'Temps caminant a pas constant i distància recorreguda' } },
  { id: 'gasolina', c: 'directa', t: { es: 'Litros de gasolina y lo que cuestan', en: 'Litres of petrol and what they cost', ca: 'Litres de gasolina i el que costen' } },
  { id: 'pizza', c: 'inversa', t: { es: 'Amigos que se reparten una pizza y trozos para cada uno', en: 'Friends sharing a pizza and slices each', ca: 'Amics que es reparteixen una pizza i talls per a cadascun' } },
  { id: 'pintores', c: 'inversa', t: { es: 'Pintores (igual de rápidos) y días que tardan en pintar la casa', en: 'Painters (equally fast) and days to paint the house', ca: 'Pintors (igual de ràpids) i dies que triguen a pintar la casa' } },
  { id: 'velocidad', c: 'inversa', t: { es: 'Velocidad del coche y tiempo para hacer el mismo viaje', en: 'Speed of the car and time for the same journey', ca: 'Velocitat del cotxe i temps per fer el mateix viatge' } },
  { id: 'grifos', c: 'inversa', t: { es: 'Grifos iguales abiertos y tiempo para llenar la piscina', en: 'Identical taps open and time to fill the pool', ca: 'Aixetes iguals obertes i temps per omplir la piscina' } },
  { id: 'edad', c: 'ninguna', t: { es: 'Edad de una persona y su altura', en: 'A person’s age and their height', ca: 'Edat d’una persona i la seva alçada' } },
  { id: 'cuadrado', c: 'ninguna', t: { es: 'Lado de un cuadrado y su área', en: 'Side of a square and its area', ca: 'Costat d’un quadrat i la seva àrea' } },
  { id: 'taxi', c: 'ninguna', t: { es: 'Kilómetros en taxi y precio, con bajada de bandera', en: 'Taxi kilometres and the fare, with a fixed starting charge', ca: 'Quilòmetres en taxi i preu, amb baixada de bandera' } },
  { id: 'gimnasio', c: 'ninguna', t: { es: 'Cuota del gimnasio con matrícula y meses que vas', en: 'Gym membership with a joining fee and months you go', ca: 'Quota del gimnàs amb matrícula i mesos que hi vas' } },
]
export const CLASES = ['directa', 'inversa', 'ninguna']
function genClasifica(rand, nivel) {
  const pool = nivel === 'facil' ? SITUACIONES.filter(x => x.c !== 'ninguna') : SITUACIONES
  let ids
  do { ids = baraja(rand, pool).slice(0, 3) } while (nivel !== 'facil' && new Set(ids.map(x => x.c)).size < 2)
  return { tipo: 'clasifica', items: ids.map(x => x.id), clases: nivel === 'facil' ? ['directa', 'inversa'] : CLASES }
}
export const situacion = id => SITUACIONES.find(x => x.id === id)

// ── Reparto ────────────────────────────────────────────────────────────────
export const NOMBRES = { es: ['Ana', 'Bruno', 'Carla'], en: ['Amy', 'Ben', 'Chloe'], ca: ['Anna', 'Biel', 'Clara'] }
function genReparto(rand) {
  let partes
  do { partes = [ent(rand, 1, 6), ent(rand, 1, 6), ent(rand, 1, 6)] } while (new Set(partes).size < 2)
  const suma = partes.reduce((a, b) => a + b, 0)
  let u
  do { u = ent(rand, 2, 12) } while (u * suma > 150 || u * suma < 20)
  return { tipo: 'reparto', partes, total: u * suma, bueno: partes.map(p => p * u) }
}

// ── Generador ──────────────────────────────────────────────────────────────
let seq = 0
export function genRonda(nivel = 'facil', { rand = Math.random, evitar = null } = {}) {
  const cfg = NIVELES[nivel] ?? NIVELES.facil
  let tipo
  do { tipo = elige(rand, cfg.tipos) } while (tipo === evitar && new Set(cfg.tipos).size > 1)
  const g = { receta: genReceta, compra: genCompra, tabla: genTabla, inversa: genInversa, clasifica: genClasifica, reparto: genReparto }[tipo]
  return { id: ++seq, nivel, ...g(rand, nivel) }
}
// El examen pide sus rondas seguidas: no repetir tipo dos veces seguidas.
const ultimoExamen = {}
export const genRound = (difficulty = 'facil') => {
  const r = genRonda(difficulty, { evitar: ultimoExamen[difficulty] })
  ultimoExamen[difficulty] = r.tipo
  return r
}

// Respuesta correcta como texto comparable
export function solucion(r) {
  switch (r.tipo) {
    case 'receta': { const i = ingDe(r); return String(i.porPersona * r.B) }
    case 'compra': return String(r.bueno)
    case 'tabla': return r.huecos.map(h => r.ys[h]).join('|')
    case 'inversa': return String(r.bueno)
    case 'clasifica': return r.items.map(id => situacion(id).c).join('|')
    case 'reparto': return r.bueno.join('|')
    default: return ''
  }
}
export function esCorrecta(r, x) {
  if (x == null) return false
  return String(x).replace(/\s/g, '') === solucion(r)
}

// ── Textos ─────────────────────────────────────────────────────────────────
export function enunciado(r, l) {
  switch (r.tipo) {
    case 'receta': {
      const R = RECETAS[r.receta]; const i = ingDe(r)
      return s(l,
        `La receta de ${R.nombre.es.toLowerCase()} es para ${r.A} personas, pero venís ${r.B}. ¿Cuánt${i.f ? "a" : "o"}${i.pl ? "s" : ""} ${i.nombre.es} necesitas?`,
        `The ${R.nombre.en.toLowerCase()} recipe serves ${r.A}, but there are ${r.B} of you. How ${i.pl ? "many" : "much"} ${i.nombre.en} do you need?`,
        `La recepta de ${R.nombre.ca.toLowerCase()} és per a ${r.A} persones, però veniu ${r.B}. ${i.pl ? (i.f ? "Quantes" : "Quants") : i.f ? "Quanta" : "Quant"} ${i.nombre.ca} necessites?`)
    }
    case 'compra': {
      const p = PRODUCTOS[r.producto]
      return s(l,
        `${r.n} ${p.nombre.es} cuestan ${eur(r.precio, l)}. Tienes ${eur(r.presupuesto, l)} y quieres gastarlo justo: ¿cuánt${p.m ? "os" : "as"} metes en el carro?`,
        `${r.n} ${p.nombre.en} cost ${eur(r.precio, l)}. You have ${eur(r.presupuesto, l)} and want to spend exactly that: how many go in the trolley?`,
        `${r.n} ${p.nombre.ca} costen ${eur(r.precio, l)}. Tens ${eur(r.presupuesto, l)} i els vols gastar justos: quant${p.m ? "s" : "es"} en poses al carro?`)
    }
    case 'tabla': return s(l, 'Completa la tabla: ¿qué número va en cada hueco?', 'Complete the table: which number goes in each gap?', 'Completa la taula: quin nombre va a cada buit?')
    case 'inversa': return textoInversa(r, l)
    case 'clasifica': return s(l, 'Cada situación a su caja: ¿proporcionalidad directa, inversa o ninguna?', 'Put each situation in its box: direct proportion, inverse proportion or neither?', 'Cada situació a la seva capsa: proporcionalitat directa, inversa o cap?')
    case 'reparto': {
      const [a, b, c] = NOMBRES[l] ?? NOMBRES.es
      return s(l,
        `En la rifa de la fiesta, ${a} compró ${cuantos(r.partes[0], 'papeleta', 'papeletas')}, ${b} ${r.partes[1]} y ${c} ${r.partes[2]}. Os toca un premio de ${r.total} €: repartidlo según las papeletas.`,
        `At the party raffle, ${a} bought ${cuantos(r.partes[0], 'ticket', 'tickets')}, ${b} ${r.partes[1]} and ${c} ${r.partes[2]}. You win ${r.total} €: share it out according to the tickets.`,
        `A la rifa de la festa, ${a} va comprar ${cuantos(r.partes[0], 'papereta', 'paperetes')}, ${b} ${r.partes[1]} i ${c} ${r.partes[2]}. Us toca un premi de ${r.total} €: repartiu-lo segons les paperetes.`)
    }
    default: return ''
  }
}

function textoInversa(r, l) {
  const { A, B, K } = r
  switch (r.ctx) {
    case 'globos': return s(l,
      `Si ${A} amigos tardan ${K / A} minutos en inflar todos los globos, ¿cuántos minutos tardan ${B} amigos igual de rápidos?`,
      `If ${A} friends take ${K / A} minutes to blow up all the balloons, how many minutes do ${B} equally fast friends take?`,
      `Si ${A} amics triguen ${K / A} minuts a inflar tots els globus, quants minuts hi triguen ${B} amics igual de ràpids?`)
    case 'caramelos': return s(l,
      `Una bolsa de caramelos da ${K / A} caramelos a cada uno si sois ${A} niños. Si sois ${B}, ¿cuántos os tocan a cada uno?`,
      `A bag of sweets gives ${K / A} sweets each if there are ${A} children. If there are ${B}, how many does each get?`,
      `Una bossa de caramels en dona ${K / A} a cadascú si sou ${A} nens. Si sou ${B}, quants en toquen a cadascú?`)
    case 'pizza': return s(l,
      `Las pizzas dan ${K / A} trozos a cada uno si sois ${A}. Si sois ${B}, ¿cuántos trozos os tocan a cada uno?`,
      `The pizzas give ${K / A} slices each if there are ${A} of you. If there are ${B} of you, how many slices does each get?`,
      `Les pizzes donen ${K / A} talls a cadascú si sou ${A}. Si sou ${B}, quants talls en toquen a cadascú?`)
    case 'mesas': return s(l,
      `Con ${A} mesas, se sientan ${K / A} invitados en cada una. Si ponéis ${B} mesas para los mismos invitados, ¿cuántos van en cada mesa?`,
      `With ${A} tables, ${K / A} guests sit at each one. If you set up ${B} tables for the same guests, how many sit at each?`,
      `Amb ${A} taules, s’asseuen ${K / A} convidats a cadascuna. Si poseu ${B} taules per als mateixos convidats, quants n’hi van a cada taula?`)
    default: return ''
  }
}
export const unidadInversa = (r, l) => ({
  globos: s(l, 'min', 'min', 'min'),
  caramelos: s(l, 'caramelos', 'sweets', 'caramels'),
  pizza: s(l, 'trozos', 'slices', 'talls'),
  mesas: s(l, 'invitados', 'guests', 'convidats'),
}[r.ctx])

export const nombreClase = (c, l) => ({
  directa: s(l, 'Directa', 'Direct', 'Directa'),
  inversa: s(l, 'Inversa', 'Inverse', 'Inversa'),
  ninguna: s(l, 'Ninguna', 'Neither', 'Cap'),
}[c])

export function explicacion(r, l) {
  switch (r.tipo) {
    case 'receta': {
      const i = ingDe(r); const q = x => cantidad(x, i.unidad, l)
      return s(l,
        `Proporcionalidad directa: el doble de personas, el doble de ${i.nombre.es}. Reduce a la unidad: ${q(i.porPersona * r.A)} ÷ ${r.A} = ${q(i.porPersona)} por persona; × ${r.B} = ${q(i.porPersona * r.B)}.`,
        `Direct proportion: twice the people, twice the ${i.nombre.en}. Work out one person’s share: ${q(i.porPersona * r.A)} ÷ ${r.A} = ${q(i.porPersona)} each; × ${r.B} = ${q(i.porPersona * r.B)}.`,
        `Proporcionalitat directa: el doble de persones, el doble de ${i.nombre.ca}. Redueix a la unitat: ${q(i.porPersona * r.A)} ÷ ${r.A} = ${q(i.porPersona)} per persona; × ${r.B} = ${q(i.porPersona * r.B)}.`)
    }
    case 'compra': {
      const u = r.precio / r.n
      return s(l,
        `Una sola cuesta ${eur(r.precio, l)} ÷ ${r.n} = ${eur(u, l)}. Con ${eur(r.presupuesto, l)}: ${eur(r.presupuesto, l)} ÷ ${eur(u, l)} = ${r.bueno}.`,
        `One costs ${eur(r.precio, l)} ÷ ${r.n} = ${eur(u, l)}. With ${eur(r.presupuesto, l)}: ${eur(r.presupuesto, l)} ÷ ${eur(u, l)} = ${r.bueno}.`,
        `Una sola costa ${eur(r.precio, l)} ÷ ${r.n} = ${eur(u, l)}. Amb ${eur(r.presupuesto, l)}: ${eur(r.presupuesto, l)} ÷ ${eur(u, l)} = ${r.bueno}.`)
    }
    case 'tabla':
      if (r.clase === 'directa') {
        const k = r.ys[0] / r.xs[0]
        return s(l,
          `Directa: la segunda fila es siempre la primera × ${k} (constante de proporcionalidad). Por eso ${r.huecos.map(h => `${r.xs[h]} × ${k} = ${r.ys[h]}`).join(' y ')}.`,
          `Direct: the second row is always the first × ${k} (the constant of proportionality). So ${r.huecos.map(h => `${r.xs[h]} × ${k} = ${r.ys[h]}`).join(' and ')}.`,
          `Directa: la segona fila és sempre la primera × ${k} (constant de proporcionalitat). Per això ${r.huecos.map(h => `${r.xs[h]} × ${k} = ${r.ys[h]}`).join(' i ')}.`)
      } else {
        const K = r.xs[0] * r.ys[0]
        return s(l,
          `Inversa: si una fila sube, la otra baja, y el producto es siempre ${K}. Por eso ${r.huecos.map(h => `${K} ÷ ${r.xs[h]} = ${r.ys[h]}`).join(' y ')}.`,
          `Inverse: when one row goes up the other goes down, and the product is always ${K}. So ${r.huecos.map(h => `${K} ÷ ${r.xs[h]} = ${r.ys[h]}`).join(' and ')}.`,
          `Inversa: si una fila puja, l’altra baixa, i el producte és sempre ${K}. Per això ${r.huecos.map(h => `${K} ÷ ${r.xs[h]} = ${r.ys[h]}`).join(' i ')}.`)
      }
    case 'inversa': return s(l,
      `Inversa: más ${r.ctx === 'mesas' ? 'mesas' : r.ctx === 'globos' ? 'amigos' : 'gente'}, ${r.ctx === 'globos' ? 'menos tiempo' : `menos ${unidadInversa(r, 'es')} para cada uno`}. El total no cambia: ${r.A} × ${r.K / r.A} = ${r.K}; ${r.K} ÷ ${r.B} = ${r.bueno}.`,
      `Inverse: more ${r.ctx === 'mesas' ? 'tables' : r.ctx === 'globos' ? 'friends' : 'people'}, ${r.ctx === 'globos' ? 'less time' : `fewer ${unidadInversa(r, 'en')} each`}. The total stays the same: ${r.A} × ${r.K / r.A} = ${r.K}; ${r.K} ÷ ${r.B} = ${r.bueno}.`,
      `Inversa: més ${r.ctx === 'mesas' ? 'taules' : r.ctx === 'globos' ? 'amics' : 'gent'}, ${r.ctx === 'globos' ? 'menys temps' : `menys ${unidadInversa(r, 'ca')} per a cadascú`}. El total no canvia: ${r.A} × ${r.K / r.A} = ${r.K}; ${r.K} ÷ ${r.B} = ${r.bueno}.`)
    case 'clasifica': return s(l,
      'Directa: si una se duplica, la otra también. Inversa: si una se duplica, la otra se reduce a la mitad. Ninguna: con una cuota fija, un área o la edad, duplicar una no duplica ni divide la otra.',
      'Direct: if one doubles, so does the other. Inverse: if one doubles, the other halves. Neither: with a fixed charge, an area or age, doubling one neither doubles nor halves the other.',
      'Directa: si una es duplica, l’altra també. Inversa: si una es duplica, l’altra es redueix a la meitat. Cap: amb una quota fixa, una àrea o l’edat, duplicar-ne una no duplica ni divideix l’altra.')
    case 'reparto': {
      const suma = r.partes.reduce((a, b) => a + b, 0); const u = r.total / suma
      return s(l,
        `Hay ${suma} papeletas en total: ${r.total} € ÷ ${suma} = ${u} € por papeleta. Cada uno recibe sus papeletas × ${u} €: ${r.bueno.join(' €, ')} €.`,
        `There are ${suma} tickets in total: ${r.total} € ÷ ${suma} = ${u} € per ticket. Each person gets their tickets × ${u} €: ${r.bueno.join(' €, ')} €.`,
        `Hi ha ${suma} paperetes en total: ${r.total} € ÷ ${suma} = ${u} € per papereta. Cadascú rep les seves paperetes × ${u} €: ${r.bueno.join(' €, ')} €.`)
    }
    default: return ''
  }
}

// Pregunta tipo test para el JSON-LD del examen (Google)
export function schemaQuestion(r, l) {
  const q = enunciado(r, l)
  // Tres falsas distintas de la buena: primero los errores típicos, y si
  // coinciden entre sí, se rellena con vecinas (paso = la unidad mínima).
  const tres = (ok, tipicas, paso) => {
    const out = new Set(tipicas.map(Math.round).filter(x => x > 0 && x !== ok))
    for (let d = 1; out.size < 3; d++) { if (ok + d * paso !== ok) out.add(ok + d * paso); if (out.size < 3 && ok - d * paso > 0) out.add(ok - d * paso) }
    return [...out].slice(0, 3)
  }
  switch (r.tipo) {
    case 'receta': {
      const i = ingDe(r); const ok = i.porPersona * r.B; const paso = BOLSITAS[i.unidad].at(-1)
      // Errores típicos: la cantidad de la receta sin cambiar y sumar la diferencia de personas
      const malas = tres(ok, [i.porPersona * r.A, i.porPersona * r.A + (r.B - r.A) * paso], paso)
      return { question: q, correctAnswer: cantidad(ok, i.unidad, l), wrongAnswers: malas.map(x => cantidad(x, i.unidad, l)) }
    }
    case 'compra': return { question: q, correctAnswer: String(r.bueno), wrongAnswers: tres(r.bueno, [r.n, r.bueno + 1], 1).map(String) }
    // Error típico: tratarla como directa (K/A · B/A)
    case 'inversa': return { question: q, correctAnswer: String(r.bueno), wrongAnswers: tres(r.bueno, [(r.K / r.A) * r.B / r.A, r.K / r.A], 1).map(String) }
    case 'reparto': {
      const fmt = xs => xs.join(' €, ') + ' €'
      const ok = fmt(r.bueno)
      const igual = Math.floor(r.total / 3)
      const malas = [...new Set([fmt([igual, igual, r.total - 2 * igual]), fmt([...r.bueno].reverse()), fmt([r.bueno[1], r.bueno[0], r.bueno[2]]), fmt(r.partes.map(p => p * 10))])].filter(x => x !== ok)
      return { question: q, correctAnswer: ok, wrongAnswers: malas.slice(0, 3) }
    }
    default: return null
  }
}
