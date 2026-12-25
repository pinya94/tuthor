import { useEffect } from 'react'

// Pregunta antes de salir de una página con algo a medias. Al cerrar o recargar
// ya pregunta el navegador (beforeunload), pero un enlace de la propia web no
// recarga nada: «← Mis exámenes» o el menú se llevaban el trabajo sin decirlo.
//
// Se escucha en captura para llegar antes que React Router, y solo los enlaces
// que cambian esta misma página: los que abren otra pestaña no pierden nada. El
// botón «atrás» del navegador no se puede parar con <BrowserRouter>.
export function useSinGuardar(sucio, texto) {
  useEffect(() => {
    if (!sucio) return
    const alCerrar = e => { e.preventDefault(); e.returnValue = '' }
    const alPulsar = e => {
      const a = e.target.closest?.('a[href]')
      if (!a || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      if ((a.target && a.target !== '_self') || a.origin !== window.location.origin) return
      if (window.confirm(texto)) return
      e.preventDefault(); e.stopPropagation()
    }
    window.addEventListener('beforeunload', alCerrar)
    document.addEventListener('click', alPulsar, true)
    return () => {
      window.removeEventListener('beforeunload', alCerrar)
      document.removeEventListener('click', alPulsar, true)
    }
  }, [sucio, texto])
}
