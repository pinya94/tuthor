import { describe, it, expect } from 'vitest'
import { enlazaEnSuIdioma } from '../compartir'

const en = lang => ruta => (lang === 'es' ? ruta : `/${lang}${ruta === '/' ? '' : ruta}`)

describe('compartir el resultado', () => {
  it('enlaza la página en el idioma en el que se ha jugado', () => {
    const quiere = { es: '/juegos/balanza', en: '/en/juegos/balanza', ca: '/ca/juegos/balanza' }
    for (const [lang, ruta] of Object.entries(quiere)) {
      for (const escrita of ['https://tuthor.es/juegos/balanza', 'https://www.tuthor.es/juegos/balanza', 'https://tuthor.es/ca/juegos/balanza']) {
        expect(enlazaEnSuIdioma(`120 pts ⚖️ — ¿puedes? ${escrita}`, en(lang))).toBe(`120 pts ⚖️ — ¿puedes? https://www.tuthor.es${ruta}`)
      }
    }
  })
  it('no confunde un idioma con el principio de otra palabra', () => {
    expect(enlazaEnSuIdioma('https://tuthor.es/examen/musica', en('en'))).toBe('https://www.tuthor.es/en/examen/musica')
    expect(enlazaEnSuIdioma('https://tuthor.es/cambio', en('es'))).toBe('https://www.tuthor.es/cambio')
    expect(enlazaEnSuIdioma('Sin enlace', en('ca'))).toBe('Sin enlace')
  })
})
