import { describe, it, expect } from 'vitest'
import { TEMAS_BASICOS } from '../../data/temaBasicos'
import { COMO_APRENDER } from '../../data/comoAprender'

// Todas las cuentas escritas en los textos («47 × 36 = 1692», «1.2 × 0.3 = 0.36»)
const CUENTA = /(?<![\w.,³])((?:\d+(?:[.,]\d+)?)(?:\s*[+−×÷]\s*\d+(?:[.,]\d+)?)+)\s*=\s*£?(−?\d+(?:[.,]\d+)?)(?![\d³]|\s*[+−×÷])/g
const valor = expr => Function(`return ${expr.replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')}`)()
const textos = o => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(textos) : [])

describe('las cuentas escritas en las páginas de cálculo', () => {
  it('son ciertas', () => {
    let n = 0
    for (const t of [TEMAS_BASICOS, COMO_APRENDER].flatMap(textos)) for (const [todo, expr, res] of t.matchAll(CUENTA)) {
      if (todo === '52 × 19 = 9880') continue // el ejercicio de encontrar el error
      n++
      expect(Math.abs(valor(expr) - Number(res.replace(',', '.').replace('−', '-'))), todo).toBeLessThan(0.006)
    }
    expect(n).toBeGreaterThan(280)
  })
  it('el interés compuesto de la tabla', () => {
    const filas = TEMAS_BASICOS['finanzas-personales'].secciones[1].tabla.filas
    for (const [anos, simple, compuesto] of filas) {
      const lee = x => Number(x.es.replace(' €', '').replace(',', '.'))
      expect(lee(simple)).toBeCloseTo(1000 * (1 + 0.05 * anos), 2)
      expect(Math.abs(lee(compuesto) - 1000 * 1.05 ** anos)).toBeLessThan(0.006)
    }
    expect(500 * 1.04 ** 3).toBeCloseTo(562.43, 2)
  })
  it('«quedan 21 por aprender»: las tablas sin el 1, 2, 5 y 10, y sin repetir', () => {
    const quedan = new Set()
    for (let a = 1; a <= 10; a++) for (let b = a; b <= 10; b++) if (![1, 2, 5, 10].some(x => x === a || x === b)) quedan.add(`${a}×${b}`)
    expect(quedan.size).toBe(21)
  })
})
