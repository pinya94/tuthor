// Cabecera de un examen tipo test: dice qué es y qué trae antes de elegir nivel.
import { useLang } from '../context/LangContext'

export default function CabeceraExamen({ titulo, preguntas }) {
  const { tr } = useLang()
  const yaLoDice = /ex[aà]m|test|quiz/i.test(titulo)
  const datos = [
    tr({ es: `${preguntas} preguntas`, en: `${preguntas} questions`, ca: `${preguntas} preguntes` }),
    tr({ es: 'Respuestas explicadas', en: 'Explained answers', ca: 'Respostes explicades' }),
    tr({ es: 'Gratis, sin registro', en: 'Free, no sign-up', ca: 'Gratis, sense registre' }),
  ]
  return (
    <>
      <h1 className="text-white font-black text-2xl sm:text-3xl leading-tight mb-3">
        {!yaLoDice && <span className="block text-amber-300 text-xs font-bold uppercase tracking-widest mb-1">{tr({ es: 'Examen tipo test', en: 'Multiple-choice quiz', ca: 'Examen tipus test' })}<span className="sr-only">: </span></span>}
        {titulo}
      </h1>
      <ul className="flex flex-wrap justify-center gap-1.5 mb-6">
        {datos.map(d => <li key={d} className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-1 text-white/70 text-xs font-semibold">{d}</li>)}
      </ul>
      <h2 className="text-white font-bold text-base mb-3">{tr({ es: 'Elige tu nivel', en: 'Choose your level', ca: 'Tria el teu nivell' })}</h2>
    </>
  )
}
