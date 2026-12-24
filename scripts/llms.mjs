// La lista de juegos y temas de /llms.txt, el archivo que leen los asistentes.
// public/llms.txt lleva lo escrito a mano; aquí se añade, al compilar, todo lo
// que hay hoy (antes nombraba dos juegos de más de cien).
import { FICHAS_CA, FICHAS_EN, FICHAS_ES } from '../src/data/infoJuegosFichas.js'
import { BASE_URL, resolveMeta } from './seoMeta.mjs'

export const MARCA = '<!-- lista -->'
const una = t => String(t ?? '').replace(/\s+/g, ' ').trim().replace(/\.$/, '')
const idiomas = s => FICHAS_EN[s] && FICHAS_CA[s] ? 'castellano, catalán e inglés' : FICHAS_CA[s] ? 'castellano y catalán' : 'solo castellano'

export function listaJuegos() {
  const materias = {}
  for (const [slug, f] of Object.entries(FICHAS_ES)) (materias[f.asignatura] ??= []).push(
    `- [${una(f.titulo)}](${BASE_URL}${f.path}): ${una(f.subtitulo)}. Curso: ${una(f.niveles)}. Idiomas: ${idiomas(slug)}. [Guía para profes](${BASE_URL}/info/juegos/${slug})`)
  return Object.entries(materias).sort((a, b) => b[1].length - a[1].length).map(([m, l]) => `### ${m}\n\n${l.join('\n')}`).join('\n\n')
}

// Las páginas de tema en castellano: resumen, puntos clave y examen
const TEMA = /^\/estudiar\/(?:idiomas\/(espanol|ingles)\/[^/]+\/[^/]+|([^/]+)\/[^/]+)$/
const NOMBRE = { espanol: 'Lengua', ingles: 'Inglés', matematicas: 'Matemáticas', fisica: 'Física', quimica: 'Química', biologia: 'Biología', geologia: 'Geología', historia: 'Historia', geografia: 'Geografía', economia: 'Economía', musica: 'Música', filosofia: 'Filosofía', arte: 'Historia del Arte' }
export function listaTemas(rutas) {
  const materias = {}
  for (const r of rutas) {
    const m = TEMA.exec(r), materia = m && NOMBRE[m[1] ?? m[2]]
    if (!materia) continue
    const { title } = resolveMeta(r, 'es')
    ;(materias[materia] ??= []).push(`- [${una(title).replace(/\s*[|·—-]\s*Tuthor$/, '')}](${BASE_URL}${r})`)
  }
  return Object.entries(materias).map(([m, l]) => `### ${m}\n\n${l.join('\n')}`).join('\n\n')
}

export const textoLlms = (base, rutas) => base.replace(/\r\n/g, '\n').split(MARCA).join(
  `## Juegos (${Object.keys(FICHAS_ES).length}, gratis y sin registro)\n\n${listaJuegos()}\n\n## Temas para estudiar, con examen y respuestas explicadas\n\n${listaTemas(rutas)}`)
