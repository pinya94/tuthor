import { Link } from 'react-router-dom'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { useLang } from '../context/LangContext'
import PageMeta from '../components/PageMeta'
import ContenidoTema from '../components/ContenidoTema'
import { useContenidoMeta } from '../lib/textoTema'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'

export default function EnterosRacionalesTema() {
  const { lang, localPath } = useLang()
  const en = lang === 'en'
  const ca = lang === 'ca'

  const metaTitle = useContenidoMeta('enteros-racionales', lang)?.title ?? (en ? 'Integers and Rationals' : ca ? 'Enters i Racionals' : 'Enteros y Racionales')
  const metaDesc = en
    ? 'Study Integers and Rational Numbers on Tuthor: operations, number line, fractions and decimals. Interactive practice for Primary and Secondary.'
    : ca
    ? 'Estudia Enters i Racionals a Tuthor: operacions, recta numèrica, fraccions i decimals. Pràctica interactiva per a Primària i ESO.'
    : 'Estudia Enteros y Racionales en Tuthor: operaciones, recta numérica, fracciones y decimales. Práctica interactiva para Primaria y ESO.'
  const pageMeta = <PageMeta title={metaTitle} description={metaDesc} path="/estudiar/matematicas/enteros-racionales" lang={lang} />
  const courseSchema = <CourseSchema name={metaTitle} description={metaDesc} path="/estudiar/matematicas/enteros-racionales" lang={lang} subject={en ? 'Mathematics' : 'Matemáticas'} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: en ? 'Mathematics' : ca ? 'Matemàtiques' : 'Matemáticas', path: '/estudiar/matematicas' },
    { name: metaTitle, path: '/estudiar/matematicas/enteros-racionales' },
  ]} />

  const opciones = [
    {
      id: 'salta-recta',
      titulo: ca ? 'Salta la Recta' : en ? 'Jump the Number Line' : 'Salta la Recta',
      descripcion: ca
        ? 'Amb la mecànica del joc: salta per una recta numèrica o endevina quina operació va ser. Practica la regla de signes.'
        : en
        ? 'Using the game mechanic: jump along a number line or guess which operation it was. Practise the sign rule.'
        : 'Con la mecánica del juego: salta por una recta numérica o adivina qué operación fue. Practica la regla de signos.',
      emoji: '🐸',
      detalles: [
        ca ? '3 nivells' : en ? '3 levels' : '3 niveles',
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Amb el joc' : en ? 'With the game' : 'Con el juego',
      ],
      to: localPath('/examen/salta-recta-test'),
    },
    {
      id: 'examen',
      titulo: ca ? 'Examen de pràctica' : en ? 'Practice exam' : 'Examen de práctica',
      descripcion: ca
        ? 'Preguntes d\'opció múltiple sobre enters, valor absolut, operacions amb signes i nombres racionals.'
        : en
        ? 'Multiple-choice questions on integers, absolute value, signed operations and rational numbers.'
        : 'Preguntas de opción múltiple sobre enteros, valor absoluto, operaciones con signos y números racionales.',
      emoji: '🔢',
      detalles: [
        ca ? 'Opció múltiple' : en ? 'Multiple choice' : 'Opción múltiple',
        'ESO',
        ca ? 'Nota final' : en ? 'Final grade' : 'Nota final',
      ],
      to: localPath('/examen/enteros-racionales'),
    },
  ]

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      {pageMeta}{courseSchema}{breadcrumb}
      <div className="max-w-2xl mx-auto w-full mb-6">
        <p className="text-white/30 text-xs mb-4">
          <Link to={localPath('/estudiar/matematicas')} className="inline-block text-center hover:text-white/60 transition-colors">
            {ca ? 'Matemàtiques' : en ? 'Mathematics' : 'Matemáticas'}
          </Link>
          {' '}/{' '}<span className="text-white/50">{ca ? 'Nombres Enters i Racionals' : en ? 'Integers and Rationals' : 'Números Enteros y Racionales'}</span>
        </p>
        <div className="flex items-center gap-4">
          <ArteCabecera emoji="🔢" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {ca ? 'Nombres Enters i Racionals' : en ? 'Integers and Rationals' : 'Números Enteros y Racionales'}
            </h1>
            <p className="text-white/40 text-sm mt-0.5">
              {ca ? 'Signes, valor absolut i racionals' : en ? 'Signs, absolute value and rationals' : 'Signos, valor absoluto y racionales'}
            </p>
          </div>
        </div>
      </div>

      <ContenidoTema tema="enteros-racionales" lang={lang} />

      <div className="max-w-2xl mx-auto w-full space-y-4">
        <h2 className="text-white font-black text-xl">
          {ca ? 'Posa’t a prova' : en ? 'Test yourself' : 'Ponte a prueba'}
        </h2>
        {opciones.map(o => (
          <TarjetaPractica key={o.id} to={o.to} state={o.state} titulo={o.titulo} desc={o.descripcion} detalles={o.detalles} />
        ))}
      </div>
    </div>
  )
}
