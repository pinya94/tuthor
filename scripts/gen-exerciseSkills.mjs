import { writeFileSync } from 'node:fs'
import { FICHAS_ES, FICHAS_EN, FICHAS_CA } from '../src/data/infoJuegosFichas.js'
import { EXERCISE_SKILLS } from '../src/data/exerciseSkills.js'

// Los juegos que ya están en el espejo; uno nuevo se pide por su id:
//   node scripts/gen-exerciseSkills.mjs lee-el-grafico
const ids = [...new Set([...Object.keys(EXERCISE_SKILLS), ...process.argv.slice(2)])]
const titulos = (fichas, id) => (fichas[id]?.beneficios ?? []).map(b => b.titulo).filter(Boolean)
const lista = xs => `[${xs.map(s => JSON.stringify(s)).join(', ')}]`

const body = ids.filter(id => titulos(FICHAS_ES, id).length)
  .map(id => `  '${id}': {\n${[['es', FICHAS_ES], ['en', FICHAS_EN], ['ca', FICHAS_CA]].map(([l, f]) => `    ${l}: ${lista(titulos(f, id))},\n`).join('')}  },`)
  .join('\n')

const file = `// ── Qué se practica con cada ejercicio ───────────────────────────────────────
// Espejo COMPACTO de los títulos de \`beneficios\` de infoJuegosFichas.js, para
// alimentar la propiedad \`teaches\` de schema.org (ver QuizSchema.jsx).
//
// Por qué un fichero aparte y no importar las fichas: infoJuegosFichas.js pesa
// cientos de KB (lleva intro, ejemplo, versión en papel, FAQ…) y esto hace
// falta en TODAS las páginas de examen. Aquí solo van los títulos, y solo de
// los ejercicios donde el enunciado es un dibujo y no se puede publicar.
//
// GENERADO por scripts/gen-exerciseSkills.mjs a partir de las fichas — no
// editar a mano. exerciseSkills.test.js comprueba que no se desincronice.
export const EXERCISE_SKILLS = {
${body}
}

export function skillsFor(gameId, lang = 'es') {
  const entry = EXERCISE_SKILLS[gameId]
  return entry && (entry[lang] ?? entry.es)
}
`

writeFileSync(new URL('../src/data/exerciseSkills.js', import.meta.url), file, 'utf8')
console.log(`${ids.length} juegos, ${file.length} bytes`)
