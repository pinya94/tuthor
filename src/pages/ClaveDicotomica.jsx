import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta, nuevaBolsa } from '../lib/claveDicotomica'
import PreguntaClave from '../components/claveDicotomica/PreguntaClave'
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
             desc: { es: 'Vertebrados: mamíferos, aves, peces, reptiles y anfibios', en: 'Vertebrates: mammals, birds, fish, reptiles and amphibians', ca: 'Vertebrats: mamífers, ocells, peixos, rèptils i amfibis' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Todos los animales: también insectos, arácnidos, moluscos, medusas…', en: 'All animals: insects, arachnids, molluscs, jellyfish too…', ca: 'Tots els animals: també insectes, aràcnids, mol·luscs, meduses…' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Animales y plantas: musgos, helechos, gimnospermas y angiospermas', en: 'Animals and plants: mosses, ferns, gymnosperms and angiosperms', ca: 'Animals i plantes: molses, falgueres, gimnospermes i angiospermes' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[clave-dicotomica] los niveles de la pantalla no coinciden con NIVELES')
}

export default function ClaveDicotomica() {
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
  const [jugado, setJugado] = useState(0)
  const nivelRef = useRef('facil')

  const aciertosRef = useRef(0)

  // Bolsa de variedad por partida; se genera fuera del setState (StrictMode
  // llama dos veces a los actualizadores y gastaría la bolsa el doble).
  const bolsaRef = useRef(nuevaBolsa())
  const next = useCallback(niv => {
    setRonda(genRonda(niv, { bolsa: bolsaRef.current }))
  }, [])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'clave-dicotomica', category: 'seres-vivos',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('clave-dicotomica', { score: pts }),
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
    bolsaRef.current = nuevaBolsa()
    setAciertos(0); setStreak(0); setJugado(0)
    empezar()
    next(niv)
  }, [next, empezar])

  function responder(r) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    const bien = esCorrecta(ronda, r)
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const seo = {
    title: tr({ es: 'Clave dicotómica — Juego para clasificar seres vivos', en: 'Dichotomous Key — Game to classify living things', ca: 'Clau dicotòmica — Joc per classificar éssers vius' }),
    desc: tr({
      es: 'Clasifica animales y plantas con una clave dicotómica, pregunta a pregunta: vertebrados, invertebrados, musgos, helechos y plantas con flor. Con las trampas del murciélago, el delfín o la araña. Juego de biología gratis.',
      en: 'Classify animals and plants with a dichotomous key, one question at a time: vertebrates, invertebrates, mosses, ferns and flowering plants. With the bat, dolphin and spider traps. Free biology game.',
      ca: 'Classifica animals i plantes amb una clau dicotòmica, pregunta a pregunta: vertebrats, invertebrats, molses, falgueres i plantes amb flor. Amb els paranys del ratpenat, el dofí o l’aranya. Joc de biologia gratis.',
    }),
    path: '/juegos/clave-dicotomica',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="clave-dicotomica"
            badge={tr({ es: 'Biología · Seres vivos', en: 'Biology · Living things', ca: 'Biologia · Éssers vius' })}
            titulo={tr({ es: '🔎 Clave dicotómica', en: '🔎 Dichotomous Key', ca: '🔎 Clau dicotòmica' })}
            sub={tr({ es: 'Lee sus rasgos y sigue la clave hasta su grupo', en: 'Read its features and follow the key to its group', ca: 'Llegeix-ne els trets i segueix la clau fins al seu grup' })} />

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
              <p>{tr({ es: 'Sale un ser vivo con sus rasgos: cómo es, cómo respira, cómo nacen sus crías. La clave te hace preguntas de sí o no, una detrás de otra, y cada respuesta te lleva por un camino hasta llegar a su grupo. Así clasifican los biólogos lo que encuentran en el campo.', en: 'A living thing appears with its features: what it looks like, how it breathes, how its young are born. The key asks yes-or-no questions, one after another, and each answer takes you down a path until you reach its group. That is how biologists classify what they find in the field.', ca: 'Surt un ésser viu amb els seus trets: com és, com respira, com neixen les seves cries. La clau et fa preguntes de sí o no, l’una darrere l’altra, i cada resposta et porta per un camí fins a arribar al seu grup. Així classifiquen els biòlegs el que troben al camp.' })}</p>
              <p>{tr({ es: 'Fíjate en los rasgos, no en la apariencia: el murciélago vuela pero sus crías maman leche, el delfín tiene aletas pero respira aire y la araña no es un insecto porque tiene 8 patas. Si fallas una pregunta, la ronda acaba y ves el camino bueno.', en: 'Look at the features, not the appearance: the bat flies but its young drink milk, the dolphin has fins but breathes air, and the spider is not an insect because it has 8 legs. If you get a question wrong, the round ends and you see the right path.', ca: 'Fixa’t en els trets, no en l’aparença: el ratpenat vola però les seves cries mamen llet, el dofí té aletes però respira aire i l’aranya no és un insecte perquè té 8 potes. Si falles una pregunta, la ronda s’acaba i veus el camí bo.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buen ojo de naturalista!' : '¡Linneo estaría orgulloso! 🔎',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'A naturalist’s eye!' : 'Linnaeus would be proud! 🔎',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bon ull de naturalista!' : 'Linné n’estaria orgullós! 🔎',
    })
    const shareText = tr({
      es: `He clasificado ${aciertos} seres vivos con la clave dicotómica de Tuthor 🔎 — ¿puedes superarme? https://tuthor.es/juegos/clave-dicotomica`,
      en: `I classified ${aciertos} living things with Tuthor’s dichotomous key 🔎 — can you beat me? https://tuthor.es/juegos/clave-dicotomica`,
      ca: `He classificat ${aciertos} éssers vius amb la clau dicotòmica de Tuthor 🔎 — em pots superar? https://tuthor.es/juegos/clave-dicotomica`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="clave-dicotomica" emoji="🔎" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaClave key={ronda.id} ronda={ronda} revelado={isResult} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
