import { useState, useEffect, useMemo } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { CICLOS, getPasos, getCorrectPosCiclo } from '../data/ciclosCientificos'
import { useLang } from '../context/LangContext'
import SEOHead from '../components/SEOHead'
import QuizSchema from '../components/QuizSchema'
import DondeVuelve from '../components/DondeVuelve'
import ExamenColocar from '../components/ExamenColocar'
import { paraAprobarConVidas } from '../lib/grades'

const MAX_LIVES = 3

const DIFICULTAD = {
  fácil:   { es: 'fácil',   en: 'easy',   ca: 'fàcil',   cls: 'text-green-400 bg-green-500/10 border-green-500/30' },
  medio:   { es: 'medio',   en: 'medium', ca: 'mitjà',   cls: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
  difícil: { es: 'difícil', en: 'hard',   ca: 'difícil', cls: 'text-red-400 bg-red-500/10 border-red-500/30' },
}

function formatPaso(orden, total, tr) {
  return tr({ es: `Paso ${orden} de ${total}`, en: `Step ${orden} of ${total}`, ca: `Pas ${orden} de ${total}` })
}

// ── INTRO ──────────────────────────────────────────────────────────────────────
function Intro({ ciclo, total, onStart, tr }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <span className="text-6xl mb-4 block">{ciclo.emoji}</span>
          <h1 className="text-3xl font-black text-white mb-2">{tr(ciclo.label)}</h1>
          <p className="text-white/50 text-sm">{tr({ es: 'Ordena antes o después', en: 'Sort before or after', ca: 'Ordena abans o després' })}</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4">
          <p className="text-white/60 text-sm leading-relaxed">{tr(ciclo.descripcion)}</p>
          {ciclo.cerrado ? (
            <p className="text-white/40 text-xs leading-relaxed bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              🔄 {tr({
                es: `Es un ciclo continuo. Aquí lo recorremos en una sola vuelta: 🚩 empieza en «${tr(ciclo.pasos[0].nombre)}» y 🏁 termina en «${tr(ciclo.pasos[ciclo.pasos.length - 1].nombre)}» (después vuelve a empezar).`,
                en: `This is a continuous cycle. Here we go around it once: 🚩 it starts at "${tr(ciclo.pasos[0].nombre)}" and 🏁 ends at "${tr(ciclo.pasos[ciclo.pasos.length - 1].nombre)}" (then it starts over).`,
                ca: `És un cicle continu. Aquí el recorrem en una sola volta: 🚩 comença a «${tr(ciclo.pasos[0].nombre)}» i 🏁 acaba a «${tr(ciclo.pasos[ciclo.pasos.length - 1].nombre)}» (després torna a començar).`,
              })}
            </p>
          ) : (
            <p className="text-white/40 text-xs leading-relaxed bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              {tr({
                es: `🚩 Empieza en «${tr(ciclo.pasos[0].nombre)}» y 🏁 termina en «${tr(ciclo.pasos[ciclo.pasos.length - 1].nombre)}».`,
                en: `🚩 It starts at "${tr(ciclo.pasos[0].nombre)}" and 🏁 ends at "${tr(ciclo.pasos[ciclo.pasos.length - 1].nombre)}".`,
                ca: `🚩 Comença a «${tr(ciclo.pasos[0].nombre)}» i 🏁 acaba a «${tr(ciclo.pasos[ciclo.pasos.length - 1].nombre)}».`,
              })}
            </p>
          )}
          <div className="border-t border-white/10 pt-4 space-y-3">
            {[
              { icon: '🃏', title: tr({ es: 'Coloca cada paso en su posición', en: 'Place each step in position', ca: 'Col·loca cada pas en la seva posició' }), desc: tr({ es: 'El paso está oculto. Decide si va antes o después de los que ya tienes.', en: "The step is hidden. Decide if it goes before or after the ones you already have.", ca: 'El pas està amagat. Decideix si va abans o després dels que ja tens.' }) },
              { icon: '❤️', title: tr({ es: `${MAX_LIVES} vidas`, en: `${MAX_LIVES} lives`, ca: `${MAX_LIVES} vides` }), desc: tr({ es: 'Cada error te cuesta una vida.', en: 'Each mistake costs a life.', ca: 'Cada error et costa una vida.' }) },
              { icon: '🏆', title: tr({ es: 'Llega al final con alguna vida → Apruebas', en: 'Reach the end with a life left → Pass', ca: 'Arriba al final amb alguna vida → Aproves' }), desc: tr({ es: `Este proceso tiene ${total} pasos.`, en: `This process has ${total} steps.`, ca: `Aquest procés té ${total} passos.` }) },
            ].map(r => (
              <div key={r.title} className="flex items-start gap-3">
                <span className="text-xl shrink-0">{r.icon}</span>
                <div>
                  <p className="text-white font-bold text-sm">{r.title}</p>
                  {r.desc && <p className="text-white/40 text-xs mt-0.5">{r.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
        <button onClick={onStart} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-colors text-lg">
          {tr({ es: 'Empezar →', en: 'Start →', ca: 'Començar →' })}
        </button>
      </div>
    </div>
  )
}

// ── JUEGO ──────────────────────────────────────────────────────────────────────
export default function CicloOrdenExamen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { lang, localPath, tr } = useLang()
  const { categoria } = useParams()
  const { backPath } = location.state || {}

  const ciclo = CICLOS[categoria]
  const allSteps = getPasos(categoria)

  const [vez, setVez] = useState(0) // 0, la portada; luego, cada intento

  useEffect(() => {
    if (!ciclo) navigate(localPath('/estudiar/quimica'))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  if (!ciclo) return null

  const total = allSteps.length
  const tituloStr = tr(ciclo.label)
  const descStr = tr(ciclo.descripcion)

  const pageMeta = <SEOHead
    title={tr({ es: `Examen de ${tituloStr}`, en: `${tituloStr} Exam`, ca: `Examen de ${tituloStr}` })}
    description={tr({ es: `Ordena los pasos de ${tituloStr} antes o después. ${descStr}`, en: `Sort the steps of ${tituloStr} before or after. ${descStr}`, ca: `Ordena els passos de ${tituloStr} abans o després. ${descStr}` })}
    path={`/examen/ciclo/${categoria}`} lang={lang} />
  // Preguntas para el JSON-LD, construidas con los pasos del propio ciclo.
  // Aquí el contenido ya existe y es bueno —cada paso trae nombre y
  // descripción escritas a mano en tres idiomas— pero no llegaba al HTML: el
  // cuerpo lo pinta React y ningún crawler ejecuta JavaScript, así que
  // "las fases del ciclo del agua" no aparecían por ninguna parte.
  //
  // Dos tipos de pregunta, que son las dos formas en que se busca esto:
  // el orden completo ("fases del ciclo del agua") y qué pasa en cada fase
  // ("qué es la condensación").
  const schemaQuestions = useMemo(() => {
    const pasos = ciclo?.pasos ?? []
    if (!pasos.length) return undefined
    const nombres = pasos.map(p => tr(p.nombre))
    const orden = {
      question: tr({
        es: `¿Cuál es el orden de las fases del ${tituloStr}?`,
        en: `What is the order of the stages of the ${tituloStr}?`,
        ca: `Quin és l'ordre de les fases del ${tituloStr}?`,
      }),
      correctAnswer: nombres.map((n, i) => `${i + 1}. ${n}`).join(' → '),
    }
    const porPaso = pasos
      .filter(p => tr(p.descripcion))
      .map(p => ({
        question: tr({
          es: `¿Qué ocurre en la fase de ${tr(p.nombre)} del ${tituloStr}?`,
          en: `What happens during the ${tr(p.nombre)} stage of the ${tituloStr}?`,
          ca: `Què passa en la fase de ${tr(p.nombre)} del ${tituloStr}?`,
        }),
        correctAnswer: tr(p.descripcion),
      }))
    return [orden, ...porPaso]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoria, lang])

  const quizSchema = <QuizSchema
    name={tr({ es: `Examen de ${tituloStr}`, en: `${tituloStr} Exam`, ca: `Examen de ${tituloStr}` })}
    description={descStr}
    path={`/examen/ciclo/${categoria}`} lang={lang}
    subject={tr({ es: 'Ciencias', en: 'Science', ca: 'Ciències' })}
    level="secondary"
    questions={schemaQuestions} />

  if (!vez) return (
    <div className="relative z-10">
      {pageMeta}{quizSchema}
      <Intro ciclo={ciclo} total={total} onStart={() => setVez(1)} tr={tr} />
    </div>
  )

  // La primera carta es SIEMPRE el paso 1 real (nunca uno al azar): así la
  // cronología queda clara desde el principio. Como ya sale puesta, no cuenta
  // como acierto.
  const mazo = () => [allSteps[0], ...allSteps.slice(1).sort(() => Math.random() - 0.5)]
  const volver = localPath(backPath || `/estudiar/quimica/${ciclo.home}`)
  const paraAprobar = paraAprobarConVidas(total - 1, MAX_LIVES)
  const marca = it => it.orden === 1
    ? { text: `🚩 ${tr({ es: 'Inicio', en: 'Start', ca: 'Inici' })}`, cls: 'text-emerald-400', ring: 'ring-1 ring-emerald-400/50' }
    : it.orden === total ? { text: `🏁 ${tr({ es: 'Fin', en: 'End', ca: 'Fi' })}`, cls: 'text-amber-400', ring: 'ring-1 ring-amber-400/50' } : null

  return (
    <ExamenColocar key={vez} id="ciclo-cientifico" emoji={ciclo.emoji} titulo={tituloStr} meta={<>{pageMeta}{quizSchema}</>}
      mazo={mazo} posicion={getCorrectPosCiclo} vidas={MAX_LIVES}
      actividad={n => ({
        type: 'examen', game: 'ciclo-cientifico', category: categoria,
        score: (n + 1) * 10, aciertos: n, total: total - 1, paraAprobar,
        coinsEarned: Math.min(Math.round(((n + 1) / total) * 200), 200), passed: n >= paraAprobar,
      })}
      tablero={{
        accent: 'emerald', tuLineaLabel: { es: 'Tu línea del proceso', en: 'Your process timeline', ca: 'La teva línia del procés' },
        getName: it => tr(it.nombre), getDesc: it => tr(it.descripcion), getReveal: it => formatPaso(it.orden, total, tr),
        getBadge: it => ({ text: tr(DIFICULTAD[it.dificultad]), cls: DIFICULTAD[it.dificultad].cls }), getMarker: marca,
      }}
      salir={{ to: volver }} onRepetir={() => setVez(n => n + 1)} acciones={[{ label: <DondeVuelve to={volver} />, to: volver }]} />
  )
}
