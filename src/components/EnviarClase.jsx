// «Enviar a mi clase»: el botón a la vista en la portada de cada juego, examen
// y ficha. Abre ahí mismo las formas de enviarlo (CompartirClase). Antes era un
// texto gris al pie —en los exámenes, tres pantallas más abajo— y los profes
// copiaban la dirección a mano.
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { estaInsertado } from '../lib/insertado'
import CompartirClase from './CompartirClase'

export default function EnviarClase({ ruta, ancho = false, className = '' }) {
  const { tr } = useLang()
  const { pathname } = useLocation()
  const [abierto, setAbierto] = useState(false)
  const alterna = () => {
    if (!abierto) trackEvent('profe_comparte_abrir', { item_id: ruta ?? pathname })
    setAbierto(a => !a)
  }
  if (estaInsertado()) return null // ya está en la clase
  return (
    <div className={`${className} ${ancho ? '' : 'text-center'}`}>
      <button type="button" onClick={alterna} aria-expanded={abierto}
        className={`${ancho ? 'w-full flex' : 'inline-flex'} items-center justify-center gap-2 rounded-xl border border-white/20 hover:border-white/45 bg-white/[0.05] hover:bg-white/[0.09] px-5 py-2.5 text-white font-bold text-sm transition-colors`}>
        <span aria-hidden="true">🏫</span>{tr({ es: 'Enviar a mi clase', en: 'Send to my class', ca: 'Enviar a la meva classe' })}
        <svg viewBox="0 0 24 24" className={`w-4 h-4 text-white/55 transition-transform ${abierto ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {abierto && (
        <div className="mt-2 rounded-2xl border border-white/[0.08] bg-[#141b2e] p-4 text-left">
          <CompartirClase ruta={ruta} />
        </div>
      )}
    </div>
  )
}
