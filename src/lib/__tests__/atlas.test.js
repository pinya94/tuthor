// Los mapas salen de la propia web, y no se quedan escritos dentro de las páginas.
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { MUNDO, MUNDO_DETALLE } from '../atlas'
import { COMUNIDADES } from '../../data/espanaRegiones'
import { ESTADOS } from '../../data/eeuuStates'
import comunidades from '../../data/puzleMapa/comunidades'
import estados from '../../data/puzleMapa/estados-unidos'
import { esPieza } from '../puzleMapa'

const src = join(import.meta.dirname, '../..')
const ficheros = dir => readdirSync(dir, { withFileTypes: true }).flatMap(d => (
  d.name === '__tests__' ? [] : d.isDirectory() ? ficheros(join(dir, d.name)) : /\.jsx?$/.test(d.name) ? [join(dir, d.name)] : []))

describe('mapas', () => {
  // Cada servidor de fuera recibe la dirección IP de quien juega (hay que decirlo
  // en Privacidad.jsx) y hay colegios que los tienen cerrados.
  it('nada se pide a un almacén de archivos ajeno', () => {
    const malos = ficheros(src).filter(f => /jsdelivr\.net|githubusercontent\.com|unpkg\.com|cdnjs\.|esm\.sh|skypack\.dev/.test(readFileSync(f, 'utf8')))
    expect(malos).toEqual([])
    for (const m of [MUNDO, MUNDO_DETALLE]) expect(m).toMatch(/^\/(?!\/).+\.json/)
  })

  // Si no, al compilar el mapa se escribe entero en la página (3,6 MB)
  it('todos los mapas del mundo pasan por lib/atlas.js', () => {
    const sueltos = ficheros(src).filter(f => {
      const t = readFileSync(f, 'utf8')
      return [...t.matchAll(/<Paises mapa=\{([^}]+)\}/g)].some(([, g]) => !/^(MUNDO|MUNDO_DETALLE|(enc\.)?detalle \? MUNDO_DETALLE : MUNDO)$/.test(g))
    })
    expect(sueltos).toEqual([])
    // <Geographies> lee y proyecta el fichero entero en cada pregunta
    expect(ficheros(src).filter(f => /\bGeographies\b.*from 'react-simple-maps'/.test(readFileSync(f, 'utf8')))).toEqual([])
    // El prerender lee lib y data con node, que no entiende `?url`
    expect([...ficheros(join(src, 'lib')), ...ficheros(join(src, 'data'))].filter(f => /from '[./]*(lib\/)?atlas(\.js)?'/.test(readFileSync(f, 'utf8')))).toEqual([])
  })

  it('las 17 comunidades y los 50 estados de los exámenes tienen su pieza', () => {
    expect(COMUNIDADES.map(c => c.id).sort()).toEqual(comunidades.filter(p => esPieza('comunidades', p)).map(p => p.id).sort())
    expect(ESTADOS.map(e => e.nombre).sort()).toEqual(estados.filter(p => esPieza('estados-unidos', p)).map(p => p.nombre).sort())
    for (const c of COMUNIDADES) for (const l of ['es', 'en', 'ca']) expect(c.nombre[l] && c.capital[l], `${c.id} ${l}`).toBeTruthy()
  })
})
