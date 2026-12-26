import { useCallback, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { PAISES } from '../data/paises'
import { nombresPais } from '../lib/nombresPaises'
import { conTema } from '../lib/temaEnDireccion'
import { temaPedido } from '../lib/topicCatalog'
import DondeVuelve from '../components/DondeVuelve'
import ExamenEscribe, { TarjetaMapa } from '../components/ExamenEscribe'
import WorldMap from '../components/WorldMap'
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

const REGIONES = [
  { id: 'europa',  label: { es: 'Europa',  en: 'Europe',  ca: 'Europa' } },
  { id: 'america', label: { es: 'América', en: 'America', ca: 'Amèrica' } },
  { id: 'asia',    label: { es: 'Asia',    en: 'Asia',    ca: 'Àsia' } },
  { id: 'africa',  label: { es: 'África',  en: 'Africa',  ca: 'Àfrica' } },
  { id: 'oceania', label: { es: 'Oceanía', en: 'Oceania', ca: 'Oceania' } },
]

const TOTAL = 10
const MIN_AREA = 30000
const INTENTOS = 3

const paisesDe = region => REGION_FILTER[region] ? PAISES.filter(p => REGION_FILTER[region](p) && p.area >= MIN_AREA) : []

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function flagToCode(emoji) {
  return [...emoji].map(c => String.fromCharCode(c.codePointAt(0) - 0x1F1E6 + 65)).join('').toLowerCase()
}

function FlagImg({ bandera, size }) {
  const code = flagToCode(bandera)
  return <img src={`https://flagcdn.com/w80/${code}.png`} alt="" width={size} height={Math.round(size * 0.75)} className="inline-block rounded shadow-sm shrink-0" />
}

// Sin región (entrada directa o desde el buscador): se explica y se elige. El key
// reinicia el examen entero al cambiar de región y al repetir.
export default function GeoMapaExamen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { tr } = useLang()
  const [intento, setIntento] = useState(1)
  const { tema: region } = temaPedido(location.search, 'geografia', 'mapa')
  if (region) return <GeoMapaPartida key={`${region}-${intento}`} region={region} onRepetir={() => setIntento(n => n + 1)} />
  return (
    <>
      <SEOHead title={tr({ es: 'Examen de mapa: países del mundo', en: 'Map exam: countries of the world', ca: 'Examen de mapa: països del món' })}
        description={tr({ es: 'Se ilumina un país en el mapa y hay que escribir cuál es. Elige continente: 10 países, tres intentos por país y la capital como ayuda.', en: 'A country lights up on the map and you type which one it is. Pick a continent: 10 countries, three tries each and the capital as a hint.', ca: 'S’il·lumina un país al mapa i cal escriure quin és. Tria continent: 10 països, tres intents per país i la capital com a ajuda.' })}
        path="/examen/geomapa" />
      <SelectorExamen id="geomapa-examen" path="/examen/geomapa" arte="geomapa" datos={[{ es: "10 países", en: "10 countries", ca: "10 països" }, { es: "Con pista si fallas", en: "A clue if you miss", ca: "Amb pista si falles" }]}
        titulo={{ es: 'Examen de mapa: ¿qué país es?', en: 'Map exam: which country is it?', ca: 'Examen de mapa: quin país és?' }}
        intro={{ es: 'Elige un continente para empezar', en: 'Choose a continent to start', ca: 'Tria un continent per començar' }}
        opciones={REGIONES.filter(r => paisesDe(r.id).length >= TOTAL)}
        onElegir={r => navigate(conTema(location.pathname, r.id), { state: location.state })}
        parrafos={[
          { es: 'En el mapa del continente se marca un país y hay que escribir su nombre. Tienes tres intentos; si fallas, puedes ver su capital como pista. Solo entran países de un tamaño que se distinga bien en el mapa, para que el examen pruebe si sabes situarlos y no tu vista.',
            en: 'A country is highlighted on the continent map and you type its name. You get three tries; if you miss, you can see its capital as a hint. Only countries big enough to see clearly on the map are included, so the exam tests whether you can place them, not your eyesight.',
            ca: 'Al mapa del continent es marca un país i cal escriure’n el nom. Tens tres intents; si falles, pots veure’n la capital com a pista. Només hi entren països d’una mida que es distingeixi bé al mapa, perquè l’examen provi si els saps situar i no la teva vista.' },
          { es: 'Situar un país es lo que más cuesta de la geografía política: muchos alumnos saben nombres y capitales pero no dónde está cada uno. Repetir el examen con el mismo continente fija el mapa mental mucho mejor que mirarlo.',
            en: 'Placing a country is the hardest part of political geography: many students know names and capitals but not where each one is. Repeating the exam with the same continent fixes the mental map far better than just looking at it.',
            ca: 'Situar un país és el que més costa de la geografia política: molts alumnes saben noms i capitals però no on és cadascun. Repetir l’examen amb el mateix continent fixa el mapa mental molt millor que mirar-lo.' },
        ]} />
    </>
  )
}

function GeoMapaPartida({ region, onRepetir }) {
  const { lang, tr, localPath, lt } = useLang()
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const backPath = state?.backPath
  const [preguntas] = useState(() => shuffle(paisesDe(region)).slice(0, TOTAL))
  const nombres = useCallback(p => nombresPais(p, lang), [lang])
  const otroContinente = () => navigate(pathname, { state })
  const volver = localPath(backPath ?? `/estudiar/geografia/${region}`)
  const lugar = tr(REGIONES.find(r => r.id === region).label)

  return (
    <ExamenEscribe id="geomapa-examen" tema={region} emoji="🗺️" ancho={600}
      titulo={`${tr({ es: 'Mapa', en: 'Map', ca: 'Mapa' })} · ${lugar}`}
      meta={<PageMeta path="/examen/geomapa" lang={lang}
        title={tr({ es: `Examen Mapa Mundi — ${lugar}`, en: `World Map Exam — ${lugar}`, ca: `Examen Mapa Mundi — ${lugar}` })}
        description={tr({ es: 'Identifica países en el mapa mundial. 10 preguntas, feedback inmediato.', en: 'Name countries on the world map. 10 questions, instant feedback.', ca: 'Identifica països al mapa mundial. 10 preguntes, retroalimentació immediata.' })} />}
      preguntas={preguntas} lista={PAISES} nombres={nombres} intentos={() => INTENTOS}
      casilla={tr({ es: 'Escribe un país…', en: 'Type a country…', ca: 'Escriu un país…' })}
      ayuda={({ elemento, errores }) => errores === 1
        ? tr({ es: 'Fíjate en su bandera.', en: 'Look at its flag.', ca: 'Fixa’t en la bandera.' })
        : tr({ es: `Su capital es ${lt(elemento, 'capital')}.`, en: `Its capital is ${lt(elemento, 'capital')}.`, ca: `La capital és ${lt(elemento, 'capital')}.` })}
      dato={p => lt(p, 'capital')}
      pinta={({ elemento, errores, resuelta }) => (
        <TarjetaMapa pregunta={tr({ es: '¿Qué país es?', en: 'Which country is it?', ca: 'Quin país és?' })}
          ayudas={<>
            {errores > 1 && <span>🏛️ {lt(elemento, 'capital')}</span>}
            {(errores > 0 || resuelta) && <FlagImg bandera={elemento.bandera} size={38} />}
          </>}>
          <WorldMap highlight={elemento.iso} region={region} className="rounded-xl overflow-hidden" />
        </TarjetaMapa>
      )}
      salir={backPath ? { to: localPath(backPath) } : { onClick: otroContinente }}
      onRepetir={onRepetir}
      acciones={[
        { label: tr({ es: 'Cambiar de continente', en: 'Change continent', ca: 'Canviar de continent' }), onClick: otroContinente },
        { label: <DondeVuelve to={volver} />, to: volver },
      ]} />
  )
}
