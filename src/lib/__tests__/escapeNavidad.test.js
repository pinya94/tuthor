import { describe, it, expect } from 'vitest'
import {
  NIVELES, SALAS, nuevaPartida, pistasSala, calderaOk, intervaloCaldera, RANGO_CALDERA, sumaCarga,
  belenFallos, copoFallos, origenCopo, N_COPO, postalesFallos, ciudad, POSTALES, salasDe, trasCifra, reanudarPartida, LISTO_PANEL, SIN_TIEMPO,
} from '../../data/escape/tallerCongelado'
import { PIEZAS } from '../queEstilo'

// Semilla fija para que el test no dependa de la suerte
function semilla(s) { return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648 } }

describe('El Taller Congelado', () => {
  it('versión exprés = 3 salas; completa = 6', () => {
    expect(salasDe('corta').length).toBe(3)
    expect(salasDe('completa').length).toBe(6)
  })

  it.each(['corta', 'completa'])('abre el panel antes de acabar el diálogo (%s)', duracion => {
    const p = nuevaPartida('primaria', duracion, semilla(42))
    const ultima = { ...p, fase: 'cifra', sala: p.salas.at(-1), resueltas: [...p.salas] }
    const panel = trasCifra(ultima)
    expect(panel).toMatchObject({ fase: 'panel', sala: null, cifras: p.cifras })
    expect(panel.cola.lineas.slice(-1)).toEqual(LISTO_PANEL)
    expect(reanudarPartida(JSON.parse(JSON.stringify(panel)))).toMatchObject({ fase: 'panel', cola: null })

    const agotada = { ...panel, sinReloj: true, cola: { lineas: [SIN_TIEMPO], luego: null } }
    expect(reanudarPartida(agotada)).toMatchObject({ fase: 'panel', sinReloj: true, cola: null })
  })

  it('recupera un plano antiguo con todas las cifras, incluso sin diálogo guardado', () => {
    const p = nuevaPartida('primaria', 'corta', semilla(42))
    const guardada = { ...p, fase: 'plano', sala: null, resueltas: [...p.salas], penal: 15 }
    expect(reanudarPartida(guardada)).toEqual({ ...guardada, fase: 'panel', cola: null })
  })

  it('mantiene el plano si faltan cifras y la pantalla de cifra si aún no se ha cerrado', () => {
    const p = nuevaPartida('primaria', 'corta', semilla(42))
    const parcial = { ...p, fase: 'cifra', sala: p.salas[0], resueltas: [p.salas[0]] }
    expect(trasCifra(parcial)).toMatchObject({ fase: 'plano', sala: null })
    expect(reanudarPartida(trasCifra(parcial))).toMatchObject({ fase: 'plano', cola: null })

    const ultima = { ...parcial, sala: p.salas.at(-1), resueltas: [...p.salas] }
    expect(reanudarPartida(ultima)).toMatchObject({ fase: 'cifra', sala: ultima.sala })
  })

  for (const { id: nivel } of NIVELES) {
    it(`${nivel}: cada reto de 200 partidas tiene solución y la pista final la da`, () => {
      const rand = semilla(nivel.length * 97)
      for (let k = 0; k < 200; k++) {
        const p = nuevaPartida(nivel, 'completa', rand)
        const d = p.datos
        // Caldera: hay una temperatura entera válida dentro del termostato
        const [lo, hi] = intervaloCaldera(d.caldera.tubos)
        const [min, max] = RANGO_CALDERA[nivel]
        const t = Math.max(lo + 1, min)
        expect(t < hi && t <= max, `caldera ${JSON.stringify(d.caldera)}`).toBe(true)
        expect(calderaOk(d.caldera, t)).toBe(true)
        expect(calderaOk(d.caldera, lo)).toBe(false)
        expect(calderaOk(d.caldera, min), 'el termostato empieza en una temperatura buena').toBe(false)
        // Carga: fuera de Primaria hay sacos en kg y en g
        if (nivel !== 'primaria') expect(new Set(d.carga.unidad).size).toBe(2)
        // Carga: los buenos suman el objetivo
        expect(sumaCarga(d.carga, d.carga.buenos)).toBe(d.carga.objetivo)
        // Belén: cada pieza cabe en una sola maqueta (o en ninguna, si sobra)
        const bel = d.belen
        for (const k of bel.piezas) {
          const donde = bel.estilos.filter(e => PIEZAS[k].vale.includes(e))
          if (bel.de[k] === null) expect(donde, k).toEqual([])
          else { expect(donde, k).toEqual([bel.de[k]]); expect(PIEZAS[k].de).toContain(bel.de[k]) }
        }
        for (const e of bel.estilos) expect(bel.piezas.filter(k => bel.de[k] === e).length).toBeGreaterThanOrEqual(2)
        expect(belenFallos(bel, Object.fromEntries(bel.piezas.filter(k => bel.de[k]).map(k => [k, bel.de[k]])))).toBe(0)
        expect(belenFallos(bel, {})).toBeGreaterThan(0)
        // Copo: la solución no falla y es simétrica
        expect(copoFallos(d.copo, d.copo.solucion)).toBe(0)
        const pint = new Set([...d.copo.dadas, ...d.copo.solucion])
        for (const k2 of pint) { const [r, c] = k2.split(',').map(Number); expect(pint.has(`${r},${N_COPO - 1 - c}`)).toBe(true) }
        for (const k2 of d.copo.dadas) { const [r, c] = k2.split(',').map(Number); expect(origenCopo(nivel, r, c)).toEqual([r, c]) }
        // Ruta: el orden va de más a menos horas de UTC, sin empates
        const utc = d.ruta.orden.map(id => ciudad(id).utc)
        for (let i = 1; i < utc.length; i++) expect(utc[i]).toBeLessThan(utc[i - 1])
        // Postales: países distintos y la asignación correcta no falla
        expect(new Set(d.postales.isos).size).toBe(d.postales.isos.length)
        expect(postalesFallos(d.postales, Object.fromEntries(d.postales.isos.map(i => [i, i])))).toBe(0)
        // Tres pistas por sala, en los dos idiomas
        for (const s of SALAS) {
          const ps = pistasSala(s.id, nivel, d[s.id])
          expect(ps.length).toBe(3)
          for (const x of ps) { expect(x.es).toBeTruthy(); expect(x.ca).toBeTruthy() }
        }
      }
    })
  }

  it('en Experto, Madrid recibe la medianoche antes que Londres', () => {
    const d = nuevaPartida('experto', 'completa', semilla(5)).datos.ruta
    expect(d.orden.indexOf('madrid')).toBeLessThan(d.orden.indexOf('londres'))
  })

  it('ESO y Experto: Madrid y Londres siempre; en Experto el mapa no engaña salvo en Madrid', () => {
    const rand = semilla(11)
    for (const nivel of ['eso', 'experto']) for (let k = 0; k < 200; k++) {
      const r = nuevaPartida(nivel, 'completa', rand).datos.ruta
      expect(r.orden.indexOf('madrid')).toBeLessThan(r.orden.indexOf('londres'))
      if (nivel === 'experto') {
        const otras = r.orden.filter(id => id !== 'madrid').map(ciudad)
        for (let i = 1; i < otras.length; i++) expect(otras[i].lon).toBeLessThan(otras[i - 1].lon)
      }
    }
  })

  it('no hay dos postales del mismo idioma', () => {
    expect(new Set(POSTALES.map(p => p.idioma.es)).size).toBe(POSTALES.length)
  })
})
