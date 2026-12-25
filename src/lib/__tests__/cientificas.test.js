// ¿Quién es quién? de científicas y su clase del 11 de febrero: los datos, el
// juego y las hojas dicen lo mismo, y se llega a todo desde el resto de la web.
import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { CIENTIFICAS, CAMPOS, LUGARES, SIGUE, nombreDe } from '../../data/cientificas'
import { RASGOS } from '../../data/rostros'
import { CARAS } from '../../data/caras'
import { DIAS_SENALADOS, diaQueSeAcerca } from '../../data/diasSenalados'
import { OG_PAGINAS } from '../../data/ogJuegos'
import { imagenOg } from '../imagenOg'
import { STATIC_META } from '../staticMeta'
import { GAMES, VARIANTES, gameLabel, gameEmoji } from '../games'
import { buscarEnTuthor } from '../descubre'
import { PREGUNTAS_FICHA } from '../../components/cientificas/Hojas'
import {
  NIVELES, RONDAS, MINIMO, aQuienTachar, camposDe, claveDe, cuandoDe, manoDePreguntas, montaRonda, porQueSeQueda, preguntasUtiles, responde, textoPregunta, textoSabido, valorDe,
} from '../cientificasJuego'

const LANGS = ['es', 'en', 'ca']
const app = readFileSync('src/App.jsx', 'utf8')
const sitemap = readFileSync('public/sitemap.xml', 'utf8')
const enSitemap = ruta => { for (const p of ['', '/en', '/ca']) expect(sitemap, p + ruta).toContain(`<loc>https://www.tuthor.es${p}${ruta}</loc>`) }
const porId = id => CIENTIFICAS.find(c => c.id === id)
const llano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

describe('las 24 científicas', () => {
  it('son 24, con todo en los tres idiomas y sin años repetidos', () => {
    expect(CIENTIFICAS).toHaveLength(24) // lo dicen los textos de las dos páginas
    expect(new Set(CIENTIFICAS.map(c => c.id)).size).toBe(24)
    expect(new Set(CIENTIFICAS.map(c => c.ano)).size, 'dos con el mismo año no se podrían separar').toBe(24)
    for (const c of CIENTIFICAS) {
      expect(LUGARES[c.pais], c.id).toBeTruthy()
      expect(c.campos.length, c.id).toBeGreaterThan(0)
      for (const k of c.campos) expect(CAMPOS[k], `${c.id}: ${k}`).toBeTruthy()
      for (const l of LANGS) {
        for (const k of ['tema', 'pista', 'bio']) expect(c[k][l], `${c.id}/${k}/${l}`).toBeTruthy()
        expect(nombreDe(c, l), c.id).toBeTruthy()
        expect(cuandoDe(c, l), c.id).toMatch(/\d|siglo|century|segle/)
        expect(camposDe(c, l), c.id).not.toContain('undefined')
      }
    }
  })

  it('la pista no dice quién es, y pista e historia caben en su carta de papel', () => {
    for (const c of CIENTIFICAS) for (const l of LANGS) {
      const apellido = llano(nombreDe(c, l)).split(/[ -]/).filter(w => w.length > 3)
      for (const w of apellido) if (!llano(LUGARES[c.pais].nombre[l]).includes(w) && w !== 'alejandria' && w !== 'alexandria') expect(llano(c.pista[l]).split(/[^a-z]+/), `${c.id}/${l}: ${w}`).not.toContain(w)
      expect(c.pista[l].length, `${c.id}/${l}: pista`).toBeLessThanOrEqual(120)
      expect(c.bio[l].length, `${c.id}/${l}: historia`).toBeLessThanOrEqual(330)
    }
  })

  it('cada una tiene su cara, distinta de las demás', () => {
    const vistas = new Map()
    for (const c of CIENTIFICAS) {
      expect(RASGOS[c.id], `${c.id}: rostros.js`).toBeTruthy()
      expect(CARAS[c.id], `${c.id}: caras.js`).toBeTruthy()
      const clave = JSON.stringify([RASGOS[c.id], CARAS[c.id]])
      expect(vistas.get(clave), c.id).toBeUndefined()
      vistas.set(clave, c.id)
    }
  })

  it('«Para seguir» lleva a páginas que existen', () => {
    for (const c of CIENTIFICAS) if (c.sigue) {
      for (const l of LANGS) expect(SIGUE[c.sigue]?.[l], `${c.id}: ${c.sigue}`).toBeTruthy()
      enSitemap(c.sigue)
    }
  })

  it('los recuentos que se escriben a mano son verdad: 4 nacieron en España y 4 ganaron un Nobel', () => {
    expect(CIENTIFICAS.filter(c => c.pais === 'espana')).toHaveLength(4)
    expect(CIENTIFICAS.filter(c => c.nobel)).toHaveLength(4)
  })
})

describe('el juego', () => {
  it('siempre se llega a la secreta, aunque se pregunte mal', () => {
    for (const nivel of Object.keys(NIVELES)) for (let i = 0; i < 120; i++) {
      const { secreta, tablero } = montaRonda(nivel)
      expect(tablero).toHaveLength(NIVELES[nivel].cartas)
      expect(new Set(tablero.map(c => c.id)).size).toBe(tablero.length)
      expect(tablero).toContain(secreta)
      let quedan = tablero, turnos = 0
      while (quedan.length > 1) {
        const mano = manoDePreguntas(quedan)
        expect(mano.length, quedan.map(c => c.id).join()).toBeGreaterThan(0)
        expect(new Set(mano.map(claveDe)).size).toBe(mano.length)
        // En la mano va siempre una de las que mejor reparten
        expect(Math.max(...mano.map(p => p.reparto))).toBe(preguntasUtiles(quedan)[0].reparto)
        const p = mano.reduce((a, b) => (b.reparto < a.reparto ? b : a)) // la peor
        const antes = quedan.length
        quedan = quedan.filter(c => responde(p, c) === responde(p, secreta))
        expect(quedan.length).toBeLessThan(antes)
        expect(++turnos).toBeLessThan(12)
      }
      expect(quedan[0]).toBe(secreta)
    }
  })

  it('no repite secreta hasta haber sacado a todas', () => {
    const vistas = []
    for (let i = 0; i < 24; i++) vistas.push(montaRonda('facil', vistas).secreta.id)
    expect(new Set(vistas).size).toBe(24)
  })

  it('todas las preguntas y respuestas tienen texto en los tres idiomas', () => {
    for (const p of preguntasUtiles(CIENTIFICAS)) for (const l of LANGS) {
      const textos = [textoPregunta(p, l), textoSabido(p, l), aQuienTachar(p, true, l), aQuienTachar(p, false, l), ...CIENTIFICAS.map(c => porQueSeQueda(p, c, l))]
      for (const t of textos) { expect(t, claveDe(p)).toBeTruthy(); expect(t).not.toMatch(/undefined|\[object/) }
    }
  })

  it('preguntar menos vale más, y nunca menos del mínimo', () => {
    for (const n of Object.keys(NIVELES)) {
      expect(valorDe(n, { preguntas: 2 })).toBeGreaterThan(valorDe(n, { preguntas: 4 }))
      expect(valorDe(n, { preguntas: 40, fallos: 9 })).toBe(MINIMO)
    }
    expect(RONDAS).toBe(5) // «las cinco», en la pantalla final
  })
})

describe('las hojas para imprimir', () => {
  it('las soluciones de la ficha salen de los datos', () => {
    for (const q of PREGUNTAS_FICHA) for (const l of LANGS) {
      expect(q.p[l]).toBeTruthy()
      const r = llano(q.r[l])
      let desde = -1
      for (const id of q.ids) {
        expect(porId(id), id).toBeTruthy()
        // La respuesta la nombra (por el nombre corto: «Hipatia»); en «¿qué tienen en común?», la pregunta
        const nombre = llano(nombreDe(porId(id), l)).replace(/ (de|of|d’).*$/, '')
        expect(`${r} ${llano(q.p[l])}`, `${l}: ${nombre}`).toContain(nombre)
        if (q.enOrden) { expect(r.indexOf(nombre), `${l}: ${nombre}`).toBeGreaterThan(desde); desde = r.indexOf(nombre) }
      }
    }
    const orden = PREGUNTAS_FICHA.find(q => q.enOrden).ids.map(id => porId(id).ano)
    expect(orden).toEqual([...orden].sort((a, b) => a - b))
    const espana = PREGUNTAS_FICHA.find(q => /España/.test(q.p.es)).ids
    expect([...espana].sort()).toEqual(CIENTIFICAS.filter(c => c.pais === 'espana').map(c => c.id).sort())
  })
})

describe('variantes y días señalados', () => {
  it('cada variante de un juego tiene ruta, meta, sitemap y nombre', () => {
    for (const id of Object.keys(VARIANTES)) {
      expect(GAMES[id.split('/')[0]], id).toBeTruthy()
      const ruta = `/juegos/${id}`
      expect(app, ruta).toContain(`path="${ruta.slice(1)}"`)
      expect(STATIC_META[ruta], ruta).toBeTruthy()
      enSitemap(ruta)
      for (const l of LANGS) expect(gameLabel(id, l), id).not.toBe(id)
      expect(gameEmoji(id)).not.toBe('🎮')
    }
  })

  it('cada día señalado tiene su página, su dibujo y su imagen para compartir', () => {
    for (const d of DIAS_SENALADOS) {
      for (const ruta of [d.path, d.juego]) {
        expect(app, ruta).toContain(`path="${ruta.slice(1)}"`)
        expect(STATIC_META[ruta], ruta).toBeTruthy()
        enSitemap(ruta)
        expect(OG_PAGINAS[ruta], `${ruta}: falta en gen-og.mjs`).toBe(d.id)
        expect(imagenOg(ruta)).toContain(`/${d.id}.jpg`)
      }
      if (d.tema) enSitemap(`/estudiar/${d.tema}`)
      expect(existsSync(`public/dias/${d.id}.webp`), d.id).toBe(true)
      expect(existsSync(`public/og/${d.id}.jpg`), d.id).toBe(true)
      for (const l of LANGS) for (const k of ['fecha', 'titulo', 'texto']) expect(d[k][l], `${d.id}/${k}/${l}`).toBeTruthy()
    }
  })

  it('el aviso del panel del profesor sale de `desde` a `dia`, y solo entonces', () => {
    for (const d of DIAS_SENALADOS) {
      expect(d.desde).toMatch(/^\d\d-\d\d$/); expect(d.dia).toMatch(/^\d\d-\d\d$/)
      expect(d.desde <= d.dia, d.id).toBe(true)
    }
    expect(diaQueSeAcerca(new Date(2027, 0, 19))).toBeNull()
    expect(diaQueSeAcerca(new Date(2027, 0, 20))?.id).toBe('cientificas')
    expect(diaQueSeAcerca(new Date(2027, 1, 11))?.id).toBe('cientificas')
    expect(diaQueSeAcerca(new Date(2027, 1, 12))).toBeNull()
  })

  it('el buscador de la portada la encuentra por el día y por los nombres', () => {
    for (const [q, l] of [['mujeres cientificas', 'es'], ['11 de febrero', 'es'], ['marie curie', 'es'], ['women in science', 'en'], ['dones cientifiques', 'ca']])
      expect(buscarEnTuthor(q, l).map(r => r.ruta), q).toContain('/recursos/cientificas')
  })
})
