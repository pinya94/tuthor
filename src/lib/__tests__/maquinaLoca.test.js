import { describe, it, expect } from 'vitest'
import { genRonda, genPareja, estado, esCorrecta, semilla, NIVELES, MAQUINAS_PAREJA, puntosPareja, nuevoCodigo, codigoValido, nivelDeCodigo, schemaQuestion } from '../maquinaLoca'

const ACTO = { boton: 'press', palanca: 'pull', rueda: 'turn' }

describe('La Máquina Loca', () => {
  it('cada orden se puede cumplir en su máquina y viaja como JSON', () => {
    for (const nivel of Object.keys(NIVELES)) {
      const rand = semilla('prueba-' + nivel)
      for (let i = 0; i < 400; i++) {
        const r = genRonda(nivel, { rand })
        expect(JSON.parse(JSON.stringify(r))).toEqual(r)
        expect(r.maquina.piezas).toHaveLength(9)
        expect(new Set(r.maquina.piezas.map(p => p.fila * 3 + p.col)).size).toBe(9)
        expect(r.orden.pasos.length).toBeGreaterThan(0)
        for (const p of r.orden.pasos) {
          const pieza = r.maquina.piezas.find(x => x.id === p.id)
          expect(ACTO[pieza.tipo], r.orden.texto).toBe(p.act)
        }
        expect(r.orden.texto).toMatch(/^[A-Z].*\.$/)
        expect(r.orden.texto).not.toMatch(/undefined|null|NaN|  /)
        expect(esCorrecta(r, r.orden.pasos)).toBe(true)
      }
    }
  })

  it('en fácil los botones tienen colores distintos', () => {
    const rand = semilla('facil')
    for (let i = 0; i < 100; i++) {
      const bs = genRonda('facil', { rand }).maquina.piezas.filter(p => p.tipo === 'boton')
      expect(new Set(bs.map(b => b.color)).size).toBe(4)
    }
  })

  it('cada nombre de botón señala uno solo', () => {
    const rand = semilla('nombres')
    for (const nivel of ['facil', 'medio']) for (let i = 0; i < 300; i++) {
      const r = genRonda(nivel, { rand })
      const bs = r.maquina.piezas.filter(p => p.tipo === 'boton')
      for (const m of r.orden.texto.matchAll(/the (red|blue|green|yellow|orange|purple)?\s?(round|square|triangle)? button(?! (under|above|next|on|in))/g)) {
        const [, color, forma] = m
        if (!color && !forma) continue
        expect(bs.filter(b => (!color || b.color === color) && (!forma || b.forma === forma)).length, r.orden.texto).toBe(1)
      }
    }
  })

  it('se corrige paso a paso', () => {
    const pasos = [{ id: 1, act: 'press' }, { id: 1, act: 'press' }]
    expect(estado(pasos, [])).toBe('sigue')
    expect(estado(pasos, [pasos[0]])).toBe('sigue')
    expect(estado(pasos, pasos)).toBe('bien')
    expect(estado(pasos, [{ id: 2, act: 'press' }])).toBe('mal')
    expect(estado(pasos, [...pasos, pasos[0]])).toBe('mal')
  })

  it('en pareja los dos móviles sacan lo mismo y solo una regla vale', () => {
    for (let n = 0; n < 60; n++) {
      for (const nivel of Object.keys(NIVELES)) for (let k = 1; k <= MAQUINAS_PAREJA; k++) {
        const codigo = nuevoCodigo(nivel, semilla('c' + n))
        expect(codigoValido(codigo)).toBe(true)
        expect(nivelDeCodigo(codigo)).toBe(nivel)
        const a = genPareja(codigo, k), b = genPareja(codigo, k)
        expect(a).toEqual(b)
        expect(a.clave).toMatch(/^[1-9]\d$/)
        for (const r of a.reglas) {
          expect(r.ramas.filter(x => x.vale)).toHaveLength(1)
          expect(new Set(r.ramas.map(x => JSON.stringify(x.pasos))).size).toBe(r.ramas.length)
          expect(new Set(r.ramas.map(x => x.texto.split(',')[0])).size).toBe(r.ramas.length)
        }
        expect(a.maquina.piezas.filter(p => p.tipo === 'luz' && p.on)).toHaveLength(1)
      }
    }
    expect(codigoValido('AB1D2')).toBe(false)
    expect(codigoValido('ABCD4')).toBe(false)
  })

  it('puntos de pareja con tope', () => {
    expect(puntosPareja(5, 30)).toBe(200)
    expect(puntosPareja(2, 30)).toBe(40)
    expect(puntosPareja(5, 900, 20)).toBe(100)
  })

  it('pregunta para Google', () => {
    const q = schemaQuestion(genRonda('facil', { rand: semilla('s') }), 'es')
    expect(q.question).toMatch(/^Sigue la instrucción: /)
    expect(q.correctAnswer).toBeTruthy()
  })
})
