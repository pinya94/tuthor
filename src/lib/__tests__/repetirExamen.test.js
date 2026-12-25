// Repetir un examen es hacer otro: preguntas nuevas, tiempo a cero y su propio
// guardado. En dic-2026, el de cálculo no se reiniciaba (el botón era un enlace a
// la misma página) y en los de mapas y portadas el segundo intento no se guardaba.
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'

const raiz = new URL('../../', import.meta.url)
const paginas = readdirSync(raiz, { recursive: true }).filter(f => f.endsWith('.jsx'))
  .map(f => ({ f, codigo: readFileSync(new URL(f, raiz), 'utf8') }))
const cuales = falla => paginas.filter(p => falla(p.codigo)).map(p => p.f)

describe('repetir un examen', () => {
  it('es un botón, nunca un enlace a la página en la que ya estás', () => {
    expect(cuales(c => c.split('<Link').slice(1)
      .some(resto => /Repetir examen|Retake exam/.test(resto.split('</Link>')[0])))).toEqual([])
  })

  it('la marca de «ya guardado» no pasa de un intento al siguiente', () => {
    const seGuardaUnaVez = /savedRef\.current = true/
    const empiezaDeCero = /savedRef\.current = false|key=\{[^\n]*\bintento\b/
    expect(cuales(c => seGuardaUnaVez.test(c) && !empiezaDeCero.test(c))).toEqual([])
  })
})
