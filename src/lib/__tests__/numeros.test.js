import { describe, it, expect } from 'vitest'
import { miles, decimal, textoAno } from '../numeros'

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

describe('textoAno', () => {
  it('escribe los años de antes de Cristo como en cada idioma, no con un menos', () => {
    expect(['es', 'en', 'ca'].map(l => textoAno(-753, l))).toEqual(['753 a. C.', '753 BC', '753 aC'])
    expect(textoAno(476, 'es')).toBe('476')
  })
  it('el separador de miles, solo en los de la Prehistoria: un año no lo lleva', () => {
    expect(textoAno(-40000, 'es')).toBe('40.000 a. C.')
    expect(textoAno(-40000, 'en')).toBe('40,000 BC')
    expect(textoAno(-3000, 'es')).toBe('3000 a. C.')
    expect(textoAno(1492, 'es')).toBe('1492')
  })
})
