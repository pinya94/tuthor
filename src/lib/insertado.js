// Un juego dentro de otra web (el aula virtual del centro, un blog, una
// presentación). Dentro del marco se enseña solo el juego: sin menú y sin aviso
// de cookies —como nadie responde, tampoco se carga Google Analytics—, con una
// tira fina que dice de dónde es (components/TiraInsertado.jsx).

export const WEB = 'https://www.tuthor.es'

export function estaInsertado(w = globalThis.window) {
  if (!w) return false
  try { return w.self !== w.top } catch { return true } // ni deja mirar: es otra web
}

const DE_JUEGO = /^\/(?:(?:en|ca)\/)?(?:juegos|examen)\/([a-z0-9-]+)(?:\/[a-z0-9-]+)?$/
const POR_CURSO = new Set(['primaria', 'eso', 'bachillerato'])
const CON_MICRO = new Set(['dilo-en-ingles', 'toca-con-la-orquesta'])

const slugDe = ruta => DE_JUEGO.exec(ruta.split('?')[0])?.[1] ?? null
export const sePuedeInsertar = ruta => { const s = slugDe(ruta); return !!s && !POR_CURSO.has(s) }

const atributo = t => String(t ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// El código que el profe pega. El micrófono solo se pide en los juegos que lo
// usan: verlo en todos echaría para atrás a quien administra el aula virtual.
export function codigoInsertar(ruta, titulo) {
  const permisos = ['fullscreen', 'autoplay', 'clipboard-write', ...(CON_MICRO.has(slugDe(ruta)) ? ['microphone'] : [])].join('; ')
  return `<iframe src="${atributo(WEB + ruta)}" title="${atributo(titulo)}" width="100%" height="700" style="border:0;border-radius:12px" allow="${permisos}" loading="lazy"></iframe>`
}

// Dentro de otra web, un enlace a otra página se abre en pestaña nueva: el
// marco se queda con el juego que puso el profe.
export function saleDelMarco(href, ahora) {
  try {
    const a = new URL(href, ahora), b = new URL(ahora)
    return /^https?:$/.test(a.protocol) && (a.origin !== b.origin || a.pathname !== b.pathname)
  } catch { return false }
}
