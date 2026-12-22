import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/construyeFigura'
import PreguntaFigura from '../components/construyeFigura/PreguntaFigura'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES, textoTiempo } from '../lib/ritmoPartida'

// Cada figura lleva unos cuantos toques y, en difícil, pensar: más tiempo
// cuanto más alto el nivel.
// Ritmo de partida común (lib/ritmoPartida): el tiempo extra tiene tope, así que
// la partida se acaba siempre, y el reloj se para mientras se lee la corrección.
const PERFIL = {
  facil: { ...PERFILES.largo, base: 120, porAcierto: 15, porFallo: 10, bonusMax: 60, revelarOkMs: 2000 },
  medio: { ...PERFILES.largo, base: 150, porAcierto: 20, porFallo: 10, bonusMax: 60, revelarOkMs: 2000 },
  dificil: { ...PERFILES.largo, base: 180, porAcierto: 25, porFallo: 10, bonusMax: 60, revelarOkMs: 2000 },
}

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Área: cuenta cuadraditos y haz rectángulos', en: 'Area: count squares and make rectangles', ca: 'Àrea: compta quadradets i fes rectangles' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Área y perímetro a la vez', en: 'Area and perimeter at the same time', ca: 'Àrea i perímetre alhora' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'El mayor y el menor perímetro posible, y la misma área con otro perímetro', en: 'The longest and shortest possible perimeter, and the same area with another perimeter', ca: 'El perímetre més gran i més petit possible, i la mateixa àrea amb un altre perímetre' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[construye-figura] los niveles de la pantalla no coinciden con NIVELES')
}

export default function ConstruyeFigura() {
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

  const aciertosRef = useRef(0)
  const nivelRef = useRef('facil')

  const next = useCallback(niv => {
    setRonda({ ...genRonda(niv), uid: Math.random() })
  }, [])

  const ritmo = useRitmoPartida(PERFIL.facil, {
    onSiguiente: () => next(nivel),
    onFin: ({ jugadoSeg }) => {
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'construye-figura', category: 'geometria',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('construye-figura', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  const startGame = useCallback((niv = 'facil') => {
    nivelRef.current = niv
    setNivel(niv); setScreen('playing')
    setAciertos(0); setStreak(0)
    aciertosRef.current = 0
    empezar(PERFIL[niv])
    next(niv)
  }, [next, empezar])

  function responder(cells) {
    if (ritmo.fase !== 'jugando') return
    const ok = esCorrecta(ronda, cells)
    if (ok) {
      aciertosRef.current += 1
      setAciertos(aciertosRef.current)
      setStreak(s => s + 1)
      ritmo.responder(true)
    } else {
      setStreak(0)
      ritmo.responder(false)
    }
  }

  const seo = {
    title: tr({ es: 'Construye la Figura — Juego de área y perímetro', en: 'Build the Shape — Area and perimeter game', ca: 'Construeix la Figura — Joc d’àrea i perímetre' }),
    desc: tr({
      es: 'Juego de área y perímetro: pinta casillas en una cuadrícula hasta formar la figura que se pide. Rectángulos, área y perímetro a la vez, y el mayor o menor perímetro posible. Primaria y ESO. Gratis.',
      en: 'Area and perimeter game: paint squares on a grid to build the shape you are asked for. Rectangles, area and perimeter together, and the longest or shortest possible perimeter. Free.',
      ca: 'Joc d’àrea i perímetre: pinta caselles en una quadrícula fins a formar la figura que es demana. Rectangles, àrea i perímetre alhora, i el perímetre més gran o més petit possible. Primària i ESO. Gratis.',
    }),
    path: '/juegos/construye-figura',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="construye-figura"
            badge={tr({ es: 'Matemáticas · Geometría', en: 'Maths · Geometry', ca: 'Matemàtiques · Geometria' })}
            titulo={tr({ es: '🔲 Construye la Figura', en: '🔲 Build the Shape', ca: '🔲 Construeix la Figura' })}
            sub={tr({ es: 'Pinta casillas hasta que el área y el perímetro sean los que se piden', en: 'Paint squares until the area and perimeter are the ones you need', ca: 'Pinta caselles fins que l’àrea i el perímetre siguin els que es demanen' })} />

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
            className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
            {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
          </button>
          <ComoSeJuega>
            <div className="space-y-2 text-white/70 text-sm">
              <p>{tr({ es: 'Arriba sale el encargo: «área 8 y perímetro 12», «un rectángulo de perímetro 10»… Toca las casillas de la cuadrícula para pintarlas, o arrastra el dedo para pintar varias; si tocas una pintada, se borra. Cuando la tengas, pulsa Comprobar.', en: 'The task appears at the top: “area 8 and perimeter 12”, “a rectangle with a perimeter of 10”… Tap the grid squares to paint them, or drag your finger to paint several; tap a painted one to rub it out. When you’re ready, press Check.', ca: 'A dalt surt l’encàrrec: «àrea 8 i perímetre 12», «un rectangle de perímetre 10»… Toca les caselles de la quadrícula per pintar-les, o arrossega el dit per pintar-ne diverses; si en toques una de pintada, s’esborra. Quan la tinguis, prem Comprovar.' })}</p>
              <p>{tr({ es: 'El área es cuántos cuadraditos hay dentro; el perímetro, cuántos lados de cuadradito hay en el borde. La figura tiene que ser de una pieza y sin agujeros. Vale cualquier figura que cumpla: al corregir verás su contorno y, si fallas, una que valía.', en: 'The area is how many squares are inside; the perimeter is how many square edges are on the outline. The shape must be one piece with no holes. Any shape that fits the task counts: when it’s checked you’ll see its outline and, if you got it wrong, one that works.', ca: 'L’àrea és quants quadradets hi ha a dins; el perímetre, quants costats de quadradet hi ha a la vora. La figura ha de ser d’una peça i sense forats. Val qualsevol figura que compleixi: en corregir veuràs el seu contorn i, si falles, una que valia.' })}</p>
              <p className="text-white/40 text-xs pt-1">⏱️ {tr(textoTiempo(PERFIL[nivel]))} {tr({ es: '10 puntos por acierto.', en: '10 points per right answer.', ca: '10 punts per encert.' })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  if (screen === 'end') {
    const pts = aciertos * 10
    const msg = tr({
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 4 ? 'Buen comienzo' : aciertos < 8 ? '¡Buenas figuras!' : '¡Arquitecto de cuadrícula!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 4 ? 'Good start' : aciertos < 8 ? 'Nice shapes!' : 'Grid architect!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 4 ? 'Bon començament' : aciertos < 8 ? 'Bones figures!' : 'Arquitecte de quadrícula!',
    })
    const shareText = tr({
      es: `He construido ${aciertos} figuras con el área y el perímetro justos en Tuthor 🔲 — ¿puedes superarme? https://tuthor.es/juegos/construye-figura`,
      en: `I built ${aciertos} shapes with exactly the right area and perimeter on Tuthor 🔲 — can you beat me? https://tuthor.es/en/juegos/construye-figura`,
      ca: `He construït ${aciertos} figures amb l’àrea i el perímetre justos a Tuthor 🔲 — em pots superar? https://tuthor.es/ca/juegos/construye-figura`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="construye-figura" emoji="🔲" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'figuras', en: 'shapes', ca: 'figures' }), value: aciertos, emoji: '✅' }]}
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
        <PreguntaFigura key={ronda.uid} ronda={ronda} revelado={isResult} onResponder={responder} mostrarArea={nivel === 'medio'} />
        {isResult && (
          <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
        )}
      </div>
    </div>
  )
}
