import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import MiniLeaderboard from './MiniLeaderboard'
import InvitaRegistro from './InvitaRegistro'
import TarjetaCaja from './caja/TarjetaCaja'
import AuthModal from './AuthModal'
import { getStatsAndCosmetics } from '../lib/activity'

// conInvitacion: con monedas, la invitación a registrarse ya sale arriba
// (InvitaRegistro, en PuestoRanking) y aquí no se repite.
export default function GameResultFooter({ game, score, coins = 0, user, conInvitacion = true }) {
  const { tr } = useLang()
  const { invitadoUid } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [mias, setMias] = useState(null) // lo que lleva puesto, y si ya abrió su caja
  const uid = user?.uid

  // Se vuelve a leer al ponerse algo o abrir la caja, que se hace encima
  useEffect(() => {
    if (!uid) return
    const lee = () => getStatsAndCosmetics(uid).then(c => setMias({ uid, ...c })).catch(() => {})
    lee()
    window.addEventListener('tuthor:cosmeticos', lee)
    return () => window.removeEventListener('tuthor:cosmeticos', lee)
  }, [uid])

  if (!score || score <= 0) return null
  const actividad = { type: 'juego', game, score: Number(score) || 0, coinsEarned: coins }
  const lleva = mias?.uid === uid ? mias : null // no los de otra cuenta
  const yo = uid
    ? { uid, name: user.displayName, bannerId: lleva?.equippedBanner, avatarEmoji: lleva?.equippedAvatar, frameId: lleva?.equippedFrame }
    : invitadoUid && user === null ? { uid: invitadoUid, sinCuenta: true } : null

  return (
    <>
      {user === null && conInvitacion && <InvitaRegistro actividad={actividad} />}
      {lleva && !lleva.cajaBienvenida && (
        <TarjetaCaja className="mt-5" titulo={tr({ es: 'Tienes una caja sorpresa sin abrir', en: 'You have an unopened surprise box', ca: 'Tens una caixa sorpresa sense obrir' })}
          texto={tr({ es: 'Lleva un avatar, un marco o un banner para tu cuenta.', en: 'There’s an avatar, a frame or a banner inside for your account.', ca: 'Porta un avatar, un marc o un banner per al teu compte.' })} />
      )}
      <MiniLeaderboard game={game} score={Number(score) || 0} yo={yo} onRegistro={() => setShowAuth(true)} />
      {showAuth && <AuthModal actividad={actividad} onClose={() => setShowAuth(false)} />}
    </>
  )
}
