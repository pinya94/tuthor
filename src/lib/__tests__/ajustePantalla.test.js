import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { LangProvider } from '../../context/LangContext'
import { GAMES } from '../games'
import { agranda, encaja, ZOOM_MAX, ZOOM_MIN } from '../ajustePantalla'
import { HudPartida, PanelRespuesta } from '../../components/RitmoPartida'
import PantallaPartida from '../../components/PantallaPartida'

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
})

// La regla (dic-2026): todo juego llena la pantalla del proyector y no obliga a
// bajar en un portátil ni en un móvil. HudPartida ya lo hace; sin él, la
// partida va dentro de <PantallaPartida>.
const A_SU_MANERA = ['rayos-x'] // la lámina ya ocupa todo el alto

describe('todos los juegos se ajustan a la pantalla', () => {
  const app = fs.readFileSync('src/App.jsx', 'utf8')
  const rutas = [...new Set(Object.values(GAMES).map(g => g.route).filter(r => r?.startsWith('/juegos/')))]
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
