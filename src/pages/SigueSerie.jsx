import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/sigueSerie'
import PreguntaSerie from '../components/sigueSerie/PreguntaSerie'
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
             desc: { es: 'Teclea el número que sigue, dibuja la figura 4 de puntos y clasifica series', en: 'Type the next number, draw dot figure 4 and sort sequences', ca: 'Tecleja el nombre que segueix, dibuixa la figura 4 de punts i classifica sèries' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'El término 50 o el 100, los puntos de la figura n y construir el término general', en: 'Term 50 or 100, the dots in figure n and building the general term', ca: 'El terme 50 o el 100, els punts de la figura n i construir el terme general' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Término general aritmético y geométrico y la suma de los n primeros', en: 'Arithmetic and geometric general terms and the sum of the first n', ca: 'Terme general aritmètic i geomètric i la suma dels n primers' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[sigue-serie] los niveles de la pantalla no coinciden con NIVELES')
}

export default function SigueSerie() {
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
          type: 'juego', game: 'sigue-serie', category: 'sucesiones',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('sigue-serie', { score: pts }),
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
    title: tr({ es: 'Sigue la Serie — Juego de sucesiones y progresiones', en: 'Next in Line — Sequences game', ca: 'Segueix la Sèrie — Joc de successions i progressions' }),
    desc: tr({
      es: 'Sucesiones para escribir, dibujar y construir: teclea el término siguiente o el 100, dibuja la figura 4 de puntos y monta el término general aritmético o geométrico. Juego de matemáticas gratis.',
      en: 'Sequences to type, draw and build: type the next term or term 100, draw dot figure 4 and build the arithmetic or geometric general term. Free maths game.',
      ca: 'Successions per escriure, dibuixar i construir: tecleja el terme següent o el 100, dibuixa la figura 4 de punts i munta el terme general aritmètic o geomètric. Joc de matemàtiques gratis.',
    }),
    path: '/juegos/sigue-serie',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="sigue-serie"
            badge={tr({ es: 'Matemáticas · Sucesiones', en: 'Maths · Sequences', ca: 'Matemàtiques · Successions' })}
            titulo={tr({ es: '🐚 Sigue la Serie', en: '🐚 Next in Line', ca: '🐚 Segueix la Sèrie' })}
            sub={tr({ es: 'Encuentra la regla y llega al término 100 sin contar uno a uno', en: 'Find the rule and reach term 100 without counting one by one', ca: 'Troba la regla i arriba al terme 100 sense comptar un a un' })} />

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
              <p>{tr({ es: 'Aquí nada se elige: el número que sigue, el término 100 o la suma se escriben con el teclado. En una sucesión aritmética se suma siempre lo mismo; en una geométrica se multiplica.', en: 'Nothing is picked here: the next number, term 100 or the sum are typed in. In an arithmetic sequence the same amount is always added; in a geometric one it is multiplied.', ca: 'Aquí no es tria res: el nombre que segueix, el terme 100 o la suma s’escriuen amb el teclat. En una successió aritmètica sempre se suma el mateix; en una de geomètrica es multiplica.' })}</p>
              <p>{tr({ es: 'En las figuras de puntos se dibuja la figura 4 tocando casillas: hay puntos fijos y otros que se añaden en cada figura. Y el término general se construye con − y +: d·n + c en las aritméticas, a · rⁿ⁻¹ en las geométricas, viendo si tu fórmula da los mismos términos.', en: 'In the dot figures you draw figure 4 by tapping squares. And the general term is built with − and +: dn + c for arithmetic, a × rⁿ⁻¹ for geometric, checking whether your formula gives the same terms.', ca: 'En les figures de punts es dibuixa la figura 4 tocant caselles. I el terme general es construeix amb − i +: d·n + c en les aritmètiques, a · rⁿ⁻¹ en les geomètriques, veient si la teva fórmula dona els mateixos termes.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Le has pillado el patrón!' : '¡Ni Gauss lo haría mejor! 🐚',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You have cracked the pattern!' : 'Not even Gauss would do better! 🐚',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Has trobat el patró!' : 'Ni Gauss ho faria millor! 🐚',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} de sucesiones en Sigue la Serie de Tuthor 🐚 — ¿puedes superarme? https://tuthor.es/juegos/sigue-serie`,
      en: `I got ${aciertos} sequence questions right in Next in Line on Tuthor 🐚 — can you beat me? https://tuthor.es/juegos/sigue-serie`,
      ca: `He encertat ${aciertos} de successions a Segueix la Sèrie de Tuthor 🐚 — em pots superar? https://tuthor.es/juegos/sigue-serie`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="sigue-serie" emoji="🐚" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaSerie key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
