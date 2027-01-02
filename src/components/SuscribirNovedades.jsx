// «¿Te avisamos cuando haya juegos nuevos?» en /novedades. Prioridad del
// usuario (2-dic-2026): que la gente juegue y se registre; las novedades se
// ofrecen al registrarse (casilla en AuthModal), no interrumpiendo partidas.
// Aquí: con cuenta, un botón; sin cuenta, «Crea tu cuenta y te avisamos»,
// que abre el registro con la casilla ya marcada (lo ha pedido). No sale en
// sesiones de niño (sin correo) ni a quien ya está apuntado.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { getNovedades, setNovedades } from '../lib/novedades'
import { trackEvent } from '../lib/analytics'
import AuthModal from './AuthModal'
import { auth } from '../lib/firebase'

export default function SuscribirNovedades({ origen = '', className = '' }) {
  const { user, childMode } = useAuth()
  const { tr, localPath } = useLang()
  const [estado, setEstado] = useState('ofrecer') // ofrecer | enviando | hecho
  const [registro, setRegistro] = useState(false)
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
  if (childMode || (estado !== 'hecho' && yaApuntado !== false)) return null

  async function apuntar() {
    if (!user) { setRegistro(true); return }
    setEstado('enviando')
    try {
      await setNovedades(user.uid, true)
      trackEvent('newsletter_signup', { method: 'cuenta', origen })
      setEstado('hecho')
    } catch { setEstado('ofrecer') }
  }

  if (estado === 'hecho') {
    return (
      <div className={`rounded-2xl border border-green-400/30 bg-green-500/10 px-4 py-3 text-center ${className}`}>
        <p className="text-green-300 font-bold">✓ {tr({ es: '¡Apuntado! Te avisaremos de las novedades.', en: 'You’re in! We’ll let you know what’s new.', ca: 'Apuntat! T’avisarem de les novetats.' })}</p>
        <p className="text-white/45 text-xs mt-0.5">{tr({ es: 'Puedes darte de baja cuando quieras desde tu perfil.', en: 'You can unsubscribe at any time from your profile.', ca: 'Et pots donar de baixa quan vulguis des del teu perfil.' })}</p>
      </div>
    )
  }

  return (
    <div className={`rounded-2xl border border-violet-400/30 bg-violet-500/10 px-4 py-4 ${className}`}>
      <p className="text-white font-black">✉️ {tr({ es: '¿Te avisamos cuando haya juegos nuevos?', en: 'Shall we tell you when there are new games?', ca: 'T’avisem quan hi hagi jocs nous?' })}</p>
      <p className="text-white/60 text-sm mt-1 leading-snug">
        {tr({ es: 'Solo correos informativos: juegos nuevos y otras novedades de Tuthor. Nada de publicidad, y te das de baja cuando quieras.', en: 'Only informative emails: new games and other Tuthor news. No advertising, and you can unsubscribe whenever you like.', ca: 'Només correus informatius: jocs nous i altres novetats de Tuthor. Res de publicitat, i et dones de baixa quan vulguis.' })}
      </p>
      <button type="button" onClick={apuntar} disabled={estado === 'enviando'}
        className="w-full mt-3 rounded-xl bg-violet-500 hover:bg-violet-400 disabled:opacity-50 text-white font-black px-5 py-2.5">
        {estado === 'enviando' ? '…' : user
          ? tr({ es: 'Avisadme', en: 'Keep me posted', ca: 'Aviseu-me' })
          : tr({ es: 'Crea tu cuenta y te avisamos', en: 'Create your account and we’ll keep you posted', ca: 'Crea el teu compte i t’avisem' })}
      </button>
      {!user && <p className="text-white/40 text-xs mt-2 text-center">{tr({ es: 'Con la cuenta, además, se guardan tus partidas y tus monedas.', en: 'With an account, your games and coins are saved too.', ca: 'Amb el compte, a més, es desen les teves partides i monedes.' })}</p>}
      <p className="text-white/35 text-[11px] mt-2 text-center"><Link to={localPath('/privacidad')} className="underline hover:text-white/60">{tr({ es: 'Privacidad', en: 'Privacy', ca: 'Privacitat' })}</Link></p>
      {registro && (
        <AuthModal sitio="novedades" novedadesInicial onClose={() => setRegistro(false)}
          onSuccess={() => {
            setRegistro(false)
            // Solo «apuntado» si de verdad dejó marcada la casilla del registro
            const uid = auth.currentUser?.uid
            if (uid) getNovedades(uid).then(ya => { if (ya) { trackEvent('newsletter_signup', { method: 'registro', origen }); setEstado('hecho') } }).catch(() => {})
          }} />
      )}
    </div>
  )
}
