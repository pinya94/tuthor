import { describe, it, expect } from 'vitest'
import { miles, decimal } from '../numeros'

describe('miles', () => {
  it('pone el separador también en las cifras de cuatro números (la tienda mezclaba «3000» y «35.000»)', () => {
    expect(miles(3000, 'es')).toBe('3.000')
    expect(miles(3000, 'ca')).toBe('3.000')
    expect(miles(35000, 'es')).toBe('35.000')
    expect(miles(3000, 'en')).toBe('3,000')
  })
  it('no toca las cortas ni falla sin dato', () => {
    expect(miles(0, 'es')).toBe('0')
    expect(miles(900, 'es')).toBe('900')
  })
})

describe('decimal', () => {
  it('escribe la nota con la coma o el punto de cada idioma', () => {
    expect([7.5, 10, 0, 6.25].map(n => decimal(n, 'es'))).toEqual(['7,5', '10', '0', '6,25'])
    expect(decimal(7.5, 'ca')).toBe('7,5')
    expect(decimal(7.5, 'en')).toBe('7.5')
  })
})
