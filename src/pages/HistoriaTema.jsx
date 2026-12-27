import { lazy, useState } from 'react'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { NivelBarras } from '../components/IntroJuego'
import { useParams, useLocation, Link } from 'react-router-dom'
import { topicFormats, formatLevels, defaultLevel, resolveFormat, TOPIC_CATALOG } from '../lib/topicCatalog'
import { conTema } from '../lib/temaEnDireccion'
import { useLang } from '../context/LangContext'
import PageMeta from '../components/PageMeta'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import RecursosDelTema from '../components/RecursosDelTema'
import ClasePreparada from '../components/ClasePreparada'
import { DIAS_SENALADOS } from '../data/diasSenalados'
import ContenidoTema from '../components/ContenidoTema'
import { useContenidoMeta, useTextoTema } from '../lib/textoTema'
import { reglasLineaTiempo } from '../lib/grades'
import { miles } from '../lib/numeros'

const PaginaPerdida = lazy(() => import('./PaginaPerdida'))
const TarjetaVideo = lazy(() => import('../components/TarjetaVideo')) // solo un tema tiene vídeo

const NIVELES = {
  es: [
    { id: 'primaria', label: 'Primaria', emoji: '🎒' },
    { id: 'eso',      label: 'ESO',      emoji: '📖' },
    { id: 'bachillerato', label: 'Bachillerato', emoji: '🎓' },
  ],
  en: [
    { id: 'primaria', label: 'Primary', emoji: '🎒' },
    { id: 'eso',      label: 'Secondary', emoji: '📖' },
    { id: 'bachillerato', label: 'Sixth Form', emoji: '🎓' },
  ],
  ca: [
    { id: 'primaria', label: 'Primària', emoji: '🎒' },
    { id: 'eso',      label: 'ESO',      emoji: '📖' },
    { id: 'bachillerato', label: 'Batxillerat', emoji: '🎓' },
  ],
}

const TEMAS_META = {
  es: {
    primaria: { titulo: 'Grandes Hitos',          emoji: '🌍', descripcion: 'Los momentos más importantes que cambiaron el mundo.' },
    gce:      { titulo: 'Guerra Civil Española',   emoji: '⚔️', descripcion: 'De la Segunda República al franquismo, 1931–1978.' },
    wwii:     { titulo: 'Segunda Guerra Mundial',  emoji: '⚔️', descripcion: 'El conflicto más grande de la historia, 1939–1945.' },
    roma:     { titulo: 'Antigua Roma',            emoji: '🏛️', descripcion: 'Desde la fundación de Roma hasta la caída del Imperio.' },
    usa:      { titulo: 'Independencia Americana', emoji: '🦅', descripcion: 'De las colonias británicas a los Estados Unidos, 1773–1789.' },
    franquismo: { titulo: 'Franquismo y Transición', emoji: '🕊️', descripcion: 'De la dictadura de Franco a la Constitución de 1978, 1939–1982.' },
    prehistoria: { titulo: 'Prehistoria', emoji: '🦴', descripcion: 'Del Paleolítico al Neolítico: nómadas, fuego, agricultura y sedentarismo.' },
    antigua:  { titulo: 'Edad Antigua', emoji: '🏛️', descripcion: 'Mesopotamia, Egipto y Grecia: escritura, faraones y democracia.' },
    'edad-media': { titulo: 'Edad Media', emoji: '🏰', descripcion: 'Feudalismo, Al-Ándalus y la Reconquista, 476–1492.' },
    'edad-moderna': { titulo: 'Edad Moderna', emoji: '⛵', descripcion: 'Reyes Católicos, Descubrimiento de América e Ilustración, 1492–1789.' },
    'revolucion-francesa': { titulo: 'Revolución Francesa y Napoleón', emoji: '⚜️', descripcion: 'De la toma de la Bastilla al Imperio napoleónico, 1789–1815.' },
    'revolucion-industrial': { titulo: 'Revolución Industrial', emoji: '🏭', descripcion: 'Máquina de vapor, fábricas y movimiento obrero, siglos XVIII–XIX.' },
    'primera-guerra-mundial': { titulo: 'Primera Guerra Mundial', emoji: '🎖️', descripcion: 'La Gran Guerra, de Sarajevo al Tratado de Versalles, 1914–1919.' },
    'guerra-fria': { titulo: 'Guerra Fría', emoji: '🚀', descripcion: 'Estados Unidos contra la URSS, del telón de acero al Muro, 1947–1991.' },
    ciencia: { titulo: 'Historia de la ciencia', emoji: '🔬', descripcion: 'De Arquímedes al ADN: Copérnico, Galileo, Newton, Lavoisier, Darwin, Mendel, Curie, Einstein y la penicilina.' },
    entreguerras: { titulo: 'Entreguerras', emoji: '📉', descripcion: 'De Versalles a Polonia: el crac del 29, la Gran Depresión y los totalitarismos, 1919–1939.' },
    'espana-xix': { titulo: 'España en el siglo XIX', emoji: '🎩', descripcion: 'De la Guerra de la Independencia al 98: Cádiz, carlismo, Isabel II, el Sexenio y la Restauración, 1808–1898.' },
  },
  en: {
    primaria: { titulo: 'Great Milestones',        emoji: '🌍', descripcion: 'The most important moments that changed the world.' },
    gce:      { titulo: 'Spanish Civil War',        emoji: '⚔️', descripcion: 'From the Second Republic to Franco, 1931–1978.' },
    wwii:     { titulo: 'World War II',             emoji: '⚔️', descripcion: 'The greatest conflict in history, 1939–1945.' },
    roma:     { titulo: 'Ancient Rome',             emoji: '🏛️', descripcion: 'From the founding of Rome to the fall of the Empire.' },
    usa:      { titulo: 'American Independence',    emoji: '🦅', descripcion: 'From the British colonies to the United States, 1773–1789.' },
    franquismo: { titulo: 'Francoism & Transition', emoji: '🕊️', descripcion: 'From Franco\'s dictatorship to the 1978 Constitution, 1939–1982.' },
    prehistoria: { titulo: 'Prehistory', emoji: '🦴', descripcion: 'From the Palaeolithic to the Neolithic: nomads, fire, agriculture and settled life.' },
    antigua:  { titulo: 'Antiquity', emoji: '🏛️', descripcion: 'Mesopotamia, Egypt and Greece: writing, pharaohs and democracy.' },
    'edad-media': { titulo: 'The Middle Ages', emoji: '🏰', descripcion: 'Feudalism, Al-Andalus and the Reconquista, 476–1492.' },
    'edad-moderna': { titulo: 'The Early Modern Period', emoji: '⛵', descripcion: 'The Catholic Monarchs, the discovery of America and the Enlightenment, 1492–1789.' },
    'revolucion-francesa': { titulo: 'The French Revolution and Napoleon', emoji: '⚜️', descripcion: 'From the storming of the Bastille to the Napoleonic Empire, 1789–1815.' },
    'revolucion-industrial': { titulo: 'The Industrial Revolution', emoji: '🏭', descripcion: 'Steam engines, factories and the labour movement, 18th–19th centuries.' },
    'primera-guerra-mundial': { titulo: 'World War I', emoji: '🎖️', descripcion: 'The Great War, from Sarajevo to the Treaty of Versailles, 1914–1919.' },
    'guerra-fria': { titulo: 'The Cold War', emoji: '🚀', descripcion: 'The United States versus the USSR, from the Iron Curtain to the Wall, 1947–1991.' },
    ciencia: { titulo: 'History of Science', emoji: '🔬', descripcion: 'From Archimedes to DNA: Copernicus, Galileo, Newton, Lavoisier, Darwin, Mendel, Curie, Einstein and penicillin.' },
    entreguerras: { titulo: 'Between the Wars', emoji: '📉', descripcion: 'From Versailles to Poland: the 1929 crash, the Great Depression and totalitarianism, 1919–1939.' },
    'espana-xix': { titulo: 'Spain in the 19th Century', emoji: '🎩', descripcion: 'From the Peninsular War to 1898: Cádiz, Carlism, Isabella II, the Sexennium and the Restoration, 1808–1898.' },
  },
  ca: {
    primaria: { titulo: 'Grans Fites',              emoji: '🌍', descripcion: 'Els moments més importants que van canviar el món.' },
    gce:      { titulo: 'Guerra Civil Espanyola',    emoji: '⚔️', descripcion: 'De la Segona República al franquisme, 1931–1978.' },
    wwii:     { titulo: 'Segona Guerra Mundial',     emoji: '⚔️', descripcion: 'El conflicte més gran de la història, 1939–1945.' },
    roma:     { titulo: 'Antiga Roma',               emoji: '🏛️', descripcion: 'Des de la fundació de Roma fins a la caiguda de l\'Imperi.' },
    usa:      { titulo: 'Independència Americana',   emoji: '🦅', descripcion: 'De les colònies britàniques als Estats Units, 1773–1789.' },
    franquismo: { titulo: 'Franquisme i Transició', emoji: '🕊️', descripcion: 'De la dictadura de Franco a la Constitució del 1978, 1939–1982.' },
    prehistoria: { titulo: 'Prehistòria', emoji: '🦴', descripcion: 'Del Paleolític al Neolític: nòmades, foc, agricultura i sedentarisme.' },
    antigua:  { titulo: 'Edat Antiga', emoji: '🏛️', descripcion: 'Mesopotàmia, Egipte i Grècia: escriptura, faraons i democràcia.' },
    'edad-media': { titulo: 'Edat Mitjana', emoji: '🏰', descripcion: 'Feudalisme, Al-Àndalus i la Reconquesta, 476–1492.' },
    'edad-moderna': { titulo: 'Edat Moderna', emoji: '⛵', descripcion: 'Reis Catòlics, Descobriment d\'Amèrica i Il·lustració, 1492–1789.' },
    'revolucion-francesa': { titulo: 'Revolució Francesa i Napoleó', emoji: '⚜️', descripcion: 'De la presa de la Bastilla a l\'Imperi napoleònic, 1789–1815.' },
    'revolucion-industrial': { titulo: 'Revolució Industrial', emoji: '🏭', descripcion: 'Màquina de vapor, fàbriques i moviment obrer, segles XVIII–XIX.' },
    'primera-guerra-mundial': { titulo: 'Primera Guerra Mundial', emoji: '🎖️', descripcion: 'La Gran Guerra, de Sarajevo al Tractat de Versalles, 1914–1919.' },
    'guerra-fria': { titulo: 'Guerra Freda', emoji: '🚀', descripcion: 'Els Estats Units contra l\'URSS, del teló d\'acer al Mur, 1947–1991.' },
    ciencia: { titulo: 'Història de la ciència', emoji: '🔬', descripcion: "D'Arquimedes a l'ADN: Copèrnic, Galileu, Newton, Lavoisier, Darwin, Mendel, Curie, Einstein i la penicil·lina." },
    entreguerras: { titulo: 'Entreguerres', emoji: '📉', descripcion: 'De Versalles a Polònia: el crac del 29, la Gran Depressió i els totalitarismes, 1919–1939.' },
    'espana-xix': { titulo: 'Espanya al segle XIX', emoji: '🎩', descripcion: 'De la Guerra del Francès al 98: Cadis, carlisme, Isabel II, el Sexenni i la Restauració, 1808–1898.' },
  },
}

// Qué formatos y niveles existen para cada tema sale del catálogo único
// (src/lib/topicCatalog.js), el mismo que usa el profesor al asignar tareas:
// aquí solo se decide CÓMO se ve cada tarjeta, no CUÁL está disponible.

export default function HistoriaTema() {
  const location       = useLocation()
  const { lang, localPath, tr } = useLang()
  const { categoria }  = useParams()
  const temasMeta      = TEMAS_META[lang] || TEMAS_META.es
  const nivelesArr     = NIVELES[lang] || NIVELES.es
  const meta           = temasMeta[categoria]
  const cMeta          = useContenidoMeta(categoria, lang)
  const datos          = useTextoTema(categoria)?.historia // eventos y titulares de sus juegos
  const [nivel, setNivel] = useState(location.state?.nivel || defaultLevel('historia', categoria) || 'primaria')

  const en = lang === 'en'
  const ca = lang === 'ca'

  if (!meta) return <PaginaPerdida />

  const metaDesc = cMeta?.desc || meta.descripcion
  const pageMeta = <PageMeta title={cMeta?.title || meta.titulo} description={metaDesc} path={`/estudiar/historia/${categoria}`} lang={lang} />
  const courseSchema = <CourseSchema name={meta.titulo} description={metaDesc} path={`/estudiar/historia/${categoria}`} lang={lang} subject={en ? 'History' : ca ? 'Història' : 'Historia'} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: en ? 'History' : ca ? 'Història' : 'Historia', path: '/estudiar/historia' },
    { name: meta.titulo, path: `/estudiar/historia/${categoria}` },
  ]} />

  // Niveles y formatos disponibles: los decide el catálogo único
  const nivelesTema = TOPIC_CATALOG.historia.temas[categoria]?.niveles ?? []
  const nivelesDisponibles = nivelesArr.filter(n => nivelesTema.includes(n.id))
  const formatosDisponibles = new Set(topicFormats('historia', categoria).map(f => f.id))
  const disponible = id => formatosDisponibles.has(id) &&
    (formatLevels('historia', categoria, id).length === 0 || formatLevels('historia', categoria, id).includes(nivel))

  const nEventos = datos?.eventos[nivel] ?? 0
  const margen   = `${datos?.margenVaria[nivel] ? tr({ es: 'hasta ', en: 'up to ', ca: 'fins a ' }) : ''}±${miles(datos?.margen[nivel] ?? 1, lang)}`

  const { vidas: vidasLinea, aprobar: metaLinea } = reglasLineaTiempo(nivel, nEventos)
  const ltConfig = {
    livesLabel: tr({ es: `${vidasLinea} vidas`, en: `${vidasLinea} lives`, ca: `${vidasLinea} vides` }),
    winLabel: nivel === 'primaria'
      ? tr({ es: `Coloca ${metaLinea} → Apruebas`, en: `Place ${metaLinea} → Pass`, ca: `Col·loca’n ${metaLinea} → Aproves` })
      : tr({ es: 'Llega con vidas → Apruebas', en: 'Finish with a life left → Pass', ca: 'Arriba-hi amb vides → Aproves' }),
  }

  const modos = [
    // Hasta ahora TODOS los temas de historia tenían Línea del Tiempo, así que
    // nunca hizo falta comprobar disponible('linea-temporal') aquí (a
    // diferencia de las otras tres). Franquismo es el primer tema sin eventos
    // reales — sin este guard se ofrecería un juego vacío (0 eventos).
    disponible('linea-temporal') && {
      id: 'linea',
      titulo: ca ? 'Línia del Temps' : en ? 'Timeline' : 'Línea del Tiempo',
      descripcion: ca ? 'Col·loca els esdeveniments en ordre cronològic sense veure l\'any. Pura intuïció històrica.' : en ? 'Place events in chronological order without seeing the year. Pure historical intuition.' : 'Coloca los eventos en orden cronológico sin ver el año. Solo intuición histórica.',
      emoji: '📜',
      detalles: [ltConfig.livesLabel, ltConfig.winLabel, `${nEventos} ${ca ? 'esdeveniments' : en ? 'events' : 'eventos'}`],
      to: localPath(conTema('/examen/linea-temporal', categoria, nivel)), state: { backPath: `/estudiar/historia/${categoria}` },
    },
    disponible('quien-es-quien') && {
      id: 'personajes',
      titulo: ca ? 'Qui és qui?' : en ? 'Who is Who?' : '¿Quién es quién?',
      descripcion: ca ? 'Ratlla personatges amb cada pista fins a endevinar el secret. Les pistes canvien a cada partida.' : en ? 'Cross out figures with each clue until you guess the secret one. Clues change every game.' : 'Tacha personajes con cada pista hasta adivinar al secreto. Las pistas cambian en cada partida.',
      emoji: '🕵️',
      detalles: [ca ? '12 personatges per partida' : en ? '12 figures per game' : '12 personajes por partida', ca ? '300 pts si encertes a la 1a pista' : en ? '300 pts on 1st clue' : '300 pts si aciertas a la 1ª pista', ca ? '2 intents' : en ? '2 attempts' : '2 intentos'],
      to: localPath('/juegos/quien-es-quien'), state: { pool: categoria, backPath: `/estudiar/historia/${categoria}` },
    },
    disponible('portadas') && {
      id: 'portadas',
      titulo: ca ? 'Portades' : en ? 'Headlines' : 'Portadas',
      descripcion: tr({ es: 'Lee portadas recreadas de grandes momentos de la historia y decide si dicen la verdad. 10 portadas, nota al final.', en: 'Read recreated front pages of great moments in history and decide if they tell the truth. 10 front pages, graded.', ca: 'Llegeix portades recreades de grans moments de la història i decideix si diuen la veritat. 10 portades, nota al final.' }),
      emoji: '📰',
      detalles: [`${(datos?.portadas ?? 0)} ${ca ? 'titulars' : en ? 'headlines' : 'titulares'}`, `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, ca ? 'Veritat o mentida' : en ? 'True or false' : 'Verdad o mentira'],
      to: localPath(conTema('/examen/portadas', categoria)), state: { backPath: `/estudiar/historia/${categoria}` },
    },
    disponible('juego-fechas') && {
      id: 'fechas',
      titulo: ca ? 'Joc de Dates' : en ? 'Date Game' : 'Juego de Fechas',
      descripcion: tr({ es: `Escribe el año exacto de cada evento. Margen de ${margen} años. Una vida.`, en: `Write the exact year of each event. Margin of ${margen} years. One life.`, ca: `Escriu l’any exacte de cada esdeveniment. Marge de ${margen} anys. Una vida.` }),
      emoji: '📅',
      detalles: [ca ? '1 vida' : en ? '1 life' : '1 vida', tr({ es: `${margen} años de margen`, en: `${margen} years margin`, ca: `${margen} anys de marge` }), `${nEventos} ${ca ? 'preguntes' : en ? 'questions' : 'preguntas'}`],
      to: localPath(conTema('/examen/historia', categoria, nivel)), state: { backPath: `/estudiar/historia/${categoria}` },
    },
    // Cada tema tiene aquí su propia página de examen (a diferencia de los
    // otros modos, una página compartida). El id lo da topicCatalog.js: casi
    // siempre coincide con la categoria (gce, wwii, roma…), pero no siempre
    // (ciencia → historia-ciencia), así que no se supone.
    disponible('teoria') && {
      id: 'teoria',
      titulo: ca ? 'Teoria (tipus test)' : en ? 'Theory (quiz)' : 'Teoría (tipo test)',
      descripcion: ca ? '10 preguntes tipus test amb explicació a cada resposta. Nota al final.' : en ? '10 multiple-choice questions with an explanation for every answer. Graded at the end.' : '10 preguntas tipo test con explicación en cada respuesta. Nota al final.',
      emoji: '📝',
      detalles: [`10 ${ca ? 'preguntes' : en ? 'questions' : 'preguntas'}`, ca ? 'Explicació a cada resposta' : en ? 'Explanation each answer' : 'Explicación en cada respuesta'],
      to: localPath(`/examen/${resolveFormat('historia', categoria, 'teoria')?.game ?? categoria}`), state: { backPath: `/estudiar/historia/${categoria}` },
    },
  ].filter(Boolean)

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      {pageMeta}{courseSchema}{breadcrumb}

      {/* Breadcrumb + nivel switcher */}
      <div className="max-w-2xl mx-auto w-full mb-6">
        <p className="text-white/30 text-xs mb-4">
          <Link to={localPath('/estudiar/historia')} className="inline-block text-center hover:text-white/60 transition-colors">{lang === 'ca' ? 'Història' : lang === 'en' ? 'History' : 'Historia'}</Link>
          {' '}/{'  '}<span className="text-white/50">{meta.titulo}</span>
        </p>

        {/* Selector de nivel */}
        <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl w-fit">
          {nivelesDisponibles.map(n => (
            <button
              key={n.id}
              onClick={() => setNivel(n.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                nivel === n.id
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              <NivelBarras clave={n.id} />
              <span>{n.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cabecera del tema */}
      <div className="max-w-2xl mx-auto w-full mb-6">
        <div className="flex items-center gap-4">
          <ArteCabecera emoji={meta.emoji} />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{meta.titulo}</h1>
            <p className="text-white/40 text-sm mt-0.5">{meta.descripcion}</p>
          </div>
        </div>
      </div>

      <ContenidoTema tema={categoria} lang={lang} />

      {/* Modos de juego */}
      <div className="max-w-2xl mx-auto w-full space-y-4">
        <h2 className="text-white font-black text-xl">
          {lang === 'ca' ? 'Posa’t a prova' : lang === 'en' ? 'Test yourself' : 'Ponte a prueba'} · {nivelesArr.find(n => n.id === nivel)?.label}
        </h2>

        {modos.map(modo => (
          <TarjetaPractica key={modo.id} to={modo.to} state={modo.state} titulo={modo.titulo} desc={modo.descripcion} detalles={modo.detalles} />
        ))}
        {/* El vídeo está en castellano */}
        {categoria === 'gce' && lang === 'es' && (
          <TarjetaVideo href="https://www.youtube.com/watch?v=yj9N9DTtdas&t=93s" titulo="Vídeo: la Guerra Civil española"
            desc="Un repaso de la guerra en pocos minutos, para situarte antes de las fechas." />
        )}
      </div>

      {/* Material en papel de ESTA época: quien está en esta página ya está
          preparando esta clase. No pinta nada si la época no tiene tarjetas. */}
      <div className="max-w-2xl mx-auto w-full mt-10">
        {DIAS_SENALADOS.filter(d => d.tema === `historia/${categoria}`).map(d => <ClasePreparada key={d.id} dia={d} className="mb-10" />)}
        <RecursosDelTema materia="historia" tema={categoria} />
      </div>
    </div>
  )
}
