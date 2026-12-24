// Una pregunta de verdad del examen, para responder en la propia portada, sin
// elegir nivel. Las páginas donde la gente se queda (los juegos, 3-8 minutos)
// ponen a hacer algo enseguida; los exámenes solo describían lo que venía
// (Analytics, dic-2026). Usa el generador, la corrección y el dibujo del
// propio examen, así que nunca enseña algo distinto de lo que hay dentro.
// No guarda nada: ni puntos ni estadísticas.
import { Component, useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'

// Si un examen no sabe pintarse fuera de su partida, la portada sigue en pie
class SinRomper extends Component {
  state = { roto: false }
  static getDerivedStateFromError() { return { roto: true } }
  render() { return this.state.roto ? null : this.props.children }
}

function Pregunta({ gameId, niveles, genRound, isCorrect, renderQuestion, onEmpezar, l }) {
  const { tr } = useLang()
  const nivel = niveles[0]
  const nueva = () => genRound(nivel.difficulty ?? nivel.key)
  const [n, setN] = useState(0)
  const [ronda, setRonda] = useState(nueva)
  const [respuesta, setRespuesta] = useState(null)
  const [fase, setFase] = useState('choose')
  const [bien, setBien] = useState(false)
  // Al montar va «inert» un instante: hay preguntas con autoFocus y, sin esto,
  // la página saltaría sola hasta aquí y abriría el teclado del móvil.
  const [lista, setLista] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setLista(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const responder = a => {
    if (fase !== 'choose') return
    setBien(isCorrect(ronda, a)); setRespuesta(a); setFase('result')
    trackEvent('prueba_pregunta', { item_id: gameId })
  }
  const otra = () => { setRonda(nueva()); setRespuesta(null); setFase('choose'); setN(x => x + 1) }

  return (
    <section id="prueba" className="w-full max-w-[520px] mt-8 scroll-mt-20 text-left">
      <h2 className="text-white font-black text-xl mb-1">{tr({ es: 'Pruébalo con una pregunta', en: 'Try one question', ca: 'Prova-ho amb una pregunta' })}</h2>
      <p className="text-white/60 text-sm mb-4">{tr({ es: 'Es una de verdad del examen. Responde aquí mismo.', en: 'It’s a real one from the quiz. Answer right here.', ca: 'És una de veritat de l’examen. Respon aquí mateix.' })}</p>
      <div className="rounded-2xl border border-white/10 bg-[#111827]/80 p-3 sm:p-4">
        <div key={n} inert={!lista}>{renderQuestion({ round: ronda, phase: fase, answer: respuesta, onAnswer: responder, l, qIndex: n })}</div>
        {fase === 'result' && (
          <div className="mt-4 pt-4 border-t border-white/10" role="status">
            <p className={`font-black text-center mb-3 ${bien ? 'text-green-300' : 'text-amber-300'}`}>
              {bien
                ? tr({ es: '¡Bien! Así son todas.', en: 'Correct! They’re all like this.', ca: 'Molt bé! Totes són així.' })
                : tr({ es: 'Esta vez no. Para eso es la prueba.', en: 'Not this time. That’s what practice is for.', ca: 'Aquest cop no. Per això és la prova.' })}
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
              <button type="button" onClick={() => onEmpezar(nivel)} className="rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black py-3">
                {tr({ es: 'Hacer el examen', en: 'Take the quiz', ca: 'Fer l’examen' })}
              </button>
              <button type="button" onClick={otra} className="rounded-xl border border-white/20 hover:border-white/50 text-white font-bold py-3">
                {tr({ es: 'Otra pregunta', en: 'Another question', ca: 'Una altra pregunta' })}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default function PruebaPregunta(props) {
  if (!props.niveles?.length) return null
  return <SinRomper><Pregunta {...props} /></SinRomper>
}
