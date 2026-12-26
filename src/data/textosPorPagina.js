// Los textos largos, agrupados por la página que los pinta: uno por tema de
// estudio y uno por ficha de juego. Aquí NO se escribe nada: los temas van en
// estudioTemaContenido.js, las guías «Cómo aprender…» en comoAprender.js y las
// fichas en infoJuegosFichas.js.
//
// Al compilar, scripts/vite-textos.mjs reparte esto en un archivo por página.
// En desarrollo y en los tests se usa tal cual. Tiene que ser texto y números:
// ni funciones ni dibujos (lo vigila textosPorPagina.test.js).
import { IMPRIMIBLES, imprimiblesDeTema, variantesUsables } from '../lib/materialImprimible'
import { REGION_FILTER, paisesDeRegion } from '../lib/coordenadas'
import { TEMAS_CON_TARJETAS_DE_EXAMEN, cargarTarjetasDeExamen } from '../lib/tarjetasExamen'
import { TOPIC_CATALOG } from '../lib/topicCatalog'
import { ciclosPorTema } from './ciclosCientificos'
import { TEMA_DISCIPLINA } from './ciencias'
import { COMO_APRENDER } from './comoAprender'
import { diagnosticosPorTema } from './diagnostico'
import { CONTENIDO_TEMA } from './estudioTemaContenido'
import { EVENTOS_HISTORIA, calcularMargen, margenVaria } from './historiaEvents'
import { FICHAS_CA, FICHAS_EN, FICHAS_ES } from './infoJuegosFichas'
import { PAISES } from './paises'
import { PORTADAS } from './portadas'

const porSlug = (slugs, texto) => Object.fromEntries(slugs.map(s => [s, texto(s)]))
const con = (campo, lista) => (lista.length ? { [campo]: lista } : {})

// El material en papel de un tema: solo lo que enseña cada botón (qué es y
// cuántas tarjetas). Las tarjetas se bajan al pulsarlo (HojaDelTema.jsx); antes
// cada visita a un tema bajaba los datos de media docena de juegos.
async function papelDe(tema) {
  const materia = TEMA_DISCIPLINA[tema] ?? 'historia'
  const examen = await cargarTarjetasDeExamen(materia, tema)
  if (!examen && TEMAS_CON_TARJETAS_DE_EXAMEN.includes(`${materia}/${tema}`)) throw new Error(`Sin tarjetas de examen: ${materia}/${tema}`)
  return [
    ...imprimiblesDeTema(materia, tema).map(({ id, varianteId }) => ({ id, varianteId, def: IMPRIMIBLES[id] })),
    ...(examen ? [{ id: 'examen', def: examen }] : []),
  ].map(({ id, varianteId, def }) => ({
    id, emoji: def.emoji, titulo: def.titulo, desc: def.desc,
    // Con varianteId (historia) se ofrece solo la de esta época
    opciones: porSlug(['es', 'en', 'ca'], l => variantesUsables(def, l).filter(v => !varianteId || v.id === varianteId).map(({ id, label, n }) => ({ id, label, n }))),
  })).filter(p => p.opciones.es.length)
}

// Cuántos países de una región salen en cada juego de mapas (en GeoMapa, los
// que se ven bien; Coordenadas usa su propia lista, más corta)
function paisesDe(region) {
  if (!REGION_FILTER[region]) return {}
  const suyos = PAISES.filter(REGION_FILTER[region])
  return { paises: { georush: suyos.length, geomapa: suyos.filter(p => p.area >= 30000).length, coordenadas: paisesDeRegion(region).length } }
}

// Cuántos eventos (y con qué margen de años) y cuántos titulares tiene una época
// de historia en sus juegos, por nivel
function historiaDe(tema) {
  if (!TOPIC_CATALOG.historia.temas[tema]) return {}
  const porNivel = f => porSlug(['primaria', 'eso', 'bachillerato'], f)
  return {
    historia: {
      eventos: porNivel(n => EVENTOS_HISTORIA.filter(e => e.categoria === tema && (!e.nivel || e.nivel.includes(n))).length),
      margen: porNivel(n => calcularMargen(tema, n)),
      margenVaria: porNivel(n => margenVaria(tema, n)),
      portadas: PORTADAS.filter(p => p.temas?.includes(tema)).length,
    },
  }
}

const TEMAS = Object.keys(CONTENIDO_TEMA)
const PAPEL = Object.fromEntries(await Promise.all(TEMAS.map(async t => [t, await papelDe(t)])))

// tema → { ...contenido, guia?, papel?, ciclos?, diagnosticos?, paises?, historia? }
export const temas = porSlug(TEMAS, t => ({
  ...CONTENIDO_TEMA[t],
  ...(COMO_APRENDER[t] && { guia: COMO_APRENDER[t] }),
  ...con('papel', PAPEL[t]),
  ...paisesDe(t),
  ...historiaDe(t),
  // Las tarjetas de los juegos de ciclos y de diagnóstico de los temas de ciencias
  ...con('ciclos', ciclosPorTema(t).map(({ id, emoji, label, descripcion, niveles, total }) => ({ id, emoji, label, descripcion, niveles, total }))),
  ...con('diagnosticos', diagnosticosPorTema(t).map(({ id, titulo, candidatos }) => ({ id, titulo, candidatos: candidatos.length }))),
}))

// juego → { es, en?, ca? }; sin en/ca los que solo funcionan en castellano
export const fichas = porSlug(Object.keys(FICHAS_ES), s => ({ es: FICHAS_ES[s], ...(FICHAS_EN[s] && { en: FICHAS_EN[s] }), ...(FICHAS_CA[s] && { ca: FICHAS_CA[s] }) }))

// Lo justo para la lista de /info/juegos: idioma → juego → tarjeta
const tarjeta = ({ titulo, subtitulo, emoji, asignatura, path }) => ({ titulo, subtitulo, emoji, asignatura, path })
export const indice = Object.fromEntries(Object.entries({ es: FICHAS_ES, en: FICHAS_EN, ca: FICHAS_CA }).map(([l, f]) => [l, porSlug(Object.keys(f), s => tarjeta(f[s]))]))
