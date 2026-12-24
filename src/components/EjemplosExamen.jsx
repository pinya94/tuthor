// «Cómo es este examen»: lo que ve quien llega a /examen/<id> ANTES de elegir
// nivel. Sin esto, las ~90 páginas de ExamenMC servían al buscador unos 350
// caracteres casi idénticos (título + «Selecciona un nivel» + el aviso de
// cookies): exactamente la «plantilla sin contenido» por la que AdSense marca
// el sitio como de poco valor (memoria «adsense-contenido-poco-valor»).
//
// Las preguntas de ejemplo salen del propio banco, así que el texto es único en
// cada URL y es el que el alumno se va a encontrar. Se eligen de forma FIJA
// (repartidas por el banco, no al azar) para que cada build publique lo mismo
// en la misma URL. La respuesta va dentro de <details>: está en el HTML para
// quien lo lea sin JavaScript, pero el alumno decide si mirarla.
import { useState } from 'react'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { EJEMPLOS_EXAMENES } from '../data/ejemplosExamenes'

const get = (o, lang) => (o == null || typeof o === 'string' ? o : (o[lang] ?? o.es))
const textoCorrecta = (q, lang) =>
  (typeof q.correcta === 'number' ? get(q.opciones, lang)?.[q.correcta] : get(q.correcta, lang))

// Primera, central y última del banco sin repetir: suelen caer en niveles y
// subtemas distintos, porque los bancos van ordenados por nivel.
export function elegirEjemplos(preguntas, n = 3) {
  if (preguntas.length <= n) return preguntas
  const idx = Array.from({ length: n }, (_, i) => Math.round((i * (preguntas.length - 1)) / (n - 1)))
  return [...new Set(idx)].map(i => preguntas[i])
}

// Se responde tocando: así quien llega de Google ya está practicando.
function Ejemplo({ q, n, lang, tr }) {
  const [elegida, setElegida] = useState(null)
  const [abierta, setAbierta] = useState(false)
  const opciones = [...(get(q.opciones, lang) ?? [])].sort((a, b) => String(a).localeCompare(String(b), lang))
  const buena = textoCorrecta(q, lang)
  const explicacion = get(q.explicacion, lang)
  const elige = o => {
    if (elegida != null) return
    setElegida(o); setAbierta(true)
    trackEvent('prueba_pregunta', { item_id: q.id ?? '' })
  }
  return (
    <li className="rounded-2xl bg-[#141b2e] border border-white/[0.08] p-4">
      <h3 className="text-white font-bold text-base leading-snug mb-3">{n}. {get(q.pregunta, lang)}</h3>
      <ul className="grid gap-2 mb-3">
        {opciones.map(o => (
          <li key={o}>
            <button type="button" onClick={() => elige(o)} disabled={elegida != null}
              className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${elegida == null
                ? 'bg-white/[0.05] border-white/15 text-white/90 hover:border-amber-300/70'
                : o === buena ? 'bg-green-500/15 border-green-400/70 text-green-200' : o === elegida ? 'bg-red-500/15 border-red-400/70 text-red-200' : 'border-white/10 text-white/40'}`}>{o}</button>
          </li>
        ))}
      </ul>
      <details className="text-sm" open={abierta} onToggle={e => setAbierta(e.currentTarget.open)}>
        <summary className="cursor-pointer text-[#EDAE49] font-semibold select-none">{tr({ es: 'Ver la respuesta', en: 'Show the answer', ca: 'Veure la resposta' })}</summary>
        <p className="text-green-300 font-semibold mt-2">✅ {buena}</p>
        {explicacion && <p className="text-white/70 leading-relaxed mt-1">{explicacion}</p>}
      </details>
    </li>
  )
}

// La tanda suelta, para los exámenes con pantalla propia (data/ejemplosExamenes).
export function PruebaEjemplos({ id }) {
  const { tr, lang } = useLang()
  const preguntas = EJEMPLOS_EXAMENES[id]
  if (!preguntas) return null
  return (
    <section className="w-full max-w-md mx-auto mt-10 text-left">
      <h2 className="text-white font-black text-xl mb-1">{tr({ es: 'Para calentar', en: 'Warm up', ca: 'Per escalfar' })}</h2>
      <p className="text-white/60 text-sm mb-4">{tr({ es: 'Lo que se pregunta en el examen. Toca una respuesta.', en: 'What the exam asks about. Tap an answer.', ca: 'El que es pregunta a l’examen. Toca una resposta.' })}</p>
      <ol className="space-y-3">
        {preguntas.map((q, i) => <Ejemplo key={q.id} q={q} n={i + 1} lang={lang} tr={tr} />)}
      </ol>
    </section>
  )
}

export default function EjemplosExamen({ niveles, preguntas, titulo }) {
  const { tr, lang } = useLang()
  const ejemplos = elegirEjemplos(preguntas)
  if (!ejemplos.length) return null
  const resumenNiveles = niveles.map(n => `${n.label} (${n.total})`).join(', ')
  return (
    <section className="w-full max-w-md mt-8 text-left">
      <h2 className="text-white font-black text-xl mb-1">{tr({ es: 'Pruébalo con estas preguntas', en: 'Try these questions', ca: 'Prova-ho amb aquestes preguntes' })}</h2>
      <p className="text-white/60 text-sm mb-4">{tr({ es: 'Son del examen de verdad. Toca una respuesta.', en: 'They’re from the real quiz. Tap an answer.', ca: 'Són de l’examen de veritat. Toca una resposta.' })}</p>
      <ol className="space-y-3 mb-8">
        {ejemplos.map((q, i) => <Ejemplo key={q.id ?? i} q={q} n={i + 1} lang={lang} tr={tr} />)}
      </ol>
      <h2 className="text-white font-black text-xl mb-2">{tr({ es: 'Cómo es este examen', en: 'What this exam is like', ca: 'Com és aquest examen' })}</h2>
      <p className="text-white/70 text-[15px] leading-relaxed">
        {tr({
          es: `El examen de ${titulo} tiene ${preguntas.length} preguntas tipo test repartidas en estos niveles: ${resumenNiveles}. Cada partida saca 10 al azar del nivel que elijas. Tienes dos intentos por pregunta, y después de cada una se explica la respuesta. Al final ves tu nota.`,
          en: `The ${titulo} exam has ${preguntas.length} multiple-choice questions across these levels: ${resumenNiveles}. Each attempt draws 10 at random from the level you choose. You get two tries per question, and each answer is explained afterwards. At the end you see your grade.`,
          ca: `L’examen de ${titulo} té ${preguntas.length} preguntes tipus test repartides en aquests nivells: ${resumenNiveles}. Cada partida en treu 10 a l’atzar del nivell que triïs. Tens dos intents per pregunta, i després de cadascuna s’explica la resposta. Al final veus la teva nota.`,
        })}
      </p>
    </section>
  )
}
