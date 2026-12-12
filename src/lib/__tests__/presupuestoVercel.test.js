import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

// Vercel (plan Hobby) corta cualquier build a los 45 minutos, y lo que más tarda es
// pintar una a una las páginas del sitemap. Medido el 12-dic-2026: 2110 páginas en
// 1123 s (0,53 s por página) más 1 minuto de vite. Ver «Límites de Vercel» en CLAUDE.md.
const SEG_POR_PAGINA = 0.53
const SEG_FIJOS = 60
const AVISO_MIN = 30

describe('presupuesto de build en Vercel', () => {
  it(`las páginas del sitemap caben en un build de ${AVISO_MIN} minutos (el tope es 45)`, () => {
    const xml = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8')
    const paginas = (xml.match(/<loc>/g) ?? []).length
    const minutos = (paginas * SEG_POR_PAGINA + SEG_FIJOS) / 60
    expect(
      minutos,
      `${paginas} páginas ≈ ${minutos.toFixed(0)} min de build. Antes de añadir más, que el prerender regenere solo lo que cambia. No subas el límite sin volver a medir en Vercel.`,
    ).toBeLessThanOrEqual(AVISO_MIN)
  })
})
