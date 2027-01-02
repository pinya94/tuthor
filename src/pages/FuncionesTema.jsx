import { Link } from 'react-router-dom'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { useLang } from '../context/LangContext'
import PageMeta from '../components/PageMeta'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import ContenidoTema from '../components/ContenidoTema'
import { useContenidoMeta } from '../lib/textoTema'

export default function FuncionesTema() {
  const { lang, localPath, tr } = useLang()
  const en = lang === 'en'
  const ca = lang === 'ca'

  const metaTitle = useContenidoMeta('funciones', lang)?.title ?? (ca ? 'Funcions — Matemàtiques' : en ? 'Functions — Mathematics' : 'Funciones — Matemáticas')
  const metaDesc  = ca
    ? 'Practica funcions lineals, paràboles i funcions a trossos amb jocs i exàmens interactius a Tuthor.'
    : en
    ? 'Practice linear functions, parabolas and piecewise functions with interactive games and exams on Tuthor.'
    : 'Practica funciones lineales, parábolas y funciones a trozos con juegos y exámenes interactivos en Tuthor.'

  const juegos = [
    {
      id: 'funciones-grafica',
      titulo: ca ? 'Caça la Funció' : en ? 'Function Hunt' : 'Caza la Función',
      descripcion: ca
        ? 'Llegeix la gràfica i ajusta el pendent, l\'ordenada o els coeficients fins que la teva corba encaixi. Rectes i paràboles.'
        : en
        ? 'Read the graph and adjust the slope, intercept or coefficients until your curve matches. Lines and parabolas.'
        : 'Lee la gráfica y ajusta la pendiente, la ordenada o los coeficientes hasta que tu curva encaje. Rectas y parábolas.',
      emoji: '📈',
      detalles: [
        ca ? '3 nivells' : en ? '3 levels' : '3 niveles',
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Amb el joc' : en ? 'With the game' : 'Con el juego',
      ],
      to: localPath('/examen/funciones-grafica-test'),
    },
    {
      id: 'trayectoria',
      titulo: tr({ es: 'Trayectoria', en: 'Trajectory', ca: 'Trajectòria' }),
      descripcion: ca
        ? '10 preguntes sense temps: rectes, paràboles i funcions a trossos. Descobreix la teva nota al final.'
        : en
        ? '10 questions with no time limit: lines, parabolas and piecewise functions. See your grade at the end.'
        : '10 preguntas sin tiempo: rectas, parábolas y funciones a trozos. Descubre tu nota al final.',
      emoji: '📝',
      detalles: [
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Sense temps' : en ? 'No time limit' : 'Sin tiempo',
        ca ? 'Nota final' : en ? 'Final grade' : 'Nota final',
      ],
      to: localPath('/examen/trayectoria'),
    },
    {
      id: 'portero',
      titulo: ca ? 'Examen Porter' : en ? 'Goalkeeper Exam' : 'Examen Portero',
      descripcion: ca
        ? '10 tirs: calcula f(x₀) i tria la zona on entra la pilota. Rectes i paràboles. Sense temps.'
        : en
        ? '10 shots: calculate f(x₀) and pick the zone the ball enters. Lines and parabolas. No time limit.'
        : '10 tiros: calcula f(x₀) y elige la zona donde entra el balón. Rectas y parábolas. Sin tiempo.',
      emoji: '🧤',
      detalles: [
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Rectes i paràboles' : en ? 'Lines & parabolas' : 'Rectas y parábolas',
        ca ? 'Sense temps' : en ? 'No time limit' : 'Sin tiempo',
      ],
      to: localPath('/examen/portero'),
    },
    {
      id: 'teoria',
      titulo: ca ? 'Examen de teoria' : en ? 'Theory exam' : 'Examen de teoría',
      descripcion: ca
        ? '10 preguntes d\'opció múltiple sobre funcions lineals, pendents, eixos i gràfiques. Amb explicació després de cada resposta.'
        : en
        ? '10 multiple-choice questions on linear functions, slopes, axes and graphs. With explanation after each answer.'
        : '10 preguntas de opción múltiple sobre funciones lineales, pendientes, ejes y gráficas. Con explicación tras cada respuesta.',
      emoji: '📈',
      detalles: [
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Opció múltiple' : en ? 'Multiple choice' : 'Opción múltiple',
        ca ? 'Explicació inclosa' : en ? 'Explanation included' : 'Explicación incluida',
      ],
      to: localPath('/examen/funciones'),
    },
    {
      id: 'rectas',
      titulo: tr({"es":"Rectas: pendiente y puntos","en":"Lines: slope and points","ca":"Rectes: pendent i punts"}),
      descripcion: tr({"es":"La recta que pasa por dos puntos, la de una pendiente y un punto, y dónde se cortan dos rectas. Cada examen es distinto y trae la resolución paso a paso.","en":"The line through two points, the one from a slope and a point, and where two lines cross. Every exam is different and comes with step-by-step solutions.","ca":"La recta que passa per dos punts, la d'un pendent i un punt, i on es tallen dues rectes. Cada examen és diferent i porta la resolució pas a pas."}),
      emoji: '📏',
      detalles: [
        tr({ es: '3 niveles', en: '3 levels', ca: '3 nivells' }),
        tr({ es: 'Distinto cada vez', en: 'Different every time', ca: 'Diferent cada vegada' }),
        tr({ es: 'Paso a paso', en: 'Step by step', ca: 'Pas a pas' }),
      ],
      to: localPath('/examen/rectas-test'),
    },
    // No es un modo de práctica sino una herramienta: resuelve el ejercicio
    // que el alumno ya tiene delante. Va la última para no quitar sitio a
    // los que puntúan.
    {
      id: 'recurso',
      titulo: tr({ es: 'Resolver mis ejercicios', en: 'Solve my exercises', ca: 'Resoldre els meus exercicis' }),
      descripcion: tr({
        es: 'Escribe tu función o los datos del problema y te la dibujamos con los cortes, el vértice o la recta que pasa por dos puntos, paso a paso.',
        en: 'Type your function or the problem data and we draw it with the crossings, the vertex or the line through two points, step by step.',
        ca: 'Escriu la teva funció o les dades del problema i te la dibuixem amb els talls, el vèrtex o la recta que passa per dos punts, pas a pas.',
      }),
      emoji: '🧮',
      detalles: [
        tr({ es: 'Paso a paso', en: 'Step by step', ca: 'Pas a pas' }),
        tr({ es: 'Fracciones exactas', en: 'Exact fractions', ca: 'Fraccions exactes' }),
        tr({ es: 'Gratis', en: 'Free', ca: 'Gratis' }),
      ],
      to: localPath('/recursos/funciones'),
    },
  ]

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      <PageMeta title={metaTitle} description={metaDesc} path="/estudiar/matematicas/funciones" lang={lang} />
      <CourseSchema name={metaTitle} description={metaDesc} path="/estudiar/matematicas/funciones" lang={lang} subject={en ? 'Mathematics' : 'Matemáticas'} />
      <BreadcrumbSchema lang={lang} items={[
        { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
        { name: en ? 'Mathematics' : ca ? 'Matemàtiques' : 'Matemáticas', path: '/estudiar/matematicas' },
        { name: en ? 'Functions' : ca ? 'Funcions' : 'Funciones', path: '/estudiar/matematicas/funciones' },
      ]} />
      <div className="max-w-2xl mx-auto w-full mb-6">
        <p className="text-white/30 text-xs mb-4">
          <Link to={localPath('/estudiar/matematicas')} className="inline-block text-center hover:text-white/60 transition-colors">
            {ca ? 'Matemàtiques' : en ? 'Mathematics' : 'Matemáticas'}
          </Link>
          {' '}/{' '}<span className="text-white/50">{ca ? 'Funcions' : en ? 'Functions' : 'Funciones'}</span>
        </p>
        <div className="flex items-center gap-4">
          <ArteCabecera emoji="⚽" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {ca ? 'Funcions' : en ? 'Functions' : 'Funciones'}
            </h1>
            <p className="text-white/40 text-sm mt-0.5">
              {ca ? 'Rectes, paràboles i funcions a trossos' : en ? 'Lines, parabolas and piecewise functions' : 'Rectas, parábolas y funciones a trozos'}
            </p>
          </div>
        </div>
      </div>

      <ContenidoTema tema="funciones" lang={lang} />

      <div className="max-w-2xl mx-auto w-full space-y-4">
        <h2 className="text-white font-black text-xl">
          {ca ? 'Posa’t a prova' : en ? 'Test yourself' : 'Ponte a prueba'}
        </h2>
        {juegos.map(j => (
          <TarjetaPractica key={j.id} to={j.to} state={j.state} titulo={j.titulo} desc={j.descripcion} detalles={j.detalles} />
        ))}
      </div>
    </div>
  )
}
