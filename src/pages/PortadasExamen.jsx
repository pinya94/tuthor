import { useState, useMemo, useEffect, useRef } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { PORTADAS } from '../data/portadas'
import PageMeta from '../components/PageMeta'
import { SelectorExamen } from '../components/SobreExamen'
import SEOHead from '../components/SEOHead'

const CAT_STYLE = {
  política:   'bg-blue-500/20 text-blue-300 border-blue-500/30',
  ciencia:    'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  guerra:     'bg-red-500/20 text-red-300 border-red-500/30',
  cultura:    'bg-purple-500/20 text-purple-300 border-purple-500/30',
  deportes:   'bg-orange-500/20 text-orange-300 border-orange-500/30',
  catástrofe: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  espacio:    'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function calificacion(aciertos, en) {
  if (aciertos >= 9)  return { label: en ? 'Outstanding' : 'Sobresaliente', nota: aciertos === 10 ? 10 : 9, color: 'text-green-400' }
  if (aciertos >= 7)  return { label: en ? 'Good' : 'Notable',              nota: aciertos,                color: 'text-blue-400'  }
  if (aciertos === 6) return { label: en ? 'Fair' : 'Bien',                 nota: 6,                       color: 'text-yellow-300'}
  if (aciertos === 5) return { label: en ? 'Pass' : 'Suficiente',           nota: 5,                       color: 'text-orange-400'}
  return { label: en ? 'Fail' : 'Insuficiente', nota: Math.max(1, aciertos), color: 'text-red-400' }
}

function PortadaCard({ p, lang, lt }) {
  const catStyle = CAT_STYLE[p.categoria] || 'bg-white/10 text-white/50 border-white/10'
  return (
    <div
      className="bg-[#f5f0e3] rounded-2xl overflow-hidden shadow-2xl border border-[#c8b89a]"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      <div className="h-3 md:h-4 bg-gray-900" />
      <div className="px-5 md:px-10 pt-4 md:pt-6 pb-3 md:pb-5 border-b-2 border-gray-800 text-center">
        <p className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 mb-1">
          {p.lugar} · {p.mes}
        </p>
        <h1 className="text-2xl md:text-4xl font-black uppercase tracking-wide text-gray-900 leading-tight">
          {p.periodico}
        </h1>
        <div className="flex items-center justify-between mt-2 md:mt-3">
          <span className="text-[9px] md:text-xs text-gray-400">{lang === 'en' ? 'Special edition' : 'Edición especial'}</span>
          <span className={`text-[9px] md:text-xs font-bold uppercase px-2 py-0.5 rounded border ${catStyle}`}>
            {p.categoria}
          </span>
          <span className="text-[9px] md:text-xs text-gray-400">{lang === 'en' ? 'Price: 10 cts.' : 'Precio: 10 ctos.'}</span>
        </div>
      </div>
      <div className="mx-5 md:mx-10 border-t-2 border-b border-gray-700" style={{ marginTop: '3px', paddingTop: '1px' }} />
      <div className="px-5 md:px-10 py-4 md:py-6">
        <h2 className="text-lg md:text-2xl font-black leading-snug text-gray-900 mb-3">
          {lt(p, 'titular')}
        </h2>
        <div className="border-t border-b border-gray-300 py-2.5">
          <p className="text-xs md:text-sm leading-relaxed text-gray-600">
            {lt(p, 'subtitular')}
          </p>
        </div>
      </div>
      <div className="h-1.5 md:h-2 bg-gray-900 mx-5 md:mx-10 mb-4 md:mb-6 rounded-sm" />
    </div>
  )
}

const TOTAL = 10

// Temas con portadas suficientes para un examen de 10.
const TEMAS_PORTADAS = [
  { id: 'primaria',     label: { es: 'Grandes hitos de la historia', en: 'Great milestones of history', ca: 'Grans fites de la història' } },
  { id: 'gce',          label: { es: 'Guerra Civil Española', en: 'Spanish Civil War', ca: 'Guerra Civil Espanyola' } },
  { id: 'wwii',         label: { es: 'Segunda Guerra Mundial', en: 'World War II', ca: 'Segona Guerra Mundial' } },
  { id: 'franquismo',   label: { es: 'Franquismo y Transición', en: 'Francoism & Transition', ca: 'Franquisme i Transició' } },
  { id: 'usa',          label: { es: 'Independencia de EE. UU.', en: 'American Independence', ca: 'Independència dels EUA' } },
  { id: 'edad-moderna', label: { es: 'Edad Moderna', en: 'The Early Modern Period', ca: 'Edat Moderna' } },
]

// Sin tema (entrada directa o desde el buscador): se explica y se elige. El key
// reinicia el examen entero al cambiar de tema y al repetir.
export default function PortadasExamen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { tr } = useLang()
  const [intento, setIntento] = useState(1)
  const categoria = location.state?.categoria
  const n = id => PORTADAS.filter(p => p.temas?.includes(id)).length
  if (categoria && n(categoria) >= TOTAL) return <PortadasPartida key={`${categoria}-${intento}`} onRepetir={() => setIntento(n => n + 1)} />
  return (
    <>
      <SEOHead title={tr({ es: 'Examen de portadas históricas: ¿real o inventada?', en: 'Historical front pages exam: real or fake?', ca: 'Examen de portades històriques: real o inventada?' })}
        description={tr({ es: 'Titulares de periódico de momentos históricos: decide si la portada es real o si tiene un dato cambiado. Por temas: Guerra Civil, Segunda Guerra Mundial, Transición…', en: 'Newspaper headlines from historic moments: decide whether the front page is real or has a detail changed. By topic: Spanish Civil War, WWII, Transition…', ca: 'Titulars de diari de moments històrics: decideix si la portada és real o si té una dada canviada. Per temes: Guerra Civil, Segona Guerra Mundial, Transició…' })}
        path="/examen/portadas" />
      <SelectorExamen id="portadas-examen" path="/examen/portadas" arte="portadas" datos={[{ es: "10 portadas", en: "10 front pages", ca: "10 portades" }, { es: "Con explicación", en: "With explanations", ca: "Amb explicació" }]}
        titulo={{ es: 'Portadas históricas: ¿real o inventada?', en: 'Historical front pages: real or fake?', ca: 'Portades històriques: real o inventada?' }}
        intro={{ es: 'Elige un tema para empezar', en: 'Choose a topic to start', ca: 'Tria un tema per començar' }}
        opciones={TEMAS_PORTADAS.filter(t => n(t.id) >= TOTAL).map(t => ({ ...t, sub: { es: n(t.id) + ' portadas', en: n(t.id) + ' front pages', ca: n(t.id) + ' portades' } }))}
        onElegir={t => navigate(location.pathname, { state: { ...location.state, categoria: t.id } })}
        parrafos={[
          { es: 'Cada pregunta es la portada de un periódico del día de un acontecimiento histórico: el fin de una guerra, una proclamación, unas elecciones. Algunas son tal cual se publicaron y otras tienen un dato cambiado —la fecha, el lugar, el protagonista—. Hay que decidir si es real o falsa, y después se explica qué pasó de verdad.',
            en: 'Each question is the front page of a newspaper on the day of a historic event: the end of a war, a proclamation, an election. Some are exactly as published and others have one detail changed — the date, the place, the person. You decide whether it is real or fake, and then what really happened is explained.',
            ca: 'Cada pregunta és la portada d’un diari del dia d’un fet històric: la fi d’una guerra, una proclamació, unes eleccions. Algunes són tal com es van publicar i d’altres tenen una dada canviada —la data, el lloc, el protagonista—. Cal decidir si és real o falsa, i després s’explica què va passar de debò.' },
          { es: 'Obliga a leer con atención y a contrastar con lo que se sabe, que es justo lo que pide el trabajo con fuentes en Historia: no basta con recordar el hecho, hay que saber detectar cuándo un dato no encaja con su época.',
            en: 'It makes you read carefully and check against what you know, which is exactly what working with sources in History requires: remembering the event is not enough, you have to spot when a detail does not fit its time.',
            ca: 'Obliga a llegir amb atenció i a contrastar amb el que se sap, que és just el que demana el treball amb fonts a Història: no n’hi ha prou de recordar el fet, cal saber detectar quan una dada no encaixa amb la seva època.' },
        ]} />
    </>
  )
}

function PortadasPartida({ onRepetir }) {
  const { lang, localPath, lt } = useLang()
  const { user } = useAuth()
  const en = lang === 'en'
  const location   = useLocation()
  const { categoria, backPath } = location.state || {}

  const pool = useMemo(() => {
    const filtered = PORTADAS.filter(p => p.temas?.includes(categoria))
    return shuffle(filtered).slice(0, TOTAL)
  }, [categoria])

  const [idx,        setIdx]        = useState(0)
  const [aciertos,   setAciertos]   = useState(0)
  const [historial,  setHistorial]  = useState([])
  const [feedback,   setFeedback]   = useState(null)
  const [fase,       setFase]       = useState('jugando') // 'jugando' | 'feedback' | 'resultado'

  // Guardar al terminar (una vez por partida)
  const startRef = useRef(Date.now())
  const savedRef = useRef(false)
  useEffect(() => {
    if (fase !== 'resultado' || savedRef.current || !user) return
    savedRef.current = true
    saveActivity(user.uid, {
      type: 'examen', game: 'portadas-examen', category: 'portadas-examen',
      score: aciertos * 100, aciertos, total: TOTAL, passed: aciertos >= 5,
      timeSpent: Math.round((Date.now() - startRef.current) / 1000),
      coinsEarned: Math.min(aciertos * 20, 200),
      userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps

  const pageMeta = <PageMeta
    title={en ? 'Historical Headlines Exam' : 'Examen Portadas Históricas'}
    description={en ? 'Real or fake? Identify historic newspaper front pages. 10 questions, instant feedback.' : 'Real o falsa? Identifica portadas históricas de periódico. 10 preguntas, feedback inmediato.'}
    path="/examen/portadas" lang={lang} />

  if (!categoria || pool.length < TOTAL) {
    return (
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
        {pageMeta}
        <div className="text-center text-white/50">
          <p className="text-lg mb-4">{en ? 'Not enough headlines for this topic.' : 'No hay suficientes portadas para este tema.'}</p>
          <Link to={-1} className="inline-block text-center text-[#EDAE49] hover:underline">← Volver</Link>
        </div>
      </div>
    )
  }

  const portada = pool[idx]

  function handleRespuesta(respuesta) {
    const correcto = respuesta === portada.veracidad
    setFeedback({ correcto, portada })
    if (correcto) setAciertos(a => a + 1)
    setHistorial(h => [...h, { passed: correcto }])
    setFase('feedback')
  }

  function continuar() {
    if (idx + 1 >= TOTAL) {
      setFase('resultado')
    } else {
      setIdx(i => i + 1)
      setFeedback(null)
      setFase('jugando')
    }
  }

  // ── RESULTADO ─────────────────────────────────────────────────────────────
  if (fase === 'resultado') {
    const aprobado = aciertos >= 5
    const cal      = calificacion(aciertos, en)
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {pageMeta}
        <div className="max-w-md w-full">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center mb-4">
            <div className="text-5xl mb-3">{aprobado ? '🎉' : '😬'}</div>
            <div className={`text-xs uppercase tracking-widest font-semibold mb-1 ${aprobado ? 'text-green-400' : 'text-red-400'}`}>
              {aprobado ? 'Aprobado' : 'Suspenso'}
            </div>
            <h2 className="text-2xl font-black text-white mb-1">{cal.label}</h2>
            <p className={`text-5xl font-black mb-1 ${cal.color}`}>{aciertos}/{TOTAL}</p>
            <p className="text-white/40 text-sm">{en ? 'Headlines guessed correctly in the Headlines exam' : 'Titulares acertados en el examen de Portadas'}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3 font-semibold">{en ? 'Detail per headline' : 'Detalle por portada'}</p>
            <div className="flex gap-2 flex-wrap">
              {historial.map((h, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-center w-8 h-8 rounded-full border-2 text-xs font-bold ${
                    h.passed
                      ? 'bg-green-400/20 border-green-400 text-green-400'
                      : 'bg-red-400/20 border-red-400 text-red-400'
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onRepetir}
            className="w-full py-3 bg-[#EDAE49] hover:bg-amber-300 text-black font-black rounded-2xl transition-all mb-2"
          >
            {en ? 'Retake exam' : 'Repetir examen'}
          </button>
          <Link
            to={backPath ? localPath(backPath) : -1}
            className="block text-center w-full py-3 text-white/40 hover:text-white/70 text-sm transition-colors"
          >
            {en ? '← Back to topic' : '← Volver al tema'}
          </Link>
        </div>
      </div>
    )
  }

  // ── FEEDBACK ──────────────────────────────────────────────────────────────
  if (fase === 'feedback' && feedback) {
    const { correcto, portada: p } = feedback
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-6">
        {pageMeta}
        <div className="max-w-lg w-full space-y-4">
          <div className={`rounded-2xl p-6 border text-center ${
            correcto ? 'bg-green-900/30 border-green-500/40' : 'bg-red-900/30 border-red-500/40'
          }`}>
            <div className="text-5xl mb-2">{correcto ? '✅' : '❌'}</div>
            <h2 className={`text-3xl font-black ${correcto ? 'text-green-400' : 'text-red-400'}`}>
              {correcto ? (en ? 'Correct!' : '¡Correcto!') : (en ? 'Wrong!' : '¡Incorrecto!')}
            </h2>
            <p className="text-white/40 text-sm mt-1">{en ? `Headline ${idx + 1} of ${TOTAL}` : `Portada ${idx + 1} de ${TOTAL}`}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-2">{en ? 'The headline was…' : 'El titular era…'}</p>
            <div className={`flex items-center gap-2 font-black text-lg mb-3 ${p.veracidad ? 'text-green-400' : 'text-red-400'}`}>
              <span>{p.veracidad ? '✓' : '✗'}</span>
              <span>{p.veracidad ? (en ? 'TRUE' : 'VERDAD') : (en ? 'FALSE' : 'MENTIRA')}</span>
            </div>
            <p className="text-white/60 leading-relaxed">{lt(p, 'explicacion')}</p>
          </div>

          {/* Mini progreso */}
          <div className="flex gap-1.5 justify-center">
            {historial.map((h, i) => (
              <div key={i} className={`w-4 h-4 rounded-full ${h.passed ? 'bg-green-400' : 'bg-red-400'}`} />
            ))}
            {Array.from({ length: TOTAL - historial.length }).map((_, i) => (
              <div key={`p-${i}`} className="w-4 h-4 rounded-full border border-white/20" />
            ))}
          </div>

          <button
            onClick={continuar}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02]"
          >
            {idx + 1 >= TOTAL ? (en ? 'See result →' : 'Ver resultado →') : (en ? `Headline ${idx + 2} →` : `Portada ${idx + 2} →`)}
          </button>
        </div>
      </div>
    )
  }

  // ── JUGANDO ───────────────────────────────────────────────────────────────
  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 md:px-8 py-5 max-w-4xl mx-auto w-full">
      {pageMeta}
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <Link to={backPath ? localPath(backPath) : -1} className="inline-block text-center text-white/40 hover:text-white/70 text-sm transition-colors">
          {en ? '← Exit' : '← Salir'}
        </Link>
        <div className="flex items-center gap-3 text-sm text-white/50">
          <span className="font-bold text-white">{aciertos}</span>
          <span>{en ? 'correct' : 'aciertos'}</span>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="mb-5">
        <div className="flex justify-between text-xs text-white/40 mb-1.5">
          <span>{en ? 'Headlines' : 'Portadas'}</span>
          <span className="font-bold">{idx + 1} / {TOTAL}</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#EDAE49] rounded-full transition-all duration-300"
            style={{ width: `${(idx / TOTAL) * 100}%` }}
          />
        </div>
        <div className="flex gap-1.5 mt-2">
          {historial.map((h, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${h.passed ? 'bg-green-400' : 'bg-red-400'}`} />
          ))}
          <div className="h-1.5 flex-1 rounded-full bg-white/30" />
          {Array.from({ length: TOTAL - historial.length - 1 }).map((_, i) => (
            <div key={`p-${i}`} className="h-1.5 flex-1 rounded-full bg-white/10" />
          ))}
        </div>
      </div>

      {/* Layout dos columnas en desktop */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-[1fr_300px] md:gap-8 md:items-center">
        <div className="mb-5 md:mb-0">
          <PortadaCard p={portada} lang={lang} lt={lt} />
        </div>

        <div className="flex flex-col gap-4">
          <div className="hidden md:block bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-1">{en ? 'Headline' : 'Portada'}</p>
            <p className="text-white font-black text-3xl">{idx + 1}<span className="text-white/30 text-lg"> / {TOTAL}</span></p>
            <p className="text-white/40 text-sm mt-1">✓ {aciertos} {en ? 'correct' : 'acertadas'}</p>
          </div>

          <button
            onClick={() => handleRespuesta(true)}
            className="py-6 md:py-8 bg-green-700 hover:bg-green-600 text-white font-black text-2xl rounded-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
          >
            {en ? '✓ TRUE' : '✓ VERDAD'}
          </button>
          <button
            onClick={() => handleRespuesta(false)}
            className="py-6 md:py-8 bg-red-700 hover:bg-red-600 text-white font-black text-2xl rounded-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
          >
            {en ? '✗ FALSE' : '✗ MENTIRA'}
          </button>
        </div>
      </div>
    </div>
  )
}
