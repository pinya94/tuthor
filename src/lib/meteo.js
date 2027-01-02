// Motor meteorológico de El Tiempo 2.0 (4-dic-2026): un mapa de España real
// y unos campos calculados de los que sale TODO lo que se dibuja y lo que se
// corrige (presión → isobaras y viento; lluvia → radar), para que el dibujo
// sea el dato y no una imagen bonita que el juego no entiende.
//
// Coordenadas: las del mapa de provincias del Puzle de Mapas
// (data/puzleMapa/provincias.js, 800×600, Mercator ajustado con d3). Los
// parámetros k/t son los de ese ajuste (calculados con el mismo es-atlas).

// ── Proyección y geografía ──────────────────────────────────────────────
const K = 2694.8482858855173, TX = 587.2933603327353, TY = 2335.001064339122
const rad = g => (g * Math.PI) / 180
export const proyecta = (lon, lat) => [
  Math.round((rad(lon) * K + TX) * 10) / 10,
  Math.round((-Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2)) * K + TY) * 10) / 10,
]
// 1 px del mapa ≈ 1,8 km a 40° N (para pasar velocidades a px/h)
export const KM_PX = (111.32 * Math.cos(rad(40))) / (rad(1) * K)
// La vista incluye mar alrededor (Atlántico y Mediterráneo) para las borrascas
export const VISTA = { x: 115, y: -15, w: 690, h: 615 }
export const VIEWBOX = `${VISTA.x} ${VISTA.y} ${VISTA.w} ${VISTA.h}`
export const PROVINCIAS_FUERA = new Set(['35', '38', '51', '52']) // Canarias, Ceuta, Melilla: fuera del encuadre

// Capitales con su zona climática (la que usa el mapa del tiempo de siempre)
// dt: ajuste de temperatura de la ciudad respecto a su zona (León y
// Valladolid, en la meseta norte, son más frescas que Madrid; Sevilla, más cálida)
const AJUSTE_T = { leon: -6, valladolid: -3, oviedo: -2, coruna: -1, granada: -1, caceres: 1, murcia: 2, sevilla: 3 }
const C = (id, nombre, lon, lat, zona, costa, prov) => ({ id, nombre, lon, lat, zona, costa, prov, dt: AJUSTE_T[id] ?? 0, xy: proyecta(lon, lat) })
export const CIUDADES = [
  C('coruna', 'A Coruña', -8.41, 43.36, 'norte', true, '15'),
  C('oviedo', 'Oviedo', -5.85, 43.36, 'norte', false, '33'),
  C('bilbao', 'Bilbao', -2.93, 43.26, 'norte', true, '48'),
  C('leon', 'León', -5.57, 42.6, 'meseta', false, '24'),
  C('valladolid', 'Valladolid', -4.72, 41.65, 'meseta', false, '47'),
  C('zaragoza', 'Zaragoza', -0.88, 41.65, 'meseta', false, '50'),
  C('barcelona', 'Barcelona', 2.17, 41.39, 'este', true, '08'),
  C('madrid', 'Madrid', -3.7, 40.42, 'meseta', false, '28'),
  C('caceres', 'Cáceres', -6.37, 39.47, 'meseta', false, '10'),
  C('valencia', 'Valencia', -0.38, 39.47, 'este', true, '46'),
  C('palma', 'Palma', 2.65, 39.57, 'este', true, '07'),
  C('murcia', 'Murcia', -1.13, 37.99, 'este', false, '30'),
  C('sevilla', 'Sevilla', -5.98, 37.39, 'sur', false, '41'),
  C('granada', 'Granada', -3.6, 37.18, 'sur', false, '18'),
  C('malaga', 'Málaga', -4.42, 36.72, 'sur', true, '29'),
]
export const ciudad = id => CIUDADES.find(c => c.id === id)
// En inglés y en catalán algunas cambian de nombre
const EN_OTRO = {
  'A Coruña': { ca: 'la Corunya' }, León: { ca: 'Lleó' }, Zaragoza: { ca: 'Saragossa' }, Sevilla: { en: 'Seville' },
  Cáceres: { ca: 'Càceres' }, Valencia: { ca: 'València' }, Murcia: { ca: 'Múrcia' }, Málaga: { ca: 'Màlaga' },
}
export const enIdioma = (nombre, l) => EN_OTRO[nombre]?.[l] ?? nombre
export const inicial = s => s[0].toUpperCase() + s.slice(1) // «La Corunya» si abre la frase

// ── Azar con semilla y utilidades ───────────────────────────────────────
export const entre = (rand, a, b) => a + Math.floor(rand() * (b - a + 1))
export const elige = (rand, xs) => xs[Math.floor(rand() * xs.length)]
export function baraja(rand, xs) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

// ── Presión ─────────────────────────────────────────────────────────────
// Suma de centros gaussianos: borrascas (dp < 0) y anticiclones (dp > 0),
// cada uno con su tamaño y su forma (alargados en una dirección). Así cada
// mapa tiene isobaras distintas, y el viento sale de su gradiente.
export const P_BASE = 1014
export function presion(campo, x, y) {
  let p = P_BASE
  for (const c of campo.centros) {
    const dx = x - c.x, dy = y - c.y
    const ca = Math.cos(c.ang), sa = Math.sin(c.ang)
    const u = (dx * ca + dy * sa) / c.sx, v = (-dx * sa + dy * ca) / c.sy
    p += c.dp * Math.exp(-(u * u + v * v) / 2)
  }
  return p
}

// Zonas donde suelen estar (en px del mapa): borrascas en el Atlántico o
// el Cantábrico; anticiclones de las Azores o sobre la Península.
const ZONAS_B = [[150, 40], [110, 200], [300, -10], [140, 380], [620, 0], [560, 330]]
const ZONAS_A = [[120, 500], [420, 280], [640, 420], [300, 520], [700, 140]]
// Dentro del encuadre, con sitio para su letra: en el borde se cortaba
const dentroX = x => Math.max(VISTA.x + 22, Math.min(VISTA.x + VISTA.w - 22, x))
const dentroY = y => Math.max(VISTA.y + 24, Math.min(VISTA.y + VISTA.h - 24, y))
export function genCampo(rand, { borrascas = 1, anticiclones = 1 } = {}) {
  for (let intento = 0; intento < 200; intento++) {
    const centros = []
    for (const z of baraja(rand, ZONAS_B).slice(0, borrascas)) centros.push({ tipo: 'B', x: dentroX(z[0] + entre(rand, -40, 40)), y: dentroY(z[1] + entre(rand, -40, 40)), dp: -entre(rand, 14, 26), sx: entre(rand, 110, 190), sy: entre(rand, 90, 150), ang: rand() * Math.PI })
    for (const z of baraja(rand, ZONAS_A).slice(0, anticiclones)) centros.push({ tipo: 'A', x: dentroX(z[0] + entre(rand, -40, 40)), y: dentroY(z[1] + entre(rand, -40, 40)), dp: entre(rand, 10, 18), sx: entre(rand, 200, 300), sy: entre(rand, 160, 240), ang: rand() * Math.PI })
    // Centros bien separados entre sí
    if (centros.every((a, i) => centros.every((b, j) => i >= j || dist([a.x, a.y], [b.x, b.y]) > 220))) return { centros }
  }
  return { centros: [{ tipo: 'B', x: 150, y: 40, dp: -20, sx: 150, sy: 120, ang: 0 }, { tipo: 'A', x: 420, y: 280, dp: 14, sx: 250, sy: 200, ang: 0 }] }
}

// Viento geostrófico (hemisferio norte): paralelo a las isobaras, girando en
// contra de las agujas del reloj alrededor de la borrasca y a favor alrededor
// del anticiclón, y más fuerte cuanto más juntas están. Vector en px de
// pantalla (y hacia abajo) y velocidad en km/h.
export function viento(campo, x, y) {
  const h = 2
  const px = (presion(campo, x + h, y) - presion(campo, x - h, y)) / (2 * h)
  const py = (presion(campo, x, y + h) - presion(campo, x, y - h)) / (2 * h)
  const vx = py, vy = -px // k × ∇P con el eje y de la pantalla hacia abajo
  const g = Math.hypot(px, py) // hPa por px
  const kmh = Math.round(Math.min(100, g * 700))
  return { vx, vy, kmh, ang: Math.atan2(vy, vx) }
}
// Rumbo hacia donde sopla, en 8 direcciones (0 = este, sentido de la pantalla)
export const RUMBOS = ['este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste', 'norte', 'noreste']
export const rumboDe = ang => RUMBOS[((Math.round(ang / (Math.PI / 4)) % 8) + 8) % 8]

// Isobaras: marching squares sobre una rejilla; cada nivel (múltiplo de 4
// hPa) da una lista de segmentos que se pintan como un solo path.
const PASO = 8
export function isobaras(campo, paso = 4) {
  const { x: x0, y: y0, w, h } = VISTA
  const nx = Math.ceil(w / PASO) + 1, ny = Math.ceil(h / PASO) + 1
  const v = new Float64Array(nx * ny)
  let min = Infinity, max = -Infinity
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const p = presion(campo, x0 + i * PASO, y0 + j * PASO)
    v[j * nx + i] = p; if (p < min) min = p; if (p > max) max = p
  }
  const niveles = []
  for (let n = Math.ceil(min / paso) * paso; n <= max; n += paso) niveles.push(n)
  const r1 = n => Math.round(n * 10) / 10
  return niveles.map(nivel => {
    let d = ''
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = v[j * nx + i], b = v[j * nx + i + 1], c = v[(j + 1) * nx + i + 1], e = v[(j + 1) * nx + i]
      const pts = []
      const cruza = (p1, p2, xa, ya, xb, yb) => {
        if ((p1 < nivel) !== (p2 < nivel)) { const t = (nivel - p1) / (p2 - p1); pts.push([r1(xa + (xb - xa) * t), r1(ya + (yb - ya) * t)]) }
      }
      const X = x0 + i * PASO, Y = y0 + j * PASO
      cruza(a, b, X, Y, X + PASO, Y); cruza(b, c, X + PASO, Y, X + PASO, Y + PASO)
      cruza(e, c, X, Y + PASO, X + PASO, Y + PASO); cruza(a, e, X, Y, X, Y + PASO)
      for (let k = 0; k + 1 < pts.length; k += 2) d += `M${pts[k][0]} ${pts[k][1]}L${pts[k + 1][0]} ${pts[k + 1][1]}`
    }
    return { nivel, d }
  }).filter(i => i.d)
}

// ── Lluvia (radar) ──────────────────────────────────────────────────────
// Unos núcleos gaussianos con «ruido» de valor para que los bordes sean
// irregulares, como en un radar de verdad. Intensidad 0-1 y cuatro niveles.
function ruido(seed, x, y) {
  const h = (a, b) => { let n = Math.imul(a * 374761393 + b * 668265263 + seed * 2147483647, 1274126177); n = (n ^ (n >>> 13)) >>> 0; return (n % 1000) / 1000 }
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi
  const s = t => t * t * (3 - 2 * t)
  const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1)
  return a + (b - a) * s(fx) + (c - a) * s(fy) + (a - b - c + d) * s(fx) * s(fy)
}
export function genTormenta(rand, centro) {
  const n = entre(rand, 3, 5)
  const nucleos = Array.from({ length: n }, (_, i) => ({
    dx: entre(rand, -32, 32), dy: entre(rand, -24, 24), s: entre(rand, 7, 15), a: i === 0 ? 0.75 + rand() * 0.25 : 0.3 + rand() * 0.45,
  }))
  return { x: centro[0], y: centro[1], nucleos, seed: entre(rand, 1, 99999) }
}
export function lluvia(t, x, y, ox = 0, oy = 0) {
  const lx = x - t.x - ox, ly = y - t.y - oy
  let v = 0
  for (const n of t.nucleos) { const dx = lx - n.dx, dy = ly - n.dy; v += n.a * Math.exp(-(dx * dx + dy * dy) / (2 * n.s * n.s)) }
  // Una envolvente suave alrededor de los núcleos y ruido a dos escalas: bordes
  // irregulares y huecos, como un radar de verdad (no un disco).
  const env = 0.22 * Math.exp(-(lx * lx + ly * ly) / (2 * 38 * 38))
  const r = 0.35 + 0.9 * ruido(t.seed, lx / 14, ly / 14) + 0.3 * ruido(t.seed + 7, lx / 5, ly / 5)
  return Math.max(0, Math.min(1, (v + env) * r - 0.1))
}
export const NIVELES_LLUVIA = [
  { min: 0.06, color: '#22C55E' }, // débil
  { min: 0.25, color: '#FACC15' }, // moderada
  { min: 0.45, color: '#F97316' }, // fuerte
  { min: 0.65, color: '#DC2626' }, // muy fuerte
]
export const nivelLluvia = v => NIVELES_LLUVIA.reduce((n, l, i) => (v >= l.min ? i + 1 : n), 0)
// Celdas del radar (cuadros de 6 px) con su nivel, alrededor de la tormenta
export function celdasRadar(t, ox = 0, oy = 0, lado = 6) {
  const out = []
  const R = 80
  for (let y = t.y + oy - R; y <= t.y + oy + R; y += lado) for (let x = t.x + ox - R; x <= t.x + ox + R; x += lado) {
    const n = nivelLluvia(lluvia(t, x + lado / 2, y + lado / 2, ox, oy))
    if (n) out.push([Math.round(x), Math.round(y), n])
  }
  return out
}

// ── Sensación térmica ───────────────────────────────────────────────────
// Con frío y viento, el índice de enfriamiento por viento (JAG/TI, el que
// usan AEMET y los servicios de Canadá y EE. UU.); fuera de ese rango, la
// temperatura del aire.
export function sensacionViento(t, kmh) {
  if (t > 10 || kmh <= 4.8) return t
  const v = Math.pow(kmh, 0.16)
  return Math.round(13.12 + 0.6215 * t - 11.37 * v + 0.3965 * t * v)
}
