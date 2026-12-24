import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { CAPTURAS } from '../../data/capturas'
import { FICHAS_ES } from '../../data/infoJuegosFichas'
import { rutaCaptura } from '../capturas'
import { nombreDeRuta, juegoDePagina } from '../descubre'

describe('capturas de los juegos', () => {
  it('cada juego con ficha tiene la suya (node scripts/gen-capturas.mjs <slug>)', () => {
    expect(Object.keys(FICHAS_ES).filter(s => !CAPTURAS[s])).toEqual([])
  })
  it('todas las del índice existen en public/ y no sobra ninguna', () => {
    const indice = Object.entries(CAPTURAS).flatMap(([s, c]) => Object.keys(c).map(l => `${l}/juego-${s}.webp`)).sort()
    const disco = ['es', 'en', 'ca'].flatMap(l => readdirSync(`public/capturas/${l}`).map(f => `${l}/${f}`)).sort()
    expect(disco).toEqual(indice)
  })
  it('las que anuncia el mapa del sitio existen', () => {
    const urls = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<image:loc>https:\/\/www\.tuthor\.es([^<]+)</g)].map(m => m[1])
    expect(urls.length).toBeGreaterThan(300)
    expect(urls.filter(u => !existsSync('public' + u))).toEqual([])
  })
  it('sin captura en un idioma se enseña la castellana; sin ninguna, nada', () => {
    expect(rutaCaptura('cazafiguras', 'en').src).toBe('/capturas/es/juego-cazafiguras.webp')
    expect(rutaCaptura('no-existe')).toBe(null)
  })
})

describe('enlaces de vuelta', () => {
  it('dicen adónde llevan', () => {
    expect(nombreDeRuta('/juegos')).toBe('Todos los juegos')
    expect(nombreDeRuta('/ca/juegos', 'ca')).toBe('Tots els jocs')
    expect(nombreDeRuta('/estudiar/economia')).toBe('Economía')
    expect(nombreDeRuta('/ruta/rara')).toBe(null)
  })
  it('ninguna portada de juego o examen vuelve a un «← Volver» a secas', () => {
    const malos = readdirSync('src/pages').filter(f => f.endsWith('.jsx')).filter(f =>
      /<Link to=\{localPath\('[^']+'\)\}[^>]*>\s*(← Volver\s*<|\{tr\(\{ es: '← Volver')/.test(readFileSync(`src/pages/${f}`, 'utf8')))
    expect(malos).toEqual([])
  })
  it('una página de estudio encuentra el juego de su tema', () => {
    expect(juegoDePagina('/estudiar/idiomas/espanol/gramatica/verbos').ruta).toMatch(/^\/juegos\//)
    expect(juegoDePagina('/estudiar/fisica/fuerzas').ruta).toMatch(/^\/juegos\//)
    expect(juegoDePagina('/estudiar/nada')).toBe(null)
  })
})
