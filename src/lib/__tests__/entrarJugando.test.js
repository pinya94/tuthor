import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { GAMES } from '../games'
import { porNivel } from '../../components/admin/NivelesJugados'

// La regla (dic-2026): desde la lista, el juego empieza ya; y mientras se
// juega, el nivel se ve y se cambia arriba (SelectorNivel, que HudPartida ya
// lleva). Un juego nuevo la cumple o explica aquí por qué no.

// Hay que elegir algo antes de empezar, o es un escape room.
const EXCEPCIONES = ['dilo-en-ingles', 'toca-con-la-orquesta', 'codice-robado', 'taller-congelado']
// No tienen niveles: les basta con empezar directos (tanda 3).
const SIN_NIVELES = ['geomapa', 'coordenadas', 'linea-temporal', 'quien-es-quien', 'epocas-historicas', 'pon-la-tilde', 'pieza-que-falta', 'pentagrama-path', 'spicy', 'reaccion']
// Antiguos por pasar (tandas 2 y 3): esta lista solo puede menguar.
const PENDIENTES = [
  ...SIN_NIVELES,
  'numpath', 'menor-a-mayor', 'reloj-horas', 'el-cambio', 'numeros-romanos', 'redondeo', 'tablas-multiplicar', 'reparte-pastel',
  'salta-recta', 'lee-el-grafico', 'estadistico-expres', 'trayectoria', 'portero', 'funciones-grafica', 'balanza-algebraica',
  'balanza', 'circuito-cerrado', 'rayo-de-luz', 'balanza-ecuaciones', 'encuentra-elemento', 'genetica', 'orbita', 'rayos-x',
  'microscopio', 'cadena-alimentaria', 'tuthor-time', 'acercate', 'georush', 'rios-montanas', 'intruso', 'ordena-frase', 'analiza-frases',
]

const app = fs.readFileSync('src/App.jsx', 'utf8')
const paginas = [...new Set(Object.values(GAMES).map(g => g.route).filter(r => r?.startsWith('/juegos/')))].map(r => {
  const m = app.match(new RegExp(`path="/?${r.slice(1)}"[^\\n]*?element=\\{[^\\n]*?<([A-Z]\\w+)(?: [^>]*)?/>`))
  return { slug: r.slice('/juegos/'.length), fichero: m && `src/pages/${m[1]}.jsx` }
})

describe('entrar jugando y cambiar de nivel arriba', () => {
  it('se encuentra la página de cada juego', () => {
    expect(paginas.filter(p => !p.fichero || !fs.existsSync(p.fichero)).map(p => p.slug)).toEqual([])
    expect(paginas.length).toBeGreaterThan(100)
  })

  it('cada juego cumple la regla, salvo las excepciones y los pendientes', () => {
    for (const { slug, fichero } of paginas) {
      const t = fs.readFileSync(fichero, 'utf8')
      const cumple = /useArranqueDirecto\(/.test(t) && (/<(SelectorNivel|HudPartida)\b/.test(t) || SIN_NIVELES.includes(slug))
      if (EXCEPCIONES.includes(slug)) continue
      if (PENDIENTES.includes(slug)) expect(cumple, `${slug} ya cumple: quítalo de PENDIENTES`).toBe(false)
      else expect(cumple, `${slug}: falta useArranqueDirecto(...) o <SelectorNivel>/<HudPartida>`).toBe(true)
    }
  })

  it('/admin: suma empezadas, cambios y terminadas por nivel', () => {
    const d = { entradas: { x: { empezadas: 3, niveles: { facil: 3 }, cambios: { medio: 1 } }, sinNivel: { empezadas: 2 } }, juegos: { g: { partidas: 2, niveles: { facil: 1, medio: 1 } } } }
    expect(porNivel([d, null, d], s => (s === 'x' ? ['g'] : []))).toEqual([['x', {
      facil: { empiezan: 6, pasan: 0, terminan: 2 }, medio: { empiezan: 0, pasan: 2, terminan: 2 },
    }]])
  })
})
