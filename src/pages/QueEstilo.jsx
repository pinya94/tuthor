import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genJuego, esCorrecta } from '../lib/queEstilo'
import PreguntaEstilo from '../components/queEstilo/PreguntaEstilo'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// Ritmo de partida común (lib/ritmoPartida): el reloj se para al corregir,
// tras un fallo se sigue con «Seguir» y el bonus tiene tope por partida.
const PERFIL = 'rapido'
const PF = PERFILES[PERFIL]

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Estilos muy distintos entre sí, arcos y columnas clásicas', en: 'Very different styles, arches and classical columns', ca: 'Estils molt diferents entre si, arcs i columnes clàssiques' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Aparece un estilo parecido, arcos lobulados y la época', en: 'A similar style appears, lobed arches and the period', ca: 'Apareix un estil semblant, arcs lobulats i l’època' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Románico o gótico, griego o neoclásico: los vecinos parecidos', en: 'Romanesque or Gothic, Greek or Neoclassical: the look-alikes', ca: 'Romànic o gòtic, grec o neoclàssic: els veïns semblants' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[que-estilo] los niveles de la pantalla no coinciden con NIVELES')
}

export default function QueEstilo() {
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
  const rondaRef = useRef(null)

  const next = useCallback(niv => {
    // Fuera de un updater de setState: StrictMode lo llamaría dos veces y
    // genJuego lleva cuenta de la ronda anterior (nunca dos de construir seguidas)
    const r = genJuego(niv, { evitar: rondaRef.current?.clave })
    rondaRef.current = r
    setRonda(r)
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
          type: 'juego', game: 'que-estilo', category: 'arquitectura',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('que-estilo', { score: pts }),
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
    title: tr({ es: '¿Qué estilo es? — Juego de estilos arquitectónicos (Historia del Arte)', en: 'What Style Is It? — Architectural styles game (Art History)', ca: 'Quin estil és? — Joc d’estils arquitectònics (Història de l’Art)' }),
    desc: tr({
      es: 'Ilustraciones de edificios para reconocer el estilo: griego, romano, hispanomusulmán, románico, gótico, Renacimiento, Barroco y Neoclásico. Arcos, columnas y épocas. Juego de Historia del Arte gratis.',
      en: 'Illustrated buildings to recognise the style: Greek, Roman, Islamic Spain, Romanesque, Gothic, Renaissance, Baroque and Neoclassical. Arches, columns and periods. Free art history game.',
      ca: 'Edificis dibuixats per reconèixer l’estil: grec, romà, hispanomusulmà, romànic, gòtic, Renaixement, Barroc i Neoclàssic. Arcs, columnes i èpoques. Joc d’Història de l’Art gratis.',
    }),
    path: '/juegos/que-estilo',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="que-estilo"
            badge={tr({ es: 'Historia del Arte · Arquitectura', en: 'Art History · Architecture', ca: 'Història de l’Art · Arquitectura' })}
            titulo={tr({ es: '⛪ ¿Qué estilo es?', en: '⛪ What Style Is It?', ca: '⛪ Quin estil és?' })}
            sub={tr({ es: 'Mira el arco, las columnas y la fachada', en: 'Look at the arch, the columns and the façade', ca: 'Mira l’arc, les columnes i la façana' })} />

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
              <p>{tr({ es: 'Sale un edificio y tocas su estilo entre tres (griego, romano, hispanomusulmán, románico, gótico, renacentista, barroco o neoclásico). Otras rondas preguntan el tipo de arco, el orden de una columna o la época, y en otras construyes un edificio: eliges sus tres piezas (arcos, columnas, rosetón, cúpula…) entre seis. Rápido: el reloj corre y cada acierto solo devuelve un segundo.', en: 'A building appears and you tap its style out of three (Greek, Roman, Islamic Spain, Romanesque, Gothic, Renaissance, Baroque or Neoclassical). Other rounds ask for the type of arch, the order of a column or the period, and in others you build a building: pick its three pieces (arches, columns, rose window, dome…) out of six. Be quick: the clock is running and each correct answer only gives back one second.', ca: 'Surt un edifici i toques el seu estil entre tres (grec, romà, hispanomusulmà, romànic, gòtic, renaixentista, barroc o neoclàssic). Altres rondes pregunten el tipus d’arc, l’ordre d’una columna o l’època, i en d’altres construeixes un edifici: tries les seves tres peces (arcs, columnes, rosassa, cúpula…) entre sis. Ràpid: el rellotge corre i cada encert només torna un segon.' })}</p>
              <p>{tr({ es: 'Busca el rasgo que delata cada estilo: el arco (medio punto, apuntado, herradura), las columnas, el rosetón, los arbotantes, las curvas. En el difícil, los edificios de la ronda son de estilos que se parecen entre sí.', en: 'Look for the feature that gives each style away: the arch (round, pointed, horseshoe), the columns, the rose window, the flying buttresses, the curves. On hard, the buildings in a round are from styles that look alike.', ca: 'Busca el tret que delata cada estil: l’arc (mig punt, apuntat, ferradura), les columnes, la rosassa, els arcbotants, les corbes. Al difícil, els edificis de la ronda són d’estils que s’assemblen entre si.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Tienes ojo de historiador del arte!' : '¡Una obra maestra! ⛪',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You have an art historian’s eye!' : 'A masterpiece! ⛪',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Tens ull d’historiador de l’art!' : 'Una obra mestra! ⛪',
    })
    const shareText = tr({
      es: `He reconocido ${aciertos} estilos arquitectónicos en Tuthor ⛪ — ¿puedes superarme? https://tuthor.es/juegos/que-estilo`,
      en: `I recognised ${aciertos} architectural styles on Tuthor ⛪ — can you beat me? https://tuthor.es/juegos/que-estilo`,
      ca: `He reconegut ${aciertos} estils arquitectònics a Tuthor ⛪ — em pots superar? https://tuthor.es/juegos/que-estilo`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="que-estilo" emoji="⛪" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaEstilo key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
