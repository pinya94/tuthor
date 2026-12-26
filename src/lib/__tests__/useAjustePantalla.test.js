// El gancho entero en un navegador de mentira (no hay jsdom). Lo llevan todos
// los juegos: un fallo dentro del efecto los deja a todos en blanco, y ni
// ESLint ni la compilación lo ven (pasó el 25-dic con una variable repetida).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const r = vi.hoisted(() => ({ celdas: [], i: 0, efectos: [] }))
vi.mock('react', () => ({
  useRef: v => (r.celdas[r.i++] ??= { current: v }),
  useState: v => { const c = (r.celdas[r.i++] ??= { v }); return [c.v, n => { c.v = n }] },
  useLayoutEffect: (f, deps) => r.efectos.push({ f, siempre: !deps }),
}))
const { useAjustePantalla } = await import('../useAjustePantalla')

const estilo = () => {
  const s = {}
  const clave = k => (k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()))
  return Object.assign(s, { setProperty: (k, v) => { s[clave(k)] = v }, removeProperty: k => { delete s[clave(k)] }, getPropertyValue: k => s[clave(k)] ?? '' })
}
let oyentes, clases, caja, limpiar

function ventana(ancho, alto) {
  Object.assign(globalThis.window, { innerWidth: ancho, innerHeight: alto })
  document.documentElement.clientWidth = ancho
}
beforeEach(() => {
  oyentes = {}; clases = new Set(); limpiar = []
  Object.assign(r, { celdas: [], i: 0, efectos: [] })
  vi.stubGlobal('window', { scrollY: 0, scrollTo() {}, location: { pathname: '/juegos/x' + Math.random() }, addEventListener: (n, f) => { oyentes[n] = f }, removeEventListener: n => { delete oyentes[n] } })
  vi.stubGlobal('document', {
    documentElement: { classList: { toggle: (c, si) => (si ? clases.add(c) : clases.delete(c)) } },
    body: { scrollTop: 0, style: estilo(), appendChild() {} }, activeElement: null, addEventListener() {}, removeEventListener() {},
    createElement: () => ({ style: {}, appendChild() {}, remove() {}, getBoundingClientRect: () => ({ width: 20 }) }),
  })
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  vi.stubGlobal('getComputedStyle', () => ({ marginBottom: '0px' }))
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  vi.stubGlobal('requestAnimationFrame', f => f())
  vi.stubGlobal('cancelAnimationFrame', () => {})
  const style = estilo()
  caja = { alto: 500, arriba: 64, style, children: [{ offsetWidth: 480 }], clientWidth: 1200, get offsetHeight() { return this.alto }, getBoundingClientRect() { return { top: this.arriba } } }
})
afterEach(() => vi.unstubAllGlobals())

// Un pintado: el primero lanza todos los efectos; los demás, solo los de siempre
function Pinta(opciones = {}, en = caja) {
  const primero = !r.efectos.length
  r.i = 0; r.efectos = []
  const { ref } = useAjustePantalla({ propia: true, reserva: 0, ...opciones })
  ref.current = en
  for (const e of r.efectos) if (primero || e.siempre) { const fin = e.f(); if (fin) limpiar.push(fin) }
}
const zoom = () => Number(caja.style.zoom)
const cabe = () => zoom() * caja.alto + caja.arriba <= window.innerHeight + 1

describe('useAjustePantalla', () => {
  it('llena el proyector y al terminar lo deja todo como estaba', () => {
    ventana(1920, 970); Pinta()
    expect(zoom()).toBeGreaterThan(1.5)
    expect(cabe()).toBe(true)
    expect(clases.has('jugando')).toBe(true)
    limpiar.forEach(f => f())
    expect(clases.has('jugando')).toBe(false)
    for (const p of ['zoom', 'minHeight', 'marginBottom', '--zoom', '--hueco', '--juego']) expect(caja.style[p], p).toBeUndefined()
    expect(oyentes.resize).toBeUndefined()
  })
  it('en el portátil encoge lo que no cabe', () => {
    caja.alto = 640; ventana(1366, 650); Pinta()
    expect(zoom()).toBeLessThan(1)
    expect(cabe()).toBe(true)
  })
  it('si la corrección no cabe se encoge, y la ronda siguiente recupera su tamaño', () => {
    ventana(1366, 650); Pinta()
    const antes = zoom()
    caja.alto = 680; Pinta({ corrigiendo: true })
    expect(zoom()).toBeLessThan(antes)
    expect(cabe()).toBe(true)
    caja.alto = 500; Pinta()
    expect(zoom()).toBe(antes)
  })
  it('con el marcador al lado se guarda sitio para la corrección: el que diga cada examen', () => {
    const marcador = { offsetHeight: 60, offsetTop: 0, parentElement: caja }
    const tamano = reservaLado => {
      Object.assign(r, { celdas: [], i: 0, efectos: [] })
      window.location.pathname = '/examen/x' + Math.random()
      Pinta({ propia: false, puedeLado: true, reservaLado }, marcador)
      return zoom()
    }
    ventana(1366, 650)
    expect(tamano(0)).toBeGreaterThan(tamano(200))
  })
  it('se vuelve a medir si cambia la ventana o si sale un aviso encima', () => {
    ventana(1366, 650); Pinta()
    ventana(1920, 970); oyentes.resize()
    expect(zoom()).toBeGreaterThan(1.5)
    const antes = zoom()
    caja.arriba = 120; Pinta()
    expect(zoom()).toBeLessThan(antes)
    expect(cabe()).toBe(true)
  })
  it('el teclado del móvil no encoge el juego', () => {
    ventana(375, 667); Pinta()
    document.activeElement = { tagName: 'INPUT' }
    ventana(375, 330); oyentes.resize()
    expect(zoom()).toBe(1)
  })
})
