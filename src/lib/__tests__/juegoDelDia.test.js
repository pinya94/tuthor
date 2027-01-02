// El juego del día: sale del catálogo entero, respeta el idioma y recorre
// todos los juegos antes de repetir ninguno.
import { describe, it, expect } from 'vitest'
import { juegoDelDia, juegosDelDiaPosibles, pasoPara, numeroDeDia } from '../juegoDelDia.js'
import { GAMES as CATALOGO } from '../../data/constants.js'
import { disponibleEn } from '../games.js'
import { fueraDeTemporada, porTemporada } from '../fechasClase.js'
import { LANDING_PROFE } from '../../data/landingsProfe.js'

const diaN = n => new Date(2026, 0, 1 + n) // días locales consecutivos

describe('el juego del día', () => {
  it('puede salir cualquier juego publicado del catálogo, no una lista aparte', () => {
    const publicados = CATALOGO.filter(g => g.ready && g.path?.startsWith('/juegos/'))
    expect(juegosDelDiaPosibles('es')).toHaveLength(publicados.length)
  })

  for (const lang of ['es', 'en', 'ca']) {
    it(`en ${lang}: N días seguidos = los N juegos, sin repetir (el de Navidad, solo en sus fechas)`, () => {
      const posibles = juegosDelDiaPosibles(lang), vistos = new Set()
      for (let d = 0; d < posibles.length; d++) vistos.add(juegoDelDia(lang, diaN(d)).slug)
      for (const g of posibles) if (!g.temporada) expect(vistos, g.path).toContain(g.path.split('/')[2])
    })

    it(`en ${lang}: nunca propone un juego que no existe en ese idioma`, () => {
      for (let d = 0; d < 400; d++) {
        expect(disponibleEn(juegoDelDia(lang, diaN(d)).slug, lang)).toBe(true)
      }
    })
  }

  it('dos días seguidos no dan el mismo juego', () => {
    for (let d = 0; d < 200; d++) {
      expect(juegoDelDia('es', diaN(d)).slug).not.toBe(juegoDelDia('es', diaN(d + 1)).slug)
    }
  })

  it('el escape room de Navidad solo toca de diciembre a Reyes', () => {
    const dias = Array.from({ length: 1500 }, (_, d) => diaN(d)).filter(d => juegoDelDia('ca', d).slug === 'taller-congelado')
    expect(dias.length).toBeGreaterThan(0)
    for (const d of dias) expect([`${d.getMonth()}`, d.getMonth() === 11 || d.getDate() <= 6]).toEqual([expect.stringMatching(/^(11|0)$/), true])
  })

  it('un juego de temporada lo es solo en sus fechas', () => {
    const fuera = (...f) => fueraDeTemporada({ temporada: 'navidad' }, new Date(...f))
    expect([fuera(2026, 10, 30), fuera(2026, 11, 1), fuera(2027, 0, 6), fuera(2027, 0, 7)]).toEqual([true, false, false, true])
    expect(fueraDeTemporada({}, new Date(2027, 5, 1))).toBe(false)
    for (const g of CATALOGO) expect(() => fueraDeTemporada(g), g.title).not.toThrow() // ninguna temporada sin fechas
  })

  it('en las páginas para profes, el escape room de Navidad va primero solo en sus fechas', () => {
    const l = LANDING_PROFE['escape-room-educativo'], primero = (xs, ...f) => porTemporada(xs, new Date(...f))[0]
    for (const xs of [[l.cta, l.cta2], l.puntos.slice(0, 2)]) {
      expect(primero(xs, 2026, 11, 20)).toBe(xs[0])
      expect(primero(xs, 2027, 0, 7)).toBe(xs[1])
    }
  })

  it('cambia a medianoche local, no a la UTC', () => {
    expect(numeroDeDia(new Date(2026, 5, 10, 0, 30))).toBe(numeroDeDia(new Date(2026, 5, 10, 23, 30)))
    expect(numeroDeDia(new Date(2026, 5, 11, 0, 30))).toBe(numeroDeDia(new Date(2026, 5, 10, 12)) + 1)
  })

  it('el paso es coprimo con el número de juegos', () => {
    const mcd = (a, b) => (b ? mcd(b, a % b) : a)
    for (let n = 1; n < 300; n++) expect(mcd(pasoPara(n), n)).toBe(1)
  })
})

describe('juegos descubiertos y último juego', () => {
  it('cuenta juegos distintos por ruta, no ids de stats', async () => {
    const { juegosDescubiertos } = await import('../juegoDelDia.js')
    const stats = { statsByGame: { 'acercate-clasico': { plays: 3 }, 'acercate-roguelike': { plays: 1 }, georush: { plays: 2 }, 'no-existe': { plays: 9 }, geomapa: { plays: 0 } } }
    const r = juegosDescubiertos(stats, 'es')
    expect(r.jugados).toBe(2)
    expect(r.total).toBe(juegosDelDiaPosibles('es').length)
  })

  it('el último juego es la entrada más reciente que es un juego del catálogo', async () => {
    const { ultimoJuego } = await import('../juegoDelDia.js')
    expect(ultimoJuego([{ game: 'pregunta-diaria' }, { game: 'georush' }, { game: 'geomapa' }], 'es').slug).toBe('georush')
    expect(ultimoJuego([], 'es')).toBe(null)
  })
})
