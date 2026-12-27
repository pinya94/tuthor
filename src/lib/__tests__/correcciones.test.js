// Lo que se lee al fallar en Reparte el Pastel y Salta la Recta (juego y
// examen comparten rondas y explicación) tiene que ser verdad.
import { describe, it, expect } from 'vitest'
import * as pastel from '../repartePastel'
import { generarBase, explicacion as explicaRecta, RANGOS as RECTA } from '../saltaRectaEngine'
import { perfilNivel, EXTRA_MAX } from '../ritmoPartida'

const azar = semilla => () => { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646 }

describe('Reparte el Pastel', () => {
  it('cuatro fracciones distintas y la buena, una sola vez', () => {
    for (let n = 2; n <= 12; n++) for (let m = 1; m < n; m++) for (let s = 1; s < 6; s++) {
      const o = pastel.opcionesIdentifica(m, n, azar(s * 97))
      expect(new Set(o).size, `${m}/${n}: ${o}`).toBe(4)
      expect(o.filter(x => x === `${m}/${n}`)).toHaveLength(1)
      // Ninguna otra vale lo mismo: 2/4 no puede ser fallo si la buena es 1/2
      for (const x of o) if (x !== `${m}/${n}`) { const [a, b] = x.split('/').map(Number); expect(a * n === b * m, `${x} = ${m}/${n}`).toBe(false) }
    }
  })

  it('la ronda tiene solución y la explicación dice esa', () => {
    for (const [nivel, dif] of Object.entries(pastel.RANGOS)) for (const tipo of ['identifica', 'construye']) for (let s = 1; s < 200; s++) {
      const r = pastel.generarRonda(dif, tipo, azar(s))
      expect(r.a * r.n, nivel).toBe(r.b * r.m)
      expect(pastel.esCorrecta(r, tipo === 'identifica' ? `${r.m}/${r.n}` : r.m)).toBe(true)
      for (const l of ['es', 'en', 'ca']) expect(pastel.explicacion(r, l)).toContain(tipo === 'identifica' ? `${r.m}/${r.n}` : String(r.m))
    }
  })
})

describe('Salta la Recta', () => {
  it('la explicación acaba en el número al que se llega de verdad', () => {
    for (const dif of Object.values(RECTA)) for (let i = 0; i < 200; i++) {
      const b = generarBase(dif)
      const llega = String(b.S + b.d).replace('-', '−')
      for (const l of ['es', 'en', 'ca']) expect(explicaRecta({ ...b, E: b.S + b.d }, l), JSON.stringify(b)).toMatch(new RegExp(`${llega}\\.?$`))
    }
  })
})

it('el tiempo extra de cada partida tiene tope', () => {
  expect(perfilNivel({ time: 60, bonus: 3 })).toMatchObject({ base: 60, porAcierto: 3, bonusMax: EXTRA_MAX })
})
