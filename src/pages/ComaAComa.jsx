import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/comaAComa'
import PreguntaComa from '../components/comaAComa/PreguntaComa'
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
             desc: { es: 'Vocativos, enumeraciones, ¿preguntas? y ¡exclamaciones!', en: 'Vocatives, lists, questions and exclamations', ca: 'Vocatius, enumeracions, preguntes i exclamacions' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Incisos, conectores, dos puntos y la coma que sobra', en: 'Asides, connectors, colons and the comma that should not be there', ca: 'Incisos, connectors, dos punts i la coma que sobra' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Punto y coma, verbo omitido y el porqué de cada signo', en: 'Semicolons, omitted verbs and the reason for each mark', ca: 'Punt i coma, verb omès i el perquè de cada signe' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[coma-a-coma] los niveles de la pantalla no coinciden con NIVELES')
}

export default function ComaAComa() {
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
          type: 'juego', game: 'coma-a-coma', category: 'puntuacion',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('coma-a-coma', { score: pts }),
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
    title: tr({ es: 'Coma a Coma — Juego de puntuación: la coma, el punto y coma, los dos puntos y ¿?¡!', en: 'Coma a Coma — Spanish punctuation game', ca: 'Coma a Coma — Joc de puntuació castellana' }),
    desc: tr({
      es: 'Frases con un hueco: ¿coma, punto y coma, dos puntos o nada? Vocativos, enumeraciones, incisos, conectores, la coma prohibida entre sujeto y verbo y los signos de apertura ¿ y ¡, con la regla de la RAE explicada. Juego de lengua gratis.',
      en: 'Spanish sentences with a gap: comma, semicolon, colon or nothing? With the rule explained. Free Spanish language game.',
      ca: 'Frases en castellà amb un buit: coma, punt i coma, dos punts o res? Amb la regla explicada. Joc de llengua gratis.',
    }),
    path: '/juegos/coma-a-coma',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="coma-a-coma"
            badge={tr({ es: 'Lengua · La puntuación', en: 'Spanish · Punctuation', ca: 'Castellà · La puntuació' })}
            titulo={tr({ es: '🖋️ Coma a Coma', en: '🖋️ Coma a Coma', ca: '🖋️ Coma a Coma' })}
            sub={tr({ es: 'Una coma puede cambiarlo todo: ¿cuál va en el hueco?', en: 'One comma can change everything: which mark fills the gap?', ca: 'Una coma ho pot canviar tot: quin signe va al buit?' })} />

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
              <p>{tr({ es: 'Salen tres frases con huecos. Toca cada hueco para ir cambiando el signo (coma, punto y coma, dos puntos, punto… o «–», ninguno, porque a veces lo correcto es no poner nada) y comprueba cuando estén las tres. En las preguntas y exclamaciones el hueco de apertura y el de cierre cambian a la vez.', en: 'A sentence appears with a gap and four options: comma, semicolon, colon, full stop… or nothing, because sometimes the right answer is no mark at all. Questions and exclamations have two gaps: the opening and the closing mark.', ca: 'Surt una frase amb un buit i quatre opcions: coma, punt i coma, dos punts, punt… o res, perquè de vegades el correcte és no posar cap signe. A les preguntes i exclamacions hi ha dos buits: el d’obertura i el de tancament.' })}</p>
              <p>{tr({ es: 'Al corregir aparece la frase bien puntuada y la regla que se aplica. En los niveles altos también hay que decir por qué va ahí un signo: vocativo, inciso, conector, verbo omitido…', en: 'When you answer, the correctly punctuated sentence appears with the rule that applies. On the higher levels you also say why a mark goes there.', ca: 'En corregir apareix la frase ben puntuada i la regla que s’aplica. Als nivells alts també cal dir per què hi va un signe.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Puntúas de maravilla!' : '¡Ni una coma de más! 🖋️',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Great punctuation!' : 'Not a comma out of place! 🖋️',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Puntues de meravella!' : 'Ni una coma de més! 🖋️',
    })
    const shareText = tr({
      es: `He puntuado bien ${aciertos} frases en Coma a Coma de Tuthor 🖋️ — ¿puedes superarme? https://tuthor.es/juegos/coma-a-coma`,
      en: `I punctuated ${aciertos} sentences correctly in Coma a Coma on Tuthor 🖋️ — can you beat me? https://tuthor.es/juegos/coma-a-coma`,
      ca: `He puntuat bé ${aciertos} frases a Coma a Coma de Tuthor 🖋️ — em pots superar? https://tuthor.es/juegos/coma-a-coma`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="coma-a-coma" emoji="🖋️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaComa key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
