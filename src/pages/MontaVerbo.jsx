import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/montaVerbo'
import PreguntaVerbo from '../components/montaVerbo/PreguntaVerbo'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES, textoTiempo } from '../lib/ritmoPartida'

// Seis fichas por tabla: unos 15-20 s cada una. Más tiempo cuanto más alto el nivel.
// Ritmo de partida común (lib/ritmoPartida): el tiempo extra tiene tope, así que
// la partida se acaba siempre, y el reloj se para mientras se lee la corrección.
const PERFIL = {
  facil: { ...PERFILES.largo, base: 90, porAcierto: 12, porFallo: 10, bonusMax: 60, revelarOkMs: 1500 },
  medio: { ...PERFILES.largo, base: 120, porAcierto: 15, porFallo: 10, bonusMax: 60, revelarOkMs: 1500 },
  dificil: { ...PERFILES.largo, base: 150, porAcierto: 20, porFallo: 10, bonusMax: 60, revelarOkMs: 1500 },
}

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Verbos regulares: presente, pretérito perfecto simple y futuro', en: 'Regular verbs: present, simple past and future', ca: 'Verbs regulars: present, passat simple i futur' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Imperfecto, condicional y tiempos compuestos (he cantado, había comido)', en: 'Imperfect, conditional and compound tenses', ca: 'Imperfet, condicional i temps compostos' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Subjuntivo e irregulares: tener, hacer, decir, pedir, dormir…', en: 'Subjunctive and irregular verbs', ca: 'Subjuntiu i irregulars' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[monta-el-verbo] los niveles de la pantalla no coinciden con NIVELES')
}

export default function MontaVerbo() {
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
          type: 'juego', game: 'monta-el-verbo', category: 'verbos',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('monta-el-verbo', { score: pts }),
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
    title: tr({ es: 'Monta el Verbo — Juego de conjugación de verbos en español', en: 'Monta el Verbo — Spanish verb conjugation game', ca: 'Monta el Verbo — Joc de conjugació de verbs en castellà' }),
    desc: tr({
      es: 'Juego de conjugación: completa la tabla de cada tiempo verbal colocando las terminaciones con fichas. Presente, pretérito perfecto simple, imperfecto, futuro, condicional, compuestos, subjuntivo e irregulares. Primaria y ESO. Gratis.',
      en: 'Spanish conjugation game: complete each tense table by placing the endings with tiles. Free.',
      ca: 'Joc de conjugació en castellà: completa la taula de cada temps verbal col·locant les terminacions amb fitxes. Gratis.',
    }),
    path: '/juegos/monta-el-verbo',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="monta-el-verbo"
            badge={tr({ es: 'Lengua · Verbos', en: 'Spanish · Verbs', ca: 'Castellà · Verbs' })}
            titulo={tr({ es: '🛠️ Monta el Verbo', en: '🛠️ Monta el Verbo', ca: '🛠️ Monta el Verbo' })}
            sub={tr({ es: 'Completa la tabla del tiempo verbal con las fichas de las terminaciones', en: 'Complete the tense table with the ending tiles', ca: 'Completa la taula del temps verbal amb les fitxes de les terminacions' })} />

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
              <p>{tr({ es: 'Sale un verbo y un tiempo, por ejemplo «cantar · Pretérito imperfecto», y la tabla de las seis personas con la raíz ya puesta: cant·__. Toca las fichas de abajo para colocar las terminaciones en orden, de yo a ellos (cantaba, cantabas, cantaba, cantábamos…). Si te equivocas de ficha, toca el hueco para devolverla.', en: 'A verb and a tense appear, and the table of the six persons with the stem already in place. Tap the tiles to place the endings in order, from yo to ellos. Tap a gap to give a tile back.', ca: 'Surt un verb i un temps, i la taula de les sis persones amb l’arrel ja posada. Toca les fitxes per col·locar les terminacions en ordre, de yo a ellos. Toca un buit per tornar la fitxa.' })}</p>
              <p>{tr({ es: 'Sobran fichas: son las trampas de siempre, como la terminación de otro tiempo (cantía), la de otra conjugación (comamos en presente) o el irregular «regularizado» (hació, pedió, dijieron). En los tiempos compuestos lo que se coloca es el verbo haber: he, había, habré… cantado.', en: 'There are spare tiles: the usual traps, such as the ending of another tense, another conjugation, or a «regularised» irregular verb. In compound tenses you place the verb haber.', ca: 'Sobren fitxes: són els paranys de sempre, com la terminació d’un altre temps, d’una altra conjugació o l’irregular «regularitzat». En els temps compostos es col·loca el verb haber.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 3 ? 'Buen comienzo' : aciertos < 7 ? '¡Buenas tablas!' : '¡Maestro de la conjugación!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 3 ? 'Good start' : aciertos < 7 ? 'Great tables!' : 'Conjugation master!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 3 ? 'Bon començament' : aciertos < 7 ? 'Bones taules!' : 'Mestre de la conjugació!',
    })
    const shareText = tr({
      es: `He completado ${aciertos} tablas de verbos en Monta el Verbo de Tuthor 🛠️ — ¿puedes superarme? https://tuthor.es/juegos/monta-el-verbo`,
      en: `I completed ${aciertos} verb tables in Monta el Verbo on Tuthor 🛠️ — can you beat me? https://tuthor.es/juegos/monta-el-verbo`,
      ca: `He completat ${aciertos} taules de verbs a Monta el Verbo de Tuthor 🛠️ — em pots superar? https://tuthor.es/juegos/monta-el-verbo`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="monta-el-verbo" emoji="🛠️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'tablas', en: 'tables', ca: 'taules' }), value: aciertos, emoji: '✅' }]}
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
        <PreguntaVerbo key={ronda.uid} ronda={ronda} revelado={isResult} onResponder={responder} />
        {isResult && (
          <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
        )}
      </div>
    </div>
  )
}
