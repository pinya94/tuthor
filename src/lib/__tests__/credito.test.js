import { describe, it, expect } from 'vitest'
import { creditoEn } from '../credito'
import { FOTOS } from '../../data/epocasHistoricas'
import { PREPARACIONES } from '../../data/preparaciones'

const CREDITOS = [...FOTOS, ...PREPARACIONES].map(x => x.credito)

describe('créditos de las fotos', () => {
  it('en inglés y en catalán no queda nada en castellano', () => {
    expect(CREDITOS.length).toBeGreaterThan(30)
    for (const c of CREDITOS) for (const l of ['en', 'ca']) {
      expect(creditoEn(c, l), c).not.toMatch(/dominio|hacia|EE\. UU\.|Fotógrafo|Fotografía|Museo|Archivo |Marina de EE|Guardia|Hermanos|Palacio|publicada en dominio|retoque|edición| a\. C\.| d\. C\.|usuario/)
      if (l === 'en') expect(creditoEn(c, l).replace(/Juan de Flandes|nationale de France/, ''), c).not.toMatch(/ (de|del|en|y|por|obra) /)
    }
  })
  it('en castellano, tal cual', () => {
    for (const c of CREDITOS) expect(creditoEn(c, 'es')).toBe(c)
  })
})
