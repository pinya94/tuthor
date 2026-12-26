import { describe, it, expect } from 'vitest'
import { genRonda, genPareja, estado, esCorrecta, semilla, NIVELES, MAQUINAS_PAREJA, puntosPareja, nuevoCodigo, codigoValido, nivelDeCodigo, idiomaDeCodigo, schemaQuestion, ESCENAS } from '../maquinaLoca'

const ACTO = { boton: 'press', palanca: 'pull', rueda: 'turn' }

describe('La Máquina Loca', () => {
  it('cada orden se puede cumplir en su máquina y viaja como JSON', () => {
    for (const nivel of Object.keys(NIVELES)) {
      const rand = semilla('prueba-' + nivel)
      for (let i = 0; i < 400; i++) {
        const r = genRonda(nivel, { rand, escena: 'maquina' })
        expect(JSON.parse(JSON.stringify(r))).toEqual(r)
        expect(r.maquina.piezas).toHaveLength(9)
        expect(new Set(r.maquina.piezas.map(p => p.fila * 3 + p.col)).size).toBe(9)
        expect(r.orden.pasos.length).toBeGreaterThan(0)
        for (const p of r.orden.pasos) {
          const pieza = r.maquina.piezas.find(x => x.id === p.id)
          expect(ACTO[pieza.tipo], r.orden.texto).toBe(p.act)
        }
        expect(r.orden.texto).toMatch(/^[A-Z].*\.$/)
        expect(r.orden.texto).not.toMatch(/undefined|null|NaN|  /)
        expect(esCorrecta(r, r.orden.pasos)).toBe(true)
      }
    }
  })

  it('en fácil los botones tienen colores distintos', () => {
    const rand = semilla('facil')
    for (let i = 0; i < 100; i++) {
      const bs = genRonda('facil', { rand, escena: 'maquina' }).maquina.piezas.filter(p => p.tipo === 'boton')
      expect(new Set(bs.map(b => b.color)).size).toBe(4)
    }
  })

  it('cada nombre de botón señala uno solo', () => {
    const rand = semilla('nombres')
    for (const nivel of ['facil', 'medio']) for (let i = 0; i < 300; i++) {
      const r = genRonda(nivel, { rand, escena: 'maquina' })
      const bs = r.maquina.piezas.filter(p => p.tipo === 'boton')
      for (const m of r.orden.texto.matchAll(/the (red|blue|green|yellow|orange|purple)?\s?(round|square|triangle)? button(?! (under|above|next|on|in))/g)) {
        const [, color, forma] = m
        if (!color && !forma) continue
        expect(bs.filter(b => (!color || b.color === color) && (!forma || b.forma === forma)).length, r.orden.texto).toBe(1)
      }
    }
  })

  it('se corrige paso a paso', () => {
    const pasos = [{ id: 1, act: 'press' }, { id: 1, act: 'press' }]
    expect(estado(pasos, [])).toBe('sigue')
    expect(estado(pasos, [pasos[0]])).toBe('sigue')
    expect(estado(pasos, pasos)).toBe('bien')
    expect(estado(pasos, [{ id: 2, act: 'press' }])).toBe('mal')
    expect(estado(pasos, [...pasos, pasos[0]])).toBe('mal')
  })

  it('en pareja los dos móviles sacan lo mismo y solo una regla vale', () => {
    for (let n = 0; n < 60; n++) {
      for (const nivel of Object.keys(NIVELES)) for (let k = 1; k <= MAQUINAS_PAREJA; k++) {
        const codigo = nuevoCodigo(nivel, semilla('c' + n))
        expect(codigoValido(codigo)).toBe(true)
        expect(nivelDeCodigo(codigo)).toBe(nivel)
        const a = genPareja(codigo, k), b = genPareja(codigo, k)
        expect(a).toEqual(b)
        expect(a.clave).toMatch(/^[1-9]\d$/)
        if (a.maquina.escena) continue
        for (const r of a.reglas) {
          expect(r.ramas.filter(x => x.vale)).toHaveLength(1)
          expect(new Set(r.ramas.map(x => JSON.stringify(x.pasos))).size).toBe(r.ramas.length)
          expect(new Set(r.ramas.map(x => x.texto.split(',')[0])).size).toBe(r.ramas.length)
        }
        expect(a.maquina.piezas.filter(p => p.tipo === 'luz' && p.on)).toHaveLength(1)
      }
    }
    expect(codigoValido('AB1D2')).toBe(false)
    expect(codigoValido('ABCD0')).toBe(false)
  })

  it('puntos de pareja con tope', () => {
    expect(puntosPareja(5, 30)).toBe(200)
    expect(puntosPareja(2, 30)).toBe(40)
    expect(puntosPareja(5, 900, 20)).toBe(100)
  })

  it('pregunta para Google', () => {
    // Solo las que nombran la pieza: «el botón de debajo de la pantalla» o «el segundo edificio» no se entienden sin el dibujo.
    for (const nivel of ['medio', 'dificil']) expect(schemaQuestion(genRonda(nivel, { rand: semilla('s'), escena: 'maquina' }), 'es')).toBeNull()
    expect(schemaQuestion(genRonda('facil', { rand: semilla('s'), escena: ESCENAS.find(e => e !== 'maquina') }), 'es')).toBeNull()
    const q = schemaQuestion(genRonda('facil', { rand: semilla('s'), escena: 'maquina' }), 'es')
    expect(q.question).toMatch(/^Sigue la instrucción: /)
    expect(q.correctAnswer).toBeTruthy()
  })
})

// ── La calle y los libros ─────────────────────────────────────────────────
// Un intérprete pequeño de las descripciones: lee «the yellow building with
// three windows» y devuelve qué piezas encajan. Si una orden nombra algo que
// encaja con 0 o con 2 piezas, la orden es ambigua y el test falla.
const NUMS = { one: 1, two: 2, three: 3, four: 4 }
function encajan(piezas, frase) {
  const m = frase.match(/^the (?:(thin|thick) )?(?:(red|blue|green|yellow|orange|purple) )?(building|book)(.*)$/)
  if (!m) return null
  const [, gros, color, tipo, resto] = m
  return piezas.filter(p => {
    if (tipo === 'building' && p.tipo !== 'edificio') return false
    if (tipo === 'book' && p.tipo !== 'libro') return false
    if (color && p.color !== color) return false
    if (gros && p.grosor !== (gros === 'thin' ? 0 : 2)) return false
    if (/with a (flat|pointed) roof/.test(resto) && p.tejado !== resto.match(/with a (flat|pointed) roof|and a (flat|pointed) roof/)[1]) return false
    const pis = resto.match(/(one|two) floors?/); if (pis && p.pisos !== NUMS[pis[1]]) return false
    const ven = resto.match(/(one|two|three|four) windows?/); if (ven && p.ventanas !== NUMS[ven[1]]) return false
    if (/with a bookmark/.test(resto) && !p.marca) return false
    if (/without a bookmark/.test(resto) && p.marca) return false
    return true
  })
}
// Descripciones sueltas dentro de una orden (las que van tras is/opposite/of/…)
const DESC = /the (?:(?:thin|thick) )?(?:(?:red|blue|green|yellow|orange|purple) )?(?:building|book)(?: (?:with|without) (?:a (?:flat|pointed) roof|a bookmark|(?:one|two|three|four) (?:windows?|floors?))(?: and (?:a (?:flat|pointed) roof|(?:one|two|three|four) (?:windows?|floors?)))*)?/g

describe('La Máquina Loca · calle y libros', () => {
  it('cada orden se cumple, y lo que describe es una sola pieza', () => {
    for (const escena of ['calle', 'libros']) for (const nivel of Object.keys(NIVELES)) {
      const rand = semilla(`${escena}-${nivel}`)
      for (let i = 0; i < 400; i++) {
        const r = genRonda(nivel, { rand, escena })
        expect(r.maquina.escena).toBe(escena)
        expect(JSON.parse(JSON.stringify(r))).toEqual(r)
        expect(esCorrecta(r, r.orden.pasos)).toBe(true)
        expect(r.orden.texto).not.toMatch(/undefined|null|NaN|  /)
        for (const p of r.orden.pasos) expect(p.act).toBe('tap')
        // Las descripciones que no dependen de un sitio deben dejar una sola pieza
        const limpio = r.orden.texto.replace(/the building (opposite|to the left of|to the right of|next to|between) /g, 'X ').replace(/the book (under|on top of|between) /g, 'X ')
        for (const d of limpio.match(DESC) ?? []) {
          if (/^the (building|book)$/.test(d)) continue
          const n = encajan(r.maquina.piezas, d)
          expect(n?.length, `${r.orden.texto} → «${d}»`).toBe(1)
        }
      }
    }
  })

  it('en la calle, los nombres de sitio no se repiten en una misma orden', () => {
    const rand = semilla('nombres-calle')
    for (let i = 0; i < 300; i++) {
      const t = genRonda('dificil', { rand, escena: 'calle' }).orden.texto
      const m = t.match(/^The (.+?) is .* and the (.+?) is /)
      if (m) expect(m[1]).not.toBe(m[2])
    }
  })

  it('en pareja salen los tres escenarios y la calle y los libros llevan su orden', () => {
    const vistos = new Set()
    for (let n = 0; n < 40; n++) for (let k = 1; k <= MAQUINAS_PAREJA; k++) {
      const p = genPareja(nuevoCodigo('medio', semilla('p' + n)), k)
      vistos.add(p.maquina.escena ?? 'maquina')
      if (p.maquina.escena) { expect(p.orden.texto).toBeTruthy(); expect(p.pasos).toEqual(p.orden.pasos) }
    }
    expect([...vistos].sort()).toEqual(['calle', 'libros', 'maquina'])
  })
})

// Órdenes en el idioma que se aprende (21-dic): las mismas piezas, otra lengua.
describe('La Máquina Loca en castellano y catalán', () => {
  const INGLES = /\b(the|press|button|building|book|if|then|light|lever|wheel|screen|street|pass|take)\b/i
  it('sin palabras inglesas ni contracciones sin hacer', () => {
    for (const idioma of ['es', 'ca']) for (const escena of ESCENAS) for (const nivel of Object.keys(NIVELES)) {
      const rand = semilla(`${idioma}-${escena}-${nivel}`)
      for (let i = 0; i < 150; i++) {
        const r = genRonda(nivel, { rand, escena, idioma })
        const t = r.orden.texto
        expect(r.idioma).toBe(idioma)
        expect(t, t).not.toMatch(INGLES)
        expect(t, t).not.toMatch(/\b(de|a) el\b|undefined|null|\s{2}/)
        if (idioma === 'ca') expect(t, t).not.toMatch(/\b[Ee]l [aeiouh]|\b[Ll]a [aeo]|\bde [aeiou]/)
        expect(t[0]).toBe(t[0].toUpperCase())
      }
    }
  })
  it('las mismas piezas en los tres idiomas con la misma semilla', () => {
    for (const escena of ESCENAS) for (const nivel of Object.keys(NIVELES)) {
      const [en, es, ca] = ['en', 'es', 'ca'].map(idioma => genRonda(nivel, { rand: semilla(escena + nivel), escena, idioma }))
      expect(es.orden.pasos).toEqual(en.orden.pasos)
      expect(ca.orden.pasos).toEqual(en.orden.pasos)
      expect(en.idioma).toBeUndefined()
    }
  })
  it('el código de pareja lleva el idioma y los de antes siguen en inglés', () => {
    for (const idioma of ['en', 'es', 'ca']) for (const nivel of Object.keys(NIVELES)) {
      const c = nuevoCodigo(nivel, semilla(idioma + nivel), idioma)
      expect(codigoValido(c)).toBe(true)
      expect(nivelDeCodigo(c)).toBe(nivel)
      expect(idiomaDeCodigo(c)).toBe(idioma)
      for (let k = 1; k <= MAQUINAS_PAREJA; k++) {
        const p = genPareja(c, k)
        const textos = p.orden ? [p.orden.texto] : p.reglas.flatMap(r => [r.pregunta, ...r.ramas.map(x => x.texto)])
        if (idioma !== 'en') for (const t of textos) expect(t, t).not.toMatch(INGLES)
      }
    }
    expect(idiomaDeCodigo('ABCD2')).toBe('en')
  })
})
