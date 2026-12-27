// Las preguntas de ejemplo que salen en la página de cada examen (y en sus
// datos para Google) salen de schemaQuestion: se leen sin el dibujo delante,
// así que tienen que entenderse solas. La revisión del 26-dic-2026 encontró
// «tramo undefined», «Figura: ?» y «de el diámetro».
import { describe, it, expect } from 'vitest'

const modulos = Object.fromEntries(Object.entries(import.meta.glob('../*.js', { eager: true }))
  .map(([ruta, m]) => [ruta.slice(3, -3), m])
  .filter(([, m]) => typeof m.schemaQuestion === 'function' && (m.genRound || m.genRonda)))
// Describir su dibujo con palabras ya daría la respuesta: no llevan ejemplos a propósito.
const SIN_EJEMPLOS = ['mideVerso', 'queEstilo']

const ROTO = /undefined|\bNaN\b(?!O)|\[object|\bnull\b/
const QUIMICA = ['queEnlace', 'formulacion'] // ahí «NaN» es una fórmula: sodio y nitrógeno
const SUELTO = {
  es: / (de|a) el [a-záéíóúñ]|\.\.(?!\.)|: \?\.| {2}|[¿?]\.$/,
  en: /\.\.(?!\.)|: \?\.| {2}/,
  ca: / (de|a|per) el [a-zàèéíòóú]|\.\.(?!\.)|: \?\.| {2}/,
}

describe('Preguntas de ejemplo de los exámenes', () => {
  it('hay módulos que comprobar', () => { expect(Object.keys(modulos).length).toBeGreaterThan(60) })

  for (const [nombre, m] of Object.entries(modulos)) {
    it(nombre, () => {
      const gen = m.genRound ?? m.genRonda
      const niveles = Object.keys(m.NIVELES ?? { facil: 1, medio: 1, dificil: 1 })
      let buenas = 0
      for (const nivel of niveles) for (let i = 0; i < 60; i++) {
        const r = gen(nivel)
        for (const l of ['es', 'en', 'ca']) {
          const q = m.schemaQuestion(r, l)
          if (!q) continue
          buenas++
          for (const t of [q.question, q.correctAnswer, ...(q.wrongAnswers ?? [])]) {
            expect(QUIMICA.includes(nombre) ? String(t).replace(/NaN/g, '') : String(t), `${nombre} ${nivel} ${l}`).not.toMatch(ROTO)
            expect(String(t).trim(), `${nombre} ${nivel} ${l}`).not.toBe('')
          }
          expect(q.question, `${nombre} ${nivel} ${l}`).not.toMatch(SUELTO[l])
          expect(q.wrongAnswers ?? [], `${nombre} ${nivel} ${l}: ${q.question}`).not.toContain(q.correctAnswer)
        }
      }
      if (SIN_EJEMPLOS.includes(nombre)) expect(buenas).toBe(0)
      else expect(buenas, `${nombre}: ningún ejemplo`).toBeGreaterThan(0)
    })
  }
})
