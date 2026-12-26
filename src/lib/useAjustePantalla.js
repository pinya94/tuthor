// La partida, del tamaño de la ventana: grande en el proyector y sin bajar en
// el portátil y en el móvil. Las cuentas están en lib/ajustePantalla.js.
//
// HudPartida ya lo usa, así que un juego con el marcador común no hace nada.
// Con cabecera propia: const { ref } = useAjustePantalla({ propia: true }) y
// esa ref en la caja que ocupa toda la pantalla de la partida.
//
// Para que nada salte jugando: el tamaño se elige al empezar (dejando sitio
// para la corrección) y ya solo se encoge si algo no cabe. Si es la corrección
// lo que no cabe, se encoge mientras se lee y con la ronda siguiente vuelve.
import { useLayoutEffect, useRef, useState } from 'react'
import { agranda, encaja, zoomFiable, ZOOM_MIN } from './ajustePantalla'

const RESERVA = 90 // lo que suele crecer un juego al corregir (medido en 80)…
const RESERVA_LADO = 60 // …y si «Seguir» sale al lado (RitmoPartida)
const LADO_MIN = 1000 // ancho de ventana desde el que cabe el marcador al lado
const LADO_ALTO = 350 // lo que ocupa el marcador puesto al lado
const crecido = {} // por juego: lo que creció de verdad al corregir
const tamano = {} // por juego: el de la partida, para las pantallas de entremedias

let partidas = 0 // pantallas de partida montadas (StrictMode monta dos veces)
function enPartida(si) {
  partidas += si ? 1 : -1
  document.documentElement.classList.toggle('jugando', partidas > 0)
}

const leerScroll = () => Math.max(window.scrollY, document.body.scrollTop)
const escribiendo = () => /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName ?? '')
const altoCookies = () => parseFloat(document.body.style.getPropertyValue('--alto-cookies')) || 0 // el aviso, si aún está abajo
const conMargen = e => e.offsetHeight + (parseFloat(getComputedStyle(e).marginBottom) || 0)

export function useAjustePantalla({ propia = false, activo = true, puedeLado = false, corrigiendo = false, centrado = false, lleno = false, conMenu = false, ancho, reserva = RESERVA, reservaLado = RESERVA_LADO, nivel } = {}) {
  const ref = useRef(null)
  const [lado, setLado] = useState(false)
  const m = useRef({ zoom: 1, base: 1, hueco: 0, lado: false, marcador: 0, juego: 0, corrigiendo: false, paso: () => {} })

  // Con la partida en pantalla, el menú se aparta en el móvil (index.css) y se
  // empieza arriba del todo.
  useLayoutEffect(() => {
    if (!conMenu) enPartida(true)
    if (leerScroll() > 0) { window.scrollTo(0, 0); document.body.scrollTop = 0 }
    return () => { if (!conMenu) enPartida(false) }
  }, [conMenu])

  useLayoutEffect(() => {
    const caja = propia ? ref.current : ref.current?.parentElement
    if (!activo || !caja) return
    const s = m.current
    const clave = window.location.pathname
    const conZoom = zoomFiable()
    const pon = z => {
      s.zoom = conZoom ? z : 1
      caja.style.zoom = conZoom ? z : ''
      caja.style.setProperty('--zoom', s.zoom)
      caja.style.setProperty('--hueco', `${s.hueco / s.zoom}px`)
      if (propia) caja.style.minHeight = 'var(--hueco)'
    }

    const cima = () => caja.getBoundingClientRect().top + leerScroll()
    const pide = () => Math.max(caja.offsetHeight, s.lado && ref.current ? ref.current.offsetTop + ref.current.offsetHeight + 12 : 0)

    // Encoge lo justo para que quepa. Al cambiar de tamaño el texto puede
    // partirse de otra forma: se comprueba otra vez.
    const ajusta = () => {
      if (lleno) return
      for (let i = 0; conZoom && i < 4; i++) {
        const alto = pide() * s.zoom
        if (alto <= s.hueco + 1 || s.zoom <= ZOOM_MIN) break
        pon(Math.max(ZOOM_MIN, (s.zoom * s.hueco) / alto))
      }
      if (s.corrigiendo) crecido[clave] = Math.max(crecido[clave] ?? 0, caja.offsetHeight - (s.lado ? 0 : s.marcador) - s.juego)
      else {
        s.base = s.zoom
        if (!centrado) tamano[clave] = s.zoom
      }
      // El pie de la web, siempre fuera de la vista
      caja.style.marginBottom = `${Math.max(0, s.hueco / s.zoom - caja.offsetHeight)}px`
    }
    // Con cada cambio de la partida: la ronda nueva recupera su tamaño. Y si ha
    // salido algo encima (el aviso de un reto en directo), se mide otra vez.
    s.paso = corrige => {
      if (Math.abs(cima() - s.cima) > 4) mide()
      if (s.corrigiendo && !corrige && s.zoom !== s.base) pon(s.base)
      s.corrigiendo = corrige
      ajusta()
    }

    const mide = () => {
      pon(1)
      if (!lleno) caja.style.minHeight = '0px'
      caja.style.marginBottom = '0px'
      s.cookies = altoCookies()
      s.cima = cima()
      s.hueco = window.innerHeight - s.cookies - s.cima
      if (lleno) return pon(agranda(document.documentElement.clientWidth, s.hueco))
      // Dónde está de verdad ahora, no dónde se ha decidido ponerlo
      const alLado = !propia && getComputedStyle(ref.current).position === 'absolute'
      if (!propia && !alLado) s.marcador = conMargen(ref.current)
      s.juego = caja.offsetHeight - (alLado ? 0 : s.marcador)
      const juegoAncho = ancho ?? Math.max(Math.min(propia ? 360 : 480, caja.clientWidth - 24), ...[...caja.children].filter(e => e !== ref.current).map(e => e.offsetWidth))
      const cabeLado = puedeLado && window.innerWidth >= LADO_MIN
      const crece = crecido[clave] ?? (cabeLado ? reservaLado : reserva)
      const r = encaja({
        pantallaAncho: document.documentElement.clientWidth, hueco: s.hueco, juegoAncho, marcadorAlto: s.marcador,
        juegoAlto: Math.max(s.juego, cabeLado ? LADO_ALTO : 0),
        reserva: Math.max(0, Math.min(crece, s.juego * 0.35)),
        puedeLado: cabeLado,
      })
      caja.style.setProperty('--juego', `${juegoAncho}px`)
      s.lado = r.lado
      setLado(r.lado)
      pon(centrado ? Math.min(r.zoom, tamano[clave] ?? 1) : r.zoom)
      s.base = s.zoom
      if (propia || !r.lado) ajusta()
    }
    mide()

    const ojo = new ResizeObserver(ajusta)
    ojo.observe(caja)
    const ojoCookies = new ResizeObserver(() => { if (altoCookies() !== s.cookies) mide() })
    ojoCookies.observe(document.body)
    let anchoVentana = window.innerWidth, altoVentana = window.innerHeight, marco
    const ventana = () => {
      const dAlto = Math.abs(window.innerHeight - altoVentana)
      if (window.innerWidth === anchoVentana) {
        // En el móvil la barra del navegador va y viene, y el teclado tapa
        // media pantalla: eso no es cambiar de tamaño.
        if (!dAlto || escribiendo() || (dAlto < 130 && matchMedia('(pointer: coarse)').matches)) return
      }
      anchoVentana = window.innerWidth; altoVentana = window.innerHeight
      cancelAnimationFrame(marco)
      marco = requestAnimationFrame(mide)
    }
    // A pantalla completa se va el menú de arriba, aunque la ventana mida igual
    const completa = () => { cancelAnimationFrame(marco); marco = requestAnimationFrame(mide) }
    window.addEventListener('resize', ventana)
    document.addEventListener('fullscreenchange', completa)
    return () => {
      ojo.disconnect()
      ojoCookies.disconnect()
      cancelAnimationFrame(marco)
      window.removeEventListener('resize', ventana)
      document.removeEventListener('fullscreenchange', completa)
      s.paso = () => {}
      for (const p of ['zoom', 'min-height', 'margin-bottom', '--juego', '--zoom', '--hueco']) caja.style.removeProperty(p)
    }
  }, [propia, activo, puedeLado, centrado, lleno, ancho, reserva, reservaLado, nivel])

  // Antes de que se pinte. (Recién decidido el sitio del marcador, aún no se ha
  // movido: se espera a la vuelta siguiente.)
  useLayoutEffect(() => {
    if (activo && m.current.lado === lado) m.current.paso(corrigiendo)
  })

  return { ref, lado }
}
