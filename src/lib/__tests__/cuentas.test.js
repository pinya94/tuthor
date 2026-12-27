import { describe, it, expect } from 'vitest'
import { MODOS, GRADO_IDS } from '../mathEngine'
import { NIVELES_CUENTA, NUMEROS_EXAMEN, cuentaExamen, examenCuentas, nuevaCuenta, esCorrecta, explicaCuenta, pasosSuma, pasosResta, pasosDivision, prestamo } from '../cuentas'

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

describe('examen de práctica de cada operación', () => {
  const OPS = ['+', '-', '×', '÷'], calcula = { '+': (a, b) => a + b, '-': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b }

  it('las cuentas salen bien, sin resultados negativos ni divisiones con resto', () => {
    expect(Object.keys(NUMEROS_EXAMEN)).toEqual(GRADO_IDS)
    for (const nivel of GRADO_IDS) for (const op of OPS) for (let i = 0; i < 400; i++) {
      const c = cuentaExamen(op, nivel), dato = `${nivel} ${JSON.stringify(c)}`
      expect(calcula[op](c.a, c.b), dato).toBe(c.resp)
      expect(Number.isInteger(c.resp) && c.resp >= 0, dato).toBe(true)
    }
  })

  it('cada nivel es más difícil que el anterior: Bachillerato no pregunta «8 + 6»', () => {
    const cifrasDe = c => cifras(c.a) + cifras(c.b)
    for (const op of OPS) {
      const media = GRADO_IDS.map(nivel => Array.from({ length: 400 }, () => cifrasDe(cuentaExamen(op, nivel))).reduce((s, x) => s + x) / 400)
      expect(media[1], `${op}: ESO frente a Primaria`).toBeGreaterThan(media[0] + 0.5)
      expect(media[2], `${op}: Bachillerato frente a ESO`).toBeGreaterThan(media[1] + 0.5)
    }
  })

  it('un examen no repite ninguna cuenta y usa solo sus operaciones', () => {
    for (const { ops } of Object.values(MODOS).filter(m => m.ops.length)) for (const nivel of GRADO_IDS) for (let i = 0; i < 40; i++) {
      const cuentas = examenCuentas(ops, nivel, 10)
      expect(new Set(cuentas.map(c => c.a + c.op + c.b)).size).toBe(10)
      expect(cuentas.every(c => ops.includes(c.op))).toBe(true)
    }
  })
})
