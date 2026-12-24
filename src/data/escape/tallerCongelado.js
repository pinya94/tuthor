// Escape room de Navidad «El Taller Congelado» (castellano y catalán).
// Para jugar con la clase en el proyector, de Primaria a Bachillerato: la
// misma historia con tres niveles (los retos cambian de números y de ayudas,
// no de aventura) y dos duraciones (3 salas en 20 min o 6 en 40 min).
//
// Historia: una ola de frío ha congelado la Gran Máquina que empaqueta y
// reparte los regalos y hoy es 24 de diciembre. El elfo Turrón (en catalán,
// Torró) pide ayuda a la clase: cada sala del taller guarda una cifra del
// código de arranque.
//
// Reglas de contenido (las de siempre en Tuthor): solo datos indiscutibles y
// respuesta comprobable. Cada sala es una MECÁNICA con un conocimiento como
// llave (subir la caldera, cargar el trineo, montar las maquetas del belén,
// pintar por simetría, ordenar en el mapa, repartir postales), nunca un test
// con decorado. La corrección dice cuánto falla, no qué (es un escape room).
//
// Todo lo aleatorio recibe `rand` para poder probarlo (test
// escapeNavidad.test.js: cada reto de cada nivel tiene solución y la
// solución de las pistas es la buena).
import { CIUDADES } from '../../lib/queHoraEs'
import { PIEZAS, NOMBRE_ESTILO, VARIANTES } from '../../lib/queEstilo'

export const T = (es, ca) => ({ es, ca })
export const GUIA = T('Turrón', 'Torró')
export const PENALIZACION = 30 // segundos por comprobar mal

// Expresiones del guía (public/escape/navidad/elfo-<cara>.webp). Mientras no
// estén los dibujos, la página enseña un elfo provisional.
export const CARAS = ['habla', 'feliz', 'preocupado', 'senala', 'piensa', 'explica', 'tirita', 'celebra']
export const caraElfo = cara => `/escape/navidad/elfo-${cara}.webp`

export const NIVELES = [
  { id: 'primaria', nombre: T('Primaria', 'Primària'), sub: T('De 8 a 11 años', 'De 8 a 11 anys') },
  { id: 'eso', nombre: T('ESO', 'ESO'), sub: T('De 12 a 16 años', 'De 12 a 16 anys') },
  { id: 'experto', nombre: T('Experto', 'Expert'), sub: T('Bachillerato y adultos', 'Batxillerat i adults') },
]
export const DURACIONES = [
  { id: 'corta', minutos: 20, nombre: T('Exprés', 'Exprés'), sub: T('3 salas · 20 minutos', '3 sales · 20 minuts') },
  { id: 'completa', minutos: 40, nombre: T('Completa', 'Completa'), sub: T('6 salas · 40 minutos', '6 sales · 40 minuts') },
]

// Las salas, en el orden del plano. `corta`: entra en la versión exprés.
export const SALAS = [
  { id: 'caldera', emoji: '🔥', corta: true, nombre: T('La caldera', 'La caldera'), tema: T('Ciencias · estados del agua', 'Ciències · estats de l’aigua') },
  { id: 'carga', emoji: '🛷', corta: true, nombre: T('El almacén del trineo', 'El magatzem del trineu'), tema: T('Matemáticas · sumas y pesos', 'Matemàtiques · sumes i pesos') },
  { id: 'belen', emoji: '⛪', corta: true, nombre: T('El belén de turrón', 'El pessebre de torró'), tema: T('Arte · estilos de arquitectura', 'Art · estils d’arquitectura') },
  { id: 'copo', emoji: '❄️', nombre: T('La fábrica de copos', 'La fàbrica de flocs'), tema: T('Matemáticas · simetría', 'Matemàtiques · simetria') },
  { id: 'ruta', emoji: '🗺️', nombre: T('La sala de mapas', 'La sala de mapes'), tema: T('Geografía · husos horarios', 'Geografia · fusos horaris') },
  { id: 'postales', emoji: '💌', nombre: T('El buzón de Europa', 'La bústia d’Europa'), tema: T('Idiomas · Europa', 'Idiomes · Europa') },
]
export const salasDe = duracion => SALAS.filter(s => duracion === 'completa' || s.corta)

// ── Utilidades ──────────────────────────────────────────────────────────────
const entre = (rand, a, b) => a + Math.floor(rand() * (b - a + 1))
export function barajar(arr, rand = Math.random) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const coma = x => String(x).replace('.', ',')

// ── 1. La caldera (estados del agua y de otras sustancias) ──────────────────
// Temperaturas de fusión y de ebullición a presión normal (las de los libros).
export const SUSTANCIAS = {
  agua: { nombre: T('agua', 'aigua'), funde: 0, hierve: 100 },
  alcohol: { nombre: T('alcohol (etanol)', 'alcohol (etanol)'), funde: -114, hierve: 78 },
  mercurio: { nombre: T('mercurio', 'mercuri'), funde: -39, hierve: 357 },
  acetona: { nombre: T('acetona', 'acetona'), funde: -95, hierve: 56 },
  glicerina: { nombre: T('glicerina', 'glicerina'), funde: 18, hierve: 290 },
}
export const ESTADOS = { solido: T('sólido', 'sòlid'), liquido: T('líquido', 'líquid'), gas: T('gas', 'gas') }
export const estadoA = (s, t) => (t < SUSTANCIAS[s].funde ? 'solido' : t > SUSTANCIAS[s].hierve ? 'gas' : t === SUSTANCIAS[s].funde || t === SUSTANCIAS[s].hierve ? 'cambio' : 'liquido')
// Intervalo abierto (lo, hi) de temperaturas en que todos los tubos están como deben
export function intervaloCaldera(tubos) {
  let lo = -Infinity, hi = Infinity
  for (const { s, estado } of tubos) {
    const { funde, hierve } = SUSTANCIAS[s]
    if (estado === 'solido') hi = Math.min(hi, funde)
    else if (estado === 'gas') lo = Math.max(lo, hierve)
    else { lo = Math.max(lo, funde); hi = Math.min(hi, hierve) }
  }
  return [lo, hi]
}
export const RANGO_CALDERA = { primaria: [-30, 130], eso: [-150, 400], experto: [-150, 400] }
// En Experto el termostato va en kelvin (la tabla, en °C): hay que convertir
export const KELVIN = 273
export const enKelvin = nivel => nivel === 'experto'
export function genCaldera(nivel, rand = Math.random) {
  if (nivel === 'primaria') return { tubos: [{ s: 'agua', estado: 'liquido' }], tabla: false }
  // ESO y Experto: tres sustancias de la tabla, una de ellas sólida o gas
  const ids = Object.keys(SUSTANCIAS)
  for (;;) {
    const sel = barajar(ids, rand).slice(0, 3)
    const tubos = sel.map((s, i) => ({ s, estado: i === 0 ? (rand() < 0.5 ? 'gas' : 'solido') : 'liquido' }))
    const [lo, hi] = intervaloCaldera(tubos)
    if (hi - lo >= 10 && lo > RANGO_CALDERA[nivel][0] && hi < RANGO_CALDERA[nivel][1]) return { tubos: barajar(tubos, rand), tabla: true }
  }
}
export const calderaOk = (d, t) => { const [lo, hi] = intervaloCaldera(d.tubos); return t > lo && t < hi }
export const tubosMal = (d, t) => d.tubos.filter(x => estadoA(x.s, t) !== x.estado).length

// ── 2. El almacén del trineo (sumas, decimales y unidades) ──────────────────
// Todo en unidades enteras para no arrastrar decimales: kg en Primaria y
// gramos en ESO y Experto, con unos sacos en kg y otros en g.
export function genCarga(nivel, rand = Math.random) {
  const cfg = {
    primaria: { n: 6, buenos: 3, v: () => entre(rand, 2, 15) },
    eso: { n: 7, buenos: 3, v: () => entre(rand, 5, 60) * 50 }, // gramos: 250 g a 3 kg
    experto: { n: 8, buenos: 4, v: () => entre(rand, 10, 120) * 25 }, // gramos: 250 g a 3 kg, de 25 en 25
  }[nivel]
  for (;;) {
    const pesos = Array.from({ length: cfg.n }, cfg.v)
    if (new Set(pesos).size !== pesos.length) continue
    const buenos = barajar(pesos.map((_, i) => i), rand).slice(0, cfg.buenos)
    const objetivo = buenos.reduce((t, i) => t + pesos[i], 0)
    // Que no se pueda con menos sacos: así la pista «con N sacos» es exacta
    const subconj = []
    for (let m = 1; m < 1 << pesos.length; m++) {
      let t = 0, k = 0
      for (let i = 0; i < pesos.length; i++) if (m & (1 << i)) { t += pesos[i]; k++ }
      if (t === objetivo) subconj.push(k)
    }
    if (Math.min(...subconj) < cfg.buenos) continue
    // Fuera de Primaria, unos sacos en kg y otros en g
    const unidad = pesos.map(() => (nivel === 'primaria' ? 'kg' : rand() < 0.5 ? 'kg' : 'g'))
    if (nivel !== 'primaria' && (unidad.every(u => u === 'kg') || unidad.every(u => u === 'g'))) continue
    return { pesos, objetivo, buenos: buenos.sort((a, b) => a - b), unidad }
  }
}
export function etiquetaPeso(nivel, valor, unidad = 'kg') {
  if (nivel === 'primaria') return `${valor} kg`
  return unidad === 'kg' ? `${coma(valor / 1000)} kg` : `${valor} g`
}
export const objetivoCarga = (nivel, d) => (nivel === 'primaria' ? etiquetaPeso(nivel, d.objetivo) : `${coma(d.objetivo / 1000)} kg`)
export const sumaCarga = (d, sel) => sel.reduce((t, i) => t + d.pesos[i], 0)

// ── 3. El belén de turrón (estilos de arquitectura) ─────────────────────────
// Los elfos hacen de turrón las maquetas de los edificios del belén gigante de
// la plaza y el horno las ha derretido: hay que devolver cada pieza (arco,
// columna, rosetón, alminar…) a la maqueta de su estilo. Piezas y dibujos de
// ¿Qué estilo es? (lib/queEstilo.js, public/que-estilo).
//
// Nunca dos sitios posibles: una pieza solo entra si es RASGO (`de`) de su
// maqueta y no VALE (`vale`) en ninguna otra de la partida. En Experto el
// encargo no dice el estilo, sino dónde y cuándo, y sobran dos piezas que no
// van en ninguna maqueta.
export const ESTILOS_BELEN = {
  primaria: ['romanico', 'gotico'],
  eso: ['griego', 'romano', 'islamico', 'romanico', 'gotico', 'renacimiento', 'barroco'],
  experto: ['griego', 'romano', 'islamico', 'romanico', 'gotico', 'renacimiento', 'barroco', 'neoclasico'],
}
export const ESTILO = e => NOMBRE_ESTILO[e]
// Primaria: una ayuda junto al nombre del estilo
export const PISTA_ESTILO = {
  romanico: T('Pesado y oscuro, con muros muy gruesos', 'Pesant i fosc, amb murs molt gruixuts'),
  gotico: T('Alto, en punta y lleno de luz', 'Alt, en punta i ple de llum'),
}
// Experto: el encargo dice dónde y cuándo
export const ENCARGO = {
  griego: T('Un templo de la Atenas del siglo V a. C.', 'Un temple de l’Atenes del segle V aC'),
  romano: T('Un monumento de la Roma de los emperadores (siglos I y II)', 'Un monument de la Roma dels emperadors (segles I i II)'),
  islamico: T('La mezquita de una ciudad de al-Ándalus en el siglo X', 'La mesquita d’una ciutat d’al-Andalus al segle X'),
  romanico: T('Una iglesia del Camino de Santiago del siglo XI', 'Una església del Camí de Sant Jaume del segle XI'),
  gotico: T('Una catedral del siglo XIII', 'Una catedral del segle XIII'),
  renacimiento: T('Un palacio de la Florencia del siglo XV', 'Un palau de la Florència del segle XV'),
  barroco: T('Una iglesia de la Roma del siglo XVII', 'Una església de la Roma del segle XVII'),
  neoclasico: T('Un museo de finales del siglo XVIII', 'Un museu de finals del segle XVIII'),
}
export const nombrePiezaBelen = (k, l) => PIEZAS[k].t[l] ?? PIEZAS[k].t.es
export const fotoPieza = k => `/que-estilo/${PIEZAS[k].foto}.webp`
export const fotoMaqueta = (e, variante) => `/que-estilo/${e}-${variante}.webp`
export function genBelen(nivel, rand = Math.random) {
  const n = nivel === 'primaria' ? 2 : 3, nSobran = { primaria: 0, eso: 1, experto: 2 }[nivel]
  const ids = Object.keys(PIEZAS)
  for (;;) {
    const estilos = barajar(ESTILOS_BELEN[nivel], rand).slice(0, n)
    const de = {}
    let ok = true
    for (const e of estilos) {
      const otros = estilos.filter(o => o !== e)
      const cands = ids.filter(k => PIEZAS[k].de.includes(e) && !otros.some(o => PIEZAS[k].vale.includes(o)) && !(k in de))
      if (cands.length < 2) { ok = false; break }
      for (const k of barajar(cands, rand).slice(0, 3)) de[k] = e
    }
    if (!ok) continue
    const sobran = barajar(ids.filter(k => !(k in de) && !estilos.some(e => PIEZAS[k].vale.includes(e))), rand).slice(0, nSobran)
    if (sobran.length < nSobran) continue
    for (const k of sobran) de[k] = null
    const variantes = Object.fromEntries(estilos.map(e => [e, VARIANTES[e][Math.floor(rand() * VARIANTES[e].length)]]))
    return { estilos, variantes, de, piezas: barajar(Object.keys(de), rand) }
  }
}
// Fallos: piezas fuera de su maqueta (las que sobran tienen que quedarse fuera)
export const belenFallos = (d, asign) => d.piezas.filter(k => (asign[k] ?? null) !== d.de[k]).length

// ── 4. La fábrica de copos (simetría) ───────────────────────────────────────
// Cuadrícula de 8 × 8. Se da pintada una parte (la mitad en Primaria, un
// octavo en ESO y Experto) y hay que completar el copo con sus reflejos. En
// Experto no se dibujan los ejes ni se marca la parte dada.
export const N_COPO = 8
const pliega = x => Math.min(x, N_COPO - 1 - x)
// La casilla «original» de la que (r, c) es reflejo
export function origenCopo(nivel, r, c) {
  if (nivel === 'primaria') return [r, pliega(c)]
  const a = pliega(r), b = pliega(c)
  return [Math.min(a, b), Math.max(a, b)]
}
export const esDada = (nivel, r, c) => { const [a, b] = origenCopo(nivel, r, c); return a === r && b === c }
export function genCopo(nivel, rand = Math.random) {
  for (;;) {
    const pintadas = []
    for (let r = 0; r < N_COPO; r++) for (let c = 0; c < N_COPO; c++) if (esDada(nivel, r, c) && rand() < 0.45) pintadas.push(`${r},${c}`)
    const dadas = new Set(pintadas)
    const total = []
    for (let r = 0; r < N_COPO; r++) for (let c = 0; c < N_COPO; c++) if (dadas.has(origenCopo(nivel, r, c).join(','))) total.push(`${r},${c}`)
    const porPintar = total.filter(k => !dadas.has(k))
    if (porPintar.length >= (nivel === 'primaria' ? 6 : 12) && porPintar.length <= (nivel === 'primaria' ? 20 : 24)) return { dadas: [...dadas], solucion: porPintar }
  }
}
export const copoFallos = (d, marcadas) => {
  const sol = new Set(d.solucion), m = new Set(marcadas)
  return [...sol].filter(k => !m.has(k)).length + [...m].filter(k => !sol.has(k)).length
}
export const EJES_COPO = { primaria: T('un eje (vertical)', 'un eix (vertical)'), eso: T('cuatro ejes (vertical, horizontal y las dos diagonales)', 'quatre eixos (vertical, horitzontal i les dues diagonals)'), experto: T('cuatro ejes (vertical, horizontal y las dos diagonales)', 'quatre eixos (vertical, horitzontal i les dues diagonals)') }

// ── 5. La sala de mapas (husos horarios) ────────────────────────────────────
// El trineo deja los regalos a medianoche de cada ciudad: la medianoche llega
// antes a las ciudades con más horas de UTC (más al este). Hora oficial de
// invierno (ver lib/queHoraEs.js). En ESO y Experto entran Madrid y Londres:
// Madrid está más al oeste, pero va con UTC+1 y recibe los regalos antes. En
// Experto no se escribe el UTC: el resto de ciudades siguen el orden del mapa
// (más al este, antes) y están separadas al menos 2 horas, así que la única
// trampa es la de España.
export function genRuta(nivel, rand = Math.random) {
  const n = { primaria: 4, eso: 6, experto: 6 }[nivel]
  for (;;) {
    let pool = CIUDADES.filter(c => (nivel === 'primaria' ? c.facil : true))
    let sel = []
    if (nivel !== 'primaria') {
      sel = CIUDADES.filter(c => c.id === 'madrid' || c.id === 'londres')
      pool = pool.filter(c => c.utc !== 0 && c.utc !== 1)
    }
    for (const c of barajar(pool, rand)) {
      if (sel.length >= n) break
      if (sel.some(x => x.utc === c.utc)) continue
      sel.push(c)
    }
    if (sel.length < n) continue
    const orden = [...sel].sort((a, b) => b.utc - a.utc)
    if (nivel !== 'eso') {
      // Que el mapa no engañe (salvo Madrid/Londres): más al este = antes, y bien separadas
      const sinTrampa = o => o.filter(c => c.id !== 'madrid')
      const porLon = sinTrampa([...sel].sort((a, b) => b.lon - a.lon))
      if (porLon.some((c, i) => c.id !== sinTrampa(orden)[i].id)) continue
      if (orden.some((c, i) => i > 0 && orden[i - 1].utc - c.utc < 2 && !(orden[i - 1].id === 'madrid' && c.id === 'londres'))) continue
    }
    return { ciudades: barajar(sel, rand).map(c => c.id), orden: orden.map(c => c.id) }
  }
}
export const ciudad = id => CIUDADES.find(c => c.id === id)
export const utcTexto = u => (u === 0 ? 'UTC' : `UTC${u > 0 ? '+' : '−'}${Math.abs(u)}`)

// ── 6. El buzón de Europa («Feliz Navidad» en otros idiomas) ────────────────
// Cada país marcado en el mapa tiene un idioma propio distinto: nunca entran
// dos países que compartan lengua (ni Bélgica, Suiza, Austria o Irlanda).
export const POSTALES = [
  { iso: 'GBR', saludo: 'Merry Christmas', pais: T('Reino Unido', 'Regne Unit'), idioma: T('inglés', 'anglès'), n: 1 },
  { iso: 'FRA', saludo: 'Joyeux Noël', pais: T('Francia', 'França'), idioma: T('francés', 'francès'), n: 1 },
  { iso: 'ITA', saludo: 'Buon Natale', pais: T('Italia', 'Itàlia'), idioma: T('italiano', 'italià'), n: 1 },
  { iso: 'DEU', saludo: 'Frohe Weihnachten', pais: T('Alemania', 'Alemanya'), idioma: T('alemán', 'alemany'), n: 1 },
  { iso: 'PRT', saludo: 'Feliz Natal', pais: T('Portugal', 'Portugal'), idioma: T('portugués', 'portuguès'), n: 2 },
  { iso: 'NLD', saludo: 'Vrolijk kerstfeest', pais: T('Países Bajos', 'Països Baixos'), idioma: T('neerlandés', 'neerlandès'), n: 2 },
  { iso: 'SWE', saludo: 'God jul', pais: T('Suecia', 'Suècia'), idioma: T('sueco', 'suec'), n: 2 },
  { iso: 'POL', saludo: 'Wesołych Świąt', pais: T('Polonia', 'Polònia'), idioma: T('polaco', 'polonès'), n: 2 },
  { iso: 'GRC', saludo: 'Καλά Χριστούγεννα', pais: T('Grecia', 'Grècia'), idioma: T('griego', 'grec'), n: 3 },
  { iso: 'HUN', saludo: 'Boldog karácsonyt', pais: T('Hungría', 'Hongria'), idioma: T('húngaro', 'hongarès'), n: 3 },
  { iso: 'FIN', saludo: 'Hyvää joulua', pais: T('Finlandia', 'Finlàndia'), idioma: T('finés', 'finès'), n: 3 },
  { iso: 'CZE', saludo: 'Veselé Vánoce', pais: T('Chequia', 'Txèquia'), idioma: T('checo', 'txec'), n: 3 },
  { iso: 'ROU', saludo: 'Crăciun fericit', pais: T('Rumanía', 'Romania'), idioma: T('rumano', 'romanès'), n: 3 },
]
export function genPostales(nivel, rand = Math.random) {
  const de = n => barajar(POSTALES.filter(p => p.n === n), rand)
  const sel = nivel === 'primaria' ? de(1) : nivel === 'eso' ? [...de(2).slice(0, 3), ...de(3).slice(0, 2)] : [...de(2).slice(0, 2), ...de(3).slice(0, 4)]
  return { isos: barajar(sel.map(p => p.iso), rand) }
}
export const postal = iso => POSTALES.find(p => p.iso === iso)
export const postalesFallos = (d, asign) => d.isos.filter(iso => asign[iso] !== iso).length

// ── Generador de toda la partida ────────────────────────────────────────────
export const GENERADORES = { caldera: genCaldera, carga: genCarga, belen: genBelen, copo: genCopo, ruta: genRuta, postales: genPostales }

// ── Pistas (3 por sala; la última es la solución) ───────────────────────────
// Devuelven {es, ca}. Las de solución salen de los datos de la partida.
const lista = (arr, l) => (arr.length < 2 ? arr.join('') : `${arr.slice(0, -1).join(', ')} ${l === 'ca' ? 'i' : 'y'} ${arr[arr.length - 1]}`)
export function pistasSala(sala, nivel, d) {
  const L = f => ({ es: f('es'), ca: f('ca') })
  switch (sala) {
    case 'caldera': {
      const [lo, hi] = intervaloCaldera(d.tubos)
      const medio = Math.round((Math.max(lo, RANGO_CALDERA[nivel][0]) + Math.min(hi, RANGO_CALDERA[nivel][1])) / 2)
      return [
        T('Una sustancia es sólida por debajo de su temperatura de fusión, líquida entre la de fusión y la de ebullición, y gas por encima.', 'Una substància és sòlida per sota de la seva temperatura de fusió, líquida entre la de fusió i la d’ebullició, i gas per sobre.'),
        nivel === 'primaria'
          ? T('El hielo se derrite a 0 °C y el agua hierve a 100 °C. Justo a 0 °C o a 100 °C no vale: ahí hay de las dos cosas a la vez.', 'El gel es fon a 0 °C i l’aigua bull a 100 °C. Just a 0 °C o a 100 °C no val: allà hi ha de les dues coses alhora.')
          : L(l => (l === 'ca'
            ? `Busqueu l’interval que compleix tots els tubs alhora: ha d’estar per sobre de ${lo} °C i per sota de ${hi} °C.`
            : `Buscad el intervalo que cumple todos los tubos a la vez: tiene que estar por encima de ${lo} °C y por debajo de ${hi} °C.`)),
        enKelvin(nivel)
          ? L(l => (l === 'ca' ? `El termòstat va en kelvin: K = °C + 273. Qualsevol temperatura entre ${lo + KELVIN} K i ${hi + KELVIN} K sense incloure-les, per exemple ${medio + KELVIN} K.` : `El termostato va en kelvin: K = °C + 273. Cualquier temperatura entre ${lo + KELVIN} K y ${hi + KELVIN} K sin incluirlas, por ejemplo ${medio + KELVIN} K.`))
          : L(l => (l === 'ca' ? `Qualsevol temperatura entre ${lo} °C i ${hi} °C sense incloure-les, per exemple ${medio} °C.` : `Cualquier temperatura entre ${lo} °C y ${hi} °C sin incluirlas, por ejemplo ${medio} °C.`)),
      ]
    }
    case 'carga': {
      const pesos = d.buenos.map(i => etiquetaPeso(nivel, d.pesos[i], d.unidad[i]))
      return [
        nivel === 'experto'
          ? T('Pasad todos los pesos a la misma unidad antes de sumar: 1 kg = 1000 g.', 'Passeu tots els pesos a la mateixa unitat abans de sumar: 1 kg = 1000 g.')
          : T('Apuntad en un papel lo que pesa cada saco que cargáis y sumad.', 'Apunteu en un paper el que pesa cada sac que carregueu i sumeu.'),
        L(l => (l === 'ca' ? `Es pot fer amb ${d.buenos.length} sacs.` : `Se puede hacer con ${d.buenos.length} sacos.`)),
        L(l => (l === 'ca' ? `Carregueu els sacs de ${lista(pesos, l)}.` : `Cargad los sacos de ${lista(pesos, l)}.`)),
      ]
    }
    case 'belen': {
      const por = e => d.piezas.filter(k => d.de[k] === e)
      const sobran = d.piezas.filter(k => d.de[k] === null)
      return [
        T('Cada estilo tiene sus rasgos: el románico, arcos de medio punto y muros gruesos; el gótico, arcos apuntados, rosetones y agujas; el hispanomusulmán, arcos de herradura y alminar; el griego, columnas y frontón sin arcos.', 'Cada estil té els seus trets: el romànic, arcs de mig punt i murs gruixuts; el gòtic, arcs apuntats, rosasses i agulles; l’hispanomusulmà, arcs de ferradura i minaret; el grec, columnes i frontó sense arcs.'),
        nivel === 'experto'
          ? L(l => (l === 'ca' ? `Els encàrrecs són: ${d.estilos.map(e => ESTILO(e).ca.toLowerCase()).join(', ')}.${sobran.length ? ` Sobren ${sobran.length} peces.` : ''}` : `Los encargos son: ${d.estilos.map(e => ESTILO(e).es.toLowerCase()).join(', ')}.${sobran.length ? ` Sobran ${sobran.length} piezas.` : ''}`))
          : L(l => (l === 'ca' ? `Cada maqueta porta ${d.estilos.map(e => `${por(e).length} peces (${ESTILO(e).ca.toLowerCase()})`).join(', ')}.` : `Cada maqueta lleva ${d.estilos.map(e => `${por(e).length} piezas (${ESTILO(e).es.toLowerCase()})`).join(', ')}.`)),
        L(l => d.estilos.map(e => `${ESTILO(e)[l]}: ${por(e).map(k => nombrePiezaBelen(k, l).toLowerCase()).join(', ')}`).join(' · ') + (sobran.length ? ` · ${l === 'ca' ? 'Sobren' : 'Sobran'}: ${sobran.map(k => nombrePiezaBelen(k, l).toLowerCase()).join(', ')}` : '')),
      ]
    }
    case 'copo':
      return [
        T('Cada casilla pintada tiene su reflejo al otro lado de cada línea de puntos, a la misma distancia, como si doblarais el papel.', 'Cada casella pintada té el seu reflex a l’altre costat de cada línia de punts, a la mateixa distància, com si pleguéssiu el paper.'),
        L(l => (l === 'ca' ? `Aquest floc té ${EJES_COPO[nivel].ca}. Falten ${d.solucion.length} caselles per pintar.` : `Este copo tiene ${EJES_COPO[nivel].es}. Faltan ${d.solucion.length} casillas por pintar.`)),
        T('Se ve en el dibujo de abajo.', 'Es veu al dibuix de sota.'),
      ]
    case 'ruta': {
      const nombres = l => d.orden.map(id => ciudad(id).nombre[l] ?? ciudad(id).nombre.es)
      return [
        T('La Tierra gira hacia el este: el día, y también la medianoche, llega antes a las ciudades que están más al este.', 'La Terra gira cap a l’est: el dia, i també la mitjanit, arriba abans a les ciutats que són més a l’est.'),
        nivel === 'primaria'
          ? T('Empezad por la ciudad que está más a la derecha del mapa y seguid hacia la izquierda.', 'Comenceu per la ciutat que és més a la dreta del mapa i seguiu cap a l’esquerra.')
          : nivel === 'eso'
            ? T('Mirad el UTC de cada ciudad: cuantas más horas tiene, antes llega su medianoche. Manda la hora oficial, no la posición: Madrid está más al oeste que Londres, pero va con UTC+1.', 'Mireu l’UTC de cada ciutat: com més hores té, abans arriba la seva mitjanit. Mana l’hora oficial, no la posició: Madrid és més a l’oest que Londres, però va amb UTC+1.')
            : T('Aquí no pone el UTC: cuanto más al este, antes llega la medianoche. Pero ojo con una ciudad cuyo país eligió la hora de Centroeuropa aunque esté casi en el meridiano de Greenwich.', 'Aquí no hi posa l’UTC: com més a l’est, abans arriba la mitjanit. Però compte amb una ciutat el país de la qual va triar l’hora de l’Europa central tot i ser gairebé al meridià de Greenwich.'),
        L(l => (l === 'ca' ? `${nombres(l).join(' → ')}.` : `${nombres(l).join(' → ')}.`)),
      ]
    }
    case 'postales':
      return [
        T('Muchos saludos se parecen a «Navidad» o a palabras que ya conocéis: Natale y Natal vienen del latín natalis, «nacimiento».', 'Moltes salutacions s’assemblen a «Nadal» o a paraules que ja coneixeu: Natale i Natal vénen del llatí natalis, «naixement».'),
        nivel === 'primaria'
          ? T('«Merry Christmas» es inglés y «Frohe Weihnachten», alemán.', '«Merry Christmas» és anglès i «Frohe Weihnachten», alemany.')
          : T('Fijaos en las letras: «ł» y «ś» son del polaco, «ă» del rumano, «ő/ö» del húngaro, «ää» del finés y el alfabeto griego, de Grecia.', 'Fixeu-vos en les lletres: «ł» i «ś» són del polonès, «ă» del romanès, «ő/ö» de l’hongarès, «ää» del finès i l’alfabet grec, de Grècia.'),
        L(l => d.isos.map(iso => `${postal(iso).saludo} → ${postal(iso).pais[l]}`).join(' · ')),
      ]
    default: return []
  }
}

// ── Lo que se aprende en cada sala (se enseña al recuperar la cifra) ────────
export const APRENDIDO = {
  caldera: T('El agua es sólida por debajo de 0 °C, líquida entre 0 y 100 °C y gas por encima de 100 °C (a nivel del mar). Cada sustancia tiene sus propias temperaturas de fusión y de ebullición.', 'L’aigua és sòlida per sota de 0 °C, líquida entre 0 i 100 °C i gas per sobre de 100 °C (al nivell del mar). Cada substància té les seves pròpies temperatures de fusió i d’ebullició.'),
  carga: T('Para sumar pesos tienen que estar en la misma unidad: 1 kg son 1000 g, y medio kilo, 500 g.', 'Per sumar pesos han d’estar en la mateixa unitat: 1 kg són 1000 g, i mig quilo, 500 g.'),
  belen: T('Cada estilo de arquitectura se reconoce por unos pocos rasgos: el arco (medio punto, apuntado, herradura), las columnas, el rosetón, la cúpula… Con dos o tres se puede saber de qué época es un edificio.', 'Cada estil d’arquitectura es reconeix per uns pocs trets: l’arc (mig punt, apuntat, ferradura), les columnes, la rosassa, la cúpula… Amb dos o tres es pot saber de quina època és un edifici.'),
  copo: T('Un eje de simetría divide una figura en dos mitades que son reflejo una de la otra. Los copos de nieve reales tienen seis brazos iguales.', 'Un eix de simetria divideix una figura en dues meitats que són reflex l’una de l’altra. Els flocs de neu reals tenen sis braços iguals.'),
  ruta: T('La Tierra da una vuelta cada 24 horas girando hacia el este, por eso el mundo se divide en 24 husos horarios. Cada país elige su hora oficial: España va con UTC+1 aunque esté casi en el meridiano de Greenwich.', 'La Terra fa una volta cada 24 hores girant cap a l’est, per això el món es divideix en 24 fusos horaris. Cada país tria la seva hora oficial: Espanya va amb UTC+1 tot i que és gairebé al meridià de Greenwich.'),
  postales: T('En Europa se hablan más de 24 lenguas oficiales. Muchas comparten origen: el italiano, el francés, el portugués, el rumano, el castellano y el catalán vienen del latín.', 'A Europa es parlen més de 24 llengües oficials. Moltes comparteixen origen: l’italià, el francès, el portuguès, el romanès, el castellà i el català vénen del llatí.'),
}

// ── Diálogos: [cara, {es, ca}] ──────────────────────────────────────────────
export const intro = minutos => [
  ['tirita', T('¡Brrr! ¿Hola? ¿Me oís? ¡Menos mal que habéis venido!', 'Brrr! Hola? Em sentiu? Sort que heu vingut!')],
  ['habla', T('Soy Turrón, el elfo encargado de la Gran Máquina del taller: la que empaqueta y reparte todos los regalos.', 'Sóc en Torró, l’elf encarregat de la Gran Màquina del taller: la que empaqueta i reparteix tots els regals.')],
  ['preocupado', T('Esta noche ha entrado una ola de frío tan fuerte que la máquina se ha quedado congelada… ¡y hoy es 24 de diciembre!', 'Aquesta nit ha entrat una onada de fred tan forta que la màquina s’ha quedat glaçada… i avui és 24 de desembre!')],
  ['explica', T('Para arrancarla necesitamos el código de arranque. Cada sala del taller guarda una cifra, pero solo la suelta si resolvéis su reto.', 'Per engegar-la necessitem el codi d’engegada. Cada sala del taller guarda una xifra, però només la deixa anar si en resoleu el repte.')],
  ['senala', T('Mirad el plano: elegid las salas en el orden que queráis. Si os atascáis, cada sala tiene tres pistas.', 'Mireu el plànol: trieu les sales en l’ordre que vulgueu. Si us encalleu, cada sala té tres pistes.')],
  ['preocupado', T(`Tenéis ${minutos} minutos antes de medianoche. ¡Vamos, que se me congelan las orejas!`, `Teniu ${minutos} minuts abans de mitjanit. Som-hi, que se’m glacen les orelles!`)],
]
export const ANTES = {
  caldera: [['tirita', T('Esta es la caldera que calienta los tubos de la máquina. Cada tubo lleva una sustancia, y cada una tiene que estar en el estado que pide su etiqueta.', 'Aquesta és la caldera que escalfa els tubs de la màquina. Cada tub porta una substància, i cadascuna ha d’estar en l’estat que demana la seva etiqueta.')], ['explica', T('Poned el termostato a la temperatura justa y encended la caldera.', 'Poseu el termòstat a la temperatura justa i encengueu la caldera.')]],
  carga: [['habla', T('El trineo solo despega si lleva exactamente el peso que marca su báscula. Ni un gramo más, ni un gramo menos.', 'El trineu només s’enlaira si porta exactament el pes que marca la seva bàscula. Ni un gram més, ni un gram menys.')], ['senala', T('Tocad los sacos para subirlos o bajarlos del trineo.', 'Toqueu els sacs per pujar-los o baixar-los del trineu.')]],
  belen: [['preocupado', T('¡Desastre en el obrador! Hacíamos de turrón las maquetas del belén gigante de la plaza y el horno se ha pasado: se han derretido y las piezas están todas mezcladas.', 'Desastre a l’obrador! Fèiem de torró les maquetes del pessebre gegant de la plaça i el forn s’ha passat: s’han desfet i les peces estan totes barrejades.')], ['senala', T('Mirad el encargo de cada maqueta. Tocad una pieza y después la maqueta en la que va.', 'Mireu l’encàrrec de cada maqueta. Toqueu una peça i després la maqueta on va.')]],
  copo: [['habla', T('La fábrica de copos se ha parado a medias. Los copos de nieve son simétricos: lo que hay a un lado de cada línea de puntos se repite, como en un espejo, al otro.', 'La fàbrica de flocs s’ha aturat a mitges. Els flocs de neu són simètrics: el que hi ha a un costat de cada línia de punts es repeteix, com en un mirall, a l’altre.')], ['senala', T('Pintad las casillas que faltan para completar el copo.', 'Pinteu les caselles que falten per completar el floc.')]],
  ruta: [['explica', T('El trineo deja los regalos a las doce de la noche en punto de cada ciudad. Pero no es medianoche en todo el mundo a la vez…', 'El trineu deixa els regals a les dotze de la nit en punt de cada ciutat. Però no és mitjanit a tot el món alhora…')], ['senala', T('Tocad las ciudades en el orden en que les llega la medianoche, de la primera a la última.', 'Toqueu les ciutats en l’ordre en què els arriba la mitjanit, de la primera a l’última.')]],
  postales: [['feliz', T('¡Han llegado postales de toda Europa! Pero se han mezclado y no sabemos de qué país es cada una.', 'Han arribat postals de tota Europa! Però s’han barrejat i no sabem de quin país és cadascuna.')], ['senala', T('Tocad una postal y después el país del mapa del que viene.', 'Toqueu una postal i després el país del mapa d’on ve.')]],
}
export const DESPUES = {
  caldera: [['feliz', T('¡Los tubos ya circulan! Uf, empiezo a notar los dedos de los pies.', 'Els tubs ja circulen! Uf, començo a notar els dits dels peus.')]],
  carga: [['celebra', T('¡El trineo despega! Mirad cómo vuela…', 'El trineu s’enlaira! Mireu com vola…')]],
  belen: [['celebra', T('¡Maquetas montadas! El belén de la plaza va a quedar precioso.', 'Maquetes muntades! El pessebre de la plaça quedarà preciós.')]],
  copo: [['feliz', T('¡Qué copo tan bonito! La fábrica vuelve a nevar.', 'Quin floc tan bonic! La fàbrica torna a nevar.')]],
  ruta: [['feliz', T('¡Ruta lista! El trineo no se perderá por el camino.', 'Ruta llesta! El trineu no es perdrà pel camí.')]],
  postales: [['celebra', T('¡Todas las postales en su sitio! Qué bonito es felicitar en tantos idiomas.', 'Totes les postals al seu lloc! Que bonic és felicitar en tants idiomes.')]],
}
export const LISTO_PANEL = [['senala', T('¡Ya tenéis todas las cifras! Vamos al panel de arranque de la máquina.', 'Ja teniu totes les xifres! Anem al panell d’engegada de la màquina.')]]
export const CODIGO_MAL = ['preocupado', T('Mmm… la máquina tose pero no arranca. Las cifras van en el orden de las salas del plano: 1, 2, 3…', 'Mmm… la màquina tus però no s’engega. Les xifres van en l’ordre de les sales del plànol: 1, 2, 3…')]
export const FINAL = [
  ['celebra', T('¡LA MÁQUINA ARRANCA! ¡Los regalos salen disparados hacia todo el mundo!', 'LA MÀQUINA S’ENGEGA! Els regals surten disparats cap a tot el món!')],
  ['feliz', T('Gracias, equipo. Sin vosotros, esta Navidad se habría quedado congelada. ¡Felices fiestas!', 'Gràcies, equip. Sense vosaltres, aquest Nadal s’hauria quedat glaçat. Bones festes!')],
]
export const SIN_TIEMPO = ['tirita', T('¡Ya son las doce! Pero no pasa nada: la máquina aguanta un poco más. Seguimos sin reloj.', 'Ja són les dotze! Però no passa res: la màquina aguanta una mica més. Seguim sense rellotge.')]

// ── Puntos ──────────────────────────────────────────────────────────────────
// 600 por arrancar la máquina + los segundos que sobran del reloj
export const puntosFinal = (minutos, segundos, penal, sinReloj) => 600 + (sinReloj ? 0 : Math.max(0, minutos * 60 - segundos - penal))

// Partida nueva: los datos de cada sala y la cifra que guarda
export function nuevaPartida(nivel, duracion, rand = Math.random) {
  const salas = salasDe(duracion)
  const datos = {}, cifras = {}
  for (const s of salas) { datos[s.id] = GENERADORES[s.id](nivel, rand); cifras[s.id] = Math.floor(rand() * 10) }
  return { nivel, duracion, salas: salas.map(s => s.id), datos, cifras }
}

// El panel no depende de que termine el diálogo: se puede omitir al recargar
// o sustituir por el aviso de tiempo agotado.
export const tieneTodasLasCifras = p => p.salas.length > 0 && p.salas.every(id => p.resueltas.includes(id))

export function trasCifra(p) {
  if (p.fase !== 'cifra') return p
  const todas = tieneTodasLasCifras(p)
  const despues = DESPUES[p.sala]
  return {
    ...p,
    fase: todas ? 'panel' : 'plano',
    sala: null,
    cola: { lineas: todas ? [...despues, ...LISTO_PANEL] : despues, luego: null },
  }
}

export function reanudarPartida(p) {
  // También recupera partidas antiguas que quedaron en un plano sin salas pendientes.
  const fase = p.fase === 'plano' && tieneTodasLasCifras(p) ? 'panel' : p.fase
  return { ...p, fase, cola: null }
}
