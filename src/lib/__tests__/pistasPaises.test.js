// Las pistas de los países salen en tres idiomas y se corrigen solas: una mal
// traducida o que el propio país no cumple no se ve hasta que alguien juega.
import { describe, it, expect } from 'vitest'
import { PAISES } from '../../data/paises'
import { nombrePais } from '../nombresPaises'
import { llano } from '../llano'
import { IDIOMAS, CONTINENTES, idiomasDe, montanaDe, pistasDePensar, pistasDeRegalo, pistasDePartida, pistasDelDia } from '../pistasPaises'

const LANGS = ['es', 'en', 'ca']
const de = iso => PAISES.find(p => p.iso === iso)
const pista = (iso, id, lang) => [...pistasDePensar(de(iso), lang), ...pistasDeRegalo(de(iso), lang)].find(p => p.id === id)
const todas = lang => PAISES.flatMap(p => [...pistasDePensar(p, lang), ...pistasDeRegalo(p, lang)].map(x => ({ ...x, pais: p })))

describe('fichas de los países', () => {
  it('cada dato es de los que se saben contar', () => {
    for (const p of PAISES) {
      expect(Object.keys(CONTINENTES), p.iso).toContain(p.continente)
      expect(['norte', 'sur', 'ambos'], p.iso).toContain(p.hemisferio)
      expect([undefined, 'ambas', 'I', 'II', 'ninguna'], p.iso).toContain(p.guerras)
      expect(p.idiomas.length, p.iso).toBeGreaterThan(0)
      for (const id of p.idiomas) expect(IDIOMAS, `${p.iso}: ${id}`).toHaveProperty(id)
      expect(p.famoso, p.iso).toBeTruthy()
      expect(p.rio, `${p.iso}: sin ríos se escribe null`).not.toBeUndefined()
      if (p.montana) expect(p.montana[1] ?? 1, p.iso).toBeLessThan(8850)
    }
  })

  it('los datos y los idiomas están en los tres idiomas o van sueltos', () => {
    const datos = [...Object.values(IDIOMAS), ...PAISES.flatMap(p => [p.montana?.[0], p.rio, p.famoso])].filter(d => d && typeof d === 'object')
    for (const d of datos) expect(LANGS.map(l => typeof d[l] === 'string' && d[l].trim() !== ''), JSON.stringify(d)).toEqual([true, true, true])
  })
})

describe('pistas', () => {
  it('cada país cumple las suyas', () => {
    for (const p of PAISES) for (const x of pistasDePensar(p)) expect(x.vale(p), `${p.nombre}: ${x.texto}`).toBe(true)
  })

  it('en inglés y en catalán no queda castellano', () => {
    const castellano = /\b(Está|Tiene|más|menos|hemisferio|millones|habitantes|Participó|guerras|Su|Un río|ríos|Allí|Alguien|Monte|colina|rey|príncipe)(?![\p{L}])/u
    for (const lang of ['en', 'ca']) for (const x of todas(lang)) {
      expect(x.texto, x.pais.iso).not.toMatch(/undefined|null|\[object/)
      expect(x.texto.match(castellano)?.[0], x.texto).toBeUndefined()
    }
  })

  it('los números llevan el separador de su idioma', () => {
    const sinDuro = xs => xs.map(x => x.replace(/\u00a0/g, ' '))
    expect(sinDuro(LANGS.map(l => pista('FRA', 'superficie', l).texto))).toEqual(['Tiene más de 500.000 km²', 'It covers more than 500,000 km²', 'Té més de 500.000 km²'])
    expect(sinDuro(LANGS.map(l => montanaDe(de('ESP'), l)))).toEqual(['Teide (3.715 m)', 'Teide (3,715 m)', 'Teide (3.715 m)'])
  })

  it('los idiomas se enumeran como se escribe', () => {
    expect(LANGS.map(l => idiomasDe(de('IRL'), l))).toEqual(['inglés e irlandés', 'English and Irish', 'anglès i irlandès'])
    expect(LANGS.map(l => idiomasDe(de('ESP'), l))).toEqual(['español, catalán, gallego y euskera', 'Spanish, Catalan, Galician and Basque', 'espanyol, català, gallec i basc'])
    expect(idiomasDe(de('FRA'), 'es')).toBe('francés')
  })

  it('ninguna dice el nombre del país, y quedan al menos tres de regalo', () => {
    for (const lang of LANGS) for (const p of PAISES) {
      const regalos = pistasDeRegalo(p, lang)
      expect(regalos.length, p.iso).toBeGreaterThanOrEqual(3)
      for (const x of regalos.filter(x => x.id !== 'idiomas')) expect(llano(x.texto), p.iso).not.toMatch(new RegExp(`(^|[^a-z])${llano(nombrePais(p, lang))}($|[^a-z])`))
    }
    expect(pista('KEN', 'montana', 'es')).toBeUndefined() // Monte Kenia
  })

  // Salgan las que salgan, tres de pensar y dos de regalo no dejan dos respuestas
  it('con las cinco solo queda un país', () => {
    for (const lang of LANGS) {
      const textos = new Map(PAISES.map(p => [p, pistasDeRegalo(p, lang).map(x => x.texto)]))
      for (const [a, suyas] of textos) for (const [b, otras] of textos) {
        if (a === b || suyas.filter(t => otras.includes(t)).length < 2) continue
        expect(pistasDePensar(a, lang).filter(x => x.vale(b)).length, `${a.nombre} y ${b.nombre}`).toBeLessThan(3)
      }
    }
  })
})

describe('lo que se da por bueno', () => {
  const vale = (iso, id, otro) => pista(iso, id, 'es').vale(de(otro))

  it('los países con tierra en dos continentes valen en los dos', () => {
    expect([vale('FRA', 'continente', 'TUR'), vale('JPN', 'continente', 'TUR'), vale('NGA', 'continente', 'EGY'), vale('JPN', 'continente', 'EGY')]).toEqual([true, true, true, true])
    expect([vale('RUS', 'continente', 'TUR'), vale('RUS', 'continente', 'FRA'), vale('FRA', 'continente', 'JPN')]).toEqual([true, false, false])
  })

  it('un país que cruza el ecuador está en los dos hemisferios, y solo él cumple esa pista', () => {
    expect([vale('ESP', 'hemisferio', 'BRA'), vale('ARG', 'hemisferio', 'BRA'), vale('ESP', 'hemisferio', 'ARG')]).toEqual([true, true, false])
    expect(PAISES.filter(p => vale('BRA', 'hemisferio', p.iso)).map(p => p.iso).sort()).toEqual(['BRA', 'COD', 'COL', 'ECU', 'IDN', 'KEN', 'UGA'])
  })

  it('las guerras de quien era colonia ni se preguntan ni restan', () => {
    expect(pista('IND', 'guerras', 'es')).toBeUndefined()
    expect([vale('FRA', 'guerras', 'IND'), vale('FRA', 'guerras', 'GBR'), vale('FRA', 'guerras', 'ESP')]).toEqual(['dudoso', true, false])
  })
})

describe('una partida', () => {
  it('empieza pensando y lleva las pistas que se prometen', () => {
    for (const p of PAISES) {
      const cinco = pistasDePartida(p, 'es'), seis = pistasDePartida(p, 'es', { regalos: 3 }), examen = pistasDePartida(p, 'es', { sin: 'continente' })
      expect([cinco.length, seis.length, examen.length], p.iso).toEqual([5, 6, 5])
      expect([cinco, seis, examen].map(xs => [xs[0].regalo, xs.filter(x => x.regalo).length]), p.iso).toEqual([[undefined, 2], [undefined, 3], [undefined, 2]])
      expect(examen.some(x => x.id === 'continente')).toBe(false)
      expect(new Set(seis.map(x => x.id)).size).toBe(6)
    }
  })

  it('en la pregunta diaria, las mismas cinco para todos', () => {
    for (const p of PAISES) for (const lang of LANGS) {
      const xs = pistasDelDia(p, lang)
      expect(xs.map(x => x.id), p.iso).toEqual(['hemisferio', expect.stringMatching(/montana|rio/), 'continente', 'idiomas', 'famoso'])
      expect(pistasDelDia(p, lang)).toEqual(xs.map(x => ({ ...x, ...(x.vale && { vale: expect.any(Function) }) })))
    }
  })
})
