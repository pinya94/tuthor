// Los nombres de los países y de sus capitales en los tres idiomas: es lo que se
// escribe en los exámenes de pistas y de mapas, en GeoRush, en GeoMapa y en el reto diario.
import { describe, it, expect } from 'vitest'
import { PAISES } from '../../data/paises'
import { llano } from '../llano'
import { nombrePais, capitalPais, buscarPaises, PAISES_GLOBO } from '../globo'

const nombresDe = p => [p.nombre, p.nombreEn, p.nombreCa].filter(Boolean)

describe('países', () => {
  it('un nombre es de un solo país, en cualquiera de los tres idiomas', () => {
    for (const p of PAISES) for (const n of nombresDe(p)) {
      expect(PAISES.filter(q => nombresDe(q).some(m => llano(m) === llano(n))).map(q => q.nombre), n).toEqual([p.nombre])
    }
  })

  // Los nombres van los tres siempre (nombresPaises.test.js); las capitales, solo si cambian
  it('la capital, en inglés y en catalán solo donde cambia, y sin huecos', () => {
    for (const p of PAISES) for (const l of ['En', 'Ca']) {
      const v = p['capital' + l]
      if (v !== undefined) expect(v.trim(), p.nombre).toBe(v)
      if (v !== undefined) expect(v, p.nombre).not.toBe('')
      expect(v, `${p.nombre}: sobra capital${l}`).not.toBe(p.capital)
    }
  })

  it('se entiende lo escrito con el teclado: sin tildes, sin mayúsculas y con apóstrofo recto', () => {
    const de = iso => PAISES.find(p => p.iso === iso)
    expect(llano("costa d'ivori")).toBe(llano(de('CIV').nombreCa))
    expect(llano('Alemanya')).toBe(llano(de('DEU').nombreCa))
    expect(llano('japo')).toBe(llano(de('JPN').nombreCa))
  })

  it('el globo los dice en el idioma de la página y los busca en los tres', () => {
    const alemania = PAISES_GLOBO.find(g => g.pais?.iso === 'DEU')
    expect(['es', 'en', 'ca'].map(l => nombrePais(alemania, l))).toEqual(['Alemania', 'Germany', 'Alemanya'])
    const suecia = PAISES_GLOBO.find(g => g.pais?.iso === 'SWE')
    expect(['es', 'en', 'ca'].map(l => capitalPais(suecia, l))).toEqual(['Estocolmo', 'Stockholm', 'Estocolm'])
    for (const texto of ['Germany', 'alemanya', 'Alemania']) expect(buscarPaises(texto)[0]).toBe(alemania)
  })
})
