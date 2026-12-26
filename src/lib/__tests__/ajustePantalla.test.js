import { describe, it, expect, vi } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { LangProvider } from '../../context/LangContext'
import { EXAMS } from '../exams'
import { GAMES, VARIANTES } from '../games'
import { agranda, encaja, tamanoFinal, ZOOM_MAX, ZOOM_MIN } from '../ajustePantalla'
import { HudPartida, PanelRespuesta } from '../../components/RitmoPartida'
import PantallaPartida from '../../components/PantallaPartida'
import { HudExamen, SiguienteExamen } from '../../components/HudExamen'
import PreguntaOpciones from '../../components/PreguntaOpciones'
import ResultadoExamen, { RepasoExamen } from '../../components/ResultadoExamen'

vi.mock('../../components/InvitaRegistro', () => ({ default: () => null })) // necesita un navegador

const proyector = { pantallaAncho: 1920, hueco: 900 }
const portatil = { pantallaAncho: 1366, hueco: 585 }
const movil = { pantallaAncho: 375, hueco: 620 }
const juego = { juegoAlto: 480, juegoAncho: 480, marcadorAlto: 60, reserva: 90 }

describe('cuánto se agranda un juego', () => {
  it('en el proyector crece y en el móvil se queda como está', () => {
    expect(encaja({ ...proyector, ...juego }).zoom).toBeGreaterThan(1.4)
    expect(encaja({ ...movil, ...juego }).zoom).toBe(1)
  })
  it('lo que no cabe se encoge, pero nunca hasta no poder leerlo', () => {
    const { zoom } = encaja({ ...portatil, ...juego, juegoAlto: 580 })
    expect(zoom).toBeLessThan(1)
    expect(zoom * (580 + 60)).toBeLessThanOrEqual(585)
    expect(encaja({ ...movil, ...juego, juegoAlto: 3000 }).zoom).toBe(ZOOM_MIN)
    expect(encaja({ pantallaAncho: 3840, hueco: 2000, ...juego }).zoom).toBe(ZOOM_MAX)
  })
  it('el sitio para la corrección no encoge un juego que cabe', () => {
    expect(encaja({ ...movil, juegoAlto: 600, juegoAncho: 351, reserva: 200 }).zoom).toBe(1)
  })
  it('el marcador va al lado solo si cabe, y así el juego gana alto', () => {
    const arriba = encaja({ ...portatil, ...juego })
    const lado = encaja({ ...portatil, ...juego, puedeLado: true })
    expect(lado.lado).toBe(true)
    expect(lado.zoom).toBeGreaterThan(arriba.zoom)
    expect(encaja({ ...portatil, ...juego, juegoAncho: 1000, puedeLado: true }).lado).toBe(false)
  })
  it('las pantallas que ya llenan la ventana solo crecen en una grande', () => {
    expect(agranda(1366, 585)).toBe(1)
    expect(agranda(375, 620)).toBe(1)
    expect(agranda(1920, 900)).toBeGreaterThan(1.4)
  })
})

describe('las pantallas de resultado', () => {
  const caja = { ancho: 1024, alto: 420, altoTodo: 500 }
  it('crecen en el proyector y en el portátil se quedan como están', () => {
    expect(tamanoFinal({ ...proyector, ...caja })).toBe(1.6)
    expect(tamanoFinal({ ...portatil, ...caja })).toBeCloseTo(1.07, 1)
  })
  it('si no caben, se encogen lo justo para que «Jugar de nuevo» se vea sin bajar', () => {
    const z = tamanoFinal({ ...movil, ancho: 343, alto: 660 })
    expect(z).toBeLessThan(1)
    expect(z * 660).toBeLessThan(620)
    expect(tamanoFinal({ ...movil, ancho: 343, alto: 3000 })).toBe(ZOOM_MIN)
  })
})

describe('las piezas se pintan', () => {
  const pinta = e => renderToStaticMarkup(h(MemoryRouter, null, h(LangProvider, null, e)))
  it('el marcador, con y sin niveles, y la respuesta', () => {
    const niveles = { facil: { label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' } } }
    const hud = pinta(h(HudPartida, { niveles, nivel: 'facil', onCambiarNivel() {}, puntos: 30, racha: 3, restante: 40, total: 90, onTerminar() {} }))
    expect(hud).toContain('Fácil')
    expect(hud).toContain('30')
    expect(pinta(h(HudPartida, { titulo: 'Tema', puntos: 0, reloj: '3/10' }))).toContain('3/10')
    expect(pinta(h(PanelRespuesta, { fase: 'fallo', delta: -5, onSeguir() {} }))).toContain('-5')
    expect(pinta(h(PantallaPartida, { className: 'x', centrado: true }, 'hola'))).toContain('hola')
  })
  it('la cabecera de un examen: por dónde va, cuáles lleva bien y la salida', () => {
    const hud = extra => pinta(h(HudExamen, { titulo: 'Los ríos', i: 2, total: 10, resultados: [true, false], salir: { to: '/estudiar/geografia' }, ...extra }))
    expect(hud()).toContain('3/10')
    expect(hud()).toContain('1 bien de 2')
    expect(hud()).toContain('href="/estudiar/geografia"')
    expect(hud()).not.toContain('<h1')
    expect(hud({ comoH1: true, salir: { onClick() {} } })).toMatch(/<h1[^>]*>Los ríos<\/h1>/)
    expect(pinta(h(SiguienteExamen, { ok: true, onClick() {} }))).toContain('Siguiente')
    expect(pinta(h(SiguienteExamen, { ultima: true, onClick() {} }))).toContain('Ver resultados')
  })
  it('una pregunta tipo test: la buena y la mala no se distinguen solo por el color', () => {
    const test = extra => pinta(h(PreguntaOpciones, { pregunta: '¿2 + 2?', opciones: ['3', '4'], onElegir() {}, ...extra }))
    expect(test()).not.toContain('✓')
    expect(test({ buena: 1, malas: [0], explicacion: 'Son cuatro' })).toMatch(/✗ 3.*✓ 4.*Son cuatro/s)
  })
  it('el resultado: la nota que verá el profe, los fallos y los botones', () => {
    const fin = (aciertos, extra = {}) => pinta(h(ResultadoExamen, {
      titulo: 'Los ríos', id: 'rios-montanas-test', resultados: Array.from({ length: 10 }, (_, i) => i < aciertos), onRepetir() {},
      actividad: { type: 'examen', game: 'rios-montanas-test', aciertos, total: 10, coinsEarned: aciertos * 20 }, acciones: [{ label: 'Otro nivel', to: '/examen' }], ...extra,
    }, h(RepasoExamen, { filas: [{ bien: false, texto: 'Ebro', detalle: 'Era el Tajo' }] })))
    expect(fin(9)).toContain('Sobresaliente')
    expect(fin(9)).toContain('Repetir examen')
    expect(fin(9)).toContain('Era el Tajo')
    expect(fin(4)).toContain('Suspenso')
    // Los de vidas piden más de la mitad: si se suspende, lo dice
    const exigente = { actividad: { type: 'examen', game: 'linea-temporal', aciertos: 7, total: 10, paraAprobar: 9, coinsEarned: 0 } }
    expect(fin(7, exigente)).toContain('Para aprobar hacen falta 9 de 10')
  })
})

// La regla (dic-2026): todo juego llena la pantalla del proyector y no obliga a
// bajar en un portátil ni en un móvil. HudPartida ya lo hace; sin él, la
// partida va dentro de <PantallaPartida>.
const A_SU_MANERA = ['rayos-x'] // la lámina ya ocupa todo el alto

describe('todos los juegos se ajustan a la pantalla', () => {
  const app = fs.readFileSync('src/App.jsx', 'utf8')
  // Con las versiones de un juego que tienen página propia (VARIANTES)
  const rutas = [...new Set([...Object.values(GAMES).map(g => g.route), ...Object.keys(VARIANTES).map(v => `/juegos/${v}`)].filter(r => r?.startsWith('/juegos/')))]
  it('con <HudPartida> o <PantallaPartida>', () => {
    const faltan = rutas.filter(r => {
      const m = app.match(new RegExp(`path="/?${r.slice(1)}"[^\\n]*?element=\\{[^\\n]*?<([A-Z]\\w+)(?: [^>]*)?/>`))
      const t = fs.readFileSync(`src/pages/${m[1]}.jsx`, 'utf8')
      const hud = /<HudPartida\b/.test(t) && !/<HudPartida[^>]*ajuste=\{false\}/.test(t)
      return !hud && !/<PantallaPartida\b/.test(t)
    }).map(r => r.slice('/juegos/'.length))
    expect(faltan).toEqual(A_SU_MANERA)
  })
})

// Y los exámenes: su cabecera (HudExamen) va en la propia página o en la pieza
// común que use (ExamenMC, MechanicExam, ExamenEscribe, ExamenColocar…).
describe('todos los exámenes se ajustan a la pantalla', () => {
  const lee = f => fs.readFileSync(f, 'utf8').replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '')
  const ajustado = (fichero, vistos = new Set()) => {
    if (vistos.has(fichero) || vistos.size > 40) return false
    vistos.add(fichero)
    const t = lee(fichero)
    if (/<(HudExamen|PantallaPartida)\b/.test(t)) return true
    return [...t.matchAll(/from '(\.[^']*(?:Exam|exam)[^']*)'/g)].some(([, ruta]) => {
      const f = path.join(path.dirname(fichero), ruta).replace(/(\.jsx)?$/, '.jsx')
      return fs.existsSync(f) && ajustado(f, vistos)
    })
  }
  // Los que tienen su ruta en App.jsx y no en el registro
  const PROPIOS = ['ExamenMatematicas', 'ExamenJuego', 'ExamenLineaTemporal', 'CicloOrdenExamen', 'Diagnostico', 'PortadasExamen', 'GeoRushExamen', 'GeoMapaExamen',
    'GeoMapaEspanaExamen', 'GeoMapaEEUUExamen', 'PorteroExamen', 'TrayectoriaExamen', 'NumPath', 'MatematicasPractica']
  const paginas = [...new Set([...Object.values(EXAMS).map(e => String(e.page ?? '').match(/pages\/(\w+)/)?.[1]).filter(Boolean), ...PROPIOS])]
  it('con <HudExamen> o <PantallaPartida>', () => {
    expect(paginas.length).toBeGreaterThan(200)
    expect(paginas.filter(p => !ajustado(`src/pages/${p}.jsx`))).toEqual([])
  })
  it('y su resultado es <ResultadoExamen> o <GameEndScreen>, nunca una pantalla hecha a mano', () => {
    const pinta = f => /<(ResultadoExamen|GameEndScreen|PantallaFinal)\b/.test(lee(f))
    const piezas = ['ExamenMC', 'MechanicExam', 'ExamenEscribe', 'ExamenColocar'].map(c => `src/components/${c}.jsx`)
    expect(piezas.filter(f => !pinta(f))).toEqual([])
    const conPieza = /<(ExamenMC|MechanicExam|ExamenEscribe|ExamenColocar)\b/
    expect(PROPIOS.map(p => `src/pages/${p}.jsx`).filter(f => !pinta(f) && !conPieza.test(lee(f)))).toEqual([])
  })
})
