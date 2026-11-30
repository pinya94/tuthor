// Genera los mapas del Puzle de Mapas (src/data/puzleMapa/*.js): rutas SVG ya
// proyectadas y simplificadas, centro y tamaño de cada pieza y a qué grupo
// pertenece (vegueria o comunidad). Se ejecuta a mano, no en el build:
//
//   node scripts/gen-mapas-puzle.mjs <carpeta-icgc> <es-atlas/es/provinces.json> <us-atlas/states-albers-10m.json>
//
// Fuentes (descargadas el 30-nov-2026):
// - Comarques y vegueries: ICGC, «Divisions administratives» v2r2 (20260120),
//   JSON 1:1.000.000 — https://www.icgc.cat (CC BY 4.0, cita obligatoria).
// - Provincias y comunidades: paquete npm es-atlas 0.6.0 (MIT), datos del IGN.
// - Estados de EE. UU.: paquete npm us-atlas 3.0.1 (ISC), datos del Census
//   Bureau, ya proyectado (Albers USA, Alaska y Hawái en recuadro).
//
// Simplificación propia (Douglas-Peucker en píxeles) que conserva la
// topología: los vértices donde cambia el conjunto de piezas que los usan
// quedan fijos, así cada tramo de frontera compartida se simplifica igual en
// las dos piezas y no se abren huecos entre vecinas.
import fs from 'fs'
import path from 'path'
import { geoMercator } from 'd3-geo'
import { feature } from 'topojson-client'

const [, , dirIcgc, provJson, usJson] = process.argv
if (!dirIcgc || !provJson || !usJson) { console.error('uso: node scripts/gen-mapas-puzle.mjs <carpeta-icgc> <provinces.json>'); process.exit(1) }
const OUT = 'src/data/puzleMapa'
fs.mkdirSync(OUT, { recursive: true })

const leeIcgc = capa => {
  const f = fs.readdirSync(dirIcgc).find(n => n.includes(`-${capa}-1000000-`))
  return JSON.parse(fs.readFileSync(path.join(dirIcgc, f), 'utf8'))
}

// ── geometría ──────────────────────────────────────────────────────────────
const poligonos = g => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const clave = p => `${p[0].toFixed(6)},${p[1].toFixed(6)}`

function dp(pts, tol) {
  if (pts.length <= 2) return pts
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1
  const pila = [[0, pts.length - 1]]
  while (pila.length) {
    const [a, b] = pila.pop()
    const [ax, ay] = pts[a], [bx, by] = pts[b]
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1e-9
    let max = -1, idx = -1
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / L
      if (d > max) { max = d; idx = i }
    }
    if (max > tol) { keep[idx] = 1; pila.push([a, idx], [idx, b]) }
  }
  return pts.filter((_, i) => keep[i])
}

// piezas: [{ id, geometry }] en lon/lat. proy(id) → proyección de esa pieza.
function simplifica(piezas, proy, tol) {
  const uso = new Map() // vértice → set de piezas
  for (const p of piezas) for (const pol of poligonos(p.geometry)) for (const anillo of pol) for (const v of anillo) {
    const k = clave(v); if (!uso.has(k)) uso.set(k, new Set()); uso.get(k).add(p.id)
  }
  const firma = v => [...uso.get(clave(v))].sort().join('|')
  const out = {}
  for (const p of piezas) {
    const P = proy(p.id)
    const anillos = [], pequenos = []
    for (const pol of poligonos(p.geometry)) for (const anillo of pol) {
      const r = anillo.slice(0, -1) // sin el cierre repetido
      const n = r.length
      const fijo = r.map((v, i) => { const f = firma(v); return f !== firma(r[(i - 1 + n) % n]) || f !== firma(r[(i + 1) % n]) })
      // empezar en un vértice fijo (si no hay, el primero)
      let s = fijo.indexOf(true); if (s < 0) { s = 0; fijo[0] = true }
      const rot = [...r.slice(s), ...r.slice(0, s)], frot = [...fijo.slice(s), ...fijo.slice(0, s)]
      rot.push(rot[0]); frot.push(true)
      const xy = rot.map(v => P(v))
      const res = [xy[0]]
      let a = 0
      for (let i = 1; i < xy.length; i++) if (frot[i]) { res.push(...dp(xy.slice(a, i + 1), tol).slice(1)); a = i }
      if (res.length >= 4) anillos.push(res)
      else if (xy.length >= 4) pequenos.push(xy) // isla diminuta: sin simplificar
    }
    if (!anillos.length) anillos.push(...pequenos) // Ceuta, Melilla
    out[p.id] = anillos
  }
  return out
}

// Punto en polígono plano en lon/lat (d3.geoContains es esférico y exige el
// giro al revés que el GeoJSON estándar). Centro = media de vértices del anillo mayor.
const dentroAnillo = ([x, y], a) => { let c = false; for (let i = 0, j = a.length - 1; i < a.length; j = i++) { const [xi, yi] = a[i], [xj, yj] = a[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c } return c }
const contiene = (f, p) => poligonos(f.geometry).some(pol => dentroAnillo(p, pol[0]) && !pol.slice(1).some(h => dentroAnillo(p, h)))
const centroLL = f => { const a = poligonos(f.geometry).map(p => p[0]).sort((x, y) => y.length - x.length)[0]; return [a.reduce((s, p) => s + p[0], 0) / a.length, a.reduce((s, p) => s + p[1], 0) / a.length] }
const r1 = x => Math.round(x * 10) / 10
const d = anillos => anillos.map(a => 'M' + a.slice(0, -1).map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L') + 'Z').join('')

// centro (centroide del anillo más grande) y área total en píxeles²
function medidas(anillos) {
  let mejor = null, areaTot = 0
  for (const a of anillos) {
    let A = 0, cx = 0, cy = 0
    for (let i = 0; i < a.length - 1; i++) {
      const [x0, y0] = a[i], [x1, y1] = a[i + 1], c = x0 * y1 - x1 * y0
      A += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    }
    A /= 2
    areaTot += Math.abs(A)
    if (A && (!mejor || Math.abs(A) > Math.abs(mejor.A))) mejor = { A, cx: cx / (6 * A), cy: cy / (6 * A) }
  }
  const xs = anillos.flat().map(p => p[0]), ys = anillos.flat().map(p => p[1])
  return { cx: r1(mejor.cx), cy: r1(mejor.cy), area: Math.round(areaTot), caja: [r1(Math.min(...xs)), r1(Math.min(...ys)), r1(Math.max(...xs)), r1(Math.max(...ys))] }
}

function escribe(nombre, cab, datos) {
  const txt = `// GENERADO por scripts/gen-mapas-puzle.mjs — no editar a mano.\n${cab}\nexport default ${JSON.stringify(datos)}\n`
  fs.writeFileSync(path.join(OUT, nombre), txt)
  console.log(nombre, (txt.length / 1024).toFixed(0), 'KB')
}

// ── Catalunya: comarques + vegueries ───────────────────────────────────────
{
  const com = leeIcgc('comarques'), veg = leeIcgc('vegueries')
  const W = 600, H = 600
  // Encuadre con los vértices: el GeoJSON del ICGC gira al revés que d3 y,
  // pasado como polígono, d3 lo tomaría por «todo el mundo menos Catalunya».
  const vertices = { type: 'MultiPoint', coordinates: com.features.flatMap(f => poligonos(f.geometry).flatMap(p => p[0])) }
  const proj = geoMercator().fitExtent([[12, 12], [W - 12, H - 12]], vertices)
  const piezas = com.features.map(f => ({ id: f.properties.CODICOMAR, nombre: f.properties.NOMCOMAR, capital: f.properties.CAPCOMAR, geometry: f.geometry, f }))
  const sim = simplifica(piezas, () => proj, 0.45)
  const vegs = veg.features.map(f => ({ id: f.properties.CODIVEGUE, nombre: f.properties.NOMVEGUE.replace(/ \(.*\)$/, ''), f }))
  const out = piezas.map(p => {
    const c = centroLL(p.f)
    const v = vegs.find(v => contiene(v.f, c)) || vegs.find(v => contiene(v.f, proj.invert([medidas(sim[p.id]).cx, medidas(sim[p.id]).cy])))
    if (!v) throw new Error('sin vegueria: ' + p.nombre)
    return { id: p.id, nombre: p.nombre, capital: p.capital, grupo: v.id, d: d(sim[p.id]), ...medidas(sim[p.id]) }
  })
  escribe('comarques.js', `// Comarques de Catalunya (ICGC, CC BY 4.0). grupo = codi de vegueria.\nexport const W = ${W}, H = ${H}\nexport const GRUPOS = ${JSON.stringify(Object.fromEntries(vegs.map(v => [v.id, v.nombre])))}`, out)
}

// ── España: provincias y comunidades (es-atlas) ────────────────────────────
{
  const topo = JSON.parse(fs.readFileSync(provJson, 'utf8'))
  const prov = feature(topo, topo.objects.provinces)
  const ccaa = feature(topo, topo.objects.autonomous_regions)
  // Gibraltar no es provincia ni comunidad (ojo: su código cambia según la capa;
  // el 20 de provincias es Gipuzkoa)
  const FUERA_P = new Set(['54']), FUERA_C = new Set(['20'])
  const CANARIAS_P = new Set(['35', '38']), CANARIAS_C = '05'
  const W = 800, H = 600
  // Península, Baleares, Ceuta y Melilla en el marco grande; Canarias en un
  // recuadro abajo a la izquierda, como en los mapas escolares.
  const sinCan = { type: 'FeatureCollection', features: prov.features.filter(f => !FUERA_P.has(f.id) && !CANARIAS_P.has(f.id)) }
  const main = geoMercator().fitExtent([[150, 10], [W - 10, H - 10]], sinCan)
  const can = { type: 'FeatureCollection', features: prov.features.filter(f => CANARIAS_P.has(f.id)) }
  const RECUADRO = [[12, H - 150], [262, H - 12]]
  const pcan = geoMercator().fitExtent([[RECUADRO[0][0] + 8, RECUADRO[0][1] + 8], [RECUADRO[1][0] - 8, RECUADRO[1][1] - 8]], can)

  const hazMapa = (feats, FUERA, esCanarias, archivo, cab, grupoDe) => {
    const piezas = feats.filter(f => !FUERA.has(f.id)).map(f => ({ id: f.id, nombre: f.properties.name, geometry: f.geometry, f }))
    const sim = simplifica(piezas, id => (esCanarias(id) ? pcan : main), 0.5)
    const out = piezas.map(p => ({ id: p.id, nombre: p.nombre, ...(grupoDe ? { grupo: grupoDe(p) } : {}), d: d(sim[p.id]), ...medidas(sim[p.id]) }))
    escribe(archivo, cab, out)
  }
  const regionDe = p => {
    const c = centroLL(p.f)
    const r = ccaa.features.find(r => !FUERA_C.has(r.id) && contiene(r, c))
    if (!r) throw new Error('sin comunidad: ' + p.nombre)
    return r.id
  }
  const marco = `export const W = ${W}, H = ${H}\nexport const RECUADRO_CANARIAS = ${JSON.stringify(RECUADRO)}`
  hazMapa(prov.features, FUERA_P, id => CANARIAS_P.has(id), 'provincias.js', `// Provincias de España (es-atlas, IGN). grupo = id de comunidad (INE).\n${marco}`, regionDe)
  hazMapa(ccaa.features, FUERA_C, id => id === CANARIAS_C, 'comunidades.js', `// Comunidades y ciudades autónomas (es-atlas, IGN).\n${marco}`)
}

// ── Estados Unidos (us-atlas, ya proyectado a 975×610) ──────────────────────
{
  const topo = JSON.parse(fs.readFileSync(usJson, 'utf8'))
  const est = feature(topo, topo.objects.states)
  // División del Census Bureau de cada estado (FIPS). DC va dibujado, no es pieza.
  const DIV = {
    'nueva-inglaterra': ['09', '23', '25', '33', '44', '50'],
    'atlantico-medio': ['34', '36', '42'],
    'centro-noreste': ['17', '18', '26', '39', '55'],
    'centro-noroeste': ['19', '20', '27', '29', '31', '38', '46'],
    'atlantico-sur': ['10', '11', '12', '13', '24', '37', '45', '51', '54'],
    'centro-sureste': ['01', '21', '28', '47'],
    'centro-suroeste': ['05', '22', '40', '48'],
    montana: ['04', '08', '16', '30', '32', '35', '49', '56'],
    pacifico: ['02', '06', '15', '41', '53'],
  }
  const divDe = id => Object.keys(DIV).find(k => DIV[k].includes(id))
  const W = 975, H = 610
  const piezas = est.features.map(f => ({ id: f.id, nombre: f.properties.name, geometry: f.geometry }))
  const sim = simplifica(piezas, () => v => v, 0.5)
  const out = piezas.map(p => {
    const g = divDe(p.id)
    if (!g) throw new Error('sin división: ' + p.nombre)
    return { id: p.id, nombre: p.nombre, grupo: g, d: d(sim[p.id]), ...medidas(sim[p.id]) }
  })
  escribe('estados-unidos.js', `// Estados de EE. UU. (us-atlas, Census Bureau). grupo = división del Census.
export const W = ${W}, H = ${H}`, out)
}
