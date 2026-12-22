// La voz de «Dilo en Inglés»: los casos son los que dieron Chrome y Edge al
// hablarles de verdad (22-dic-2026).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { frasesOidas, escuchaIngles, vozInglesa } from '../vozIngles'
import { corrigeVarias } from '../diloIngles'
import { SITUACIONES } from '../../data/diloIngles'

describe('frasesOidas', () => {
  it('une los trozos de una frase con pausas', () => {
    expect(frasesOidas([['could we have a table'], [' for five by the window']])[0]).toBe('could we have a table for five by the window')
  })
  it('no duplica cuando cada trozo repite lo anterior (Android)', () => {
    expect(frasesOidas([['could'], ['could we'], ['could we have']])[0]).toBe('could we have')
  })
  it('quita las vacías', () => { expect(frasesOidas([['']])).toEqual([]) })
  it('«table 45» también vale como «table for 5»', () => {
    const f = frasesOidas([['could we have a table 45 by the window']])
    expect(corrigeVarias(SITUACIONES[0].turnos[0], f).nivel).toBe('verde')
  })
})

describe('escuchaIngles', () => {
  let rec
  class Rec { constructor() { rec = this } start() {} stop() { this.parado = true } abort() {} }
  const res = (...ts) => ({ results: ts.map(t => [{ transcript: t }]) })
  const nueva = () => { const cb = { onParcial: vi.fn(), onFin: vi.fn(), onError: vi.fn() }; escuchaIngles({ ...cb, Rec, android: false }); return cb }
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('no corta en una pausa corta y para sola al callar', () => {
    const cb = nueva()
    rec.onresult(res('could we')); vi.advanceTimersByTime(1500)
    expect(rec.parado).toBeUndefined()
    rec.onresult(res('could we', 'have a table')); vi.advanceTimersByTime(2300)
    expect(rec.parado).toBe(true)
    rec.onend()
    expect(cb.onParcial).toHaveBeenLastCalledWith('could we have a table')
    expect(cb.onFin).toHaveBeenCalledWith(['could we have a table'])
  })
  it('una frase vacía no es una respuesta, y no deja al jugador esperando', () => {
    const cb = nueva()
    rec.onresult(res('')); vi.advanceTimersByTime(2300)
    expect(rec.parado).toBe(true)
    rec.onend()
    expect(cb.onFin).not.toHaveBeenCalled()
    expect(cb.onError).toHaveBeenCalledWith('vacio')
  })
  it('si el navegador nunca avisa del final, contesta igual y una sola vez', () => {
    const cb = nueva()
    rec.onresult(res('by card please')); vi.advanceTimersByTime(6000); rec.onend()
    expect(cb.onFin).toHaveBeenCalledTimes(1)
  })
  it('pasa el error del navegador', () => {
    const cb = nueva()
    rec.onerror({ error: 'network' }); rec.onend()
    expect(cb.onError).toHaveBeenCalledWith('network')
  })
})

it('vozInglesa: prefiere la británica, entiende en_GB y no coge una española', () => {
  expect(vozInglesa([{ lang: 'en-US' }, { lang: 'en_GB' }]).lang).toBe('en_GB')
  expect(vozInglesa([{ lang: 'es-ES' }])).toBe(null)
})
