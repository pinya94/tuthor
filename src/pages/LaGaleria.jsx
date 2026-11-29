import { useState, useRef, useEffect, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genFoto, esCorrecta } from '../lib/laGaleria'
import PreguntaGaleria from '../components/laGaleria/PreguntaGaleria'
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
             desc: { es: 'Estilos muy distintos y obras famosas', en: 'Very different styles and famous works', ca: 'Estils molt diferents i obres famoses' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Estilos vecinos, pintores y rasgos', en: 'Neighbouring styles, painters and features', ca: 'Estils veïns, pintors i trets' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Con la cronología: qué obra es más antigua', en: 'With chronology: which work is older', ca: 'Amb la cronologia: quina obra és més antiga' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[la-galeria] los niveles de la pantalla no coinciden con NIVELES')
}

export default function LaGaleria() {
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

  // Cuadros reales e ilustraciones «al estilo de», mezclados (no se elige)
  const next = useCallback(niv => {
    setRonda(genFoto(niv))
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
          type: 'juego', game: 'la-galeria', category: 'pintura',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('la-galeria', { score: pts }),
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
    title: tr({ es: 'La Galería — Juego de historia de la pintura: estilos, pintores y obras', en: 'The Gallery — History of painting game: styles, painters and works', ca: 'La Galeria — Joc d’història de la pintura: estils, pintors i obres' }),
    desc: tr({
      es: 'Cuadros reales de Van Eyck, Velázquez, Monet, Van Gogh, Munch o Mondrian, y dibujos al estilo de cada movimiento: reconoce el estilo, quién pintó cada obra y qué rasgos tiene. Juego gratis.',
      en: 'Real paintings by Van Eyck, Velázquez, Monet, Van Gogh, Munch or Mondrian, and drawings in the style of each movement: recognise the style, who painted each work and its features. Free game.',
      ca: 'Quadres reals de Van Eyck, Velázquez, Monet, Van Gogh, Munch o Mondrian, i dibuixos a l’estil de cada moviment: reconeix l’estil, qui va pintar cada obra i quins trets té. Joc gratis.',
    }),
    path: '/juegos/la-galeria',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />
  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="la-galeria"
            badge={tr({ es: 'Historia del Arte · Pintura', en: 'Art History · Painting', ca: 'Història de l’Art · Pintura' })}
            titulo={tr({ es: '🖼️ La Galería', en: '🖼️ The Gallery', ca: '🖼️ La Galeria' })}
            sub={tr({ es: 'Del fondo dorado al pop art: ¿de qué estilo es cada cuadro?', en: 'From gold backgrounds to Pop art: what style is each painting?', ca: 'Del fons daurat al pop art: de quin estil és cada quadre?' })} />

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
              <p>{tr({ es: 'Sale un cuadro y tocas su estilo (o su pintor) entre tres, rápido: el reloj corre y cada acierto solo devuelve un segundo. Se reconoce por sus rasgos: el fondo dorado del gótico, la perspectiva del Renacimiento, el claroscuro del Barroco, las pinceladas sueltas del impresionismo, los planos del cubismo… Salen mezclados cuadros auténticos de museo (el título sale al responder) e ilustraciones «al estilo de» cada movimiento, pop art incluido.', en: 'A painting appears and you tap its style (or its painter) out of three, quickly: the clock is running and each correct answer only gives back one second. Recognise it by its features. Authentic museum paintings (the title appears after answering) and illustrations “in the style of” each movement come up mixed, Pop art included.', ca: 'Surt un quadre i toques el seu estil (o el seu pintor) entre tres, ràpid: el rellotge corre i cada encert només torna un segon. Es reconeix pels seus trets. Surten barrejats quadres autèntics de museu (el títol surt en respondre) i il·lustracions «a l’estil de» cada moviment, pop art inclòs.' })}</p>
              <p>{tr({ es: 'Otras rondas preguntan quién pintó una obra famosa. En medio y difícil también salen solo los rasgos escritos de un estilo, y en difícil las opciones son estilos vecinos, que se parecen.', en: 'Other rounds ask who painted a famous work. On medium and hard, some rounds give only the written features of a style, and on hard the options are neighbouring styles that look alike.', ca: 'Altres rondes pregunten qui va pintar una obra famosa. En mitjà i difícil també surten només els trets escrits d’un estil, i en difícil les opcions són estils veïns, que s’assemblen.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buen ojo de crítico!' : '¡Comisario de museo! 🖼️',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'A critic’s eye!' : 'Museum curator! 🖼️',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bon ull de crític!' : 'Comissari de museu! 🖼️',
    })
    const shareText = tr({
      es: `He reconocido ${aciertos} cuadros y estilos en La Galería de Tuthor 🖼️ — ¿puedes superarme? https://tuthor.es/juegos/la-galeria`,
      en: `I recognised ${aciertos} paintings and styles in The Gallery on Tuthor 🖼️ — can you beat me? https://tuthor.es/juegos/la-galeria`,
      ca: `He reconegut ${aciertos} quadres i estils a La Galeria de Tuthor 🖼️ — em pots superar? https://tuthor.es/juegos/la-galeria`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="la-galeria" emoji="🖼️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaGaleria key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
