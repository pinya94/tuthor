import { Link } from 'react-router-dom'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { useLang } from '../context/LangContext'
import PageMeta from '../components/PageMeta'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import ContenidoTema from '../components/ContenidoTema'
import { useContenidoMeta } from '../lib/textoTema'

export default function GeometriaTema() {
  const { lang, localPath } = useLang()
  const en = lang === 'en'
  const ca = lang === 'ca'

  const metaTitle = useContenidoMeta('geometria', lang)?.title ?? (en ? 'Geometry' : ca ? 'Geometria' : 'Geometría')
  const metaDesc = en
    ? 'Study Geometry on Tuthor: areas, perimeters, Pythagorean theorem, angles and volumes. Interactive practice for Primary and Secondary.'
    : ca
    ? 'Estudia Geometria a Tuthor: àrees, perímetres, teorema de Pitàgores, angles i volums. Pràctica interactiva per a Primària i ESO.'
    : 'Estudia Geometría en Tuthor: áreas, perímetros, teorema de Pitágoras, ángulos y volúmenes. Práctica interactiva para Primaria y ESO.'
  const pageMeta = <PageMeta title={metaTitle} description={metaDesc} path="/estudiar/matematicas/geometria" lang={lang} />
  const courseSchema = <CourseSchema name={metaTitle} description={metaDesc} path="/estudiar/matematicas/geometria" lang={lang} subject={en ? 'Mathematics' : 'Matemáticas'} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: en ? 'Mathematics' : ca ? 'Matemàtiques' : 'Matemáticas', path: '/estudiar/matematicas' },
    { name: metaTitle, path: '/estudiar/matematicas/geometria' },
  ]} />

  const opciones = [
    {
      id: 'construye-figura',
      titulo: ca ? 'Construeix la Figura (joc)' : en ? 'Build the Shape (game)' : 'Construye la Figura (juego)',
      descripcion: ca
        ? 'Pinta caselles en una quadrícula fins a formar la figura amb l’àrea i el perímetre que es demanen.'
        : en
        ? 'Paint squares on a grid until the shape has the area and perimeter you are asked for.'
        : 'Pinta casillas en una cuadrícula hasta formar la figura con el área y el perímetro que se piden.',
      emoji: '🔲',
      detalles: [
        ca ? 'Joc' : en ? 'Game' : 'Juego',
        ca ? '3 nivells' : en ? '3 levels' : '3 niveles',
        ca ? 'Àrea i perímetre' : en ? 'Area and perimeter' : 'Área y perímetro',
      ],
      to: localPath('/juegos/construye-figura'),
    },
    {
      id: 'construye-figura-test',
      titulo: ca ? 'Examen d’àrea i perímetre' : en ? 'Area and perimeter exam' : 'Examen de área y perímetro',
      descripcion: ca
        ? 'Deu figures amb la mecànica del joc, sense rellotge i amb nota.'
        : en
        ? 'Ten shapes using the game mechanic, no timer and a mark.'
        : 'Diez figuras con la mecánica del juego, sin reloj y con nota.',
      emoji: '📝',
      detalles: [
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Primària i ESO' : en ? 'Primary & Secondary' : 'Primaria y ESO',
        ca ? 'Nota final' : en ? 'Final grade' : 'Nota final',
      ],
      to: localPath('/examen/construye-figura-test'),
    },
    {
      id: 'figuras-compuestas',
      titulo: ca ? 'Figures Compostes' : en ? 'Composite Shapes' : 'Figuras Compuestas',
      descripcion: ca
        ? 'Toca el tall que parteix una figura en forma de L en dos rectangles — l\'exercici clàssic d\'àrea per descomposició.'
        : en
        ? 'Tap the cut that splits an L-shaped figure into two rectangles — the classic area-by-decomposition exercise.'
        : 'Toca el corte que parte una figura en forma de L en dos rectángulos — el ejercicio clásico de área por descomposición.',
      emoji: '📐',
      detalles: [
        ca ? '3 nivells' : en ? '3 levels' : '3 niveles',
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Visual' : en ? 'Visual' : 'Visual',
      ],
      to: localPath('/examen/figuras-compuestas'),
    },
    {
      id: 'examen',
      titulo: ca ? 'Examen de pràctica' : en ? 'Practice exam' : 'Examen de práctica',
      descripcion: ca
        ? 'Preguntes d\'opció múltiple sobre àrees, perímetres, el teorema de Pitàgores, angles i volums. Tria el teu nivell.'
        : en
        ? 'Multiple-choice questions on areas, perimeters, the Pythagorean theorem, angles and volumes. Choose your level.'
        : 'Preguntas de opción múltiple sobre áreas, perímetros, el teorema de Pitágoras, ángulos y volúmenes. Elige tu nivel.',
      emoji: '📐',
      detalles: [
        ca ? 'Opció múltiple' : en ? 'Multiple choice' : 'Opción múltiple',
        ca ? 'Primària i ESO' : en ? 'Primary & Secondary' : 'Primaria y ESO',
        ca ? 'Nota final' : en ? 'Final grade' : 'Nota final',
      ],
      to: localPath('/examen/geometria'),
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
          {' '}/{' '}<span className="text-white/50">{ca ? 'Geometria' : en ? 'Geometry' : 'Geometría'}</span>
        </p>
        <div className="flex items-center gap-4">
          <ArteCabecera emoji="📐" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {ca ? 'Geometria' : en ? 'Geometry' : 'Geometría'}
            </h1>
            <p className="text-white/40 text-sm mt-0.5">
              {ca ? 'Àrees, perímetres, Pitàgores i més' : en ? 'Areas, perimeters, Pythagoras and more' : 'Áreas, perímetros, Pitágoras y más'}
            </p>
          </div>
        </div>
      </div>

      <ContenidoTema tema="geometria" lang={lang} />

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
