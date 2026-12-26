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
import { GAMES, VARIANTES, gameLabel, gameEmoji } from '../../lib/games'
import { slugDeRuta } from '../arte'
import { examLabel } from '../../lib/exams'
import CambiosJuegos from './CambiosJuegos'
import NivelesJugados from './NivelesJugados'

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
    const t = (tot[id] ??= { partidas: 0, salidas: 0, cuenta: 0, invitado: 0, es: 0, en: 0, ca: 0 })
    for (const k of Object.keys(t)) t[k] += c[k] ?? 0
  }
  return Object.entries(tot).sort((a, b) => b[1].partidas - a[1].partidas)
}
const totalDia = d => ['juegos', 'examenes'].reduce((t, g) => t + Object.values(d?.[g] ?? {}).reduce((s, c) => s + (c.partidas ?? 0), 0), 0)

// Empezadas (por ruta del juego) frente a terminadas (por gameId, juntadas
// por ruta). Se cuentan desde el 9-dic-2026; antes no hay empezadas.
const RUTA_DE = Object.fromEntries(Object.entries(GAMES).map(([id, g]) => [id, slugDeRuta(g.route)]))
const ID_DE_RUTA = {}
for (const [id, r] of Object.entries(RUTA_DE)) if (r && !ID_DE_RUTA[r]) ID_DE_RUTA[r] = id
for (const v of Object.keys(VARIANTES)) RUTA_DE[v] = ID_DE_RUTA[v] = v // con página propia: fila propia
const idsDe = slug => Object.keys(RUTA_DE).filter(id => RUTA_DE[id] === slug)
const nombreDe = slug => (ID_DE_RUTA[slug] ? `${gameEmoji(ID_DE_RUTA[slug])} ${gameLabel(ID_DE_RUTA[slug])}` : slug)
function embudo(docs) {
  const t = {}
  for (const d of docs) {
    // Los días sin empezadas (del 2 al 9-dic) sí traen terminadas: sumarlas
    // inflaba el «Terminan» de los 30 días.
    if (!d?.entradas) continue
    for (const [slug, c] of Object.entries(d?.entradas ?? {})) {
      const e = (t[slug] ??= { empezadas: 0, personas: 0, repiten: 0, terminadas: 0, salidas: 0 })
      e.empezadas += c.empezadas ?? 0; e.personas += c.personas ?? 0; e.repiten += c.repiten ?? 0
    }
    for (const [id, c] of Object.entries(d?.juegos ?? {})) {
      const slug = RUTA_DE[id]
      if (slug && t[slug]) { t[slug].terminadas += c.partidas ?? 0; t[slug].salidas += c.salidas ?? 0 }
    }
  }
  return Object.entries(t).filter(([, c]) => c.empezadas > 0).sort((a, b) => b[1].empezadas - a[1].empezadas)
}

const color = (pct, n, bajo, medio) => (n < 5 ? 'text-white/40' : pct < bajo ? 'text-red-300' : pct < medio ? 'text-amber-300' : 'text-emerald-300')

function Embudo({ filas }) {
  if (!filas.length) return <p className="text-white/30 text-sm">Aún no hay partidas empezadas en este periodo (se cuentan desde el 9-dic-2026).</p>
  return (
    <div className="space-y-1 overflow-x-auto">
      <div className="flex gap-2 text-white/35 text-[11px] font-bold uppercase min-w-[30rem]">
        <span className="flex-1">Juego</span><span className="w-16 text-right">Partidas</span><span className="w-16 text-right">Personas</span>
        <span className="w-24 text-right">Repiten</span><span className="w-24 text-right">Terminan</span>
      </div>
      {filas.map(([slug, c]) => {
        const id = ID_DE_RUTA[slug]
        const pctFin = Math.min(100, Math.round((c.terminadas / c.empezadas) * 100))
        const pctRep = c.personas ? Math.round((c.repiten / c.personas) * 100) : 0
        return (
          <div key={slug} className="flex gap-2 text-sm tabular-nums min-w-[30rem]">
            <span className="flex-1 text-white truncate">{id ? `${gameEmoji(id)} ${gameLabel(id)}` : slug}</span>
            <span className="w-16 text-right text-white font-bold">{c.empezadas}</span>
            <span className="w-16 text-right text-white/80">{c.personas}</span>
            <span className="w-24 text-right text-white/80">{c.repiten} <b className={color(pctRep, c.personas, 15, 30)}>{pctRep} %</b></span>
            <span className="w-24 text-right text-white/80">{c.terminadas} <b className={color(pctFin, c.empezadas, 40, 65)}>{pctFin} %</b>{c.salidas > 0 && <span className="block text-[10px] text-white/40">{c.salidas} con «Terminar»</span>}</span>
          </div>
        )
      })}
      <p className="text-white/35 text-[11px] pt-1">Partidas: cada vez que se pulsa Jugar o «Jugar de nuevo». Personas: quien juega al menos una vez en su visita. Repiten: quien juega 2 o más veces al mismo juego en la misma visita (señal de que gusta; % sobre personas). Terminan: partidas que llegan a la pantalla final (% sobre partidas; bajo = se abandona a medias); debajo, cuántas las cortó el jugador con «Terminar» (se cuenta desde el 10-dic-2026). En gris, menos de 5: aún no dice nada.</p>
    </div>
  )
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
            {c.invitado} sin cuenta · {c.cuenta} con cuenta · es {c.es} · ca {c.ca} · en {c.en}{c.salidas > 0 && ` · ${c.salidas} con «Terminar»`}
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
  const abandono = docs ? embudo(docs) : []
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
            <div className="mt-6">
              <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-2">¿Gustan? Partidas, quién repite y quién termina</h3>
              <Embudo filas={abandono} />
            </div>
            <NivelesJugados docs={docs} idsDe={idsDe} nombreDe={nombreDe} />
            <CambiosJuegos porDia={porDia} idsDe={idsDe} nombreDe={nombreDe} />
          </>
        )}
    </div>
  )
}
