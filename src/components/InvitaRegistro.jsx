// Invitación a crear cuenta al acabar una partida, para quien juega sin ella.
// Prueba A/B monedas / ranking: ver lib/pruebaRegistro.js. Al registrarse
// desde aquí, la partida recién acabada se guarda en la cuenta: las monedas y
// el puesto que promete el mensaje tienen que ser verdad.
import { useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'
import AuthModal from './AuthModal'
import { auth } from '../lib/firebase'
import { saveActivity, guardadaDesde } from '../lib/activity'
import { apodoDe, apodoTexto } from '../lib/ranking'
import { varianteDe, apuntarVista, apuntarClic } from '../lib/pruebaRegistro'

// Solo en desarrollo: ?invita=ranking o ?invita=monedas para ver cada una
const FORZADA = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('invita') : null

// uid: undefined = aún no se sabe; null = sin sesión de invitado (sin red…),
// y entonces sale la de monedas, que no depende del ranking, sin contarla.
export default function InvitaRegistro({ uid, game, score, coins }) {
  const { lang, tr } = useLang()
  const [abierto, setAbierto] = useState(false)
  const asignada = FORZADA ?? varianteDe(uid)

  useEffect(() => { if (asignada && !FORZADA) apuntarVista(asignada) }, [asignada])

  // Hueco reservado: si no, «Jugar de nuevo» saltaría justo al ir a pulsarlo
  if (uid === undefined && !FORZADA) return <div className="mt-4 min-h-[11rem] sm:min-h-[9.5rem]" aria-hidden="true" />

  const apodo = uid ? apodoTexto(apodoDe(uid), lang) : null
  const ranking = asignada === 'ranking'
  const titulo = ranking
    ? tr({ es: '🏆 Guarda tu puesto en el ranking', en: '🏆 Save your spot on the leaderboard', ca: '🏆 Desa el teu lloc al rànquing' })
    : tr({ es: `💰 Guarda tus ${coins} monedas`, en: `💰 Save your ${coins} coins`, ca: `💰 Desa les teves ${coins} monedes` })
  const texto = ranking
    ? (apodo ? tr({ es: `Ahora sales como ${apodo.emoji} ${apodo.texto}. `, en: `You appear as ${apodo.emoji} ${apodo.texto}. `, ca: `Ara surts com ${apodo.emoji} ${apodo.texto}. ` }) : '')
      + tr({ es: 'Con cuenta no pierdes tu puesto y sigues sumando desde cualquier dispositivo.', en: 'With an account you keep your spot and go on adding points from any device.', ca: 'Amb compte no perds el teu lloc i continues sumant des de qualsevol dispositiu.' })
    : tr({ es: 'Con cuenta se quedan contigo y las cambias por marcos y avatares.', en: 'With an account you keep them and swap them for frames and avatars.', ca: 'Amb compte es queden amb tu i les canvies per marcs i avatars.' })

  function alEntrar(desde) {
    // Algunos juegos ya guardan la partida al aparecer la cuenta; el resto no.
    // Se espera un momento y solo se guarda si no lo ha hecho el propio juego.
    setTimeout(() => {
      const u = auth.currentUser
      if (!u || u.isAnonymous || guardadaDesde(u.uid, game, desde)) return
      saveActivity(u.uid, { type: 'juego', game, score, coinsEarned: coins, userName: u.displayName, userPhoto: u.photoURL }).catch(() => {})
    }, 1500)
  }

  return (
    <div className="mt-4 min-h-[11rem] sm:min-h-[9.5rem] bg-violet-500/10 border border-violet-500/25 rounded-2xl p-4 text-center flex flex-col justify-center">
      <p className="text-violet-100 font-bold text-base">{titulo}</p>
      <p className="text-white/60 text-sm mt-1 mb-3">{texto}</p>
      <button type="button" onClick={() => { if (!FORZADA) apuntarClic(); setAbierto(true) }}
        className="self-center bg-violet-600 hover:bg-violet-500 text-white font-bold py-2 px-5 rounded-xl text-sm transition">
        {tr({ es: 'Regístrate, es gratis', en: 'Sign up, it’s free', ca: 'Registra’t, és gratis' })}
      </button>
      {abierto && <ModalRegistro onClose={() => setAbierto(false)} alEntrar={alEntrar} />}
    </div>
  )
}

function ModalRegistro({ onClose, alEntrar }) {
  const [desde] = useState(() => Date.now())
  return <div className="text-left"><AuthModal onClose={onClose} onSuccess={() => { alEntrar(desde); onClose() }} /></div>
}
