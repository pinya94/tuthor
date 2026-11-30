import { Link, useNavigate } from 'react-router-dom'
import { nivelesDeTema } from '../lib/topicCatalog'
import { useLang } from '../context/LangContext'
import TemarioGrid from '../components/TemarioGrid'
import SEOEstatico from '../components/SEOEstatico'
import RecursosInteractivos from '../components/RecursosInteractivos'
import { ArteMateria } from '../components/arte/materias'

const TEMAS = [
  {
    // El único que no es una región: no se señala nada en el mapa, se
    // pregunta por los conceptos. Por eso lleva `examPath` y va directo al
    // examen en vez de pasar por /estudiar/geografia/<region>.
    id: 'fisica',
    titulo: 'Geografía Física', tituloEn: 'Physical Geography', tituloCa: 'Geografia Física',
    subtitulo: 'Relieve, ríos y clima', subtituloEn: 'Relief, rivers and climate', subtituloCa: 'Relleu, rius i clima',
    emoji: '⛰️', gradient: 'from-emerald-600 to-green-800',
    tags: ['relieve', 'rios', 'clima', 'meseta', 'peninsula', 'oceano'],
    niveles: nivelesDeTema('geografia', 'fisica'),
    examPath: '/examen/geografia-fisica-test',
  },
  {
    // Igual que Geografía Física: conceptos, no localización, así que va
    // directo al examen en vez de a un mapa que aquí no señalaría nada.
    id: 'humana',
    titulo: 'Geografía Humana', tituloEn: 'Human Geography', tituloCa: 'Geografia Humana',
    subtitulo: 'Población, migraciones y sectores económicos', subtituloEn: 'Population, migration and economic sectors', subtituloCa: 'Població, migracions i sectors econòmics',
    emoji: '👥', gradient: 'from-amber-600 to-orange-800',
    tags: ['poblacion', 'densidad', 'piramide', 'natalidad', 'migracion', 'sectores', 'paro', 'pib'],
    niveles: nivelesDeTema('geografia', 'humana'),
    examPath: '/examen/geografia-humana-test',
  },
  {
    // Conceptos e instituciones, no un mapa que señalar: directo al examen.
    id: 'union-europea',
    titulo: 'La Unión Europea', tituloEn: 'The European Union', tituloCa: 'La Unió Europea',
    subtitulo: 'Historia, euro, Schengen e instituciones', subtituloEn: 'History, the euro, Schengen and institutions', subtituloCa: 'Història, euro, Schengen i institucions',
    emoji: '⭐', gradient: 'from-blue-600 to-indigo-800',
    tags: ['ue', 'union europea', 'euro', 'schengen', 'parlamento', 'comision', 'bruselas', 'eu', 'european union'],
    niveles: nivelesDeTema('geografia', 'union-europea'),
    examPath: '/examen/geografia-ue-test',
  },
  {
    // La organización del Estado: tampoco hay mapa que señalar.
    id: 'constitucion',
    titulo: 'La Constitución y el Estado', tituloEn: 'The Constitution and the State', tituloCa: 'La Constitució i l’Estat',
    subtitulo: 'Poderes, Cortes, Gobierno y autonomías', subtituloEn: 'Powers, Parliament, government and regions', subtituloCa: 'Poders, Corts, Govern i autonomies',
    emoji: '📜', gradient: 'from-red-600 to-amber-600',
    tags: ['constitucion', 'estado', 'cortes', 'congreso', 'senado', 'gobierno', 'rey', 'monarquia parlamentaria', 'autonomias', 'poderes', 'constitution', 'parliament'],
    niveles: nivelesDeTema('geografia', 'constitucion'),
    examPath: '/examen/geografia-constitucion-test',
  },
  {
    // Mapas, escalas, coordenadas y husos: conceptos, directo al examen.
    id: 'representacion',
    titulo: 'La representación de la Tierra', tituloEn: 'Representing the Earth', tituloCa: 'La representació de la Terra',
    subtitulo: 'Mapas, escalas, coordenadas y husos horarios', subtituloEn: 'Maps, scales, coordinates and time zones', subtituloCa: 'Mapes, escales, coordenades i fusos horaris',
    emoji: '🧭', gradient: 'from-sky-600 to-indigo-800',
    tags: ['mapa', 'escala', 'latitud', 'longitud', 'paralelos', 'meridianos', 'husos horarios', 'proyeccion', 'curvas de nivel', 'time zones', 'map scale'],
    niveles: nivelesDeTema('geografia', 'representacion'),
    examPath: '/examen/geografia-representacion-test',
  },
  {
    id: 'espana',
    titulo: 'España', tituloEn: 'Spain', tituloCa: 'Espanya',
    subtitulo: 'Las 17 comunidades autónomas', subtituloEn: 'The 17 autonomous communities', subtituloCa: 'Les 17 comunitats autònomes',
    emoji: '🗺️', gradient: 'from-red-600 to-rose-800',
    tags: ['españa', 'comunidades', 'peninsula', 'spain', 'espanya'],
    niveles: nivelesDeTema('geografia', 'espana'),
  },
  {
    id: 'eeuu',
    titulo: 'Estados Unidos', tituloEn: 'United States', tituloCa: 'Estats Units',
    subtitulo: 'Los 50 estados americanos', subtituloEn: 'All 50 US states', subtituloCa: 'Els 50 estats americans',
    emoji: '🗽', gradient: 'from-blue-600 to-indigo-800',
    tags: ['estados unidos', 'usa', 'estados', 'north america', 'estats units'],
    niveles: nivelesDeTema('geografia', 'eeuu'),
  },
  {
    id: 'europa',
    titulo: 'Europa', tituloEn: 'Europe', tituloCa: 'Europa',
    subtitulo: 'De Islandia a Chipre', subtituloEn: 'From Iceland to Cyprus', subtituloCa: "D'Islàndia a Xipre",
    emoji: '🌍', gradient: 'from-teal-500 to-cyan-700',
    tags: ['europa', 'europe', 'países europeos', 'balcanes', 'escandinavia'],
    niveles: nivelesDeTema('geografia', 'europa'),
  },
  {
    id: 'america',
    titulo: 'América', tituloEn: 'The Americas', tituloCa: 'Amèrica',
    subtitulo: 'Del Canadá a la Patagonia', subtituloEn: 'From Canada to Patagonia', subtituloCa: 'Del Canadà a la Patagònia',
    emoji: '🌎', gradient: 'from-emerald-500 to-teal-700',
    tags: ['america', 'americas', 'latinoamerica', 'sudamerica', 'norte', 'sur'],
    niveles: nivelesDeTema('geografia', 'america'),
  },
  {
    id: 'asia',
    titulo: 'Asia', tituloEn: 'Asia', tituloCa: 'Àsia',
    subtitulo: 'De Japón a Turquía', subtituloEn: 'From Japan to Turkey', subtituloCa: 'Del Japó a Turquia',
    emoji: '🌏', gradient: 'from-orange-500 to-amber-700',
    tags: ['asia', 'japon', 'china', 'india', 'oriente', 'japan', 'turkey'],
    niveles: nivelesDeTema('geografia', 'asia'),
  },
  {
    id: 'africa',
    titulo: 'África', tituloEn: 'Africa', tituloCa: 'Àfrica',
    subtitulo: 'De Marruecos a Sudáfrica', subtituloEn: 'From Morocco to South Africa', subtituloCa: 'Del Marroc a Sud-àfrica',
    emoji: '🌍', gradient: 'from-yellow-500 to-orange-700',
    tags: ['africa', 'marruecos', 'nigeria', 'egipto', 'sahara', 'morocco'],
    niveles: nivelesDeTema('geografia', 'africa'),
  },
  {
    id: 'oceania',
    titulo: 'Oceanía', tituloEn: 'Oceania', tituloCa: 'Oceania',
    subtitulo: 'Australia y el Pacífico', subtituloEn: 'Australia and the Pacific', subtituloCa: "Austràlia i el Pacífic",
    emoji: '🏝️', gradient: 'from-cyan-500 to-sky-700',
    tags: ['oceania', 'australia', 'pacifico', 'nueva zelanda', 'pacific', 'new zealand'],
    niveles: nivelesDeTema('geografia', 'oceania'),
  },
]

export default function GeografiaIndex() {
  const navigate = useNavigate()
  const { lang, localPath, lt, tr } = useLang()
  const ca = lang === 'ca', en = lang === 'en'

  const items = TEMAS.map(t => ({
    ...t,
    titulo:    lt(t, 'titulo'),
    subtitulo: lt(t, 'subtitulo'),
    arte:      `geografia/${t.id}`,
  }))

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      <SEOEstatico path="/estudiar/geografia" />
      <div className="text-center mb-6">
        <ArteMateria id="geografia" />
        <p className="text-white/40 text-sm mb-1">
          {ca ? 'Estudiar · Geografia' : en ? 'Study · Geography' : 'Estudiar · Geografía'}
        </p>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          {ca ? 'Tria una regió' : en ? 'Pick a region' : 'Elige una región'}
        </h1>
        <p className="text-white/40 mt-1 text-sm">
          {ca ? 'Selecciona quina zona del món vols repassar'
            : en ? 'Select the part of the world you want to revise'
            : 'Selecciona qué zona del mundo quieres repasar'}
        </p>
      </div>

      <TemarioGrid
        items={items}
        onSelect={item => navigate(localPath(item.examPath || `/estudiar/geografia/${item.id}`))}
        hrefDe={item => localPath(item.examPath || `/estudiar/geografia/${item.id}`)}
        placeholder={ca ? 'Cercar regió, país...' : en ? 'Search region, country...' : 'Buscar región, país...'}
      />

      {/* Página de estudio general (no es un tema del catálogo con examen
          propio): por eso va como enlace y no como tarjeta de la rejilla. */}
      <Link to={localPath('/estudiar/geografia/continentes-y-oceanos')}
        className="max-w-3xl mx-auto w-full mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-3 text-left transition-colors">
        <span>
          <span className="block text-white font-bold">🌍 {tr({ es: 'Continentes y océanos', en: 'Continents and oceans', ca: 'Continents i oceans' })}</span>
          <span className="block text-white/40 text-sm">{tr({ es: 'Los seis continentes y los cinco océanos, de mayor a menor', en: 'The six continents and the five oceans, largest to smallest', ca: 'Els sis continents i els cinc oceans, de més gran a més petit' })}</span>
        </span>
        <span className="text-white/30">→</span>
      </Link>
      <Link to={localPath('/estudiar/geografia/provincias-de-espana')}
        className="max-w-3xl mx-auto w-full mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-3 text-left transition-colors">
        <span>
          <span className="block text-white font-bold">🗺️ {tr({ es: 'Las provincias de España', en: 'Spain’s provinces', ca: 'Les províncies d’Espanya' })}</span>
          <span className="block text-white/40 text-sm">{tr({ es: 'Las 50 provincias por comunidad autónoma', en: 'All 50 provinces by autonomous community', ca: 'Les 50 províncies per comunitat autònoma' })}</span>
        </span>
        <span className="text-white/30">→</span>
      </Link>
      <Link to={localPath('/juegos/puzle-mapa')} state={{ tema: lang === 'ca' ? 'comarques' : 'provincias' }}
        className="max-w-3xl mx-auto w-full mt-3 flex items-center justify-between gap-3 rounded-2xl border border-amber-300/30 bg-amber-300/5 hover:bg-amber-300/10 px-4 py-3 text-left transition-colors">
        <span>
          <span className="block text-white font-bold">🧩 {tr({ es: 'Puzle de Mapas', en: 'Map Puzzle', ca: 'Puzle de Mapes' })}</span>
          <span className="block text-white/40 text-sm">{tr({ es: 'Monta el mapa de provincias, comunidades o comarcas pieza a pieza', en: 'Build the map of Spain’s provinces and regions piece by piece', ca: 'Munta el mapa de comarques, províncies o comunitats peça a peça' })}</span>
        </span>
        <span className="text-white/30">→</span>
      </Link>
      <Link to={localPath('/estudiar/geografia/relieve-de-espana')}
        className="max-w-3xl mx-auto w-full mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-3 text-left transition-colors">
        <span>
          <span className="block text-white font-bold">⛰️ {tr({ es: 'El relieve de España', en: 'The relief of Spain', ca: 'El relleu d’Espanya' })}</span>
          <span className="block text-white/40 text-sm">{tr({ es: 'La Meseta, los sistemas montañosos y los picos más altos', en: 'The Meseta, the mountain ranges and the highest peaks', ca: 'La Meseta, els sistemes muntanyosos i els cims més alts' })}</span>
        </span>
        <span className="text-white/30">→</span>
      </Link>
      <Link to={localPath('/estudiar/geografia/clima-de-espana')}
        className="max-w-3xl mx-auto w-full mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-3 text-left transition-colors">
        <span>
          <span className="block text-white font-bold">🌦️ {tr({ es: 'Los climas de España', en: 'The climates of Spain', ca: 'Els climes d’Espanya' })}</span>
          <span className="block text-white/40 text-sm">{tr({ es: 'Oceánico, mediterráneo, de interior, de montaña y canario', en: 'Oceanic, Mediterranean, inland, mountain and Canary Islands', ca: 'Oceànic, mediterrani, d’interior, de muntanya i canari' })}</span>
        </span>
        <span className="text-white/30">→</span>
      </Link>
      <Link to={localPath('/estudiar/geografia/ciclo-del-agua')}
        className="max-w-3xl mx-auto w-full mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-3 text-left transition-colors">
        <span>
          <span className="block text-white font-bold">💧 {tr({ es: 'El ciclo del agua', en: 'The water cycle', ca: 'El cicle de l’aigua' })}</span>
          <span className="block text-white/40 text-sm">{tr({ es: 'Evaporación, condensación, precipitación… y cuánta agua dulce hay', en: 'Evaporation, condensation, precipitation… and how much fresh water there is', ca: 'Evaporació, condensació, precipitació… i quanta aigua dolça hi ha' })}</span>
        </span>
        <span className="text-white/30">→</span>
      </Link>

      {/* Los recursos de esta materia, después del temario, que es a lo que se
          viene a un hub: con varias tarjetas encima empujarían los temas fuera
          de la pantalla. */}
      <section className="max-w-3xl mx-auto w-full mt-10">
        <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">{tr({ es: 'Resolver mis ejercicios', en: 'Solve my exercises', ca: 'Resoldre els meus exercicis' })}</p>
        <RecursosInteractivos materia="geografia" />
      </section>
    </div>
  )
}
