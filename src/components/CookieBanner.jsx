// Aviso de cookies: una tira abajo que no bloquea la página. «Aceptar» y
// «Solo necesarias» pesan lo mismo. Se vuelve a abrir desde el pie (PieLegal).
import { useEffect, useRef, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { alAbrirCookies, retirarAnalitica, sinAvisoCookies } from '../lib/consent'

const STORAGE_KEY = 'tuthor_cookie_consent'

export function leerConsentimiento() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) } catch { return null }
}

export default function CookieBanner({ onConsent }) {
  const { tr, localPath } = useLang()
  const lugar = useLocation()
  const [pendiente, setPendiente] = useState(() => !leerConsentimiento())
  const [abierto, setAbierto] = useState(false) // lo ha pedido desde el pie

  useEffect(() => alAbrirCookies(() => setAbierto(true)), [])

  // Mientras está abierto, la página deja hueco debajo: en un móvil pequeño
  // tapaba el «Comprobar» de algunos juegos aunque se bajara hasta el final.
  // Las barras fijas abajo (tienda, editor) suben con --alto-cookies.
  const visible = abierto || (pendiente && !sinAvisoCookies(lugar))
  const caja = useRef(null)
  useEffect(() => {
    if (!visible || !caja.current) return
    const mide = () => {
      const alto = `${caja.current?.offsetHeight ?? 0}px`
      document.body.style.paddingBottom = alto
      document.body.style.setProperty('--alto-cookies', alto)
    }
    mide()
    const ro = new ResizeObserver(mide)
    ro.observe(caja.current)
    return () => {
      ro.disconnect()
      document.body.style.paddingBottom = ''
      document.body.style.removeProperty('--alto-cookies')
    }
  }, [visible])

  function elegir(analytics) {
    const antes = leerConsentimiento()
    const prefs = { essential: true, analytics }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prefs, ts: Date.now() })) } catch { /* sin almacenamiento */ }
    setPendiente(false); setAbierto(false)
    if (!analytics && antes?.analytics === true) return retirarAnalitica()
    onConsent?.(prefs)
  }

  if (!visible) return null

  const boton = 'flex-1 sm:flex-none rounded-lg bg-white text-slate-900 hover:bg-white/85 font-bold text-sm px-4 py-2 transition-colors'
  return (
    <div ref={caja} data-web role="region" aria-label="Cookies" className="fixed inset-x-0 bottom-0 z-[9999] px-2 pb-2 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-xl border border-white/15 bg-[#0d1324] shadow-2xl px-4 py-3 sm:flex sm:items-center sm:gap-4">
        <p className="text-white/80 text-xs sm:text-sm leading-snug sm:flex-1">
          {tr({ es: '🍪 ¿Nos dejas contar las visitas con cookies de analítica?', en: '🍪 May we count visits with analytics cookies?', ca: '🍪 Ens deixes comptar les visites amb galetes d’analítica?' })}{' '}
          <Link to={localPath('/privacidad')} className="underline hover:text-white">{tr({ es: 'Más información', en: 'More info', ca: 'Més informació' })}</Link>
        </p>
        <div className="flex gap-2 mt-2 sm:mt-0">
          <button type="button" onClick={() => elegir(false)} className={boton}>{tr({ es: 'Solo necesarias', en: 'Necessary only', ca: 'Només necessàries' })}</button>
          <button type="button" onClick={() => elegir(true)} className={boton}>{tr({ es: 'Aceptar', en: 'Accept', ca: 'Acceptar' })}</button>
        </div>
      </div>
    </div>
  )
}
