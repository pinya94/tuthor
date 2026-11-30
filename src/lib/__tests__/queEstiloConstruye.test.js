// «Construye el edificio» (¿Qué estilo es?): las piezas buenas son rasgos del
// estilo y ninguna trampa es algo que un libro aceptaría para ese estilo.
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import { TIENE_ICONO } from '../../components/queEstilo/IconoPieza'
import { NIVELES, ESTILOS, PIEZAS, N_BUENAS, genConstruye, genJuego, esCorrecta, ideConstruye, enunciado, explicacion, nombrePieza, fotoEdificio } from '../queEstilo'

function semilla(s) { return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646 }
const L = ['es', 'en', 'ca']

describe('¿Qué estilo es? · construye', () => {
  it('cada pieza vale en los estilos de los que es típica y tiene foto si la declara', () => {
    for (const [k, p] of Object.entries(PIEZAS)) {
      for (const e of p.de) expect(p.vale, k).toContain(e)
      for (const e of p.vale) expect(ESTILOS, k).toContain(e)
      if (p.foto) expect(fs.existsSync(`public/que-estilo/${p.foto}.webp`), p.foto).toBe(true)
      else expect(TIENE_ICONO(k), `icono de ${k}`).toBe(true)
      for (const l of L) expect(nombrePieza(k, l).length, `${k} ${l}`).toBeGreaterThan(2)
    }
  })

  it(`todos los estilos tienen al menos ${N_BUENAS} piezas típicas`, () => {
    for (const e of ESTILOS) expect(Object.values(PIEZAS).filter(p => p.de.includes(e)).length, e).toBeGreaterThanOrEqual(N_BUENAS)
  })

  for (const nivel of Object.keys(NIVELES)) {
    it(`${nivel}: buenas típicas, trampas que no valen, edificio con dibujo`, () => {
      const rand = semilla(nivel.length * 97)
      for (let i = 0; i < 300; i++) {
        const r = genConstruye(nivel, { rand })
        expect(r.buenas).toHaveLength(N_BUENAS)
        expect(new Set(r.piezas).size).toBe(r.piezas.length)
        for (const k of r.buenas) expect(PIEZAS[k].de).toContain(r.estilo)
        for (const k of r.piezas.filter(x => !r.buenas.includes(x))) expect(PIEZAS[k].vale, `${k} en ${r.estilo}`).not.toContain(r.estilo)
        expect(r.piezas.length).toBe(nivel === 'dificil' ? 7 : 6)
        expect(esCorrecta(r, ideConstruye([...r.buenas].reverse()))).toBe(true)
        expect(esCorrecta(r, ideConstruye(r.piezas.filter(x => !r.buenas.includes(x)).slice(0, N_BUENAS)))).toBe(false)
        expect(fs.existsSync(`public/que-estilo/${fotoEdificio(r)}.webp`), fotoEdificio(r)).toBe(true)
        for (const l of L) { expect(enunciado(r, l)).toBeTruthy(); expect(explicacion(r, l).length).toBeGreaterThan(20) }
      }
    })
  }

  it('el juego mezcla fotos y construir, nunca dos de construir seguidas', () => {
    const rand = semilla(5)
    let ant = null, construye = 0
    for (let i = 0; i < 200; i++) {
      const r = genJuego('medio', { rand, evitar: ant?.clave })
      if (r.mecanica === 'construye') { construye++; expect(ant?.mecanica).not.toBe('construye') }
      else expect(r.mecanica).toBe('elige')
      ant = r
    }
    expect(construye).toBeGreaterThan(30)
    expect(construye).toBeLessThan(110)
  })
})
