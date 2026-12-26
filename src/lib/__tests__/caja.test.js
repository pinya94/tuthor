// Caja sorpresa: el premio es fijo por persona, sale con las probabilidades que
// se anuncian, no se repite y nunca es un mítico.
import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { PROBABILIDADES, PREMIOS, premioDe, claveDe, premioDeClave, textoProbabilidades } from '../caja'
import { RAREZAS, CATEGORIAS, rarezaDe } from '../../data/cosmetics'

const uid = i => 'u' + i.toString(36) + 'Zk' + (i * 7919).toString(36) + 'q'

describe('caja sorpresa', () => {
  it('a cada persona le toca siempre lo mismo', () => {
    for (let i = 0; i < 300; i++) expect(premioDe(uid(i))).toBe(premioDe(uid(i)))
    expect(premioDe(null)).toBeNull()
  })

  it('las probabilidades suman 100 y son las que salen de verdad', () => {
    expect(Object.values(PROBABILIDADES).reduce((a, b) => a + b, 0)).toBe(100)
    const n = 30000, salen = {}
    for (let i = 0; i < n; i++) { const r = premioDe(uid(i)).rareza; salen[r] = (salen[r] ?? 0) + 1 }
    for (const [r, p] of Object.entries(PROBABILIDADES)) expect(Math.abs((salen[r] / n) * 100 - p), r).toBeLessThan(1)
  })

  it('puede salir cualquier premio, y ninguno es de los de empezar (0 a 500) ni mítico', () => {
    const vistos = new Set()
    for (let i = 0; i < 30000; i++) vistos.add(claveDe(premioDe(uid(i))))
    expect(vistos.size).toBe(PREMIOS.length)
    for (const p of PREMIOS) { expect(p.it.price).toBeGreaterThan(500); expect(p.rareza).not.toBe('mitico') }
  })

  it('no da algo que ya se tiene; si se tiene todo, no da nada', () => {
    for (let i = 0; i < 200; i++) {
      const primero = premioDe(uid(i))
      const otro = premioDe(uid(i), p => p === primero)
      expect(otro).not.toBe(primero)
      expect(otro.rareza).toBe(primero.rareza) // de la misma rareza mientras queden
    }
    expect(premioDe('x', p => p.rareza !== 'legendario').rareza).toBe('legendario')
    expect(premioDe('x', () => true)).toBeNull()
  })

  it('la clave que se guarda vuelve al mismo premio', () => {
    for (const p of PREMIOS) expect(premioDeClave(claveDe(p))).toBe(p)
    expect(premioDeClave('avatares:no-existe')).toBeNull()
  })

  it('el texto de las probabilidades sale en los tres idiomas', () => {
    expect(textoProbabilidades(o => o.es)).toBe('60 % básico · 30 % raro · 10 % legendario')
    expect(textoProbabilidades(o => o.en)).toBe('60% basic · 30% rare · 10% legendary')
    expect(textoProbabilidades(o => o.ca)).toBe('60 % bàsic · 30 % rar · 10 % llegendari')
  })
})

// Al acabar una partida, las monedas tapan la pantalla un momento y la caja se ve
// debajo. Playwright no lo pilla: su click() espera a que el botón esté libre.
it('la caja y «Regístrate» se abren al primer toque aunque estén las monedas delante', () => {
  const lee = f => readFileSync(new URL(`../../components/${f}`, import.meta.url), 'utf8')
  expect(lee('CoinsAnimation.jsx')).toContain("closest('[data-bajo-monedas]')")
  for (const f of ['caja/TarjetaCaja.jsx', 'InvitaRegistro.jsx']) expect(lee(f), f).toContain(' data-bajo-monedas ')
})

describe('rarezas', () => {
  it('cada objeto de la tienda cae en una, con nombre en es, en y ca', () => {
    for (const c of Object.values(CATEGORIAS)) for (const it of c.items) expect(rarezaDe(it), it.id).toBeTruthy()
    for (const r of RAREZAS) for (const l of ['es', 'en', 'ca']) { expect(r.uno[l]).toBeTruthy(); expect(r.varios[l]).toBeTruthy() }
  })
})
