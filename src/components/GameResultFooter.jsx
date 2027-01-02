import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import MiniLeaderboard from './MiniLeaderboard'
import TarjetaCaja from './caja/TarjetaCaja'
import AuthModal from './AuthModal'
import { getStatsAndCosmetics } from '../lib/activity'
import { premioDe, useCajaVista } from '../lib/caja'
import { CATEGORIAS } from '../data/cosmetics'

// El ranking del juego y, a quien tiene cuenta, su caja sorpresa sin abrir.
// (La invitación a registrarse, en GameEndScreen.)
export default function GameResultFooter({ game, score, coins = 0, user }) {
  const { tr } = useLang()
  const { invitadoUid } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [mias, setMias] = useState(null) // lo que lleva puesto, y si ya abrió su caja
  const uid = user?.uid
  // Quien juega sin cuenta y ya ha visto lo que lleva su caja sale con ello en
  // su fila: es donde se entiende para qué sirve
  const premio = useCajaVista(invitadoUid) && user === null ? premioDe(invitadoUid) : null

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
    : invitadoUid && user === null
      ? { uid: invitadoUid, sinCuenta: true, conPremio: !!premio, ...(premio && { [CATEGORIAS[premio.cat].enRanking]: CATEGORIAS[premio.cat].valor(premio.it) }) }
      : null

  return (
    <>
      {lleva && !lleva.cajaBienvenida && (
        <TarjetaCaja titulo={tr({ es: 'Tienes una caja sorpresa sin abrir', en: 'You have an unopened surprise box', ca: 'Tens una caixa sorpresa sense obrir' })}
          texto={tr({ es: 'Lleva un avatar, un marco o un banner para tu cuenta.', en: 'There’s an avatar, a frame or a banner inside for your account.', ca: 'Porta un avatar, un marc o un banner per al teu compte.' })} />
      )}
      <MiniLeaderboard game={game} score={Number(score) || 0} yo={yo} onRegistro={() => setShowAuth(true)} />
      {showAuth && <AuthModal sitio="ranking" actividad={actividad} onClose={() => setShowAuth(false)} />}
    </>
  )
}
