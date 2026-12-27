// Quien juega en inglés o en catalán escribe «Germany» o «Alemanya»: un país sin
// uno de sus tres nombres no se puede acertar en ese idioma.
import { describe, it, expect } from 'vitest'
import { PAISES } from '../../data/paises'
import { nombrePais, nombresPais, capitalDe, buscaPais, sugierePaises } from '../nombresPaises'
import { llano } from '../llano'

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

  it('primero lo que empieza así', () => {
    expect(sugierePaises('in', 'es')[0]).toBe('India')
    expect(sugierePaises('guinea', 'es')).toEqual(['Papúa Nueva Guinea'])
    expect(sugierePaises('ma', 'ca', 3).every(n => n.startsWith('Ma'))).toBe(true)
  })

  it('valen también los nombres antiguos, las siglas y sin puntos ni apóstrofos', () => {
    const vale = { NLD: 'Holanda', CZE: 'Chequia', MMR: 'Birmania', USA: 'EE. UU.', GBR: 'U.K.', CIV: "Cote d'Ivoire", TTO: 'Trinidad i Tobago', ZAF: 'sudafrica', KOR: 'corea', ARE: 'emiratos arabes' }
    for (const [iso, escrito] of Object.entries(vale)) expect(buscaPais(escrito)?.iso, escrito).toBe(iso)
    expect(sugierePaises('holanda', 'es')).toEqual(['Países Bajos'])
  })

  it('ninguna forma de un país es también de otro', () => {
    const de = new Map()
    for (const p of PAISES) for (const n of nombresPais(p).map(llano)) {
      expect([undefined, p.iso], `${n}: ${de.get(n)} y ${p.iso}`).toContain(de.get(n))
      de.set(n, p.iso)
    }
  })

  it('la capital, en el idioma de la página', () => {
    const de = iso => PAISES.find(p => p.iso === iso)
    expect([capitalDe(de('ITA'), 'en'), capitalDe(de('ITA'), 'ca'), capitalDe(de('CHN'), 'ca')]).toEqual(['Rome', 'Roma', 'Pequín'])
    for (const p of PAISES) for (const c of ['capitalEn', 'capitalCa']) if (c in p) expect(p[c], `${p.iso} ${c}: sobra, es igual`).not.toBe(p.capital)
  })
})
