// Puzle de Mapas: los datos generados (ICGC, es-atlas) cuadran con la
// organización territorial oficial, y las rondas nunca piden algo discutible.
import { describe, it, expect } from 'vitest'
import * as COM from '../../data/puzleMapa/comarques.js'
import * as PROV from '../../data/puzleMapa/provincias.js'
import * as CCAA from '../../data/puzleMapa/comunidades.js'
import * as EEUU from '../../data/puzleMapa/estados-unidos.js'
import { ORDEN_POR_IDIOMA, ORDEN_MAPAS, MAPAS, mapaPorDefecto, siguienteMapa, genRondaExamen, schemaPregunta, ambArticle, VEGUERIA, NUM_PROVINCIAS, esPieza, nombrePieza, datoPieza, opcionesPinta, genPinta, esCorrectaPinta, ordenPiezas, cercaDeSuSitio } from '../puzleMapa'

const DATOS = { comarques: COM.default, provincias: PROV.default, comunidades: CCAA.default, 'estados-unidos': EEUU.default }
const L = ['es', 'en', 'ca']

// Llei 30/2010 de vegueries, con el Moianès (2015) y el Lluçanès (2023)
// en la Catalunya Central.
const VEGUERIES = {
  "Val d'Aran": ["Val d'Aran"],
  'Alt Pirineu': ['Alt Urgell', 'Alta Ribagorça', 'Cerdanya', 'Pallars Jussà', 'Pallars Sobirà'],
  Barcelona: ['Baix Llobregat', 'Barcelonès', 'Maresme', 'Vallès Occidental', 'Vallès Oriental'],
  'Camp de Tarragona': ['Alt Camp', 'Baix Camp', 'Conca de Barberà', 'Priorat', 'Tarragonès'],
  'Catalunya Central': ['Bages', 'Berguedà', 'Lluçanès', 'Moianès', 'Osona', 'Solsonès'],
  Girona: ['Alt Empordà', 'Baix Empordà', 'Garrotxa', 'Gironès', "Pla de l'Estany", 'Ripollès', 'Selva'],
  Lleida: ['Garrigues', 'Noguera', "Pla d'Urgell", 'Segarra', 'Segrià', 'Urgell'],
  Penedès: ['Alt Penedès', 'Anoia', 'Baix Penedès', 'Garraf'],
  "Terres de l'Ebre": ['Baix Ebre', 'Montsià', "Ribera d'Ebre", 'Terra Alta'],
}

describe('Puzle de Mapas · datos', () => {
  it('43 comarques y cada vegueria con sus comarques oficiales', () => {
    expect(COM.default).toHaveLength(43)
    for (const [g, nombre] of Object.entries(COM.GRUPOS)) {
      expect(VEGUERIA[g].ca, `código ${g}`).toBe(nombre)
      const de = COM.default.filter(c => c.grupo === g).map(c => c.nombre).sort()
      expect(de, nombre).toEqual([...VEGUERIES[nombre]].sort())
    }
  })

  it('50 provincias (más Ceuta y Melilla) y las de cada comunidad', () => {
    expect(PROV.default.filter(p => esPieza('provincias', p))).toHaveLength(50)
    for (const [ccaa, n] of Object.entries(NUM_PROVINCIAS)) {
      expect(PROV.default.filter(p => p.grupo === ccaa), `comunidad ${ccaa}`).toHaveLength(n)
    }
    expect(CCAA.default.filter(p => esPieza('comunidades', p))).toHaveLength(17)
  })

  it('50 estados (más DC dibujado) en las 9 divisiones del Census', () => {
    expect(EEUU.default.filter(p => esPieza('estados-unidos', p))).toHaveLength(50)
    const por = {}
    for (const p of EEUU.default.filter(p => esPieza('estados-unidos', p))) por[p.grupo] = (por[p.grupo] ?? 0) + 1
    expect(por).toEqual({ 'nueva-inglaterra': 6, 'atlantico-medio': 3, 'centro-noreste': 5, 'centro-noroeste': 7, 'atlantico-sur': 8, 'centro-sureste': 4, 'centro-suroeste': 4, montana: 8, pacifico: 5 })
    const mexico = EEUU.default.filter(p => ['06', '04', '35', '48'].includes(p.id)).map(p => p.nombre).sort()
    expect(mexico).toEqual(['Arizona', 'California', 'New Mexico', 'Texas'])
  })

  it('sin selector: cada idioma tiene su mapa y «Otro mapa» los recorre todos', () => {
    expect(mapaPorDefecto('ca')).toBe('comarques')
    expect(mapaPorDefecto('es')).toBe('provincias')
    expect(mapaPorDefecto('en')).toBe('estados-unidos')
    expect(ORDEN_MAPAS.slice().sort()).toEqual(Object.keys(MAPAS).sort())
    for (const [l, orden] of Object.entries(ORDEN_POR_IDIOMA)) {
      expect(orden.slice().sort(), l).toEqual(Object.keys(MAPAS).sort())
      const vistos = new Set(); let m = mapaPorDefecto(l)
      for (let i = 0; i < orden.length; i++) { vistos.add(m); m = siguienteMapa(m, l) }
      expect(vistos.size, l).toBe(orden.length)
    }
  })

  it('examen: rondas válidas y preguntas para Google con la respuesta correcta', () => {
    for (const [mapa, piezas] of Object.entries(DATOS)) {
      for (let i = 0; i < 60; i++) {
        const r = genRondaExamen(mapa, piezas, 'medio')
        if (r.tipo === 'puzle') expect(esPieza(mapa, piezas.find(p => p.id === r.id))).toBe(true)
        const q = schemaPregunta(mapa, piezas, r, 'es')
        if (q) { expect(q.wrongAnswers).not.toContain(q.correctAnswer); expect(q.wrongAnswers.length).toBeGreaterThanOrEqual(2) }
      }
    }
  })

  it('cada pieza tiene nombre, dato y geometría en los tres idiomas', () => {
    for (const [mapa, piezas] of Object.entries(DATOS)) {
      for (const p of piezas) {
        expect(p.d.startsWith('M'), `${mapa} ${p.id}`).toBe(true)
        expect(p.area).toBeGreaterThan(0)
        for (const l of L) {
          expect(nombrePieza(mapa, p, l).length, `${mapa} ${p.id} ${l}`).toBeGreaterThan(2)
          if (esPieza(mapa, p)) expect(datoPieza(mapa, p, l)).not.toMatch(/undefined/)
        }
      }
    }
  })
})

describe('Puzle de Mapas · rondas', () => {
  it('pintar: solo piezas jugables y conjuntos de dos o más', () => {
    for (const [mapa, piezas] of Object.entries(DATOS)) {
      const ids = new Set(piezas.filter(p => esPieza(mapa, p)).map(p => p.id))
      const ops = opcionesPinta(mapa, piezas)
      expect(ops.length, mapa).toBeGreaterThanOrEqual(6)
      for (const o of ops) {
        expect(o.ids.length).toBeGreaterThanOrEqual(2)
        for (const id of o.ids) expect(ids.has(id), `${mapa} ${o.clave} ${id}`).toBe(true)
        for (const l of L) expect(o.t[l]).toBeTruthy()
      }
      const r = genPinta(mapa, piezas)
      expect(esCorrectaPinta(r, [...r.ids].reverse())).toBe(true)
      expect(esCorrectaPinta(r, r.ids.slice(1))).toBe(false)
    }
  })

  it('puzle: cada pieza sale una vez y su centro siempre cuenta como acierto', () => {
    for (const [mapa, piezas] of Object.entries(DATOS)) {
      for (const nivel of ['facil', 'medio', 'dificil']) {
        const orden = ordenPiezas(mapa, piezas, nivel)
        expect(new Set(orden).size).toBe(orden.length)
        expect(orden.length).toBe(piezas.filter(p => esPieza(mapa, p)).length)
      }
      for (const p of piezas) expect(cercaDeSuSitio(p, p.cx, p.cy, 'dificil'), `${mapa} ${p.id}`).toBe(true)
    }
  })

  it('en catalán cada comarca lleva su artículo en la frase', () => {
    expect(ambArticle('Alta Ribagorça')).toBe("l'Alta Ribagorça")
    expect(ambArticle('Garrigues')).toBe('les Garrigues')
    expect(ambArticle('Noguera')).toBe('la Noguera')
    expect(ambArticle('Segrià')).toBe('el Segrià')
    expect(ambArticle('Osona')).toBe('Osona')
  })

  it('puzle: soltar la pieza en otra lejana no cuenta', () => {
    const [a, b] = [COM.default.find(c => c.nombre === 'Montsià'), COM.default.find(c => c.nombre === 'Alt Empordà')]
    expect(cercaDeSuSitio(a, b.cx, b.cy, 'facil')).toBe(false)
  })
})
