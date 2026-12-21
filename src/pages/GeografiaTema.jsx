import { Navigate, useParams, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { PAISES } from '../data/paises'
import { paisesDeRegion } from '../lib/coordenadas'
import PageMeta from '../components/PageMeta'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import ContenidoTema, { contenidoMeta } from '../components/ContenidoTema'

const REGION_FILTER = {
  europa:  p => p.continente === 'Europa' || p.continente === 'Europa/Asia',
  america: p => p.continente === 'América',
  asia:    p => p.continente === 'Asia' || p.continente === 'Europa/Asia',
  africa:  p => p.continente === 'África',
  oceania: p => p.continente === 'Oceanía',
  espana:  () => false,
  eeuu:    () => false,
}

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

export default function GeografiaTema() {  const { lang, localPath } = useLang()
  const en = lang === 'en'
  const ca = lang === 'ca'
  const { region }  = useParams()
  const temasMeta   = TEMAS_META[lang] || TEMAS_META.es
  const meta        = temasMeta[region]

  if (!meta) return <Navigate to={localPath('/estudiar/geografia')} replace />

  const cMeta = contenidoMeta(region, lang)
  const metaDesc = cMeta?.desc || meta.descripcion
  const pageMeta = <PageMeta title={cMeta?.title || meta.titulo} description={metaDesc} path={`/estudiar/geografia/${region}`} lang={lang} />
  const courseSchema = <CourseSchema name={meta.titulo} description={metaDesc} path={`/estudiar/geografia/${region}`} lang={lang} subject={en ? 'Geography' : ca ? 'Geografia' : 'Geografía'} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: en ? 'Geography' : ca ? 'Geografia' : 'Geografía', path: '/estudiar/geografia' },
    { name: meta.titulo, path: `/estudiar/geografia/${region}` },
  ]} />

  const filter      = REGION_FILTER[region]
  const paisesCount = filter ? PAISES.filter(filter).length : 0
  const paisesMapaCount = filter ? PAISES.filter(p => filter(p) && p.area >= 30000).length : 0
  // Coordenadas usa su propio pool curado (coordenadasPaises.js, más
  // pequeño que PAISES.js), así que se cuenta aparte y con un mínimo más
  // bajo — no necesita 10 países distintos porque el examen puede repetir.
  const coordenadasCount = (region === 'espana' || region === 'eeuu') ? 0 : paisesDeRegion(region).length

  let modos = []
  if (region === 'espana') {
    modos = [{
      id: 'geomapa-espana',
      titulo: 'GeoMapa',
      descripcion: ca
        ? 'Identifica la comunitat autònoma il·luminada al mapa d\'Espanya. Si falles, reps pistes: la capital.'
        : en
        ? 'Identify the highlighted autonomous community on the map of Spain. If you miss, you get a hint: the capital.'
        : 'Identifica la comunidad autónoma iluminada en el mapa de España. Si fallas, recibes una pista: la capital.',
      emoji: '🗺️',
      gradient: 'from-red-500 to-rose-700',
      detalles: ['17 ' + (ca ? 'comunitats' : en ? 'communities' : 'comunidades'), `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `2 ${ca ? 'intents' : en ? 'attempts' : 'intentos'}`],
      to: localPath('/examen/geomapa-espana'), state: { backPath: `/estudiar/geografia/espana` },
    }]
  } else if (region === 'eeuu') {
    modos = [{
      id: 'geomapa-eeuu',
      titulo: 'GeoMapa',
      descripcion: ca
        ? 'Identifica l\'estat il·luminat al mapa dels Estats Units. Si falles, reps pistes: la capital.'
        : en
        ? 'Identify the highlighted state on the map of the United States. If you miss, you get a hint: the capital.'
        : 'Identifica el estado iluminado en el mapa de Estados Unidos. Si fallas, recibes una pista: la capital.',
      emoji: '🗺️',
      gradient: 'from-blue-500 to-indigo-700',
      detalles: ['50 ' + (ca ? 'estats' : en ? 'states' : 'estados'), `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `2 ${ca ? 'intents' : en ? 'attempts' : 'intentos'}`],
      to: localPath('/examen/geomapa-eeuu'), state: { backPath: `/estudiar/geografia/eeuu` },
    }]
  } else {
    modos = [
      paisesCount >= 10 && {
        id: 'georush',
        titulo: 'GeoRush',
        descripcion: ca
          ? 'Endevina el país a partir de pistes geogràfiques, demogràfiques i històriques. 10 països per examen.'
          : en
          ? 'Guess the country from geographical, demographic and historical clues. 10 countries per exam.'
          : 'Adivina el país a partir de pistas geográficas, demográficas e históricas. 10 países por examen.',
        emoji: '🌍',
        gradient: 'from-teal-500 to-cyan-700',
        detalles: [`${paisesCount} ${ca ? 'països' : en ? 'countries' : 'países'}`, `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `5 ${ca ? 'pistes mixtes' : en ? 'mixed clues' : 'pistas mixtas'} (3🔒 + 2🎁)`],
        to: localPath('/examen/geografia'), state: { region, titulo: meta.titulo, backPath: `/estudiar/geografia/${region}` },
      },
      paisesMapaCount >= 10 && {
        id: 'geomapa',
        titulo: 'GeoMapa',
        descripcion: ca
          ? 'Identifica el país il·luminat al mapa mundial. Si falles, reps pistes: bandera i capital.'
          : en
          ? 'Identify the highlighted country on the world map. If you miss, you get hints: flag and capital.'
          : 'Identifica el país iluminado en el mapa mundial. Si fallas, recibes pistas: bandera y capital.',
        emoji: '🗺️',
        gradient: 'from-purple-500 to-violet-700',
        detalles: [`${paisesMapaCount} ${ca ? 'països' : en ? 'countries' : 'países'}`, `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, `3 ${ca ? 'intents per país' : en ? 'attempts per country' : 'intentos por país'}`],
        to: localPath('/examen/geomapa'), state: { region, titulo: meta.titulo, backPath: `/estudiar/geografia/${region}` },
      },
      coordenadasCount >= 3 && {
        id: 'coordenadas',
        titulo: 'Coordenadas',
        descripcion: ca
          ? 'Mou la latitud i la longitud fins a marcar cada país al mapa. Sense rellotge — el repte és saber, no ser ràpid.'
          : en
          ? 'Move latitude and longitude to mark each country on the map. No clock — the challenge is knowing, not being fast.'
          : 'Mueve la latitud y la longitud hasta marcar cada país en el mapa. Sin reloj — el reto es saber, no ser rápido.',
        emoji: '🌐',
        gradient: 'from-cyan-600 to-blue-900',
        detalles: [`${coordenadasCount} ${ca ? 'països' : en ? 'countries' : 'países'}`, `10 ${ca ? 'per examen' : en ? 'per exam' : 'por examen'}`, ca ? 'Sense temps' : en ? 'No timer' : 'Sin tiempo'],
        to: localPath('/examen/coordenadas-test'), state: { region, titulo: meta.titulo, backPath: `/estudiar/geografia/${region}` },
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
          <span className="text-5xl">{meta.emoji}</span>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{meta.titulo}</h1>
            <p className="text-white/40 text-sm mt-0.5">{meta.descripcion}</p>
          </div>
        </div>
      </div>

      <ContenidoTema tema={region} lang={lang} />

      <div className="max-w-2xl mx-auto w-full space-y-4">
        <p className="text-white/30 text-xs uppercase tracking-widest font-semibold">
          {ca ? 'Modes disponibles' : en ? 'Available modes' : 'Modos disponibles'}
        </p>

        {modos.map(modo => (
          <Link
            key={modo.id}
            to={modo.to} state={modo.state}
            className="block w-full group relative rounded-2xl overflow-hidden text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/40"
          >
            <div className={`bg-gradient-to-br ${modo.gradient} p-6`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl">{modo.emoji}</span>
                    <h3 className="font-black text-white text-xl">{modo.titulo}</h3>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed mb-4">{modo.descripcion}</p>
                  <div className="flex flex-wrap gap-2">
                    {modo.detalles.map(d => (
                      <span key={d} className="text-xs font-semibold bg-black/25 text-white/80 px-2.5 py-1 rounded-full border border-white/10">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                    <span className="text-white font-black text-lg">→</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}

        {/* Próximamente — only for continent regions, not espana/eeuu */}
        {region !== 'espana' && region !== 'eeuu' && (ca ? [
          { id: 'capitales', titulo: 'Capitals del Món', emoji: '🏙️', desc: 'Identifica la capital de cada país.' },
          { id: 'banderas', titulo: 'Banderes', emoji: '🏳️', desc: 'Reconeix els països per la seva bandera.' },
        ] : en ? [
          { id: 'capitales', titulo: 'World Capitals', emoji: '🏙️', desc: 'Identify the capital of each country.' },
          { id: 'banderas', titulo: 'Flags', emoji: '🏳️', desc: 'Recognise countries by their flag.' },
        ] : [
          { id: 'capitales', titulo: 'Capitales del Mundo', emoji: '🏙️', desc: 'Identifica la capital de cada país.' },
          { id: 'banderas', titulo: 'Banderas', emoji: '🏳️', desc: 'Reconoce los países por su bandera.' },
        ]).map(m => (
          <div key={m.id} className="w-full rounded-2xl bg-white/3 border border-white/8 p-5 opacity-50">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{m.emoji}</span>
              <div>
                <h3 className="font-bold text-white/60 text-base">{m.titulo}</h3>
                <p className="text-white/30 text-xs mt-0.5">{m.desc}</p>
              </div>
              <span className="ml-auto text-xs font-bold text-white/30 border border-white/15 px-2 py-0.5 rounded-full">{ca ? 'Aviat' : en ? 'Soon' : 'Pronto'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
