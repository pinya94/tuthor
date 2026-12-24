import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { FICHAS_ES } from '../../data/infoJuegosFichas'
import { MARCA, textoLlms } from '../../../scripts/llms.mjs'
import { CLAVE, elige } from '../../../scripts/avisa-indexnow.mjs'

const lee = f => readFileSync(new URL(`../../../${f}`, import.meta.url), 'utf8')
const sitemap = lee('public/sitemap.xml')
const rutas = [...sitemap.matchAll(/<loc>https:\/\/www\.tuthor\.es([^<]*)<\/loc>/g)].map(m => m[1] || '/')
const base = lee('public/llms.txt'), texto = textoLlms(base, rutas)

describe('llms.txt, lo que leen los asistentes', () => {
  it('lleva todos los juegos con su guía, y la compilación lo rellena', () => {
    expect(base.split(MARCA)).toHaveLength(2)
    expect(texto).not.toContain(MARCA)
    for (const [slug, f] of Object.entries(FICHAS_ES)) {
      expect(texto, slug).toContain(`(https://www.tuthor.es${f.path})`)
      expect(texto, slug).toContain(`(https://www.tuthor.es/info/juegos/${slug})`)
    }
    expect(lee('scripts/prerender.mjs')).toContain('textoLlms(')
  })
  it('todas las direcciones existen y ninguna línea está a medias', () => {
    const buenas = new Set(rutas)
    const enlaces = [...texto.matchAll(/\]\(https:\/\/www\.tuthor\.es([^)]*)\)/g)].map(m => m[1])
    expect(enlaces.length).toBeGreaterThan(300)
    expect(enlaces.filter(r => r !== '/sitemap.xml' && !buenas.has(r))).toEqual([])
    expect(texto).not.toMatch(/undefined|null|\[\]|: \.|\.\./)
  })
})

describe('aviso a Bing', () => {
  it('la clave está a la vista y solo se avisa de páginas del sitemap', () => {
    expect(existsSync(new URL(`../../../public/${CLAVE}.txt`, import.meta.url))).toBe(true)
    expect(lee(`public/${CLAVE}.txt`)).toBe(CLAVE)
    const u = elige(sitemap, ['^/info/juegos/', '^/$'])
    expect(u).toContain('https://www.tuthor.es/info/juegos/climograma')
    expect(u.every(x => rutas.includes(x.replace('https://www.tuthor.es', '') || '/'))).toBe(true)
    expect(elige(sitemap, [])).toEqual([])
  })
})
