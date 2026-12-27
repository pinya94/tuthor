import { useState } from 'react'
import DondeVuelve from '../components/DondeVuelve'
import { EXTRA_MAX, perfilNivel } from '../lib/ritmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { RANGOS, generarRonda, pick, esCorrecta, explicacion } from '../lib/repartePastel'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import Pastel from '../components/Pastel'
import { CabeceraJuego, NivelBarras, IconoIntro, ComoSeJuega } from '../components/IntroJuego'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { NIVELES_HUD } from '../lib/nivelPartida'

// ── Reparte el Pastel ─────────────────────────────────────────────────────
// Lectura visual e intuitiva de fracciones (Primaria/ESO): un pastel circular
// dividido en porciones iguales, dibujado a mano con <path> de SVG (arcos
// trigonométricos), sin librería de gráficos.
//
// Dos tipos de ronda (lib/repartePastel.js, las mismas del examen):
//  - identifica: el pastel ya viene con m de n porciones sombreadas — hay que
//    leer qué fracción representa (opción múltiple).
//  - construye: se pide una fracción objetivo a/b, pero el pastel puede tener
//    más porciones que el denominador (n = b×k) — hay que caer en que a/b es
//    equivalente a (a×k)/(b×k) y tocar esa cantidad de porciones. Es la parte
//    que enseña equivalencia de fracciones sin decirlo con esas palabras.

const DIFS = {
  facil:   { ...RANGOS.facil, time: 90, bonus: 6 },
  medio:   { ...RANGOS.medio, time: 75, bonus: 5 },
  dificil: { ...RANGOS.dificil, time: 60, bonus: 4 },
}

const DIF_LABEL = {
  facil:   { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
  medio:   { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
  dificil: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
}

export default function RepartePastel() {
  const { lang, tr, localPath } = useLang()
  const { user } = useAuth()

  const [fase, setFase] = useState('intro') // intro | jugando | fin
  const [difId, setDifId] = useState('facil')
  const [ronda, setRonda] = useState(null)
  const [elegida, setElegida] = useState(null)
  const [shaded, setShaded] = useState(new Set())
  const [score, setScore] = useState(0)
  const [ganado, setGanado] = useState(0) // puntos del último acierto
  const [aciertos, setAciertos] = useState(0)
  const [rondasJugadas, setRondasJugadas] = useState(0)
  const [racha, setRacha] = useState(0)
  const [mejorRacha, setMejorRacha] = useState(0)

  const dif = DIFS[difId]

  const ritmo = useRitmoPartida(perfilNivel(dif), {
    onSiguiente: () => nuevaRonda(dif),
    onFin: ({ jugadoSeg }) => {
      setFase('fin')
      if (!user || score <= 0) return
      saveActivity(user.uid, {
        type: 'juego', game: 'reparte-pastel', score, passed: true, timeSpent: jugadoSeg,
        coinsEarned: computeCoins('reparte-pastel', { score }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    },
  })

  function nuevaRonda(d) {
    const r = generarRonda(d, pick(['identifica', 'construye']))
    setRonda(r)
    setElegida(null)
    setShaded(new Set(r.tipo === 'identifica' ? Array.from({ length: r.m }, (_, i) => i) : []))
  }

  function startGame(id = difId) {
    setDifId(id)
    setScore(0); setAciertos(0); setRondasJugadas(0); setRacha(0); setMejorRacha(0)
    nuevaRonda(DIFS[id])
    setFase('jugando')
    ritmo.empezar(perfilNivel(DIFS[id]))
  }

  const corregida = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  function resolver(respuesta) {
    if (ritmo.fase !== 'jugando') return
    const bien = esCorrecta(ronda, respuesta)
    setElegida(respuesta)
    setRondasJugadas(n => n + 1)
    if (bien) {
      const seguidas = racha + 1
      const puntos = 100 + Math.min(seguidas * 20, 200)
      setRacha(seguidas)
      setMejorRacha(m => Math.max(m, seguidas))
      setGanado(puntos)
      setScore(s => s + puntos)
      setAciertos(n => n + 1)
    } else {
      setRacha(0)
    }
    ritmo.responder(bien)
  }

  function toggleSlice(i) {
    if (corregida || ronda?.tipo !== 'construye') return
    setShaded(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const seoTitle = tr({ es: 'Reparte el Pastel — Fracciones visuales', en: 'Slice the Cake — Visual Fractions', ca: 'Reparteix el Pastís — Fraccions visuals' })
  const seoDesc = tr({
    es: 'Aprende fracciones tocando porciones de un pastel: identifica qué fracción está sombreada y construye la fracción que te piden. Primaria y ESO.',
    en: 'Learn fractions by tapping cake slices: identify the shaded fraction and build the one you are asked for. Primary and Secondary.',
    ca: 'Aprèn fraccions tocant porcions d\'un pastís: identifica quina fracció està ombrejada i construeix la que et demanen. Primària i ESO.',
  })

  useArranqueDirecto(() => startGame())

  // ── INTRO ─────────────────────────────────────────────────────────────────
  if (fase === 'intro') {
    const d = DIFS[difId]
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <SEOHead title={seoTitle} description={seoDesc} path="/juegos/reparte-pastel" lang={lang} />
        <div className="max-w-md w-full">
          <Link to={localPath('/juegos')}
            className="text-center text-white/30 hover:text-white/60 text-sm mb-6 flex items-center gap-1 transition-colors">
            <DondeVuelve to={localPath('/juegos')} />
          </Link>
          <CabeceraJuego slug="reparte-pastel" titulo={tr({ es: 'Reparte el Pastel', en: 'Slice the Cake', ca: 'Reparteix el Pastís' })} sub={tr({ es: 'Lee y construye fracciones tocando las porciones', en: 'Read and build fractions by tapping the slices', ca: 'Llegeix i construeix fraccions tocant les porcions' })} />


          <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-5 w-fit mx-auto">
            {Object.entries(DIFS).map(([id]) => (
              <button key={id} onClick={() => setDifId(id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  difId === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'
                }`}>
                <NivelBarras clave={id} />
                {tr(DIF_LABEL[id])}
              </button>
            ))}
          </div>



          <button onClick={() => startGame(difId)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-xl rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/30">
            {tr({ es: '¡Empezar! →', en: 'Start! →', ca: 'Comença! →' })}
          </button>
          <ComoSeJuega>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-5 space-y-2.5 text-sm">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">{tr({ es: 'Reglas', en: 'Rules', ca: 'Regles' })}</p>
            {[
              ['⏱️', tr({ es: 'Tiempo inicial', en: 'Starting time', ca: 'Temps inicial' }), `${d.time}s`],
              ['🎁', tr({ es: 'Por acierto', en: 'Per correct answer', ca: 'Per encert' }), `+${d.bonus}s (${tr({ es: 'hasta', en: 'up to', ca: 'fins a' })} ${EXTRA_MAX}s)`],
              ['💡', tr({ es: 'Si fallas', en: 'If you miss', ca: 'Si falles' }), tr({ es: 'el reloj se para y ves por qué', en: 'the clock stops and you see why', ca: "el rellotge s'atura i veus per què" })],
              ['🔥', tr({ es: 'Racha', en: 'Streak', ca: 'Ratxa' }), tr({ es: 'más puntos por acierto seguido', en: 'more points for consecutive hits', ca: 'més punts per encert seguit' })],
            ].map(([e, k, v]) => (
              <div key={k} className="flex items-start justify-between gap-2">
                <span className="text-white/40 shrink-0">{e} {k}</span>
                <span className="text-white font-semibold text-right">{v}</span>
              </div>
            ))}
          </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-7">
            <div className="space-y-2">
              {[
                ['👀', tr({ es: 'Identifica: acierta qué fracción está sombreada', en: 'Identify: guess which fraction is shaded', ca: 'Identifica: encerta quina fracció està ombrejada' })],
                ['👆', tr({ es: 'Construye: toca las porciones hasta formar la fracción pedida', en: 'Build: tap slices until you form the fraction asked for', ca: 'Construeix: toca les porcions fins a formar la fracció demanada' })],
              ].map(([e, t]) => (
                <div key={t} className="flex items-start gap-3 text-sm text-white/50">
                  <IconoIntro emoji={e} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  // ── FIN ───────────────────────────────────────────────────────────────────
  if (fase === 'fin') {
    const shareText = tr({
      es: `He conseguido ${score} puntos en Reparte el Pastel 🍰 — ¿puedes superarme? https://tuthor.es/juegos/reparte-pastel`,
      en: `I scored ${score} points in Slice the Cake 🍰 — can you beat me? https://tuthor.es/en/juegos/reparte-pastel`,
      ca: `He aconseguit ${score} punts a Reparteix el Pastís 🍰 — em pots superar? https://tuthor.es/ca/juegos/reparte-pastel`,
    })
    return (
      <GameEndScreen
        game="reparte-pastel"
        emoji="🍰"
        title={`${tr({ es: '¡Tiempo agotado!', en: 'Time is up!', ca: 'Temps esgotat!' })} · ${tr(DIF_LABEL[difId])}`}
        score={score}
        stats={[
          { label: tr({ es: 'Aciertos', en: 'Correct', ca: 'Encerts' }), value: `${aciertos}/${rondasJugadas}`, emoji: '✅' },
          { label: tr({ es: 'Mejor racha', en: 'Best streak', ca: 'Millor ratxa' }), value: mejorRacha, emoji: '🔥' },
        ]}
        shareText={shareText}
        onPlayAgain={() => startGame(difId)}
        playAgainLabel={tr({ es: 'Intentarlo de nuevo', en: 'Try again', ca: 'Tornar-ho a provar' })}
        secondaryActions={[{ label: tr({ es: 'Cambiar dificultad', en: 'Change difficulty', ca: 'Canviar dificultat' }), onClick: () => setFase('intro') }]}
        user={user} lang={lang}
      />
    )
  }

  // ── JUGANDO ───────────────────────────────────────────────────────────────
  if (!ronda) return <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)]"><p className="text-white/30">...</p></div>

  const cardBorder = ritmo.fase === 'acierto' ? 'border-green-400 bg-green-500/10' : ritmo.fase === 'fallo' ? 'border-red-400 bg-red-500/10' : 'border-white/10 bg-white/5'
  const buena = `${ronda.m}/${ronda.n}`

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-3 py-3 max-w-lg mx-auto w-full">
      <HudPartida niveles={NIVELES_HUD} nivel={difId} onCambiarNivel={startGame} puntos={score} racha={racha}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      <div className={`flex-1 flex flex-col items-center justify-center rounded-2xl border-2 p-5 transition-all duration-200 ${cardBorder}`}>
        {ronda.tipo === 'identifica' ? (
          <>
            <p className="text-pink-400 text-xs font-black uppercase tracking-widest text-center mb-3">{tr({ es: '¿Qué fracción está sombreada?', en: 'What fraction is shaded?', ca: 'Quina fracció està ombrejada?' })}</p>
            <Pastel n={ronda.n} shaded={shaded} />
            <div className="grid grid-cols-2 gap-2 mt-5 w-full max-w-xs">
              {ronda.opciones.map(op => (
                <button key={op} disabled={corregida} onClick={() => resolver(op)}
                  className={`py-3 px-2 border font-black text-lg rounded-xl transition-all ${
                    !corregida ? 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                    : op === buena ? 'bg-green-500/20 border-green-400 text-green-400'
                    : op === elegida ? 'bg-red-500/20 border-red-400 text-red-300'
                    : 'bg-white/5 border-white/10 text-white/30'
                  }`}>
                  {corregida && (op === buena ? '✓ ' : op === elegida ? '✗ ' : '')}{op}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="text-pink-400 text-xs font-black uppercase tracking-widest text-center mb-1">{tr({ es: 'Construye la fracción', en: 'Build the fraction', ca: 'Construeix la fracció' })}</p>
            <p className="text-white font-black text-2xl text-center mb-3">{ronda.a}/{ronda.b}</p>
            <Pastel n={ronda.n} shaded={shaded} onToggle={toggleSlice} disabled={corregida} />
            {!corregida && (
              <>
                <p className="text-white/60 text-xs text-center mt-3 mb-3">{tr({ es: `Toca las porciones (pastel de ${ronda.n})`, en: `Tap the slices (${ronda.n}-slice cake)`, ca: `Toca les porcions (pastís de ${ronda.n})` })}</p>
                <button onClick={() => resolver(shaded.size)}
                  className="px-8 py-2.5 bg-[#EDAE49] hover:bg-amber-300 text-black font-black rounded-xl transition-all">
                  {tr({ es: 'Comprobar ✓', en: 'Check ✓', ca: 'Comprova ✓' })}
                </button>
              </>
            )}
          </>
        )}
        {corregida && (
          <div className="w-full mt-3">
            {ritmo.fase === 'fallo' && (
              <p className="text-white text-sm leading-snug text-center">
                {explicacion(ronda, lang)}
                {ronda.tipo === 'construye' && ' ' + tr({ es: `Has pintado ${elegida}.`, en: `You shaded ${elegida}.`, ca: `N'has pintat ${elegida}.` })}
              </p>
            )}
            <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} puntos={ganado} racha={racha} onSeguir={ritmo.seguir} />
          </div>
        )}
      </div>
    </div>
  )
}
