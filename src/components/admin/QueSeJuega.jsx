// /admin → «Qué se juega»: partidas y exámenes terminados por día, con cuenta
// o como invitado, y en qué idioma (src/lib/estadisticasInternas.js).
import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { fechaEspana } from '../../lib/ranking'
import { gameLabel, gameEmoji } from '../../lib/games'
import { examLabel } from '../../lib/exams'

const RANGOS = [
  { id: 'hoy', label: 'Hoy', dias: 1, desde: 0 },
  { id: 'ayer', label: 'Ayer', dias: 1, desde: 1 },
  { id: '7', label: '7 días', dias: 7, desde: 0 },
  { id: '30', label: '30 días', dias: 30, desde: 0 },
]
const diaHace = n => fechaEspana(new Date(Date.now() - n * 86400000))

function suma(docs, grupo) {
  const tot = {}
  for (const d of docs) for (const [id, c] of Object.entries(d?.[grupo] ?? {})) {
    const t = (tot[id] ??= { partidas: 0, cuenta: 0, invitado: 0, es: 0, en: 0, ca: 0 })
    for (const k of Object.keys(t)) t[k] += c[k] ?? 0
  }
  return Object.entries(tot).sort((a, b) => b[1].partidas - a[1].partidas)
}

function Tabla({ filas, etiqueta, vacio }) {
  if (!filas.length) return <p className="text-white/30 text-sm">{vacio}</p>
  const max = filas[0][1].partidas || 1
  return (
    <div className="space-y-1.5">
      {filas.map(([id, c]) => (
        <div key={id} className="text-sm">
          <div className="flex items-baseline gap-2">
            <span className="flex-1 text-white truncate">{etiqueta(id)}</span>
            <span className="text-white font-black tabular-nums">{c.partidas}</span>
          </div>
          <div className="h-1.5 rounded bg-white/5 overflow-hidden"><div className="h-full bg-violet-500/70" style={{ width: `${(c.partidas / max) * 100}%` }} /></div>
          <p className="text-white/40 text-[11px] tabular-nums">
            {c.invitado} sin cuenta · {c.cuenta} con cuenta · es {c.es} · ca {c.ca} · en {c.en}
          </p>
        </div>
      ))}
    </div>
  )
}

export default function QueSeJuega() {
  const [rango, setRango] = useState('hoy')
  const [docs, setDocs] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let vivo = true
    const r = RANGOS.find(x => x.id === rango)
    const dias = Array.from({ length: r.dias }, (_, i) => diaHace(r.desde + i))
    Promise.all(dias.map(d => getDoc(doc(db, '_estadisticas', d)).then(s => (s.exists() ? s.data() : null))))
      .then(res => { if (vivo) { setDocs(res); setError(null) } })
      .catch(e => { if (vivo) setError(e.message) })
    return () => { vivo = false }
  }, [rango])

  const juegos = docs ? suma(docs, 'juegos') : []
  const examenes = docs ? suma(docs, 'examenes') : []
  const total = juegos.reduce((t, [, c]) => t + c.partidas, 0)
  const invitados = juegos.reduce((t, [, c]) => t + c.invitado, 0)

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <h2 className="text-white font-bold flex-1">🎮 Qué se juega</h2>
        <div className="flex gap-1">
          {RANGOS.map(r => (
            <button key={r.id} type="button" onClick={() => setRango(r.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold ${rango === r.id ? 'bg-white text-black' : 'bg-white/10 text-white/70'}`}>{r.label}</button>
          ))}
        </div>
      </div>
      <p className="text-white/40 text-xs mb-4">Partidas terminadas, con o sin cuenta (desde el 1-dic-2026). {docs && `${total} partidas de juego, ${total ? Math.round((invitados / total) * 100) : 0} % sin cuenta.`}</p>
      {error ? <p className="text-red-300 text-sm">No se pudo leer: {error}</p>
        : !docs ? <p className="text-white/30 text-sm">Cargando…</p>
        : (
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-2">Juegos</h3>
              <Tabla filas={juegos} etiqueta={id => `${gameEmoji(id) ?? '🎮'} ${gameLabel(id)}`} vacio="Nadie ha terminado una partida en este periodo." />
            </div>
            <div>
              <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-2">Exámenes</h3>
              <Tabla filas={examenes} etiqueta={id => `📝 ${examLabel(id)}`} vacio="Nadie ha terminado un examen en este periodo." />
            </div>
          </div>
        )}
    </div>
  )
}
