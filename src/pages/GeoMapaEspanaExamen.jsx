import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import DondeVuelve from '../components/DondeVuelve'
import ExamenEscribe, { TarjetaMapa } from '../components/ExamenEscribe'
import MapaRegiones from '../components/MapaRegiones'
import { COMUNIDADES } from '../data/espanaRegiones'
import PageMeta from '../components/PageMeta'

const TOTAL = 10
const INTENTOS = 2

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function GeoMapaEspanaExamen() {
  const [intento, setIntento] = useState(1)
  return <Examen key={intento} onRepetir={() => setIntento(n => n + 1)} />
}

function Examen({ onRepetir }) {
  const { lang, tr, localPath } = useLang()
  const { backPath } = useLocation().state || {}
  const [preguntas] = useState(() => shuffle(COMUNIDADES).slice(0, TOTAL))
  const nombres = useCallback(c => [tr(c.nombre), ...Object.values(c.nombre), ...c.tambien], [tr])
  const capital = c => tr(c.capital)
  const volver = localPath(backPath ?? '/estudiar/geografia/espana')

  return (
    <ExamenEscribe id="geomapa-espana-examen" emoji="🇪🇸" sinPortada
      titulo={tr({ es: 'Mapa de España', en: 'Map of Spain', ca: 'Mapa d’Espanya' })}
      meta={<PageMeta path="/examen/geomapa-espana" lang={lang}
        title={tr({ es: 'Examen Mapa de España', en: 'Spain Map Exam', ca: 'Examen Mapa d\'Espanya' })}
        description={tr({ es: 'Identifica las comunidades autónomas de España en el mapa interactivo. 10 preguntas, feedback inmediato.', en: 'Identify Spanish regions on an interactive map. 10 questions, instant feedback.', ca: 'Identifica les comunitats autònomes d\'Espanya al mapa. 10 preguntes, retroalimentació immediata.' })} />}
      preguntas={preguntas} lista={COMUNIDADES} nombres={nombres} intentos={() => INTENTOS}
      casilla={tr({ es: 'Escribe una comunidad…', en: 'Type a region…', ca: 'Escriu una comunitat…' })}
      ayuda={({ elemento }) => (elemento.dosCapitales
        ? tr({ es: `Tiene dos capitales: ${capital(elemento)}.`, en: `It has two capitals: ${capital(elemento)}.`, ca: `Té dues capitals: ${capital(elemento)}.` })
        : tr({ es: `Su capital es ${capital(elemento)}.`, en: `Its capital is ${capital(elemento)}.`, ca: `La capital és ${capital(elemento)}.` }))}
      dato={capital}
      pinta={({ elemento, errores }) => (
        <TarjetaMapa pregunta={tr({ es: '¿Qué comunidad es?', en: 'Which region is it?', ca: 'Quina comunitat és?' })} ayudas={errores > 0 && <span>🏛️ {capital(elemento)}</span>}>
          <MapaRegiones mapa="comunidades" destaca={p => p.id === elemento.id} />
        </TarjetaMapa>
      )}
      salir={{ to: volver }} onRepetir={onRepetir} acciones={[{ label: <DondeVuelve to={volver} />, to: volver }]} />
  )
}
