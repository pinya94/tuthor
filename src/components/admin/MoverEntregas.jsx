// /admin → saca de las tareas las entregas que se guardaron dentro de ellas
// antes de dic-2026, donde las podía leer toda la clase (src/lib/entregas.js).
// El panel de cada profesor ya mueve las suyas al abrir la clase; esto las mueve
// todas de una vez. Se usa una vez, tras publicar la web y las reglas.
import { useState } from 'react'
import { collection, getDocs, limit, query } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { moverEntregas } from '../../lib/entregas'

const PUBLICAR = 'npx firebase-tools deploy --only firestore:rules'
const cuantas = (n, que) => `${n} ${que}${n === 1 ? '' : 's'}`

export default function MoverEntregas() {
  const [estado, setEstado] = useState('')
  const [ocupado, setOcupado] = useState(false)
  async function mover() {
    setOcupado(true); setEstado('Buscando…')
    try {
      // Sin las reglas nuevas publicadas, ya se deniega esta primera lectura
      await getDocs(query(collection(db, 'entregas'), limit(1)))
      const snap = await getDocs(collection(db, 'assignments'))
      const conAlgo = snap.docs.filter(d => Object.keys(d.data().completions ?? {}).length > 0)
      let total = 0, motivo = ''
      const fallan = []
      for (const [i, d] of conAlgo.entries()) {
        setEstado(`Moviendo… tarea ${i + 1} de ${conAlgo.length}`)
        // Si una falla, se queda como estaba y se sigue con las demás
        try { total += await moverEntregas(d.id) } catch (e) { fallan.push(d.id); motivo = e.message }
      }
      setEstado([
        total > 0 && `Hecho: ${cuantas(total, 'entrega')} de ${cuantas(conAlgo.length - fallan.length, 'tarea')}. Ya solo las ven su alumno y su profe.`,
        fallan.length > 0 && `Sin mover: ${cuantas(fallan.length, 'tarea')}, tal como estaba (${fallan.join(', ')}). Motivo: ${motivo}`,
        !conAlgo.length && 'No queda ninguna entrega dentro de las tareas.',
      ].filter(Boolean).join(' '))
    } catch (e) {
      setEstado(e?.code === 'permission-denied'
        ? `Falta publicar las reglas de la base de datos: ${PUBLICAR}. No se ha perdido nada; después, vuelve a pulsar.`
        : `No se ha podido terminar (${e.message}). No se ha perdido nada: puedes volver a pulsar.`)
    }
    setOcupado(false)
  }
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <h2 className="text-white font-bold mb-1">🔒 Separar las entregas de las tareas</h2>
      <p className="text-white/60 text-xs mb-3">Antes, las respuestas y la nota de cada alumno se guardaban dentro de la tarea, que la puede leer toda la clase. Las nuevas ya van aparte. Este botón pasa también las antiguas, para que cada una solo la vean ese alumno y su profe. No borra ninguna.</p>
      <button type="button" disabled={ocupado} onClick={mover} className="rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2 text-sm font-bold text-white">Separar entregas</button>
      {estado && <p className="text-white/80 text-sm mt-3">{estado}</p>}
    </div>
  )
}
