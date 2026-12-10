import { describe, it, expect, vi, beforeEach } from 'vitest'

// trackFin manda el motivo a GA4: «salida» solo si justo antes se pulsó
// «Terminar» (marcarSalida), y la marca no se arrastra a la partida siguiente.
vi.mock('../estadisticasInternas', () => ({ registrarPartida: vi.fn(), registrarEmpezada: vi.fn() }))
const { trackFin, marcarSalida } = await import('../analytics')

describe('motivo del fin de partida', () => {
  const eventos = []
  beforeEach(() => { eventos.length = 0; globalThis.window = { gtag: (_t, n, p) => eventos.push({ n, p }), location: { pathname: '/juegos/orbita' } } })

  it('sin marcar: lo acabó el juego', () => {
    trackFin('juego', 'orbita')
    expect(eventos[0].p.motivo).toBe('fin')
  })
  it('tras «Terminar»: salida, y solo una vez', () => {
    marcarSalida()
    trackFin('juego', 'orbita')
    trackFin('juego', 'orbita')
    expect(eventos.map(e => e.p.motivo)).toEqual(['salida', 'fin'])
  })
  it('la marca caduca', () => {
    vi.useFakeTimers()
    marcarSalida()
    vi.advanceTimersByTime(6000)
    trackFin('juego', 'orbita')
    expect(eventos[0].p.motivo).toBe('fin')
    vi.useRealTimers()
  })
})
