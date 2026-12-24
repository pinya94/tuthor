import { describe, it, expect } from 'vitest'
import fs from 'node:fs'

const leer = n => fs.readFileSync(new URL(`../../pages/${n}`, import.meta.url), 'utf8')
const paginas = fs.readdirSync(new URL('../../pages/', import.meta.url)).filter(f => f.endsWith('.jsx'))
// Por niveles y vidas (roguelikes), o con dos textos y botón propio
const SIN_BOTON = ['AcercateRoguelike.jsx', 'TuthorTimeRoguelike.jsx', 'CorrigeElTexto.jsx']

describe('terminar la partida sin perder los puntos', () => {
  it('todo juego con cabecera propia y niveles deja terminar', () => {
    const faltan = paginas.filter(f => {
      const t = leer(f)
      return t.includes('<SelectorNivel') && !t.includes('<TerminarPartida') && !t.includes('marcarSalida') && !SIN_BOTON.includes(f)
    })
    expect(faltan).toEqual([])
  })
  it('¿Quién es quién? guarda al llegar al final, no dentro del reloj', () => {
    // Dentro del intervalo `puntos` valía siempre 0 y la partida no se guardaba
    const t = leer('QuienEsQuien.jsx')
    expect(t.match(/saveActivity\(/g)).toHaveLength(1)
    expect(t).toMatch(/if \(fase !== 'fin' \|\| puntos <= 0[\s\S]{0,140}saveActivity\(/)
  })
})
