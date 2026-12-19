import { describe, it, expect } from 'vitest'
import { CAMBIOS, MINIMO, desdeElCambio, veredicto } from '../../data/cambiosJuegos'
import { GAMES } from '../games'
import * as D from '../disoluciones'
import * as T from '../tablaVerdad'
import * as E from '../europa27'

describe('registro de cambios en juegos', () => {
  it('cada entrada es de un juego que existe y está completa', () => {
    const rutas = Object.values(GAMES).map(g => g.route)
    for (const c of CAMBIOS) {
      expect(rutas, c.slug).toContain(`/juegos/${c.slug}`)
      expect(c.fecha).toMatch(/^\d{4}-\d\d-\d\d$/)
      for (const k of ['problema', 'cambio', 'siFalla', 'periodo']) expect(c[k], `${c.slug} ${k}`).toBeTruthy()
      expect(c.antes.terminadas).toBeLessThanOrEqual(c.antes.empezadas)
    }
  })

  const c = { slug: 'x', fecha: '2026-12-19', antes: { empezadas: 20, terminadas: 5 }, sinBoton: true }
  const dia = (d, empezadas, partidas, salidas = 0) => ({ dia: d, datos: { entradas: { x: { empezadas } }, juegos: { g: { partidas, salidas } } } })
  it('solo cuenta desde el día siguiente al cambio', () => {
    expect(desdeElCambio(c, [dia('2026-12-18', 9, 9), dia('2026-12-19', 9, 9), dia('2026-12-20', 5, 2, 1), { dia: '2026-12-21', datos: null }], () => ['g']))
      .toEqual({ empezadas: 5, terminadas: 2, salidas: 1 })
  })
  it('no decide con pocas partidas ni cuenta como mejora el botón nuevo', () => {
    expect(veredicto(c, { empezadas: MINIMO - 1, terminadas: 39, salidas: 0 })).toBe('esperando')
    expect(veredicto(c, { empezadas: 100, terminadas: 60, salidas: 0 })).toBe('funciona')
    expect(veredicto(c, { empezadas: 100, terminadas: 60, salidas: 40 })).toBe('replantear')
    expect(veredicto(c, { empezadas: 100, terminadas: 42, salidas: 0 })).toBe('mejora')
  })
})

describe('las primeras rondas en fácil van graduadas (solo en el juego)', () => {
  it('Disolución: no empieza por un cálculo y el primero trae la fórmula', () => {
    for (let i = 0; i < 100; i++) {
      const rs = D.ENTRADA.map((_, n) => D.genRonda('facil', { n }))
      expect(rs.map(r => r.tipo)).toEqual(['partes', 'comparar', 'partes', 'gL'])
      expect(rs.map(r => r.pista)).toEqual([false, false, false, true])
      for (const l of ['es', 'en', 'ca']) expect(D.textoPista(rs[3], l)).not.toMatch(/undefined|NaN/)
    }
  })
  it('Tabla de verdad: p ∧ q, p ∨ q, y las frases después', () => {
    const f = n => T.genRonda('facil', { n })
    expect(T.texto(f(0).formula)).toBe('p ∧ q')
    expect(T.texto(f(1).formula)).toBe('p ∨ q')
    expect(f(2).tipo).toBe('tabla')
    expect(f(3).tipo).toBe('formaliza')
    expect(T.leyendaSimbolos(f(0).formula, 'es')).toEqual(['∧ = y'])
    expect(T.leyendaSimbolos(null, 'ca')).toHaveLength(5)
  })
  it('Europa: primero los conocidos, luego los medianos, luego todos', () => {
    const salen = aciertos => new Set(Array.from({ length: 400 }, () => E.genRonda('facil', { aciertos })).filter(r => r.tipo === 'busca').map(r => r.pais))
    expect([...salen(0)].sort()).toEqual([...E.CONOCIDOS].sort())
    expect([...salen(4)].sort()).toEqual([...E.MEDIANOS].sort())
    expect(salen(6).size).toBe(24)
    for (const iso of E.MEDIANOS) { expect(E.SIN_TOCAR).not.toContain(iso); expect(E.pais(iso).entrada).toBeTruthy() }
  })
  it('el examen y los demás niveles sortean como siempre', () => {
    for (let i = 0; i < 50; i++) {
      expect(D.genRound('facil').pista).toBe(false)
      expect(T.genRound('facil').ayuda).toBe(false)
      expect(D.genRonda('medio', { n: 3 }).pista).toBe(false)
    }
  })
})
