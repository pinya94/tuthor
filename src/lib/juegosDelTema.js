// Todos los juegos con los que se practica una página de estudio, el mejor
// primero. Hasta dic-2026 se ofrecía uno solo, el primero que apareciera en el
// catálogo, y Europa mandaba a Coordenadas en vez de al mapa.
import { GAMES, disponibleEn } from './games'
import { formatosDePagina } from './descubre'
import { rutaCaptura } from './capturas'
import { JUEGOS_DE_TEMA, LINEA_EN_TEMA } from '../data/juegosDeTema'

const ID_DE_SLUG = Object.fromEntries(Object.entries(GAMES).filter(([, g]) => g.route?.startsWith('/juegos/')).map(([id, g]) => [g.route.slice(8), id]))

// Exámenes del catálogo cuyo id no es «<juego>-test»
const DE_OTRO = [[/^geografia-examen$/, 'georush'], [/^juego-fechas$/, 'tuthor-time'], [/^estadistico-/, 'estadistico-expres'],
  [/^frases-/, 'analiza-frases'], [/^ingles-piezas-/, 'pieza-que-falta'], [/^puzle-mapa-/, 'puzle-mapa'], [/^rios-montanas-/, 'rios-montanas']]

function slugDeFormato(game) {
  const slug = game.replace(/-(test|examen)$/, '')
  return ID_DE_SLUG[slug] ? slug : DE_OTRO.find(([re]) => re.test(game))?.[1]
}

// `ruta` sin idioma delante. Devuelve [{ slug, ruta, titulo, sub, state }].
export function juegosDelTema(ruta, lang = 'es') {
  const clave = ruta.replace(/^\/estudiar\//, '')
  const slugs = [...(JUEGOS_DE_TEMA[clave] ?? []), ...formatosDePagina(ruta, lang).map(f => f.game && slugDeFormato(f.game))]
  return [...new Set(slugs)].filter(s => s && ID_DE_SLUG[s] && disponibleEn(ID_DE_SLUG[s], lang)).map(slug => {
    const c = rutaCaptura(slug, lang)
    return {
      slug, ruta: '/juegos/' + slug, titulo: c?.titulo ?? slug, sub: LINEA_EN_TEMA[`${clave}|${slug}`]?.[lang] ?? c?.sub ?? '',
      // ¿Qué Ves? se abre ya en el tema de la página
      state: slug === 'que-ves' ? { tema: clave.split('/').pop() } : undefined,
    }
  })
}
