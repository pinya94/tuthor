import { describe, it, expect, vi, beforeEach } from 'vitest'

const escrituras = []
let usuario = { uid: 'anon1', isAnonymous: true }
vi.mock('firebase/firestore', () => ({
  doc: (_db, ...ruta) => ({ ruta: ruta.join('/') }),
  setDoc: async (ref, datos) => { escrituras.push({ tipo: 'set', ruta: ref.ruta, datos }) },
  updateDoc: async (ref, datos) => { escrituras.push({ tipo: 'update', ruta: ref.ruta, datos }) },
  deleteField: () => 'fuera', increment: n => ({ inc: n }), serverTimestamp: () => 'ahora',
  getDocs: vi.fn(), getDoc: vi.fn(), collection: vi.fn(), query: vi.fn(), orderBy: vi.fn(), limit: vi.fn(), where: vi.fn(), getCountFromServer: vi.fn(),
}))
vi.mock('firebase/auth', () => ({ signInAnonymously: vi.fn() }))
vi.mock('../firebase', () => ({ db: {}, auth: { get currentUser() { return usuario } } }))

const { varianteDe, ganadora, apuntarVista, apuntarClic, apuntarAlta } = await import('../pruebaRegistro')
const { sumarComoInvitado, sumarAlRanking } = await import('../ranking')

describe('prueba A/B de la invitación a registrarse', () => {
  beforeEach(() => { escrituras.length = 0; usuario = { uid: 'anon1', isAnonymous: true } })

  it('cada persona ve siempre la misma y se reparten a medias', () => {
    const n = { monedas: 0, ranking: 0 }
    for (let i = 0; i < 4000; i++) { const v = varianteDe('uid' + i); expect(varianteDe('uid' + i)).toBe(v); n[v]++ }
    expect(Math.abs(n.monedas - n.ranking)).toBeLessThan(250)
    expect(varianteDe(null)).toBeNull()
  })

  it('cuenta cada paso una vez por visita, sin datos personales', async () => {
    apuntarClic() // sin haber visto la invitación no cuenta
    apuntarVista('ranking'); apuntarVista('ranking'); apuntarClic(); apuntarClic(); apuntarAlta()
    await new Promise(r => setTimeout(r, 0))
    expect(escrituras.map(e => e.datos.registro)).toEqual([
      { ranking: { vistas: { inc: 1 } } }, { ranking: { clics: { inc: 1 } } }, { ranking: { altas: { inc: 1 } } },
    ])
    expect(JSON.stringify(escrituras)).not.toMatch(/anon1/)
  })

  it('no declara ganadora con pocos datos ni con diferencias pequeñas', () => {
    expect(ganadora({ vistas: 20, clics: 10 }, { vistas: 20, clics: 1 })).toBeNull()
    expect(ganadora({ vistas: 300, clics: 12 }, { vistas: 300, clics: 15 })).toBeNull()
    expect(ganadora({ vistas: 300, clics: 8 }, { vistas: 300, clics: 30 })).toBe('b')
    expect(ganadora({ vistas: 300, clics: 30 }, { vistas: 300, clics: 8 })).toBe('a')
  })

  it('al registrarse, la partida ya sumada como invitado no suma dos veces: solo pone el nombre de pila', async () => {
    await sumarComoInvitado(45)
    escrituras.length = 0
    usuario = { uid: 'anon1', isAnonymous: false }
    await sumarAlRanking('anon1', 45, 'Ana Gil')
    expect(escrituras.map(e => e.tipo)).toEqual(['update', 'update'])
    expect(escrituras[0].datos).toEqual({ nombre: 'Ana', updatedAt: 'ahora' })
    escrituras.length = 0
    await sumarAlRanking('anon1', 45, 'Ana Gil') // la siguiente partida sí suma
    expect(escrituras[0].datos.puntos).toEqual({ inc: 45 })
    expect(escrituras[0].datos.nombre).toBe('Ana') // nunca el apellido
    expect(JSON.stringify(escrituras)).not.toMatch(/Gil/)
  })
})
