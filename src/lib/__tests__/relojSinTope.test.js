// Un juego que suma tiempo por acierto sin tope no se acaba nunca si se te da
// bien (Rayos X, 22-dic-2026). Los juegos van con lib/ritmoPartida (el sistema
// común, o bonusConTope si llevan reloj propio).
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { bonusConTope, RelojPartida, PERFILES } from '../ritmoPartida'

// Suman tiempo pero se acaban por otra cosa: dos vidas, casos o países contados.
const SE_ACABAN_SOLOS = ['EpocasHistoricas', 'GeoRush', 'Reaccion']

const SUMA = /set(?:TimeLeft|Tiempo)\((\w+) => \1 \+|(?:timeRef|relojRef|tiempoRef)\.current \+=/

describe('tiempo extra sin tope', () => {
  const sinTope = fs.readdirSync('src/pages').filter(f => f.endsWith('.jsx'))
    .filter(f => { const t = fs.readFileSync(`src/pages/${f}`, 'utf8'); return SUMA.test(t) && !t.includes('ritmoPartida') })
    .map(f => f.replace('.jsx', '')).sort()
  it('ningún juego nuevo suma tiempo sin tope', () => {
    expect(sinTope.filter(x => !SE_ACABAN_SOLOS.includes(x))).toEqual([])
  })
  it('la lista de excepciones está al día', () => {
    expect(SE_ACABAN_SOLOS.filter(x => !sinTope.includes(x))).toEqual([])
  })
  it('bonusConTope no pasa del máximo', () => {
    let ganado = 0
    for (let i = 0; i < 50; i++) ganado += bonusConTope(7, ganado, 30)
    expect(ganado).toBe(30)
  })
  it('quitar resta segundos pero no acaba la partida', () => {
    const r = new RelojPartida(PERFILES.pasos).empezar(0)
    r.quitar(1000, 2)
    expect(r.restante(1000)).toBe(87)
    r.quitar(1000, 500)
    expect(r.restante(1000)).toBe(1)
    expect(r.estado).toBe('corre')
  })
})
