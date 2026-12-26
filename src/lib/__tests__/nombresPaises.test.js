// Quien juega en inglés o en catalán escribe «Germany» o «Alemanya»: un país sin
// uno de sus tres nombres no se puede acertar en ese idioma.
import { describe, it, expect } from 'vitest'
import { PAISES } from '../../data/paises'
import { nombrePais, buscaPais, sugierePaises } from '../nombresPaises'

const CAMPOS = { es: 'nombre', en: 'nombreEn', ca: 'nombreCa' }
const sinTildes = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

describe('nombres de los países', () => {
  it.each(Object.entries(CAMPOS))('en %s los tienen todos, sin repetidos', (_, campo) => {
    expect(PAISES.filter(p => !p[campo]?.trim()).map(p => p.iso)).toEqual([])
    expect(new Set(PAISES.map(p => sinTildes(p[campo]))).size).toBe(PAISES.length)
  })

  it('cada uno se encuentra al escribirlo en los tres idiomas, con y sin tildes', () => {
    for (const p of PAISES) for (const campo of Object.values(CAMPOS)) {
      for (const escrito of [p[campo], sinTildes(p[campo]), ` ${p[campo].toUpperCase()} `]) {
        expect(buscaPais(escrito)?.iso, escrito).toBe(p.iso)
      }
    }
    expect(buscaPais('Atlántida')).toBeNull()
    expect(buscaPais('')).toBeNull()
  })

  it('se sugieren en el idioma de la página, aunque se escriban en otro', () => {
    for (const lang of Object.keys(CAMPOS)) for (const p of PAISES) {
      expect(sugierePaises(nombrePais(p, lang), lang), `${lang} ${p.iso}`).toContain(nombrePais(p, lang))
    }
    expect(sugierePaises('Alem', 'en')).toEqual(['Germany'])
    expect(sugierePaises('alemania', 'ca')).toEqual(['Alemanya'])
    expect(sugierePaises('', 'en')).toEqual([])
  })
})
