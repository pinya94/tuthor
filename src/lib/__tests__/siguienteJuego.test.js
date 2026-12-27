import { describe, it, expect } from 'vitest'
import { GAMES } from '../games'
import { cursosDe } from '../../data/cursosDeJuego'
import { parecidoDeCurso, porCurso, siguienteJuego } from '../siguienteJuego'
import { similares } from '../../components/PieJuego'
import { slugDeRuta } from '../../components/arte'

const slugs = [...new Set(Object.values(GAMES).map(g => slugDeRuta(g.route)).filter(s => s && cursosDe(s).length))]

describe('«¿Otra partida? Prueba…»', () => {
  it('un juego de Primaria no propone uno que solo es de ESO o Bachillerato, si hay otros', () => {
    for (const slug of slugs) for (const lang of ['es', 'en', 'ca']) {
      const lista = similares(slug, lang)
      const delCurso = lista.filter(j => parecidoDeCurso(slug, j.slug) >= 0.5).length
      for (let dia = 0; dia < 40; dia++) {
        const j = siguienteJuego(slug, lista, { dia })
        if (!lista.length) { expect(j).toBeNull(); continue }
        expect(j.slug).not.toBe(slug)
        if (delCurso >= 3) expect(parecidoDeCurso(slug, j.slug), `${slug} → ${j.slug}`).toBeGreaterThanOrEqual(0.5)
      }
    }
  })

  it('no todos los juegos de una materia proponen el mismo, y cambia de un día a otro', () => {
    const mates = slugs.filter(s => similares(s, 'es').length > 10 && Object.values(GAMES).some(g => slugDeRuta(g.route) === s && g.subject === 'matematicas'))
    const hoy = mates.map(s => siguienteJuego(s, similares(s, 'es'), { dia: 5 }).slug)
    expect(new Set(hoy).size).toBeGreaterThan(5)
    expect(siguienteJuego('reparte-pastel', similares('reparte-pastel', 'es'), { dia: 5 }).slug)
      .not.toBe(siguienteJuego('reparte-pastel', similares('reparte-pastel', 'es'), { dia: 6 }).slug)
  })

  it('no repite los jugados en la visita mientras queden otros', () => {
    const lista = similares('reparte-pastel', 'es'), jugados = new Set(['reparte-pastel'])
    for (let i = 0; i < 6; i++) {
      const j = siguienteJuego('reparte-pastel', lista, { dia: 3, jugados })
      expect(jugados.has(j.slug)).toBe(false)
      jugados.add(j.slug)
    }
    expect(siguienteJuego('reparte-pastel', lista, { jugados: new Set(lista.map(j => j.slug)) })).toBeTruthy()
  })

  it('ordena por curso sin perder ninguno', () => {
    const lista = similares('tablas-multiplicar', 'es')
    expect(porCurso('tablas-multiplicar', lista).map(j => j.slug).sort()).toEqual(lista.map(j => j.slug).sort())
    expect(cursosDe(lista[0].slug)).toContain('primaria')
  })
})
