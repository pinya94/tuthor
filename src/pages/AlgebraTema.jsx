import { Link } from 'react-router-dom'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { useLang } from '../context/LangContext'
import PageMeta from '../components/PageMeta'
import ContenidoTema, { contenidoMeta } from '../components/ContenidoTema'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'

export default function AlgebraTema() {
  const { lang, localPath, tr } = useLang()
  const en = lang === 'en'
  const ca = lang === 'ca'

  const metaTitle = contenidoMeta('algebra', lang)?.title ?? (en ? 'Algebra' : ca ? 'Àlgebra' : 'Álgebra')
  const metaDesc = en
    ? 'Study Algebra on Tuthor: equations, expressions, polynomials and systems. Interactive practice for Secondary.'
    : ca
    ? 'Estudia Àlgebra a Tuthor: equacions, expressions, polinomis i sistemes. Pràctica interactiva per a l\'ESO.'
    : 'Estudia Álgebra en Tuthor: ecuaciones, expresiones, polinomios y sistemas. Práctica interactiva para la ESO.'
  const pageMeta = <PageMeta title={metaTitle} description={metaDesc} path="/estudiar/matematicas/algebra" lang={lang} />
  const courseSchema = <CourseSchema name={metaTitle} description={metaDesc} path="/estudiar/matematicas/algebra" lang={lang} subject={en ? 'Mathematics' : 'Matemáticas'} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: en ? 'Mathematics' : ca ? 'Matemàtiques' : 'Matemáticas', path: '/estudiar/matematicas' },
    { name: metaTitle, path: '/estudiar/matematicas/algebra' },
  ]} />

  const opciones = [
    {
      id: 'balanza-algebraica',
      titulo: ca ? 'Balança Algebraica' : en ? 'Algebra Balance' : 'Balanza Algebraica',
      descripcion: ca
        ? 'Amb la mecànica del joc: despeja la x fent la mateixa operació als dos costats fins a deixar-la sola. Equacions de primer grau.'
        : en
        ? 'Using the game mechanic: isolate x by doing the same operation to both sides until it stands alone. Linear equations.'
        : 'Con la mecánica del juego: despeja la x haciendo la misma operación a los dos lados hasta dejarla sola. Ecuaciones de primer grado.',
      emoji: '⚖️',
      detalles: [
        ca ? '3 nivells' : en ? '3 levels' : '3 niveles',
        ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas',
        ca ? 'Amb el joc' : en ? 'With the game' : 'Con el juego',
      ],
      to: localPath('/examen/balanza-algebraica-test'),
    },
    {
      id: 'segundo-grado',
      titulo: tr({"es":"Ecuaciones de segundo grado","en":"Quadratic equations","ca":"Equacions de segon grau"}),
      descripcion: tr({"es":"Resuelve ecuaciones de segundo grado completas, incompletas, con raíz doble o sin solución. Cada examen es distinto y trae la resolución paso a paso.","en":"Solve complete and incomplete quadratics, with double roots or no solution. Every exam is different and comes with step-by-step solutions.","ca":"Resol equacions de segon grau completes, incompletes, amb arrel doble o sense solució. Cada examen és diferent i porta la resolució pas a pas."}),
      emoji: '🧮',
      detalles: [
        tr({ es: '3 niveles', en: '3 levels', ca: '3 nivells' }),
        tr({ es: 'Distinto cada vez', en: 'Different every time', ca: 'Diferent cada vegada' }),
        tr({ es: 'Paso a paso', en: 'Step by step', ca: 'Pas a pas' }),
      ],
      to: localPath('/examen/ecuaciones-segundo-grado-test'),
    },
    {
      id: 'sistemas',
      titulo: tr({"es":"Sistemas de ecuaciones","en":"Simultaneous equations","ca":"Sistemes d'equacions"}),
      descripcion: tr({"es":"Encuentra la x y la y de sistemas de dos ecuaciones. Cada examen es distinto, y al corregir ves la resolución por reducción con su comprobación.","en":"Find x and y in systems of two equations. Every exam is different, and the correction shows the elimination method with its check.","ca":"Troba la x i la y de sistemes de dues equacions. Cada examen és diferent, i en corregir veus la resolució per reducció amb la comprovació."}),
      emoji: '🔗',
      detalles: [
        tr({ es: '3 niveles', en: '3 levels', ca: '3 nivells' }),
        tr({ es: 'Distinto cada vez', en: 'Different every time', ca: 'Diferent cada vegada' }),
        tr({ es: 'Paso a paso', en: 'Step by step', ca: 'Pas a pas' }),
      ],
      to: localPath('/examen/sistemas-ecuaciones-test'),
    },
    {
      id: 'cruce-rectas',
      titulo: tr({ es: 'Cruce de Rectas: método gráfico', en: 'Line Crossing: graphical method', ca: 'Encreuament de Rectes: mètode gràfic' }),
      descripcion: tr({ es: 'Con la mecánica del juego: dibuja las dos rectas del sistema y marca dónde se cortan, o di si son paralelas o la misma recta.', en: 'Using the game mechanic: draw both lines of the system and mark where they cross, or say if they are parallel or the same line.', ca: 'Amb la mecànica del joc: dibuixa les dues rectes del sistema i marca on es tallen, o digues si són paral·leles o la mateixa recta.' }),
      emoji: '✖️',
      detalles: [
        tr({ es: '3 niveles', en: '3 levels', ca: '3 nivells' }),
        tr({ es: '10 preguntas', en: '10 questions', ca: '10 preguntes' }),
        tr({ es: 'Con el juego', en: 'With the game', ca: 'Amb el joc' }),
      ],
      to: localPath('/examen/cruce-rectas-test'),
    },
    {
      id: 'caza-la-raiz',
      titulo: tr({ es: 'Caza la Raíz: ecuaciones de 2.º grado', en: 'Root Hunt: quadratic equations', ca: 'Caça l’Arrel: equacions de 2n grau' }),
      descripcion: tr({ es: 'Con la mecánica del juego: resuelve la ecuación, marca sus soluciones en el eje X y mira cómo la parábola lo corta justo ahí.', en: 'Using the game mechanic: solve the equation, mark its solutions on the x-axis and watch the parabola cross it right there.', ca: 'Amb la mecànica del joc: resol l’equació, marca les solucions a l’eix X i mira com la paràbola el talla just allà.' }),
      emoji: '🌱',
      detalles: [
        tr({ es: '3 niveles', en: '3 levels', ca: '3 nivells' }),
        tr({ es: '10 preguntas', en: '10 questions', ca: '10 preguntes' }),
        tr({ es: 'Con el juego', en: 'With the game', ca: 'Amb el joc' }),
      ],
      to: localPath('/examen/caza-la-raiz-test'),
    },
    {
      id: 'examen',
      titulo: ca ? 'Examen de pràctica' : en ? 'Practice exam' : 'Examen de práctica',
      descripcion: ca
        ? 'Preguntes d\'opció múltiple sobre equacions de 1r i 2n grau, sistemes d\'equacions, monomis i factorització.'
        : en
        ? 'Multiple-choice questions on 1st and 2nd degree equations, systems of equations, monomials and factorisation.'
        : 'Preguntas de opción múltiple sobre ecuaciones de 1.º y 2.º grado, sistemas de ecuaciones, monomios y factorización.',
      emoji: '🔣',
      detalles: [
        ca ? 'Opció múltiple' : en ? 'Multiple choice' : 'Opción múltiple',
        'ESO',
        ca ? 'Nota final' : en ? 'Final grade' : 'Nota final',
      ],
      to: localPath('/examen/algebra'),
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
          {' '}/{' '}<span className="text-white/50">{ca ? 'Àlgebra' : en ? 'Algebra' : 'Álgebra'}</span>
        </p>
        <div className="flex items-center gap-4">
          <ArteCabecera emoji="🔣" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {metaTitle}
            </h1>
          </div>
        </div>
      </div>

      <ContenidoTema tema="algebra" lang={lang} />

      <div className="max-w-2xl mx-auto w-full space-y-4">
        <h2 className="text-white font-black text-xl">
          {ca ? 'Modes disponibles' : en ? 'Available modes' : 'Modos disponibles'}
        </h2>
        {opciones.map(o => (
          <TarjetaPractica key={o.id} to={o.to} state={o.state} titulo={o.titulo} desc={o.descripcion} detalles={o.detalles} />
        ))}

        {!en && !ca && (
          <a
            href="https://www.youtube.com/watch?v=DpWiRC3CZMM"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-white/10 p-4 transition-all hover:border-amber-500/30 hover:scale-[1.01] group"
            style={{ background: 'rgba(17,20,29,0.86)' }}>
            <span className="text-2xl shrink-0">🎬</span>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-white group-hover:text-amber-300 transition-colors">Vídeo: ¿cómo funciona una balanza?</p>
              <p className="text-white/50 text-sm leading-snug">La idea detrás del método: por qué puedes hacer lo mismo en los dos lados de una ecuación.</p>
            </div>
            <span className="text-amber-400 font-black shrink-0">→</span>
          </a>
        )}
      </div>
    </div>
  )
}
