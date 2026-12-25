// «Repetir examen», en el de cálculo, era un enlace a la misma página: como ya
// estabas en ella, no se montaba nada nuevo y seguía el resultado.
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'

const raiz = new URL('../../', import.meta.url)

describe('repetir un examen', () => {
  it('es un botón que empieza otro, nunca un enlace a la página en la que ya estás', () => {
    const malos = readdirSync(raiz, { recursive: true })
      .filter(f => f.endsWith('.jsx'))
      .filter(f => readFileSync(new URL(f, raiz), 'utf8').split('<Link').slice(1)
        .some(resto => /Repetir examen|Retake exam/.test(resto.split('</Link>')[0])))
    expect(malos).toEqual([])
  })
})
