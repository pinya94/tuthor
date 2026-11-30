import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/piramide'
import PreguntaPiramide from '../components/piramide/PreguntaPiramide'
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
             desc: { es: 'Toca el grupo con más gente y coloca cada pirámide en su tipo', en: 'Tap the largest group and sort each pyramid by type', ca: 'Toca el grup amb més gent i col·loca cada piràmide al seu tipus' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'También: encuentra el hueco o el baby boom', en: 'Also: find the gap or the baby boom', ca: 'També: troba el buit o el baby boom' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Toca a los nacidos en tal año, huecos y baby booms', en: 'Tap those born in a given year, gaps and baby booms', ca: 'Toca els nascuts tal any, buits i baby booms' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[piramide-poblacion] los niveles de la pantalla no coinciden con NIVELES')
}

export default function PiramidePoblacion() {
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
          type: 'juego', game: 'piramide-poblacion', category: 'humana',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('piramide-poblacion', { score: pts }),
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
    title: tr({ es: 'Pirámide de población — Juego para leer pirámides', en: 'Population Pyramid — Game for reading pyramids', ca: 'Piràmide de població — Joc per llegir piràmides' }),
    desc: tr({
      es: 'Pirámides de población generadas: coloca cada una en progresiva, estacionaria o regresiva, toca el grupo de edad con más gente, encuentra el hueco o el baby boom y a los nacidos en tal año. Juego de geografía gratis.',
      en: 'Generated population pyramids: sort each one as expanding, stationary or contracting, tap the largest age group, find the gap or the baby boom and the people born in a given year. Free geography game.',
      ca: 'Piràmides de població generades: col·loca cada una a progressiva, estacionària o regressiva, toca el grup d’edat amb més gent, troba el buit o el baby boom i els nascuts tal any. Joc de geografia gratis.',
    }),
    path: '/juegos/piramide-poblacion',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="piramide-poblacion"
            badge={tr({ es: 'Geografía · Población', en: 'Geography · Population', ca: 'Geografia · Població' })}
            titulo={tr({ es: '👥 Pirámide de población', en: '👥 Population Pyramid', ca: '👥 Piràmide de població' })}
            sub={tr({ es: 'Lee la pirámide: joven o envejecida, huecos, booms y migraciones', en: 'Read the pyramid: young or ageing, gaps, booms and migration', ca: 'Llegeix la piràmide: jove o envellida, buits, booms i migracions' })} />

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
              <p>{tr({ es: 'Una pirámide de población cuenta la gente de un país por edades: cada barra es un grupo de cinco años, los hombres a la izquierda y las mujeres a la derecha, los bebés abajo y los mayores arriba. Su forma dice mucho: base ancha, población joven; base estrecha, población envejecida.', en: 'A population pyramid counts a country’s people by age: each bar is a five-year group, men on the left and women on the right, babies at the bottom and the elderly at the top. Its shape says a lot: a wide base means a young population; a narrow base, an ageing one.', ca: 'Una piràmide de població compta la gent d’un país per edats: cada barra és un grup de cinc anys, els homes a l’esquerra i les dones a la dreta, els nadons a baix i la gent gran a dalt. La seva forma diu molt: base ampla, població jove; base estreta, població envellida.' })}</p>
              <p>{tr({ es: 'No hay opciones: se toca la fila de la pirámide. El grupo con más gente; el entrante de una generación que nació en una guerra o una crisis; el abultamiento de un baby boom; hombres de más en edad de trabajar (inmigración) o mujeres de más arriba (viven más); o, en difícil, a los nacidos entre dos años: año de la pirámide menos su edad. Y a veces salen tres pirámides pequeñas para colocar cada una en su tipo.', en: 'There are no options: you tap a row of the pyramid. The largest group; the dent of a generation born during a war or a crisis; the bulge of a baby boom; extra men of working age (immigration) or extra women at the top (they live longer); or, on hard, the people born between two years: the pyramid’s year minus their age. And sometimes three small pyramids appear to sort by type.', ca: 'No hi ha opcions: es toca la fila de la piràmide. El grup amb més gent; l’entrant d’una generació que va néixer en una guerra o una crisi; l’abombament d’un baby boom; homes de més en edat de treballar (immigració) o dones de més a dalt (viuen més); o, en difícil, els nascuts entre dos anys: any de la piràmide menys la seva edat. I a vegades surten tres piràmides petites per col·locar cadascuna al seu tipus.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Lees pirámides como un geógrafo!' : '¡Demógrafo de primera! 👥',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You read pyramids like a geographer!' : 'First-class demographer! 👥',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Llegeixes piràmides com un geògraf!' : 'Demògraf de primera! 👥',
    })
    const shareText = tr({
      es: `He leído bien ${aciertos} pirámides de población en Tuthor 👥 — ¿puedes superarme? https://tuthor.es/juegos/piramide-poblacion`,
      en: `I read ${aciertos} population pyramids right on Tuthor 👥 — can you beat me? https://tuthor.es/juegos/piramide-poblacion`,
      ca: `He llegit bé ${aciertos} piràmides de població a Tuthor 👥 — em pots superar? https://tuthor.es/juegos/piramide-poblacion`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="piramide-poblacion" emoji="👥" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaPiramide key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
