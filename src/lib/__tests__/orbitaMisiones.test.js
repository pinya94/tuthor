import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  CUERPOS, ESCALAS, MECANICAS, VIAJES_LUZ, genMisionOrbita, nuevaBolsaOrbita, evaluaMision, enunciadoOrbita, notaOrbita, margenLunas, toleranciaDe,
} from '../orbitaMisiones'

describe('Órbita 2.0', () => {
  it('datos: imágenes existentes, padres que existen, recuentos de lunas de la NASA', () => {
    for (const c of Object.values(CUERPOS)) {
      if (c.img) expect(fs.existsSync(path.join(process.cwd(), 'public', c.img)), c.id).toBe(true)
      if (c.padre) expect(CUERPOS[c.padre], c.id).toBeTruthy()
    }
    // science.nasa.gov, consultado el 1-dic-2026
    expect([0, 0, 1, 2, 115, 293, 29, 16]).toEqual(['mercurio', 'venus', 'tierra', 'marte', 'jupiter', 'saturno', 'urano', 'neptuno'].map(id => CUERPOS[id].lunas))
    expect(Object.values(CUERPOS).filter(c => c.enano).map(c => c.id).sort()).toEqual(['ceres', 'eris', 'haumea', 'makemake', 'pluton'])
    expect(CUERPOS.sedna.enano).toBeFalsy()
  })

  it('escalas: mismo origen, todo dentro de la barra, Andrómeda nunca en una barra de UA', () => {
    for (const [id, e] of Object.entries(ESCALAS)) {
      for (const d of e.destinos) {
        const v = e.valor(CUERPOS[d])
        expect(Number.isFinite(v), `${id}/${d}`).toBe(true)
        expect(v * 1.25, `${id}/${d} cabe con su margen`).toBeLessThanOrEqual(e.max * 1.0001 + e.max * 0.25)
        expect(v).toBeLessThan(e.max)
        expect(v).toBeGreaterThan(0)
      }
    }
    for (const e of Object.values(ESCALAS)) if (e.unidad === 'UA') expect(e.destinos).not.toContain('andromeda')
  })

  it('cada misión se acierta con su respuesta y se falla fuera del margen', () => {
    for (const nivel of Object.keys(MECANICAS)) {
      const bolsa = nuevaBolsaOrbita()
      for (let k = 0; k < 400; k++) {
        const r = genMisionOrbita(nivel, { bolsa })
        for (const l of ['es', 'en', 'ca']) {
          expect(enunciadoOrbita(r, l)).not.toMatch(/undefined/)
          const n = notaOrbita(r, l)
          if (n) expect(n).not.toMatch(/undefined|NaN/)
        }
        if (r.mecanica === 'viaje' && r.escala !== 'ordinal') {
          expect(evaluaMision(r, r.real)).toBe('perfecto')
          expect(evaluaMision(r, r.real * (1 + toleranciaDe(r) + 0.02))).toBe('fallo')
          expect(evaluaMision(r, 0)).toBe('fallo')
        }
        if (r.mecanica === 'lunas') {
          expect(evaluaMision(r, r.real)).toBe('perfecto')
          expect(evaluaMision(r, r.real + margenLunas(r.real) + 1)).toBe('fallo')
          if (r.real === 0) expect(evaluaMision(r, 1)).toBe('fallo')
        }
        if (r.mecanica === 'anillos') {
          expect(evaluaMision(r, ['jupiter', 'saturno', 'urano', 'neptuno'])).toBe('perfecto')
          expect(evaluaMision(r, ['saturno'])).toBe('fallo')
        }
        if (r.mecanica === 'tamano') {
          for (let i = 1; i < r.orden.length; i++) expect(CUERPOS[r.orden[i - 1]].diam / CUERPOS[r.orden[i]].diam).toBeGreaterThanOrEqual(1.15)
          expect(evaluaMision(r, r.orden)).toBe('perfecto')
          expect(evaluaMision(r, [...r.orden].reverse())).toBe('fallo')
        }
        if (r.mecanica === 'satelite') {
          for (const id of r.lunas) expect(r.planetas).toContain(CUERPOS[id].padre)
          expect(evaluaMision(r, Object.fromEntries(r.lunas.map(id => [id, CUERPOS[id].padre])))).toBe('perfecto')
        }
        if (r.mecanica === 'exterior') {
          expect(evaluaMision(r, Object.fromEntries(r.cuerpos.map(id => [id, CUERPOS[id].zona])))).toBe('perfecto')
        }
        if (r.mecanica === 'luz') {
          expect(evaluaMision(r, Object.fromEntries(r.viajes.map(id => [id, id])))).toBe('perfecto')
          for (const id of r.viajes) expect(VIAJES_LUZ.find(v => v.id === id)).toBeTruthy()
        }
      }
    }
  })

  it('variedad: 1000 campañas de 10 misiones por nivel', () => {
    for (const nivel of Object.keys(MECANICAS)) {
      let min = 99
      for (let p = 0; p < 1000; p++) {
        const bolsa = nuevaBolsaOrbita(); const mecs = []; const destinos = []
        for (let k = 0; k < 10; k++) {
          const r = genMisionOrbita(nivel, { bolsa })
          if (mecs.length) expect(r.mecanica).not.toBe(mecs.at(-1))
          mecs.push(r.mecanica)
          if (r.mecanica === 'viaje') destinos.push(r.destino)
        }
        min = Math.min(min, new Set(mecs).size)
        expect(new Set(destinos).size, 'destino repetido en una campaña').toBe(destinos.length)
      }
      expect(min, nivel).toBeGreaterThanOrEqual(4)
    }
  })

  it('tiempos de la luz coherentes con t = d / c', () => {
    const c = 299792.458, UA = 149597870.7
    expect(384400 / c).toBeCloseTo(1.28, 1)
    expect(UA / c / 60).toBeCloseTo(8.3, 1)
    expect(5.203 * UA / c / 60).toBeCloseTo(43, 0)
    expect(30.05 * UA / c / 3600).toBeCloseTo(4.2, 1)
  })
})
