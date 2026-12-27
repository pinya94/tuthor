// Lo que cada página declara a los buscadores, en su idioma.
import { describe, it, expect } from 'vitest'
import { EXERCISE_SKILLS, skillsFor } from '../../data/exerciseSkills'
import { FICHAS_ES, FICHAS_EN, FICHAS_CA } from '../../data/infoJuegosFichas'
import { SUBJECT_DEFS } from '../statsAggregation'
import { materiaEnIdioma } from '../materiaEnIdioma'

describe('lo que se practica con cada ejercicio', () => {
  it('es lo mismo que dice su ficha, en los tres idiomas', () => {
    // Estuvo desde septiembre hasta diciembre de 2026 sin regenerarse, y en
    // catalán salía en castellano. Se arregla con scripts/gen-exerciseSkills.mjs
    for (const [id, v] of Object.entries(EXERCISE_SKILLS)) {
      for (const [lang, fichas] of [['es', FICHAS_ES], ['en', FICHAS_EN], ['ca', FICHAS_CA]]) {
        expect(v[lang], `${id} (${lang})`).toEqual(fichas[id].beneficios.map(b => b.titulo).filter(Boolean))
      }
    }
    expect(Object.keys(EXERCISE_SKILLS).length).toBeGreaterThan(25)
    expect(skillsFor('no-existe', 'ca')).toBe(undefined)
  })
})

describe('la materia que se declara a los buscadores', () => {
  it('sale en el idioma de la página', () => {
    expect(materiaEnIdioma('Matemáticas', 'en')).toBe('Mathematics')
    expect(materiaEnIdioma('Mathematics', 'ca')).toBe('Matemàtiques')
    expect(materiaEnIdioma('English', 'es')).toBe('Inglés')
    expect(materiaEnIdioma('Lengua castellana', 'es')).toBe('Lengua castellana')
    expect(materiaEnIdioma('Lengua castellana', 'ca')).toBe('Llengua castellana')
    expect(materiaEnIdioma('Fraccions i Decimals', 'ca')).toBe('Fraccions i Decimals')
  })

  it('conoce todas las materias del sitio', () => {
    // «Español» y «Geología y el Universo» son nombres de sección: las páginas
    // declaran «Lengua» y «Geología», o el nombre ya traducido.
    for (const { label } of SUBJECT_DEFS.filter(d => !['lengua', 'geologia'].includes(d.id))) {
      expect(materiaEnIdioma(label.es, 'ca'), label.es).toBe(label.ca)
      expect(materiaEnIdioma(label.es, 'es')).toBe(label.es)
      if (!['matematicas', 'ingles'].some(id => SUBJECT_DEFS.find(d => d.id === id).label === label)) expect(materiaEnIdioma(label.es, 'en')).toBe(label.en)
    }
  })

  it('no queda ninguna página que declare una materia que no sabemos traducir', async () => {
    const fuentes = import.meta.glob(['../../pages/**/*.jsx', '../../components/**/*.jsx'], { query: '?raw', import: 'default' })
    const sin = []
    for (const [ruta, cargar] of Object.entries(fuentes)) {
      for (const [, m] of (await cargar()).matchAll(/subjectSchema="([^"]+)"/g)) if (materiaEnIdioma(m, 'en') === m && m !== 'English language') sin.push(`${ruta.split('/').pop()}: ${m}`)
    }
    expect(sin).toEqual([])
  })
})
