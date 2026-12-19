// /admin → «En qué nivel se juega». Por nivel: partidas que empiezan en él,
// las que se pasan a él en plena partida y las que terminan
// (lib/estadisticasInternas.js, desde dic-2026).
const NIVELES = [['facil', '💚 Fácil'], ['medio', '💛 Medio'], ['dificil', '🔴 Difícil']]

export function porNivel(docs, idsDe) {
  const t = {}
  const suma = (slug, campo, niveles) => {
    for (const [n, c] of Object.entries(niveles ?? {})) {
      const x = ((t[slug] ??= {})[n] ??= { empiezan: 0, pasan: 0, terminan: 0 })
      x[campo] += c ?? 0
    }
  }
  for (const d of docs) for (const [slug, e] of Object.entries(d?.entradas ?? {})) {
    suma(slug, 'empiezan', e.niveles)
    suma(slug, 'pasan', e.cambios)
    for (const id of idsDe(slug)) suma(slug, 'terminan', d.juegos?.[id]?.niveles)
  }
  const juegan = ns => Object.values(ns).reduce((s, x) => s + x.empiezan + x.pasan, 0)
  return Object.entries(t).sort((a, b) => juegan(b[1]) - juegan(a[1]))
}

function Celda({ x }) {
  const n = x ? x.empiezan + x.pasan : 0
  if (!n) return <span className="w-24 text-right text-white/25">·</span>
  return (
    <span className="w-24 text-right text-white/80">{n} <b className={n < 5 ? 'text-white/40' : 'text-white'}>{Math.min(100, Math.round((x.terminan / n) * 100))} %</b>
      {x.pasan > 0 && <span className="block text-[10px] text-white/40">{x.pasan} cambiando</span>}
    </span>
  )
}

export default function NivelesJugados({ docs, idsDe, nombreDe }) {
  const filas = porNivel(docs, idsDe)
  const total = {}
  for (const [, ns] of filas) for (const [n, x] of Object.entries(ns)) {
    const s = (total[n] ??= { empiezan: 0, pasan: 0, terminan: 0 })
    for (const k of Object.keys(s)) s[k] += x[k]
  }
  return (
    <div className="mt-6">
      <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-1">En qué nivel se juega</h3>
      <p className="text-white/35 text-[11px] mb-2">Partidas jugadas en cada nivel y % que llega al final. «Cambiando»: se pasaron a ese nivel en plena partida. Solo los juegos con el nivel arriba.</p>
      {!filas.length ? <p className="text-white/30 text-sm">Aún no hay datos en este periodo.</p> : (
        <div className="space-y-1 overflow-x-auto text-sm tabular-nums">
          <div className="flex gap-2 text-white/35 text-[11px] font-bold uppercase min-w-[30rem]">
            <span className="flex-1">Juego</span>{NIVELES.map(([id, t]) => <span key={id} className="w-24 text-right">{t}</span>)}
          </div>
          {[['', total], ...filas].map(([slug, ns]) => (
            <div key={slug || 'total'} className={`flex gap-2 min-w-[30rem] ${slug ? '' : 'font-bold border-b border-white/10 pb-1'}`}>
              <span className="flex-1 text-white truncate">{slug ? nombreDe(slug) : 'Todos'}</span>
              {NIVELES.map(([id]) => <Celda key={id} x={ns[id]} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
