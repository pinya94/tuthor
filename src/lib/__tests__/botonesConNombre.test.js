// Un botón que solo lleva un signo («−», «⌫», «✕») tiene que decir para qué sirve
// a quien navega con un lector de pantalla: aria-label={tr(BOTON.menos)}
// (nombresBoton.js). En dic-2026 había 54 sin nombre.
import { describe, it, expect } from 'vitest'
import { BOTON } from '../nombresBoton'

const PAGINAS = import.meta.glob(['../../**/*.jsx', '!../../**/__tests__/**'], { query: '?raw', import: 'default', eager: true })

// Dónde acaba <button …>: el primer «>» fuera de llaves y comillas
function finDeEtiqueta(s, i) {
  let llaves = 0, comilla = null
  for (; i < s.length; i++) {
    const c = s[i]
    if (comilla) { if (c === comilla) comilla = null }
    else if (llaves > 0 && (c === '"' || c === "'" || c === '`')) comilla = c
    else if (c === '{') llaves++
    else if (c === '}') llaves--
    else if (c === '>' && llaves === 0 && s[i - 1] !== '=') return i
  }
  return s.length
}

function soloSigno(s) {
  return [...s.matchAll(/<button\b/g)].flatMap(m => {
    const fin = finDeEtiqueta(s, m.index)
    if (/aria-label|title=/.test(s.slice(m.index, fin))) return []
    const dentro = s.slice(fin + 1, s.indexOf('</button>', fin)).replace(/<[^>]*>/g, ' ').replace(/\{\s*'([^']*)'\s*\}/g, '$1').trim()
    return /^[^\p{L}\p{N}{]{1,3}$/u.test(dentro) ? [`línea ${s.slice(0, m.index).split('\n').length}: «${dentro}»`] : []
  })
}

describe('los botones que solo llevan un signo', () => {
  it('tienen nombre', () => {
    expect(Object.keys(PAGINAS).length).toBeGreaterThan(300)
    const sin = Object.entries(PAGINAS).flatMap(([f, s]) => soloSigno(s).map(x => `${f.replace('../../', '')} ${x}`))
    expect(sin, 'ponles aria-label={tr(BOTON.…)}').toEqual([])
  })

  it('el que mira detecta uno sin nombre', () => {
    expect(soloSigno('<button onClick={() => a > b ? x() : y()}>\n  ✕\n</button>')).toHaveLength(1)
    expect(soloSigno('<button aria-label="Cerrar" onClick={x}>✕</button>')).toHaveLength(0)
    expect(soloSigno('<button onClick={x}>Seguir →</button>')).toHaveLength(0)
  })

  // «Vaso», «Termómetro» o «Mezcla de agua» se leían en castellano también en /en y /ca
  it('ninguna etiqueta está escrita en un solo idioma', () => {
    const SOLO_ES = /\/admin\/|\/Admin|DiloEnIngles|EscapeCodice|SalasCodice/ // páginas que solo existen en castellano
    const IGUAL = new Set(['Cookies', 'Piano', 'breadcrumb', 'zoom −', 'zoom +', 'Books on a table']) // valen en todos (la última, en el idioma que se aprende)
    const fijas = Object.entries(PAGINAS).filter(([f]) => !SOLO_ES.test(f))
      .flatMap(([f, s]) => [...s.matchAll(/aria-label="([^"]*\p{L}{3,}[^"]*)"/gu)].filter(m => !IGUAL.has(m[1])).map(m => `${f.replace('../../', '')}: «${m[1]}»`))
    expect(fijas, 'ponlas con tr({ es, en, ca })').toEqual([])
  })

  it('los nombres están en los tres idiomas', () => {
    for (const [k, v] of Object.entries(BOTON)) for (const l of ['es', 'en', 'ca']) expect(v[l], `${k} ${l}`).toBeTruthy()
  })
})
