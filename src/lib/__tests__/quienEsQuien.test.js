import { describe, it, expect } from 'vitest'
import * as P from '../../data/personajes'
import { RASGOS } from '../../data/rostros'
import { CARAS } from '../../data/caras'

const POOLS = ['PERSONAJES_GCE', 'PERSONAJES_WWII', 'PERSONAJES_GLOBAL', 'PERSONAJES_USA', 'PERSONAJES_FRANQUISMO', 'PERSONAJES_EDADMEDIA', 'PERSONAJES_EDADMODERNA', 'PERSONAJES_CIENCIA']
const MUJER = ['melena', 'largo', 'corto_m', 'moño', 'recogido']

describe('¿Quién es Quién? · personajes y retratos', () => {
  it('cada personaje tiene su retrato dibujado y un pelo acorde con su género', () => {
    for (const pool of POOLS) for (const p of P[pool]) {
      const r = RASGOS[p.id]
      expect(r, p.id).toBeTruthy()
      // Un hombre no lleva melena de mujer (se confundiría al mirar el tablero)
      if (p.atributos.genero === 'hombre') expect(MUJER, p.id).not.toContain(r.pelo)
      if (p.atributos.genero === 'mujer') { expect(r.barba, p.id).toBeUndefined(); expect(r.bigote, p.id).toBeUndefined() }
    }
  })

  it('la tanda de ciencia llena un tablero, sin ids repetidos y con las pistas en los tres idiomas', () => {
    expect(P.PERSONAJES_CIENCIA.length).toBeGreaterThanOrEqual(12)
    const ids = POOLS.flatMap(k => P[k].map(p => p.id))
    expect(new Set(ids).size).toBe(ids.length)
    for (const p of P.PERSONAJES_CIENCIA) {
      expect(p.atributos.rol).toBe('científico')
      for (const k of ['pistaUnica', 'pistaUnicaEn', 'pistaUnicaCa']) expect(p[k], p.id).toBeTruthy()
      for (const l of ['es', 'en', 'ca']) {
        const pistas = P.generarPistas(p, P.montarTablero(P.PERSONAJES_CIENCIA), l)
        for (const c of pistas) expect(c.texto, p.id).toBeTruthy()
      }
    }
  })

  it('cada personaje tiene su propia cara: ninguna repetida entre dos personas', () => {
    const VALE = {
      forma: ['oval', 'redonda', 'larga', 'cuadrada', 'ancha', 'corazon', 'fina'], nariz: ['recta', 'aguilena', 'ancha', 'larga', 'bulbo', 'afilada', 'pequena'],
      ojos: ['normal', 'grandes', 'entornados', 'caidos', 'rasgados', 'hundidos'], iris: ['marron', 'negro', 'azul', 'verde', 'gris'],
      cejas: ['fina', 'recta', 'poblada', 'arqueada', 'caida', 'junta'], boca: ['fina', 'llena', 'abajo', 'sonrisa', 'risa', 'labio'], edad: [0, 1, 2],
    }
    const vistas = new Map()
    for (const pool of POOLS) for (const p of P[pool]) {
      const c = CARAS[p.id]
      expect(c, p.id).toBeTruthy()
      for (const [k, v] of Object.entries(VALE)) expect(v, `${p.id} ${k}`).toContain(c[k])
      for (const x of c.extras) expect(['papada', 'hoyuelo', 'lunar', 'orejas', 'ojeras', 'kohl'], p.id).toContain(x)
      const clave = JSON.stringify([c, RASGOS[p.id]])
      const otra = vistas.get(clave)
      // Franco, Pilar Primo de Rivera, Montseny y Washington salen en dos tandas
      if (otra) expect(otra, p.id).toBe(p.nombre)
      vistas.set(clave, p.nombre)
    }
  })
})
