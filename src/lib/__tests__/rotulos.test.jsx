import { describe, it, expect } from 'vitest'
import { colocaRotulos, encuadre } from '../masLejosMapa'
import { NIVELES, genRonda } from '../masLejos'
import { VISTA, genCampo } from '../meteo'

const choca = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]
const semilla = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
const pisados = (ids, rutas, verLon) => {
  const cajas = Object.values(colocaRotulos(ids, encuadre(rutas, verLon), 'es')).map(o => o.caja)
  return cajas.some((a, i) => cajas.slice(i + 1).some(b => choca(a, b)))
}

describe('rótulos de los mapas', () => {
  it('¿Más Lejos?: Toronto y Ciudad de México, que se pisaban, se leen los dos', () => {
    const rutas = [{ a: 'el-cairo', b: 'lisboa' }, { a: 'ciudad-de-mexico', b: 'toronto' }]
    expect(pisados(rutas.flatMap(r => [r.a, r.b]), rutas, 60)).toBe(false)
  })
  it('¿Más Lejos?: Comunidad Valenciana, el nombre más largo, no tapa a Atenas', () => {
    const rutas = [{ a: 'atenas', b: 'canada' }, { a: 'valencia', b: 'nairobi' }]
    expect(pisados(rutas.flatMap(r => [r.a, r.b]), rutas, NIVELES.dificil.verLon)).toBe(false)
  })
  it('¿Más Lejos?: casi nunca se pisan en partidas al azar', () => {
    const rand = semilla(7)
    for (const nivel of Object.keys(NIVELES)) {
      let mal = 0
      for (let i = 0; i < 300; i++) {
        const { anterior: p, actual: t } = genRonda(nivel, { rand })
        if (pisados([p.a, p.b, t.a, t.b], [p, t], NIVELES[nivel].verLon)) mal++
      }
      expect(mal / 300, nivel).toBeLessThan(0.02)
    }
  })
  it('El Tiempo: las letras A y B caben enteras en el mapa', () => {
    const rand = semilla(11)
    for (let i = 0; i < 1000; i++) for (const c of genCampo(rand, { borrascas: 2 }).centros) {
      expect(c.x).toBeGreaterThanOrEqual(VISTA.x + 20)
      expect(c.x).toBeLessThanOrEqual(VISTA.x + VISTA.w - 20)
      expect(c.y).toBeGreaterThanOrEqual(VISTA.y + 20)
      expect(c.y).toBeLessThanOrEqual(VISTA.y + VISTA.h - 12)
    }
  })
})
