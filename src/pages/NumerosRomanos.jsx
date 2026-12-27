import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { nuevoNumero, simbolosDe, aRomano, valorRomano, esCorrecto, explicacion } from '../lib/romanos'
import Explicacion from '../components/Explicacion'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, IconoIntro, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { textoTiempo } from '../lib/ritmoPartida'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { BOTON } from '../lib/nombresBoton'

// Ritmo de partida común (lib/ritmoPartida): el tiempo extra tiene tope, así que
// la partida se acaba siempre, y el reloj se para mientras se lee la corrección.
const PERFIL = 'pasos'

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },     desc: { es: 'Hasta 39 (I, V, X)', en: 'Up to 39 (I, V, X)', ca: 'Fins a 39 (I, V, X)' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },   desc: { es: 'Hasta 399 (añade L y C)', en: 'Up to 399 (adds L and C)', ca: 'Fins a 399 (afegeix L i C)' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' }, desc: { es: 'Hasta 3999 (añade D y M)', en: 'Up to 3999 (adds D and M)', ca: 'Fins a 3999 (afegeix D i M)' } },
}

const tr = (o, l) => o?.[l] ?? o?.es

export default function NumerosRomanos() {
  const { lang, localPath } = useLang()
  const { user } = useAuth()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'

  const [screen, setScreen] = useState('difficulty')
  const [dif, setDif] = useState('facil')
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0)
  const [numero, setNumero] = useState(null)
  const [construido, setConstruido] = useState('')
  const [ganado, setGanado] = useState(0) // puntos del último acierto

  const scoreRef = useRef(0)

  function siguiente(d) {
    setNumero(nuevoNumero(d))
    setConstruido('')
  }
  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => siguiente(dif),
    onFin: ({ jugadoSeg }) => {
      setScreen('end')
      if (!user?.uid) return
      const pts = scoreRef.current * 10
      saveActivity(user.uid, {
        type: 'juego', game: 'numeros-romanos', category: 'matematicas',
        score: pts, passed: scoreRef.current > 0, timeSpent: jugadoSeg,
        coinsEarned: computeCoins('numeros-romanos', { score: pts }),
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

  function anadir(s) { if (ritmo.fase === 'jugando') setConstruido(c => c + s) }
  function borrar() { if (ritmo.fase === 'jugando') setConstruido(c => c.slice(0, -1)) }

  function confirmar() {
    if (ritmo.fase !== 'jugando' || !numero || !construido) return
    const won = esCorrecto(numero, construido)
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
    es: { title: 'Números Romanos — conviértelos jugando', desc: 'Escribe cualquier número en números romanos tocando los símbolos I, V, X, L, C, D y M. Aprende a convertir y a leer los números romanos, con las reglas IV, IX, XL… Juego de matemáticas gratis.', path: '/juegos/numeros-romanos' },
    en: { title: 'Roman Numerals — convert them by playing', desc: 'Write any number in Roman numerals by tapping the symbols I, V, X, L, C, D and M. Learn to convert and read Roman numerals, with the IV, IX, XL rules. Free maths game.', path: '/en/juegos/numeros-romanos' },
    ca: { title: 'Números Romans — converteix-los jugant', desc: 'Escriu qualsevol nombre en números romans tocant els símbols I, V, X, L, C, D i M. Aprèn a convertir i llegir els números romans, amb les regles IV, IX, XL… Joc de matemàtiques gratis.', path: '/ca/juegos/numeros-romanos' },
  }[l]

  useArranqueDirecto(() => empezar('facil'))

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (screen === 'difficulty') {
    return (
      <>
        <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />
        <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-4 py-8">
          <div className="max-w-md w-full">
            <CabeceraJuego slug="numeros-romanos" badge={tr({ es: 'Matemáticas · Números romanos', en: 'Maths · Roman numerals', ca: 'Matemàtiques · Números romans' }, l)} titulo={tr({ es: 'Números Romanos', en: 'Roman Numerals', ca: 'Números Romans' }, l)} sub={tr({ es: 'Escribe el número en romano tocando los símbolos', en: 'Write the number in Roman by tapping the symbols', ca: 'Escriu el nombre en romà tocant els símbols' }, l)} />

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
            <Link to={localPath('/examen/numeros-romanos-test')} className="block text-center text-white/30 hover:text-white/60 text-sm transition-colors">
              {tr({ es: 'Modo examen (con nota) →', en: 'Exam mode (graded) →', ca: 'Mode examen (amb nota) →' }, l)}
            </Link>
            <ComoSeJuega>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 space-y-2.5">
              {[
                ['👆', tr({ es: 'Toca los símbolos (I, V, X, L, C, D, M) para escribir el número romano.', en: 'Tap the symbols (I, V, X, L, C, D, M) to write the Roman numeral.', ca: 'Toca els símbols (I, V, X, L, C, D, M) per escriure el número romà.' }, l)],
                ['🔟', tr({ es: 'Recuerda: 4 es IV (no IIII) y 9 es IX. El menor delante del mayor, se resta.', en: 'Remember: 4 is IV (not IIII) and 9 is IX. A smaller before a larger is subtracted.', ca: 'Recorda: 4 és IV (no IIII) i 9 és IX. El menor davant del major, es resta.' }, l)],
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
      es: score === 0 ? '¡Sigue practicando!' : score < 4 ? 'Buen comienzo' : score < 9 ? '¡Bien hecho!' : '¡César estaría orgulloso! 🏛️',
      en: score === 0 ? 'Keep practising!' : score < 4 ? 'Good start' : score < 9 ? 'Well done!' : 'Caesar would be proud! 🏛️',
      ca: score === 0 ? 'Segueix practicant!' : score < 4 ? 'Bon començament' : score < 9 ? 'Ben fet!' : 'El Cèsar n\'estaria orgullós! 🏛️',
    }, l)
    const shareText = l === 'en'
      ? `I converted ${correct} Roman numerals right 🏛️ — can you beat me? https://tuthor.es/juegos/numeros-romanos`
      : l === 'ca'
      ? `He encertat ${correct} números romans 🏛️ — pots superar-me? https://tuthor.es/juegos/numeros-romanos`
      : `He acertado ${correct} números romanos 🏛️ — ¿puedes superarme? https://tuthor.es/juegos/numeros-romanos`
    return (
      <GameEndScreen game="numeros-romanos" emoji="🏛️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' }, l)} score={pts} message={msg}
        stats={[{ label: tr({ es: 'aciertos', en: 'correct', ca: 'encerts' }, l), value: correct, emoji: '✅' }]}
        shareText={shareText} onPlayAgain={() => empezar(dif)} playAgainLabel={tr({ es: '▶ Jugar de nuevo', en: '▶ Play again', ca: '▶ Jugar de nou' }, l)}
        secondaryActions={[{ label: tr({ es: 'Cambiar dificultad', en: 'Change difficulty', ca: 'Canviar dificultat' }, l), onClick: () => setScreen('difficulty') }]}
        user={user} lang={lang} />
    )
  }

  if (!numero) return null

  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'
  const won = isResult && esCorrecto(numero, construido)
  const simbolos = simbolosDe(dif)
  const valorActual = construido ? valorRomano(construido) : 0
  const canonicoOk = construido === aRomano(numero)

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-3 sm:px-4 py-4">
      <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />

      <HudPartida niveles={DIFS} nivel={dif} onCambiarNivel={empezar} puntos={score * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      {/* Objetivo */}
      <div className="text-center mb-2">
        <p className="text-white/40 text-xs uppercase tracking-widest">{tr({ es: 'Escribe en romano', en: 'Write in Roman', ca: 'Escriu en romà' }, l)}</p>
        <p className="text-white font-black text-4xl tabular-nums">{numero}</p>
      </div>

      {/* Construido */}
      <div className="w-full max-w-[420px] rounded-xl border border-white/10 bg-black/20 p-3 mb-3 flex items-center justify-between min-h-[60px]">
        <span className={`font-black text-2xl tracking-widest ${isResult ? (won ? 'text-green-400' : 'text-red-400') : canonicoOk ? 'text-green-400' : 'text-white'}`} style={{ letterSpacing: '0.15em' }}>
          {construido || <span className="text-white/25 text-base tracking-normal">{tr({ es: 'toca los símbolos…', en: 'tap the symbols…', ca: 'toca els símbols…' }, l)}</span>}
        </span>
        {construido && <span className="text-white/40 text-sm">= {valorActual}</span>}
      </div>

      {/* Paleta */}
      {!isResult && (
        <div className="w-full max-w-[420px] flex flex-wrap justify-center gap-2 mb-3">
          {simbolos.map(({ s }) => (
            <button key={s} onClick={() => anadir(s)}
              className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 text-white font-black text-xl hover:bg-white/20 active:scale-90 transition">
              {s}
            </button>
          ))}
          <button aria-label={tr(BOTON.borrar)} onClick={borrar} disabled={!construido}
            className="w-12 h-12 rounded-xl bg-white/5 border border-white/15 text-white/70 text-lg hover:bg-white/15 disabled:opacity-30 active:scale-90 transition">⌫</button>
        </div>
      )}

      {/* Botón */}
      <div className="w-full max-w-[420px] px-1">
        {!isResult
          ? <button onClick={confirmar} disabled={!construido}
              className="w-full py-3 rounded-xl bg-[#EDAE49] text-black font-black hover:bg-amber-300 disabled:opacity-40 transition">{tr({ es: 'Confirmar →', en: 'Confirm →', ca: 'Confirmar →' }, l)}</button>
          : <>
              {ritmo.fase === 'fallo' && <p className="text-center font-black text-xl text-red-400">❌ {numero} = {aRomano(numero)}</p>}
              {ritmo.fase === 'fallo' && <Explicacion>{explicacion(numero, l)}</Explicacion>}
              <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} puntos={ganado} racha={streak} onSeguir={ritmo.seguir} />
            </>}
      </div>
    </div>
  )
}
