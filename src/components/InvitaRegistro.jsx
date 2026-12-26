// Invitación a crear cuenta al acabar una partida o un examen, para quien juega
// sin ella. Prueba monedas / ranking / caja: ver lib/pruebaRegistro.js. Al
// registrarse desde aquí, lo que se acaba de hacer se guarda en la cuenta: las
// monedas, el puesto y el premio que promete tienen que ser verdad.
import { useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'
import AuthModal from './AuthModal'
import TarjetaCaja from './caja/TarjetaCaja'
import { apodoDe, apodoTexto } from '../lib/apodoAuto'
import { VARIANTES, varianteDe, apuntarVista, apuntarClic } from '../lib/pruebaRegistro'
import { useInvitado } from '../lib/useInvitado'
import { estaInsertado } from '../lib/insertado'

// ?invita=caja (o monedas, o ranking) en la dirección del juego: para ver cada
// una sin que cuente
const FORZADA = VARIANTES.find(v => v === new URLSearchParams(window.location.search).get('invita'))

// Dentro de otra web no se puede entrar con Google: ni caja ni recuento
const INSERTADO = estaInsertado()

// Reserva el sitio: si no, «Jugar de nuevo» saltaría justo al ir a pulsarlo
const HUECO = 'mt-3 sm:mt-4 min-h-[10.5rem] sm:min-h-[9.5rem]'

// actividad: lo que se guardará, igual que lo recibe saveActivity
export default function InvitaRegistro({ actividad }) {
  const { lang, tr } = useLang()
  const uid = useInvitado()
  const [abierto, setAbierto] = useState(false)
  const monedas = actividad.coinsEarned ?? 0
  const juego = actividad.type === 'juego'

  // La suya, si aquí tiene sentido: sin monedas no hay nada que guardar, un
  // examen no tiene ranking y sin sesión de invitado no hay caja.
  const suya = FORZADA ?? varianteDe(uid)
  const sirve = { monedas: monedas > 0, ranking: juego, caja: !!uid && !INSERTADO }
  const sale = uid === undefined ? null : [suya, 'monedas', 'ranking', 'caja'].find(v => sirve[v])
  // Se cuentan solo las partidas con monedas: es donde las tres son posibles
  const cuenta = !FORZADA && !INSERTADO && juego && monedas > 0 && !!uid && sale === suya
  useEffect(() => { if (cuenta) apuntarVista(sale) }, [cuenta, sale])

  if (uid === undefined) return <div className={HUECO} aria-hidden="true" />
  if (!sale) return null
  const clic = () => { if (cuenta) apuntarClic(sale) }
  if (sale === 'caja') return <TarjetaCaja uid={uid} actividad={actividad} onAbrir={clic} className={HUECO} />

  const apodo = uid ? apodoTexto(apodoDe(uid), lang) : null
  const [titulo, texto] = sale === 'ranking'
    ? [tr({ es: '🏆 Guarda tu puesto con tu nombre', en: '🏆 Save your spot with your name', ca: '🏆 Desa el teu lloc amb el teu nom' }),
      (apodo ? tr({ es: `Ahora sales como ${apodo.emoji} ${apodo.texto}. `, en: `You appear as ${apodo.emoji} ${apodo.texto}. `, ca: `Ara surts com ${apodo.emoji} ${apodo.texto}. ` }) : '')
      + tr({ es: 'Con cuenta sales con tu nombre de pila en el ranking.', en: 'With an account, the leaderboard shows your first name.', ca: 'Amb compte surts amb el teu nom de pila al rànquing.' })]
    : [monedas === 1 ? tr({ es: '💰 Guarda tu moneda', en: '💰 Save your coin', ca: '💰 Desa la teva moneda' })
      : tr({ es: `💰 Guarda tus ${monedas} monedas`, en: `💰 Save your ${monedas} coins`, ca: `💰 Desa les teves ${monedas} monedes` }),
      tr({ es: 'Con cuenta se quedan contigo y las cambias por marcos y avatares.', en: 'With an account you keep them and swap them for frames and avatars.', ca: 'Amb compte es queden amb tu i les canvies per marcs i avatars.' })]

  return (
    <div className={`${HUECO} bg-violet-500/10 border border-violet-500/25 rounded-2xl p-4 text-center flex flex-col justify-center`}>
      <p className="text-violet-100 font-bold text-base">{titulo}</p>
      <p className="text-white/60 text-sm mt-1 mb-3">{texto}</p>
      <button type="button" data-bajo-monedas onClick={() => { clic(); setAbierto(true) }}
        className="self-center bg-violet-600 hover:bg-violet-500 text-white font-bold py-2 px-5 rounded-xl text-sm transition">
        {tr({ es: 'Regístrate, es gratis', en: 'Sign up, it’s free', ca: 'Registra’t, és gratis' })}
      </button>
      {abierto && <AuthModal actividad={actividad} onClose={() => setAbierto(false)} />}
    </div>
  )
}
