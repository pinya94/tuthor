import { describe, it, expect } from 'vitest'
import { generateBoard, genRound, tableroExamen } from '../numpath'
import { MODOS, GRADOS } from '../mathEngine'
import { topicFormats, formatLevels } from '../topicCatalog'

// Con qué números se llega a una meta yendo solo hacia abajo y a la derecha
function llegadas(grid, r, c, salida, exacta) {
  const res = []
  const anda = (i, j, s) => {
    if (i === r && j === c) { res.push(s); return }
    for (const [y, x] of [[i + 1, j], [i, j + 1]]) {
      if (y > r || x > c) continue
      const { op } = grid[y][x]
      if (exacta && op?.label.startsWith('÷') && s % Number(op.label.slice(1))) continue
      anda(y, x, op ? op.fn(s) : s)
    }
  }
  anda(0, 0, salida)
  return res
}
const metas = grid => grid.flatMap((f, r) => f.flatMap((cel, c) => (cel.isGoal ? [{ r, c, n: cel.target }] : [])))

describe('NumPath: el juego', () => {
  it('a todas las metas se llega con su número', () => {
    for (const ops of [['+', '-'], ['+', '-', '×'], ['+', '-', '×', '÷']]) {
      for (let k = 0; k < 150; k++) {
        const salida = 1 + (k % 20), grid = generateBoard(5, ops, salida)
        const m = metas(grid)
        expect(m).toHaveLength(3)
        for (const { r, c, n } of m) {
          // El camino previsto va hacia la meta; si está más arriba o en el borde, también
          expect(llegadas(grid, r, c, salida), `${ops.join('')} (${r},${c})`).toContain(n)
        }
      }
    }
  })
  it('el tablero del día es el mismo para todos', () => {
    const azar = () => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647 }
    const ver = ({ grid }) => grid.map(f => f.map(c => c.target ?? c.label).join()).join('/')
    expect(ver(genRound(azar()))).toBe(ver(genRound(azar())))
  })
})

describe('NumPath: el examen', () => {
  const temas = Object.keys(MODOS).filter(t => topicFormats('matematicas', t).some(f => f.id === 'numpath'))
  const TOPE = { primaria: 100, eso: 1000, bachillerato: 9999 }

  it('en cada tema y nivel, tres metas que se pueden alcanzar y que hay que pensar', () => {
    expect(temas.length).toBeGreaterThan(5)
    for (const tema of temas) {
      for (const nivel of formatLevels('matematicas', tema, 'numpath')) {
        for (let k = 0; k < 60; k++) {
          const { grid, salida } = tableroExamen(MODOS[tema].ops, nivel)
          const m = metas(grid)
          expect(m).toHaveLength(3)
          for (const { r, c, n } of m) {
            const donde = `${tema} ${nivel}: de ${salida} a ${n}`
            expect(n, donde).toBeGreaterThan(1) // antes, en divisiones, casi todas valían 0
            expect(n, donde).toBeLessThanOrEqual(TOPE[nivel])
            expect(llegadas(grid, r, c, salida, true), donde).toContain(n)
            expect(new Set(llegadas(grid, r, c, salida)).size, donde).toBeGreaterThan(1)
          }
        }
      }
    }
  })

  it('cada nivel, con números más grandes', () => {
    const media = (tema, nivel) => { let s = 0; for (let k = 0; k < 200; k++) s += Math.max(tableroExamen(MODOS[tema].ops, nivel).salida, ...metas(tableroExamen(MODOS[tema].ops, nivel).grid).map(m => m.n)); return s / 200 }
    for (const tema of temas) {
      const [a, b, c] = Object.keys(GRADOS).map(n => media(tema, n))
      expect(a * 2, tema).toBeLessThan(b)
      expect(b * 2, tema).toBeLessThan(c)
    }
  })
})
