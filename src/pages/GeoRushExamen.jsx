import { useCallback, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { PAISES } from '../data/paises'
import { miles } from '../lib/numeros'
import { conTema } from '../lib/temaEnDireccion'
import { temaPedido } from '../lib/topicCatalog'
import DondeVuelve from '../components/DondeVuelve'
import ExamenEscribe from '../components/ExamenEscribe'
import PageMeta from '../components/PageMeta'
import { SelectorExamen } from '../components/SobreExamen'
import SEOHead from '../components/SEOHead'

const REGION_FILTER = {
  europa:  p => p.continente === 'Europa' || p.continente === 'Europa/Asia',
  america: p => p.continente === 'América',
  asia:    p => p.continente === 'Asia' || p.continente === 'Europa/Asia',
  africa:  p => p.continente === 'África',
  oceania: p => p.continente === 'Oceanía',
}

const TOTAL = 10

const paisesDe = region => REGION_FILTER[region] ? PAISES.filter(REGION_FILTER[region]) : []

const REGIONES = [
  { id: 'europa',  label: { es: 'Europa',  en: 'Europe',  ca: 'Europa' } },
  { id: 'america', label: { es: 'América', en: 'America', ca: 'Amèrica' } },
  { id: 'asia',    label: { es: 'Asia',    en: 'Asia',    ca: 'Àsia' } },
  { id: 'africa',  label: { es: 'África',  en: 'Africa',  ca: 'Àfrica' } },
  { id: 'oceania', label: { es: 'Oceanía', en: 'Oceania', ca: 'Oceania' } },
]

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function generarPistas(pais, lang) {
  const en = lang === 'en'
  const ca = lang === 'ca'
  const pobRef = pais.poblacion > 100000000 ? 100000000 : pais.poblacion > 50000000 ? 50000000 : 20000000
  const areaRef = pais.area > 500000 ? 500000 : pais.area > 100000 ? 100000 : 50000
  const masPob = pais.poblacion >= pobRef
  const masArea = pais.area >= areaRef

  const hemi = pais.hemisferio === 'ambos'
    ? (ca ? 'nord i sud' : en ? 'Northern & Southern' : 'norte y sur')
    : (ca ? ({ norte: 'nord', sur: 'sud' }[pais.hemisferio] || pais.hemisferio) : en ? ({ norte: 'Northern', sur: 'Southern' }[pais.hemisferio] || pais.hemisferio) : pais.hemisferio)

  const obligatorias = shuffle([
    { texto: ca ? `Hemisferi ${hemi}` : en ? `${hemi} hemisphere` : `Hemisferio ${hemi}`, tipo: 'obligatoria' },
    { texto: ca ? `Té ${masArea ? 'més' : 'menys'} de ${miles(areaRef, lang)} km²` : en ? `${masArea ? 'More' : 'Less'} than ${miles(areaRef, lang)} km²` : `Tiene ${masArea ? 'más' : 'menos'} de ${miles(areaRef, lang)} km²`, tipo: 'obligatoria' },
    { texto: ca ? `Té ${masPob ? 'més' : 'menys'} de ${(pobRef / 1000000).toFixed(0)}M d'habitants` : en ? `${masPob ? 'More' : 'Less'} than ${(pobRef / 1000000).toFixed(0)}M inhabitants` : `Tiene ${masPob ? 'más' : 'menos'} de ${(pobRef / 1000000).toFixed(0)}M habitantes`, tipo: 'obligatoria' },
    { texto: ca
      ? (pais.guerras === 'ambas' ? 'Va participar en ambdues guerres mundials' : pais.guerras === 'I' ? 'Va participar en la I Guerra Mundial' : pais.guerras === 'II' ? 'Va participar en la II Guerra Mundial' : 'No va participar en cap guerra mundial')
      : en
      ? (pais.guerras === 'ambas' ? 'Fought in both World Wars' : pais.guerras === 'I' ? 'Fought in WWI' : pais.guerras === 'II' ? 'Fought in WWII' : 'Did not fight in any World War')
      : (pais.guerras === 'ambas' ? 'Participó en ambas guerras mundiales' : pais.guerras === 'I' ? 'Participó en la I Guerra Mundial' : pais.guerras === 'II' ? 'Participó en la II Guerra Mundial' : 'No participó en guerras mundiales'),
      tipo: 'obligatoria' },
  ]).slice(0, 3)

  const regalos = shuffle([
    { texto: ca ? `Muntanya: ${pais.montana}` : en ? `Mountain: ${pais.montana}` : `Montaña: ${pais.montana}`, tipo: 'regalo' },
    { texto: ca ? `Riu: ${pais.rio}` : en ? `River: ${pais.rio}` : `Río: ${pais.rio}`, tipo: 'regalo' },
    { texto: ca ? `Idioma: ${pais.idioma}` : en ? `Language: ${pais.idioma}` : `Idioma: ${pais.idioma}`, tipo: 'regalo' },
    { texto: ca ? `Famós: ${pais.famoso}` : en ? `Famous: ${pais.famoso}` : `Famoso: ${pais.famoso}`, tipo: 'regalo' },
  ]).slice(0, 2)

  const result = [obligatorias[0]]
  const resto = shuffle([...obligatorias.slice(1), ...regalos])
  result.push(...resto)
  return result
}

// Sin región (entrada directa o desde el buscador): se explica el examen y se
// elige una. El key reinicia el examen entero al cambiar de región y al repetir.
export default function GeoRushExamen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { tr } = useLang()
  const [intento, setIntento] = useState(1)
  const { tema: region } = temaPedido(location.search, 'geografia', 'pistas')
  if (region) return <GeoRushPartida key={`${region}-${intento}`} region={region} onRepetir={() => setIntento(n => n + 1)} />
  return (
    <>
      <SEOHead title={tr({ es: 'Examen de países por pistas — GeoRush', en: 'Guess the country from clues — GeoRush exam', ca: 'Examen de països per pistes — GeoRush' })}
        description={tr({ es: 'Adivina el país con pistas: hemisferio, superficie, población, guerras mundiales, y después un río, una montaña o su idioma. Elige continente: 10 países.', en: 'Guess the country from clues: hemisphere, area, population, world wars, then a river, a mountain or its language. Pick a continent: 10 countries.', ca: 'Endevina el país amb pistes: hemisferi, superfície, població, guerres mundials, i després un riu, una muntanya o el seu idioma. Tria continent: 10 països.' })}
        path="/examen/geografia" />
      <SelectorExamen id="geografia-examen" path="/examen/geografia" arte="georush" datos={[{ es: "10 países", en: "10 countries", ca: "10 països" }, { es: "Con pistas", en: "With clues", ca: "Amb pistes" }]}
        titulo={{ es: 'Adivina el país por pistas', en: 'Guess the country from clues', ca: 'Endevina el país per pistes' }}
        intro={{ es: 'Elige un continente para empezar', en: 'Choose a continent to start', ca: 'Tria un continent per començar' }}
        opciones={REGIONES.filter(r => paisesDe(r.id).length >= TOTAL).map(r => ({ ...r, sub: { es: paisesDe(r.id).length + ' países', en: paisesDe(r.id).length + ' countries', ca: paisesDe(r.id).length + ' països' } }))}
        onElegir={r => navigate(conTema(location.pathname, r.id), { state: location.state })}
        parrafos={[
          { es: 'Cada pregunta es un país escondido. Primero salen pistas de razonar —en qué hemisferio está, si tiene más o menos habitantes o kilómetros cuadrados que una cifra de referencia, si participó en las guerras mundiales— y, si no lo sabes, se destapan otras más concretas: una montaña, un río, su idioma o algo por lo que es famoso. Cuantas menos pistas necesites, mejor.',
            en: 'Each question is a hidden country. First come clues to reason with — which hemisphere it is in, whether it has more or fewer inhabitants or square kilometres than a reference figure, whether it fought in the world wars — and if you do not know, more specific ones are revealed: a mountain, a river, its language or something it is famous for. The fewer clues you need, the better.',
            ca: 'Cada pregunta és un país amagat. Primer surten pistes de raonar —en quin hemisferi és, si té més o menys habitants o quilòmetres quadrats que una xifra de referència, si va participar en les guerres mundials— i, si no el saps, se’n destapen d’altres més concretes: una muntanya, un riu, el seu idioma o alguna cosa per la qual és famós. Com menys pistes necessitis, millor.' },
          { es: 'Es una forma de repasar geografía razonando, no solo memorizando: las pistas obligan a pensar en tamaños, poblaciones y posiciones relativas. Se responde escribiendo el nombre del país.',
            en: 'It is a way to revise geography by reasoning, not just memorising: the clues make you think about sizes, populations and relative positions. You answer by typing the country’s name.',
            ca: 'És una manera de repassar geografia raonant, no només memoritzant: les pistes obliguen a pensar en mides, poblacions i posicions relatives. Es respon escrivint el nom del país.' },
        ]} />
    </>
  )
}

function GeoRushPartida({ region, onRepetir }) {
  const { lang, tr, localPath, lt } = useLang()
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const backPath = state?.backPath
  const [pistasDe] = useState(() => new Map(shuffle(paisesDe(region)).slice(0, TOTAL).map(p => [p, generarPistas(p, lang)])))
  const nombres = useCallback(p => [lt(p, 'nombre'), p.nombre, p.nombreEn].filter(Boolean), [lt])
  const otroContinente = () => navigate(pathname, { state })
  const volver = localPath(backPath ?? `/estudiar/geografia/${region}`)
  const lugar = tr(REGIONES.find(r => r.id === region).label)

  return (
    <ExamenEscribe id="geografia-examen" tema={region} emoji="🌍"
      titulo={`${tr({ es: 'Países por pistas', en: 'Countries from clues', ca: 'Països per pistes' })} · ${lugar}`}
      meta={<PageMeta path="/examen/geografia" lang={lang} title={`GeoRush — ${lugar}`}
        description={tr({ es: 'Adivina países a partir de pistas. 10 preguntas, feedback inmediato.', en: 'Guess countries from clues. 10 questions, instant feedback.', ca: 'Endevina països a partir de pistes. 10 preguntes, retroalimentació immediata.' })} />}
      preguntas={[...pistasDe.keys()]} lista={PAISES} nombres={nombres} intentos={p => pistasDe.get(p).length}
      casilla={tr({ es: 'Escribe un país…', en: 'Type a country…', ca: 'Escriu un país…' })}
      ayuda={() => tr({ es: 'Tienes una pista más.', en: 'Here’s one more clue.', ca: 'Tens una pista més.' })}
      dato={p => lt(p, 'capital')}
      pinta={({ elemento, errores, resuelta }) => <Pistas pistas={pistasDe.get(elemento)} vistas={resuelta ? Infinity : errores + 1} />}
      salir={backPath ? { to: localPath(backPath) } : { onClick: otroContinente }}
      onRepetir={onRepetir}
      acciones={[
        { label: tr({ es: 'Cambiar de continente', en: 'Change continent', ca: 'Canviar de continent' }), onClick: otroContinente },
        { label: <DondeVuelve to={volver} />, to: volver },
      ]} />
  )
}

// Las que aún no se han ganado, tapadas pero con su sitio
function Pistas({ pistas, vistas }) {
  const { tr } = useLang()
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4">
      <h2 className="text-white font-bold text-base leading-tight mb-2.5 px-1">{tr({ es: '¿Qué país es?', en: 'Which country is it?', ca: 'Quin país és?' })}</h2>
      <ol className="space-y-1.5">
        {pistas.map((p, i) => {
          const vista = i < vistas
          return (
            <li key={i} className={`flex items-center gap-3 px-3.5 py-2 min-h-[2.75rem] rounded-xl border text-[15px] leading-tight transition-colors ${
              !vista ? 'bg-white/[0.02] border-white/[0.06] text-white/30' : i === vistas - 1 ? 'bg-[#EDAE49]/15 border-[#EDAE49]/40 text-white' : 'bg-white/5 border-white/10 text-white/80'}`}>
              <span className="shrink-0 w-6 text-center font-black text-sm" aria-hidden="true">{vista && p.tipo === 'regalo' ? '🎁' : i + 1}</span>
              <span>{vista ? p.texto : tr({ es: 'Sale si fallas', en: 'Shown if you miss', ca: 'Surt si falles' })}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
