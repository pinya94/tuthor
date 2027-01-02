import { describe, it, expect } from 'vitest'
import {
  MECANICAS, genMisionMeteo, nuevaBolsaMeteo, esCorrectaMeteo, respuestaBuenaMeteo, enunciadoMeteo, explicacionMeteo,
  nivelAviso, ALERTAS, REGLAS_EXCURSION, FRANJAS,
} from '../meteoMisiones'
import { genRonda as genRondaClasica, explicacion as explicacionClasica, textoOpcion } from '../elTiempo'
import { CIUDADES, proyecta, viento, genCampo, isobaras, sensacionViento, VISTA, presion } from '../meteo'
import PROVINCIAS from '../../data/puzleMapa/provincias.js'

function semilla(s) { return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646 }

describe('El Tiempo 2.0 · motor', () => {
  it('la proyección coincide con el mapa de provincias (cada capital cae en su provincia)', () => {
    // Madrid en el centro del mapa y cada ciudad cerca del centro de su provincia
    const [mx, my] = proyecta(-3.7038, 40.4168)
    expect(Math.abs(mx - 413)).toBeLessThan(2); expect(Math.abs(my - 253)).toBeLessThan(2)
    for (const c of CIUDADES) {
      const p = PROVINCIAS.find(x => x.id === c.prov)
      expect(p, c.id).toBeTruthy()
      expect(Math.hypot(p.cx - c.xy[0], p.cy - c.xy[1]), c.id).toBeLessThan(60)
    }
  })

  it('viento: gira al revés de las agujas del reloj alrededor de la borrasca (hemisferio norte)', () => {
    const campo = { centros: [{ tipo: 'B', x: 400, y: 300, dp: -20, sx: 150, sy: 150, ang: 0 }] }
    // Al este de la borrasca sopla hacia el norte (y de pantalla hacia arriba)
    const este = viento(campo, 480, 300)
    expect(este.vy).toBeLessThan(0); expect(Math.abs(este.vx)).toBeLessThan(1e-6)
    // Al sur, hacia el este
    const sur = viento(campo, 400, 380)
    expect(sur.vx).toBeGreaterThan(0)
    // Más juntas las isobaras (más cerca del centro) = más viento
    expect(viento(campo, 520, 300).kmh).toBeLessThan(viento(campo, 440, 300).kmh + 50)
  })

  it('isobaras: cada nivel es múltiplo de 4 y pasa por puntos con esa presión', () => {
    const rand = semilla(3)
    const campo = genCampo(rand, { borrascas: 1, anticiclones: 1 })
    const iso = isobaras(campo)
    expect(iso.length).toBeGreaterThan(2)
    for (const { nivel, d } of iso.slice(0, 3)) {
      expect(nivel % 4).toBe(0)
      const [, x, y] = d.match(/M([\d.-]+) ([\d.-]+)/).map(Number)
      expect(Math.abs(presion(campo, x, y) - nivel)).toBeLessThan(0.6)
    }
  })

  it('sensación térmica: índice de enfriamiento por viento real, sin restar 4 a ciegas', () => {
    expect(sensacionViento(8, 40)).toBe(3)
    expect(sensacionViento(-2, 30)).toBe(-9)
    expect(sensacionViento(12, 40)).toBe(12) // por encima de 10 °C no se aplica
    expect(sensacionViento(5, 3)).toBe(5)
  })
})

describe('El Tiempo 2.0 · misiones', () => {
  for (const nivel of Object.keys(MECANICAS)) {
    it(`${nivel}: 300 misiones correctas, con textos y respuesta única`, () => {
      const rand = semilla(nivel.length * 101)
      const bolsa = nuevaBolsaMeteo()
      let prev = null
      for (let i = 0; i < 300; i++) {
        const r = genMisionMeteo(nivel, { rand, bolsa })
        expect(MECANICAS[nivel]).toContain(r.tipo)
        expect(r.tipo).not.toBe(prev); prev = r.tipo
        expect(esCorrectaMeteo(r, respuestaBuenaMeteo(r)), r.tipo).toBe(true)
        for (const l of ['es', 'en', 'ca']) {
          const t = enunciadoMeteo(r, l) + explicacionMeteo(r, l)
          expect(t, `${r.tipo} ${l}`).not.toMatch(/undefined|NaN/)
        }
        const d = r.datos
        if (r.tipo === 'presenta') expect(new Set(d.parte.map(p => p.cielo)).size).toBe(4)
        if (r.tipo === 'alertas') {
          const A = ALERTAS[d.fen]
          for (const p of d.provincias) for (const u of A.umbrales) expect(Math.abs(p.valor - u)).toBeGreaterThanOrEqual(1)
          expect(new Set(d.provincias.map(p => nivelAviso(d.fen, p.valor))).size).toBeGreaterThanOrEqual(3)
          expect(esCorrectaMeteo(r, {})).toBe(false)
        }
        if (r.tipo === 'excursion') {
          // Solo una casilla cumple las tres reglas
          let validas = 0
          d.tabla.forEach(f => f.forEach(c => { if (c.lluvia < REGLAS_EXCURSION.lluviaMax && c.viento < REGLAS_EXCURSION.vientoMax && c.temp >= REGLAS_EXCURSION.tMin && c.temp <= REGLAS_EXCURSION.tMax) validas++ }))
          expect(validas).toBe(1)
          expect(d.tabla[0]).toHaveLength(FRANJAS.length)
        }
        if (r.tipo === 'viento') {
          const orden = [...d.kmh].sort((a, b) => b - a)
          expect(orden[0]).toBeGreaterThanOrEqual(orden[1] * 1.4)
        }
        if (r.tipo === 'dibuja') {
          for (const p of d.puntos) {
            const real = presion(d.campo, p.x, p.y)
            if (p.en) expect(Math.abs(real - d.nivel)).toBeLessThan(0.5)
            else expect(Math.abs(real - d.nivel)).toBeGreaterThanOrEqual(3)
          }
        }
        if (r.tipo === 'frente') {
          expect(d.detras.length).toBeGreaterThanOrEqual(3)
          // Detrás del frente (aire frío) siempre más fresco que delante
          const fr = d.detras.map(id => d.temps[id]), cal = CIUDADES.filter(c => !d.detras.includes(c.id)).map(c => d.temps[c.id])
          expect(Math.max(...fr) - 6).toBeLessThan(Math.min(...cal))
        }
        if (r.tipo === 'dibuja') {
          const pts = r.tipo === 'dibuja' ? d.puntos : []
          for (const p of pts) { expect(p.x).toBeGreaterThan(VISTA.x); expect(p.y).toBeGreaterThan(VISTA.y) }
        }
      }
    })
  }

  it('variedad: 500 partidas de 10 rondas por nivel', () => {
    for (const nivel of Object.keys(MECANICAS)) {
      for (let p = 0; p < 500; p++) {
        const bolsa = nuevaBolsaMeteo()
        const tipos = Array.from({ length: 10 }, () => genMisionMeteo(nivel, { bolsa }).tipo)
        expect(new Set(tipos).size).toBeGreaterThanOrEqual(Math.min(5, MECANICAS[nivel].length))
      }
    }
  }, 20000) // tarda unos 5 s con el ordenador cargado
})

describe('El Tiempo · cada idioma, el suyo', () => {
  const MAL = {
    ca: /(^|[^\p{L}])(a|de|per) els? |\p{L}aes(?!\p{L})|Zaragoza|León|Coruña|Cáceres|segons el parte/u,
    en: /Sevilla|[¿¡]/,
  }
  it('las ciudades cambian de nombre y las frases montadas no chirrían', () => {
    const vistas = new Set()
    for (const l of ['ca', 'en']) for (const nivel of ['facil', 'medio', 'dificil']) for (let i = 0; i < 400; i++) {
      const m = genMisionMeteo(nivel), c = genRondaClasica(nivel)
      for (const t of [enunciadoMeteo(m, l), explicacionMeteo(m, l), explicacionClasica(c, l), ...(c.opciones ?? []).filter(o => typeof o === 'string').map(o => textoOpcion(c, o, l))]) {
        expect(t ?? '').not.toMatch(MAL[l])
        for (const [x] of (t ?? '').matchAll(/Saragossa|la Corunya|Lleó|Seville/g)) vistas.add(x)
      }
    }
    expect([...vistas].sort()).toEqual(['Lleó', 'Saragossa', 'Seville', 'la Corunya'].sort())
  })
})
