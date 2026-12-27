// Tira fina de arriba cuando un juego va dentro de otra web: de dónde es, la
// privacidad y abrirlo en grande. También hace que los enlaces a otras páginas
// se abran en una pestaña nueva, para no perder el juego que puso el profe.
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { saleDelMarco, WEB } from '../lib/insertado'
import { soloTema } from '../lib/temaEnDireccion'

export default function TiraInsertado() {
  const { tr, localPath } = useLang()
  const { pathname, search } = useLocation()

  useEffect(() => {
    const abre = e => {
      const a = e.target.closest?.('a[href]')
      if (!a || a.target === '_blank' || e.defaultPrevented || !saleDelMarco(a.href, window.location.href)) return
      // Si el aula virtual no deja abrir pestañas, el enlace sigue como siempre
      if (!window.open(a.href, '_blank')) return
      e.preventDefault()
      e.stopPropagation()
    }
    // En captura: antes de que el enlace del router cambie la página del marco
    window.addEventListener('click', abre, true)
    return () => window.removeEventListener('click', abre, true)
  }, [])

  const fuera = { target: '_blank', rel: 'noopener' }
  return (
    <div className="flex items-center gap-4 h-9 px-3 bg-black/30 border-b border-white/[0.07] text-xs">
      <a href={WEB + localPath('/')} {...fuera} className="shrink-0"><img src="/logo.svg" alt="Tuthor" className="h-4 w-auto" /></a>
      <a href={WEB + localPath('/privacidad')} {...fuera} className="ml-auto text-white/45 hover:text-white">{tr({ es: 'Privacidad', en: 'Privacy', ca: 'Privacitat' })}</a>
      <a href={WEB + pathname + soloTema(search)} {...fuera} className="shrink-0 font-bold text-white/85 hover:text-white">{tr({ es: 'Abrir en Tuthor ↗', en: 'Open in Tuthor ↗', ca: 'Obre a Tuthor ↗' })}</a>
    </div>
  )
}
