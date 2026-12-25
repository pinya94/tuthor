// Plugin de Vite: cada página de estudio y cada ficha de juego baja SOLO su
// texto. Antes bajaba los de todas (384 de los 945 KB de un tema eran de los
// otros 124, y 309 de los 809 KB de una ficha; medido el 25-dic-2026).
//
//   import { pide } from 'virtual:textos/temas'    pide('algebra')  → su texto, o null
//   import { pide } from 'virtual:textos/fichas'   pide('balanza')  → { es, en, ca }, o null
//   import indice from 'virtual:textos/indice'     las tarjetas de /info/juegos
//
// Compilado, `pide` devuelve una promesa que baja el archivo de ese texto; en
// desarrollo y en los tests, el texto mismo. No se usa a pelo: para eso están
// useTextoTema/useContenidoMeta (lib/textoTema.js) y useFichas (lib/textoFicha.js).
// Los textos salen de src/data/textosPorPagina.js.
import { join } from 'node:path'
import { runnerImport } from 'vite'

const FUENTE = '/src/data/textosPorPagina.js'
const PREFIJO = 'virtual:textos/'

// Una petición por texto y sesión. Si falla se queda fallida, como los
// lazy() de React: volver a pedirlo aquí haría un bucle; recargar lo arregla.
// En el prerender se apunta en la cabecera del HTML, para que el navegador lo
// baje a la vez que el resto y no después.
const PIDE = `
const pedidos = new Map()
export function pide(slug) {
  if (!Object.hasOwn(LISTA, slug)) return null
  if (!pedidos.has(slug)) pedidos.set(slug, LISTA[slug]().then(m => {
    if (window.__PRERENDER__) document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: new URL(m.archivo).pathname }))
    return m.default
  }))
  return pedidos.get(slug)
}`

export default function textosPorPagina() {
  let raiz = process.cwd()
  let compila = false
  let textos // una sola lectura para todos los archivos
  return {
    name: 'tuthor-textos',
    configResolved(config) {
      raiz = config.root
      compila = config.command === 'build'
    },
    resolveId: id => (id.startsWith(PREFIJO) ? '\0' + id : null),
    async load(id) {
      if (!id.startsWith('\0' + PREFIJO)) return null
      const [grupo, slug] = id.slice(PREFIJO.length + 1).split('/')
      if (!compila) {
        return grupo === 'indice'
          ? `export { indice as default } from '${FUENTE}'`
          : `import { ${grupo} } from '${FUENTE}'\nexport const pide = slug => (Object.hasOwn(${grupo}, slug) ? ${grupo}[slug] : null)`
      }
      textos ??= runnerImport(join(raiz, FUENTE), { root: raiz, configFile: false, logLevel: 'error' })
      const todos = (await textos).module[grupo]
      if (slug) return `export default ${JSON.stringify(todos[slug])}\nexport const archivo = import.meta.url`
      if (grupo === 'indice') return `export default ${JSON.stringify(todos)}`
      return `const LISTA = {\n${Object.keys(todos).map(s => `  ${JSON.stringify(s)}: () => import('${PREFIJO}${grupo}/${s}'),`).join('\n')}\n}${PIDE}`
    },
  }
}
