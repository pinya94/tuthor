import { describe, it, expect } from 'vitest'
import { ancla, enParrafos, frases, ideaPrincipal, recorta, tituloVisible } from '../lectura'
import { CONTENIDO_TEMA } from '../../data/estudioTemaContenido'
import { FICHAS_ES, FICHAS_EN, FICHAS_CA } from '../../data/infoJuegosFichas'

const junto = a => a.join('').replace(/\s+/g, '')
const L = ['es', 'en', 'ca']

describe('textos troceados para leer en el móvil', () => {
  it('no se pierde ni cambia una letra de los temas ni de las fichas', () => {
    const textos = [
      ...Object.values(CONTENIDO_TEMA).flatMap(c => L.flatMap(l => [...c.resumen[l], ...(c.secciones ?? []).flatMap(s => (s.texto ? s.texto[l] ?? s.texto.es : []))])),
      ...[FICHAS_ES, FICHAS_EN, FICHAS_CA].flatMap(F => Object.values(F).map(f => f.intro)),
    ]
    for (const t of textos) {
      const { idea, resto } = ideaPrincipal(t)
      expect(junto([idea ?? '', ...enParrafos(resto)])).toBe(junto([t]))
      expect(enParrafos(t).every(Boolean)).toBe(true)
    }
  })
  it('no parte abreviaturas', () => {
    expect(frases('La capital es Washington D. C. y está en el este. Es grande.')).toHaveLength(2)
    expect(frases('Roma se fundó en 753 a. C. Después creció.')[0]).toMatch(/^Roma/)
  })
  it('las anclas del índice de cada tema son únicas y no están vacías', () => {
    for (const [tema, c] of Object.entries(CONTENIDO_TEMA)) for (const l of L) {
      const ids = (c.secciones ?? []).map(s => ancla(s.titulo[l] ?? s.titulo.es))
      expect(new Set(ids).size, `${tema} ${l}`).toBe(ids.length)
      expect(ids.every(Boolean), `${tema} ${l}`).toBe(true)
    }
  })
  it('título sin coletillas y descripción sin palabras partidas', () => {
    expect(tituloVisible('Prefijos y sufijos: qué son (con tabla) — resumen y ejercicios')).toBe('Prefijos y sufijos: qué son')
    expect(tituloVisible(undefined)).toBe('')
    expect(recorta('uno dos tres cuatro', 12)).toBe('uno dos…')
  })
})
