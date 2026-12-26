// Una pregunta tipo test (los bancos de ExamenMC) con la forma que espera un
// reto (ver ExamenReto): genRound / isCorrect / renderQuestion. Así los
// exámenes tipo test se pueden mandar de deberes o jugar en directo igual que
// los de mecánica. A diferencia del examen normal, aquí hay un solo intento:
// en una partida, como en cualquier concurso, se responde una vez.
import { useState } from 'react'
import PreguntaOpciones from '../PreguntaOpciones'
import { get, indiceCorrecto } from '../../lib/retoTest'

export function PreguntaTest({ ronda, revelado, onResponder, l }) {
  const [elegida, setElegida] = useState(null) // su puesto en pantalla
  const { q, orden } = ronda
  const opciones = get(q.opciones, l)
  const buena = orden.indexOf(indiceCorrecto(q))
  return (
    <div className="w-full">
      <PreguntaOpciones emoji={q.emoji} pregunta={get(q.pregunta, l)} opciones={orden.map(i => opciones[i])}
        buena={revelado ? buena : null} malas={revelado && elegida !== null && elegida !== buena ? [elegida] : []}
        bloqueada={elegida !== null} onElegir={k => { setElegida(k); onResponder(orden[k]) }} explicacion={get(q.explicacion, l)} />
    </div>
  )
}
