import { useState, useRef } from 'react'
import { IconoIntro } from '../components/IntroJuego'
import { useLocation } from 'react-router-dom'
import { getEventosPorCategoria, calcularMargen, margenDeFecha, EXAMENES_HISTORIA } from '../data/historiaEvents'
import { useLang } from '../context/LangContext'
import PortadaExamen from '../components/PortadaExamen'
import EnviarClase from '../components/EnviarClase'
import PageMeta from '../components/PageMeta'
import QuizSchema from '../components/QuizSchema'
import { skillsFor } from '../data/exerciseSkills'
import { ArteJuego } from '../components/arte'
import CampoRespuesta from '../components/CampoRespuesta'
import DondeVuelve from '../components/DondeVuelve'
import { HudExamen, SiguienteExamen } from '../components/HudExamen'
import RespuestaExamen from '../components/RespuestaExamen'
import ResultadoExamen, { RepasoExamen } from '../components/ResultadoExamen'
import { Vidas } from '../components/RitmoPartida'
import { useGuardaExamen } from '../lib/useExamen'
import { miles, textoAno } from '../lib/numeros'
import { temaPedido } from '../lib/topicCatalog'

// ── PANTALLA INTRO ─────────────────────────────────────────────────────────
function Intro({ examen, eventos, margen, onStart }) {
  const { tr, lt, lang } = useLang()
  const varia = eventos.some(e => margenDeFecha(e.año, margen) < margen)
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-lg w-full">
        {/* Header */}
        <PortadaExamen id="linea-temporal" path="/examen/historia" arte="tuthor-time" soloMateria titulo={lt(examen, 'nombre')} sub={lt(examen, 'descripcion')}
          datos={[{ es: `${eventos.length} fechas`, en: `${eventos.length} dates`, ca: `${eventos.length} dates` }]} />

        {/* Reglas */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4">
          <div className="flex items-start gap-4">
            <IconoIntro emoji="❤️" className="w-6 h-6" />
            <div>
              <p className="font-bold text-white text-sm">{tr({ es: 'Una sola vida', en: 'One life', ca: 'Una sola vida' })}</p>
              <p className="text-white/50 text-xs mt-0.5">{tr({ es: 'Si te equivocas más del margen en una pregunta, el examen acaba. Puedes seguir viendo el resto, pero sin puntuación.', en: 'If you miss by more than the margin on any question, the exam ends. You can keep viewing the rest, but without scoring.', ca: 'Si t’equivoques més del marge en una pregunta, l’examen s’acaba. Pots continuar veient la resta, però sense puntuació.' })}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconoIntro emoji="🎯" className="w-6 h-6" />
            <div>
              <p className="font-bold text-white text-sm">{tr({ es: 'Margen de este examen', en: 'Margin for this exam', ca: 'Marge d’aquest examen' })}: <span className="text-amber-300">{varia && tr({ es: 'hasta ', en: 'up to ', ca: 'fins a ' })}±{miles(margen, lang)} {margen === 1 ? (tr({ es: 'año', en: 'year', ca: 'any' })) : (tr({ es: 'años', en: 'years', ca: 'anys' }))}</span></p>
              <p className="text-white/50 text-xs mt-0.5">{varia ? tr({ es: 'Cuanto más cerca de hoy, menos margen: lo verás en cada fecha.', en: 'The closer to today, the smaller the margin: you’ll see it for each date.', ca: 'Com més a prop d’avui, menys marge: ho veuràs a cada data.' })
                : tr({ es: `Calculado según el rango histórico de los ${eventos.length} eventos. Cuanto más comprimida la época, menos margen.`, en: `Calculated from the historical range of the ${eventos.length} events. The more compressed the era, the less margin.`, ca: `Calculat segons el rang històric dels ${eventos.length} esdeveniments. Com més comprimida és l’època, menys marge.` })}</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <IconoIntro emoji="🏆" className="w-6 h-6" />
            <div>
              <p className="font-bold text-white text-sm">{tr({ es: 'Llegar al final = aprobar', en: 'Reach the end = pass', ca: 'Arribar al final = aprovar' })}</p>
              <p className="text-white/50 text-xs mt-0.5">{tr({ es: 'Cuanto más cerca del año exacto, más puntos. El año exacto da bonus.', en: 'The closer to the exact year, the more points. The exact year gives a bonus.', ca: 'Com més a prop de l’any exacte, més punts. L’any exacte dona bonus.' })}</p>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-bold py-4 rounded-xl transition-colors text-lg"
        >
          {tr({ es: 'Empezar examen →', en: 'Start exam →', ca: 'Començar l’examen →' })}
        </button>
        <EnviarClase ancho className="mt-3" />
      </div>
    </div>
  )
}

const DIF = {
  fácil:   { es: 'fácil', en: 'easy', ca: 'fàcil', cls: 'text-green-400 bg-green-500/10 border-green-500/30' },
  medio:   { es: 'medio', en: 'medium', ca: 'mitjà', cls: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
  difícil: { es: 'difícil', en: 'hard', ca: 'difícil', cls: 'text-red-400 bg-red-500/10 border-red-500/30' },
}

// ── COMPONENTE PRINCIPAL ───────────────────────────────────────────────────
// El tema y el nivel van en la dirección; sin ellos, los Grandes hitos. Otro tema
// u otro nivel es otro examen: la key lo empieza de cero.
export default function ExamenJuego() {
  const { search, state } = useLocation()
  const { tema, nivel } = temaPedido(search, 'historia', 'juego-fechas')
  const examen = EXAMENES_HISTORIA.find(e => e.id === tema) ?? EXAMENES_HISTORIA[0]
  return <Examen key={`${tema}-${nivel}`} examen={examen} nivel={nivel ?? examen.niveles[0]}
    volverA={state?.backPath || (tema ? `/estudiar/historia/${tema}` : '/estudiar/historia')} />
}

function Examen({ examen, nivel, volverA }) {
  const { lang, tr, localPath, lt } = useLang()
  const volver = localPath(volverA)

  const [jugando, setJugando] = useState(false)
  const [eventos] = useState(() => getEventosPorCategoria(examen.id, nivel))
  const [i, setI] = useState(0)
  const [respuestas, setRespuestas] = useState([]) // { año, diff, dentro, puntos }, una por fecha
  const [ac, setAc] = useState(false) // el año que se escribe es a. C.
  const [acabado, setAcabado] = useState(null)
  const inicio = useRef(0)
  const margenExamen = calcularMargen(examen.id, nivel)
  const margen = eventos[i] ? margenDeFecha(eventos[i].año, margenExamen) : margenExamen // el de esta fecha
  useGuardaExamen(acabado)

  function empieza() {
    setI(0); setRespuestas([]); setAcabado(null); setAc(todoAC)
    setJugando(true)
    inicio.current = Date.now()
  }

  // Una sola vida: con el primer fallo ya está suspendido, pero se puede
  // seguir hasta el final (sin puntos)
  const total = eventos.length
  const dentro = respuestas.filter(r => r.dentro).length
  const vivo = dentro === respuestas.length
  // Solo se pregunta si es a. C. en los exámenes donde los hay
  const hayAC = eventos.some(e => e.año < 0)
  const todoAC = hayAC && eventos.every(e => e.año < 0)

  function responde(texto) {
    const n = parseInt(texto, 10)
    if (Number.isNaN(n)) return
    const año = ac ? -Math.abs(n) : n
    const diff = Math.abs(año - eventos[i].año)
    const puntos = !vivo || diff > margen ? 0 : diff === 0 ? 150 : Math.round(100 * (1 - diff / margen))
    setRespuestas([...respuestas, { año, diff, dentro: diff <= margen, puntos }])
  }

  function sigue() {
    if (i + 1 < total) { setI(i + 1); setAc(todoAC); return }
    const puntos = respuestas.reduce((s, r) => s + r.puntos, 0)
    setAcabado({
      type: 'examen', game: 'juego-fechas', category: examen.id,
      score: puntos, aciertos: dentro, total, paraAprobar: total, passed: vivo,
      coinsEarned: Math.min(Math.floor(puntos / 10), 200),
      timeSpent: Math.round((Date.now() - inicio.current) / 1000),
    })
  }

  const titulo = lt(examen, 'nombre')
  const nombre = tr({ es: `Examen Historia — ${titulo}`, en: `History Exam — ${titulo}`, ca: `Examen Història — ${titulo}` })
  const meta = <>
    <PageMeta title={nombre} path="/examen/historia" lang={lang}
      description={tr({ es: 'Adivina el año de los eventos históricos. Feedback y puntuación inmediata.', en: 'Guess the year of historical events. Instant feedback and scoring.', ca: 'Endevina l’any dels esdeveniments històrics. Correcció i puntuació immediates.' })} />
    <QuizSchema name={nombre} path="/examen/historia" lang={lang} level="secondary" teaches={skillsFor('tuthor-time', lang)}
      description={tr({ es: 'Adivina el año de los eventos históricos.', en: 'Guess the year of historical events. Instant feedback.', ca: 'Endevina l’any dels esdeveniments històrics.' })}
      subject={tr({ es: 'Historia', en: 'History', ca: 'Història' })} />
  </>

  if (!jugando) {
    return (
      <div className="relative z-10">
        {meta}
        <Intro examen={examen} eventos={eventos} margen={margenExamen} onStart={empieza} />
      </div>
    )
  }

  if (acabado) {
    return (
      <>
        {meta}
        <ResultadoExamen id="linea-temporal" tema={examen.id} titulo={titulo} resultados={respuestas.map(r => r.dentro)} actividad={acabado}
          datos={[
            { label: tr({ es: 'Puntos', en: 'Points', ca: 'Punts' }), value: acabado.score, emoji: '🏆' },
            { label: tr({ es: 'Años exactos', en: 'Exact years', ca: 'Anys exactes' }), value: respuestas.filter(r => r.diff === 0).length, emoji: '⭐' },
          ]}
          mensaje={vivo ? undefined : tr({
            es: `Fallaste en la pregunta ${respuestas.findIndex(r => !r.dentro) + 1}: solo hay una vida.`,
            en: `You missed question ${respuestas.findIndex(r => !r.dentro) + 1}: there is only one life.`,
            ca: `Has fallat a la pregunta ${respuestas.findIndex(r => !r.dentro) + 1}: només hi ha una vida.`,
          })}
          dibujo={<ArteJuego slug="tuthor-time" className="w-full aspect-video block" />} onRepetir={empieza} acciones={[{ label: <DondeVuelve to={volver} />, to: volver }]}>
          <RepasoExamen filas={eventos.map((ev, n) => ({
            bien: respuestas[n].dentro, texto: lt(ev, 'nombre'),
            detalle: respuestas[n].diff === 0 ? `⭐ ${textoAno(ev.año, lang)}` : `${textoAno(respuestas[n].año, lang)} → ${textoAno(ev.año, lang)}`,
          }))} />
        </ResultadoExamen>
      </>
    )
  }

  const ev = eventos[i]
  if (!ev) return null
  const r = respuestas[i]
  const anos = n => `${miles(n, lang)} ${tr(n === 1 ? { es: 'año', en: 'year', ca: 'any' } : { es: 'años', en: 'years', ca: 'anys' })}`
  const comoHaIdo = r && (r.diff === 0 ? tr({ es: '⭐ ¡año exacto!', en: '⭐ exact year!', ca: '⭐ any exacte!' })
    : tr({ es: `te has ido ${anos(r.diff)}`, en: `${anos(r.diff)} off`, ca: `te n’has anat ${anos(r.diff)}` }))

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {meta}
      <HudExamen titulo={titulo} i={i} total={total} resultados={respuestas.map(x => x.dentro)} corrigiendo={!!r} salir={{ to: volver }}
        extra={<Vidas quedan={vivo ? 1 : 0} de={1} />} reserva={0} />
      <div className="w-full max-w-[480px]">
        <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h2 className="font-black text-white text-xl leading-tight">{lt(ev, 'nombre')}</h2>
            <span className={`text-xs font-bold px-2 py-1 rounded-full border shrink-0 ${DIF[ev.dificultad]?.cls ?? ''}`}>{tr(DIF[ev.dificultad] ?? { es: ev.dificultad })}</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">{lt(ev, 'descripcion')}</p>
        </div>
        <p role="status" className="min-h-[1.25rem] text-center text-sm leading-tight my-2.5 text-white/50">
          {vivo || !r ? <>{tr({ es: 'Vale con', en: 'You can be up to', ca: 'Val amb' })} <b className="text-amber-300">±{anos(margen)}</b>{tr({ es: '', en: ' off', ca: '' })}</>
            : tr({ es: 'Ya no puntúa, pero puedes seguir hasta el final', en: 'It no longer scores, but you can keep going to the end', ca: 'Ja no puntua, però pots continuar fins al final' })}
        </p>
        {r ? <RespuestaExamen bien={r.dentro} respuesta={textoAno(ev.año, lang)} dato={<>{comoHaIdo}{r.puntos > 0 && ` · +${r.puntos}`}</>} />
          : <>
            {hayAC && (
              <div className="flex justify-center gap-2 mb-2.5">
                {[[true, tr({ es: 'a. C.', en: 'BC', ca: 'aC' })], [false, tr({ es: 'd. C.', en: 'AD', ca: 'dC' })]].map(([v, texto]) => (
                  <button key={texto} type="button" aria-pressed={ac === v} onClick={() => setAc(v)}
                    className={`px-5 py-1.5 rounded-lg border font-bold transition-colors ${ac === v ? 'bg-amber-500/20 border-amber-400/60 text-amber-300' : 'bg-white/[0.04] border-white/10 text-white/50 hover:text-white'}`}>{texto}</button>
                ))}
              </div>
            )}
            <CampoRespuesta key={i} numero onEnviar={responde} placeholder={tr({ es: '¿En qué año?', en: 'What year?', ca: 'En quin any?' })} />
          </>}
      </div>
      {r && <SiguienteExamen ok={r.dentro} ultima={i + 1 >= total} onClick={sigue} />}
    </div>
  )
}
