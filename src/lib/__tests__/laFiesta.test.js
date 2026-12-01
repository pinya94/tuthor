import { describe, it, expect } from 'vitest'
import {
  NIVELES, RECETAS, BOLSITAS, SITUACIONES, genRonda, genRound, esCorrecta, solucion, ingDe,
  enunciado, explicacion, schemaQuestion,
} from '../laFiesta'

const RONDAS = 600

describe('La Fiesta (proporcionalidad)', () => {
  it('cada ronda tiene solución entera, construible y comprobable', () => {
    for (const nivel of Object.keys(NIVELES)) {
      for (let k = 0; k < RONDAS; k++) {
        const r = genRonda(nivel)
        const sol = solucion(r)
        expect(sol, `${nivel} ${r.tipo}`).toBeTruthy()
        expect(esCorrecta(r, sol)).toBe(true)
        expect(esCorrecta(r, sol + '1')).toBe(false)
        expect(esCorrecta(r, null)).toBe(false)
        for (const n of sol.split('|')) if (/^\d+$/.test(n)) expect(Number(n)).toBeGreaterThan(0)
        if (r.tipo === 'receta') {
          const i = ingDe(r)
          expect(i.porPersona).toBeGreaterThan(1)
          expect(r.B).toBeGreaterThanOrEqual(2)
          expect(r.B).not.toBe(r.A)
          // La cantidad se puede montar con la bolsita más pequeña
          expect(Number(sol) % BOLSITAS[i.unidad].at(-1)).toBe(0)
          if (nivel === 'facil') expect([2, 3, 0.5]).toContain(r.B / r.A)
        }
        if (r.tipo === 'compra') {
          expect(r.precio % r.n).toBe(0)
          expect(r.presupuesto % (r.precio / r.n)).toBe(0)
          expect(r.bueno).not.toBe(r.n)
        }
        if (r.tipo === 'tabla') {
          expect(r.huecos).not.toContain(0)
          if (r.clase === 'directa') r.xs.forEach((x, i) => expect(r.ys[i] / x).toBe(r.ys[0] / r.xs[0]))
          else r.xs.forEach((x, i) => expect(x * r.ys[i]).toBe(r.xs[0] * r.ys[0]))
          expect(new Set(r.xs).size).toBe(4)
          if (nivel !== 'dificil') expect(r.clase).toBe('directa')
        }
        if (r.tipo === 'inversa') {
          expect(r.K % r.A).toBe(0); expect(r.K % r.B).toBe(0); expect(r.A).not.toBe(r.B)
          expect(r.bueno).toBeGreaterThanOrEqual(2); expect(r.K / r.A).toBeGreaterThanOrEqual(2)
        }
        if (r.tipo === 'reparto') {
          expect(r.bueno.reduce((a, b) => a + b, 0)).toBe(r.total)
          r.bueno.forEach((x, i) => expect(x / r.partes[i]).toBe(r.bueno[0] / r.partes[0]))
        }
        if (r.tipo === 'clasifica') {
          expect(new Set(r.items).size).toBe(3)
          for (const id of r.items) expect(r.clases).toContain(SITUACIONES.find(x => x.id === id).c)
        }
      }
    }
  })

  it('solo salen los tipos de cada nivel', () => {
    for (const [nivel, cfg] of Object.entries(NIVELES)) {
      const vistos = new Set(Array.from({ length: 400 }, () => genRonda(nivel).tipo))
      expect([...vistos].sort()).toEqual([...new Set(cfg.tipos)].sort())
    }
  })

  it('no repite tipo dos veces seguidas (juego y examen)', () => {
    for (const nivel of Object.keys(NIVELES)) {
      let prev = null
      for (let k = 0; k < 200; k++) { const r = genRonda(nivel, { evitar: prev }); expect(r.tipo).not.toBe(prev); prev = r.tipo }
      prev = null
      for (let k = 0; k < 200; k++) { const r = genRound(nivel); expect(r.tipo).not.toBe(prev); prev = r.tipo }
    }
  })

  it('textos en los tres idiomas y preguntas para Google con la respuesta correcta', () => {
    for (const nivel of Object.keys(NIVELES)) {
      for (let k = 0; k < 200; k++) {
        const r = genRonda(nivel)
        for (const l of ['es', 'en', 'ca']) {
          expect(enunciado(r, l).length, `${r.tipo} ${l}`).toBeGreaterThan(20)
          expect(explicacion(r, l).length).toBeGreaterThan(20)
          expect(enunciado(r, l)).not.toMatch(/undefined|NaN/)
          expect(explicacion(r, l)).not.toMatch(/undefined|NaN/)
          const q = schemaQuestion(r, l)
          if (q) {
            expect(q.wrongAnswers).not.toContain(q.correctAnswer)
            expect(q.wrongAnswers.length).toBeGreaterThanOrEqual(2)
          }
        }
      }
    }
  })

  it('las recetas tienen algún ingrediente que preguntar', () => {
    for (const R of Object.values(RECETAS)) expect(R.ing.some(i => i.porPersona > 1)).toBe(true)
  })
})
