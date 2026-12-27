import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { nuevaRonda, esCorrecta, formatNum, placeFrase, explicacion } from '../lib/redondeo'
import { RectaRedondeo } from '../components/RectaRedondeo'
import Explicacion from '../components/Explicacion'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, IconoIntro, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { textoTiempo } from '../lib/ritmoPartida'
import { useArranqueDirecto } from '../lib/arranqueDirecto'

// Ritmo de partida común (lib/ritmoPartida): el tiempo extra tiene tope, así que
// la partida se acaba siempre, y el reloj se para mientras se lee la corrección.
const PERFIL = 'rapido'

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },     desc: { es: 'A la decena', en: 'To the nearest ten', ca: 'A la desena' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },   desc: { es: 'A la decena o la centena', en: 'Ten or hundred', ca: 'A la desena o la centena' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' }, desc: { es: 'Millares y decimales', en: 'Thousands and decimals', ca: 'Milers i decimals' } },
}

const tr = (o, l) => o?.[l] ?? o?.es

export default function Redondeo() {
  const { lang, localPath } = useLang()
  const { user } = useAuth()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'

  const [screen, setScreen] = useState('difficulty')
  const [dif, setDif] = useState('facil')
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0)
  const [ronda, setRonda] = useState(null)
  const [eleccion, setEleccion] = useState(null)
  const [ganado, setGanado] = useState(0) // puntos del último acierto

  const scoreRef = useRef(0)

  function siguiente(d) {
    setRonda(nuevaRonda(d))
    setEleccion(null)
  }
  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => siguiente(dif),
    onFin: ({ jugadoSeg }) => {
      setScreen('end')
      if (!user?.uid) return
      const pts = scoreRef.current * 10
      saveActivity(user.uid, {
        type: 'juego', game: 'redondeo', category: 'matematicas',
        score: pts, passed: scoreRef.current > 0, timeSpent: jugadoSeg,
        coinsEarned: computeCoins('redondeo', { score: pts }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    },
  })
  function empezar(d) {
    setDif(d); setScreen('playing')
    setScore(0); setCorrect(0); setStreak(0)
    scoreRef.current = 0
    ritmo.empezar()
    siguiente(d)
  }

  function elegir(valor) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    setEleccion(valor)
    const won = esCorrecta(ronda, valor)
    if (won) {
      const ns = streak + 1
      setStreak(ns); setCorrect(c => c + 1)
      const gain = Math.min(5, 1 + Math.floor((ns - 1) / 3))
      scoreRef.current += gain
      setGanado(gain * 10)
    } else {
      setStreak(0)
      scoreRef.current = Math.max(0, scoreRef.current - 1)
    }
    setScore(scoreRef.current)
    ritmo.responder(won)
  }

  const seo = {
    es: { title: 'Redondeo — redondea a la decena, centena y millar jugando', desc: 'Redondea números a la decena, centena, millar y decimales sobre una recta: elige el redondo más cercano con la regla del 5. Juego de matemáticas gratis para primaria y ESO.', path: '/juegos/redondeo' },
    en: { title: 'Rounding — round to the nearest ten, hundred by playing', desc: 'Round numbers to the nearest ten, hundred, thousand and decimals on a number line: pick the nearest round number with the rule of 5. Free maths game.', path: '/en/juegos/redondeo' },
    ca: { title: 'Arrodoniment — arrodoneix a la desena i la centena jugant', desc: 'Arrodoneix nombres a la desena, centena, miler i decimals sobre una recta: tria el redó més proper amb la regla del 5. Joc de matemàtiques gratis.', path: '/ca/juegos/redondeo' },
  }[l]

  useArranqueDirecto(() => empezar('facil'))

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (screen === 'difficulty') {
    return (
      <>
        <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />
        <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-4 py-8">
          <div className="max-w-md w-full">
            <CabeceraJuego slug="redondeo" badge={tr({ es: 'Matemáticas · Números', en: 'Maths · Numbers', ca: 'Matemàtiques · Nombres' }, l)} titulo={tr({ es: 'Redondeo', en: 'Rounding', ca: 'Arrodoniment' }, l)} sub={tr({ es: 'Elige el número redondo más cercano', en: 'Pick the nearest round number', ca: 'Tria el nombre redó més proper' }, l)} />

            <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-3">
              {Object.entries(DIFS).map(([id, d], i) => (
                <button key={id} onClick={() => setDif(id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${dif === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
                  <NivelBarras clave={id} i={i} />{tr(d.label, l)}
                </button>
              ))}
            </div>
            <p className="text-white/40 text-sm text-center mb-6">{tr(DIFS[dif].desc, l)}</p>


            <button onClick={() => empezar(dif)}
              className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/20 mb-3">
              {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' }, l)}
            </button>
            <Link to={localPath('/examen/redondeo-test')} className="block text-center text-white/30 hover:text-white/60 text-sm transition-colors">
              {tr({ es: 'Modo examen (con nota) →', en: 'Exam mode (graded) →', ca: 'Mode examen (amb nota) →' }, l)}
            </Link>
            <ComoSeJuega>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 space-y-2.5">
              {[
                ['📍', tr({ es: 'El número cae entre sus dos redondos vecinos: toca el más cercano.', en: 'The number falls between its two round neighbours: tap the nearer one.', ca: 'El nombre cau entre els seus dos redons veïns: toca el més proper.' }, l)],
                ['5️⃣', tr({ es: 'La regla del 5: si la cifra siguiente es 5 o más, sube; si es menos, baja.', en: 'The rule of 5: if the next digit is 5 or more, round up; if less, round down.', ca: 'La regla del 5: si la xifra següent és 5 o més, puja; si és menys, baixa.' }, l)],
                ['⏱️', tr(textoTiempo(PERFIL), l)],
              ].map(([e, t]) => (
                <div key={t} className="flex items-start gap-3 text-sm text-white/50"><IconoIntro emoji={e} /><span>{t}</span></div>
              ))}
            </div>
            </ComoSeJuega>
          </div>
        </div>
      </>
    )
  }

  // ── FIN ─────────────────────────────────────────────────────────────────────
  if (screen === 'end') {
    const pts = score * 10
    const msg = tr({
      es: score === 0 ? '¡Sigue practicando!' : score < 4 ? 'Buen comienzo' : score < 9 ? '¡Bien hecho!' : '¡Redondeas de cabeza! 📍',
      en: score === 0 ? 'Keep practising!' : score < 4 ? 'Good start' : score < 9 ? 'Well done!' : 'You round in your head! 📍',
      ca: score === 0 ? 'Segueix practicant!' : score < 4 ? 'Bon començament' : score < 9 ? 'Ben fet!' : 'Arrodoneixes de cap! 📍',
    }, l)
    const shareText = l === 'en'
      ? `I rounded ${correct} numbers right 📍 — can you beat me? https://tuthor.es/juegos/redondeo`
      : l === 'ca'
      ? `He arrodonit ${correct} nombres 📍 — pots superar-me? https://tuthor.es/juegos/redondeo`
      : `He redondeado ${correct} números 📍 — ¿puedes superarme? https://tuthor.es/juegos/redondeo`
    return (
      <GameEndScreen game="redondeo" emoji="📍" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' }, l)} score={pts} message={msg}
        stats={[{ label: tr({ es: 'aciertos', en: 'correct', ca: 'encerts' }, l), value: correct, emoji: '✅' }]}
        shareText={shareText} onPlayAgain={() => empezar(dif)} playAgainLabel={tr({ es: '▶ Jugar de nuevo', en: '▶ Play again', ca: '▶ Jugar de nou' }, l)}
        secondaryActions={[{ label: tr({ es: 'Cambiar dificultad', en: 'Change difficulty', ca: 'Canviar dificultat' }, l), onClick: () => setScreen('difficulty') }]}
        user={user} lang={lang} />
    )
  }

  if (!ronda) return null

  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  const opciones = [ronda.abajo, ronda.arriba]
  function optClass(v) {
    if (!isResult) return 'bg-white/10 border-white/20 text-white hover:bg-white/20 active:scale-95'
    if (Math.abs(v - ronda.objetivo) < 1e-9) return 'bg-green-500/25 border-green-400 text-green-200'
    if (Math.abs(v - eleccion) < 1e-9) return 'bg-red-500/20 border-red-400 text-red-300'
    return 'bg-white/5 border-white/10 text-white/40'
  }

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-3 sm:px-4 py-4">
      <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />

      <HudPartida niveles={DIFS} nivel={dif} onCambiarNivel={empezar} puntos={score * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      {/* Objetivo */}
      <div className="text-center mb-1">
        <p className="text-white/40 text-xs uppercase tracking-widest">{tr({ es: 'Redondea', en: 'Round', ca: 'Arrodoneix' }, l)} {placeFrase(ronda.p, l)}</p>
        <p className="text-white font-black text-4xl tabular-nums">{formatNum(ronda.valor, l, ronda.decimales)}</p>
      </div>

      {/* Recta */}
      <div className="w-full max-w-[420px] mb-2">
        <RectaRedondeo ronda={ronda} l={l} revealNearest={isResult ? ronda.objetivo : null} className="w-full h-auto" />
      </div>

      {/* Opciones */}
      <div className="w-full max-w-[420px] grid grid-cols-2 gap-3 mb-3">
        {opciones.map(v => (
          <button key={v} onClick={() => elegir(v)} disabled={isResult}
            className={`py-5 rounded-2xl border font-black text-2xl tabular-nums transition ${optClass(v)}`}>
            {formatNum(v, l, ronda.decimales)}
          </button>
        ))}
      </div>

      <div className="w-full max-w-[420px]">
        {ritmo.fase === 'fallo' && <p className="text-center font-black text-xl text-red-400">❌ {formatNum(ronda.objetivo, l, ronda.decimales)}</p>}
        {ritmo.fase === 'fallo' && <Explicacion>{explicacion(ronda, l)}</Explicacion>}
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} puntos={ganado} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
