import { describe, it, expect } from 'vitest'
import { SUBJECT_DEFS } from '../statsAggregation'
import { DIBUJOS_MATERIA } from '../../components/IconosMateria'

describe('iconos de materia', () => {
  it('cada materia tiene su icono dibujado', () => {
    expect(SUBJECT_DEFS.filter(s => !DIBUJOS_MATERIA[s.id]).map(s => s.id)).toEqual([])
  })
})
