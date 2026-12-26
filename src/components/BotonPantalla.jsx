// Pantalla completa, para proyectar un juego en clase. En el móvil no sale: ahí
// el juego ya ocupa toda la pantalla (y el iPhone no lo permite).
import { useSyncExternalStore } from 'react'
import { useLang } from '../context/LangContext'

const suscribir = cb => {
  document.addEventListener('fullscreenchange', cb)
  return () => document.removeEventListener('fullscreenchange', cb)
}
const puede = () => typeof document !== 'undefined' && !!document.fullscreenEnabled
const cambiar = () => {
  const p = document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.()
  p?.catch?.(() => {})
}

export default function BotonPantalla({ conTexto = false }) {
  const { tr } = useLang()
  const dentro = useSyncExternalStore(suscribir, () => !!document.fullscreenElement, () => false)
  if (!puede()) return null
  const texto = dentro
    ? tr({ es: 'Salir de pantalla completa', en: 'Exit full screen', ca: 'Surt de pantalla completa' })
    : tr({ es: 'Pantalla completa', en: 'Full screen', ca: 'Pantalla completa' })
  return (
    <button type="button" onClick={cambiar} title={texto} aria-label={texto}
      className={`hidden sm:inline-flex items-center justify-center gap-1.5 rounded-lg text-white/55 hover:text-white hover:bg-white/10 transition-colors ${conTexto ? 'px-2 py-1.5 text-[11px] font-bold leading-tight' : 'w-8 h-8'}`}>
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dentro ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
      </svg>
      {conTexto && texto}
    </button>
  )
}
