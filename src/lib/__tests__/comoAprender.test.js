import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { COMO_APRENDER } from '../../data/comoAprender'
import { CONTENIDO_TEMA } from '../../data/estudioTemaContenido'
import { GAMES, disponibleEn } from '../games'
import { rutaCaptura } from '../capturas'
import { MODOS } from '../mathEngine'

const sitemap = readFileSync('public/sitemap.xml', 'utf8')
// El examen de cada operación tiene ruta pero no sale en el sitemap
const DE_CALCULO = /^\/estudiar\/matematicas\/([\w-]+)\/examen$/
const idDe = slug => Object.keys(GAMES).find(id => GAMES[id].route === '/juegos/' + slug)

describe('Cómo aprender…', () => {
  for (const [tema, guia] of Object.entries(COMO_APRENDER)) {
    it(`${tema}: textos completos y práctica que existe`, () => {
      const c = CONTENIDO_TEMA[tema]
      expect(c).toBeTruthy()
      for (const lang of ['es', 'en', 'ca']) {
        expect(guia.titulo[lang] && guia.intro[lang]).toBeTruthy()
        for (const paso of guia.pasos.filter(p => !p.idiomas || p.idiomas.includes(lang))) {
          expect(paso.titulo[lang] && paso.texto[lang], `${lang}: ${paso.titulo.es}`).toBeTruthy()
          const p = paso.practica
          if (p.idiomas && !p.idiomas.includes(lang)) continue
          expect(p.hace[lang], `${lang}: ${paso.titulo.es}`).toBeTruthy()
          if (p.juego) {
            expect(disponibleEn(idDe(p.juego), lang), p.juego).toBe(true)
            expect(rutaCaptura(p.juego, lang)?.titulo).toBeTruthy()
          } else expect(p.titulo[lang]).toBeTruthy()
          if (p.examen) expect(sitemap.includes(`www.tuthor.es${p.examen.split('?')[0]}<`) || !!MODOS[p.examen.match(DE_CALCULO)?.[1]], p.examen).toBe(true)
          if (p.ancla === 'ejercicios') expect(c.ejercicios?.length).toBeGreaterThan(0)
        }
      }
    })
  }
})
