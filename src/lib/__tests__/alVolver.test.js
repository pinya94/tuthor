import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { alVolver } from '../alVolver'

describe('volver de la ventana de Google', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('window', new EventTarget())
    vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }))
  })
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })
  const vuelve = () => window.dispatchEvent(new Event('focus'))

  it('avisa una vez, al rato de volver', () => {
    const hacer = vi.fn()
    alVolver(hacer, 3000)
    vi.advanceTimersByTime(60000)
    expect(hacer).not.toHaveBeenCalled() // sigue en la ventana de Google
    vuelve(); document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(2999)
    expect(hacer).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(hacer).toHaveBeenCalledTimes(1)
  })

  it('en el móvil, ni al irse ni si entra antes', () => {
    const hacer = vi.fn(), deja = alVolver(hacer, 3000)
    document.visibilityState = 'hidden'
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(60000)
    expect(hacer).not.toHaveBeenCalled()
    document.visibilityState = 'visible'
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(1000)
    deja()
    vuelve()
    vi.advanceTimersByTime(60000)
    expect(hacer).not.toHaveBeenCalled()
  })
})
