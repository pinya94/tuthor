import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/quienLoPenso'
import PreguntaFilosofo from '../components/quienLoPenso/PreguntaFilosofo'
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
             desc: { es: 'Ideas famosas y el concepto clave de cada filósofo', en: 'Famous ideas and each philosopher’s key concept', ca: 'Idees famoses i el concepte clau de cada filòsof' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Y además la corriente o escuela de cada uno', en: 'Plus each one’s school or movement', ca: 'I a més el corrent o l’escola de cadascun' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Con la cronología: quién vivió antes', en: 'With chronology: who lived first', ca: 'Amb la cronologia: qui va viure abans' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[quien-lo-penso] los niveles de la pantalla no coinciden con NIVELES')
}

export default function QuienLoPenso() {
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
          type: 'juego', game: 'quien-lo-penso', category: 'filosofia',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('quien-lo-penso', { score: pts }),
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
    title: tr({ es: '¿Quién lo Pensó? — Juego de historia de la filosofía: ideas, autores y corrientes', en: 'Who Thought It? — History of philosophy game: ideas, thinkers and schools', ca: 'Qui ho va Pensar? — Joc d’història de la filosofia: idees, autors i corrents' }),
    desc: tr({
      es: 'De Tales a Hannah Arendt: une cada idea con su filósofo, ordénalos en la línea del tiempo y llévalos a su corriente, del helenismo al existencialismo. Juego de filosofía gratis.',
      en: 'From Thales to Hannah Arendt: match each idea with its philosopher, put them on the timeline and take them to their school. Free philosophy game.',
      ca: 'De Tales a Hannah Arendt: uneix cada idea amb el seu filòsof, ordena’ls a la línia del temps i porta’ls al seu corrent. Joc de filosofia gratis.',
    }),
    path: '/juegos/quien-lo-penso',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="quien-lo-penso"
            badge={tr({ es: 'Filosofía · Historia de la filosofía', en: 'Philosophy · History of philosophy', ca: 'Filosofia · Història de la filosofia' })}
            titulo={tr({ es: '🦉 ¿Quién lo Pensó?', en: '🦉 Who Thought It?', ca: '🦉 Qui ho va Pensar?' })}
            sub={tr({ es: 'Une cada idea con su autor y ordénalos en el tiempo', en: 'Match each idea with its author and put them in order', ca: 'Uneix cada idea amb el seu autor i ordena’ls en el temps' })} />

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
              <p>{tr({ es: 'Une ideas con su filósofo: «nadie se baña dos veces en el mismo río», «la existencia precede a la esencia»… Toca una idea y luego su autor. En fácil salen sus lemas más conocidos; después, ideas menos evidentes.', en: 'Match ideas with their philosopher: tap an idea and then its author. On easy you get their best-known slogans; later, less obvious ideas.', ca: 'Uneix idees amb el seu filòsof: toca una idea i després el seu autor. En fàcil surten els lemes més coneguts; després, idees menys evidents.' })}</p>
              <p>{tr({ es: 'Otras rondas: tocar a tres o cuatro filósofos en orden, del más antiguo al más moderno (al corregir aparecen en la línea del tiempo), y llevar a cada uno a su corriente o escuela.', en: 'Other rounds: tap three or four philosophers in order, earliest first (they then appear on the timeline), and take each one to their school.', ca: 'Altres rondes: tocar tres o quatre filòsofs en ordre, del més antic al més modern (en corregir apareixen a la línia del temps), i portar cadascun al seu corrent o escola.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Muy filosófico!' : '¡Amigo de la sabiduría! 🦉',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Very philosophical!' : 'Lover of wisdom! 🦉',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Molt filosòfic!' : 'Amic de la saviesa! 🦉',
    })
    const shareText = tr({
      es: `He reconocido ${aciertos} ideas filosóficas en ¿Quién lo Pensó? de Tuthor 🦉 — ¿puedes superarme? https://tuthor.es/juegos/quien-lo-penso`,
      en: `I recognised ${aciertos} philosophical ideas in Who Thought It? on Tuthor 🦉 — can you beat me? https://tuthor.es/juegos/quien-lo-penso`,
      ca: `He reconegut ${aciertos} idees filosòfiques a Qui ho va Pensar? de Tuthor 🦉 — em pots superar? https://tuthor.es/juegos/quien-lo-penso`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="quien-lo-penso" emoji="🦉" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaFilosofo key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
