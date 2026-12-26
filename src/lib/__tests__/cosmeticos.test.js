import { describe, it, expect } from 'vitest'
import { AVATARS, FRAMES, BANNERS, CATEGORIAS } from '../../data/cosmetics'
import { MARCO_SVG } from '../../components/cosmeticos/MarcoDibujo'
import { BANNER_SVG } from '../../components/cosmeticos/BannerDibujo'

// Lo que ya se vendía el 25-dic-2026: esos ids están en cuentas y rankings, y
// a esos precios los compró la gente. Se puede añadir; no quitar ni encarecer.
const avatares = (precio, ids) => Object.fromEntries(ids.split(' ').map(id => [`av_${id}`, precio]))
const VENDIDOS = {
  ...avatares(3000, 'cat dog fox bear panda lion frog turtle bee koala'),
  ...avatares(7500, 'penguin dragon uni shark tiger octopus parrot'),
  ...avatares(35000, 'robot ghost alien wizard wolf fire star diamond trex astro'),
  frame_pencils: 3000, frame_rope: 3000, banner_notebook: 3000, banner_chalk: 3000,
  silver: 1000, red: 7500, blue: 7500, green: 7500, gold: 7500, pink: 7500, cyan: 7500, orange: 7500,
  rainbow: 35000, fire: 35000, galaxy: 35000, neon: 35000,
  banner_crimson: 7500, banner_ocean: 7500, banner_forest: 7500, banner_amber: 7500, banner_dusk: 7500,
  banner_sunset: 7500, banner_aurora: 7500, banner_fire: 35000, banner_galaxy: 35000, banner_neon: 35000, banner_rainbow: 35000,
}

describe('marcos y banners', () => {
  it('cada uno tiene su dibujo', () => {
    expect(FRAMES.filter(f => !MARCO_SVG[f.id]).map(f => f.id)).toEqual([])
    expect(BANNERS.filter(b => b.price > 0 && !BANNER_SVG[b.id]).map(b => b.id)).toEqual([])
  })
  it('lo ya vendido sigue existiendo y al mismo precio', () => {
    const precio = Object.fromEntries([...AVATARS, ...FRAMES, ...BANNERS].map(x => [x.id, x.price]))
    for (const [id, p] of Object.entries(VENDIDOS)) expect(precio[id], id).toBe(p)
  })
  it('en cada pestaña hay con qué empezar: algo de 100 monedas y cinco cosas o más hasta 500', () => {
    for (const [cat, c] of Object.entries(CATEGORIAS)) {
      const baratos = c.items.map(it => it.price).filter(p => p > 0 && p <= 500)
      expect(Math.min(...baratos), cat).toBe(100)
      expect(baratos.length, cat).toBeGreaterThanOrEqual(5)
    }
  })
  it('ids únicos y dentro de la regla de Firestore (≤40)', () => {
    const ids = [...FRAMES, ...BANNERS].map(x => x.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id.length).toBeLessThanOrEqual(40)
  })
})
