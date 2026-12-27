import { lazy } from 'react'
import { useParams, Link } from 'react-router-dom'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { useLang } from '../context/LangContext'
import { gameLabel } from '../lib/games'
import PageMeta from '../components/PageMeta'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import ContenidoTema from '../components/ContenidoTema'
import { useContenidoMeta, useTextoTema } from '../lib/textoTema'
import { conTema } from '../lib/temaEnDireccion'

const PaginaPerdida = lazy(() => import('./PaginaPerdida'))

const TEMAS_META = {
  es: {
    europa:  { titulo: 'Europa',          emoji: '🌍', descripcion: 'De Islandia a Chipre, pasando por los Balcanes y Escandinavia.' },
    america: { titulo: 'América',         emoji: '🌎', descripcion: 'Del Canadá a la Patagonia. Norte, Centro y Sudamérica.' },
    asia:    { titulo: 'Asia',            emoji: '🌏', descripcion: 'El continente más grande y diverso. De Japón a Turquía.' },
    africa:  { titulo: 'África',          emoji: '🌍', descripcion: 'De Marruecos a Sudáfrica. El continente más variado del planeta.' },
    oceania: { titulo: 'Oceanía',         emoji: '🏝️', descripcion: 'Australia, Nueva Zelanda y las islas del Pacífico.' },
    espana:  { titulo: 'España',          emoji: '🗺️', descripcion: 'Las 17 comunidades autónomas españolas. ¿Sabes dónde está cada una?' },
    eeuu:    { titulo: 'Estados Unidos',  emoji: '🗽', descripcion: 'Los 50 estados americanos. ¿Los identificas todos en el mapa?' },
  },
  en: {
    europa:  { titulo: 'Europe',          emoji: '🌍', descripcion: 'From Iceland to Cyprus, through the Balkans and Scandinavia.' },
    america: { titulo: 'The Americas',    emoji: '🌎', descripcion: 'From Canada to Patagonia. North, Central and South America.' },
    asia:    { titulo: 'Asia',            emoji: '🌏', descripcion: 'The largest and most diverse continent. From Japan to Turkey.' },
    africa:  { titulo: 'Africa',          emoji: '🌍', descripcion: 'From Morocco to South Africa. The most varied continent on the planet.' },
    oceania: { titulo: 'Oceania',         emoji: '🏝️', descripcion: 'Australia, New Zealand and the Pacific islands.' },
    espana:  { titulo: 'Spain',           emoji: '🗺️', descripcion: 'Spain\'s 17 autonomous communities. Can you place them on the map?' },
    eeuu:    { titulo: 'United States',   emoji: '🗽', descripcion: 'All 50 US states. Can you identify them all?' },
  },
  ca: {
    europa:  { titulo: 'Europa',          emoji: '🌍', descripcion: 'D\'Islàndia a Xipre, passant pels Balcans i Escandinàvia.' },
    america: { titulo: 'Amèrica',         emoji: '🌎', descripcion: 'Del Canadà a la Patagònia. Nord, Centre i Sudamèrica.' },
    asia:    { titulo: 'Àsia',            emoji: '🌏', descripcion: 'El continent més gran i divers. Del Japó a Turquia.' },
    africa:  { titulo: 'Àfrica',          emoji: '🌍', descripcion: 'Del Marroc a Sud-àfrica. El continent més variat del planeta.' },
    oceania: { titulo: 'Oceania',         emoji: '🏝️', descripcion: 'Austràlia, Nova Zelanda i les illes del Pacífic.' },
    espana:  { titulo: 'Espanya',         emoji: '🗺️', descripcion: 'Les 17 comunitats autònomes espanyoles. Saps on és cadascuna?' },
    eeuu:    { titulo: 'Estats Units',    emoji: '🗽', descripcion: 'Els 50 estats americans. Els identifiques tots al mapa?' },
  },
}

export default function GeografiaTema() {
  const { tr, lang, localPath } = useLang()
  const en = lang === 'en'
  const ca = lang === 'ca'
  const { region }  = useParams()
  const temasMeta   = TEMAS_META[lang] || TEMAS_META.es
  const meta        = temasMeta[region]
  const cMeta       = useContenidoMeta(region, lang)
  const paises      = useTextoTema(region)?.paises // cuántos entran en cada juego

  if (!meta) return <PaginaPerdida />

  const metaDesc = cMeta?.desc || meta.descripcion
  const pageMeta = <PageMeta title={cMeta?.title || meta.titulo} description={metaDesc} path={`/estudiar/geografia/${region}`} lang={lang} />
  const courseSchema = <CourseSchema name={meta.titulo} description={metaDesc} path={`/estudiar/geografia/${region}`} lang={lang} subject={en ? 'Geography' : ca ? 'Geografia' : 'Geografía'} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: en ? 'Geography' : ca ? 'Geografia' : 'Geografía', path: '/estudiar/geografia' },
    { name: meta.titulo, path: `/estudiar/geografia/${region}` },
  ]} />

  let modos
  if (region === 'espana') {
    modos = [{
      id: 'geomapa-espana',
      titulo: gameLabel('geomapa', lang),
      descripcion: ca
        ? 'Identifica la comunitat autònoma il·luminada al mapa d\'Espanya. Si falles, reps pistes: la capital.'
        : en
        ? 'Identify the highlighted autonomous community on the map of Spain. If you miss, you get a hint: the capital.'
        : 'Identifica la comunidad autónoma iluminada en el mapa de España. Si fallas, recibes una pista: la capital.',
      emoji: '🗺️',
      detalles: ['17 ' + (ca ? 'comunitats' : en ? 'communities' : 'comunidades'), `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `2 ${ca ? 'intents' : en ? 'attempts' : 'intentos'}`],
      to: localPath('/examen/geomapa-espana'), state: { backPath: `/estudiar/geografia/espana` },
    }]
  } else if (region === 'eeuu') {
    modos = [{
      id: 'geomapa-eeuu',
      titulo: gameLabel('geomapa', lang),
      descripcion: ca
        ? 'Identifica l\'estat il·luminat al mapa dels Estats Units. Si falles, reps pistes: la capital.'
        : en
        ? 'Identify the highlighted state on the map of the United States. If you miss, you get a hint: the capital.'
        : 'Identifica el estado iluminado en el mapa de Estados Unidos. Si fallas, recibes una pista: la capital.',
      emoji: '🗺️',
      detalles: ['50 ' + (ca ? 'estats' : en ? 'states' : 'estados'), `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `2 ${ca ? 'intents' : en ? 'attempts' : 'intentos'}`],
      to: localPath('/examen/geomapa-eeuu'), state: { backPath: `/estudiar/geografia/eeuu` },
    }]
  } else {
    modos = [
      paises?.georush >= 10 && {
        id: 'georush',
        titulo: 'GeoRush',
        descripcion: ca
          ? 'Endevina el país a partir de pistes geogràfiques, demogràfiques i històriques. 10 països per examen.'
          : en
          ? 'Guess the country from geographical, demographic and historical clues. 10 countries per exam.'
          : 'Adivina el país a partir de pistas geográficas, demográficas e históricas. 10 países por examen.',
        emoji: '🌍',
        detalles: [`${paises.georush} ${ca ? 'països' : en ? 'countries' : 'países'}`, `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `5 ${ca ? 'pistes mixtes' : en ? 'mixed clues' : 'pistas mixtas'} (3🔒 + 2🎁)`],
        to: localPath(conTema('/examen/geografia', region)), state: { backPath: `/estudiar/geografia/${region}` },
      },
      paises?.geomapa >= 10 && {
        id: 'geomapa',
        titulo: gameLabel('geomapa', lang),
        descripcion: ca
          ? 'Identifica el país il·luminat al mapa mundial. Si falles, reps pistes: bandera i capital.'
          : en
          ? 'Identify the highlighted country on the world map. If you miss, you get hints: flag and capital.'
          : 'Identifica el país iluminado en el mapa mundial. Si fallas, recibes pistas: bandera y capital.',
        emoji: '🗺️',
        detalles: [`${paises.geomapa} ${ca ? 'països' : en ? 'countries' : 'países'}`, `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `3 ${ca ? 'intents per país' : en ? 'attempts per country' : 'intentos por país'}`],
        to: localPath(conTema('/examen/geomapa', region)), state: { backPath: `/estudiar/geografia/${region}` },
      },
      // Con 3 basta: este examen puede repetir país
      paises?.coordenadas >= 3 && {
        id: 'coordenadas',
        titulo: gameLabel('coordenadas', lang),
        descripcion: ca
          ? 'Mou la latitud i la longitud fins a marcar cada país al mapa. Sense rellotge — el repte és saber, no ser ràpid.'
          : en
          ? 'Move latitude and longitude to mark each country on the map. No clock — the challenge is knowing, not being fast.'
          : 'Mueve la latitud y la longitud hasta marcar cada país en el mapa. Sin reloj — el reto es saber, no ser rápido.',
        emoji: '🌐',
        detalles: [`${paises.coordenadas} ${ca ? 'països' : en ? 'countries' : 'países'}`, `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, ca ? 'Sense temps' : en ? 'No timer' : 'Sin tiempo'],
        to: localPath(conTema('/examen/coordenadas-test', region)), state: { backPath: `/estudiar/geografia/${region}` },
      },
    ].filter(Boolean)
  }

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      {pageMeta}{courseSchema}{breadcrumb}
      <div className="max-w-2xl mx-auto w-full mb-6">
        <p className="text-white/30 text-xs mb-4">
          <Link to={localPath('/estudiar')} className="inline-block text-center hover:text-white/60 transition-colors">{ca ? 'Estudiar' : en ? 'Study' : 'Estudiar'}</Link>
          {' '}/{' '}
          <Link to={localPath('/estudiar/geografia')} className="inline-block text-center hover:text-white/60 transition-colors">{ca ? 'Geografia' : en ? 'Geography' : 'Geografía'}</Link>
          {' '}/{' '}<span className="text-white/50">{meta.titulo}</span>
        </p>

        <div className="flex items-center gap-4">
          <ArteCabecera emoji={meta.emoji} />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{meta.titulo}</h1>
            <p className="text-white/40 text-sm mt-0.5">{meta.descripcion}</p>
          </div>
        </div>
      </div>

      <ContenidoTema tema={region} lang={lang} />

      <div className="max-w-2xl mx-auto w-full space-y-4">
        <h2 className="text-white font-black text-xl">
          {tr({ es: 'Exámenes para ponerte a prueba', en: 'Exams to test yourself', ca: 'Exàmens per posar-te a prova' })}
        </h2>

        {modos.map(modo => (
          <TarjetaPractica key={modo.id} to={modo.to} state={modo.state} titulo={modo.titulo} desc={modo.descripcion} detalles={modo.detalles} />
        ))}
      </div>
    </div>
  )
}
