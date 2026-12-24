import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { JUEGOS_DE_TEMA } from '../../data/juegosDeTema'
import { CAPTURAS } from '../../data/capturas'
import { CONTENIDO_TEMA } from '../../data/estudioTemaContenido'
import { GAMES } from '../games'
import { juegosDelTema } from '../juegosDelTema'

const RUTAS = new Set(readFileSync('public/sitemap.xml', 'utf8').match(/tuthor\.es\/estudiar\/[^<"]+(?=<\/loc>)/g).map(x => x.replace('tuthor.es', '')))
const JUEGOS = new Set(Object.values(GAMES).map(g => g.route))

describe('juegos de cada página de estudio', () => {
  it('la lista a mano solo nombra páginas y juegos que existen, sin repetir', () => {
    for (const [clave, slugs] of Object.entries(JUEGOS_DE_TEMA)) {
      expect(RUTAS.has('/estudiar/' + clave), clave).toBe(true)
      expect(new Set(slugs).size, clave).toBe(slugs.length)
      for (const s of slugs) expect(JUEGOS.has('/juegos/' + s) && !!CAPTURAS[s], `${clave}: ${s}`).toBe(true)
    }
  })
  it('Europa empieza por el mapa y Coordenadas va la última', () => {
    const s = juegosDelTema('/estudiar/geografia/europa').map(j => j.slug)
    expect(s.slice(0, 2)).toEqual(['geomapa', 'georush'])
    expect(s.at(-1)).toBe('coordenadas')
  })
  it('un juego solo en castellano no se ofrece en inglés ni en catalán', () => {
    const r = '/estudiar/idiomas/espanol/gramatica/verbos'
    expect(juegosDelTema(r).map(j => j.slug)).toContain('monta-el-verbo')
    expect(juegosDelTema(r, 'en').map(j => j.slug)).not.toContain('monta-el-verbo')
  })
  it('las páginas con teoría y sin ningún juego son solo temas de inglés que aún no lo tienen', () => {
    const sin = [...RUTAS].filter(r => CONTENIDO_TEMA[r.split('/').pop()] && !juegosDelTema(r).length).sort()
    expect(sin.map(r => r.split('/').pop())).toEqual(['adjectives', 'future', 'past-continuous', 'pronouns', 'question-tags', 'relative-pronouns', 'some-any-much-many'])
  })
})
