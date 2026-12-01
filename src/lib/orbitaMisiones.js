// Órbita 2.0 (1-dic-2026): la sonda sigue siendo el centro, pero la partida
// es una campaña de 10 misiones variadas (sin reloj, 3 vidas):
//
//   viaje      lanzar la sonda a su distancia. Fácil: la barra de siempre
//              (orden de los planetas). Medio: escalas reales en UA y km
//              (de 0 a 2 UA, de 0 a 35 UA, la Luna, la órbita geoestacionaria,
//              la Estación Espacial). Difícil: años luz (estrellas, galaxias)
//              y los planetas enanos. Acierto por error relativo.
//   lunas      cuántas lunas tiene el planeta (±1, ±10, ±100)
//   anillos    tocar los planetas que tienen anillos
//   tamano     ordenar 3-5 cuerpos de mayor a menor (dibujos al mismo tamaño)
//   satelite   llevar cada luna a su planeta
//   exterior   ¿cinturón de asteroides o más allá de Neptuno?
//   luz        cuánto tarda la luz: unir cada trayecto con su tiempo
//
// Datos: catálogo del encargo (fuentes NASA, ver FUENTES en el commit) y
// recuentos de lunas comprobados en science.nasa.gov el 1-dic-2026.
import { PLANETAS } from '../data/planetas'

const elige = (rand, xs) => xs[Math.floor(rand() * xs.length)]
function baraja(rand, xs) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const T = (es, en, ca) => ({ es, en, ca })
const s = (l, o) => o[l] ?? o.es

// ── Catálogo ───────────────────────────────────────────────────────────────
// img: ruta en public/orbita (null = sin ilustración verificada: solo nombre)
const C = (id, nombre, img, d) => ({ id, nombre, img: img ? `/orbita/${img}.webp` : null, ...d })
export const CUERPOS = Object.fromEntries([
  C('sol', T('Sol', 'Sun', 'Sol'), 'planetas/sol', { diam: 1392700 }),
  C('mercurio', T('Mercurio', 'Mercury', 'Mercuri'), 'planetas/mercurio', { diam: 4879, ua: 0.387, lunas: 0, anillos: false }),
  C('venus', T('Venus', 'Venus', 'Venus'), 'planetas/venus', { diam: 12104, ua: 0.723, lunas: 0, anillos: false }),
  C('tierra', T('Tierra', 'Earth', 'Terra'), 'planetas/tierra', { diam: 12742, ua: 1, lunas: 1, anillos: false }),
  C('marte', T('Marte', 'Mars', 'Mart'), 'planetas/marte', { diam: 6779, ua: 1.524, lunas: 2, anillos: false }),
  C('jupiter', T('Júpiter', 'Jupiter', 'Júpiter'), 'planetas/jupiter', { diam: 139820, ua: 5.203, lunas: 115, anillos: true }),
  C('saturno', T('Saturno', 'Saturn', 'Saturn'), 'planetas/saturno', { diam: 116460, ua: 9.58, lunas: 293, anillos: true }),
  C('urano', T('Urano', 'Uranus', 'Urà'), 'planetas/urano', { diam: 50724, ua: 19.2, lunas: 29, anillos: true }),
  C('neptuno', T('Neptuno', 'Neptune', 'Neptú'), 'planetas/neptuno', { diam: 49244, ua: 30.05, lunas: 16, anillos: true }),
  C('luna', T('la Luna', 'the Moon', 'la Lluna'), 'cuerpos/luna', { diam: 3474, padre: 'tierra', km: 384400 }),
  C('fobos', T('Fobos', 'Phobos', 'Fobos'), 'cuerpos/fobos', { diam: 22, padre: 'marte' }),
  C('deimos', T('Deimos', 'Deimos', 'Deimos'), 'cuerpos/deimos', { diam: 12, padre: 'marte' }),
  C('io', T('Ío', 'Io', 'Io'), null, { diam: 3643, padre: 'jupiter' }),
  C('europa', T('Europa', 'Europa', 'Europa'), 'cuerpos/europa', { diam: 3122, padre: 'jupiter' }),
  C('ganimedes', T('Ganímedes', 'Ganymede', 'Ganimedes'), 'cuerpos/ganimedes', { diam: 5268, padre: 'jupiter' }),
  C('calisto', T('Calisto', 'Callisto', 'Cal·listo'), 'cuerpos/calisto', { diam: 4821, padre: 'jupiter' }),
  C('titan', T('Titán', 'Titan', 'Tità'), 'cuerpos/titan', { diam: 5150, padre: 'saturno' }),
  C('encelado', T('Encélado', 'Enceladus', 'Encèlad'), 'cuerpos/encelado', { diam: 504, padre: 'saturno' }),
  C('miranda', T('Miranda', 'Miranda', 'Miranda'), null, { diam: 472, padre: 'urano' }),
  C('titania', T('Titania', 'Titania', 'Titània'), null, { diam: 1578, padre: 'urano' }),
  C('triton', T('Tritón', 'Triton', 'Tritó'), 'cuerpos/triton', { diam: 2707, padre: 'neptuno' }),
  C('caronte', T('Caronte', 'Charon', 'Caront'), null, { diam: 1212, padre: 'pluton' }),
  C('ceres', T('Ceres', 'Ceres', 'Ceres'), 'cuerpos/ceres', { diam: 940, ua: 2.77, zona: 'cinturon', enano: true }),
  C('vesta', T('Vesta', 'Vesta', 'Vesta'), 'cuerpos/vesta', { ua: 2.36, zona: 'cinturon' }),
  C('pluton', T('Plutón', 'Pluto', 'Plutó'), 'cuerpos/pluton', { diam: 2377, ua: 39.5, zona: 'kuiper', enano: true }),
  C('eris', T('Eris', 'Eris', 'Eris'), 'cuerpos/eris', { diam: 2326, ua: 67.8, zona: 'kuiper', enano: true }),
  C('haumea', T('Haumea', 'Haumea', 'Haumea'), 'cuerpos/haumea', { ua: 43.2, zona: 'kuiper', enano: true }),
  C('makemake', T('Makemake', 'Makemake', 'Makemake'), 'cuerpos/makemake', { ua: 45.7, zona: 'kuiper', enano: true }),
  C('sedna', T('Sedna', 'Sedna', 'Sedna'), 'cuerpos/sedna', { zona: 'kuiper' }),
  C('proxima', T('Próxima Centauri', 'Proxima Centauri', 'Pròxima Centauri'), 'estrellas_galaxias/proxima_centauri', { al: 4.24 }),
  C('sirio', T('Sirio', 'Sirius', 'Sírius'), 'estrellas_galaxias/sirio', { al: 8.6 }),
  C('vega', T('Vega', 'Vega', 'Vega'), 'estrellas_galaxias/vega', { al: 25 }),
  C('betelgeuse', T('Betelgeuse', 'Betelgeuse', 'Betelgeuse'), 'estrellas_galaxias/betelgeuse', { al: 640, incierta: true }),
  C('rigel', T('Rigel', 'Rigel', 'Rigel'), 'estrellas_galaxias/rigel', { al: 860 }),
  C('lmc', T('la Gran Nube de Magallanes', 'the Large Magellanic Cloud', 'el Gran Núvol de Magalhães'), null, { al: 163000 }),
  C('smc', T('la Pequeña Nube de Magallanes', 'the Small Magellanic Cloud', 'el Petit Núvol de Magalhães'), null, { al: 206000 }),
  C('andromeda', T('la galaxia de Andrómeda', 'the Andromeda Galaxy', 'la galàxia d’Andròmeda'), 'estrellas_galaxias/andromeda', { al: 2500000 }),
  C('iss', T('la Estación Espacial Internacional', 'the International Space Station', 'l’Estació Espacial Internacional'), 'interfaz/iss', { altitud: 400 }),
  C('geo', T('un satélite geoestacionario', 'a geostationary satellite', 'un satèl·lit geoestacionari'), 'interfaz/satelite_artificial', { altitud: 35786 }),
].map(c => [c.id, c]))
export const LUNAS_FECHA = T('según la NASA (2026)', 'according to NASA (2026)', 'segons la NASA (2026)')
export const PLANETAS_IDS = PLANETAS.map(p => p.id)

// ── Escalas de los viajes ──────────────────────────────────────────────────
// Origen y magnitud iguales para todo lo que va en una misma barra.
export const ESCALAS = {
  interior: { max: 2, unidad: 'UA', desde: T('desde el Sol', 'from the Sun', 'des del Sol'), destinos: ['mercurio', 'venus', 'tierra', 'marte'], valor: c => c.ua },
  exterior: { max: 35, unidad: 'UA', desde: T('desde el Sol', 'from the Sun', 'des del Sol'), destinos: ['jupiter', 'saturno', 'urano', 'neptuno'], valor: c => c.ua },
  cinturon: { max: 6, unidad: 'UA', desde: T('desde el Sol', 'from the Sun', 'des del Sol'), destinos: ['ceres'], valor: c => c.ua },
  enanos: { max: 70, unidad: 'UA', desde: T('desde el Sol', 'from the Sun', 'des del Sol'), destinos: ['pluton', 'eris', 'makemake', 'neptuno'], valor: c => c.ua },
  orbitaBaja: { max: 1000, unidad: 'km', desde: T('desde la superficie de la Tierra', 'above the Earth’s surface', 'des de la superfície de la Terra'), destinos: ['iss'], valor: c => c.altitud },
  geo: { max: 50000, unidad: 'km', desde: T('desde la superficie de la Tierra', 'above the Earth’s surface', 'des de la superfície de la Terra'), destinos: ['geo'], valor: c => c.altitud },
  luna: { max: 500000, unidad: 'km', desde: T('desde el centro de la Tierra', 'from the centre of the Earth', 'des del centre de la Terra'), destinos: ['luna'], valor: c => c.km },
  estrellas: { max: 10, unidad: 'AL', desde: T('desde la Tierra', 'from Earth', 'des de la Terra'), destinos: ['proxima', 'sirio'], valor: c => c.al },
  vega: { max: 100, unidad: 'AL', desde: T('desde la Tierra', 'from Earth', 'des de la Terra'), destinos: ['vega'], valor: c => c.al },
  gigantes: { max: 1000, unidad: 'AL', desde: T('desde la Tierra', 'from Earth', 'des de la Terra'), destinos: ['betelgeuse', 'rigel'], valor: c => c.al },
  nubes: { max: 250000, unidad: 'AL', desde: T('desde la Tierra', 'from Earth', 'des de la Terra'), destinos: ['lmc', 'smc'], valor: c => c.al },
  andromeda: { max: 3500000, unidad: 'AL', desde: T('desde la Tierra', 'from Earth', 'des de la Terra'), destinos: ['andromeda'], valor: c => c.al },
}
const ESCALAS_NIVEL = {
  medio: ['interior', 'exterior', 'cinturon', 'luna', 'geo', 'orbitaBaja'],
  dificil: ['exterior', 'enanos', 'estrellas', 'vega', 'gigantes', 'nubes', 'andromeda'],
}
// Margen de acierto (error relativo). Betelgeuse: su distancia se conoce mal
// (entre ~550 y ~700 AL), así que el margen cubre ese intervalo.
export const TOLERANCIA = { medio: 0.2, dificil: 0.12 }
export const toleranciaDe = r => (CUERPOS[r.destino]?.incierta ? 0.25 : TOLERANCIA[r.nivel] ?? 0.2)

// ── Mecánicas por nivel y bolsa ────────────────────────────────────────────
export const MECANICAS = {
  facil: ['viaje', 'lunas', 'anillos', 'tamano'],
  medio: ['viaje', 'satelite', 'tamano', 'exterior', 'anillos', 'viaje'],
  dificil: ['viaje', 'luz', 'lunas', 'satelite', 'tamano', 'exterior', 'viaje'],
}
export const MISIONES_POR_PARTIDA = 10
export const nuevaBolsaOrbita = () => ({ mecs: [], ultima: null, destinos: [], claves: [] })
function sacaMecanica(b, nivel, rand) {
  for (let intento = 0; intento < 20; intento++) {
    if (!b.mecs.length) b.mecs = baraja(rand, MECANICAS[nivel] ?? MECANICAS.facil)
    const i = b.mecs.findIndex(m => m !== b.ultima)
    if (i >= 0) { const [m] = b.mecs.splice(i, 1); b.ultima = m; return m }
    b.mecs = []
  }
  return (MECANICAS[nivel] ?? MECANICAS.facil)[0]
}

// ── Generadores ────────────────────────────────────────────────────────────
function genViaje(rand, nivel, b) {
  if (nivel === 'facil') {
    const libres = PLANETAS_IDS.filter(id => !b.destinos.includes(id))
    const destino = elige(rand, libres.length ? libres : PLANETAS_IDS)
    b.destinos.push(destino)
    return { mecanica: 'viaje', escala: 'ordinal', destino }
  }
  const escalas = ESCALAS_NIVEL[nivel]
  const posibles = escalas.flatMap(e => ESCALAS[e].destinos.map(d => [e, d])).filter(([, d]) => !b.destinos.includes(d))
  const [escala, destino] = elige(rand, posibles.length ? posibles : escalas.flatMap(e => ESCALAS[e].destinos.map(d => [e, d])))
  b.destinos.push(destino)
  return { mecanica: 'viaje', escala, destino, real: ESCALAS[escala].valor(CUERPOS[destino]) }
}

function genLunas(rand, nivel) {
  const ids = nivel === 'dificil' ? ['jupiter', 'saturno', 'urano', 'neptuno', 'marte'] : ['mercurio', 'venus', 'tierra', 'marte']
  const planeta = elige(rand, ids)
  return { mecanica: 'lunas', planeta, real: CUERPOS[planeta].lunas }
}
// Recuentos grandes: margen del 10 % (cambian cada año); pequeños: exactos
export const margenLunas = real => (real >= 10 ? Math.round(real * 0.1) : 0)

function genAnillos() {
  return { mecanica: 'anillos', planetas: PLANETAS_IDS }
}

// Ordenar por tamaño sin empates engañosos: cada uno al menos un 15 % mayor
// que el siguiente (fuera Plutón/Eris, Mercurio/Calisto, Venus/Tierra…).
const TAMANOS = {
  facil: ['sol', 'jupiter', 'tierra', 'marte', 'mercurio', 'luna', 'neptuno'],
  medio: ['jupiter', 'saturno', 'urano', 'tierra', 'marte', 'mercurio', 'luna', 'ganimedes', 'titan', 'pluton', 'ceres'],
  dificil: ['jupiter', 'saturno', 'neptuno', 'tierra', 'venus', 'marte', 'ganimedes', 'titan', 'calisto', 'mercurio', 'luna', 'europa', 'triton', 'pluton', 'ceres', 'encelado'],
}
function genTamano(rand, nivel) {
  const k = nivel === 'facil' ? 3 : nivel === 'medio' ? 4 : 5
  for (let intento = 0; intento < 200; intento++) {
    const set = baraja(rand, TAMANOS[nivel]).slice(0, k)
    const orden = [...set].sort((a, b) => CUERPOS[b].diam - CUERPOS[a].diam)
    if (orden.every((id, i) => i === 0 || CUERPOS[orden[i - 1]].diam / CUERPOS[id].diam >= 1.15)) return { mecanica: 'tamano', cuerpos: set, orden }
  }
  return { mecanica: 'tamano', cuerpos: ['jupiter', 'tierra', 'luna'], orden: ['jupiter', 'tierra', 'luna'] }
}

const SATELITES = {
  medio: ['luna', 'fobos', 'europa', 'ganimedes', 'titan', 'triton'],
  dificil: ['fobos', 'deimos', 'io', 'europa', 'ganimedes', 'calisto', 'titan', 'encelado', 'miranda', 'titania', 'triton', 'caronte'],
}
function genSatelite(rand, nivel) {
  let lunas
  do { lunas = baraja(rand, SATELITES[nivel] ?? SATELITES.medio).slice(0, 3) } while (new Set(lunas.map(id => CUERPOS[id].padre)).size < 2)
  const planetas = nivel === 'dificil' ? ['tierra', 'marte', 'jupiter', 'saturno', 'urano', 'neptuno', 'pluton'] : ['tierra', 'marte', 'jupiter', 'saturno', 'neptuno']
  return { mecanica: 'satelite', lunas, planetas }
}

function genExterior(rand) {
  const cinturon = ['ceres', 'vesta']
  const lejos = ['pluton', 'eris', 'haumea', 'makemake', 'sedna']
  const cuerpos = baraja(rand, [elige(rand, cinturon), ...baraja(rand, lejos).slice(0, 2)])
  return { mecanica: 'exterior', cuerpos }
}

// Cuánto tarda la luz (t = d / c; 1 UA ≈ 499 s, la Luna 384.400 km ≈ 1,3 s)
export const VIAJES_LUZ = [
  { id: 'luna', t: T('De la Tierra a la Luna', 'From the Earth to the Moon', 'De la Terra a la Lluna'), tiempo: T('1,3 segundos', '1.3 seconds', '1,3 segons') },
  { id: 'tierra', t: T('Del Sol a la Tierra', 'From the Sun to the Earth', 'Del Sol a la Terra'), tiempo: T('8,3 minutos', '8.3 minutes', '8,3 minuts') },
  { id: 'jupiter', t: T('Del Sol a Júpiter', 'From the Sun to Jupiter', 'Del Sol a Júpiter'), tiempo: T('43 minutos', '43 minutes', '43 minuts') },
  { id: 'neptuno', t: T('Del Sol a Neptuno', 'From the Sun to Neptune', 'Del Sol a Neptú'), tiempo: T('4,2 horas', '4.2 hours', '4,2 hores') },
  { id: 'proxima', t: T('De Próxima Centauri a la Tierra', 'From Proxima Centauri to the Earth', 'De Pròxima Centauri a la Terra'), tiempo: T('4,2 años', '4.2 years', '4,2 anys') },
  { id: 'andromeda', t: T('De Andrómeda a la Tierra', 'From Andromeda to the Earth', 'D’Andròmeda a la Terra'), tiempo: T('2,5 millones de años', '2.5 million years', '2,5 milions d’anys') },
]
function genLuz(rand) {
  // Tres trayectos de órdenes de magnitud distintos y sin vecinos seguidos
  // (8,3 min y 43 min juntos serían cuestión de memoria, no de escala)
  for (;;) {
    const idx = baraja(rand, [0, 1, 2, 3, 4, 5]).slice(0, 3).sort((a, b) => a - b)
    if (idx[1] - idx[0] > 1 || idx[2] - idx[1] > 1) {
      const viajes = idx.map(i => VIAJES_LUZ[i].id)
      return { mecanica: 'luz', viajes, tiempos: baraja(rand, viajes) }
    }
  }
}

export function genMisionOrbita(nivel = 'facil', { rand = Math.random, bolsa = null } = {}) {
  const b = bolsa ?? nuevaBolsaOrbita()
  const m = sacaMecanica(b, nivel, rand)
  const g = { viaje: genViaje, lunas: genLunas, anillos: genAnillos, tamano: genTamano, satelite: genSatelite, exterior: genExterior, luz: genLuz }[m]
  return { ...g(rand, nivel, b), nivel }
}

// ── Corrección ─────────────────────────────────────────────────────────────
// Devuelve 'perfecto' | 'bien' | 'fallo' (el viaje distingue precisión).
export function evaluaMision(r, x) {
  switch (r.mecanica) {
    case 'viaje': {
      if (r.escala === 'ordinal') return x // lo evalúa evaluarLanzamiento (lib/orbita)
      if (typeof x !== 'number') return 'fallo'
      const err = Math.abs(x - r.real) / r.real
      const tol = toleranciaDe(r)
      return err <= tol / 2 ? 'perfecto' : err <= tol ? 'bien' : 'fallo'
    }
    case 'lunas': return Math.abs(x - r.real) <= margenLunas(r.real) ? (x === r.real ? 'perfecto' : 'bien') : 'fallo'
    case 'anillos': {
      const buenos = PLANETAS_IDS.filter(id => CUERPOS[id].anillos)
      return Array.isArray(x) && x.length === buenos.length && buenos.every(id => x.includes(id)) ? 'perfecto' : 'fallo'
    }
    case 'tamano': return Array.isArray(x) && x.join() === r.orden.join() ? 'perfecto' : 'fallo'
    case 'satelite': return x && r.lunas.every(id => x[id] === CUERPOS[id].padre) ? 'perfecto' : 'fallo'
    case 'exterior': return x && r.cuerpos.every(id => x[id] === CUERPOS[id].zona) ? 'perfecto' : 'fallo'
    case 'luz': return x && r.viajes.every(id => x[id] === id) ? 'perfecto' : 'fallo'
    default: return 'fallo'
  }
}

// ── Textos ─────────────────────────────────────────────────────────────────
const fmt = (n, l) => new Intl.NumberFormat(l === 'en' ? 'en-GB' : l === 'ca' ? 'ca-ES' : 'es-ES', { maximumFractionDigits: 2 }).format(n)
export const nombre = (id, l) => s(l, CUERPOS[id].nombre)
export const unidadTxt = (u, l) => (u === 'AL' ? s(l, T('años luz', 'light years', 'anys llum')) : u)
export const valorTxt = (n, u, l) => `${fmt(n, l)} ${unidadTxt(u, l)}`

export function enunciadoOrbita(r, l) {
  const N = id => nombre(id, l)
  switch (r.mecanica) {
    case 'viaje': return s(l, T(`Lleva la sonda hasta ${N(r.destino)}`, `Take the probe to ${N(r.destino)}`, `Porta la sonda fins a ${N(r.destino)}`))
    case 'lunas': return s(l, T(`¿Cuántas lunas tiene ${N(r.planeta)}?`, `How many moons does ${N(r.planeta)} have?`, `Quantes llunes té ${N(r.planeta)}?`))
    case 'anillos': return s(l, T('Toca los planetas que tienen anillos', 'Tap the planets that have rings', 'Toca els planetes que tenen anells'))
    case 'tamano': return s(l, T('Ordénalos de más grande a más pequeño (diámetro)', 'Put them in order from biggest to smallest (diameter)', 'Ordena’ls de més gran a més petit (diàmetre)'))
    case 'satelite': return s(l, T('Lleva cada luna a su planeta', 'Take each moon to its planet', 'Porta cada lluna al seu planeta'))
    case 'exterior': return s(l, T('¿Dónde está cada uno?', 'Where is each one?', 'On és cadascun?'))
    case 'luz': return s(l, T('¿Cuánto tarda la luz? Une cada trayecto con su tiempo', 'How long does light take? Match each journey with its time', 'Quant triga la llum? Uneix cada trajecte amb el seu temps'))
    default: return ''
  }
}

export function notaOrbita(r, l) {
  const N = id => nombre(id, l)
  switch (r.mecanica) {
    case 'viaje': {
      if (r.escala === 'ordinal') { const p = PLANETAS.find(x => x.id === r.destino); return p.dato[l] ?? p.dato.es }
      const e = ESCALAS[r.escala]
      const extra = r.destino === 'betelgeuse' ? s(l, T(' Su distancia se conoce mal: entre unos 550 y 700 años luz.', ' Its distance is uncertain: somewhere between about 550 and 700 light years.', ' La seva distància es coneix malament: entre uns 550 i 700 anys llum.'))
        : r.destino === 'luna' ? s(l, T(' Es de centro a centro; la luz tarda 1,3 segundos.', ' That is centre to centre; light takes 1.3 seconds.', ' És de centre a centre; la llum triga 1,3 segons.'))
        : r.destino === 'iss' ? s(l, T(' Varía un poco porque la estación va bajando y la vuelven a subir.', ' It varies a little because the station slowly drops and is boosted back up.', ' Varia una mica perquè l’estació va baixant i la tornen a pujar.'))
        : e.unidad === 'UA' ? s(l, T(' 1 UA es la distancia media de la Tierra al Sol: unos 150 millones de km.', ' 1 AU is the average distance from the Earth to the Sun: about 150 million km.', ' 1 UA és la distància mitjana de la Terra al Sol: uns 150 milions de km.'))
        : e.unidad === 'AL' ? s(l, T(' Un año luz es lo que recorre la luz en un año: unos 9,5 billones de km.', ' A light year is how far light travels in a year: about 9.5 trillion km.', ' Un any llum és el que recorre la llum en un any: uns 9,5 bilions de km.'))
        : ''
      return s(l, T(`${N(r.destino)}: ${valorTxt(r.real, e.unidad, l)} ${s(l, e.desde)}.`, `${N(r.destino)}: ${valorTxt(r.real, e.unidad, l)} ${s(l, e.desde)}.`, `${N(r.destino)}: ${valorTxt(r.real, e.unidad, l)} ${s(l, e.desde)}.`)) + extra
    }
    case 'lunas': return s(l, T(`${N(r.planeta)} tiene ${r.real} ${r.real === 1 ? 'luna' : 'lunas'} ${s(l, LUNAS_FECHA)}.${r.real >= 10 ? ' Se siguen descubriendo, así que damos por buena una cifra cercana.' : ''}`,
      `${N(r.planeta)} has ${r.real} ${r.real === 1 ? 'moon' : 'moons'} ${s(l, LUNAS_FECHA)}.${r.real >= 10 ? ' New ones keep being found, so a close figure counts.' : ''}`,
      `${N(r.planeta)} té ${r.real} ${r.real === 1 ? 'lluna' : 'llunes'} ${s(l, LUNAS_FECHA)}.${r.real >= 10 ? ' Se’n continuen descobrint, així que donem per bona una xifra propera.' : ''}`))
    case 'anillos': return s(l, T('Los cuatro gigantes tienen anillos: Júpiter, Saturno, Urano y Neptuno. Los de Saturno son los únicos que se ven bien con un telescopio pequeño.', 'All four giants have rings: Jupiter, Saturn, Uranus and Neptune. Saturn’s are the only ones you can easily see with a small telescope.', 'Els quatre gegants tenen anells: Júpiter, Saturn, Urà i Neptú. Els de Saturn són els únics que es veuen bé amb un telescopi petit.'))
    case 'tamano': return r.orden.map(id => `${N(id)} ${fmt(CUERPOS[id].diam, l)} km`).join(' > ')
    case 'satelite': return r.lunas.map(id => `${N(id)} → ${N(CUERPOS[id].padre)}`).join(' · ')
    case 'exterior': return s(l, T('Ceres y Vesta están en el cinturón de asteroides, entre Marte y Júpiter. Plutón, Eris, Haumea, Makemake y Sedna, más allá de Neptuno. Los planetas enanos reconocidos son cinco: Ceres, Plutón, Eris, Haumea y Makemake.',
      'Ceres and Vesta are in the asteroid belt, between Mars and Jupiter. Pluto, Eris, Haumea, Makemake and Sedna are beyond Neptune. There are five recognised dwarf planets: Ceres, Pluto, Eris, Haumea and Makemake.',
      'Ceres i Vesta són al cinturó d’asteroides, entre Mart i Júpiter. Plutó, Eris, Haumea, Makemake i Sedna, més enllà de Neptú. Els planetes nans reconeguts són cinc: Ceres, Plutó, Eris, Haumea i Makemake.'))
    case 'luz': return r.viajes.map(id => { const v = VIAJES_LUZ.find(x => x.id === id); return `${s(l, v.t)}: ${s(l, v.tiempo)}` }).join(' · ')
    default: return ''
  }
}
