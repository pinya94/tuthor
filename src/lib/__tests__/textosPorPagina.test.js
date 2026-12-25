import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import textosPorPagina from '../../../scripts/vite-textos.mjs'
import { fichas, indice, temas } from '../../data/textosPorPagina'
import { TEMAS_CON_TARJETAS_DE_EXAMEN } from '../tarjetasExamen'

const ficheros = dir => readdirSync(dir, { withFileTypes: true }).flatMap(x => (x.isDirectory() ? ficheros(join(dir, x.name)) : [join(dir, x.name)]))

// Cada página baja solo su texto (scripts/vite-textos.mjs). Si alguien importa
// el archivo grande desde una página, vuelve a viajar entero y no lo nota nadie.
describe('textos repartidos por página', () => {
  it('ninguna página ni componente importa los textos de todas', () => {
    const grandes = /from '[^']*\/(estudioTemaContenido|infoJuegosFichas|comoAprender|textosPorPagina)(\.js)?'/
    const quien = [...ficheros('src/pages'), ...ficheros('src/components')].filter(f => /\.jsx?$/.test(f) && grandes.test(readFileSync(f, 'utf8')))
    // La pestaña Actividades de /recursos los enseña todos, y se baja al abrirla
    expect(quien.map(f => f.split(/[\\/]/).pop())).toEqual(['ActividadesPapel.jsx'])
  })

  it('son solo texto y números: nada se pierde al guardarlos en su archivo', () => {
    for (const [grupo, x] of Object.entries({ temas, fichas, indice })) expect(JSON.parse(JSON.stringify(x)), grupo).toEqual(x)
  })

  it('compilado, el archivo de cada página trae su texto', async () => {
    const plugin = textosPorPagina()
    plugin.configResolved({ root: resolve('.'), command: 'build' })
    const lista = await plugin.load(plugin.resolveId('virtual:textos/temas'))
    for (const t of Object.keys(temas)) expect(lista).toContain(`import('virtual:textos/temas/${t}')`)
    const uno = await plugin.load(plugin.resolveId('virtual:textos/temas/roma'))
    expect(JSON.parse(uno.split('\n')[0].replace('export default ', ''))).toEqual(JSON.parse(JSON.stringify(temas.roma)))
    expect(await plugin.load(plugin.resolveId('virtual:textos/fichas'))).toContain("import('virtual:textos/fichas/balanza')")
  }, 20_000)

  it('el material en papel de cada tema dice cuántas tarjetas trae', () => {
    for (const clave of TEMAS_CON_TARJETAS_DE_EXAMEN) {
      const [, tema] = clave.split('/')
      expect(temas[tema]?.papel?.some(p => p.id === 'examen'), clave).toBe(true)
    }
    expect(temas.gce.papel.map(p => p.id)).toEqual(['historia-eventos', 'historia-portadas'])
    expect(temas.algebra.papel).toBeUndefined()
    for (const [t, { papel = [] }] of Object.entries(temas)) for (const p of papel) for (const l of ['es', 'en', 'ca']) {
      expect(p.opciones[l].length, `${t} ${p.id} ${l}`).toBeGreaterThan(0)
      for (const o of p.opciones[l]) expect(o.n, `${t} ${p.id} ${o.label}`).toBeGreaterThan(0)
    }
  })
})
