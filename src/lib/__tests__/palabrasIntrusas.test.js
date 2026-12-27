import { describe, it, expect } from 'vitest'
import { PREGUNTAS } from '../../data/palabrasIntrusas'

const todas = Object.entries(PREGUNTAS).flatMap(([lang, niveles]) => Object.entries(niveles).flatMap(([nivel, qs]) => qs.map(q => [`${lang} ${nivel}: ${q.w.join(', ')}`, lang, q])))

describe('El Intruso', () => {
  it('cada ronda tiene cuatro palabras distintas y el intruso es una de ellas', () => {
    for (const [id, , q] of todas) {
      expect(new Set(q.w).size, id).toBe(4)
      expect(q.w, id).toContain(q.o)
      expect(q.c && q.e, id).toBeTruthy()
    }
  })
  // Llegó a publicarse «coet... actually let me fix»
  it('las explicaciones no llevan notas de borrador', () => {
    for (const [id, lang, q] of todas) {
      expect(q.e, id).not.toMatch(/actually|let me|TODO|FIXME|\.\.\. ?[a-z]/)
      if (lang !== 'en') expect(q.e, id).not.toMatch(/\b(the|is|are|and)\b/)
    }
  })
  it('la explicación habla del intruso', () => {
    const plano = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    for (const [id, , q] of todas) expect(q.o.split(' ').some(p => plano(q.e).includes(plano(p).replace(/[^a-zñç·]/g, ''))), id).toBe(true)
  })
  it('en catalán, dieresis solo donde la hay de verdad', () => {
    for (const nivel of Object.values(PREGUNTAS.ca)) for (const q of nivel) if (q.c.includes('dièresi')) {
      for (const w of q.w) expect(/[ïü]/.test(w), w).toBe(w !== q.o)
    }
  })
})
