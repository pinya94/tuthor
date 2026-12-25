import { useState, useMemo, useRef, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { PAISES, NOMBRES_PAISES } from '../data/paises'
import PageMeta from '../components/PageMeta'
import { SelectorExamen } from '../components/SobreExamen'
import SEOHead from '../components/SEOHead'

const REGION_FILTER = {
  europa:  p => p.continente === 'Europa' || p.continente === 'Europa/Asia',
  america: p => p.continente === 'América',
  asia:    p => p.continente === 'Asia' || p.continente === 'Europa/Asia',
  africa:  p => p.continente === 'África',
  oceania: p => p.continente === 'Oceanía',
}

const TOTAL = 10

const REGIONES = [
  { id: 'europa',  label: { es: 'Europa',  en: 'Europe',  ca: 'Europa' } },
  { id: 'america', label: { es: 'América', en: 'America', ca: 'Amèrica' } },
  { id: 'asia',    label: { es: 'Asia',    en: 'Asia',    ca: 'Àsia' } },
  { id: 'africa',  label: { es: 'África',  en: 'Africa',  ca: 'Àfrica' } },
  { id: 'oceania', label: { es: 'Oceanía', en: 'Oceania', ca: 'Oceania' } },
]

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function normalize(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

function generarPistas(pais, lang) {
  const en = lang === 'en'
  const ca = lang === 'ca'
  const pobRef = pais.poblacion > 100000000 ? 100000000 : pais.poblacion > 50000000 ? 50000000 : 20000000
  const areaRef = pais.area > 500000 ? 500000 : pais.area > 100000 ? 100000 : 50000
  const masPob = pais.poblacion >= pobRef
  const masArea = pais.area >= areaRef

  const hemi = pais.hemisferio === 'ambos'
    ? (ca ? 'nord i sud' : en ? 'Northern & Southern' : 'norte y sur')
    : (ca ? ({ norte: 'nord', sur: 'sud' }[pais.hemisferio] || pais.hemisferio) : en ? ({ norte: 'Northern', sur: 'Southern' }[pais.hemisferio] || pais.hemisferio) : pais.hemisferio)

  const obligatorias = shuffle([
    { texto: ca ? `Hemisferi ${hemi}` : en ? `${hemi} hemisphere` : `Hemisferio ${hemi}`, tipo: 'obligatoria' },
    { texto: ca ? `Té ${masArea ? 'més' : 'menys'} de ${areaRef.toLocaleString()} km²` : en ? `${masArea ? 'More' : 'Less'} than ${areaRef.toLocaleString()} km²` : `Tiene ${masArea ? 'más' : 'menos'} de ${areaRef.toLocaleString()} km²`, tipo: 'obligatoria' },
    { texto: ca ? `Té ${masPob ? 'més' : 'menys'} de ${(pobRef / 1000000).toFixed(0)}M d'habitants` : en ? `${masPob ? 'More' : 'Less'} than ${(pobRef / 1000000).toFixed(0)}M inhabitants` : `Tiene ${masPob ? 'más' : 'menos'} de ${(pobRef / 1000000).toFixed(0)}M habitantes`, tipo: 'obligatoria' },
    { texto: ca
      ? (pais.guerras === 'ambas' ? 'Va participar en ambdues guerres mundials' : pais.guerras === 'I' ? 'Va participar en la I Guerra Mundial' : pais.guerras === 'II' ? 'Va participar en la II Guerra Mundial' : 'No va participar en cap guerra mundial')
      : en
      ? (pais.guerras === 'ambas' ? 'Fought in both World Wars' : pais.guerras === 'I' ? 'Fought in WWI' : pais.guerras === 'II' ? 'Fought in WWII' : 'Did not fight in any World War')
      : (pais.guerras === 'ambas' ? 'Participó en ambas guerras mundiales' : pais.guerras === 'I' ? 'Participó en la I Guerra Mundial' : pais.guerras === 'II' ? 'Participó en la II Guerra Mundial' : 'No participó en guerras mundiales'),
      tipo: 'obligatoria' },
  ]).slice(0, 3)

  const regalos = shuffle([
    { texto: ca ? `Muntanya: ${pais.montana}` : en ? `Mountain: ${pais.montana}` : `Montaña: ${pais.montana}`, tipo: 'regalo' },
    { texto: ca ? `Riu: ${pais.rio}` : en ? `River: ${pais.rio}` : `Río: ${pais.rio}`, tipo: 'regalo' },
    { texto: ca ? `Idioma: ${pais.idioma}` : en ? `Language: ${pais.idioma}` : `Idioma: ${pais.idioma}`, tipo: 'regalo' },
    { texto: ca ? `Famós: ${pais.famoso}` : en ? `Famous: ${pais.famoso}` : `Famoso: ${pais.famoso}`, tipo: 'regalo' },
  ]).slice(0, 2)

  const result = [obligatorias[0]]
  const resto = shuffle([...obligatorias.slice(1), ...regalos])
  result.push(...resto)
  return result
}

function calificacion(aciertos, en) {
  if (aciertos >= 9)  return { label: en ? 'Outstanding' : 'Sobresaliente', color: 'text-green-400' }
  if (aciertos >= 7)  return { label: en ? 'Good' : 'Notable',              color: 'text-blue-400'  }
  if (aciertos === 6) return { label: en ? 'Fair' : 'Bien',                 color: 'text-yellow-300'}
  if (aciertos === 5) return { label: en ? 'Pass' : 'Suficiente',           color: 'text-orange-400'}
  return { label: en ? 'Fail' : 'Insuficiente', color: 'text-red-400' }
}

function AutocompleteInput({ value, onChange, onSubmit, disabled, focusKey }) {
  const [focused, setFocused] = useState(false)
  const [hlIdx, setHlIdx] = useState(-1)
  const ref = useRef(null)

  useEffect(() => { if (!disabled) ref.current?.focus() }, [focusKey, disabled])

  const filtered = useMemo(() => {
    if (!value || value.length < 1) return []
    const norm = normalize(value)
    return NOMBRES_PAISES.filter(n => normalize(n).includes(norm)).slice(0, 6)
  }, [value])

  function select(name) {
    onChange(name); setFocused(false); setHlIdx(-1)
    setTimeout(() => onSubmit(name), 50)
  }
  function handleKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHlIdx(i => Math.min(i + 1, filtered.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHlIdx(i => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') {
      e.preventDefault()
      if (hlIdx >= 0 && filtered[hlIdx]) select(filtered[hlIdx])
      else if (filtered.length === 1) select(filtered[0])
      else onSubmit(value)
    }
  }

  return (
    <div className="relative">
      <input ref={ref} type="text" value={value}
        onChange={e => { onChange(e.target.value); setHlIdx(-1) }}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        onKeyDown={handleKey} disabled={disabled} placeholder="Escribe un país…"
        className="w-full bg-white/10 border-2 border-white/20 focus:border-[#EDAE49] rounded-xl px-4 py-3 text-white text-lg placeholder:text-white/25 outline-none transition-colors disabled:opacity-40"
        autoComplete="off" />
      {focused && filtered.length > 0 && (
        <div className="absolute z-50 w-full bottom-full mb-1 bg-[#1a1a2e] border border-white/20 rounded-xl overflow-hidden shadow-2xl max-h-48 overflow-y-auto">
          {filtered.map((name, i) => (
            <button key={name} onMouseDown={() => select(name)}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                i === hlIdx ? 'bg-[#EDAE49]/20 text-[#EDAE49]' : 'text-white/70 hover:bg-white/10'
              }`}>{name}</button>
          ))}
        </div>
      )}
    </div>
  )
}

// Sin región (entrada directa o desde el buscador): se explica el examen y se
// elige una. El key reinicia el examen entero al cambiar de región y al repetir.
export default function GeoRushExamen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { tr } = useLang()
  const [intento, setIntento] = useState(1)
  const region = location.state?.region
  if (REGION_FILTER[region]) return <GeoRushPartida key={`${region}-${intento}`} onRepetir={() => setIntento(n => n + 1)} />
  return (
    <>
      <SEOHead title={tr({ es: 'Examen de países por pistas — GeoRush', en: 'Guess the country from clues — GeoRush exam', ca: 'Examen de països per pistes — GeoRush' })}
        description={tr({ es: 'Adivina el país con pistas: hemisferio, superficie, población, guerras mundiales, y después un río, una montaña o su idioma. Elige continente: 10 países.', en: 'Guess the country from clues: hemisphere, area, population, world wars, then a river, a mountain or its language. Pick a continent: 10 countries.', ca: 'Endevina el país amb pistes: hemisferi, superfície, població, guerres mundials, i després un riu, una muntanya o el seu idioma. Tria continent: 10 països.' })}
        path="/examen/geografia" />
      <SelectorExamen id="geografia-examen" path="/examen/geografia" arte="georush" datos={[{ es: "10 países", en: "10 countries", ca: "10 països" }, { es: "Con pistas", en: "With clues", ca: "Amb pistes" }]}
        titulo={{ es: 'Adivina el país por pistas', en: 'Guess the country from clues', ca: 'Endevina el país per pistes' }}
        intro={{ es: 'Elige un continente para empezar', en: 'Choose a continent to start', ca: 'Tria un continent per començar' }}
        opciones={REGIONES.filter(r => PAISES.filter(REGION_FILTER[r.id]).length >= TOTAL).map(r => ({ ...r, sub: { es: PAISES.filter(REGION_FILTER[r.id]).length + ' países', en: PAISES.filter(REGION_FILTER[r.id]).length + ' countries', ca: PAISES.filter(REGION_FILTER[r.id]).length + ' països' } }))}
        onElegir={r => navigate(location.pathname, { state: { ...location.state, region: r.id, titulo: tr(r.label) } })}
        parrafos={[
          { es: 'Cada pregunta es un país escondido. Primero salen pistas de razonar —en qué hemisferio está, si tiene más o menos habitantes o kilómetros cuadrados que una cifra de referencia, si participó en las guerras mundiales— y, si no lo sabes, se destapan otras más concretas: una montaña, un río, su idioma o algo por lo que es famoso. Cuantas menos pistas necesites, mejor.',
            en: 'Each question is a hidden country. First come clues to reason with — which hemisphere it is in, whether it has more or fewer inhabitants or square kilometres than a reference figure, whether it fought in the world wars — and if you do not know, more specific ones are revealed: a mountain, a river, its language or something it is famous for. The fewer clues you need, the better.',
            ca: 'Cada pregunta és un país amagat. Primer surten pistes de raonar —en quin hemisferi és, si té més o menys habitants o quilòmetres quadrats que una xifra de referència, si va participar en les guerres mundials— i, si no el saps, se’n destapen d’altres més concretes: una muntanya, un riu, el seu idioma o alguna cosa per la qual és famós. Com menys pistes necessitis, millor.' },
          { es: 'Es una forma de repasar geografía razonando, no solo memorizando: las pistas obligan a pensar en tamaños, poblaciones y posiciones relativas. Se responde escribiendo el nombre del país.',
            en: 'It is a way to revise geography by reasoning, not just memorising: the clues make you think about sizes, populations and relative positions. You answer by typing the country’s name.',
            ca: 'És una manera de repassar geografia raonant, no només memoritzant: les pistes obliguen a pensar en mides, poblacions i posicions relatives. Es respon escrivint el nom del país.' },
        ]} />
    </>
  )
}

function GeoRushPartida({ onRepetir }) {
  const { lang, localPath } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const { region, titulo, backPath } = location.state || {}

  const pool = useMemo(() => {
    const filter = REGION_FILTER[region]
    if (!filter) return []
    return shuffle(PAISES.filter(filter)).slice(0, TOTAL)
  }, [region])

  const [idx, setIdx]             = useState(0)
  const [aciertos, setAciertos]   = useState(0)
  const [historial, setHistorial] = useState([])
  const [fase, setFase]           = useState('jugando') // 'jugando' | 'resultado'

  // Guardar al terminar (una vez por partida)
  const startRef = useRef(Date.now())
  const savedRef = useRef(false)
  useEffect(() => {
    if (fase !== 'resultado' || savedRef.current || !user) return
    savedRef.current = true
    saveActivity(user.uid, {
      type: 'examen', game: 'geografia-examen', category: 'geografia-examen',
      score: aciertos * 100, aciertos, total: TOTAL, passed: aciertos >= 5,
      timeSpent: Math.round((Date.now() - startRef.current) / 1000),
      coinsEarned: Math.min(aciertos * 20, 200),
      userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps

  // Per-country state
  const [pistas, setPistas]       = useState([])
  const [pistaIdx, setPistaIdx]   = useState(0)
  const [inputVal, setInputVal]   = useState('')
  const [feedback, setFeedback]   = useState(null)
  const [resueltoPais, setResueltoPais] = useState(false)

  function iniciarPais(paisIdx) {
    const pais = pool[paisIdx]
    if (!pais) return
    setPistas(generarPistas(pais, lang))
    setPistaIdx(0)
    setInputVal('')
    setFeedback(null)
    setResueltoPais(false)
  }

  useState(() => { if (pool.length > 0) iniciarPais(0) })

  const pageMeta = <PageMeta
    title={lang === 'en' ? `GeoRush — ${titulo || 'Geography'}` : lang === 'ca' ? `GeoRush — ${titulo || 'Geografia'}` : `GeoRush — ${titulo || 'Geografía'}`}
    description={lang === 'en' ? 'Guess countries from clues. 10 questions, instant feedback.' : lang === 'ca' ? 'Endevina països a partir de pistes. 10 preguntes, retroalimentació immediata.' : 'Adivina países a partir de pistas. 10 preguntas, feedback inmediato.'}
    path="/examen/geografia" lang={lang} />

  if (!region || pool.length < TOTAL) {
    return (
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
        {pageMeta}
        <div className="text-center text-white/50">
          <p className="text-lg mb-4">{lang === 'en' ? 'There are not enough countries for this region.' : lang === 'ca' ? 'No hi ha prou països per a aquesta regió.' : 'No hay suficientes países para esta región.'}</p>
          <Link to={backPath ? localPath(backPath) : -1} className="inline-block text-center text-[#EDAE49] hover:underline">{lang === 'en' ? '← Back' : '← Volver'}</Link>
        </div>
      </div>
    )
  }

  const paisActual = pool[idx]

  function handleRespuesta(val) {
    const nombreInput = val || inputVal
    const paisResp = PAISES.find(p => p.nombre === nombreInput)
    if (!paisResp) {
      setFeedback({ ok: false, msg: lang === 'en' ? 'Country not recognised' : 'País no reconocido' })
      setTimeout(() => setFeedback(null), 1200)
      return
    }

    if (nombreInput === paisActual.nombre) {
      setAciertos(a => a + 1)
      setHistorial(h => [...h, { passed: true }])
      setFeedback({ ok: true, msg: `🎉 ¡${paisActual.nombre}!` })
      setResueltoPais(true)
      setTimeout(() => siguientePais(), 1500)
      return
    }

    // Advance clue
    setInputVal('')
    const pista = pistas[pistaIdx]
    if (pista?.tipo === 'regalo') {
      setFeedback({ ok: 'neutral', msg: `No es ${nombreInput} — siguiente pista` })
    } else {
      setFeedback({ ok: false, msg: `No es ${nombreInput}` })
    }
    setTimeout(() => {
      setFeedback(null)
      if (pistaIdx + 1 < pistas.length) {
        setPistaIdx(i => i + 1)
      } else {
        setHistorial(h => [...h, { passed: false }])
        setFeedback({ ok: false, msg: `Era ${paisActual.nombre}` })
        setResueltoPais(true)
        setTimeout(() => siguientePais(), 2000)
      }
    }, 1000)
  }

  function siguientePais() {
    if (idx + 1 >= TOTAL) {
      setFase('resultado')
    } else {
      const next = idx + 1
      setIdx(next)
      iniciarPais(next)
    }
  }

  // ── RESULTADO ─────────────────────────────────────────────────────────────
  if (fase === 'resultado') {
    const aprobado = aciertos >= 5
    const en = lang === 'en'
    const cal = calificacion(aciertos, en)
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {pageMeta}
        <div className="max-w-md w-full">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center mb-4">
            <div className="text-5xl mb-3">{aprobado ? '🎉' : '😬'}</div>
            <div className={`text-xs uppercase tracking-widest font-semibold mb-1 ${aprobado ? 'text-green-400' : 'text-red-400'}`}>
              {aprobado ? (en ? 'Passed' : 'Aprobado') : (en ? 'Failed' : 'Suspenso')}
            </div>
            <h2 className="text-2xl font-black text-white mb-1">{cal.label}</h2>
            <p className={`text-5xl font-black mb-1 ${cal.color}`}>{aciertos}/{TOTAL}</p>
            <p className="text-white/40 text-sm">Países acertados — Geografía de {titulo}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3 font-semibold">Detalle</p>
            <div className="flex gap-2 flex-wrap">
              {historial.map((h, i) => (
                <div key={i} className={`flex items-center justify-center w-8 h-8 rounded-full border-2 text-xs font-bold ${
                  h.passed ? 'bg-green-400/20 border-green-400 text-green-400' : 'bg-red-400/20 border-red-400 text-red-400'
                }`}>{i + 1}</div>
              ))}
            </div>
          </div>

          <button onClick={onRepetir}
            className="w-full py-3 bg-[#EDAE49] hover:bg-amber-300 text-black font-black rounded-2xl transition-all mb-2">
            {en ? 'Retake exam' : 'Repetir examen'}
          </button>
          <Link to={backPath ? localPath(backPath) : -1}
            className="block text-center w-full py-3 text-white/40 hover:text-white/70 text-sm transition-colors">
            {en ? '← Back to Geography' : '← Volver a Geografía'}
          </Link>
        </div>
      </div>
    )
  }

  // ── JUGANDO ───────────────────────────────────────────────────────────────
  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 md:px-8 py-5 max-w-3xl mx-auto w-full">
      {pageMeta}
      <div className="flex items-center justify-between mb-3">
        <Link to={backPath ? localPath(backPath) : -1} className="inline-block text-center text-white/40 hover:text-white/70 text-sm transition-colors">
          {lang === 'en' ? '← Exit' : '← Salir'}
        </Link>
        <span className="text-white/40 text-sm font-bold">🌍 {titulo} · {idx + 1}/{TOTAL}</span>
      </div>

      {/* Progress */}
      <div className="mb-5">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-[#EDAE49] rounded-full transition-all duration-300"
            style={{ width: `${(idx / TOTAL) * 100}%` }} />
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

      <div className="flex-1 flex flex-col md:grid md:grid-cols-[1fr_320px] md:gap-8 md:items-start">

        {/* Pistas */}
        <div className="mb-5 md:mb-0">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-7">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white/30 text-xs font-semibold uppercase tracking-widest">País {idx + 1}</h2>
              <span className="text-white/20 text-xs">{pistaIdx + 1}/{pistas.length}</span>
            </div>
            <div className="space-y-2">
              {pistas.map((p, i) => {
                const revelada = i < pistaIdx || resueltoPais
                const activa = i === pistaIdx && !resueltoPais
                const bloqueada = i > pistaIdx && !resueltoPais
                const icono = p.tipo === 'regalo' ? '🎁' : '🔒'

                if (bloqueada) return (
                  <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm bg-white/3 border border-white/5 text-white/15">
                    <span className="text-base opacity-40">{icono}</span>
                    <span>{lang === 'en' ? 'Hidden clue' : 'Pista oculta'}</span>
                  </div>
                )
                return (
                  <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                    activa ? 'bg-[#EDAE49]/15 border border-[#EDAE49]/40 text-white'
                      : 'bg-white/5 border border-white/10 text-white/50'
                  }`}>
                    <span className="text-base">{revelada ? '✅' : icono}</span>
                    <span>{p.texto}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="flex flex-col gap-4">
          {!resueltoPais && (
            <>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">{pistas[pistaIdx]?.tipo === 'regalo' ? '🎁' : '🔒'}</span>
                  <p className="text-white/30 text-xs uppercase tracking-widest">
                    {pistas[pistaIdx]?.tipo === 'regalo' ? (lang === 'en' ? 'Gift clue' : 'Pista regalo') : (lang === 'en' ? 'Type a country that matches' : 'Escribe un país que cumpla')}
                  </p>
                </div>
                <p className="text-white font-bold text-sm">{pistas[pistaIdx]?.texto}</p>
              </div>
              <AutocompleteInput value={inputVal} onChange={setInputVal} onSubmit={handleRespuesta}
                disabled={!!feedback} focusKey={`${idx}-${pistaIdx}`} />
            </>
          )}
          {feedback && (
            <div className={`text-center py-2 rounded-xl font-bold text-sm ${
              feedback.ok === true ? 'bg-green-500/20 text-green-400'
                : feedback.ok === 'neutral' ? 'bg-white/10 text-white/60'
                : 'bg-red-500/20 text-red-400'
            }`}>{feedback.msg}</div>
          )}
        </div>
      </div>
    </div>
  )
}
