// El estado de los exámenes con pantalla propia, en un React de mentira (no hay
// jsdom): se guarda y se cuenta una sola vez, también si la cuenta llega después.
import { describe, it, expect, vi, beforeEach } from 'vitest'

const r = vi.hoisted(() => ({ celdas: [], i: 0, efectos: [], user: null, guardados: [], contados: [] }))
vi.mock('react', () => ({
  useRef: v => (r.celdas[r.i++] ??= { current: v }),
  useState: v => { const c = (r.celdas[r.i++] ??= { v }); return [c.v, n => { c.v = typeof n === 'function' ? n(c.v) : n }] },
  useEffect: (f, deps) => { const c = (r.celdas[r.i++] ??= {}); if (!c.deps || deps.some((d, k) => d !== c.deps[k])) r.efectos.push(f); c.deps = deps },
}))
vi.mock('../../context/AuthContext', () => ({ useAuth: () => ({ user: r.user }) }))
vi.mock('../activity', () => ({ saveActivity: async (uid, a) => { r.guardados.push({ uid, ...a }) } }))
vi.mock('../analytics', () => ({ trackFin: (tipo, id, extra) => r.contados.push({ tipo, id, ...extra }) }))
const { useExamen } = await import('../useExamen')

const Examen = () => useExamen({ id: 'geomapa-test', total: 2 })
const pinta = () => {
  let ex
  do { r.i = 0; r.efectos = []; ex = Examen(); r.efectos.forEach(f => f()) } while (r.efectos.length)
  return ex
}
const hazlo = (...bien) => bien.forEach(b => { pinta().contesta(b); pinta().sigue() })
beforeEach(() => Object.assign(r, { celdas: [], i: 0, efectos: [], user: { uid: 'a1' }, guardados: [], contados: [] }))

describe('useExamen', () => {
  it('lleva la cuenta y al acabar guarda la nota una sola vez', () => {
    pinta().fallo()
    expect(pinta().errores).toBe(1)
    pinta().contesta(true)
    expect(pinta()).toMatchObject({ i: 0, resuelta: true, ultima: false, resultados: [true] })
    pinta().sigue()
    expect(pinta()).toMatchObject({ i: 1, resuelta: false, ultima: true, errores: 0 })
    hazlo(false)
    pinta(); pinta()
    expect(r.guardados).toHaveLength(1)
    expect(r.guardados[0]).toMatchObject({ uid: 'a1', type: 'examen', game: 'geomapa-test', aciertos: 1, total: 2, passed: true, score: 100, coinsEarned: 20 })
    expect(r.contados).toEqual([{ tipo: 'examen', id: 'geomapa-test', score: 50 }])
  })
  it('sin cuenta se cuenta pero no se guarda; quien se registra ahí mismo se lo lleva, y no se cuenta dos veces', () => {
    r.user = null
    hazlo(true, true); pinta()
    expect([r.guardados.length, r.contados.length]).toEqual([0, 1])
    r.user = { uid: 'nuevo' }
    pinta(); pinta()
    expect(r.guardados).toMatchObject([{ uid: 'nuevo', aciertos: 2 }])
    expect(r.contados).toHaveLength(1)
  })
  it('repetirlo es otro examen, con su propio guardado', () => {
    hazlo(true, true); pinta().reinicia()
    expect(pinta()).toMatchObject({ i: 0, resultados: [], acabado: null })
    hazlo(false, false); pinta()
    expect(r.guardados.map(g => g.aciertos)).toEqual([2, 0])
    expect(r.contados.map(c => c.score)).toEqual([100, 0])
  })
})
