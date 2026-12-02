// «¿Te avisamos cuando haya juegos nuevos?» — suscribirse a las novedades en
// un paso (petición del usuario, 2-dic-2026): con cuenta, un botón; sin
// cuenta, el correo. Dice claro qué se manda (solo correos informativos) y
// que la baja es cuando quieras. No sale en sesiones de niño (no tienen
// correo), a quien ya está apuntado ni a quien la cerró (localStorage).
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { getNovedades, setNovedades, suscribirCorreo, correoValido } from '../lib/novedades'
import { trackEvent } from '../lib/analytics'

const CLAVE = 'tuthor-novedades-tarjeta' // 'cerrada' | 'apuntado'
const leer = () => { try { return localStorage.getItem(CLAVE) } catch { return null } }
const guardar = v => { try { localStorage.setItem(CLAVE, v) } catch { /* sin almacenamiento */ } }

export default function SuscribirNovedades({ origen = '', className = '' }) {
  const { user, childMode } = useAuth()
  const { tr, localPath } = useLang()
  const [estado, setEstado] = useState(() => (leer() ? 'oculta' : 'ofrecer')) // ofrecer | enviando | hecho | oculta
  const [correo, setCorreo] = useState('')
  const [error, setError] = useState('')
  // Con cuenta: ¿ya está apuntado? (null mientras se consulta)
  const [yaDe, setYaDe] = useState({ uid: null, ya: null })

  useEffect(() => {
    if (!user) return
    let vivo = true
    getNovedades(user.uid)
      .then(ya => { if (vivo) setYaDe({ uid: user.uid, ya }) })
      .catch(() => { if (vivo) setYaDe({ uid: user.uid, ya: false }) })
    return () => { vivo = false }
  }, [user])

  const yaApuntado = user ? (yaDe.uid === user.uid ? yaDe.ya : null) : false
  if (estado === 'oculta' || childMode || (estado !== 'hecho' && yaApuntado !== false)) return null

  async function apuntar(e) {
    e?.preventDefault()
    setError('')
    if (!user && !correoValido(correo)) { setError(tr({ es: 'Escribe un correo válido.', en: 'Please enter a valid email.', ca: 'Escriu un correu vàlid.' })); return }
    setEstado('enviando')
    try {
      if (user) await setNovedades(user.uid, true)
      else await suscribirCorreo(correo, origen)
      guardar('apuntado')
      trackEvent('newsletter_signup', { method: user ? 'cuenta' : 'correo', origen })
      setEstado('hecho')
    } catch {
      setEstado('ofrecer')
      setError(tr({ es: 'No se ha podido guardar. Prueba otra vez.', en: 'It could not be saved. Please try again.', ca: 'No s’ha pogut desar. Torna-ho a provar.' }))
    }
  }
  const cerrar = () => { guardar('cerrada'); setEstado('oculta') }

  if (estado === 'hecho') {
    return (
      <div className={`rounded-2xl border border-green-400/30 bg-green-500/10 px-4 py-3 text-center ${className}`}>
        <p className="text-green-300 font-bold">✓ {tr({ es: '¡Apuntado! Te avisaremos de las novedades.', en: 'You’re in! We’ll let you know what’s new.', ca: 'Apuntat! T’avisarem de les novetats.' })}</p>
        <p className="text-white/45 text-xs mt-0.5">{tr({ es: 'Puedes darte de baja cuando quieras.', en: 'You can unsubscribe at any time.', ca: 'Et pots donar de baixa quan vulguis.' })}</p>
      </div>
    )
  }

  return (
    <form onSubmit={apuntar} className={`relative rounded-2xl border border-violet-400/30 bg-violet-500/10 px-4 py-4 ${className}`}>
      <button type="button" onClick={cerrar} aria-label={tr({ es: 'Cerrar', en: 'Close', ca: 'Tancar' })}
        className="absolute top-2 right-2 w-8 h-8 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/10">✕</button>
      <p className="text-white font-black pr-8">✉️ {tr({ es: '¿Te avisamos cuando haya juegos nuevos?', en: 'Shall we tell you when there are new games?', ca: 'T’avisem quan hi hagi jocs nous?' })}</p>
      <p className="text-white/60 text-sm mt-1 leading-snug">
        {tr({ es: 'Solo correos informativos: juegos nuevos y otras novedades de Tuthor. Nada de publicidad, y te das de baja cuando quieras.', en: 'Only informative emails: new games and other Tuthor news. No advertising, and you can unsubscribe whenever you like.', ca: 'Només correus informatius: jocs nous i altres novetats de Tuthor. Res de publicitat, i et dones de baixa quan vulguis.' })}
      </p>
      <div className="flex flex-col sm:flex-row gap-2 mt-3">
        {!user && (
          <input type="email" inputMode="email" autoComplete="email" value={correo} onChange={e => setCorreo(e.target.value)}
            placeholder={tr({ es: 'tu@correo.com', en: 'you@email.com', ca: 'tu@correu.com' })}
            aria-label={tr({ es: 'Tu correo', en: 'Your email', ca: 'El teu correu' })}
            className="flex-1 min-w-0 rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-white placeholder-white/35 focus:outline-none focus:border-violet-300" />
        )}
        <button type="submit" disabled={estado === 'enviando'}
          className={`${user ? 'w-full' : ''} rounded-xl bg-violet-500 hover:bg-violet-400 disabled:opacity-50 text-white font-black px-5 py-2.5`}>
          {estado === 'enviando' ? '…' : tr({ es: 'Avisadme', en: 'Keep me posted', ca: 'Aviseu-me' })}
        </button>
      </div>
      {error && <p className="text-red-300 text-xs mt-2">{error}</p>}
      <p className="text-white/35 text-[11px] mt-2 leading-snug">
        {!user && tr({ es: 'Si tienes menos de 14 años, pídeselo a tu madre, padre o tutor. ', en: 'If you are under 14, ask a parent or guardian. ', ca: 'Si tens menys de 14 anys, demana-ho a la teva mare, pare o tutor. ' })}
        <Link to={localPath('/privacidad')} className="underline hover:text-white/60">{tr({ es: 'Privacidad', en: 'Privacy', ca: 'Privacitat' })}</Link>
      </p>
    </form>
  )
}
