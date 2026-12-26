import { useState, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { genRound, DIRS, axisBreakdown } from '../lib/fuerzaNeta'
import GameEndScreen from '../components/GameEndScreen'
import ForceDiagram from '../components/ForceDiagram'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, IconoIntro, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES, textoTiempo } from '../lib/ritmoPartida'

// ── Copys ────────────────────────────────────────────────────────────────────
const C = {
  badge:  { es: 'Física · Fuerzas', en: 'Physics · Forces', ca: 'Física · Forces' },
  title:  { es: '🧭 ¿Hacia dónde se mueve?', en: '🧭 Which way does it move?', ca: '🧭 Cap on es mou?' },
  sub:    { es: 'Suma las fuerzas y acierta la dirección', en: 'Add the forces and guess the direction', ca: 'Suma les forces i encerta la direcció' },
  how:    { es: 'Cómo funciona', en: 'How it works', ca: 'Com funciona' },
  p1:     { es: 'Cada flecha es una fuerza (en newtons, N) que empuja la caja.', en: 'Each arrow is a force (in newtons, N) pushing the box.', ca: 'Cada fletxa és una força (en newtons, N) que empeny la caixa.' },
  p2:     { es: 'Suma las que van en el mismo eje: las opuestas se restan.', en: 'Add the ones on the same axis: opposite ones subtract.', ca: 'Suma les del mateix eix: les oposades es resten.' },
  p3:     { es: 'La fuerza neta te dice hacia dónde se mueve — o si se queda quieta.', en: 'The net force tells you which way it moves — or if it stays still.', ca: 'La força neta et diu cap on es mou — o si es queda quieta.' },
  eq:     { es: 'Si todas se cancelan, está en equilibrio y no se mueve.', en: 'If they all cancel out, it is balanced and does not move.', ca: 'Si totes es cancel·len, està en equilibri i no es mou.' },
  diag:   { es: 'Una fuerza diagonal (↗, a 45°) empuja en los dos ejes, pero en cada uno solo con unas 7 décimas de su valor: 50 N en diagonal son unos 35 N a lo ancho y 35 N a lo alto.', en: 'A diagonal force (↗, at 45°) pushes along both axes, but only about 7/10 of its value on each: 50 N on a diagonal is about 35 N sideways and 35 N up or down.', ca: 'Una força diagonal (↗, a 45°) empeny en els dos eixos, però en cadascun només amb unes 7 dècimes del seu valor: 50 N en diagonal són uns 35 N d’amplada i 35 N d’alçada.' },
  time:   { es: 'Tiempo', en: 'Time', ca: 'Temps' },
  pts:    { es: 'Puntos', en: 'Points', ca: 'Punts' },
  ptsVal: { es: 'Acierto +10 (más con racha) · Fallo −10', en: 'Right +10 (more on a streak) · Wrong −10', ca: 'Encert +10 (més amb ratxa) · Error −10' },
  streak: { es: 'Encadena aciertos: la racha da puntos extra por respuesta.', en: 'Chain correct answers: a streak gives extra points per answer.', ca: 'Encadena encerts: la ratxa dona punts extra per resposta.' },
  start:  { es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' },
  q:      { es: '¿Hacia dónde se mueve la caja?', en: 'Which way does the box move?', ca: 'Cap on es mou la caixa?' },
  correct:{ es: '¡Correcto!', en: 'Correct!', ca: 'Correcte!' },
  wrong:  { es: 'No exacto', en: 'Not quite', ca: 'No exacte' },
  net:    { es: 'Fuerza neta', en: 'Net force', ca: 'Força neta' },
  horiz:  { es: 'Horizontal', en: 'Horizontal', ca: 'Horitzontal' },
  vert:   { es: 'Vertical', en: 'Vertical', ca: 'Vertical' },
  next:   { es: 'Siguiente →', en: 'Next →', ca: 'Següent →' },
  end:    { es: 'Tiempo', en: "Time's up", ca: 'Temps' },
  hits:   { es: 'aciertos', en: 'correct', ca: 'encerts' },
  scoreLbl:{ es: 'puntos', en: 'points', ca: 'punts' },
  scoreLbl1:{ es: 'punto', en: 'point', ca: 'punt' },
  again:  { es: '▶ Jugar de nuevo', en: '▶ Play again', ca: '▶ Jugar de nou' },
  changeDif: { es: 'Cambiar dificultad', en: 'Change difficulty', ca: 'Canviar dificultat' },
  exam:    { es: 'Modo examen (tipo test) →', en: 'Exam mode (quiz) →', ca: 'Mode examen (tipus test) →' },
}
function T(k, l) { return C[k]?.[l] ?? C[k]?.es ?? k }

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' }, desc: { es: 'Dos fuerzas en un solo eje', en: 'Two forces on one axis', ca: 'Dues forces en un sol eix' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' }, desc: { es: 'Varias fuerzas en los dos ejes', en: 'Several forces on both axes', ca: 'Diverses forces als dos eixos' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' }, desc: { es: 'Fuerzas diagonales (45°) y números grandes', en: 'Diagonal forces (45°) and big numbers', ca: 'Forces diagonals (45°) i números grans' } },
}

// Ritmo de partida común (lib/ritmoPartida): el tiempo extra tiene tope, así que
// la partida se acaba siempre, y el reloj se para mientras se lee la corrección.
const PERFIL = { ...PERFILES.rapido, revelarOkMs: 1600 }

// ── Pantalla de dificultad ─────────────────────────────────────────────────────
function DifficultyScreen({ onSelect, l }) {
  const { localPath } = useLang()
  const [dif, setDif] = useState('facil')
  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <CabeceraJuego slug="fuerza-neta" badge={T('badge', l)} titulo={T('title', l)} sub={T('sub', l)} />

        <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-3 mx-auto">
          {Object.entries(DIFS).map(([id, d], i) => (
            <button key={id} onClick={() => setDif(id)}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${dif === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
              <NivelBarras clave={id} i={i} />{d.label[l] ?? d.label.es}
            </button>
          ))}
        </div>
        <p className="text-white/40 text-xs text-center mb-5">{DIFS[dif].desc[l] ?? DIFS[dif].desc.es}</p>

        <button onClick={() => onSelect(dif)}
          className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/20 mb-3">
          {T('start', l)}
        </button>
        <Link to={localPath('/examen/fuerza-neta-test')}
          className="block text-center text-white/30 hover:text-white/60 text-sm transition-colors">
          {T('exam', l)}
        </Link>
        <ComoSeJuega>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
          <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">{T('how', l)}</p>
          <div className="space-y-2">
            {[['🏹', T('p1', l)], ['➕', T('p2', l)], ['↗', T('diag', l)], ['🧭', T('p3', l)], ['⚖️', T('eq', l)], ['🔥', T('streak', l)]].map(([e, text]) => (
              <div key={text} className="flex items-start gap-3 text-sm text-white/50">
                <IconoIntro emoji={e} /><span>{text}</span>
              </div>
            ))}
          </div>
        </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 space-y-2.5 text-sm">
          {[['⏱️', T('time', l), textoTiempo(PERFIL)[l]], ['⭐', T('pts', l), T('ptsVal', l)]].map(([e, k, v]) => (
            <div key={k} className="flex items-start justify-between gap-4">
              <span className="text-white/40 shrink-0 inline-flex items-center gap-1.5"><IconoIntro emoji={e} />{k}</span>
              <span className="text-white font-semibold text-right">{v}</span>
            </div>
          ))}
        </div>
        </ComoSeJuega>
      </div>
    </div>
  )
}

// ── Juego ──────────────────────────────────────────────────────────────────────
export default function FuerzaNeta() {
  const { lang } = useLang()
  const { user } = useAuth()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'

  const [screen, setScreen] = useState('difficulty') // difficulty | playing | end
  const [difficulty, setDifficulty] = useState('facil')
  const [score, setScore] = useState(0)     // puntuación neta (sube/baja)
  const [correct, setCorrect] = useState(0) // aciertos totales (solo para la stat)
  const [streak, setStreak] = useState(0)   // aciertos seguidos
  const [round, setRound] = useState(null)
  const [picked, setPicked] = useState(null)
  const [ganado, setGanado] = useState(0) // puntos del último acierto

  const scoreRef = useRef(0)

  const next = useCallback((diff) => {
    setRound(genRound(diff))
    setPicked(null)
  }, [])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(difficulty),
    onFin: ({ jugadoSeg }) => {
      setScreen('end')
      if (!user?.uid) return
      const pts = scoreRef.current * 10
      saveActivity(user.uid, {
        type: 'juego', game: 'fuerza-neta', category: 'fisica',
        score: pts, passed: scoreRef.current > 0,
        coinsEarned: computeCoins('fuerza-neta', { score: pts }),
        timeSpent: jugadoSeg,
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    },
  })

  function startGame(diff) {
    setDifficulty(diff)
    setScreen('playing')
    setScore(0)
    setCorrect(0)
    setStreak(0)
    scoreRef.current = 0
    ritmo.empezar()
    next(diff)
  }

  // temporizador
  function pick(opt) {
    if (ritmo.fase !== 'jugando') return
    setPicked(opt)
    if (opt === round.answer) {
      const ns = streak + 1
      setStreak(ns)
      setCorrect(c => c + 1)
      const gain = Math.min(5, 1 + Math.floor((ns - 1) / 3)) // 1,1,1,2,2,2,3… (tope 5)
      scoreRef.current += gain
      setScore(scoreRef.current); setGanado(gain * 10)
      ritmo.responder(true)
    } else {
      setStreak(0)
      scoreRef.current = Math.max(0, scoreRef.current - 1)
      setScore(scoreRef.current)
      ritmo.responder(false)
    }
  }

  // ── SEO ──
  const seo = {
    es: { title: 'Fuerza Neta — ¿Hacia dónde se mueve?', desc: 'Suma las fuerzas que actúan sobre un objeto y acierta hacia dónde se mueve, o si está en equilibrio. Juego de física gratis para practicar fuerzas y las leyes de Newton.', path: '/juegos/fuerza-neta' },
    en: { title: 'Net Force — Which way does it move?', desc: 'Add up the forces acting on an object and guess which way it moves, or if it is balanced. Free physics game to practise forces and Newton’s laws.', path: '/en/juegos/fuerza-neta' },
    ca: { title: 'Força Neta — Cap on es mou?', desc: 'Suma les forces que actuen sobre un objecte i encerta cap on es mou, o si està en equilibri. Joc de física gratis per practicar forces i les lleis de Newton.', path: '/ca/juegos/fuerza-neta' },
  }[l]

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(() => startGame('facil'))

  if (screen === 'difficulty') {
    return (<><SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} /><DifficultyScreen onSelect={startGame} l={l} /></>)
  }

  if (screen === 'end') {
    const pts = score * 10
    const msg = { es: score === 0 ? '¡Sigue practicando!' : score < 4 ? 'Buen comienzo' : score < 9 ? '¡Bien hecho!' : '¡Dominas las fuerzas! 💪', en: score === 0 ? 'Keep practising!' : score < 4 ? 'Good start' : score < 9 ? 'Well done!' : 'You master forces! 💪', ca: score === 0 ? 'Segueix practicant!' : score < 4 ? 'Bon començament' : score < 9 ? 'Ben fet!' : 'Domines les forces! 💪' }[l]
    const shareText = l === 'en'
      ? `I got ${correct} right in Net Force 🧭 — can you beat me? https://tuthor.es/juegos/fuerza-neta`
      : l === 'ca'
      ? `He encertat ${correct} a Força Neta 🧭 — pots superar-me? https://tuthor.es/juegos/fuerza-neta`
      : `He acertado ${correct} en Fuerza Neta 🧭 — ¿puedes superarme? https://tuthor.es/juegos/fuerza-neta`
    return (
      <GameEndScreen game="fuerza-neta" emoji="🧭" title={T('end', l)} score={pts} message={msg}
        stats={[{ label: T('hits', l), value: correct, emoji: '✅' }]}
        shareText={shareText} onPlayAgain={() => startGame(difficulty)} playAgainLabel={T('again', l)}
        secondaryActions={[{ label: T('changeDif', l), onClick: () => setScreen('difficulty') }]}
        user={user} lang={lang} />
    )
  }

  if (!round) return null

  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'
  const answer = round.answer
  const won = picked === answer

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-2 sm:px-4 py-4">
      <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />

      <HudPartida niveles={DIFS} nivel={difficulty} onCambiarNivel={startGame} puntos={score * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      <p className="text-white/60 text-sm mb-1">{T('q', l)}</p>

      {/* Diagrama */}
      <div className="relative w-full max-w-[520px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#141b2e] mb-3">
        <ForceDiagram round={round} reveal={isResult} />
      </div>

      {/* Resultado debajo del diagrama: encima tapaba la caja moviéndose */}
      {isResult && (
          <div className="w-full max-w-[520px] rounded-2xl bg-[#141b2e] border border-white/[0.08] px-3 py-2 mb-2 text-center">
            <p className={`font-black text-lg ${won ? 'text-green-400' : 'text-red-400'}`}>
              {won ? T('correct', l) : T('wrong', l)} · {DIRS[answer].arrow} {DIRS[answer].label[l] ?? DIRS[answer].label.es}
            </p>
            <p className="text-white/70 text-xs font-mono mt-1">
              {T('horiz', l)}: {axisBreakdown(round.forces, 'H')} · {T('vert', l)}: {axisBreakdown(round.forces, 'V')}
            </p>
          </div>
        )}

      {/* opciones */}
      <div className="w-full max-w-[520px] px-1">
        <div className="grid grid-cols-2 gap-2">
          {round.options.map(opt => {
            const isCorrect = isResult && opt === answer
            const isWrong = isResult && opt === picked && !won
            let cls = 'bg-white/5 hover:bg-white/10 border-white/10'
            if (isCorrect) cls = 'bg-green-500/20 border-green-500'
            else if (isWrong) cls = 'bg-red-500/20 border-red-500'
            else if (isResult) cls = 'bg-white/5 border-white/10 opacity-40'
            return (
              <button key={opt} onClick={() => pick(opt)} disabled={isResult}
                className={`[&:last-child:nth-child(odd)]:col-span-2 px-3 ${isResult ? 'py-1.5' : 'py-3'} rounded-xl border font-semibold text-sm text-white transition-all flex items-center gap-2 ${cls}`}>
                <span className="text-lg">{DIRS[opt].arrow}</span>
                <span className="text-left text-xs">{DIRS[opt].label[l] ?? DIRS[opt].label.es}</span>
                {isCorrect && <span className="ml-auto">✓</span>}
              </button>
            )
          })}
        </div>

        {isResult && (
          <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} puntos={ganado} racha={streak} onSeguir={ritmo.seguir} />
        )}
      </div>
    </div>
  )
}
