import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

// Páginas retiradas que Google aún enseñaba (24-dic-2026: la guía de El Gancho
// salía al buscar «tuthor» con el texto «Game not found»). Una redirección
// permanente de verdad; el destino tiene que existir.
const { redirects = [] } = JSON.parse(readFileSync('vercel.json', 'utf8'))
const sitemap = readFileSync('public/sitemap.xml', 'utf8')

// «/:lang(en|ca)/…» vale por dos: la página en inglés y la página en catalán
const porIdioma = r => (r.source.includes(':lang(en|ca)') ? ['en', 'ca'].map(l => ({ ...r, source: r.source.replace(':lang(en|ca)', l), destination: r.destination.replace(':lang', l) })) : [r])

describe('redirecciones permanentes de vercel.json', () => {
  it('llevan a páginas del sitemap y salen de páginas que ya no están', () => {
    expect(redirects.length).toBeGreaterThan(0)
    for (const { source, destination, permanent } of redirects.flatMap(porIdioma)) {
      expect(permanent, source).toBe(true)
      expect(sitemap, destination).toContain(`<loc>https://www.tuthor.es${destination}</loc>`)
      expect(sitemap, source).not.toContain(`<loc>https://www.tuthor.es${source}</loc>`)
    }
  })
})
