import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { GAMES, disponibleEn } from '../games'

// Abrir el catalán a Google (12-dic-2026): solo páginas que existen en catalán.
const sitemap = readFileSync('public/sitemap.xml', 'utf8')
const tiene = p => sitemap.includes(`<loc>https://www.tuthor.es${p}</loc>`)

describe('sitemap en catalán', () => {
  for (const [id, g] of Object.entries(GAMES)) {
    if (!g.route?.startsWith('/juegos/') || !tiene(g.route)) continue
    it(`${id}: ${disponibleEn(id, 'ca') ? 'está' : 'no está'} en /ca`, () => {
      expect(tiene(`/ca${g.route}`)).toBe(disponibleEn(id, 'ca'))
    })
  }
  // Estos exámenes aún tienen la pantalla en castellano: traducir antes de abrir
  it('no anuncia exámenes sin traducir', () => {
    for (const e of ['historia', 'linea-temporal', 'portadas', 'geografia', 'geomapa', 'geomapa-espana', 'geomapa-eeuu']) expect(tiene(`/ca/examen/${e}`), e).toBe(false)
  })
})
