// Cómo acaba una partida: por el reloj o porque el jugador pulsa «Terminar
// partida». Lo dice <GameEndScreen>, que lo sabe; si lo escribe cada juego, acaba
// diciendo «¡Tiempo agotado!» a quien la ha cortado con tiempo de sobra.
import { describe, it, expect, vi, afterEach } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { marcarSalida, terminadaAMano } from '../analytics'

const PAGES = new URL('../../pages/', import.meta.url)
// Estos sí lo saben por su cuenta: lo dicen solo cuando acaba el reloj
const LO_SABEN = ['Acercate.jsx', 'ElIntruso.jsx']

describe('final de la partida', () => {
  afterEach(() => vi.useRealTimers())

  it('ningún juego dice a mano que se ha acabado el tiempo', () => {
    const mal = []
    for (const f of readdirSync(PAGES).filter(f => f.endsWith('.jsx') && !LO_SABEN.includes(f))) {
      const s = readFileSync(new URL(f, PAGES), 'utf8')
      for (const trozo of s.split('<GameEndScreen').slice(1)) {
        const titulo = trozo.slice(0, 900).match(/\btitle=\{[^\n]*/)?.[0] ?? ''
        if (/tiempoAgotado|Tiempo agotado|Se acabó el tiempo|es: 'Tiempo'|Time(’|\\?'|")s up|Time is up|Temps esgotat/i.test(titulo)) mal.push(`${f}: ${titulo.slice(0, 90)}`)
      }
    }
    expect(mal).toEqual([])
  })

  it('«Terminar partida» deja una marca que caduca sola', () => {
    vi.useFakeTimers()
    expect(terminadaAMano()).toBe(false)
    marcarSalida()
    expect(terminadaAMano()).toBe(true)
    vi.advanceTimersByTime(6000)
    expect(terminadaAMano()).toBe(false)
  })
})
