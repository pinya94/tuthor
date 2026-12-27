import { useState, useEffect, useRef } from 'react'
import DondeVuelve from '../components/DondeVuelve'
import { EXTRA_MAX, perfilNivel } from '../lib/ritmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { RANGOS, generarRonda, explicacion } from '../lib/estadisticoEngine'
import GameEndScreen from '../components/GameEndScreen'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import SEOHead from '../components/SEOHead'
import BarChart from '../components/BarChart'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { NIVELES_HUD } from '../lib/nivelPartida'
import { BOTON } from '../lib/nombresBoton'

// ── Estadístico Exprés ───────────────────────────────────────────────────
// Deliberadamente NO es una ruleta ni nada con pinta de azar/apuesta: se
// enseña un dataset (gráfico de barras) y hay que CALCULAR media, mediana,
// moda o rango escribiendo el número — aplicar la fórmula de verdad, no
// predecir ni apostar. Contrarreloj para que no se vuelva monótono, pero la
// mecánica en sí es puro cálculo.
//
// La generación de datasets vive en lib/estadisticoEngine.js — la comparten
// los 4 exámenes por medida (Estadistico{Media,Mediana,Moda,Rango}Examen.jsx)
// para que "calcula la media" signifique lo mismo en todos los sitios.

const TIPOS = ['media', 'mediana', 'moda', 'rango']

const DIFS = Object.fromEntries(Object.entries(RANGOS).map(([id, r]) => [id, {
  ...r,
  time: id === 'facil' ? 80 : id === 'medio' ? 70 : 60,
  bonus: id === 'facil' ? 6 : 5,
}]))

const DIF_LABEL = {
  facil:   { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
  medio:   { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
  dificil: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
}

const TIPO_LABEL = {
  media:   { es: 'Media', en: 'Mean', ca: 'Mitjana' },
  mediana: { es: 'Mediana', en: 'Median', ca: 'Mediana' },
  moda:    { es: 'Moda', en: 'Mode', ca: 'Moda' },
  rango:   { es: 'Rango', en: 'Range', ca: 'Rang' },
}

// Frase completa con el artículo correcto ("el rango" es masculino, el resto
// femenino) — TIPO_LABEL de arriba se queda como nombre corto sin artículo,
// para el placeholder del input y la lista "qué se pide" de la intro.
const PROMPT_LABEL = {
  media:   { es: 'Calcula la media', en: 'Calculate the mean', ca: 'Calcula la mitjana' },
  mediana: { es: 'Calcula la mediana', en: 'Calculate the median', ca: 'Calcula la mediana' },
  moda:    { es: 'Calcula la moda', en: 'Calculate the mode', ca: 'Calcula la moda' },
  rango:   { es: 'Calcula el rango', en: 'Calculate the range', ca: 'Calcula el rang' },
}

export default function EstadisticoExpres() {
  const { lang, tr, localPath } = useLang()
  const { user } = useAuth()

  const [fase, setFase] = useState('intro') // intro | jugando | fin
  const [difId, setDifId] = useState('facil')
  const [ronda, setRonda] = useState(null)
  const [inputVal, setInputVal] = useState('')
  const [score, setScore] = useState(0)
  const [ganado, setGanado] = useState(0) // puntos del último acierto
  const [aciertos, setAciertos] = useState(0)
  const [rondasJugadas, setRondasJugadas] = useState(0)
  const [racha, setRacha] = useState(0)
  const [mejorRacha, setMejorRacha] = useState(0)
  const inputRef = useRef(null)

  const dif = DIFS[difId]

  const ritmo = useRitmoPartida(perfilNivel(dif), {
    onSiguiente: () => nuevaRonda(dif),
    onFin: ({ jugadoSeg }) => {
      setFase('fin')
      if (!user || score <= 0) return
      saveActivity(user.uid, {
        type: 'juego', game: 'estadistico-expres', score, passed: true, timeSpent: jugadoSeg,
        coinsEarned: computeCoins('estadistico-expres', { score }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    },
  })

  function nuevaRonda(d) {
    setRonda(generarRonda(d, TIPOS))
    setInputVal('')
  }

  function startGame(id = difId) {
    setDifId(id)
    setScore(0); setAciertos(0); setRondasJugadas(0); setRacha(0); setMejorRacha(0)
    nuevaRonda(DIFS[id])
    setFase('jugando')
    ritmo.empezar(perfilNivel(DIFS[id]))
  }

  const corregida = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  useEffect(() => {
    if (fase === 'jugando' && !corregida) inputRef.current?.focus()
  }, [fase, ronda, corregida])

  function resolver() {
    if (ritmo.fase !== 'jugando' || inputVal === '') return
    const bien = Number(inputVal) === ronda.respuesta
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

  const seoTitle = tr({ es: 'Estadístico Exprés — Media, mediana, moda y rango', en: 'Quick Statistician — Mean, Median, Mode & Range', ca: 'Estadístic Exprés — Mitjana, mediana, moda i rang' })
  const seoDesc = tr({
    es: 'Calcula media, mediana, moda y rango de un dataset real a contrarreloj. Sin ruletas ni azar: aplicar la fórmula, y ya.',
    en: 'Calculate the mean, median, mode and range of a real dataset against the clock. No wheels, no chance: just apply the formula.',
    ca: 'Calcula mitjana, mediana, moda i rang d\'un dataset real a contrarellotge. Sense rodes ni atzar: aplicar la fórmula, i prou.',
  })

  useArranqueDirecto(() => startGame())

  if (fase === 'intro') {
    const d = DIFS[difId]
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <SEOHead title={seoTitle} description={seoDesc} path="/juegos/estadistico-expres" lang={lang} />
        <div className="max-w-md w-full">
          <Link to={localPath('/juegos')}
            className="text-center text-white/30 hover:text-white/60 text-sm mb-6 flex items-center gap-1 transition-colors">
            <DondeVuelve to={localPath('/juegos')} />
          </Link>
          <CabeceraJuego slug="estadistico-expres" titulo={tr({ es: 'Estadístico Exprés', en: 'Quick Statistician', ca: 'Estadístic Exprés' })} sub={tr({ es: 'Calcula media, mediana, moda y rango a partir de datos reales', en: 'Calculate mean, median, mode and range from real data', ca: 'Calcula mitjana, mediana, moda i rang a partir de dades reals' })} />


          <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-5 w-fit mx-auto">
            {Object.keys(DIFS).map(id => (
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
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">{tr({ es: 'Qué se pide', en: 'What gets asked', ca: 'Què es demana' })}</p>
            <div className="space-y-2">
              {[
                ['x̄', tr({ es: 'Media: la suma entre cuántos datos hay', en: 'Mean: the sum divided by how many values', ca: 'Mitjana: la suma entre quantes dades hi ha' })],
                ['med', tr({ es: 'Mediana: el valor central, con los datos ordenados', en: 'Median: the middle value, once sorted', ca: 'Mediana: el valor central, amb les dades ordenades' })],
                ['moda', tr({ es: 'Moda: el valor que más se repite', en: 'Mode: the most frequent value', ca: 'Moda: el valor que més es repeteix' })],
                ['rango', tr({ es: 'Rango: el mayor menos el menor', en: 'Range: the largest minus the smallest', ca: 'Rang: el més gran menys el més petit' })],
              ].map(([e, t]) => (
                <div key={t} className="flex items-start gap-3 text-sm text-white/50">
                  <span className="font-black text-sky-400 w-10 shrink-0 text-xs">{e}</span>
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

  if (fase === 'fin') {
    const shareText = tr({
      es: `He conseguido ${score} puntos en Estadístico Exprés 📊 — ¿puedes superarme? https://tuthor.es/juegos/estadistico-expres`,
      en: `I scored ${score} points in Quick Statistician 📊 — can you beat me? https://tuthor.es/en/juegos/estadistico-expres`,
      ca: `He aconseguit ${score} punts a Estadístic Exprés 📊 — em pots superar? https://tuthor.es/ca/juegos/estadistico-expres`,
    })
    return (
      <GameEndScreen
        game="estadistico-expres"
        emoji="📊"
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

  if (!ronda) return <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)]"><p className="text-white/30">...</p></div>

  const cardBorder = ritmo.fase === 'acierto' ? 'border-green-400 bg-green-500/10' : ritmo.fase === 'fallo' ? 'border-red-400 bg-red-500/10' : 'border-white/10 bg-white/5'

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-3 py-3 max-w-lg mx-auto w-full">
      <HudPartida niveles={NIVELES_HUD} nivel={difId} onCambiarNivel={startGame} puntos={score} racha={racha}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      <div className={`flex-1 flex flex-col justify-center rounded-2xl border-2 p-5 transition-all duration-200 ${cardBorder}`}>
        <p className="text-sky-400 text-xs font-black uppercase tracking-widest text-center mb-1">
          {tr(PROMPT_LABEL[ronda.tipo])}
        </p>
        <BarChart valores={ronda.valores} />
        <div className="flex gap-2 max-w-xs mx-auto w-full">
          <input
            ref={inputRef}
            type="number"
            inputMode="numeric"
            value={inputVal}
            disabled={corregida}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && resolver()}
            placeholder={tr(TIPO_LABEL[ronda.tipo])}
            className={`flex-1 min-w-0 bg-white/10 border rounded-xl px-4 py-3 text-center font-black text-xl tabular-nums focus:outline-none focus:border-sky-400 ${
              ritmo.fase === 'acierto' ? 'border-green-400 text-green-400' : ritmo.fase === 'fallo' ? 'border-red-400 text-red-300 line-through' : 'border-white/20 text-white'
            }`}
          />
          <button aria-label={tr(BOTON.comprobar)} onClick={resolver} disabled={corregida || inputVal === ''}
            className="px-5 py-3 bg-[#EDAE49] hover:bg-amber-300 disabled:opacity-30 text-black font-black rounded-xl transition-all">
            ✓
          </button>
        </div>
        {corregida && (
          <div className="mt-3">
            {ritmo.fase === 'fallo' && <p className="text-white text-sm leading-snug text-center">{explicacion(ronda, lang)}</p>}
            <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} puntos={ganado} racha={racha} onSeguir={ritmo.seguir} />
          </div>
        )}
      </div>
    </div>
  )
}
