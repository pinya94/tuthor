// Los exámenes prometen «Con explicación» en su portada: aquí se comprueba que
// las cuentas que enseñan son verdad, en los tres idiomas.
import { describe, it, expect } from 'vitest'
import * as reloj from '../reloj'
import * as redondeo from '../redondeo'
import * as escalera from '../escalera'
import * as dinero from '../dinero'
import * as tablas from '../tablas'
import * as romanos from '../romanos'
import * as funciones from '../funciones'
import * as algebra from '../algebra'
import * as ecuaciones from '../ecuaciones'

const IDIOMAS = ['es', 'en', 'ca']
const NIVELES = ['facil', 'medio', 'dificil']
const cada = (gen, prueba, veces = 150) => NIVELES.forEach(n => { for (let i = 0; i < veces; i++) prueba(gen(n), n) })
const numero = s => Number(s.replace(',', '.').replace('−', '-'))
const limpia = t => {
  expect(t).not.toMatch(/undefined|NaN|null|\.\.| {2}/)
  expect(t).toMatch(/\.$/)
}

describe('las explicaciones de los exámenes', () => {
  it('el reloj: cada aguja donde toca', () => {
    for (let hora = 1; hora <= 12; hora++) for (let minuto = 0; minuto < 60; minuto += 5) {
      for (const l of IDIOMAS) limpia(reloj.explicacion({ hora, minuto }, l))
      const t = reloj.explicacion({ hora, minuto }, 'es'), sig = hora % 12 + 1
      if (minuto) expect(t).toContain(`va al ${minuto / 5}: ${minuto / 5} × 5 = ${minuto}.`)
      expect(t).toContain(minuto === 0 ? `justo al ${hora}.` : minuto < 30 ? `pasado el ${hora} y camino del ${sig}.` : minuto === 30 ? `entre el ${hora} y el ${sig}.` : `más cerca del ${sig} que del ${hora}.`)
    }
    expect(reloj.explicacion({ hora: 11, minuto: 5 }, 'ca')).toBe('L’agulla llarga (els minuts) va a l’1: 1 × 5 = 5. La curta (l’hora), passat l’11 i camí del 12.')
  })

  it('el redondeo: la cifra que dice es la que decide', () => cada(redondeo.nuevaRonda, r => {
    for (const l of IDIOMAS) limpia(redondeo.explicacion(r, l))
    const [, cifra] = redondeo.explicacion(r, 'es').match(/: (\d)\. /)
    expect(+cifra >= 5, JSON.stringify(r)).toBe(r.objetivo === r.arriba)
    const s = r.valor.toFixed(2).replace('.', ''), pos = s.length - 1 - (r.p + 1) // la cifra de detrás, contada a mano
    expect(+s[pos], JSON.stringify(r)).toBe(+cifra)
  }))

  it('la escalera: la cuenta sale', () => cada(escalera.nuevaConversion, c => {
    for (const l of IDIOMAS) {
      const t = escalera.explicacion(c, l)
      limpia(t)
      const [, a, op, b, res, u] = t.match(/: ([\d.,]+) ([×÷]) (\d+) = ([\d.,]+) (\w+)\.$/)
      expect(numero(a) * (op === '×' ? +b : 1 / +b)).toBeCloseTo(numero(res), 9)
      expect(u).toBe(c.unidades[c.aIdx])
    }
    expect(escalera.explicacion(c, 'ca')).not.toMatch(/baixan|pujan|pujen/)
  }))

  it('el cambio: las monedas suman lo que se pide, con las menos posibles', () => cada(dinero.nuevaRonda, r => {
    for (const l of IDIOMAS) limpia(dinero.explicacion(r, l))
    const p = dinero.piezasPara(r.objetivo)
    expect(p.reduce((a, d) => a + d.v, 0)).toBe(r.objetivo)
    for (const d of dinero.DENOMINACIONES) expect(p.filter(x => x.v === d.v).length).toBeLessThanOrEqual(2)
  }))

  it('las tablas: los dos lados valen lo mismo', () => cada(tablas.nuevaPregunta, q => {
    for (const l of IDIOMAS) {
      const t = tablas.explicacion(q, l)
      limpia(t)
      for (const eq of t.match(/\d[\d ×÷+=]*\d/g)) {
        const v = eq.split('=').map(x => Function(`return ${x.replace(/×/g, '*').replace(/÷/g, '/')}`)())
        expect(new Set(v).size, t).toBe(1)
      }
      expect(t).toContain(q.tipo === 'div' ? `= ${q.resultado},` : `= ${q.resultado}.`)
    }
  }))

  it('los romanos: las partes suman el número y las restas son de verdad', () => {
    for (let n = 1; n < 4000; n++) {
      const t = romanos.explicacion(n, 'es')
      limpia(t)
      const [, izq, der] = t.match(/^(.+?) → ([IVXLCDM+ ]+)\./)
      expect(der.replace(/[ +]/g, '')).toBe(romanos.aRomano(n))
      const [total, suma] = izq.split(' = ')
      expect(+total).toBe(n)
      if (suma) expect(suma.split(' + ').reduce((a, x) => a + +x, 0)).toBe(n)
      const restas = [...t.matchAll(/([IVXLCDM]{2}) = (\d+) − (\d+)/g)]
      for (const [, r, a, b] of restas) expect(romanos.valorRomano(r)).toBe(a - b)
      expect(restas.length > 0).toBe(/IV|IX|XL|XC|CD|CM/.test(der))
    }
  })

  it('las funciones: lo que dice se cumple en la curva', () => cada(funciones.genRound, r => {
    for (const l of IDIOMAS) limpia(funciones.explicacion(r, l))
    const t = funciones.explicacion(r, 'es')
    expect(numero(t.match(/eje Y en (−?[\d,]+):/)[1])).toBe(funciones.evalFn(r, 0))
    const xv = t.includes('El vértice') ? numero(t.match(/x = (−?[\d,]+), y b/)[1]) : 0
    const [, hacia, cuanto] = t.match(/la y (sube|baja) (\d+)/)
    expect(funciones.evalFn(r, xv + 1) - funciones.evalFn(r, xv)).toBeCloseTo(+cuanto * (hacia === 'sube' ? 1 : -1), 9)
  }))

  it('las ecuaciones: cada paso tiene la misma solución', () => cada(algebra.genRound, r => {
    const p = algebra.pasos(r)
    expect(p.length).toBeGreaterThan(1)
    expect(p.at(-1)).toBe(`x = ${algebra.num(r.solution)}`)
    for (const eq of p) {
      const [izq, der] = eq.split(' = ').map(lado => Function('x', `return ${lado.replace(/−/g, '-').replace(/(\d)x/g, '$1*x')}`)(r.solution))
      expect(izq, p.join(' → ')).toBe(der)
    }
  }))

  it('las reacciones: la ecuación ajustada tiene los mismos átomos a los dos lados', () => {
    const cuenta = lado => {
      const total = {}
      for (const e of lado.replace(/[₀-₉]/g, d => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).split(' + ')) {
        const [, n, f] = e.match(/^(?:(\d+) )?(.+)$/)
        for (const [el, k] of Object.entries(ecuaciones.parseFormula(f))) total[el] = (total[el] ?? 0) + k * (n ? +n : 1)
      }
      return total
    }
    for (const r of ecuaciones.allRounds()) {
      const [a, b] = ecuaciones.ecuacionAjustada(r).split(' → ')
      expect(cuenta(a), ecuaciones.ecuacionAjustada(r)).toEqual(cuenta(b))
    }
  })
})
