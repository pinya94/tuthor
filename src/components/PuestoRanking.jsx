// Línea bajo las monedas de GameEndScreen: «🏆 Hoy vas el 12.º» con enlace al
// ranking (/top). Con cuenta, saveActivity ya suma los puntos (evento
// tuthor:ranking-actualizado). Sin cuenta, se suman aquí como invitado, con
// apodo (sesión anónima, lib/ranking.js → sumarComoInvitado), y debajo va la
// invitación a registrarse, que no espera a que el ranking conteste.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import InvitaRegistro from './InvitaRegistro'
import { periodos, getMiPuesto, sumarComoInvitado, apodoTexto, apodoDe } from '../lib/ranking'

export default function PuestoRanking({ user, coins, game, score }) {
  const [mio, setMio] = useState(null)
  const [invitado, setInvitado] = useState(null) // uid anónimo con el que ha sumado
  const suma = useRef(null) // una por partida, aunque el efecto se repita

  useEffect(() => {
    if (!coins || user === undefined) return
    let vivo = true
    const leer = uid => getMiPuesto(periodos().hoy, uid).then(m => { if (vivo && m) setMio(m) })
    if (user) {
      const alSumar = () => leer(user.uid)
      window.addEventListener('tuthor:ranking-actualizado', alSumar)
      const t = setTimeout(alSumar, 4000) // por si el evento llegó antes de montar
      return () => { vivo = false; window.removeEventListener('tuthor:ranking-actualizado', alSumar); clearTimeout(t) }
    }
    suma.current ??= sumarComoInvitado(coins)
    suma.current.then(uid => {
      if (!vivo || !uid) return
      setInvitado(uid)
      return leer(uid)
    })
    return () => { vivo = false }
  }, [user, coins])

  if (!coins) return null
  return (
    <>
      {/* Sin cuenta, sitio fijo de dos líneas en el móvil: llega más tarde y movería la invitación */}
      <div className={user === null ? 'mt-1.5 min-h-11 sm:min-h-7 grid place-items-center' : ''}><LineaPuesto user={user} mio={mio} invitado={user ? null : invitado} /></div>
      {user === null && <InvitaRegistro actividad={{ type: 'juego', game, score, coinsEarned: coins }} />}
    </>
  )
}

function LineaPuesto({ user, mio, invitado }) {
  const { lang, tr, localPath } = useLang()
  if (!mio) {
    if (user) return null
    return (
      <Link to={localPath('/top')} className="text-sm text-white/50 hover:text-white/80">
        🏆 {tr({ es: 'Ver el ranking de hoy', en: 'See today’s leaderboard', ca: 'Veure el rànquing d’avui' })} →
      </Link>
    )
  }
  const apodo = invitado ? apodoTexto(apodoDe(invitado), lang) : null
  return (
    <Link to={localPath('/top')} className={`text-sm font-bold text-amber-300 hover:text-amber-200 leading-snug ${user ? 'inline-block mt-2' : ''}`}>
      <span className="inline-block">🏆 {tr({ es: `Hoy vas el ${mio.puesto}.º de ${mio.total}`, en: `Today you’re #${mio.puesto} of ${mio.total}`, ca: `Avui vas el ${mio.puesto}è de ${mio.total}` })}</span>{' '}
      {apodo && <span className="inline-block text-white/60 font-semibold">{tr({ es: 'como', en: 'as', ca: 'com' })} {apodo.emoji} {apodo.texto}</span>}
      {' · '}<span className="inline-block">{tr({ es: 'ver ranking', en: 'see leaderboard', ca: 'veure rànquing' })} →</span>
    </Link>
  )
}
