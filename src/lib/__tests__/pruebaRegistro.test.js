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

const { varianteDe, ganadora, ganadoraDe, resumenPrueba, apuntarVista, apuntarClic, apuntarGoogle, apuntarAlta, REPARTO_CAJA } = await import('../pruebaRegistro')
const { sumarComoInvitado, sumarAlRanking } = await import('../ranking')

describe('prueba A/B de la invitación a registrarse', () => {
  beforeEach(() => { escrituras.length = 0; usuario = { uid: 'anon1', isAnonymous: true } })

  it('cada persona ve siempre la misma y se reparten como dice REPARTO_CAJA', () => {
    const n = { monedas: 0, ranking: 0, caja: 0 }, total = 12000
    for (let i = 0; i < total; i++) { const v = varianteDe('uid' + i); expect(varianteDe('uid' + i)).toBe(v); n[v]++ }
    expect(Math.abs((n.caja / total) * 100 - REPARTO_CAJA)).toBeLessThan(2)
    expect(Math.abs(n.monedas - n.ranking) / total).toBeLessThan(0.03)
    expect(varianteDe(null)).toBeNull()
  })

  it('quien no entra en la caja sigue viendo la que ya veía', () => {
    const antes = uid => { // el reparto del 14-dic-2026
      let h = 2166136261
      for (const c of `registro:${uid}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
      return ['monedas', 'ranking'][(h >>> 16) & 1]
    }
    for (let i = 0; i < 2000; i++) { const v = varianteDe('p' + i); if (v !== 'caja') expect(v).toBe(antes('p' + i)) }
  })

  it('cuenta cada paso una vez por visita, sin datos personales', async () => {
    apuntarClic('ranking'); apuntarGoogle() // sin haber visto la invitación no cuenta
    apuntarVista('otra') // no existe
    apuntarVista('ranking'); apuntarVista('ranking'); apuntarClic('ranking'); apuntarClic('ranking')
    apuntarVista('tienda') // la tienda se cuenta aparte
    apuntarGoogle(); apuntarAlta(); apuntarAlta()
    await new Promise(r => setTimeout(r, 0))
    const uno = { inc: 1 }
    expect(escrituras.map(e => e.datos.registro)).toEqual([
      { ranking: { vistas: uno } }, { ranking: { clics: uno } }, { tienda: { vistas: uno } },
      { ranking: { google: uno } }, { tienda: { google: uno } }, { ranking: { altas: uno } }, { tienda: { altas: uno } },
    ])
    expect(JSON.stringify(escrituras)).not.toMatch(/anon1/)
  })

  it('no declara ganadora con pocos datos ni con diferencias pequeñas', () => {
    expect(ganadora({ vistas: 20, altas: 10 }, { vistas: 20, altas: 1 })).toBeNull()
    expect(ganadora({ vistas: 300, altas: 12 }, { vistas: 300, altas: 15 })).toBeNull()
    expect(ganadora({ vistas: 300, altas: 8 }, { vistas: 300, altas: 30 })).toBe('b')
    expect(ganadora({ vistas: 300, altas: 30 }, { vistas: 300, altas: 8 })).toBe('a')
  })

  it('entre tres, gana la que supera a las otras dos', () => {
    const v = (vistas, altas) => ({ vistas, altas })
    expect(ganadoraDe({ monedas: v(300, 5), ranking: v(300, 6), caja: v(600, 60) })).toBe('caja')
    expect(ganadoraDe({ monedas: v(300, 5), ranking: v(300, 28), caja: v(600, 60) })).toBeNull() // ranking aguanta
    expect(ganadoraDe({ monedas: v(0, 0), ranking: v(0, 0), caja: v(0, 0) })).toBeNull()
  })

  it('las tres se comparan solo desde que salió la caja', () => {
    const r = resumenPrueba([
      { id: '2026-12-20', registro: { monedas: { vistas: 50, clics: 5 }, ranking: { vistas: 40, altas: 1 } } },
      { id: '2026-12-27', registro: { monedas: { vistas: 7 }, tienda: { vistas: 3 } } },
      { id: '2026-12-26', registro: { monedas: { vistas: 4 }, caja: { vistas: 10, clics: 6, google: 3, altas: 2 } } },
      { id: '2026-12-28' },
    ])
    expect(r.desde).toBe('2026-12-26')
    expect(r.tres.monedas.vistas).toBe(11)
    expect(r.tres.caja).toEqual({ vistas: 10, clics: 6, google: 3, altas: 2 })
    expect(r.antes.monedas).toEqual({ vistas: 50, clics: 5, google: 0, altas: 0 })
    expect(r.tienda.vistas).toBe(3)
    expect(resumenPrueba([]).desde).toBeNull()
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
