import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import SEOEstatico from '../components/SEOEstatico'
import { ArteMateria } from '../components/arte/materias'

const IDIOMAS = [
  {
    id: 'espanol',
    titulo: { es: 'Español', en: 'Spanish', ca: 'Espanyol' },
    desc: {
      es: 'Gramática, ortografía y sintaxis del español.',
      en: 'Spanish grammar, spelling and syntax.',
      ca: 'Gramàtica, ortografia i sintaxi de l\'espanyol.',
    },
    niveles: { es: 'Primaria y ESO', en: 'Primary & Secondary', ca: 'Primària i ESO' },
  },
  {
    id: 'ingles',
    titulo: { es: 'English', en: 'English', ca: 'English' },
    desc: {
      es: 'Gramática inglesa: tiempos verbales, pasiva, phrasal verbs y más.',
      en: 'English grammar: tenses, passive voice, phrasal verbs and more.',
      ca: 'Gramàtica anglesa: temps verbals, passiva, phrasal verbs i més.',
    },
    niveles: { es: 'Primaria y ESO', en: 'Primary & Secondary', ca: 'Primària i ESO' },
  },
]

export default function IdiomasIndex() {
  const { tr, localPath } = useLang()
  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      <SEOEstatico path="/estudiar/idiomas" />
      <div className="text-center mb-8">
        <p className="text-white/40 text-sm mb-1">{tr({ es: 'Estudiar · Idiomas', en: 'Study · Languages', ca: 'Estudiar · Idiomes' })}</p>
        <h1 className="text-2xl sm:text-3xl font-black text-white">{tr({ es: 'Elige un idioma', en: 'Pick a language', ca: 'Tria un idioma' })}</h1>
        <p className="text-white/40 mt-1 text-sm">{tr({ es: 'Gramática y ortografía', en: 'Grammar and spelling', ca: 'Gramàtica i ortografia' })}</p>
      </div>

      <div className="max-w-2xl mx-auto w-full grid sm:grid-cols-2 gap-4">
        {IDIOMAS.map(idioma => (
          <Link key={idioma.id} to={localPath(`/estudiar/idiomas/${idioma.id}`)}
            className="group block rounded-2xl overflow-hidden bg-[#141b2e] border border-white/[0.08] hover:border-white/20 transition-colors">
            <div className="relative aspect-video border-b border-white/[0.06] overflow-hidden">
              <ArteMateria id={idioma.id} className="absolute inset-0 w-full h-full p-2 transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
            </div>
            <div className="p-4">
              <h2 className="font-black text-white text-xl leading-tight">{tr(idioma.titulo)}</h2>
              <p className="text-white/45 text-xs mt-0.5">{tr(idioma.niveles)}</p>
              <p className="text-white/70 text-sm leading-relaxed mt-2">{tr(idioma.desc)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
