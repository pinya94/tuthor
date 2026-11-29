import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/newtonAccion'
import PreguntaNewton from '../components/newtonAccion/PreguntaNewton'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// Ritmo de partida común (lib/ritmoPartida): el reloj se para al corregir,
// tras un fallo se sigue con «Seguir» y el bonus tiene tope por partida.
const PERFIL = 'pasos'
const PF = PERFILES[PERFIL]

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'F = m · a, peso y masa en la Tierra y en la Luna, diagramas de fuerzas y acción-reacción', en: 'F = m × a, weight and mass on Earth and the Moon, free-body diagrams and action-reaction', ca: 'F = m · a, pes i massa a la Terra i a la Lluna, diagrames de forces i acció-reacció' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Despejar masa o fuerza, empujar contra el rozamiento y velocidad constante', en: 'Solving for mass or force, pushing against friction and constant speed', ca: 'Aïllar massa o força, empènyer contra el fregament i velocitat constant' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Plano inclinado y peso aparente en un ascensor', en: 'Inclined planes and apparent weight in a lift', ca: 'Pla inclinat i pes aparent en un ascensor' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[newton-accion] los niveles de la pantalla no coinciden con NIVELES')
}

export default function NewtonAccion() {
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const backPath = location.state?.backPath

  const [screen, setScreen] = useState('intro')
  const [nivel, setNivel] = useState('facil')
  const [aciertos, setAciertos] = useState(0)
  const [streak, setStreak] = useState(0)
  const [ronda, setRonda] = useState(null)
  const [elegida, setElegida] = useState(null)
  const [jugado, setJugado] = useState(0)
  const nivelRef = useRef('facil')

  const aciertosRef = useRef(0)

  const next = useCallback(niv => {
    setRonda(genRonda(niv))
    setElegida(null)
  }, [])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'newton-accion', category: 'dinamica',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('newton-accion', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  // Empezar o reempezar (también al cambiar de nivel en plena partida).
  const startGame = useCallback((niv = 'facil') => {
    setNivel(niv); nivelRef.current = niv
    setScreen('playing')
    aciertosRef.current = 0
    setAciertos(0); setStreak(0); setJugado(0)
    empezar()
    next(niv)
  }, [next, empezar])

  function responder(r) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    setElegida(r)
    const bien = esCorrecta(ronda, r)
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const seo = {
    title: tr({ es: 'Newton en Acción — Juego de dinámica: leyes de Newton, rozamiento y plano inclinado', en: 'Newton in Action — Dynamics game: Newton’s laws, friction and slopes', ca: 'Newton en Acció — Joc de dinàmica: lleis de Newton, fregament i pla inclinat' }),
    desc: tr({
      es: 'Una caja con sus fuerzas dibujadas: segunda ley F = m · a, peso y masa, rozamiento, plano inclinado, ascensor e inercia y acción-reacción. Juego de física gratis con la explicación de cada respuesta.',
      en: 'A box with its forces drawn: second law F = m × a, weight and mass, friction, inclined planes, lifts, inertia and action-reaction. Free physics game with an explanation for every answer.',
      ca: 'Una caixa amb les seves forces dibuixades: segona llei F = m · a, pes i massa, fregament, pla inclinat, ascensor i inèrcia i acció-reacció. Joc de física gratis amb l’explicació de cada resposta.',
    }),
    path: '/juegos/newton-accion',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="newton-accion"
            badge={tr({ es: 'Física · Dinámica', en: 'Physics · Dynamics', ca: 'Física · Dinàmica' })}
            titulo={tr({ es: '🍎 Newton en Acción', en: '🍎 Newton in Action', ca: '🍎 Newton en Acció' })}
            sub={tr({ es: 'Fuerzas, masas y aceleraciones con las tres leyes de Newton', en: 'Forces, masses and accelerations with Newton’s three laws', ca: 'Forces, masses i acceleracions amb les tres lleis de Newton' })} />

          <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-2">{tr({ es: 'Elige nivel', en: 'Choose a level', ca: 'Tria nivell' })}</p>
          <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-2">
            {Object.entries(DIFS).map(([id, d], i) => (
              <button key={id} onClick={() => setNivel(id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${nivel === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
                <NivelBarras clave={id} i={i} />{tr(d.label)}
              </button>
            ))}
          </div>
          <p className="text-white/40 text-xs text-center mb-5">{tr(DIFS[nivel].desc)}</p>

          <button onClick={() => startGame(nivel)}
            className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-400 transition-colors">
            {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
          </button>
          <ComoSeJuega>
            <div className="space-y-2 text-white/70 text-sm">
              <p>{tr({ es: 'Sale una caja con sus fuerzas dibujadas como flechas: el empuje, el rozamiento, el peso y la normal. Usamos g = 10 m/s² para que las cuentas salgan limpias. Nada se elige entre opciones:', en: 'A box appears with its forces drawn as arrows: the push, friction, weight and the normal force. We use g = 10 m/s² so the sums come out clean. Nothing is picked from options:', ca: 'Surt una caixa amb les seves forces dibuixades com a fletxes: l’empenta, el fregament, el pes i la normal. Fem servir g = 10 m/s² perquè els comptes surtin nets. Res no es tria entre opcions:' })}</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>{tr({ es: '✏️ Escribes el resultado: la aceleración, la masa, el peso o la fuerza normal.', en: '✏️ You type the result: the acceleration, mass, weight or normal force.', ca: '✏️ Escrius el resultat: l’acceleració, la massa, el pes o la força normal.' })}</li>
                <li>{tr({ es: '➡️ Arrastras la flecha del empuje hasta la fuerza que hace falta (con rozamiento, hay que vencerlo primero).', en: '➡️ You drag the push arrow to the force needed (with friction, you have to overcome it first).', ca: '➡️ Arrossegues la fletxa de l’empenta fins a la força que cal (amb fregament, primer cal vèncer-lo).' })}</li>
                <li>{tr({ es: '⚖️ En el ascensor mueves la aguja de la báscula.', en: '⚖️ In the lift you move the needle on the scales.', ca: '⚖️ A l’ascensor mous l’agulla de la bàscula.' })}</li>
                <li>{tr({ es: '🎯 Dibujas las fuerzas tocando cada lado del cuerpo: P, N, F, Fr, T o ninguna.', en: '🎯 You draw the forces by tapping each side of the body: W, N, F, Fr, T or none.', ca: '🎯 Dibuixes les forces tocant cada costat del cos: P, N, F, Fr, T o cap.' })}</li>
              </ul>
              <p>{tr({ es: 'Ojo con las trampas: la masa no cambia en la Luna (el peso sí); una pelota que sube ya no tiene «fuerza del lanzamiento»; en un plano inclinado la normal no es el peso; y en un ascensor que acelera hacia arriba la báscula marca más.', en: 'Watch the traps: mass does not change on the Moon (weight does); a rising ball no longer has a «force of the throw»; on a slope the normal force is not the weight; and in a lift accelerating upwards the scales read more.', ca: 'Compte amb els paranys: la massa no canvia a la Lluna (el pes sí); una pilota que puja ja no té «força del llançament»; en un pla inclinat la normal no és el pes; i en un ascensor que accelera cap amunt la bàscula marca més.' })}</p>
              <p className="text-white/40 text-xs pt-1">⏱️ {PF.base}s · {tr({ es: `Acierto +10 y +${PF.porAcierto}s · Fallo −${PF.porFallo}s · el reloj se para mientras lees la corrección`, en: `Correct +10 and +${PF.porAcierto}s · Wrong −${PF.porFallo}s · the clock stops while you read the correction`, ca: `Encert +10 i +${PF.porAcierto}s · Error −${PF.porFallo}s · el rellotge s’atura mentre llegeixes la correcció` })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  if (screen === 'end') {
    const pts = aciertos * 10
    const msg = tr({
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Tienes fuerza!' : '¡Newton estaría orgulloso! 🍎',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You have the force!' : 'Newton would be proud! 🍎',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Tens força!' : 'Newton n’estaria orgullós! 🍎',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} de dinámica en Newton en Acción de Tuthor 🍎 — ¿puedes superarme? https://tuthor.es/juegos/newton-accion`,
      en: `I got ${aciertos} dynamics questions right in Newton in Action on Tuthor 🍎 — can you beat me? https://tuthor.es/juegos/newton-accion`,
      ca: `He encertat ${aciertos} de dinàmica a Newton en Acció de Tuthor 🍎 — em pots superar? https://tuthor.es/juegos/newton-accion`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="newton-accion" emoji="🍎" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'aciertos', en: 'correct', ca: 'encerts' }), value: aciertos, emoji: '✅' },
          { label: tr({ es: 'segundos', en: 'seconds', ca: 'segons' }), value: jugado, emoji: '⏱️' }]}
        shareText={shareText} user={user} lang={l}
        onPlayAgain={() => startGame(nivel)} secondaryActions={secondary} />
    )
  }

  if (!ronda) return null
  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-3 sm:px-4 py-4">
      {head}
      <HudPartida niveles={DIFS} nivel={nivel} onCambiarNivel={startGame} puntos={aciertos * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      <div className="w-full max-w-[480px]">
        <PreguntaNewton key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
