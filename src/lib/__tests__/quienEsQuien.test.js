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

  it('en inglés y en catalán, cada uno con su nombre', () => {
    const nombre = (id, l) => P.nombreDe(P.PERSONAJES_TODOS.find(p => p.id === id), l)
    expect([nombre('juana_arco', 'es'), nombre('juana_arco', 'en'), nombre('juana_arco', 'ca')]).toEqual(['Juana de Arco', 'Joan of Arc', "Joana d'Arc"])
    expect(nombre('lorca', 'en')).toBe('Federico García Lorca')
    for (const p of P.PERSONAJES_TODOS) {
      // Títulos y apodos en castellano que no se han traducido
      for (const l of ['en', 'ca']) expect(P.nombreDe(p, l), p.id).not.toMatch(/ (el|la) (Sabio|Católica|Conquistador|Grande|Magno)|Corazón|Magno$|^(Julio|Juana|Ana|Isabel I|Luis XIV|Carlos|Felipe|Martín) | de (Alejandría|Inglaterra|Francia|Aquitania)$/)
    }
  })

  it('las pistas de lo que NO es nunca niegan algo que sí fue', () => {
    const de = nombre => P.PERSONAJES_TODOS.find(p => p.nombre === nombre)
    const negadas = p => {
      const v = new Set()
      for (let i = 0; i < 40; i++) {
        const tablero = [p, ...P.montarTablero(P.PERSONAJES_TODOS.filter(q => q !== p), 11)]
        for (const l of ['es', 'en', 'ca']) for (const c of P.generarPistas(p, tablero, l)) {
          expect(c.texto, p.id).toBeTruthy()
          if (c.negativa) v.add(c.val)
        }
      }
      return v
    }
    for (const p of P.PERSONAJES_TODOS) {
      const n = negadas(p)
      for (const suyo of [...Object.values(p.atributos), ...(p.tambien ?? [])]) expect(n.has(suyo), `${p.id}: ${suyo}`).toBe(false)
    }
    // Washington vivió en el siglo XVIII, que es Edad Moderna; Einstein murió de viejo en el exilio
    expect(negadas(de('George Washington')).has('edad_moderna')).toBe(false)
    expect(negadas(de('Albert Einstein')).has('sobrevivió')).toBe(false)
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
