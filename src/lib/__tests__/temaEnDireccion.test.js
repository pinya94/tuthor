// Los exámenes que sirven para varios temas llevan el suyo en la dirección: es lo
// que se copia con «Enviar a mi clase», el QR, el código para insertar o la barra
// del navegador. Aquí se abre cada página en esa dirección y se mira qué examen sale.
import { describe, it, expect, vi } from 'vitest'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { LangProvider } from '../../context/LangContext'
import { EVENTOS_HISTORIA, EXAMENES_HISTORIA } from '../../data/historiaEvents'
import CompartirClase from '../../components/CompartirClase'
import CoordenadasExamen from '../../pages/CoordenadasExamen'
import ExamenJuego from '../../pages/ExamenJuego'
import ExamenLineaTemporal from '../../pages/ExamenLineaTemporal'
import GeoMapaExamen from '../../pages/GeoMapaExamen'
import GeoRushExamen from '../../pages/GeoRushExamen'
import PortadasExamen from '../../pages/PortadasExamen'
import { relacionados } from '../descubre'
import { destinoDeTema } from '../destinoTema'
import { conTema, soloTema } from '../temaEnDireccion'
import { formatLevels, temaPedido, topicFormats, topicIds } from '../topicCatalog'

vi.mock('../../components/InvitaRegistro', () => ({ default: () => null })) // necesita un navegador

const pinta = (Pagina, ruta) => renderToStaticMarkup(h(MemoryRouter, { initialEntries: [ruta] }, h(LangProvider, null, h(Pagina))))
const temasCon = (materia, formato) => topicIds(materia).filter(t => topicFormats(materia, t).some(f => f.id === formato))
// Lo que cada página dice de su tema: en la portada, en el marcador o en la entradilla
const queExamen = html => html.match(/(?<=<\/span><\/span>)[^<]+(?=<\/h1>)|(?:Portadas|Países por pistas|Mapa) · [^<]+|cada país de [^<]+/)?.[0]

describe('el enlace de cada examen abre ese examen', () => {
  it.each([
    ['historia', 'linea-temporal', 17, ExamenLineaTemporal],
    ['historia', 'juego-fechas', 16, ExamenJuego],
    ['historia', 'portadas', 6, PortadasExamen],
    ['geografia', 'pistas', 4, GeoRushExamen],
    ['geografia', 'mapa', 4, GeoMapaExamen],
    ['geografia', 'coordenadas', 5, CoordenadasExamen],
  ])('%s · %s', (materia, formato, cuantos, Pagina) => {
    // España y EE. UU. tienen su propio examen de mapa
    const temas = temasCon(materia, formato).filter(t => !['espana', 'eeuu'].includes(t))
    expect(temas).toHaveLength(cuantos)
    const general = queExamen(pinta(Pagina, destinoDeTema(materia, temas[0], formato).ruta.split('?')[0]))
    const salen = temas.map(t => queExamen(pinta(Pagina, destinoDeTema(materia, t, formato).ruta)))
    expect(salen).not.toContain(undefined)
    expect(new Set(salen).size, salen.join(' | ')).toBe(temas.length)
    // Sin tema: los Grandes hitos en Historia, y elegir en los demás
    if (formato !== 'linea-temporal') expect(salen).not.toContain(general)
  })

  it('con su nivel: salen los acontecimientos de ese curso', () => {
    for (const tema of temasCon('historia', 'linea-temporal')) for (const nivel of formatLevels('historia', tema, 'linea-temporal')) {
      const n = EVENTOS_HISTORIA.filter(e => e.categoria === tema && (!e.nivel || e.nivel.includes(nivel))).length
      expect(pinta(ExamenLineaTemporal, conTema('/examen/linea-temporal', tema, nivel)), `${tema} · ${nivel}`).toContain(`>${n} acontecimientos<`)
    }
  })

  it('cada tema con juego de fechas tiene su examen en los tres idiomas', () => {
    for (const tema of temasCon('historia', 'juego-fechas')) {
      const ex = EXAMENES_HISTORIA.find(e => e.id === tema)
      for (const campo of ['nombre', 'nombreEn', 'nombreCa', 'descripcion', 'descripcionEn', 'descripcionCa']) expect(ex?.[campo], `${tema}.${campo}`).toBeTruthy()
    }
  })
})

describe('la dirección', () => {
  it('«Enviar a mi clase» manda el tema y el nivel, y nada más de lo que traiga la visita', () => {
    const html = pinta(CompartirClase, '/ca/examen/linea-temporal?tema=roma&nivel=eso&utm_source=x&reto=ABC&ref=uid')
    expect(html).toContain(`share?url=${encodeURIComponent('https://www.tuthor.es/ca/examen/linea-temporal?tema=roma&nivel=eso')}"`)
    expect(soloTema('?reto=ABC&invita=caja')).toBe('')
  })

  it('un tema que no existe, o que ese examen no tiene, da el general; un nivel que no tiene, el suyo', () => {
    expect(temaPedido('?tema=no-existe', 'historia', 'linea-temporal')).toEqual({})
    expect(temaPedido('?tema=roma', 'historia', 'portadas')).toEqual({}) // en Roma no había periódicos
    expect(temaPedido('?tema=oceania', 'geografia', 'mapa')).toEqual({}) // tres países no dan para diez
    expect(temaPedido('', 'historia', 'linea-temporal')).toEqual({})
    expect(temaPedido('?tema=usa&nivel=primaria', 'historia', 'juego-fechas')).toEqual({ tema: 'usa', nivel: 'bachillerato' })
  })

  it('«Más para practicar» lleva al mismo tema en los demás exámenes', () => {
    const rutas = (id, tema) => relacionados(id, 'es', tema).items.map(i => i.ruta)
    expect(rutas('linea-temporal', 'wwii')).toEqual(expect.arrayContaining(['/examen/portadas?tema=wwii', '/examen/historia?tema=wwii&nivel=eso']))
    expect(rutas('geografia-examen', 'africa')).toEqual(expect.arrayContaining(['/examen/geomapa?tema=africa', '/examen/coordenadas-test?tema=africa']))
    expect(rutas('numpath', 'restas')).toEqual(expect.arrayContaining(['/estudiar/matematicas/restas/examen?nivel=primaria', '/estudiar/matematicas/restas/jugar?nivel=primaria']))
  })
})
