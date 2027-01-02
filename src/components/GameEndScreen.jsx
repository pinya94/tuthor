import { useEffect, useRef, useState } from 'react'
import CoinsAnimation, { CoinsEarnedBadge } from './CoinsAnimation'
import GameResultFooter from './GameResultFooter'
import RankingClaseFin from './RankingClaseFin'
import ShareButton from './ShareButton'
import { computeCoins, GAMES as REGISTRO } from '../lib/games'
import { consumeCompletedAssignments } from '../lib/activity'
import { terminadaAMano, trackFin } from '../lib/analytics'
import { useLang } from '../context/LangContext'
import ReferralCard from './ReferralCard'
import { ARTE_JUEGOS, ArteJuego, slugDeRuta } from './arte'
import { Acierto } from './Iconos'
import DatosPartida from './DatosPartida'
import PieJuego from './PieJuego'
import SiguienteJuego from './SiguienteJuego'
import PuestoRanking from './PuestoRanking'
import InvitaRegistro from './InvitaRegistro'
import PantallaFinal from './PantallaFinal'

// Slug del arte del juego: por su ruta en el registro, o el propio id.
function slugDeArte(game) {
  const porRuta = slugDeRuta(REGISTRO[game]?.route)
  if (porRuta && ARTE_JUEGOS[porRuta]) return porRuta
  return ARTE_JUEGOS[game] ? game : null
}

const L = {
  ptsLabel:  { es: 'puntos', en: 'points', ca: 'punts' },
  playAgain: { es: '▶ Jugar de nuevo', en: '▶ Play again', ca: '▶ Jugar de nou' },
  taskDone:  { es: 'Tarea de', en: 'Task for', ca: 'Tasca de' },
  taskDoneEnd: { es: 'completada', en: 'completed', ca: 'completada' },
  tiempo:    { es: '¡Se acabó el tiempo!', en: 'Time’s up!', ca: 'S’ha acabat el temps!' },
  aMano:     { es: 'Partida terminada', en: 'Game over', ca: 'Partida acabada' },
}

/**
 * Pantalla final estándar de juego. Misma estructura en todos: la ficha (dibujo,
 * puntos, monedas, puesto, mensaje, datos), los botones (invitación a quien no
 * tiene cuenta, jugar de nuevo, compartir, otro juego), los extras del juego via
 * children, los rankings y el pie. El reparto por la pantalla, en PantallaFinal.
 *
 * Props:
 *  - game        id del registro (src/lib/games.js) — calcula monedas y alimenta el ranking
 *  - result      objeto para computeCoins (p.ej. { score }); por defecto { score }
 *  - emoji       emoji grande de cabecera
 *  - title       texto pequeño sobre la puntuación ("Partido finalizado", "Fin de la run"…). Los
 *                juegos contrarreloj NO lo ponen: sale «¡Se acabó el tiempo!» o, si se ha
 *                pulsado «Terminar partida», «Partida terminada»
 *  - detalle     lo que va detrás del título (el nivel), opcional
 *  - score       puntuación mostrada en grande (y enviada al ranking)
 *  - scoreLabel  etiqueta bajo la puntuación (por defecto "puntos"); puede ser string u objeto {es,en,ca}
 *  - message     frase de valoración (opcional, ámbar)
 *  - stats       [{ label, value, emoji? }] tarjetas extra opcionales (nivel, rondas…)
 *  - shareText   texto para el botón compartir (opcional)
 *  - onPlayAgain acción principal
 *  - playAgainLabel  etiqueta del botón principal (por defecto "Jugar de nuevo")
 *  - secondaryActions [{ label, onClick }] botones secundarios (menú, cambiar dificultad…)
 *  - variante    si es una variante del juego con página propia (games.js VARIANTES):
 *                se cuenta aparte en /admin, pero ranking y monedas son los del juego
 *  - user, lang  contexto
 *  - children    contenido específico del juego (detalles, mejoras…), encima del ranking
 */
export default function GameEndScreen({
  game, result, emoji, title, detalle, score, scoreLabel, message, stats,
  shareText, onPlayAgain, playAgainLabel, secondaryActions = [], variante,
  user, lang: idioma, children,
}) {
  const { lang: deLaPagina } = useLang()
  const lang = idioma ?? deLaPagina
  const [aMano] = useState(terminadaAMano)
  const titulo = [title ?? L[aMano ? 'aMano' : 'tiempo'][lang], detalle].filter(Boolean).join(' · ')
  const coins = computeCoins(game, result ?? { score })
  // Una partida terminada = un evento en Analytics (una vez por pantalla final)
  // (la ref evita contarla dos veces si React monta el componente dos veces)
  const contada = useRef(false)
  useEffect(() => {
    if (contada.current) return
    contada.current = true
    trackFin('juego', variante ? `${game}/${variante}` : game, { score: Number(score) || 0 })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const sLabel = typeof scoreLabel === 'object'
    ? (scoreLabel[lang] ?? scoreLabel.es)
    : (scoreLabel ?? L.ptsLabel[lang] ?? L.ptsLabel.es)

  // Aviso de tarea(s) del profesor completadas con esta partida — llega desde
  // saveActivity (ver consumeCompletedAssignments en src/lib/activity.js).
  // Buffer + evento cubren que el hook resuelva antes o después de montar.
  const [completedTasks, setCompletedTasks] = useState(null)
  useEffect(() => {
    const buffered = consumeCompletedAssignments()
    if (buffered) setCompletedTasks(buffered)
    const onCompleted = e => setCompletedTasks(e.detail)
    window.addEventListener('tuthor:assignments-completed', onCompleted)
    return () => window.removeEventListener('tuthor:assignments-completed', onCompleted)
  }, [])

  const arte = slugDeArte(game)
  const puntos = Number(score) || 0

  return (
    <>
      <PantallaFinal
        ficha={<>
          <div className="flex items-center justify-center gap-4 sm:gap-7">
            {arte ? <ArteJuego slug={arte} className="shrink-0 w-[42%] max-w-[250px] aspect-video block" />
              : emoji && <div className="shrink-0 text-6xl">{emoji}</div>}
            <div className={arte || emoji ? 'flex-1 min-w-0 max-w-[20rem]' : ''}>
              {titulo && <p className="text-white/50 text-sm leading-tight mb-1">{titulo}</p>}
              <p className="text-5xl sm:text-6xl font-black text-white tabular-nums tracking-tight leading-none">{(score ?? 0).toLocaleString()}</p>
              <p className="text-white/50 text-base leading-tight mt-1.5">{sLabel}</p>
            </div>
          </div>
          {coins > 0 && (
            <div className="mt-3 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
              <CoinsEarnedBadge coins={coins} lang={lang} className="" />
              <PuestoRanking user={user} coins={coins} />
            </div>
          )}
          {completedTasks?.map((t, i) => (
            <p key={i} className="flex items-center justify-center gap-1.5 text-green-400 font-bold text-sm mt-3">
              <Acierto className="w-4 h-4" />
              {L.taskDone[lang] ?? L.taskDone.es} {t.className} {L.taskDoneEnd[lang] ?? L.taskDoneEnd.es}
            </p>
          ))}
          {message && <p className="text-[#EDAE49] font-bold leading-snug mt-3">{message}</p>}
          {stats?.length > 0 && <DatosPartida stats={stats} />}
        </>}
        acciones={<>
          {user === null && (puntos > 0 || coins > 0) && <InvitaRegistro actividad={{ type: 'juego', game, score: puntos, coinsEarned: coins }} />}
          {onPlayAgain && (
            <button data-a-la-vista onClick={onPlayAgain}
              className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black py-4 text-lg rounded-xl transition">
              {playAgainLabel ?? L.playAgain[lang] ?? L.playAgain.es}
            </button>
          )}
          {shareText && <ShareButton text={shareText} />}
          {secondaryActions.map(a => (
            <button key={a.label} onClick={a.onClick}
              className="w-full text-white/50 hover:text-white/80 text-sm py-2 transition">
              {a.label}
            </button>
          ))}
          {/* La siguiente partida concreta y «mañana toca…» (ver SiguienteJuego) */}
          <SiguienteJuego className="" />
        </>}
        pie={<>
          {/* Qué más hay del mismo tema (y qué es Tuthor, para quien entra por primera vez). */}
          <PieJuego className="" />
          <ReferralCard variant="compact" className="mt-5" />
        </>}>
        {children && <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] px-4 sm:px-7 py-4 [&>*:first-child]:mt-0">{children}</div>}
        <RankingClaseFin game={game} score={puntos} />
        <GameResultFooter game={game} score={score} coins={coins} user={user} />
      </PantallaFinal>

      {score > 0 && coins > 0 && <CoinsAnimation coins={coins} />}
    </>
  )
}
