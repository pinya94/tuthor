import { describe, it, expect } from 'vitest'
import { ordenMasJugados, diasHasta } from '../masJugados'
import { juegosDelCatalogo } from '../../components/CatalogoJuegos'

describe('«Los más jugados» con datos reales', () => {
  it('suma los días y ordena de más a menos (lo mayor entre terminadas y empezadas)', () => {
    const docs = [
      { juegos: { 'fuerza-neta': { partidas: 5 }, 'clave-dicotomica': { partidas: 2 } }, entradas: { 'clave-dicotomica': { empezadas: 9 } } },
      { juegos: { 'fuerza-neta': { partidas: 3 }, 'no-existe': { partidas: 50 } }, entradas: { 'codice-robado': { empezadas: 1 } } },
    ]
    expect(ordenMasJugados(docs)).toEqual([
      { slug: 'clave-dicotomica', n: 9 },
      { slug: 'fuerza-neta', n: 8 },
      { slug: 'codice-robado', n: 1 },
    ])
  })

  it('los días cuentan hacia atrás, cruzando meses', () => {
    expect(diasHasta('2026-12-02', 4)).toEqual(['2026-12-02', '2026-12-01', '2026-11-30', '2026-11-29'])
  })

  it('el catálogo sigue el orden de los datos y deja el resto detrás', () => {
    const lista = juegosDelCatalogo('es', ['clave-dicotomica', 'fuerza-neta']).map(g => g.slug)
    expect(lista.slice(0, 2)).toEqual(['clave-dicotomica', 'fuerza-neta'])
    // Sin datos, un escape room ya no va delante por ser escape room
    expect(juegosDelCatalogo('es')[0].escape).toBeFalsy()
  })
})
