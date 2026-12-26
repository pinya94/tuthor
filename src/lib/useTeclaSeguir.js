// «Seguir» y «Siguiente» también con Enter o Espacio, esté donde esté el foco.
// El mismo Enter que cierra la pregunta (p. ej. sentar el último instrumento con
// el teclado) no debe «pulsar» también el botón y saltarse la corrección:
// durante los primeros GUARDA_MS no se hace caso.
import { useCallback, useEffect, useRef } from 'react'

const GUARDA_MS = 350

// → lo que tiene que hacer el botón al pulsarlo
export function useTeclaSeguir(btn, activo, onSeguir) {
  const listoEn = useRef(0)
  const accion = useRef(onSeguir)
  useEffect(() => { accion.current = onSeguir }, [onSeguir])
  const seguir = useCallback(() => { if (performance.now() >= listoEn.current) accion.current() }, [])
  useEffect(() => {
    if (!activo) return
    listoEn.current = performance.now() + GUARDA_MS
    btn.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
    const foco = setTimeout(() => btn.current?.focus({ preventScroll: true }), GUARDA_MS)
    // Si el foco está en el botón, ya lo pulsa el propio navegador
    const k = e => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      if (e.target === btn.current) return
      const t = e.target?.tagName
      if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SUMMARY' || (t === 'BUTTON' && !e.target.disabled)) return
      e.preventDefault()
      seguir()
    }
    window.addEventListener('keydown', k)
    return () => { clearTimeout(foco); window.removeEventListener('keydown', k) }
  }, [activo, btn, seguir])
  return seguir
}
