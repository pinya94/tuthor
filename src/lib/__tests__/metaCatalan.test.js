import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { STATIC_META } from '../staticMeta'

// 1-dic-2026: 26 páginas /ca (todos los recursos y el hub de matemáticas)
// salían a Google con el título y la descripción en castellano porque su
// entrada de STATIC_META no tenía `ca`. Estas seis ponen su meta catalana
// desde la propia página, así que no la necesitan aquí.
const META_EN_LA_PAGINA = ['/para-familias', '/estudiar', '/temario', '/juegos', '/recursos', '/profesores']

describe('meta en catalán', () => {
  it('toda URL /ca del sitemap con meta estática tiene su versión catalana', () => {
    const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')
    const ca = [...sitemap.matchAll(/tuthor\.es\/ca(\/[^<]*)</g)].map(m => m[1])
    const sinCa = ca.filter(p => STATIC_META[p] && !STATIC_META[p].ca && !META_EN_LA_PAGINA.includes(p))
    expect(sinCa).toEqual([])
  })
})
