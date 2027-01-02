// Los mapas de los juegos: cada fichero se lee una vez y cada encuadre se
// dibuja una vez, sin perder ningún país que se vea.
import { describe, it, expect, vi, beforeAll } from 'vitest'
import { geoEquirectangular, geoMercator } from 'd3-geo'
import { feature } from 'topojson-client'
import mundo from 'world-atlas/countries-110m.json'
import detalle from 'world-atlas/countries-50m.json'
import { dibujaPaises, leePaises, paisesLeidos, traza } from '../mapaPaises'
import { REGIONES } from '../riosMontanas'
import { encuadre, W, H } from '../masLejosMapa'
import { LUGARES } from '../masLejos'

const ATLAS = { '/mundo.json': mundo, '/detalle.json': detalle }
const mercator = ({ center, scale }, w = 800, h = 640) => ({ width: w, height: h, projection: geoMercator().translate([w / 2, h / 2]).center(center).scale(scale) })
const nombres = ps => ps.map(p => p.properties.name)

describe('países de un mapa', () => {
  const pedido = vi.fn(async url => ({ ok: true, json: async () => ATLAS[url] }))
  beforeAll(async () => { vi.stubGlobal('fetch', pedido); await Promise.all(['/mundo.json', '/detalle.json', '/detalle.json'].map(leePaises)) })

  it('cada fichero se pide una sola vez', async () => {
    await leePaises('/mundo.json')
    expect(pedido).toHaveBeenCalledTimes(2)
    expect(paisesLeidos('/mundo.json')).toHaveLength(mundo.objects.countries.geometries.length)
    expect(paisesLeidos('/otro.json')).toBeNull()
  })

  it('si falla, el siguiente mapa lo vuelve a intentar', async () => {
    pedido.mockRejectedValueOnce(new Error('sin red'))
    ATLAS['/luego.json'] = mundo
    await leePaises('/luego.json')
    expect(paisesLeidos('/luego.json')).toBeNull()
    await leePaises('/luego.json')
    expect(paisesLeidos('/luego.json')).toHaveLength(mundo.objects.countries.geometries.length)
  })

  it('un encuadre ya dibujado no se vuelve a calcular, y la proyección queda como estaba', () => {
    const mapa = mercator(REGIONES.espana.mapa), antes = mapa.projection([2.17, 41.38])
    const a = dibujaPaises('/detalle.json', mapa, true)
    expect(dibujaPaises('/detalle.json', mercator(REGIONES.espana.mapa), true)).toBe(a)
    expect(dibujaPaises('/detalle.json', mercator(REGIONES.europa.mapa), true)).not.toBe(a)
    expect(mapa.projection.clipExtent()).toBeNull()
    expect(mapa.projection([2.17, 41.38])).toEqual(antes)
    expect(nombres(a)).toEqual(expect.arrayContaining(['Spain', 'Portugal', 'France', 'Andorra', 'Morocco', 'Algeria']))
    expect(a.length).toBeLessThan(20) // de 241
  })

  it('sin recortar salen todos, con el mismo trazo que daba la biblioteca', () => {
    const { width, height, projection } = mercator(REGIONES.mundo.mapa)
    const r = dibujaPaises('/mundo.json', { width, height, projection })
    expect(r).toHaveLength(mundo.objects.countries.geometries.length)
    expect(new Set(r.map(p => p.rsmKey)).size).toBe(r.length)
  })

  // Saltarse los lejanos no puede quitar ninguno de los que se ven
  it('al recortar no falta ningún país del encuadre', () => {
    const casos = Object.values(REGIONES).map(g => [g.id, mercator(g.mapa), g.mapa.detalle])
    const ids = LUGARES.map(l => l.id)
    for (let i = 0; i < 40; i++) {
      const [a, b, c] = [i * 7, i * 13 + 5, i * 29 + 11].map(k => ids[k % ids.length])
      const e = encuadre([{ a, b }, { a, b: c }])
      casos.push([`${a}-${b}-${c}`, { width: W, height: H, projection: geoEquirectangular().translate([W / 2, H / 2]).rotate(e.rotate).center(e.center).scale(e.scale) }, e.detalle])
    }
    for (const [que, { width, height, projection }, fino] of casos) {
      const atlas = fino ? detalle : mundo, paises = feature(atlas, atlas.objects.countries).features
      const marco = [[-width * 0.3, -height * 0.3], [width * 1.3, height * 1.3]]
      const rapido = nombres(traza(paises, projection, marco))
      projection.clipExtent(marco)
      expect(rapido, que).toEqual(nombres(traza(paises, projection)))
    }
  })
})
