// /admin → «Qué se juega»: partidas y exámenes terminados por día, con cuenta
// o como invitado, y en qué idioma (src/lib/estadisticasInternas.js).
// Sustituye a los antiguos «Sesiones — últimos 7 días» y «Juegos más jugados»
// de _stats/global, que solo contaban a quien tiene cuenta (casi nadie: se
// juega sobre todo sin registrarse) y se borraban solos cuando fallaba una
// escritura.
import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { fechaEspana } from '../../lib/ranking'
import { gameLabel, gameEmoji } from '../../lib/games'
import { examLabel } from '../../lib/exams'

const RANGOS = [
  { id: 'hoy', label: 'Hoy', dias: [0] },
  { id: 'ayer', label: 'Ayer', dias: [1] },
  { id: '7', label: '7 días', dias: [0, 1, 2, 3, 4, 5, 6] },
  { id: '30', label: '30 días', dias: Array.from({ length: 30 }, (_, i) => i) },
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
const totalDia = d => ['juegos', 'examenes'].reduce((t, g) => t + Object.values(d?.[g] ?? {}).reduce((s, c) => s + (c.partidas ?? 0), 0), 0)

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
  const [porDia, setPorDia] = useState(null) // [{ dia, datos }] de hoy hacia atrás, 30 días
  const [error, setError] = useState(null)

  useEffect(() => {
    let vivo = true
    const dias = Array.from({ length: 30 }, (_, i) => diaHace(i))
    Promise.all(dias.map(dia => getDoc(doc(db, '_estadisticas', dia)).then(s => ({ dia, datos: s.exists() ? s.data() : null }))))
      .then(res => { if (vivo) { setPorDia(res); setError(null) } })
      .catch(e => { if (vivo) setError(e.message) })
    return () => { vivo = false }
  }, [])

  const docs = porDia ? RANGOS.find(r => r.id === rango).dias.map(i => porDia[i]?.datos) : null
  const juegos = docs ? suma(docs, 'juegos') : []
  const examenes = docs ? suma(docs, 'examenes') : []
  const total = juegos.reduce((t, [, c]) => t + c.partidas, 0)
  const invitados = juegos.reduce((t, [, c]) => t + c.invitado, 0)
  const semana = porDia ? porDia.slice(0, 7).reverse() : []
  const maxDia = Math.max(1, ...semana.map(d => totalDia(d.datos)))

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
      <p className="text-white/40 text-xs mb-4">Partidas y exámenes terminados, con o sin cuenta, en hora de España (se cuenta desde el 2-dic-2026). {docs && `${total} partidas de juego, ${total ? Math.round((invitados / total) * 100) : 0} % sin cuenta.`}</p>
      {error ? <p className="text-red-300 text-sm">No se pudo leer: {error}</p>
        : !porDia ? <p className="text-white/30 text-sm">Cargando…</p>
        : (
          <>
            <div className="flex items-end gap-2 h-24 mb-5" aria-label="Partidas por día, últimos 7 días">
              {semana.map(d => {
                const n = totalDia(d.datos)
                const f = new Date(`${d.dia}T12:00:00`)
                return (
                  <div key={d.dia} className="flex-1 flex flex-col items-center gap-1">
                    <p className="text-white/60 text-[10px] tabular-nums">{n || ''}</p>
                    <div className="w-full rounded-t bg-violet-500/70" style={{ height: `${Math.max(3, (n / maxDia) * 64)}px` }} />
                    <p className="text-white/35 text-[9px] text-center leading-tight">{f.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' })}</p>
                  </div>
                )
              })}
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-2">Juegos</h3>
                <Tabla filas={juegos} etiqueta={id => `${gameEmoji(id)} ${gameLabel(id)}`} vacio="Nadie ha terminado una partida en este periodo." />
              </div>
              <div>
                <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-2">Exámenes</h3>
                <Tabla filas={examenes} etiqueta={id => `📝 ${examLabel(id)}`} vacio="Nadie ha terminado un examen en este periodo." />
              </div>
            </div>
          </>
        )}
    </div>
  )
}
