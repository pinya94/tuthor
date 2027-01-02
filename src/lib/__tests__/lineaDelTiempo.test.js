import { describe, it, expect } from 'vitest'
import { EVENTOS_HISTORIA, getCorrectPos, sortEventos, eventosToPreguntas, TAMBIEN_VALE } from '../../data/historiaEvents'

const e = id => EVENTOS_HISTORIA.find(x => x.id === id)
const acepta = (carta, linea) => [...Array(linea.length + 1).keys()].filter(i => getCorrectPos(carta, linea, i) === i)

describe('Línea del Tiempo: dónde va cada carta', () => {
  it('dos hechos del mismo año sin mes: valen los dos lados', () => {
    // Newton nace y Rembrandt pinta «La ronda de noche», los dos en 1642
    expect(acepta(e('mod_24'), [e('mod_08'), e('mod_27'), e('mod_09')])).toEqual([1, 2])
    expect(acepta(e('mod_27'), [e('mod_08'), e('mod_24'), e('mod_09')])).toEqual([1, 2])
  })
  it('con mes solo vale su sitio', () => {
    // Jarama (febrero), Guernica (abril) y los Hechos de Mayo de 1937
    expect(acepta(e('gce_05'), [e('gce_13'), e('gce_11')])).toEqual([1])
    expect(acepta(e('wwii_06'), [e('wwii_13'), e('wwii_14')])).toEqual([1])
  })
  it('sin decirle el hueco elegido, da uno de los buenos', () => {
    expect(getCorrectPos(e('mod_24'), [e('mod_08'), e('mod_27'), e('mod_09')])).toBe(2)
    expect(getCorrectPos(e('mod_08'), [e('mod_24')])).toBe(0)
  })
  it('en cada tema se puede colocar toda la línea sin un solo fallo', () => {
    for (const tema of new Set(EVENTOS_HISTORIA.map(x => x.categoria))) {
      const suyos = EVENTOS_HISTORIA.filter(x => x.categoria === tema)
      let linea = [suyos[0]]
      for (const carta of [...suyos.slice(1)].sort((a, b) => (a.id < b.id ? 1 : -1))) {
        const sitio = getCorrectPos(carta, linea)
        expect(acepta(carta, linea), carta.id).toContain(sitio)
        linea = [...linea.slice(0, sitio), carta, ...linea.slice(sitio)]
      }
      expect(linea.map(x => x.año), tema).toEqual(sortEventos(suyos).map(x => x.año))
    }
  })
})

describe('Pregunta del día sacada de la Historia', () => {
  const P = eventosToPreguntas(EVENTOS_HISTORIA)
  it('cuatro años distintos, de menor a mayor y ninguno por llegar', () => {
    for (const p of P) {
      expect(new Set(p.opciones).size, p.id).toBe(4)
      for (const l of ['', 'En', 'Ca']) expect(p['opciones' + l], p.id).toContain(p['correcta' + l])
      const años = p.opciones.map(o => { const n = +o.replace(/[^\d]/g, ''); return /a\. C\./.test(o) ? -n : n })
      expect(años, p.id).toEqual([...años].sort((a, b) => a - b))
      expect(Math.max(...años), p.id).toBeLessThanOrEqual(new Date().getFullYear())
    }
  })
  it('no da por malo un año en el que también estaba pasando', () => {
    // La Peste Negra duró hasta 1353 y el Cisma de Occidente hasta 1417
    for (const [id, [desde, hasta]] of Object.entries(TAMBIEN_VALE)) {
      expect(e(id), id).toBeTruthy()
      expect(e(id).año >= desde && e(id).año <= hasta, id).toBe(true)
      const p = P.find(x => x.id === `auto_${id}`)
      const malas = p.opciones.filter(o => o !== p.correcta).map(o => { const n = +o.replace(/[^\d]/g, ''); return /a\. C\./.test(o) ? -n : n })
      expect(malas.filter(a => a >= desde && a <= hasta), id).toEqual([])
    }
  })
  it('la buena no cae siempre en el mismo sitio', () => {
    const cuenta = [0, 0, 0, 0]
    for (const p of P) cuenta[p.opciones.indexOf(p.correcta)]++
    for (const c of cuenta) expect(c / P.length).toBeGreaterThan(0.1)
  })
})
