import { describe, it, expect } from 'vitest'
import { crearPartida, avanzarMes, elegirOpcion, mulberry32 } from '../spicyEngine'
import { resumenMes, msLectura } from '../spicyResumen'

// Vive una vida eligiendo al azar; mira(p, r) tras cada mes.
function vive(semilla, mira) {
  const p = crearPartida(semilla), rand = mulberry32(semilla)
  for (;;) {
    const r = avanzarMes(p)
    if (r.fin) return p
    mira(p, r)
    for (let i = 0; r.evento && i < 40; i++) {
      const op = r.evento.opciones[Math.floor(rand() * r.evento.opciones.length)]
      if (!elegirOpcion(p, r.evento, op, r.evento.slider ? 0.5 : undefined)?.rechazo) break
    }
  }
}

describe('Spicy: ritmo y marcador', () => {
  it('avisa de los números rojos una vez por bache, no cada cuatro meses', () => {
    let avisos = 0
    for (let s = 1; s <= 60; s++) {
      let avisado = false
      vive(s, (p, r) => {
        const n = r.logs.filter(l => /Números rojos/.test(l.texto.es)).length
        avisos += n
        if (n) { expect(avisado).toBe(false); avisado = true }
        if (p.dinero >= 0) avisado = false
      })
    }
    expect(avisos).toBeGreaterThan(0)
  })

  it('el neto del mes son los ingresos menos los gastos que se enseñan', () => {
    for (let s = 1; s <= 30; s++) vive(s, p => {
      const r = resumenMes(p)
      const suma = r.gastos.reduce((t, [, v]) => t + v, 0)
      expect(Math.abs(r.ingresos - suma - r.neto)).toBeLessThanOrEqual(4)
    })
  })

  it('las explicaciones largas esperan y las cortas dan tiempo a leerlas', () => {
    expect(msLectura('x'.repeat(131))).toBe(null)
    expect(msLectura('x'.repeat(100))).toBeGreaterThan(6000)
  })
})
