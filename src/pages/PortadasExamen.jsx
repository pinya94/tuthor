import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useExamen } from '../lib/useExamen'
import ArteExamen from '../components/ArteExamen'
import DondeVuelve from '../components/DondeVuelve'
import { HudExamen, SiguienteExamen } from '../components/HudExamen'
import PortadaCard from '../components/PortadaCard'
import ResultadoExamen from '../components/ResultadoExamen'
import { PORTADAS } from '../data/portadas'
import { conTema } from '../lib/temaEnDireccion'
import { temaPedido } from '../lib/topicCatalog'
import PageMeta from '../components/PageMeta'
import { SelectorExamen } from '../components/SobreExamen'
import SEOHead from '../components/SEOHead'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const TOTAL = 10

// Temas con portadas suficientes para un examen de 10.
const TEMAS_PORTADAS = [
  { id: 'primaria',     label: { es: 'Grandes hitos de la historia', en: 'Great milestones of history', ca: 'Grans fites de la història' } },
  { id: 'gce',          label: { es: 'Guerra Civil Española', en: 'Spanish Civil War', ca: 'Guerra Civil Espanyola' } },
  { id: 'wwii',         label: { es: 'Segunda Guerra Mundial', en: 'World War II', ca: 'Segona Guerra Mundial' } },
  { id: 'franquismo',   label: { es: 'Franquismo y Transición', en: 'Francoism & Transition', ca: 'Franquisme i Transició' } },
  { id: 'usa',          label: { es: 'Independencia de EE. UU.', en: 'American Independence', ca: 'Independència dels EUA' } },
  { id: 'edad-moderna', label: { es: 'Edad Moderna', en: 'The Early Modern Period', ca: 'Edat Moderna' } },
]

// Sin tema (entrada directa o desde el buscador): se explica y se elige. El key
// reinicia el examen entero al cambiar de tema y al repetir.
export default function PortadasExamen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { tr } = useLang()
  const [intento, setIntento] = useState(1)
  const { tema } = temaPedido(location.search, 'historia', 'portadas')
  if (tema) return <PortadasPartida key={`${tema}-${intento}`} categoria={tema} onRepetir={() => setIntento(n => n + 1)} />
  const n = id => PORTADAS.filter(p => p.temas?.includes(id)).length
  return (
    <>
      <SEOHead title={tr({ es: 'Examen de portadas históricas: ¿real o inventada?', en: 'Historical front pages exam: real or fake?', ca: 'Examen de portades històriques: real o inventada?' })}
        description={tr({ es: 'Portadas recreadas de momentos históricos: decide si lo que cuentan pasó de verdad o si tienen un dato cambiado. Por temas: Guerra Civil, Segunda Guerra Mundial, Transición…', en: 'Recreated front pages of historic moments: decide whether what they say really happened or a detail has been changed. By topic: Spanish Civil War, WWII, Transition…', ca: 'Portades recreades de moments històrics: decideix si el que expliquen va passar de debò o si tenen una dada canviada. Per temes: Guerra Civil, Segona Guerra Mundial, Transició…' })}
        path="/examen/portadas" />
      <SelectorExamen id="portadas-examen" path="/examen/portadas" arte="portadas" datos={[{ es: "10 portadas", en: "10 front pages", ca: "10 portades" }, { es: "Con explicación", en: "With explanations", ca: "Amb explicació" }]}
        titulo={{ es: 'Portadas históricas: ¿real o inventada?', en: 'Historical front pages: real or fake?', ca: 'Portades històriques: real o inventada?' }}
        intro={{ es: 'Elige un tema para empezar', en: 'Choose a topic to start', ca: 'Tria un tema per començar' }}
        opciones={TEMAS_PORTADAS.filter(t => n(t.id) >= TOTAL).map(t => ({ ...t, sub: { es: n(t.id) + ' portadas', en: n(t.id) + ' front pages', ca: n(t.id) + ' portades' } }))}
        onElegir={t => navigate(conTema(location.pathname, t.id), { state: location.state })}
        parrafos={[
          { es: 'Cada pregunta es la portada recreada de un gran acontecimiento: el fin de una guerra, una proclamación, unas elecciones. En unas todo pasó como lo cuentan y en otras hay un dato cambiado —la fecha, el lugar, el protagonista—. Hay que decidir si es verdadera o falsa, y después se explica qué pasó de verdad.',
            en: 'Each question is the recreated front page of a great event: the end of a war, a proclamation, an election. In some, everything happened as they say; in others, one detail has been changed — the date, the place, the person. You decide whether it is true or false, and then what really happened is explained.',
            ca: 'Cada pregunta és la portada recreada d’un gran fet històric: la fi d’una guerra, una proclamació, unes eleccions. En unes tot va passar com ho expliquen i en d’altres hi ha una dada canviada —la data, el lloc, el protagonista—. Cal decidir si és veritable o falsa, i després s’explica què va passar de debò.' },
          { es: 'Obliga a leer con atención y a contrastar con lo que se sabe, que es justo lo que pide el trabajo con fuentes en Historia: no basta con recordar el hecho, hay que saber detectar cuándo un dato no encaja con su época.',
            en: 'It makes you read carefully and check against what you know, which is exactly what working with sources in History requires: remembering the event is not enough, you have to spot when a detail does not fit its time.',
            ca: 'Obliga a llegir amb atenció i a contrastar amb el que se sap, que és just el que demana el treball amb fonts a Història: no n’hi ha prou de recordar el fet, cal saber detectar quan una dada no encaixa amb la seva època.' },
        ]} />
    </>
  )
}

function PortadasPartida({ categoria, onRepetir }) {
  const { lang, localPath, lt, tr } = useLang()
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const backPath = state?.backPath
  const [preguntas] = useState(() => shuffle(PORTADAS.filter(p => p.temas?.includes(categoria))).slice(0, TOTAL))
  const ex = useExamen({ id: 'portadas-examen', total: TOTAL })
  const [dada, setDada] = useState(null)
  const portada = preguntas[ex.i]
  const bien = ex.resultados[ex.i]
  const otroTema = () => navigate(pathname, { state })
  const tema = TEMAS_PORTADAS.find(t => t.id === categoria)
  const titulo = [tr({ es: 'Portadas', en: 'Front pages', ca: 'Portades' }), tema && tr(tema.label)].filter(Boolean).join(' · ')

  const meta = <PageMeta path="/examen/portadas" lang={lang}
    title={tr({ es: 'Examen Portadas Históricas', en: 'Historical Headlines Exam', ca: 'Examen Portades Històriques' })}
    description={tr({ es: '¿Real o falsa? Identifica portadas históricas de periódico. 10 preguntas, feedback inmediato.', en: 'Real or fake? Identify historic newspaper front pages. 10 questions, instant feedback.', ca: 'Real o falsa? Identifica portades històriques de diari. 10 preguntes, retroalimentació immediata.' })} />

  if (ex.acabado) {
    const volver = localPath(backPath ?? `/estudiar/historia/${categoria}`)
    return (
      <>
        {meta}
        <ResultadoExamen id="portadas-examen" tema={categoria} titulo={titulo} resultados={ex.resultados} actividad={ex.acabado}
          dibujo={<ArteExamen id="portadas-examen" emoji="📰" />} onRepetir={onRepetir} acciones={[
            { label: tr({ es: 'Cambiar de tema', en: 'Change topic', ca: 'Canviar de tema' }), onClick: otroTema },
            { label: <DondeVuelve to={volver} />, to: volver },
          ]} />
      </>
    )
  }

  const responde = verdad => { setDada(verdad); ex.contesta(verdad === portada.veracidad) }

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {meta}
      <HudExamen titulo={titulo} i={ex.i} total={TOTAL} resultados={ex.resultados} corrigiendo={ex.resuelta}
        salir={backPath ? { to: localPath(backPath) } : { onClick: otroTema }} />
      <div className="w-full max-w-[480px]">
        <PortadaCard p={portada} />
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          {[true, false].map(v => {
            const marca = !ex.resuelta ? '' : v === portada.veracidad ? '✓ ' : v === dada ? '✗ ' : ''
            return (
              <button key={String(v)} type="button" disabled={ex.resuelta} onClick={() => responde(v)}
                className={`py-3.5 rounded-2xl text-white font-black text-xl transition-all ${v ? 'bg-green-700' : 'bg-red-700'} ${
                  !ex.resuelta ? 'hover:brightness-125 active:scale-95' : v === portada.veracidad ? 'ring-2 ring-white' : 'opacity-35'}`}>
                {marca}{v ? tr({ es: 'VERDAD', en: 'TRUE', ca: 'VERITAT' }) : tr({ es: 'MENTIRA', en: 'FALSE', ca: 'MENTIDA' })}
              </button>
            )
          })}
        </div>
        {ex.resuelta && (
          <p className="mt-3 text-white/80 text-sm leading-snug rounded-xl px-3.5 py-2.5 bg-white/5 border border-white/10">
            <b className={bien ? 'text-green-400' : 'text-red-400'}>{bien ? tr({ es: '¡Correcto!', en: 'Correct!', ca: 'Correcte!' }) : tr({ es: 'Esta no.', en: 'Not this one.', ca: 'Aquesta no.' })}</b>{' '}
            {lt(portada, 'explicacion')}
          </p>
        )}
      </div>
      {ex.resuelta && <SiguienteExamen ok={bien} ultima={ex.ultima} onClick={() => { setDada(null); ex.sigue() }} />}
    </div>
  )
}
