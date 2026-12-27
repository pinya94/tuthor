import { useState, useEffect, useRef } from 'react'
import DondeVuelve from '../components/DondeVuelve'
import { Link } from 'react-router-dom'
import { PORTADAS } from '../data/portadas'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import GameEndScreen from '../components/GameEndScreen'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { miles } from '../lib/numeros'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, IconoIntro, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida } from '../components/RitmoPartida'
import PortadaCard from '../components/PortadaCard'

const DIFS = {
  facil:   { label: 'Fácil', labelEn: 'Easy', labelCa: 'Fàcil',     emoji: '💚', tiempoInicio: 60, suma: 10, resta: 10, basePts: 100 },
  medio:   { label: 'Medio', labelEn: 'Medium', labelCa: 'Mitjà',   emoji: '💛', tiempoInicio: 30, suma:  5, resta: 10, basePts: 150 },
  dificil: { label: 'Difícil', labelEn: 'Hard', labelCa: 'Difícil', emoji: '🔴', tiempoInicio: 20, suma:  3, resta: 15, basePts: 200 },
}

const PUI = {
  es: {
    titulo: 'Portadas', desc: 'Lee el titular histórico y decide: ¿verdad o mentira?',
    empezar: '¡Empezar! →',
    reglas: 'Reglas', puntos: 'Puntos', comoFunciona: 'Cómo funciona',
    tiempoInicial: 'Tiempo inicial', alAcertar: 'Al acertar', alFallar: 'Al fallar', portadas: 'Portadas',
    titulares: 'titulares históricos', base: 'Base por acierto', racha2: 'Racha ×2', racha3: 'Racha ×3+',
    paso1: 'Aparece un titular de periódico sobre un hecho histórico', paso2: 'Decide si el titular es VERDAD o MENTIRA',
    paso3: 'Si aciertas ganas tiempo; si fallas lo pierdes', paso4: 'Siempre verás la explicación: así aprendes de verdad',
    verdad: '✓ VERDAD', mentira: '✗ MENTIRA',
    correcto: '¡Correcto!', incorrecto: '¡Incorrecto!', tiempoAgotado: '¡tiempo agotado!',
    titularEra: 'El titular era…', salir: '← Salir', tiempo: 'Tiempo',
    verResultado: 'Ver resultado →', continuar: 'Continuar →',
    tiempoAgotadoFin: '¡Tiempo agotado!', puntuacionFinal: 'Puntuación final', aciertos: 'Aciertos', precision: 'Precisión',
    compartir: '🔗 Compartir resultado', reintentar: 'Intentarlo de nuevo', cambiarDif: 'Cambiar dificultad',
  },
  en: {
    titulo: 'Headlines', desc: 'Read the historical headline and decide: true or false?',
    empezar: 'Start! →',
    reglas: 'Rules', puntos: 'Points', comoFunciona: 'How it works',
    tiempoInicial: 'Starting time', alAcertar: 'On correct', alFallar: 'On wrong', portadas: 'Headlines',
    titulares: 'historical headlines', base: 'Base per correct', racha2: 'Streak ×2', racha3: 'Streak ×3+',
    paso1: 'A newspaper headline about a historical event appears', paso2: 'Decide if the headline is TRUE or FALSE',
    paso3: 'Correct = gain time; wrong = lose time', paso4: "You'll always see the explanation: that's how you truly learn",
    verdad: '✓ TRUE', mentira: '✗ FALSE',
    correcto: 'Correct!', incorrecto: 'Wrong!', tiempoAgotado: 'time is up!',
    titularEra: 'The headline was…', salir: '← Exit', tiempo: 'Time',
    verResultado: 'See result →', continuar: 'Continue →',
    tiempoAgotadoFin: 'Time is up!', puntuacionFinal: 'Final score', aciertos: 'Correct', precision: 'Accuracy',
    compartir: '🔗 Share result', reintentar: 'Try again', cambiarDif: 'Change difficulty',
  },
  ca: {
    titulo: 'Portades', desc: 'Llegeix el titular històric i decideix: veritat o mentida?',
    empezar: 'Comença! →',
    reglas: 'Regles', puntos: 'Punts', comoFunciona: 'Com funciona',
    tiempoInicial: 'Temps inicial', alAcertar: 'En encertar', alFallar: 'En fallar', portadas: 'Portades',
    titulares: 'titulars històrics', base: 'Base per encert', racha2: 'Ratxa ×2', racha3: 'Ratxa ×3+',
    paso1: 'Apareix un titular de diari sobre un fet històric', paso2: 'Decideix si el titular és VERITAT o MENTIDA',
    paso3: 'Si encertes guanyes temps; si falles el perds', paso4: 'Sempre veuràs l\'explicació: així aprens de veritat',
    verdad: '✓ VERITAT', mentira: '✗ MENTIDA',
    correcto: 'Correcte!', incorrecto: 'Incorrecte!', tiempoAgotado: 'temps esgotat!',
    titularEra: 'El titular era…', salir: '← Sortir', tiempo: 'Temps',
    verResultado: 'Veure resultat →', continuar: 'Continuar →',
    tiempoAgotadoFin: 'Temps esgotat!', puntuacionFinal: 'Puntuació final', aciertos: 'Encerts', precision: 'Precisió',
    compartir: '🔗 Compartir resultat', reintentar: 'Tornar-ho a provar', cambiarDif: 'Canviar dificultat',
  },
}


// Los mismos niveles, con la forma que pide SelectorNivel
const NIVELES_HUD = Object.fromEntries(Object.entries(DIFS).map(([id, d]) => [id, { emoji: d.emoji, label: { es: d.label, en: d.labelEn, ca: d.labelCa } }]))

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}


export default function Portadas() {
  const { lang, localPath, lt, tr } = useLang()
  const { user } = useAuth()
  const pu = PUI[lang] || PUI.es
  const dl = d => lang === 'ca' ? (d.labelCa || d.label) : lang === 'en' ? (d.labelEn || d.label) : d.label
  const [fase, setFase]         = useState('intro')
  const [difId, setDifId]       = useState('medio')
  const [portadas, setPortadas] = useState([])
  const [idx, setIdx]           = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [puntos, setPuntos]     = useState(0)
  const [racha, setRacha]       = useState(0)
  const [aciertos, setAciertos] = useState(0)
  const [total, setTotal]       = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [levelKey, setLevelKey] = useState(0)
  const [saved, setSaved]       = useState(false)

  const timerRef    = useRef(null)
  const tiempoRef   = useRef(null)
  const startRef    = useRef(null)
  const puntosRef   = useRef(0)

  const dif     = DIFS[difId]
  const portada = portadas[idx]

  function iniciar(selectedDif) {
    const d = DIFS[selectedDif]
    setDifId(selectedDif)
    setPortadas(shuffle(PORTADAS))
    setIdx(0)
    setTimeLeft(d.tiempoInicio)
    setPuntos(0)
    puntosRef.current = 0
    setRacha(0)
    setAciertos(0)
    setTotal(0)
    setFeedback(null)
    setSaved(false)
    setFase('jugando')
    setLevelKey(k => k + 1)
    startRef.current = Date.now()
  }

  useEffect(() => {
    if (fase !== 'fin' || puntos <= 0 || saved || !user) return
    setSaved(true)
    const timeSpent = startRef.current ? Math.round((Date.now() - startRef.current) / 1000) : 0
    const pct = total > 0 ? Math.round((aciertos / total) * 100) : 0
    saveActivity(user.uid, {
      type: 'juego', game: 'portadas', category: difId,
      score: puntos, passed: pct >= 50, timeSpent,
      coinsEarned: computeCoins('portadas', { score: puntos }),
      userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase])

  useEffect(() => {
    if (fase !== 'jugando') return
    tiempoRef.current = timeLeft

    timerRef.current = setInterval(() => {
      tiempoRef.current -= 1
      setTimeLeft(tiempoRef.current)
      if (tiempoRef.current <= 0) {
        clearInterval(timerRef.current)
        setFase('fin')
      }
    }, 1000)

    return () => clearInterval(timerRef.current)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelKey])

  function handleRespuesta(respuesta) {
    clearInterval(timerRef.current)
    const correcto  = respuesta === portada.veracidad
    const delta     = correcto ? dif.suma : -dif.resta
    const nuevaRacha = correcto ? racha + 1 : 0
    const ptsSumados = correcto ? Math.round(dif.basePts * (1 + racha * 0.25)) : 0

    if (correcto) {
      setAciertos(a => a + 1)
      setPuntos(p => { puntosRef.current = p + ptsSumados; return p + ptsSumados })
    }
    setRacha(nuevaRacha)
    setTotal(t => t + 1)
    setFeedback({ correcto, delta, portada, ptsSumados, rachaAntes: racha, nuevaRacha })
    setFase('feedback')
  }

  function continuar() {
    const newTime = timeLeft + feedback.delta
    const nextIdx = idx + 1
    if (newTime <= 0 || nextIdx >= portadas.length) {
      setFase('fin')
      return
    }
    setTimeLeft(newTime)
    setIdx(nextIdx)
    setFeedback(null)
    setFase('jugando')
    setLevelKey(k => k + 1)
  }

  // ── INTRO ─────────────────────────────────────────────────────────────────
  // Desde la cuadrícula de juegos se entra jugando, en fácil (ver lib/arranqueDirecto)
  useArranqueDirecto(() => iniciar('facil'))

  if (fase === 'intro') {
    const d = DIFS[difId]
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <SEOHead
          title={tr({ es: 'Portadas — Titulares Históricos Verdad o Mentira', en: 'Headlines — True or False Historical Headlines', ca: 'Portades — Titulars Històrics Veritat o Mentida' })}
          description={tr({
            es: 'Titulares de periódico sobre hechos históricos: unos cuentan lo que pasó y otros esconden un error. Decide si son verdad o mentira. Juego gratis de Historia.',
            en: 'Newspaper headlines about historical events: some tell what happened and others hide a mistake. Decide if they are true or false. Free History game.',
            ca: 'Titulars de diari sobre fets històrics: uns expliquen el que va passar i d’altres amaguen un error. Decideix si són veritat o mentida. Joc gratis d’Història.',
          })}
          path="/juegos/portadas" />
        <div className="max-w-xl w-full flex flex-col items-center">
          <Link to={localPath('/juegos')}
            className="text-center text-white/30 hover:text-white/60 text-sm mb-6 flex items-center gap-1 transition-colors">
            <DondeVuelve to={localPath('/juegos')} />
          </Link>
          <CabeceraJuego slug="portadas" titulo={pu.titulo} sub={pu.desc} />


          <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-6 w-fit mx-auto">
            {Object.entries(DIFS).map(([id, d], i) => (
              <button key={id} onClick={() => setDifId(id)}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  difId === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'
                }`}>
                <NivelBarras clave={id} i={i} />{dl(d)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          </div>


          <button onClick={() => iniciar(difId)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-xl rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/30">
            {pu.empezar}
          </button>
          <ComoSeJuega>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 text-sm">
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">{pu.reglas}</p>
              {[
                ['⏱️', pu.tiempoInicial, `${d.tiempoInicio}s`],
                ['✅', pu.alAcertar,     `+${d.suma}s`],
                ['❌', pu.alFallar,      `−${d.resta}s`],
              ].map(([e, k, v]) => (
                <div key={k} className="flex items-start justify-between gap-2">
                  <span className="text-white/40 shrink-0">{e} {k}</span>
                  <span className="text-white font-semibold">{v}</span>
                </div>
              ))}
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 text-sm">
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">{pu.puntos}</p>
              {[
                ['🎯', pu.base, `${d.basePts} pts`],
                ['🔥', pu.racha2,  `+25% pts`],
                ['🏆', pu.racha3,  `+50% pts`],
              ].map(([e, k, v]) => (
                <div key={k} className="flex items-start justify-between gap-2">
                  <span className="text-white/40 shrink-0">{e} {k}</span>
                  <span className="text-white font-semibold">{v}</span>
                </div>
              ))}
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-7">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">{pu.comoFunciona}</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                ['📰', pu.paso1],
                ['🤔', pu.paso2],
                ['⏱️', pu.paso3],
                ['💡', pu.paso4],
              ].map(([e, t]) => (
                <div key={t} className="flex items-start gap-2 text-sm text-white/50">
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

  // ── JUGANDO Y CORRIGIENDO ── en la misma pantalla: la portada no se mueve de
  // sitio (en el móvil, al corregir deja su hueco a la explicación)
  const corregido = fase === 'feedback' ? feedback : null
  if ((fase === 'jugando' || corregido) && portada) {
    const acabaAqui = corregido && timeLeft + corregido.delta <= 0
    return (
      <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 md:px-8 py-4 max-w-4xl mx-auto w-full">
        <HudPartida niveles={NIVELES_HUD} nivel={difId} onCambiarNivel={iniciar} puntos={puntos} racha={racha} restante={timeLeft} total={dif.tiempoInicio}
          fase={corregido ? 'fallo' : 'jugando'} onTerminar={() => { clearInterval(timerRef.current); setFase('fin') }} />

        <div className="md:grid md:grid-cols-[1fr_300px] md:gap-6 md:items-center">
          <div className={`mb-4 md:mb-0 ${corregido ? 'hidden md:block' : ''}`}>
            <PortadaCard p={portada} />
          </div>

          {corregido ? (
            <div className={`bg-[#141b2e] border rounded-2xl p-4 ${corregido.correcto ? 'border-green-500/40' : 'border-red-500/40'}`}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-3 mb-3">
                <span className={`text-xl font-black ${corregido.correcto ? 'text-green-400' : 'text-red-400'}`}>{corregido.correcto ? pu.correcto : pu.incorrecto}</span>
                <span className="font-bold text-sm">
                  <span className={corregido.delta > 0 ? 'text-green-300' : 'text-red-300'}>{corregido.delta > 0 ? '+' : ''}{corregido.delta} s</span>
                  {corregido.ptsSumados > 0 && <span className="text-amber-300"> · +{corregido.ptsSumados} pts</span>}
                </span>
              </p>
              <p className="md:hidden text-white font-bold leading-snug mb-3">«{lt(portada, 'titular')}»</p>
              <p className="text-white/40 text-xs uppercase tracking-widest">{pu.titularEra}</p>
              <p className={`font-black text-lg mb-2 ${portada.veracidad ? 'text-green-400' : 'text-red-400'}`}>
                {portada.veracidad ? '✓ ' : '✗ '}{portada.veracidad ? tr({ es: 'VERDAD', en: 'TRUE', ca: 'VERITAT' }) : tr({ es: 'MENTIRA', en: 'FALSE', ca: 'MENTIDA' })}
              </p>
              <p className="text-white/65 text-sm leading-relaxed">{lt(portada, 'explicacion')}</p>
              {acabaAqui && <p className="text-white/50 text-sm mt-2">{pu.tiempoAgotadoFin}</p>}
              <button onClick={continuar}
                className="w-full mt-4 py-3.5 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02]">
                {acabaAqui ? pu.verResultado : pu.continuar}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 md:gap-4">
              <button onClick={() => handleRespuesta(true)}
                className="py-5 md:py-8 bg-green-700 hover:bg-green-600 text-white font-black text-2xl rounded-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg">
                {pu.verdad}
              </button>
              <button onClick={() => handleRespuesta(false)}
                className="py-5 md:py-8 bg-red-700 hover:bg-red-600 text-white font-black text-2xl rounded-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg">
                {pu.mentira}
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── FIN ───────────────────────────────────────────────────────────────────
  if (fase === 'fin') {
    const pct      = total > 0 ? Math.round((aciertos / total) * 100) : 0
    const emoji    = pct >= 80 ? '🏆' : pct >= 60 ? '📰' : pct >= 40 ? '🤔' : '😬'
    const shareText = tr({
      es: `He conseguido ${miles(puntos, 'es')} pts en Portadas Históricas 📰 — ¿puedes superarme? https://tuthor.es/juegos/portadas`,
      en: `I scored ${miles(puntos, 'en')} pts in Headlines 📰 — can you beat me? https://tuthor.es/en/juegos/portadas`,
      ca: `He aconseguit ${miles(puntos, 'ca')} pts a Portades 📰 — em pots superar? https://tuthor.es/ca/juegos/portadas`,
    })
    return (
      <GameEndScreen
        game="portadas"
        emoji={emoji}
        title={`${pu.tiempoAgotadoFin} · ${dl(dif)}`}
        score={puntos}
        stats={[
          { label: pu.aciertos, value: `${aciertos}/${total}` },
          { label: pu.precision, value: `${pct}%` },
        ]}
        shareText={shareText}
        onPlayAgain={() => iniciar(difId)}
        playAgainLabel={pu.reintentar}
        secondaryActions={[{ label: pu.cambiarDif, onClick: () => setFase('intro') }]}
        user={user} lang={lang}
      />
    )
  }

  return null
}
