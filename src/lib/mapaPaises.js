// Leer y dibujar los países de un mapa UNA vez (components/Paises.jsx).
//
// La biblioteca de mapas lo hace cada vez que se monta el mapa, y en casi todos
// los juegos se monta en cada pregunta: pedir el fichero, leerlo y proyectar el
// mundo entero, aunque el encuadre sea España. En un móvil corriente eran 1,3 s
// de mapa en blanco por pregunta en Ríos y Montañas (medido el 2-ene-2027).
import { geoPath } from 'd3-geo'
import { feature } from 'topojson-client'

const leidos = new Map() // fichero → países
const pedidos = new Map() // fichero → promesa
const dibujos = new Map() // fichero y encuadre → países con su trazo
const MAX_DIBUJOS = 6 // los últimos encuadres (en ¿Más Lejos? hay uno por pregunta)

export const paisesLeidos = url => leidos.get(url) ?? null

export function leePaises(url) {
  if (!pedidos.has(url)) {
    pedidos.set(url, fetch(url)
      .then(r => { if (!r.ok) throw new Error(`mapa: ${r.status}`); return r.json() })
      .then(t => { leidos.set(url, feature(t, t.objects.countries).features) })
      .catch(() => { pedidos.delete(url) })) // sin red: lo vuelve a intentar el siguiente mapa
  }
  return pedidos.get(url)
}

// El mapa puede verse en una caja más ancha o más alta que su encuadre: se
// dibuja también un 30 % por cada lado.
const ALREDEDOR = 0.3

// mapa: { width, height, projection }, el de useMapContext(). → los países como
// los espera <Geography>; con `recorta`, solo lo que cae en el encuadre.
export function dibujaPaises(url, { width, height, projection }, recorta = false) {
  const huella = [[0, 0], [11, 52], [-63, -31]].map(p => projection(p)) // distingue un encuadre de otro
  const clave = [url, recorta, width, height, ...huella].join()
  let r = dibujos.get(clave)
  if (!r) {
    const [dx, dy] = [width * ALREDEDOR, height * ALREDEDOR]
    r = traza(leidos.get(url), projection, recorta ? [[-dx, -dy], [width + dx, height + dy]] : null)
    if (dibujos.size >= MAX_DIBUJOS) dibujos.delete(dibujos.keys().next().value)
    dibujos.set(clave, r)
  }
  return r
}

export function traza(paises, proyeccion, marco = null) {
  const d = geoPath(proyeccion), antes = proyeccion.clipExtent(), r = []
  const cerca = marco ? cercaDe(proyeccion, marco) : () => true
  if (marco) proyeccion.clipExtent(marco)
  paises.forEach((p, i) => {
    const svgPath = cerca(p) ? d(p) : null
    if (svgPath) r.push({ ...p, rsmKey: `geo-${i}`, svgPath })
  })
  if (marco) proyeccion.clipExtent(antes)
  return r
}

// ── Saltarse los países lejanos sin proyectarlos ────────────────────────────
// Cada país y el encuadre, encerrados en un círculo sobre la esfera: si los
// círculos no se tocan, el país no se ve.
const RAD = Math.PI / 180
const vector = ([lon, lat]) => { const c = Math.cos(lat * RAD); return [c * Math.cos(lon * RAD), c * Math.sin(lon * RAD), Math.sin(lat * RAD)] }
const angulo = (a, b) => Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])))
function circulo(puntos) {
  const vs = puntos.map(vector), suma = [0, 0, 0]
  for (const v of vs) for (let k = 0; k < 3; k++) suma[k] += v[k]
  const largo = Math.hypot(...suma) || 1, centro = suma.map(x => x / largo)
  return { centro, radio: vs.reduce((r, v) => Math.max(r, angulo(centro, v)), 0) }
}

const circulos = new WeakMap()
function circuloDe(pais) {
  if (!circulos.has(pais)) circulos.set(pais, circulo(pais.geometry.coordinates.flat(pais.geometry.type === 'Polygon' ? 1 : 2)))
  return circulos.get(pais)
}

function cercaDe(proyeccion, [[x0, y0], [x1, y1]]) {
  const borde = []
  for (let k = 0; k <= 4; k++) {
    const x = x0 + ((x1 - x0) * k) / 4, y = y0 + ((y1 - y0) * k) / 4
    borde.push([x, y0], [x, y1], [x0, y], [x1, y])
  }
  const puntos = borde.map(p => proyeccion.invert(p))
  // El encuadre se sale del mundo o abarca medio: no compensa, se dibujan todos
  if (puntos.some(p => !p || !(Math.abs(p[1]) <= 90) || !(Math.abs(p[0]) <= 180))) return () => true
  const e = circulo(puntos)
  if (e.radio > 1.2) return () => true
  return pais => { const p = circuloDe(pais); return angulo(e.centro, p.centro) <= e.radio * 1.2 + p.radio }
}
