/**
 * ExamenMC — componente genérico para exámenes de opción múltiple con explicación.
 *
 * Props:
 *   titulo      { es, en, ca }     — nombre del examen
 *   emoji       string             — emoji del tema
 *   nivelInfo   { [key]: { label: {es,en,ca}, pool: () => Array } }
 *   backFallback string            — ruta de vuelta si no viene state.backPath
 *   gameId      string             — identificador para saveActivity (p.ej. "celula")
 *   otroExamen  { path, emoji, label:{es,en,ca}, desc:{es,en,ca} } — opcional:
 *               otra forma de examinarse del MISMO tema, ofrecida junto a los
 *               niveles. Nace de los exámenes de inglés, donde el mismo tema
 *               se puede hacer tipo test o montando la frase con piezas.
 */
import DondeVuelve from './DondeVuelve'
import { useState, useMemo, useRef, useEffect } from 'react'
import { examRoute } from '../lib/exams'
import { useLocation, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import PageMeta from './PageMeta'
import QuizSchema from './QuizSchema'
import { skillsFor } from '../data/exerciseSkills'
import { ordenOpciones } from '../lib/ordenOpciones'
import { tituloExamenMC, descExamenMC } from '../lib/seoTitulos'
import EjemplosExamen from './EjemplosExamen'
import MigasExamen from './MigasExamen'
import CabeceraExamen from './CabeceraExamen'
import ArteExamen from './ArteExamen'
import DescubreTuthor from './DescubreTuthor'
import EnviarClase from './EnviarClase'
import { trackFin } from '../lib/analytics'
import ExamenReto from './reto/ExamenReto'
import { PreguntaTest } from './reto/PreguntaTest'
import PreguntaOpciones from './PreguntaOpciones'
import { HudExamen, SiguienteExamen } from './HudExamen'
import ResultadoExamen from './ResultadoExamen'
import ConAmigos from './reto/ConAmigos'
import { generadorTest, esCorrectaTest, indiceCorrecto, nivelesDeTest } from '../lib/retoTest'

const TOTAL      = 10
const PARA_APROBAR = 5
const INTENTOS = 2 // en cada pregunta

// ── Helpers ──────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function get(obj, lang) {
  return lang === 'en' ? obj.en : lang === 'ca' ? obj.ca : obj.es
}

// La respuesta correcta puede darse como índice numérico (posición en las
// opciones) o como objeto de texto {es,en,ca}. Devuelve siempre el texto.
function correctText(q, lang) {
  return typeof q.correcta === 'number' ? get(q.opciones, lang)[q.correcta] : get(q.correcta, lang)
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function ExamenMC({ titulo, emoji, nivelInfo, backFallback, gameId, otroExamen }) {
  const { lang, tr, localPath } = useLang()
  const location               = useLocation()
  const { user }               = useAuth()

  const { backPath, nivel: nivelInicial } = location.state || {}
  const backTo = backPath ? localPath(backPath) : localPath(backFallback)

  const tituloStr = get(titulo, lang)

  // «ejercicios … con soluciones» y los cursos: ver lib/seoTitulos.js
  const metaTitle = tituloExamenMC(tituloStr, lang)
  const metaDesc  = descExamenMC(tituloStr, lang, Object.values(nivelInfo).map(n => get(n.label, lang)))
  const pageMeta = <PageMeta title={metaTitle} description={metaDesc} path={`/examen/${gameId}`} lang={lang} />

  // ── Estado ────────────────────────────────────────────────────────────────
  const [nivelSel, setNivelSel]   = useState(nivelInicial || null)
  const [vez, setVez]             = useState(0)    // cada repetición son otras preguntas
  const [idx, setIdx]             = useState(0)
  const [resultados, setResultados] = useState([])  // [true, false…], las contestadas
  const [fase, setFase]           = useState('jugando')   // 'jugando' | 'resultado'
  const [acabado, setAcabado]     = useState(null) // lo que se guarda, también si se registra al acabar
  const [malas, setMalas]         = useState([])   // las que ha probado en esta pregunta y no eran
  const aciertos = resultados.filter(Boolean).length
  const resuelta = resultados.length > idx
  const startRef                  = useRef(null)
  // Generador de preguntas para los retos: uno por examen, sin repetir
  const retoGen = useMemo(() => generadorTest(nivelInfo), [nivelInfo])

  const pool = useMemo(() => {
    if (!nivelSel) return []
    // Cada pregunta lleva además el orden en que se enseñan sus opciones (ver
    // lib/ordenOpciones.js: los bancos suelen escribir la correcta la primera).
    return shuffle(nivelInfo[nivelSel].pool()).slice(0, TOTAL)
      .map(q => ({ ...q, orden: ordenOpciones(get(q.opciones, 'es').length) }))
  }, [nivelSel, vez])
  useEffect(() => { if (nivelSel) startRef.current = Date.now() }, [nivelSel, vez])

  // Las preguntas del JSON-LD salen del temario COMPLETO, no de `pool`.
  //
  // Antes salían de `pool`, que está vacío hasta que el usuario elige nivel
  // — y un crawler no elige nada. Resultado: las ~74 páginas de examen que
  // usan este shell se servían anunciando "10 preguntas" con CERO preguntas
  // dentro (comprobado en el HTML de dist: el cuerpo entero era "Selecciona
  // un nivel para empezar"). Ni Google ni los rastreadores de IA ejecutan
  // JavaScript, así que no había literalmente nada que indexar ni que citar:
  // por eso el sitio no salía como fuente de ejercicios.
  //
  // Sin barajar y sin cortar a TOTAL: el schema no es una partida, es el
  // catálogo de lo que hay. Barajarlo haría que cada build publicara un
  // orden distinto para la misma URL, que es justo lo que no conviene para
  // indexar. El tope de 10 lo aplica QuizSchema.
  //
  // Va en useMemo y no en el cuerpo porque nivelInfo[].pool() lee los
  // ficheros de datos y monta un array por nivel en cada render.
  const schemaQuestions = useMemo(() => {
    const todasLasPreguntas = Object.values(nivelInfo).flatMap(n => n.pool())
    if (!todasLasPreguntas.length) return undefined
    return todasLasPreguntas.map(q => {
      const correcta = correctText(q, lang)
      const todas    = get(q.opciones, lang)
      return {
        question:      get(q.pregunta, lang),
        correctAnswer: correcta,
        wrongAnswers:  todas.filter(o => o !== correcta),
      }
    })
  }, [nivelInfo, lang])

  // El banco entero sin repetidas (el nivel alto suele ser el banco completo,
  // que incluye el bajo) y cuántas tiene cada nivel: para «Cómo es este examen».
  const banco = useMemo(() => {
    const vistas = new Set()
    return Object.values(nivelInfo).flatMap(n => n.pool()).filter(q => {
      const k = q.id ?? get(q.pregunta, 'es')
      if (vistas.has(k)) return false
      vistas.add(k); return true
    })
  }, [nivelInfo])
  const nivelesResumen = Object.values(nivelInfo).map(n => ({ label: get(n.label, lang), total: n.pool().length }))

  // Qué se practica (schema.org `teaches`). El id de examen suele coincidir
  // con el del juego; cuando lleva el sufijo "-test" se prueba también sin él
  // ("analiza-frases-test" → "analiza-frases"). Si no hay ficha, no se
  // declara nada: mejor omitir la propiedad que inventarse la habilidad.
  const teaches = skillsFor(gameId, lang) ?? skillsFor(gameId.replace(/-test$/, ''), lang)

  const quizSchema = <QuizSchema
    name={metaTitle}
    description={metaDesc}
    path={`/examen/${gameId}`}
    lang={lang}
    subject={tituloStr}
    questions={schemaQuestions}
    teaches={teaches} />

  function repetir(nivel) {
    setIdx(0); setResultados([]); setMalas([]); setFase('jugando'); setNivelSel(nivel); setVez(v => v + 1)
  }

  // ── Handlers ──────────────────────────────────────────────────────────────
  function elegir(k) {
    if (resuelta) return
    const q = pool[idx]
    if (q.orden[k] === indiceCorrecto(q)) return setResultados(r => [...r, true])
    setMalas(m => [...m, k])
    if (malas.length + 1 >= INTENTOS) setResultados(r => [...r, false])
  }

  function siguiente() {
    if (idx + 1 < pool.length) { setIdx(i => i + 1); setMalas([]); return }
    // Guardar resultado en Firebase si hay usuario autenticado
    const timeSpent = startRef.current ? Math.round((Date.now() - startRef.current) / 1000) : 0
    // El score es el PORCENTAJE de aciertos, como en MechanicExam. No va a
    // rankings ni récords (en activity.js son solo para type === 'juego'), y
    // la nota del profesor sale de aciertos, total y paraAprobar.
    const score = Math.round((aciertos / pool.length) * 100)
    const actividad = {
      type: 'examen', game: gameId, category: gameId, score, passed: aciertos >= PARA_APROBAR, timeSpent, coinsEarned: aciertos * 20,
      aciertos, total: pool.length, paraAprobar: PARA_APROBAR,
    }
    setAcabado(actividad)
    trackFin('examen', gameId, { score, level: nivelSel ?? '' })
    if (user) saveActivity(user.uid, { ...actividad, userName: user.displayName, userPhoto: user.photoURL }).catch(() => {})
    setFase('resultado')
  }

  // ── RETO DE CLASE (?reto=CODIGO): deberes o partida en directo ──────────
  // Con el mismo banco, a través del adaptador de PreguntaTest
  const codigoReto = new URLSearchParams(location.search).get('reto')
  if (codigoReto) {
    return <ExamenReto codigo={codigoReto} gameId={gameId} title={titulo} pageMeta={pageMeta}
      levels={nivelesDeTest(nivelInfo)} genRound={retoGen} isCorrect={esCorrectaTest}
      renderQuestion={({ round, phase, onAnswer, l, qIndex }) => <PreguntaTest key={qIndex} ronda={round} revelado={phase === 'result'} onResponder={onAnswer} l={l} />} />
  }

  // ── PANTALLA: SELECTOR DE NIVEL ───────────────────────────────────────────
  if (!nivelSel) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {pageMeta}{quizSchema}
        <div className="max-w-sm w-full text-center">
          <MigasExamen id={gameId} titulo={tituloStr} path={examRoute(gameId)} />
          <ArteExamen id={gameId} emoji={emoji} />
          <CabeceraExamen titulo={tituloStr} preguntas={banco.length} />
          <div className="flex flex-col gap-3">
            {Object.entries(nivelInfo).map(([key, info]) => (
              <button key={key} onClick={() => setNivelSel(key)}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-2xl px-6 py-4 text-left transition-all flex items-center justify-between group">
                <div>
                  <p className="text-white font-bold">{get(info.label, lang)}</p>
                  <p className="text-white/30 text-xs mt-0.5">
                    {info.pool().length} {tr({ es: 'preguntas disponibles', en: 'questions available', ca: 'preguntes disponibles' })}
                  </p>
                </div>
                <svg className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
          {otroExamen && (
            <>
              <p className="mt-6 mb-3 text-white/30 text-xs uppercase tracking-widest">
                {tr({ es: 'O pruébalo de otra forma', en: 'Or try it another way', ca: 'O prova-ho d’una altra manera' })}
              </p>
              <Link to={localPath(otroExamen.path)}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-2xl px-6 py-4 text-left transition-all flex items-center gap-3">
                <span className="text-2xl">{otroExamen.emoji}</span>
                <span>
                  <span className="block text-white font-bold">{get(otroExamen.label, lang)}</span>
                  <span className="block text-white/30 text-xs mt-0.5">{get(otroExamen.desc, lang)}</span>
                </span>
              </Link>
            </>
          )}

          <EnviarClase ancho className="mt-6" />
          <div className="mt-3 text-left"><ConAmigos gameId={gameId} levels={nivelesDeTest(nivelInfo)} title={titulo} /></div>

        </div>
        <EjemplosExamen niveles={nivelesResumen} preguntas={banco} titulo={tituloStr} />
        <DescubreTuthor id={gameId} className="mt-10 max-w-md w-full" conClase={false} />
      </div>
    )
  }

  // ── PANTALLA: RESULTADO ───────────────────────────────────────────────────
  if (fase === 'resultado') {
    return (
      <>
        {pageMeta}{quizSchema}
        <ResultadoExamen id={gameId} titulo={`${tituloStr} · ${get(nivelInfo[nivelSel].label, lang)}`} resultados={resultados} actividad={acabado}
          dibujo={<ArteExamen id={gameId} emoji={emoji} />}
          onRepetir={() => repetir(nivelSel)} acciones={[
            Object.keys(nivelInfo).length > 1 && { label: tr({ es: 'Cambiar de nivel', en: 'Change level', ca: 'Canviar de nivell' }), onClick: () => repetir(null) },
            { label: <DondeVuelve to={backTo} />, to: backTo },
          ].filter(Boolean)} />
      </>
    )
  }

  // ── PANTALLA: JUGANDO ─────────────────────────────────────────────────────
  const q = pool[idx]
  if (!q) return null
  const opciones = q.orden.map(i => get(q.opciones, lang)[i])

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-3 sm:px-4 py-4">
      {pageMeta}
      <HudExamen titulo={`${tr({ es: 'Examen', en: 'Exam', ca: 'Examen' })} · ${tituloStr}`} i={idx} total={pool.length} resultados={resultados} corrigiendo={resuelta} salir={{ to: backTo }} />
      <div className="w-full max-w-[480px]">
        <PreguntaOpciones key={idx} emoji={q.emoji} pregunta={get(q.pregunta, lang)} opciones={opciones} onElegir={elegir}
          malas={malas} buena={resuelta ? q.orden.indexOf(indiceCorrecto(q)) : null} explicacion={get(q.explicacion, lang)}
          aviso={malas.length
            ? tr({ es: '✗ Esa no es. Te queda otro intento.', en: '✗ Not that one. You have one more try.', ca: '✗ Aquesta no és. Et queda un altre intent.' })
            : tr({ es: 'Dos intentos por pregunta', en: 'Two tries per question', ca: 'Dos intents per pregunta' })} />
      </div>
      {resuelta && <SiguienteExamen ok={resultados[idx]} ultima={idx + 1 >= pool.length} onClick={siguiente} />}
    </div>
  )
}
