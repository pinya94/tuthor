import { describe, it, expect } from 'vitest'
import { NIVELES_CUENTA, nuevaCuenta, esCorrecta, explicaCuenta, pasosSuma, pasosResta, pasosDivision, prestamo } from '../cuentas'

const cifras = n => String(n).length

describe('cuentas de las páginas de cálculo', () => {
  for (const [modo, niveles] of Object.entries(NIVELES_CUENTA)) for (const nivel of niveles) {
    it(`${modo} (${nivel}): el resultado y los pasos son ciertos`, () => {
      for (let i = 0; i < 1500; i++) {
        const c = nuevaCuenta(modo, nivel), { op, a, b, res } = c, dato = JSON.stringify(c)
        expect({ '+': a + b, '−': a - b, '×': a * b, '÷': Math.floor(a / b) }[op], dato).toBe(res)
        expect(esCorrecta(c, String(res), String(c.resto ?? '')), dato).toBe(true)
        expect(esCorrecta(c, String(res + 1), String(c.resto ?? '')), dato).toBe(false)
        if (op === '+') {
          expect(a % 10 + b % 10, dato).toBeGreaterThanOrEqual(10) // siempre llevando
          const p = pasosSuma(a, b)
          expect(Number((p.at(-1).sigue || '') + p.map(s => s.pone).reverse().join('')), dato).toBe(res)
        }
        if (op === '−') {
          expect(a % 10, dato).toBeLessThan(b % 10)
          expect(Number(pasosResta(a, b).map(s => s.pone).reverse().join('')), dato).toBe(res)
          const t = prestamo(a, b)
          expect(t.reduce((s, x, k) => s + x * 10 ** k, 0), dato).toBe(a)
          t.forEach((x, k) => expect(x, dato).toBeGreaterThanOrEqual(Number(String(b).split('').reverse()[k] ?? 0)))
        }
        if (op === '×') expect(cifras(b), dato).toBe(nivel)
        if (op === '÷') {
          expect(cifras(b), dato).toBe(nivel)
          expect(b * res + c.resto, dato).toBe(a)
          expect(c.resto, dato).toBeLessThan(b)
          const p = pasosDivision(a, b)
          expect(Number(p.map(s => s.veces).join('')), dato).toBe(res)
          expect(p.at(-1).sobra, dato).toBe(c.resto)
        }
        for (const lang of ['es', 'en', 'ca']) for (const x of explicaCuenta(c, lang)) expect(x, dato).not.toMatch(/undefined|NaN|null/)
      }
    })
  }

  it('en una división exacta vale dejar el resto en blanco; si sobra algo, no', () => {
    expect(esCorrecta({ op: '÷', a: 96, b: 4, res: 24, resto: 0 }, '24', '')).toBe(true)
    expect(esCorrecta({ op: '÷', a: 530, b: 6, res: 88, resto: 2 }, '88', '')).toBe(false)
  })
  it('explica las mismas cuentas que la página, con el mismo resultado', () => {
    expect(explicaCuenta({ op: '÷', a: 812, b: 4, res: 203, resto: 0 })).toContain('Baja el 1: 1. 4 no cabe ninguna vez: pones 0.')
    expect(explicaCuenta({ op: '−', a: 503, b: 278, res: 225 }, 'en')[0]).toBe('Exchange: 503 = 400 + 90 + 13.')
    expect(explicaCuenta({ op: '×', a: 47, b: 36, res: 1692 }).at(-1)).toBe('Se suman: 282 + 1410 = 1692.')
  })
})
