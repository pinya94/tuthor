import { describe, it, expect, vi, beforeEach } from 'vitest'

// Firebase simulado: se comprueba qué se escribiría, sin tocar la base real.
const escrituras = []
let usuario = null
vi.mock('firebase/firestore', () => ({
  doc: (_db, col, id) => ({ ruta: `${col}/${id}` }),
  setDoc: async (ref, datos, opciones) => { escrituras.push({ ref, datos, opciones }) },
  increment: n => ({ inc: n }),
  serverTimestamp: () => 'ahora',
}))
vi.mock('../firebase', () => ({ db: {}, get auth() { return { currentUser: usuario } } }))
vi.mock('../ranking', () => ({
  fechaEspana: () => '2026-12-01',
  sesionInvitado: async () => { usuario = { uid: 'anon', isAnonymous: true }; return usuario },
}))

const { registrarPartida, registrarEmpezada, registrarCambioNivel } = await import('../estadisticasInternas')
const { anotaNivel, nivelSugerido } = await import('../nivelPartida')

describe('estadísticas internas de qué se juega', () => {
  beforeEach(() => { escrituras.length = 0; usuario = null })

  it('un invitado suma su partida en el día, sin datos personales', async () => {
    await registrarPartida('juego', 'climograma', 'ca')
    expect(escrituras).toHaveLength(1)
    const { ref, datos, opciones } = escrituras[0]
    expect(ref.ruta).toBe('_estadisticas/2026-12-01')
    expect(opciones).toEqual({ merge: true })
    expect(datos.juegos.climograma).toEqual({ partidas: { inc: 1 }, invitado: { inc: 1 }, ca: { inc: 1 } })
    expect(JSON.stringify(datos)).not.toMatch(/anon/)
    expect(Object.keys(datos).sort()).toEqual(['actualizado', 'juegos'])
  })

  it('con cuenta va a «cuenta»; los exámenes, a «examenes»; idioma raro = es', async () => {
    usuario = { uid: 'x', isAnonymous: false }
    await registrarPartida('examen', 'la-fiesta-test', 'fr')
    expect(escrituras[0].datos.examenes['la-fiesta-test']).toEqual({ partidas: { inc: 1 }, cuenta: { inc: 1 }, es: { inc: 1 } })
  })

  it('partidas empezadas: cada una cuenta; la 1.ª de la visita es una persona y la 2.ª, que repite', async () => {
    for (let i = 0; i < 3; i++) await registrarEmpezada('el-tiempo', 'es')
    const e = escrituras.map(w => w.datos.entradas['el-tiempo'])
    expect(e.map(x => x.empezadas)).toEqual([{ inc: 1 }, { inc: 1 }, { inc: 1 }])
    expect(e.map(x => !!x.personas)).toEqual([true, false, false])
    expect(e.map(x => !!x.repiten)).toEqual([false, true, false])
    expect(Object.keys(escrituras[0].datos).sort()).toEqual(['actualizado', 'entradas'])
  })

  it('una partida cortada con «Terminar» suma también en «salidas»', async () => {
    await registrarPartida('juego', 'orbita', 'es', { salida: true })
    expect(escrituras[0].datos.juegos.orbita).toEqual({ partidas: { inc: 1 }, invitado: { inc: 1 }, es: { inc: 1 }, salidas: { inc: 1 } })
  })

  it('el nivel se apunta al empezar, al terminar y al cambiar; en los exámenes, no', async () => {
    vi.stubGlobal('window', { location: { pathname: '/ca/juegos/orbita' } })
    anotaNivel('medio')
    await registrarEmpezada('orbita', 'ca')
    await registrarPartida('juego', 'orbita', 'ca')
    await registrarPartida('examen', 'orbita-test', 'ca')
    await registrarCambioNivel('dificil')
    expect(escrituras[0].datos.entradas.orbita.niveles).toEqual({ medio: { inc: 1 } })
    expect(escrituras[1].datos.juegos.orbita.niveles).toEqual({ medio: { inc: 1 } })
    expect(escrituras[2].datos.examenes['orbita-test'].niveles).toBeUndefined()
    expect(escrituras[3].datos.entradas).toEqual({ orbita: { cambios: { dificil: { inc: 1 } } } })
    // En otro juego sin niveles no se arrastra el del anterior
    vi.stubGlobal('window', { location: { pathname: '/juegos/geomapa' } })
    await registrarPartida('juego', 'geomapa', 'es')
    expect(escrituras[4].datos.juegos.geomapa.niveles).toBeUndefined()
    vi.unstubAllGlobals()
  })

  it('el nivel siguiente se ofrece con cuatro aciertos seguidos, y nunca en el último', () => {
    const ids = ['facil', 'medio', 'dificil']
    expect(nivelSugerido(ids, 'facil', 3)).toBe(null)
    expect(nivelSugerido(ids, 'facil', 4)).toBe('medio')
    expect(nivelSugerido(ids, 'medio', 9)).toBe('dificil')
    expect(nivelSugerido(ids, 'dificil', 9)).toBe(null)
  })

  it('sin id no escribe nada', async () => {
    await registrarPartida('juego', '', 'es')
    expect(escrituras).toHaveLength(0)
  })
})
