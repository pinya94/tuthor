import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { VOCAB, CONTABLES, MECANICAS, MUEBLES, OBJETOS_POS, vocab, genMision, nuevaBolsaQV, esCorrectaMision, enunciadoMision, notaMision, fraseCuenta } from '../queVesMisiones'
import { PREGUNTAS_ESCENA, ESCENAS } from '../../data/queVesEscenas'
import { TEMAS } from '../queVes'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Habitacion from '../../components/queVes/Habitacion'

const pub = p => path.join(process.cwd(), 'public', p)

describe('¿Qué Ves? 2.0', () => {
  it('cada dibujo y cada lámina existen', () => {
    for (const v of VOCAB) expect(fs.existsSync(pub(`que-ves/${v.cat}/${v.id}.webp`)), v.id).toBe(true)
    for (const e of ESCENAS) expect(fs.existsSync(pub(`que-ves/escenas/${e}.webp`)), e).toBe(true)
    expect(new Set(VOCAB.map(v => v.id)).size).toBe(VOCAB.length)
  })

  it('preguntas de lámina: ids únicos, respuesta distinta de las falsas y construible', () => {
    expect(new Set(PREGUNTAS_ESCENA.map(p => p.id)).size).toBe(PREGUNTAS_ESCENA.length)
    for (const p of PREGUNTAS_ESCENA) {
      expect(ESCENAS).toContain(p.escena)
      expect(['facil', 'medio', 'dificil']).toContain(p.nivel)
      expect(p.falsas.map(x => x.toLowerCase())).not.toContain(p.respuesta.toLowerCase())
      for (const l of ['es', 'en', 'ca']) expect(p.nota[l].length, p.id).toBeGreaterThan(5)
      if (p.pregunta.includes('___')) expect(p.pregunta.split('___')).toHaveLength(2)
    }
  })

  it('cada ronda generada se puede acertar con su respuesta y falla con otra', () => {
    for (const nivel of Object.keys(MECANICAS)) {
      const bolsa = nuevaBolsaQV()
      for (let k = 0; k < 400; k++) {
        const r = genMision(nivel, { bolsa })
        expect(enunciadoMision(r)).not.toMatch(/undefined|null/)
        if (r.mecanica === 'observe') {
          const buena = r.modo === 'hueco' ? [r.respuesta] : r.respuesta.toLowerCase().split(' ')
          for (const w of buena) expect(r.fichas.map(f => f.toLowerCase())).toContain(w.toLowerCase())
          expect(esCorrectaMision(r, buena)).toBe(true)
          expect(esCorrectaMision(r, [...buena].reverse().concat('x'))).toBe(false)
        }
        if (r.mecanica === 'find') {
          expect(r.opciones).toContain(r.objetivo)
          const vs = r.opciones.map(vocab)
          expect(new Set(vs.map(v => v.grupo)).size).toBe(vs.length) // nada casi igual
          expect(new Set(vs.map(v => v.word)).size).toBe(vs.length)
          expect(r.opciones).toHaveLength(nivel === 'facil' ? 4 : 6)
          expect(esCorrectaMision(r, r.objetivo)).toBe(true)
        }
        if (r.mecanica === 'count') {
          const buenas = r.celdas.map((c, i) => (c === r.objetivo ? i : -1)).filter(i => i >= 0)
          expect(buenas.length).toBe(r.n)
          expect(r.n).toBeGreaterThanOrEqual(nivel === 'dificil' ? 0 : 1)
          expect(r.n).toBeLessThanOrEqual(5)
          // el ruido nunca es del mismo grupo que lo que se cuenta
          for (const c of r.celdas) if (c && c !== r.objetivo) expect(vocab(c).grupo).not.toBe(vocab(r.objetivo).grupo)
          expect(esCorrectaMision(r, buenas)).toBe(true)
          expect(esCorrectaMision(r, [...buenas, r.celdas.findIndex(c => c && c !== r.objetivo)])).toBe(false)
        }
        if (r.mecanica === 'position') {
          expect(MUEBLES).toContain(r.mueble); expect(OBJETOS_POS).toContain(r.objeto)
          expect(esCorrectaMision(r, r.sitio)).toBe(true)
          expect(esCorrectaMision(r, 'in')).toBe(false)
        }
        for (const l of ['es', 'en', 'ca']) if (r.mecanica !== 'grammar') expect(notaMision(r, l).length).toBeGreaterThan(5)
      }
    }
  })

  it('variedad: 1000 partidas de 10 rondas por nivel', () => {
    for (const nivel of Object.keys(MECANICAS)) {
      let minDistintas = 99, maxRacha = 0
      for (let p = 0; p < 1000; p++) {
        const bolsa = nuevaBolsaQV(); const mecs = []; const escenas = []
        for (let k = 0; k < 10; k++) {
          const r = genMision(nivel, { bolsa })
          mecs.push(r.mecanica)
          if (r.mecanica === 'observe') {
            expect(escenas.slice(-3), 'lámina repetida demasiado pronto').not.toContain(r.escena)
            escenas.push(r.escena)
          }
        }
        minDistintas = Math.min(minDistintas, new Set(mecs).size)
        let racha = 1
        for (let k = 1; k < mecs.length; k++) { racha = mecs[k] === mecs[k - 1] ? racha + 1 : 1; maxRacha = Math.max(maxRacha, racha) }
      }
      expect(minDistintas, nivel).toBeGreaterThanOrEqual(4)
      expect(maxRacha, nivel).toBeLessThanOrEqual(1)
    }
  })

  it('desde un tema de gramática solo salen frases de ese tema', () => {
    for (const tema of TEMAS) for (let k = 0; k < 30; k++) {
      const r = genMision('medio', { tema })
      expect(r.mecanica).toBe('grammar'); expect(r.tema).toBe(tema)
    }
  })

  it('frases de contar: singular, plural, ninguno y plurales raros', () => {
    expect(fraseCuenta({ objetivo: 'sheep', n: 3 })).toBe('There are three sheep.')
    expect(fraseCuenta({ objetivo: 'apple', n: 1 })).toBe('There is one apple.')
    expect(fraseCuenta({ objetivo: 'butterfly', n: 0 })).toBe("There aren't any butterflies.")
    for (const v of CONTABLES) expect(v.pl).toBeTruthy()
  })
})

it('la habitación tiene dibujado cada mueble y cada objeto', () => {
  for (const mueble of MUEBLES) for (const objeto of OBJETOS_POS) for (const objetoEn of ['arriba', 'abajo', 'izq', 'der']) {
    const svg = renderToStaticMarkup(createElement(Habitacion, { mueble, objeto, objetoEn }))
    expect(svg.split('data-tipo="objeto"')[1].length, `${objeto} ${mueble}`).toBeGreaterThan(400)
  }
})
