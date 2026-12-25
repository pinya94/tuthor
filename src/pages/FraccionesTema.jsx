import { Link } from 'react-router-dom'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { useLang } from '../context/LangContext'
import PageMeta from '../components/PageMeta'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import ContenidoTema from '../components/ContenidoTema'
import { useContenidoMeta } from '../lib/textoTema'

export default function FraccionesTema() {
  const { lang, localPath, tr } = useLang()
  const en = lang === 'en'
  const ca = lang === 'ca'

  const metaTitle = useContenidoMeta('fracciones', lang)?.title ?? (en ? 'Fractions' : ca ? 'Fraccions' : 'Fracciones')
  const metaDesc = en
    ? 'Study Fractions on Tuthor: equivalent fractions, operations, decimals and percentages. Interactive practice for Primary and Secondary.'
    : ca
    ? 'Estudia Fraccions a Tuthor: fraccions equivalents, operacions, decimals i percentatges. Pràctica interactiva per a Primària i ESO.'
    : 'Estudia Fracciones en Tuthor: fracciones equivalentes, operaciones, decimales y porcentajes. Práctica interactiva para Primaria y ESO.'
  const pageMeta = <PageMeta title={metaTitle} description={metaDesc} path="/estudiar/matematicas/fracciones" lang={lang} />
  const courseSchema = <CourseSchema name={metaTitle} description={metaDesc} path="/estudiar/matematicas/fracciones" lang={lang} subject={en ? 'Mathematics' : 'Matemáticas'} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: en ? 'Mathematics' : ca ? 'Matemàtiques' : 'Matemáticas', path: '/estudiar/matematicas' },
    { name: metaTitle, path: '/estudiar/matematicas/fracciones' },
  ]} />

  const opciones = [
    {
      id: 'reparte-pastel',
      titulo: ca ? 'Reparteix el Pastís' : en ? 'Slice the Cake' : 'Reparte el Pastel',
      descripcion: ca
        ? 'Amb la mecànica del joc: identifica, construeix i suma fraccions tocant les porcions d\'un pastís.'
        : en
        ? 'Using the game mechanic: identify, build and add fractions by tapping cake slices.'
        : 'Con la mecánica del juego: identifica, construye y suma fracciones tocando las porciones de un pastel.',
      emoji: '🍰',
      detalles: [
        ca ? '3 nivells' : en ? '3 levels' : '3 niveles',
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Amb el joc' : en ? 'With the game' : 'Con el juego',
      ],
      to: localPath('/examen/reparte-pastel-test'),
    },
    {
      id: 'menor-a-mayor',
      titulo: tr({ es: 'De Menor a Mayor', en: 'Least to Greatest', ca: 'De Menor a Major' }),
      descripcion: tr({
        es: 'Con la mecánica del juego: ordena fracciones, decimales y porcentajes colocándolos en la recta.',
        en: 'Using the game mechanic: put fractions, decimals and percentages in order on the number line.',
        ca: 'Amb la mecànica del joc: ordena fraccions, decimals i percentatges col·locant-los a la recta.',
      }),
      emoji: '📶',
      detalles: [
        tr({ es: 'Primaria y ESO', en: 'Primary & Secondary', ca: 'Primària i ESO' }),
        tr({ es: 'En la recta', en: 'On the number line', ca: 'A la recta' }),
        tr({ es: 'Con el juego', en: 'With the game', ca: 'Amb el joc' }),
      ],
      to: localPath('/examen/menor-a-mayor-test'),
    },
    {
      id: 'examen',
      titulo: ca ? 'Examen de pràctica' : en ? 'Practice exam' : 'Examen de práctica',
      descripcion: ca
        ? 'Preguntes d\'opció múltiple sobre fraccions equivalents, operacions, decimals i percentatges. Tria el teu nivell.'
        : en
        ? 'Multiple-choice questions on equivalent fractions, operations, decimals and percentages. Choose your level.'
        : 'Preguntas de opción múltiple sobre fracciones equivalentes, operaciones, decimales y porcentajes. Elige tu nivel.',
      emoji: '🍕',
      detalles: [
        ca ? 'Opció múltiple' : en ? 'Multiple choice' : 'Opción múltiple',
        ca ? 'Primària i ESO' : en ? 'Primary & Secondary' : 'Primaria y ESO',
        ca ? 'Nota final' : en ? 'Final grade' : 'Nota final',
      ],
      to: localPath('/examen/fracciones'),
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
          {' '}/{' '}<span className="text-white/50">{ca ? 'Fraccions i Decimals' : en ? 'Fractions and Decimals' : 'Fracciones y Decimales'}</span>
        </p>
        <div className="flex items-center gap-4">
          <ArteCabecera emoji="🍕" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {ca ? 'Fraccions i Decimals' : en ? 'Fractions and Decimals' : 'Fracciones y Decimales'}
            </h1>
            <p className="text-white/40 text-sm mt-0.5">
              {ca ? 'Operacions, equivalències i percentatges' : en ? 'Operations, equivalences and percentages' : 'Operaciones, equivalencias y porcentajes'}
            </p>
          </div>
        </div>
      </div>

      <ContenidoTema tema="fracciones" lang={lang} />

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
