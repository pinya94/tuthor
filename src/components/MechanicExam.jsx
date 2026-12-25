/**
 * MechanicExam — examen que usa la MECÁNICA de un juego (no un test de texto).
 * 10 rondas, sin cronómetro, con explicación al responder y nota final.
 * Lo usan los exámenes de Fuerza Neta y Balanza.
 *
 * Props:
 *   gameId        string  — para saveActivity (p.ej. 'balanza-test')
 *   badge/title/sub  {es,en,ca}  — textos de la intro
 *   metaTitle/metaDesc {es,en,ca} — SEO
 *   metaPath      string  — p.ej. '/examen/balanza-test'
 *   subjectSchema string  — materia para QuizSchema
 *   backGamePath  string  — ruta del juego (arcade)
 *   backGameState object  — (opcional) state para el enlace al juego, p.ej. { tema } para abrirlo ya en ese mapa
 *   playLabel     {es,en,ca} — etiqueta del botón "modo arcade"
 *   genRound      () => round
 *   isCorrect     (round, answer) => boolean
 *   renderQuestion ({ round, phase, answer, onAnswer }) => JSX  (dibuja la mecánica + input + feedback)
 */
import { useState, useRef, useEffect, useMemo } from 'react'
import { examRoute } from '../lib/exams'
import MigasExamen from './MigasExamen'
import PruebaPregunta from './PruebaPregunta'
import { conEjercicios } from '../lib/seoTitulos'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import CoinsAnimation from './CoinsAnimation'
import PageMeta from './PageMeta'
import QuizSchema from './QuizSchema'
import { skillsFor } from '../data/exerciseSkills'
import { ArteJuego, ARTE_JUEGOS, slugDeRuta } from './arte'
import { BarrasNivel, AnilloNota } from './Iconos'
import { nivelDeClave, esClaveDeNivel } from '../lib/niveles'
import { FICHAS_JUEGO_SLUGS } from '../data/fichasJuegoSlugs'
import DescubreTuthor from './DescubreTuthor'
import EnviarClase from './EnviarClase'
import InvitaRegistro from './InvitaRegistro'
import { trackFin } from '../lib/analytics'
import ExamenReto from './reto/ExamenReto'
import ConAmigos from './reto/ConAmigos'

const TOTAL = 10
// Rondas de ejemplo por nivel que se publican en el JSON-LD. Con 3 niveles
// típicos salen ~18 preguntas por examen, dentro del tope de QuizSchema.
const SCHEMA_SAMPLES_PER_LEVEL = 6

function tr(obj, l) { return obj?.[l] ?? obj?.es ?? '' }
// Los títulos de los exámenes llegan con emoji delante ('📍 Examen: …'); en
// su lugar se pinta el arte del juego.
const sinEmoji = s => String(s || '').replace(/^(?:\p{Extended_Pictographic}|\u{FE0F}|\u{200D}|\u{20E3}|\s)+/u, '')

const L = {
  q:      { es: 'Pregunta', en: 'Question', ca: 'Pregunta' },
  of:     { es: 'de', en: 'of', ca: 'de' },
  r1t:    { es: '10 preguntas', en: '10 questions', ca: '10 preguntes' },
  r1d:    { es: 'Con la mecánica del juego. Sin límite de tiempo.', en: 'Using the game mechanic. No time limit.', ca: 'Amb la mecànica del joc. Sense límit de temps.' },
  r2t:    { es: 'Explicación tras cada respuesta', en: 'Explanation after each answer', ca: 'Explicació després de cada resposta' },
  r2d:    { es: 'Verás por qué es correcto, con el cálculo.', en: 'You’ll see why it’s correct, with the calculation.', ca: 'Veuràs per què és correcte, amb el càlcul.' },
  r3t:    { es: 'Puntuación final', en: 'Final score', ca: 'Puntuació final' },
  r3d:    { es: 'Cuántas has acertado sobre 10.', en: 'How many you got right out of 10.', ca: 'Quantes n’has encertat sobre 10.' },
  start:  { es: 'Empezar examen →', en: 'Start exam →', ca: 'Començar examen →' },
  chooseLevel: { es: 'Elige tu nivel', en: 'Choose your level', ca: 'Tria el teu nivell' },
  back:   { es: '← Volver al juego', en: '← Back to game', ca: '← Tornar al joc' },
  next:   { es: 'Siguiente →', en: 'Next →', ca: 'Següent →' },
  finish: { es: 'Ver resultados →', en: 'See results →', ca: 'Veure resultats →' },
  done:   { es: 'Examen completado', en: 'Exam complete', ca: 'Examen completat' },
  hits:   { es: 'aciertos de 10', en: 'correct out of 10', ca: 'encerts de 10' },
  retry:  { es: '▶ Repetir examen', en: '▶ Retry exam', ca: '▶ Repetir examen' },
}

// «Cómo es este examen», debajo de los niveles. Antes, lo único que veía el
// buscador en estas páginas eran ~500 caracteres de plantilla (los tres
// rótulos fijos y los niveles): ver EjemplosExamen.jsx y la memoria
// «adsense-contenido-poco-valor». Aquí va la descripción propia del examen,
// los niveles en prosa, las rondas de ejemplo en texto cuando el examen sabe
// describirlas (schemaQuestion) y el enlace a la guía del juego.
function ComoEsExamen({ desc, levels, ejemplos, slug, titulo, l }) {
  const { localPath } = useLang()
  const t = o => tr(o, l)
  const ficha = slug && FICHAS_JUEGO_SLUGS.has(slug)
  return (
    <section className="max-w-md w-full mt-10 text-left">
      <h2 className="text-white font-black text-xl mb-2">{t({ es: 'Cómo es este examen', en: 'What this exam is like', ca: 'Com és aquest examen' })}</h2>
      <p className="text-white/55 text-sm leading-relaxed mb-3">{desc}</p>
      {levels.length > 1 && (
        <ul className="text-white/55 text-sm leading-relaxed mb-5 list-disc pl-5 space-y-1">
          {levels.map(lv => <li key={lv.key}><b className="text-white/80">{t(lv.label)}:</b> {t(lv.hint)}</li>)}
        </ul>
      )}
      {ejemplos.length > 0 && (
        <details className="mb-5">
          <summary className="cursor-pointer text-[#EDAE49] text-sm font-semibold mb-3">{t({ es: 'Más preguntas de ejemplo, con su respuesta', en: 'More sample questions, with answers', ca: 'Més preguntes d’exemple, amb la resposta' })}</summary>
          <ol className="space-y-3 mb-5">
            {ejemplos.map((q, i) => {
              const opciones = q.wrongAnswers?.length ? [q.correctAnswer, ...q.wrongAnswers].sort((a, b) => String(a).localeCompare(String(b), l)) : []
              return (
                <li key={i} className="rounded-2xl bg-[#141b2e] border border-white/[0.08] p-4">
                  <p className="text-white font-semibold text-sm mb-2">{i + 1}. {q.question}</p>
                  {opciones.length > 0 && (
                    <ul className="text-white/60 text-sm space-y-1 mb-2 list-disc pl-5">{opciones.map(o => <li key={o}>{o}</li>)}</ul>
                  )}
                  <details className="text-sm">
                    <summary className="cursor-pointer text-[#EDAE49] font-semibold select-none">{t({ es: 'Ver la respuesta', en: 'Show the answer', ca: 'Veure la resposta' })}</summary>
                    <p className="text-green-400 font-semibold mt-2">✅ {q.correctAnswer}</p>
                  </details>
                </li>
              )
            })}
          </ol>
        </details>
      )}
      {ficha && (
        <Link to={localPath('/info/juegos/' + slug)} className="text-[#EDAE49] text-sm font-semibold hover:underline">
          {t({ es: 'Guía de ' + titulo + ': cómo se juega y qué se aprende →', en: titulo + ' guide: how to play and what you learn →', ca: 'Guia de ' + titulo + ': com es juga i què s’aprèn →' })}
        </Link>
      )}
    </section>
  )
}

function Intro({ badge, title, sub, levels, onSelect, backGamePath, backGameState, arte, l, desc, ejemplos, slug, gameId, playLabel, genRound, isCorrect, renderQuestion }) {
  // Un solo nivel = la mecánica no tiene un eje de dificultad real que
  // ofrecer (p.ej. Órbita: acierto/fallo binario, no hay "más o menos
  // preciso" con sentido). En ese caso no tiene sentido la pantalla de
  // "elige tu nivel" con una sola opción: se salta directa a un botón único.
  const single = levels.length === 1 ? levels[0] : null
  // Barras de dificultad solo si TODOS los niveles son dificultades; si son
  // modos (por nombre / por función…) se quedan sin icono.
  const conBarras = levels.every(lv => esClaveDeNivel(lv.difficulty ?? lv.key))
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <MigasExamen id={gameId} titulo={sinEmoji(tr(title, l))} path={examRoute(gameId)} />
        {arte && <ArteJuego slug={arte} className="w-full max-w-[220px] mx-auto aspect-video block mb-4" />}
        <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-2">{tr(badge, l)}</p>
        <h1 className="text-3xl font-black text-white text-center mb-1">{sinEmoji(tr(title, l))}</h1>
        <p className="text-white/40 text-sm text-center mb-6">{tr(sub, l)}</p>
        <ul className="flex flex-wrap justify-center gap-1.5 mb-6">
          {[L.r1t, { es: 'Sin reloj', en: 'No timer', ca: 'Sense rellotge' }, { es: 'Con explicación', en: 'With explanations', ca: 'Amb explicació' }, { es: 'Gratis, sin registro', en: 'Free, no sign-up', ca: 'Gratis, sense registre' }].map(d => (
            <li key={tr(d, l)} className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-1 text-white/70 text-xs font-semibold">{tr(d, l)}</li>
          ))}
        </ul>
        {single ? (
          <button onClick={() => onSelect(single.difficulty)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] mb-4">
            {tr(L.start, l)}
          </button>
        ) : (
          <>
            <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-3">{tr(L.chooseLevel, l)}</p>
            <div className="flex flex-col gap-3 mb-4">
              {levels.map((lv, i) => (
                <button key={lv.key} onClick={() => onSelect(lv.difficulty)}
                  className="w-full bg-[#141b2e] hover:bg-[#1a2238] border border-white/[0.08] hover:border-[#EDAE49]/50 rounded-2xl px-5 py-4 text-left transition-all flex items-center gap-4 group">
                  {conBarras && <BarrasNivel n={nivelDeClave(lv.difficulty ?? lv.key, i)} className="w-6 h-6 shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold">{tr(lv.label, l)}</p>
                    <p className="text-white/40 text-xs mt-0.5">{tr(lv.hint, l)}</p>
                  </div>
                  <span className="text-white/30 group-hover:text-[#EDAE49] font-black text-lg transition-colors">→</span>
                </button>
              ))}
            </div>
          </>
        )}
        <EnviarClase ancho className="mb-3" />
        <ConAmigos gameId={gameId} levels={levels} title={title} />
        {/* A dónde lleva, no «Volver»: quien entra por aquí no viene de ningún sitio */}
        {slug && (
          <Link to={backGamePath} state={backGameState} className="block text-center mt-4 text-white/70 hover:text-white text-sm font-semibold underline underline-offset-4 decoration-white/25">
            {tr(playLabel, l).includes('←') ? tr({ es: 'Jugar al juego', en: 'Play the game', ca: 'Jugar al joc' }, l) : tr(playLabel, l)}
          </Link>
        )}
      </div>
      <PruebaPregunta gameId={gameId} niveles={levels} genRound={genRound} isCorrect={isCorrect} renderQuestion={renderQuestion} l={l} onEmpezar={lv => onSelect(lv.difficulty)} />
      <ComoEsExamen desc={desc} levels={levels} ejemplos={ejemplos} slug={slug} titulo={sinEmoji(tr(title, l)).replace(/^(Examen|Exam)\s*(de |d’|:)?\s*/i, '')} l={l} />
      <DescubreTuthor className="mt-10 max-w-md w-full" conClase={false} />
    </div>
  )
}

function ExamEnd({ score, results, onRetry, backGamePath, backGameState, playLabel, title, arte, l, invitacion }) {
  const pct = score / TOTAL
  const msg = {
    es: score === TOTAL ? '¡Perfecto! Dominas el tema.' : pct >= 0.8 ? 'Muy bien. Repasa los fallos y lo clavas.' : pct >= 0.6 ? 'Bien encaminado. Sigue practicando.' : pct >= 0.4 ? 'Hay margen de mejora. ¡Repasa!' : 'Practica un poco más. ¡Tú puedes!',
    en: score === TOTAL ? 'Perfect! You’ve mastered it.' : pct >= 0.8 ? 'Very good. Review your misses and nail it.' : pct >= 0.6 ? 'On the right track. Keep practising.' : pct >= 0.4 ? 'Room to improve. Revise!' : 'Practise a bit more. You’ve got this!',
    ca: score === TOTAL ? 'Perfecte! Domines el tema.' : pct >= 0.8 ? 'Molt bé. Repassa els errors i ho clavaràs.' : pct >= 0.6 ? 'Bon camí. Continua practicant.' : pct >= 0.4 ? 'Hi ha marge de millora. Repassa!' : 'Practica una mica més. Tu pots!',
  }[l]
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] overflow-hidden mb-5">
          {arte && (
            <div className="border-b border-white/[0.06] px-6 pt-4 pb-2">
              <ArteJuego slug={arte} className="w-full max-w-[220px] mx-auto aspect-video block" />
            </div>
          )}
          <div className="px-6 py-6 text-center">
            <p className="text-white/40 text-sm mb-3">{sinEmoji(tr(title, l)) || tr(L.done, l)}</p>
            <AnilloNota valor={score} total={TOTAL} className="w-32 h-32 mx-auto" />
            <p className="text-white/50 text-sm mt-2">{tr(L.hits, l)}</p>
            <p className="text-[#EDAE49] font-bold mt-3">{msg}</p>

            <div className="flex gap-1.5 flex-wrap justify-center mt-5">
              {results.map((ok, i) => (
                <div key={i} className={`flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold tabular-nums ${ok ? 'bg-green-400/15 text-green-300 ring-1 ring-green-400/40' : 'bg-red-400/15 text-red-300 ring-1 ring-red-400/40'}`}>
                  {i + 1}
                </div>
              ))}
            </div>
            {invitacion}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button onClick={onRetry} className="w-full py-4 rounded-xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
            {tr(L.retry, l)}
          </button>
          <Link to={backGamePath} state={backGameState} className="w-full py-3 rounded-xl bg-white/[0.06] border border-white/[0.12] text-white/80 font-bold hover:bg-white/[0.12] hover:text-white transition-colors text-center">
            {tr(playLabel, l)}
          </Link>
        </div>
        <DescubreTuthor className="mt-5" />
      </div>
    </div>
  )
}

export default function MechanicExam({
  gameId, badge, title, sub, metaTitle, metaDesc, metaPath, subjectSchema,
  backGamePath, backGameState, playLabel, levels, genRound, isCorrect, renderQuestion,
  schemaQuestion,
}) {
  const { lang } = useLang()
  const { user } = useAuth()
  const { search } = useLocation()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'

  const [screen, setScreen] = useState('intro')  // intro | playing | end
  const [rounds, setRounds] = useState([])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [results, setResults] = useState([])
  const [phase, setPhase] = useState('choose')   // choose | result
  const [answer, setAnswer] = useState(null)
  const [acabado, setAcabado] = useState(null) // lo que se guarda en la cuenta al terminar

  const scoreRef = useRef(0)
  const startRef = useRef(null)
  const diffRef = useRef(null)
  useEffect(() => { scoreRef.current = score }, [score])

  useEffect(() => {
    if (screen === 'end') trackFin('examen', gameId, { score: Math.round((scoreRef.current / TOTAL) * 100), level: diffRef.current ?? '' })
  }, [screen, gameId])

  useEffect(() => {
    if (screen !== 'end' || !acabado || !user?.uid) return
    saveActivity(user.uid, { ...acabado, userName: user.displayName, userPhoto: user.photoURL }).catch(() => {})
  }, [screen, user, acabado])

  function startExam(difficulty) {
    diffRef.current = difficulty
    setRounds(Array.from({ length: TOTAL }, () => genRound(difficulty)))
    setIdx(0); setScore(0); setResults([])
    setPhase('choose'); setAnswer(null)
    startRef.current = Date.now()
    setScreen('playing')
  }

  function onAnswer(a) {
    if (phase !== 'choose') return
    const ok = isCorrect(rounds[idx], a)
    setAnswer(a)
    setPhase('result')
    if (ok) setScore(s => s + 1)
    setResults(r => [...r, ok])
  }

  function next() {
    if (idx + 1 >= TOTAL) {
      setAcabado({
        type: 'examen', game: gameId, category: gameId,
        score: Math.round((score / TOTAL) * 100), aciertos: score, total: TOTAL, passed: score >= 5, coinsEarned: Math.round((score / TOTAL) * 200),
        timeSpent: startRef.current ? Math.round((Date.now() - startRef.current) / 1000) : 0,
      })
      setScreen('end'); return
    }
    setIdx(i => i + 1); setPhase('choose'); setAnswer(null)
  }

  // Añade «ejercicios con solución» si el título no lo dice (lib/seoTitulos.js)
  const pageMeta = <PageMeta title={conEjercicios(tr(metaTitle, l), l)} description={tr(metaDesc, l)} path={metaPath} lang={lang} />
  // Preguntas de ejemplo para el JSON-LD. Estos exámenes no tienen banco de
  // preguntas: cada ronda la GENERA genRound(), así que no hay nada que
  // publicar tal cual. Se generan unas cuantas rondas aquí y cada examen las
  // traduce a texto con su propio `schemaQuestion(round, lang)` — porque solo
  // él sabe qué es una ronda suya (una frase que analizar, una balanza, un
  // punto en un plano).
  //
  // Sin `schemaQuestion` no se publica NADA, a propósito: mejor un examen sin
  // preguntas en el schema que un schema con preguntas inventadas o con un
  // texto que no se entiende fuera de su dibujo.
  //
  // Semilla estable no: genRound() es aleatorio y cada build publicaría
  // ejemplos distintos para la misma URL. Es asumible —son ejemplos
  // representativos, no un temario cerrado— y a cambio Google ve variedad
  // real del ejercicio en vez de las mismas diez frases siempre.
  const schemaQuestions = useMemo(() => {
    if (typeof schemaQuestion !== 'function' || !levels?.length) return undefined
    const out = []
    for (const lv of levels) {
      for (let i = 0; i < SCHEMA_SAMPLES_PER_LEVEL; i++) {
        try {
          const q = schemaQuestion(genRound(lv.difficulty ?? lv.key ?? lv), l)
          if (q?.question && q?.correctAnswer) out.push(q)
        } catch { /* una ronda que no se puede describir no rompe la página */ }
      }
    }
    return out.length ? out : undefined
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [l, metaPath])

  // Qué se practica con este ejercicio. El id del juego sale de backGamePath
  // ("/juegos/portero" → "portero"), que estas páginas ya declaran: no hace
  // falta un dato nuevo ni un mapa de equivalencias aparte.
  //
  // Importa sobre todo en los exámenes cuya ronda es un DIBUJO (portero,
  // trayectoria, geomapa…): ahí no se pueden publicar preguntas sin que
  // pierdan el sentido fuera de su gráfico, así que esto es lo único honesto
  // que se puede declarar — y es además como se busca ("ejercicios para
  // practicar razonamiento espacial").
  const teaches = skillsFor(backGamePath?.split('/').filter(Boolean).pop(), l)

  const quizSchema = <QuizSchema name={tr(metaTitle, l)} description={tr(metaDesc, l)} path={metaPath} lang={lang} subject={subjectSchema} level="secondary" questions={schemaQuestions} teaches={teaches} />

  // Arte del juego del que sale el examen (los que vuelven a /estudiar no tienen).
  const slug = slugDeRuta(backGamePath)
  const arte = slug && ARTE_JUEGOS[slug] ? slug : null

  // Una ronda de ejemplo por nivel (hasta 3), de las que ya se generan para el schema.
  const ejemplos = (() => {
    if (!schemaQuestions) return []
    const por = Math.max(1, Math.floor(schemaQuestions.length / Math.max(1, levels.length)))
    return levels.map((_, i) => schemaQuestions[i * por]).filter(Boolean).slice(0, 3)
  })()
  // Abierto como reto de clase (?reto=CODIGO): deberes o partida en directo,
  // con este mismo generador, corrección y pantalla de pregunta
  const codigoReto = new URLSearchParams(search).get('reto')
  if (codigoReto) return <ExamenReto codigo={codigoReto} gameId={gameId} title={title} levels={levels} genRound={genRound} isCorrect={isCorrect} renderQuestion={renderQuestion} pageMeta={pageMeta} />

  if (screen === 'intro') return <>{pageMeta}{quizSchema}<Intro badge={badge} title={title} sub={sub} levels={levels} onSelect={startExam} backGamePath={backGamePath} backGameState={backGameState} arte={arte} l={l} desc={tr(metaDesc, l)} ejemplos={ejemplos} slug={slugDeRuta(backGamePath)} gameId={gameId} playLabel={playLabel} genRound={genRound} isCorrect={isCorrect} renderQuestion={renderQuestion} /></>
  if (screen === 'end') return (
    <>{pageMeta}{quizSchema}
      <ExamEnd score={score} results={results} onRetry={() => startExam(diffRef.current)} backGamePath={backGamePath} backGameState={backGameState} playLabel={playLabel} title={title} arte={arte} l={l} invitacion={user === null && acabado && <InvitaRegistro actividad={acabado} />} />
      {score > 0 && <CoinsAnimation coins={Math.round((score / TOTAL) * 200)} />}
    </>
  )

  const round = rounds[idx]
  if (!round) return null
  const isLast = idx + 1 >= TOTAL

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-2 sm:px-4 py-5">
      {pageMeta}{quizSchema}
      {/* Header */}
      {/* Progreso como barra segmentada a todo el ancho: los puntos a la
          derecha del título saltaban de línea en un móvil. */}
      <div className="w-full max-w-[520px] mb-3 px-1">
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <p className="text-white/40 text-xs uppercase tracking-widest truncate">{tr(badge, l)}</p>
          <p className="text-white font-bold text-sm tabular-nums shrink-0">{idx + 1}/{TOTAL} · {score}</p>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: TOTAL }).map((_, i) => {
            const bg = results[i] === undefined ? (i === idx ? 'bg-white/60' : 'bg-white/15') : results[i] ? 'bg-green-500' : 'bg-red-500'
            return <div key={i} className={`flex-1 h-1.5 rounded-full ${bg} transition-colors`} />
          })}
        </div>
      </div>

      {/* Mecánica del juego (diagrama + input + feedback) */}
      <div className="w-full max-w-[520px]">
        {renderQuestion({ round, phase, answer, onAnswer, l, qIndex: idx })}
      </div>

      {phase === 'result' && (
        <div className="w-full max-w-[520px] px-1 mt-3">
          <button onClick={next}
            className="w-full py-3 rounded-xl bg-[#EDAE49] text-black font-black hover:bg-amber-300 transition">
            {isLast ? tr(L.finish, l) : tr(L.next, l)}
          </button>
        </div>
      )}
    </div>
  )
}
