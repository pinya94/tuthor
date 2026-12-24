// Cabecera de los exámenes con pantalla propia (tabla periódica, portero,
// partituras, mapas…): la misma que llevan ExamenMC y MechanicExam. Migas,
// dibujo, título, una línea y los datos que alguien quiere saber antes de empezar.
import { useLang } from '../context/LangContext'
import { ArteJuego } from './arte'
import MigasExamen from './MigasExamen'

const GRATIS = { es: 'Gratis, sin registro', en: 'Free, no sign-up', ca: 'Gratis, sense registre' }

const texto = (tr, o) => (typeof o === 'string' ? o : tr(o))

// `datos` lleva solo lo que es verdad de ESE examen; «Gratis» se añade siempre.
export default function PortadaExamen({ id, path, arte, titulo, sub, datos = [], soloMateria }) {
  const { tr } = useLang()
  const nombre = texto(tr, titulo)
  const yaLoDice = /ex[aà]m|test|quiz/i.test(nombre)
  return (
    <header className="text-center">
      <MigasExamen id={id} titulo={nombre} path={path} soloMateria={soloMateria} />
      <ArteJuego slug={arte} className="w-full max-w-[220px] mx-auto aspect-video block rounded-2xl mb-4" />
      <h1 className="text-white font-black text-2xl sm:text-3xl leading-tight mb-2">
        {!yaLoDice && <span className="block text-amber-300 text-xs font-bold uppercase tracking-widest mb-1">{tr({ es: 'Examen', en: 'Exam', ca: 'Examen' })}<span className="sr-only">: </span></span>}
        {nombre}
      </h1>
      {sub && <p className="text-white/60 text-sm mb-4">{texto(tr, sub)}</p>}
      <ul className="flex flex-wrap justify-center gap-1.5 mb-6">
        {[...datos, GRATIS].map(d => <li key={tr(d)} className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-1 text-white/70 text-xs font-semibold">{tr(d)}</li>)}
      </ul>
    </header>
  )
}
