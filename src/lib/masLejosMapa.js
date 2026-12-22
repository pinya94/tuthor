// El mapa de ¿Más Lejos?: encuadre de los dos trayectos y sitio de los rótulos.
import { geoInterpolate } from 'd3-geo'
import { POR_ID, nombre } from './masLejos'

export const W = 800, H = 460
export const coord = id => [POR_ID[id].lon, POR_ID[id].lat]

// Encuadre: longitud media (circular) y extensión de los dos arcos, con
// puntos intermedios para que quepa la curva de los trayectos largos.
export function encuadre(rutas, verLon = 10) {
  const pts = rutas.flatMap(({ a, b }) => {
    const f = geoInterpolate(coord(a), coord(b))
    return Array.from({ length: 9 }, (_, i) => f(i / 8))
  })
  const rad = x => (x * Math.PI) / 180
  const lon0 = (Math.atan2(pts.reduce((s, p) => s + Math.sin(rad(p[0])), 0), pts.reduce((s, p) => s + Math.cos(rad(p[0])), 0)) * 180) / Math.PI
  const rel = pts.map(p => ((p[0] - lon0 + 540) % 360) - 180)
  const spanLon = Math.max(verLon, Math.max(...rel) - Math.min(...rel))
  const lats = pts.map(p => p[1])
  const spanLat = Math.max(7, Math.max(...lats) - Math.min(...lats))
  const midLat = (Math.max(...lats) + Math.min(...lats)) / 2
  const ajusteLon = Math.min(...rel) + (Math.max(...rel) - Math.min(...rel)) / 2
  const escala = Math.max(W / (2 * Math.PI), Math.min((W * 0.78) / rad(spanLon), (H * 0.62) / rad(spanLat)))
  return { rotate: [-(lon0 + ajusteLon), 0, 0], center: [0, escala <= W / (2 * Math.PI) + 1 ? 0 : midLat], scale: escala, detalle: spanLon < 45 }
}

// Rótulos sin pisarse: cada lugar puede llevar su nombre encima, debajo, a la
// derecha o a la izquierda. Son 4 lugares como mucho, así que se prueban todas
// las combinaciones (256) y gana la que menos se pisa: de uno en uno, el último
// se quedaba sin sitio y Comunidad Valenciana tapaba a Atenas.
export function colocaRotulos(ids, enc, l) {
  const rad = x => (x * Math.PI) / 180
  const choca = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]
  const sitios = [...new Set(ids)].map((id, i) => {
    const [lon, lat] = coord(id)
    const x = W / 2 + enc.scale * rad(((lon + enc.rotate[0] + 900) % 360) - 180)
    const y = H / 2 - enc.scale * rad(lat - enc.center[1])
    const an = nombre(id, l).length * 13
    const arriba = { dy: -14, ancla: 'middle', caja: [x - an / 2, y - 36, x + an / 2, y - 10] }
    const abajo = { dy: 30, ancla: 'middle', caja: [x - an / 2, y + 10, x + an / 2, y + 36] }
    const der = { dx: 14, dy: 8, ancla: 'start', caja: [x + 12, y - 13, x + 14 + an, y + 13] }
    const izq = { dx: -14, dy: 8, ancla: 'end', caja: [x - 14 - an, y - 13, x - 12, y + 13] }
    return { id, punto: [x - 9, y - 9, x + 9, y + 9], opciones: i % 2 ? [abajo, arriba, der, izq] : [arriba, abajo, der, izq] }
  })
  // Lo que cuesta cada opción por sí sola: salirse del mapa, tapar otro punto
  sitios.forEach((s, i) => s.opciones.forEach((o, k) => {
    const c = o.caja
    o.coste = k * 0.1 + (c[0] < 0 || c[2] > W || c[1] < 0 || c[3] > H ? 3 : 0)
      + 2 * sitios.filter((z, j) => j !== i && choca(c, z.punto)).length
  }))
  let mejor = null, minimo = Infinity
  const prueba = (i, elegidas, coste) => {
    if (coste >= minimo) return
    if (i === sitios.length) { minimo = coste; mejor = elegidas; return }
    for (const o of sitios[i].opciones) prueba(i + 1, [...elegidas, o], coste + o.coste + 4 * elegidas.filter(e => choca(e.caja, o.caja)).length)
  }
  prueba(0, [], 0)
  return Object.fromEntries(sitios.map((s, i) => [s.id, mejor[i]]))
}
