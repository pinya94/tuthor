// /admin → «Juegos que hemos cambiado»: antes y ahora de cada juego arreglado
// porque se abandonaba (data/cambiosJuegos.js).
import { CAMBIOS, MINIMO, desdeElCambio, porcentaje, veredicto } from '../../data/cambiosJuegos'

const ESTADO = {
  esperando:  { t: 'Aún pocos datos', c: 'bg-white/10 text-white/60' },
  funciona:   { t: 'Funciona', c: 'bg-emerald-500/20 text-emerald-300' },
  mejora:     { t: 'Mejora', c: 'bg-sky-500/20 text-sky-300' },
  replantear: { t: 'No mejora: replantear o quitar', c: 'bg-red-500/20 text-red-300' },
}

export default function CambiosJuegos({ porDia, idsDe, nombreDe }) {
  return (
    <div className="mt-6">
      <h3 className="text-white/70 text-xs font-bold uppercase tracking-wide mb-1">Juegos que hemos cambiado: ¿ha servido?</h3>
      <p className="text-white/35 text-[11px] mb-3">Partidas que llegan al final, antes y después del cambio. «Ahora» cuenta desde el día siguiente a publicarlo (últimos 30 días como mucho). Hacen falta {MINIMO} partidas para sacar conclusiones.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {CAMBIOS.map(c => {
          const a = desdeElCambio(c, porDia, idsDe)
          const v = veredicto(c, a)
          return (
            <div key={`${c.slug}-${c.fecha}`} className="rounded-xl bg-white/5 border border-white/10 p-3 text-sm">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <p className="flex-1 text-white font-bold">{nombreDe(c.slug)}</p>
                <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${ESTADO[v].c}`}>{ESTADO[v].t}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-2 tabular-nums">
                <div>
                  <p className="text-white/40 text-[11px]">Antes ({c.periodo})</p>
                  <p className="text-white/70"><b className="text-lg">{porcentaje(c.antes.terminadas, c.antes.empezadas)} %</b> · {c.antes.terminadas} de {c.antes.empezadas}</p>
                </div>
                <div>
                  <p className="text-white/40 text-[11px]">Ahora</p>
                  {a.empezadas ? (
                    <p className="text-white"><b className="text-lg">{porcentaje(a.terminadas, a.empezadas)} %</b> · {a.terminadas} de {a.empezadas}
                      {a.salidas > 0 && <span className="block text-[10px] text-white/40">{a.salidas} con «Terminar»{c.sinBoton ? ' (no cuentan como mejora)' : ''}</span>}</p>
                  ) : <p className="text-white/40">Sin partidas todavía</p>}
                </div>
              </div>
              <p className="text-white/60 text-xs"><b className="text-white/80">Qué pasaba:</b> {c.problema}</p>
              <p className="text-white/60 text-xs mt-1"><b className="text-white/80">Qué cambiamos ({c.fecha.split('-').reverse().join('/')}):</b> {c.cambio}</p>
              <p className="text-white/60 text-xs mt-1"><b className="text-white/80">Si no mejora:</b> {c.siFalla}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
