import { useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import DondeVuelve from '../components/DondeVuelve'
import ExamenEscribe, { TarjetaMapa } from '../components/ExamenEscribe'
import MapaRegiones from '../components/MapaRegiones'
import { ESTADOS } from '../data/eeuuStates'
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

export default function GeoMapaEEUUExamen() {
  const [intento, setIntento] = useState(1)
  return <Examen key={intento} onRepetir={() => setIntento(n => n + 1)} />
}

function Examen({ onRepetir }) {
  const { lang, tr, localPath } = useLang()
  const { backPath } = useLocation().state || {}
  const [preguntas] = useState(() => shuffle(ESTADOS).slice(0, TOTAL))
  const nombres = useCallback(e => [tr({ es: e.nombreEs, en: e.nombre, ca: e.nombreCa }), e.nombreEs, e.nombre, e.nombreCa], [tr])
  const volver = localPath(backPath ?? '/estudiar/geografia/eeuu')

  return (
    <ExamenEscribe id="geomapa-eeuu-examen" emoji="🇺🇸" sinPortada
      titulo={tr({ es: 'Mapa de Estados Unidos', en: 'Map of the United States', ca: 'Mapa dels Estats Units' })}
      meta={<PageMeta path="/examen/geomapa-eeuu" lang={lang}
        title={tr({ es: 'Examen Mapa de Estados Unidos', en: 'USA States Map Exam', ca: 'Examen Mapa dels EUA' })}
        description={tr({ es: 'Identifica los estados de EE.UU. en el mapa interactivo. 10 preguntas, feedback inmediato.', en: 'Identify US states on an interactive map. 10 questions, instant feedback.', ca: 'Identifica els estats dels EUA al mapa interactiu. 10 preguntes, retroalimentació immediata.' })} />}
      preguntas={preguntas} lista={ESTADOS} nombres={nombres} intentos={() => INTENTOS}
      casilla={tr({ es: 'Escribe un estado…', en: 'Type a state…', ca: 'Escriu un estat…' })}
      ayuda={({ elemento }) => tr({ es: `Su capital es ${elemento.capital}.`, en: `Its capital is ${elemento.capital}.`, ca: `La capital és ${elemento.capital}.` })}
      dato={e => e.capital}
      pinta={({ elemento, errores }) => (
        <TarjetaMapa pregunta={tr({ es: '¿Qué estado es?', en: 'Which state is it?', ca: 'Quin estat és?' })} ayudas={errores > 0 && <span>🏛️ {elemento.capital}</span>}>
          <MapaRegiones mapa="estados-unidos" destaca={p => p.nombre === elemento.nombre} />
        </TarjetaMapa>
      )}
      salir={{ to: volver }} onRepetir={onRepetir} acciones={[{ label: <DondeVuelve to={volver} />, to: volver }]} />
  )
}
