// Una ronda de ¿Qué estilo es?, sin opciones: emparejar edificios o arcos
// dibujados con su nombre, u ordenar columnas o edificios del más antiguo al
// más moderno. La usan el juego (contra reloj) y el examen (MechanicExam).
import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import IconoPieza from './IconoPieza'
import { enunciado, explicacion, nombreDe, fotoDe, textoOpcion, PIEZAS, N_BUENAS, nombrePieza, estiloDePieza, ideConstruye, fotoEdificio } from '../../lib/queEstilo'

function Dibujo({ r, it, t }) {
  return (
    <img src={`/que-estilo/${fotoDe(r, it)}.webp`} alt={t.aria}
      className="block w-full h-auto rounded-md" draggable={false} />
  )
}

// El juego: una foto y tres opciones (toque rápido)
function Elige({ r, revelado, elegida, onResponder, l, t }) {
  return (
    <>
      <div className="mx-auto mb-3 w-full max-w-[230px] sm:max-w-[300px] rounded-xl overflow-hidden border border-white/10 bg-[#0b1226]">
        <Dibujo r={r} it={r.foto} t={t} />
      </div>
      <div className="grid gap-2">
        {r.opciones.map(o => {
          const tono = revelado ? (o === r.bueno ? 'border-green-400 bg-green-500/15' : o === elegida ? 'border-red-400 bg-red-500/15' : 'border-white/10 opacity-50') : 'border-white/15 bg-white/[0.06] hover:bg-white/10 active:scale-[0.98]'
          return (
            <button key={o} type="button" disabled={revelado} onClick={() => onResponder(o)}
              className={`py-3 px-3 rounded-xl border-2 text-white text-base font-bold transition-all ${tono}`}>
              {textoOpcion(o, r, l)}
            </button>
          )
        })}
      </div>
    </>
  )
}

// Construye el edificio: elegir las N_BUENAS piezas del estilo entre seis o
// siete y pulsar «Construir». Al corregir, cada pieza dice ✓/✗ (y de qué
// estilo es la trampa) y se ve el edificio montado.
function Construye({ r, revelado, elegida, onResponder, l, tr, t }) {
  const [sel, setSel] = useState([])
  const marcadas = revelado ? String(elegida ?? '').split('+').filter(Boolean) : sel
  const toca = k => {
    if (revelado) return
    setSel(s => (s.includes(k) ? s.filter(x => x !== k) : s.length >= N_BUENAS ? s : [...s, k]))
  }
  const lista = sel.length === N_BUENAS
  // Al corregir quedan las buenas y las que se marcaron: el resto ya no dice nada
  const piezas = revelado ? r.piezas.filter(k => r.buenas.includes(k) || marcadas.includes(k)) : r.piezas
  const alto = revelado ? 'h-16 sm:h-20' : r.piezas.length > 6 ? 'h-20 sm:h-28' : 'h-24 sm:h-28'
  return (
    <>
      {revelado && (
        <div className="mx-auto mb-3 w-full max-w-[200px] rounded-xl overflow-hidden border-2 border-amber-300/60 bg-[#0b1226]">
          <img src={`/que-estilo/${fotoEdificio(r)}.webp`} alt={t.aria} className="block w-full h-auto" draggable={false} />
        </div>
      )}
      <div className={`grid gap-2 ${revelado ? 'grid-cols-3' : r.piezas.length > 6 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
        {piezas.map(k => {
          const p = PIEZAS[k]
          const on = marcadas.includes(k)
          const buena = r.buenas.includes(k)
          const tono = revelado
            ? buena ? (on ? 'border-green-400 bg-green-500/15' : 'border-green-400/70 border-dashed bg-green-500/5')
              : on ? 'border-red-400 bg-red-500/15' : 'border-white/10 opacity-45'
            : on ? 'border-amber-300 bg-amber-300/15' : 'border-white/15 bg-white/[0.05] hover:bg-white/10'
          return (
            <button key={k} type="button" disabled={revelado} aria-pressed={on} onClick={() => toca(k)}
              className={`relative rounded-xl border-2 p-1.5 flex flex-col gap-1.5 text-left transition-all active:scale-[0.98] ${tono}`}>
              {/* Foto realista grande (30-nov): a 48 px no se distinguía el rasgo */}
              {p.foto
                ? <img src={`/que-estilo/${p.foto}.webp`} alt="" className={`w-full ${alto} rounded-md object-cover bg-[#0b1226]`} draggable={false} />
                : <span className={`w-full ${alto} rounded-md bg-[#0b1226] flex items-center justify-center`}><IconoPieza id={k} className="h-full max-h-20 w-20" /></span>}
              <span className="min-w-0 px-0.5 text-white text-[13px] font-bold leading-tight">
                {nombrePieza(k, l)}
                {revelado && !buena && on && <span className="block text-[11px] font-semibold text-red-300">✗ {estiloDePieza(k, l)}</span>}
                {revelado && buena && !on && <span className="block text-[11px] font-semibold text-green-300">✓ {tr({ es: 'faltaba', en: 'missing', ca: 'hi faltava' })}</span>}
              </span>
            </button>
          )
        })}
      </div>
      {!revelado && (
        <button type="button" disabled={!lista} onClick={() => onResponder(ideConstruye(sel))}
          className="mt-3 w-full py-3 rounded-2xl bg-[#EDAE49] text-black font-black text-base disabled:opacity-35 transition-opacity">
          {lista
            ? tr({ es: '🏛️ Construir', en: '🏛️ Build', ca: '🏛️ Construir' })
            : tr({ es: `Elige ${N_BUENAS - sel.length} más`, en: `Pick ${N_BUENAS - sel.length} more`, ca: `Tria’n ${N_BUENAS - sel.length} més` })}
        </button>
      )}
    </>
  )
}

function Empareja({ r, revelado, onResponder, l, t }) {
  const [sel, setSel] = useState(null)
  const [pares, setPares] = useState({}) // elemento → nombre puesto
  const usados = new Set(Object.values(pares))
  const elige = k => {
    if (revelado || sel == null || usados.has(k)) return
    const n = { ...pares, [sel]: k }
    setPares(n)
    setSel(null)
    if (r.items.every(it => n[it] != null)) onResponder(`empareja:${r.items.filter(it => nombreDe(r, n[it], l) !== nombreDe(r, it, l)).length}`)
  }
  const bien = it => nombreDe(r, pares[it], l) === nombreDe(r, it, l)
  const tono = it => (revelado ? (bien(it) ? 'border-green-400 bg-green-500/10' : 'border-red-400 bg-red-500/10') : sel === it ? 'border-amber-300 bg-amber-300/10' : pares[it] ? 'border-white/30' : 'border-white/10')
  const edificios = r.pregunta === 'estilo'
  return (
    <>
      <div className={`grid gap-2 mb-3 ${edificios ? 'grid-cols-1' : 'grid-cols-3'}`}>
        {r.items.map(it => (
          <button key={it} disabled={revelado} onClick={() => setSel(s => (s === it ? null : it))}
            className={`rounded-xl border-2 bg-[#0b1226] p-1.5 flex ${edificios ? 'flex-row items-center gap-2' : 'flex-col items-center'} ${tono(it)}`}>
            {/* Las ilustraciones son cuadradas: a 42 % caben los tres edificios y los nombres en la pantalla de un móvil */}
            <span className={edificios ? 'w-[42%] max-w-[165px] shrink-0' : 'w-full'}><Dibujo r={r} it={it} t={t} /></span>
            <span className="flex-1 text-white text-[12px] font-bold leading-tight text-center min-h-[2.2em]">
              {pares[it] ? nombreDe(r, pares[it], l) : edificios ? '?' : ''}
              {revelado && !bien(it) && <span className="block text-green-300">{nombreDe(r, it, l)}</span>}
            </span>
          </button>
        ))}
      </div>
      {!revelado && (
        <div className={`grid gap-1.5 ${edificios ? 'grid-cols-3' : 'grid-cols-1'}`}>
          {r.nombres.map(k => (
            <button key={k} disabled={usados.has(k) || sel == null} onClick={() => elige(k)}
              className="py-2.5 px-1 rounded-xl border border-white/15 bg-white/[0.06] text-white text-sm font-bold disabled:opacity-30">
              {nombreDe(r, k, l)}
            </button>
          ))}
        </div>
      )}
    </>
  )
}

// Ordenar: cada toque da el siguiente número; tocar uno ya numerado lo quita
// (y a los que van detrás).
function Ordena({ r, revelado, elegida, onResponder, tr, t }) {
  const [orden, setOrden] = useState([])
  const mostrado = revelado ? String(elegida ?? '').split('>').filter(Boolean) : orden
  const toca = it => {
    if (revelado) return
    const k = orden.indexOf(it)
    if (k >= 0) { setOrden(orden.slice(0, k)); return }
    const n = [...orden, it]
    setOrden(n)
    if (n.length === r.items.length) onResponder(n.join('>'))
  }
  const columnas = r.pregunta === 'columna'
  return (
    <>
      <div className={`grid gap-2 ${columnas && r.items.length === 3 ? 'grid-cols-3' : columnas ? 'grid-cols-4' : 'grid-cols-2'}`}>
        {r.items.map(it => {
          const k = mostrado.indexOf(it)
          const bueno = r.orden.indexOf(it)
          const color = revelado ? (k === bueno ? 'border-green-400' : 'border-red-400') : k >= 0 ? 'border-amber-300' : 'border-white/10'
          return (
            <button key={it} disabled={revelado} onClick={() => toca(it)} className={`relative rounded-xl border-2 bg-[#0b1226] p-1 ${color}`}>
              <Dibujo r={r} it={it} t={t} />
              {k >= 0 && <span className={`absolute top-1 left-1 w-6 h-6 rounded-full text-sm font-black flex items-center justify-center ${revelado ? (k === bueno ? 'bg-green-400 text-black' : 'bg-red-400 text-black') : 'bg-amber-300 text-black'}`}>{k + 1}</span>}
              {revelado && k !== bueno && <span className="absolute top-1 right-1 w-6 h-6 rounded-full bg-green-400/90 text-black text-sm font-black flex items-center justify-center">{bueno + 1}</span>}
            </button>
          )
        })}
      </div>
      {!revelado && (
        <p className="text-white/40 text-xs text-center mt-2">
          {tr({ es: '1 = el más antiguo · toca otra vez para quitarlo', en: '1 = the oldest · tap again to remove it', ca: '1 = el més antic · torna-hi a tocar per treure’l' })}
        </p>
      )}
    </>
  )
}

export default function PreguntaEstilo({ ronda, revelado, elegida, onResponder }) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const t = { aria: tr({ es: 'Ilustración de arquitectura', en: 'Architectural illustration', ca: 'Il·lustració d’arquitectura' }) }
  const props = { r: ronda, revelado, elegida, onResponder, l, tr, t }
  return (
    <div className="w-full">
      <p className="text-white font-bold text-center mb-3 leading-snug">{enunciado(ronda, l)}</p>
      {ronda.mecanica === 'elige' ? <Elige {...props} /> : ronda.mecanica === 'construye' ? <Construye {...props} /> : ronda.mecanica === 'ordena' ? <Ordena {...props} /> : <Empareja {...props} />}
      {revelado && <p className="mt-3 text-white/75 text-sm rounded-xl px-3 py-2.5 bg-white/5 border border-white/10">💡 {explicacion(ronda, l)}</p>}
    </div>
  )
}
