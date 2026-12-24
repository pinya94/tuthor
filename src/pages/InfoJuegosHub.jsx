import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import SEOHead from '../components/SEOHead'
import { FICHAS_ES, FICHAS_EN, FICHAS_CA } from '../data/infoJuegosFichas'
import { ARTE_JUEGOS, ArteJuego, slugDeRuta } from '../components/arte'
import { ARTE_MATERIAS } from '../components/arte/materias'
import { createElement } from 'react'

const DATA = {
  es: {
    h1: 'Juegos Educativos Online',
    intro: 'Qué se aprende con cada juego, cómo se juega y ejemplos resueltos. Toca una materia o elige un juego.',
    cta: 'Ir a jugar',
  },
  en: {
    h1: 'Online Educational Games',
    intro: 'What each game teaches, how to play it and worked examples. Tap a subject or pick a game.',
    cta: 'Go and play',
  },
  ca: {
    h1: 'Jocs Educatius en Línia',
    intro: 'Què s’aprèn amb cada joc, com es juga i exemples resolts. Toca una matèria o tria un joc.',
    cta: 'Anar a jugar',
  },
}

// Orden y textos de cada categoría. Las tarjetas se derivan del registro de
// fichas (infoJuegosFichas), agrupadas por la materia normalizada: así toda
// ficha —presente o futura— queda enlazada desde el hub, sin listas a mano.
const CATS = [
  { key: 'matematicas',
    es: { t: 'Matemáticas y Cálculo Mental', x: 'Cálculo mental, fracciones, ecuaciones, funciones y geometría: se practican colocando piezas, equilibrando balanzas o apuntando a un número, no copiando cuentas.' },
    en: { t: 'Maths & Mental Arithmetic', x: 'Mental arithmetic, fractions, equations, functions and geometry, practised by placing pieces, balancing scales or aiming at a number, not by copying out sums.' },
    ca: { t: 'Matemàtiques i Càlcul Mental', x: 'Càlcul mental, fraccions, equacions, funcions i geometria: es practiquen col·locant peces, equilibrant balances o apuntant a un nombre, no copiant comptes.' } },
  { key: 'lengua',
    es: { t: 'Lengua e Idiomas', x: 'Trabajar vocabulario, categorías gramaticales y ortografía de forma activa es mucho más eficaz que estudiar listas de palabras. Nuestros juegos de lengua plantean retos contextualizados que refuerzan el español, el catalán y el inglés.' },
    en: { t: 'Language & Grammar', x: 'Actively working on vocabulary, word classes and spelling is far more effective than studying word lists. Our language games present contextualised challenges that reinforce Spanish, Catalan and English.' },
    ca: { t: 'Llengua i Idiomes', x: 'Treballar vocabulari, categories gramaticals i ortografia de forma activa és molt més eficaç que estudiar llistes de paraules. Els nostres jocs de llengua plantegen reptes contextualitzats que reforcen el català, el castellà i l\'anglès.' } },
  { key: 'historia',
    es: { t: 'Historia y Ciencias Sociales', x: 'Aprender fechas, contextos y personajes históricos no tiene por qué ser memorización pasiva. Nuestros juegos convierten los temarios oficiales en experiencias interactivas que fijan los conceptos de forma duradera.' },
    en: { t: 'History & Social Sciences', x: 'Learning dates, contexts and historical figures does not have to be passive memorisation. Our games turn official syllabuses into interactive experiences that make concepts stick.' },
    ca: { t: 'Història i Ciències Socials', x: 'Aprendre dates, contextos i personatges històrics no ha de ser memorització passiva. Els nostres jocs converteixen els temaris oficials en experiències interactives que fixen els conceptes de forma duradora.' } },
  { key: 'geografia',
    es: { t: 'Geografía', x: 'La geografía cobra vida cuando tienes que pensar rápido. Aprende países, continentes, ríos y montañas a través de pistas progresivas que te obligan a conectar datos geográficos en tiempo real.' },
    en: { t: 'Geography', x: 'Geography comes alive when you have to think fast. Learn countries, continents, rivers and mountains through progressive clues that force you to connect geographical data in real time.' },
    ca: { t: 'Geografia', x: 'La geografia pren vida quan has de pensar ràpid. Aprèn països, continents, rius i muntanyes a través de pistes progressives que t\'obliguen a connectar dades geogràfiques en temps real.' } },
  { key: 'biologia',
    es: { t: 'Ciencias Naturales', x: 'La biología y la geología se entienden mirando: la célula, los órganos, las cadenas alimentarias o el interior de la Tierra. Nuestros juegos convierten esos contenidos en retos visuales donde el alumno localiza, clasifica y predice en lugar de memorizar.' },
    en: { t: 'Natural Sciences', x: 'Biology and geology are understood by looking: the cell, the organs, food chains or the inside of the Earth. Our games turn that content into visual challenges where the student locates, classifies and predicts instead of memorising.' },
    ca: { t: 'Ciències Naturals', x: 'La biologia i la geologia s\'entenen mirant: la cèl·lula, els òrgans, les cadenes alimentàries o l\'interior de la Terra. Els nostres jocs converteixen aquests continguts en reptes visuals on l\'alumne localitza, classifica i prediu en lloc de memoritzar.' } },
  { key: 'fisica',
    es: { t: 'Física y Fuerzas', x: 'La física se entiende mejor viéndola. Nuestros juegos convierten conceptos como las fuerzas, los vectores y el equilibrio en retos visuales donde el alumno predice el resultado y comprueba al instante si acertó.' },
    en: { t: 'Physics & Forces', x: 'Physics is best understood by seeing it. Our games turn concepts like forces, vectors and equilibrium into visual challenges where the student predicts the outcome and checks instantly whether they were right.' },
    ca: { t: 'Física i Forces', x: 'La física s\'entén millor veient-la. Els nostres jocs converteixen conceptes com les forces, els vectors i l\'equilibri en reptes visuals on l\'alumne prediu el resultat i comprova a l\'instant si ha encertat.' } },
  { key: 'quimica',
    es: { t: 'Química y Reacciones', x: 'Ajustar ecuaciones químicas suele ser puro cálculo abstracto. Nuestros juegos lo convierten en equilibrar una balanza: el alumno cambia los coeficientes y ve, elemento a elemento, cómo se cumple la ley de conservación de la masa.' },
    en: { t: 'Chemistry & Reactions', x: 'Balancing chemical equations is usually pure abstract calculation. Our games turn it into balancing a scale: the student changes the coefficients and sees, element by element, how the law of conservation of mass is met.' },
    ca: { t: 'Química i Reaccions', x: 'Ajustar equacions químiques sol ser pur càlcul abstracte. Els nostres jocs ho converteixen en equilibrar una balança: l\'alumne canvia els coeficients i veu, element a element, com es compleix la llei de conservació de la massa.' } },
  { key: 'economia',
    es: { t: 'Economía y Finanzas Personales', x: 'Entender el dinero de verdad requiere tomar decisiones, no memorizar definiciones. Nuestro simulador de vida financiera enseña inflación, interés compuesto, deuda y señales de estafa jugando una vida entera.' },
    en: { t: 'Economics & Personal Finance', x: 'Truly understanding money takes making decisions, not memorising definitions. Our financial life simulator teaches inflation, compound interest, debt and scam signals by playing out a whole life.' },
    ca: { t: 'Economia i Finances Personals', x: 'Entendre els diners de debò requereix prendre decisions, no memoritzar definicions. El nostre simulador de vida financera ensenya inflació, interès compost, deute i senyals d\'estafa jugant una vida sencera.' } },
  { key: 'musica',
    es: { t: 'Música', x: 'Leer un pentagrama se aprende leyendo, no memorizando. Nuestro juego pone las notas en el piano de pantalla y el alumno las toca a contrarreloj, convirtiendo la lectura musical en un reflejo.' },
    en: { t: 'Music', x: 'Reading a musical staff is learned by reading, not memorising. Our game puts the notes on the on-screen piano and the student plays them against the clock, turning music reading into a reflex.' },
    ca: { t: 'Música', x: 'Llegir un pentagrama s\'aprèn llegint, no memoritzant. El nostre joc posa les notes al piano de pantalla i l\'alumne les toca a contrarellotge, convertint la lectura musical en un reflex.' } },
  { key: 'arte',
    es: { t: 'Historia del Arte', x: 'Reconocer un estilo es aprender a mirar: el arco, las columnas, la luz. Nuestros juegos dibujan los edificios con los rasgos de cada estilo para que el alumno los distinga razonando, no memorizando fotos.' },
    en: { t: 'Art History', x: 'Recognising a style means learning to look: the arch, the columns, the light. Our games draw buildings with each style’s features so students tell them apart by reasoning, not by memorising photos.' },
    ca: { t: 'Història de l’Art', x: 'Reconèixer un estil és aprendre a mirar: l’arc, les columnes, la llum. Els nostres jocs dibuixen els edificis amb els trets de cada estil perquè l’alumne els distingeixi raonant, no memoritzant fotos.' } },
  { key: 'vida',
    es: { t: 'Vida Práctica', x: 'Algunas cosas hay que tenerlas por reflejo. Nuestros juegos de vida práctica ponen al alumno ante emergencias reales a contrarreloj para que los primeros auxilios se conviertan en decisiones automáticas.' },
    en: { t: 'Life Skills', x: 'Some things you need as a reflex. Our life-skills games put the student in front of real emergencies against the clock so first aid becomes an automatic decision.' },
    ca: { t: 'Vida Pràctica', x: 'Algunes coses cal tenir-les per reflex. Els nostres jocs de vida pràctica posen l\'alumne davant d\'emergències reals a contrarellotge perquè els primers auxilis es converteixin en decisions automàtiques.' } },
]

// Materias cuyo dibujo se llama de otra forma
const ARTE_CAT = { lengua: 'espanol', vida: 'vida-practica' }

// Normaliza el texto libre de `asignatura` (variable entre fichas e idiomas) a
// la clave de categoría. Si aparece una materia nueva sin mapear, el test de
// invariantes (registries) lo caza; en runtime cae en la última categoría.
export const SUBJECT_OF = {
  // Matemáticas
  'Matemáticas': 'matematicas', 'Mathematics': 'matematicas', 'Matemàtiques': 'matematicas',
  // Lengua e idiomas
  'Lengua': 'lengua', 'Inglés': 'lengua', 'Lengua e Idiomas': 'lengua',
  'Language': 'lengua', 'Languages': 'lengua', 'English': 'lengua', 'Spanish language': 'lengua',
  'Llengua': 'lengua', 'Anglès': 'lengua', 'Llengua i Idiomes': 'lengua',
  // Historia
  'Historia': 'historia', 'History': 'historia', 'Història': 'historia',
  // Filosofía: va con historia y ciencias sociales (es historia del pensamiento)
  'Filosofía': 'historia', 'Philosophy': 'historia', 'Filosofia': 'historia',
  // Geografía
  'Geografía': 'geografia', 'Geography': 'geografia', 'Geografia': 'geografia',
  // Ciencias naturales (biología + geología)
  'Biología': 'biologia', 'Biology': 'biologia', 'Biologia': 'biologia',
  'Geología': 'biologia', 'Geology': 'biologia', 'Geologia': 'biologia',
  // Física
  'Física': 'fisica', 'Physics': 'fisica',
  // Química
  'Química': 'quimica', 'Chemistry': 'quimica',
  // Economía
  'Economía': 'economia', 'Economics': 'economia', 'Economia': 'economia',
  // Música
  'Música': 'musica', 'Music': 'musica',
  // Historia del Arte
  'Historia del Arte': 'arte', 'Art History': 'arte', 'Història de l’Art': 'arte',
  // Vida práctica
  'Vida Práctica': 'vida', 'Life Skills': 'vida', 'Vida Pràctica': 'vida',
}

export function subjectKeyDe(asignatura) {
  return SUBJECT_OF[asignatura] || CATS[CATS.length - 1].key
}

// Agrupa las fichas de un idioma por categoría, respetando el orden de CATS.
export function agrupaFichas(fichas) {
  const porCat = {}
  for (const [slug, f] of Object.entries(fichas)) {
    const key = subjectKeyDe(f.asignatura)
    ;(porCat[key] ||= []).push({ slug, arte: slugDeRuta(f.path), titulo: f.titulo, desc: f.subtitulo, emoji: f.emoji, gradient: f.gradient, tag: f.asignatura })
  }
  for (const key in porCat) porCat[key].sort((a, b) => a.titulo.localeCompare(b.titulo))
  return CATS.map(c => ({ cat: c, juegos: porCat[c.key] || [] })).filter(g => g.juegos.length)
}

export default function InfoJuegosHub() {
  const { tr, lang, localPath } = useLang()
  const d = DATA[lang] || DATA.es
  const L = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const fichas = lang === 'ca' ? FICHAS_CA : lang === 'en' ? FICHAS_EN : FICHAS_ES
  const grupos = agrupaFichas(fichas)

  const seoHub = {
    es: { title: 'Guía de Juegos Educativos', desc: 'Descubre todos los juegos educativos de Tuthor: matemáticas, lengua, historia, geografía, ciencias, física y química. Beneficios pedagógicos, ejemplos y cómo jugar sin pantallas.' },
    en: { title: 'Educational Games Guide', desc: 'Discover all Tuthor educational games: maths, language, history, geography, science, physics and chemistry. Pedagogical benefits, examples and how to play without screens.' },
    ca: { title: 'Guia de Jocs Educatius', desc: 'Descobreix tots els jocs educatius de Tuthor: matemàtiques, llengua, història, geografia, ciències, física i química. Beneficis pedagògics, exemples i com jugar sense pantalles.' },
  }[lang] || {}

  return (
    <div className="relative z-10">
      <SEOHead title={seoHub.title} description={seoHub.desc} path={lang==='en'?'/en/info/juegos':lang==='ca'?'/ca/info/juegos':'/info/juegos'} lang={lang} />
      <div className="px-4 sm:px-8 py-8 max-w-5xl mx-auto text-white">
        <nav className="text-white/45 text-xs mb-4">
          <Link to={localPath('/')} className="hover:text-white">{tr({ es: 'Inicio', en: 'Home', ca: 'Inici' })}</Link>
          <span aria-hidden="true"> / </span>
          <Link to={localPath('/juegos')} className="hover:text-white">{tr({ es: 'Todos los juegos', en: 'All games', ca: 'Tots els jocs' })}</Link>
        </nav>
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black mb-2">{d.h1}</h1>
          <p className="text-white/70 max-w-2xl leading-relaxed mb-5">{d.intro}</p>
          <ul className="flex flex-wrap gap-2">
            {grupos.map(({ cat, juegos }) => (
              <li key={cat.key}>
                <a href={'#' + cat.key} className="inline-block rounded-full bg-[#141b2e] border border-white/[0.08] hover:border-amber-400/50 px-3 py-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors">
                  {(cat[L] || cat.es).t} <span className="text-white/40">{juegos.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </header>

        <div className="space-y-12">
          {grupos.map(({ cat, juegos }) => {
            const cm = cat[L] || cat.es
            const arte = ARTE_MATERIAS[ARTE_CAT[cat.key] ?? cat.key]
            return (
              <section key={cat.key} id={cat.key} className="scroll-mt-20">
                <div className="flex items-center gap-3 mb-2">
                  {arte && <span className="w-16 aspect-video shrink-0 rounded-lg overflow-hidden bg-[#141b2e] border border-white/[0.08]">{createElement(arte, { className: 'w-full h-full' })}</span>}
                  <h2 className="text-xl sm:text-2xl font-black">{cm.t}</h2>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-4 max-w-3xl">{cm.x}</p>
                <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                  {juegos.map(j => (
                    <Link key={j.slug} to={localPath(`/info/juegos/${j.slug}`)}
                      className="group rounded-2xl overflow-hidden bg-[#141b2e] border border-white/[0.08] hover:border-amber-400/50 transition-colors">
                      {ARTE_JUEGOS[j.arte]
                        ? <ArteJuego slug={j.arte} className="w-full aspect-video block" />
                        : <span className="w-full aspect-video grid place-items-center text-4xl">{j.emoji}</span>}
                      <div className="p-3">
                        <h3 className="font-black text-[15px] leading-tight group-hover:text-amber-300 transition-colors mb-1">{j.titulo}</h3>
                        <p className="text-white/55 text-xs leading-snug">{j.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        <div className="text-center pt-10">
          <Link to={localPath('/juegos')} className="inline-block py-3.5 px-10 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-colors">
            {d.cta}
          </Link>
        </div>
      </div>
    </div>
  )
}
