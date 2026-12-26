// Las pantallas de resultado, a la medida de la ventana: lo principal (los
// puntos o la nota y «Jugar de nuevo») entero a la vista y grande en un
// proyector; lo demás sigue debajo. Se mide al salir y si cambia la ventana, no
// cuando se abre algo («Compartir»): no puede encogerse lo que se está tocando.
import { useLayoutEffect, useRef } from 'react'
import { tamanoFinal, zoomFiable } from './ajustePantalla'

// → ref de la caja. Lo que tiene que verse sin bajar lleva data-a-la-vista; el
// resto de botones, data-acciones: solo cuentan si van al lado
export function useTamanoFinal() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const caja = ref.current
    window.scrollTo(0, 0)
    document.body.scrollTop = 0
    if (!caja || !zoomFiable()) return
    const mide = () => {
      caja.style.zoom = 1
      const cima = caja.getBoundingClientRect().top
      const alto = sel => Math.max(0, ...[...caja.querySelectorAll(sel)].map(e => e.getBoundingClientRect().bottom)) - cima
      const z = tamanoFinal({
        pantallaAncho: document.documentElement.clientWidth, ancho: caja.offsetWidth, alto: alto('[data-a-la-vista]'),
        altoTodo: getComputedStyle(caja).display === 'grid' ? alto('[data-acciones]') : 0,
        hueco: window.innerHeight - (cima + Math.max(window.scrollY, document.body.scrollTop)) - (parseFloat(document.body.style.getPropertyValue('--alto-cookies')) || 0),
      })
      caja.style.zoom = z
      caja.style.setProperty('--zoom', z)
    }
    mide()
    let marco, ancho = window.innerWidth
    const otra = () => { cancelAnimationFrame(marco); marco = requestAnimationFrame(mide) }
    // En el móvil la barra del navegador va y viene al deslizar: eso no cuenta
    const ventana = () => { if (window.innerWidth !== ancho || !matchMedia('(pointer: coarse)').matches) { ancho = window.innerWidth; otra() } }
    window.addEventListener('resize', ventana)
    document.addEventListener('fullscreenchange', otra)
    return () => {
      cancelAnimationFrame(marco)
      window.removeEventListener('resize', ventana)
      document.removeEventListener('fullscreenchange', otra)
    }
  }, [])
  return ref
}
