import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { GUIAS_UNIDAS, HUB_GUIAS, destinoGuia } from '../../data/guiasUnidas'

const sitemap = readFileSync('public/sitemap.xml', 'utf8')
const redirecciones = new Map(JSON.parse(readFileSync('vercel.json', 'utf8')).redirects.map(r => [r.source, r]))
const ficheros = dir => readdirSync(dir, { withFileTypes: true }).flatMap(x => (x.isDirectory() ? ficheros(join(dir, x.name)) : [join(dir, x.name)]))

describe('guías de /info/estudiar juntadas con la página de su tema', () => {
  it('cada una lleva a una página que existe en su idioma', () => {
    for (const slug of Object.keys(GUIAS_UNIDAS)) for (const lang of ['es', 'en', 'ca']) {
      const url = `https://www.tuthor.es${lang === 'es' ? '' : '/' + lang}${destinoGuia(slug, lang)}<`
      expect(sitemap.includes(url), `${slug} (${lang}) → ${url}`).toBe(true)
    }
    for (const p of ['', '/en', '/ca']) expect(sitemap).toContain(`https://www.tuthor.es${p}${HUB_GUIAS}<`)
  })
  it('vercel.json redirige las mismas, para siempre y en los tres idiomas', () => {
    for (const [slug, destino] of [...Object.entries(GUIAS_UNIDAS), ['', HUB_GUIAS]]) {
      const vieja = `/info/estudiar${slug && '/' + slug}`
      expect(redirecciones.get(vieja), vieja).toEqual({ source: vieja, destination: destino, permanent: true })
      const otras = ['en', 'ca'].map(l => redirecciones.get(`/${l}${vieja}`)?.destination ?? redirecciones.get(`/:lang(en|ca)${vieja}`)?.destination.replace(':lang', l))
      expect(otras, vieja).toEqual(['en', 'ca'].map(l => `/${l}${slug ? destinoGuia(slug, l) : destino}`))
    }
    const sobran = [...redirecciones.keys()].filter(s => s.includes('/info/estudiar/') && !GUIAS_UNIDAS[s.split('/').pop()])
    expect(sobran).toEqual([])
  })
  it('nada de la web enlaza ya a las guías viejas', () => {
    expect(sitemap).not.toContain('/info/estudiar')
    const quedan = ficheros('src').filter(f => /\.jsx?$/.test(f) && !f.includes('__tests__') && /['"`]\/info\/estudiar/.test(readFileSync(f, 'utf8')))
    expect(quedan).toEqual([])
  })
})
