// Página nueva, pantalla arriba. React Router no toca el scroll: al entrar en
// un juego con la lista bajada, el juego se abría también bajado y tapaba el
// marcador (o el pentagrama entero). Al volver atrás, la página recupera el
// sitio donde estaba: se apunta por cada entrada del historial.
//
// useLayoutEffect y no useEffect: así va antes que las páginas que bajan a un
// punto suyo al montarse (Profesores, por ejemplo) y no les pisa el scroll.
import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const sinIdioma = p => p.replace(/^\/(en|ca)(?=\/|$)/, '') || '/'
// Según el navegador, el que se desplaza es body o el documento
const leer = () => Math.max(window.scrollY, document.body.scrollTop)
const poner = y => { window.scrollTo(0, y); document.body.scrollTop = y }

const ESPERA_MS = 1500 // una lista que carga tarde aún no tiene altura para bajar

export default function EmpezarArriba() {
  const { pathname, hash, key } = useLocation()
  const tipo = useNavigationType()
  const ruta = sinIdioma(pathname) // cambiar de idioma no mueve la página
  const rutaAnterior = useRef(ruta)
  const claveActual = useRef(key)
  const sitios = useRef(new Map())

  useEffect(() => {
    const apunta = () => sitios.current.set(claveActual.current, leer())
    document.addEventListener('scroll', apunta, { capture: true, passive: true })
    return () => document.removeEventListener('scroll', apunta, { capture: true })
  }, [])

  useLayoutEffect(() => {
    claveActual.current = key
    if (rutaAnterior.current === ruta) return
    rutaAnterior.current = ruta
    if (tipo !== 'POP') {
      if (!hash) poner(0)
      return
    }
    const sitio = sitios.current.get(key)
    if (sitio === undefined) return
    const limite = performance.now() + ESPERA_MS
    let marco
    const intenta = () => {
      poner(sitio)
      if (leer() < sitio - 2 && performance.now() < limite) marco = requestAnimationFrame(intenta)
    }
    intenta()
    // Si la persona toca la pantalla, manda ella
    const suelta = () => cancelAnimationFrame(marco)
    window.addEventListener('touchstart', suelta, { passive: true, once: true })
    window.addEventListener('wheel', suelta, { passive: true, once: true })
    return () => {
      suelta()
      window.removeEventListener('touchstart', suelta)
      window.removeEventListener('wheel', suelta)
    }
  }, [ruta, tipo, hash, key])
  return null
}
