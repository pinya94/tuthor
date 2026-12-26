// Las seis salas de «El Taller Congelado». Cada una recibe:
//   nivel, d (sus datos de la partida), lang, tr
//   pistasUsadas        para enseñar la solución dibujada cuando toca
//   onResuelta()        la sala está resuelta
//   onFallo(texto)      comprobación mal: la página resta tiempo y lo avisa
// La corrección dice cuánto falla, no qué (es un escape room).
import { memo, useState } from 'react'
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'
import { A3_TO_NUM } from '../../data/isoNumerico'
import {
  SUSTANCIAS, ESTADOS, RANGO_CALDERA, KELVIN, enKelvin, calderaOk, tubosMal,
  etiquetaPeso, objetivoCarga, sumaCarga,
  ESTILO, PISTA_ESTILO, ENCARGO, nombrePiezaBelen, fotoPieza, fotoMaqueta, belenFallos,
  N_COPO, esDada, copoFallos,
  ciudad, utcTexto,
  postal, postalesFallos,
} from '../../data/escape/tallerCongelado'

export const NOCHE = 'bg-[#0f1d3d] border border-sky-300/20'
export const BOTON_N = 'inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black px-5 py-3 text-base sm:text-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed'
const enunciado = 'text-white text-lg sm:text-xl font-semibold leading-snug mb-3'
const T2 = (es, ca) => ({ es, ca })

// ── 1. La caldera ───────────────────────────────────────────────────────────
function Tubo({ s, estado, tr }) {
  const color = { solido: '#93C5FD', liquido: '#38BDF8', gas: '#E2E8F0' }[estado]
  return (
    <div className={`${NOCHE} rounded-2xl p-3 flex items-center gap-3`}>
      <svg viewBox="0 0 60 60" className="w-12 h-12 sm:w-16 sm:h-16 shrink-0" aria-hidden="true">
        <rect x="18" y="4" width="24" height="52" rx="12" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
        {estado === 'solido' && <rect x="22" y="26" width="16" height="26" rx="4" fill={color} />}
        {estado === 'liquido' && <path d="M22 30Q30 26 38 30V48A8 8 0 0 1 22 48Z" fill={color} />}
        {estado === 'gas' && [[26, 18], [34, 26], [27, 36], [34, 44]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill={color} />)}
      </svg>
      <div>
        <p className="text-white font-black text-lg sm:text-xl capitalize">{tr(SUSTANCIAS[s].nombre)}</p>
        <p className="text-sky-200 text-base sm:text-lg">{tr(T2('Tiene que estar:', 'Ha d’estar:'))} <b className="uppercase">{tr(ESTADOS[estado])}</b></p>
      </div>
    </div>
  )
}
export function Caldera({ nivel, d, tr, onResuelta, onFallo }) {
  const [min, max] = RANGO_CALDERA[nivel]
  const [t, setT] = useState(min) // empieza helada: todo sólido
  const pon = v => setT(Math.max(min, Math.min(max, v)))
  const encender = () => {
    if (calderaOk(d, t)) return onResuelta()
    const n = tubosMal(d, t)
    onFallo(n === 0
      ? tr(T2('Justo en ese punto la sustancia está cambiando de estado: mitad y mitad.', 'Just en aquest punt la substància està canviant d’estat: meitat i meitat.'))
      : n === 1 ? tr(T2('Un tubo no está en el estado que pide.', 'Un tub no està en l’estat que demana.')) : tr(T2(`${n} tubos no están en el estado que piden.`, `${n} tubs no estan en l’estat que demanen.`)))
  }
  return (
    <div>
      <p className={enunciado}>{tr(T2('¿A qué temperatura hay que poner la caldera para que cada tubo esté como pide su etiqueta?', 'A quina temperatura cal posar la caldera perquè cada tub estigui com demana la seva etiqueta?'))}</p>
      <div className="grid sm:grid-cols-3 gap-3">{d.tubos.map(x => <Tubo key={x.s} s={x.s} estado={x.estado} tr={tr} />)}</div>
      <div className={d.tabla ? 'lg:grid lg:grid-cols-2 lg:gap-4 lg:items-start' : ''}>
      {d.tabla && (
        <table className="mt-4 w-full text-left text-white text-base sm:text-lg rounded-xl overflow-hidden">
          <thead className="bg-sky-900/70"><tr>
            <th className="px-3 py-2">{tr(T2('Sustancia', 'Substància'))}</th>
            <th className="px-3 py-2">{tr(T2('Funde a', 'Es fon a'))}</th>
            <th className="px-3 py-2">{tr(T2('Hierve a', 'Bull a'))}</th>
          </tr></thead>
          <tbody>{d.tubos.map(x => (
            <tr key={x.s} className="odd:bg-white/[0.04]">
              <td className="px-3 py-1.5 capitalize">{tr(SUSTANCIAS[x.s].nombre)}</td>
              <td className="px-3 py-1.5 tabular-nums">{SUSTANCIAS[x.s].funde} °C</td>
              <td className="px-3 py-1.5 tabular-nums">{SUSTANCIAS[x.s].hierve} °C</td>
            </tr>
          ))}</tbody>
        </table>
      )}
      <div className={`${NOCHE} rounded-2xl p-4 mt-4 flex flex-col items-center gap-3`}>
        <p className="text-sky-200 font-bold">{tr(T2('Termostato', 'Termòstat'))}</p>
        <p className={`font-black text-5xl sm:text-6xl tabular-nums ${t <= 0 ? 'text-sky-300' : t >= 100 ? 'text-red-400' : 'text-amber-300'}`}>{enKelvin(nivel) ? `${t + KELVIN} K` : `${t} °C`}</p>
        <input type="range" min={min} max={max} value={t} onChange={e => pon(Number(e.target.value))} className="w-full max-w-xl accent-red-500" aria-label={tr(T2('Temperatura', 'Temperatura'))} />
        <div className="flex gap-2">
          {[-10, -1, 1, 10].map(v => (
            <button key={v} type="button" onClick={() => pon(t + v)} className="rounded-xl bg-white/10 hover:bg-white/20 text-white font-black w-14 h-12 text-lg">{v > 0 ? `+${v}` : `−${-v}`}</button>
          ))}
        </div>
        <button type="button" className={BOTON_N} onClick={encender}>🔥 {tr(T2('Encender la caldera', 'Encendre la caldera'))}</button>
      </div>
      </div>
    </div>
  )
}

// ── 2. El almacén del trineo ────────────────────────────────────────────────
function Saco({ etiqueta, onClick, cargado }) {
  return (
    <button type="button" onClick={onClick}
      className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-[40%_40%_30%_30%] font-black text-base sm:text-lg transition-all ${cargado ? 'bg-amber-700 text-amber-50 ring-4 ring-amber-300' : 'bg-amber-800/80 text-amber-100 hover:-translate-y-1'}`}>
      <span className="absolute top-1.5 left-1/2 -translate-x-1/2 w-8 h-2 rounded bg-amber-950/60" />
      {etiqueta}
    </button>
  )
}
export function Carga({ nivel, d, tr, onResuelta, onFallo }) {
  const [sel, setSel] = useState([])
  const toca = i => setSel(s => (s.includes(i) ? s.filter(x => x !== i) : [...s, i]))
  const despegar = () => {
    const suma = sumaCarga(d, sel)
    if (suma === d.objetivo) return onResuelta()
    onFallo(suma > d.objetivo
      ? tr(T2('Demasiado peso: el trineo no despega.', 'Massa pes: el trineu no s’enlaira.'))
      : tr(T2('Falta peso: la báscula no da el visto bueno.', 'Falta pes: la bàscula no dona el vistiplau.')))
  }
  const etiqueta = i => etiquetaPeso(nivel, d.pesos[i], d.unidad[i])
  return (
    <div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-x-4">
      <p className={`${enunciado} lg:col-span-2`}>{tr(T2('Cargad en el trineo los sacos justos para llegar exactamente al peso de la báscula.', 'Carregueu al trineu els sacs justos per arribar exactament al pes de la bàscula.'))}</p>
      <div className={`${NOCHE} rounded-2xl p-4 lg:py-2 text-center mb-4 lg:mb-3 lg:flex lg:items-center lg:justify-center lg:gap-4`}>
        <p className="text-sky-200 font-bold text-lg">⚖️ {tr(T2('La báscula pide', 'La bàscula demana'))}</p>
        <p className="text-amber-300 font-black text-4xl sm:text-5xl">{objetivoCarga(nivel, d)}</p>
      </div>
      <p className="text-white/70 font-bold mb-2 lg:col-span-2">{tr(T2('En el almacén', 'Al magatzem'))}</p>
      <div className="flex flex-wrap gap-3 min-h-[7rem] lg:col-span-2">{d.pesos.map((_, i) => !sel.includes(i) && <Saco key={i} etiqueta={etiqueta(i)} onClick={() => toca(i)} />)}</div>
      <div className="mt-4 rounded-2xl border-2 border-dashed border-red-400/60 bg-red-950/30 p-3 min-h-[8rem] lg:min-h-[10.5rem] lg:col-span-2">
        <p className="text-red-200 font-bold mb-2">🛷 {tr(T2('En el trineo', 'Al trineu'))}</p>
        <div className="flex flex-wrap gap-3">{sel.map(i => <Saco key={i} etiqueta={etiqueta(i)} cargado onClick={() => toca(i)} />)}</div>
      </div>
      <button type="button" className={`${BOTON_N} mt-4 lg:mt-0 lg:mb-3 lg:col-start-2 lg:row-start-2`} disabled={!sel.length} onClick={despegar}>🛷 {tr(T2('¡Despegar!', 'Enlairar-se!'))}</button>
    </div>
  )
}

// ── 3. El belén de turrón ───────────────────────────────────────────────────
// Tocar una pieza del montón y después la maqueta (o el montón, para
// devolverla). Al acertar se ve cada edificio montado.
function Pieza({ k, l, sel, onClick, pequena }) {
  return (
    <button type="button" onClick={ev => { ev.stopPropagation(); onClick() }} title={nombrePiezaBelen(k, l)}
      className={`rounded-xl bg-[#3b2414] border-4 p-1.5 text-left transition-all ${sel ? 'border-amber-300 scale-105 shadow-xl' : 'border-[#7c4a23] hover:border-amber-200'} ${pequena ? 'w-24 sm:w-28 lg:w-[6.25rem]' : 'w-28 sm:w-36 lg:w-[6.25rem]'}`}>
      <img src={fotoPieza(k)} alt="" draggable={false} className={`w-full ${pequena ? 'h-16 sm:h-20 lg:h-16' : 'h-20 sm:h-24 lg:h-20'} object-cover rounded-md bg-[#0b1226]`} />
      <span className="block text-amber-50 font-bold text-xs sm:text-sm leading-tight mt-1">{nombrePiezaBelen(k, l)}</span>
    </button>
  )
}
export function Belen({ nivel, d, lang, tr, onResuelta, onFallo }) {
  const l = lang === 'ca' ? 'ca' : 'es'
  const [sel, setSel] = useState(null)
  const [asign, setAsign] = useState({})   // pieza → estilo de la maqueta
  const [hecho, setHecho] = useState(false)
  const toca = k => setSel(x => (x === k ? null : k))
  const a = destino => {
    if (!sel) return
    setAsign(x => { const n = { ...x }; if (destino) n[sel] = destino; else delete n[sel]; return n })
    setSel(null)
  }
  const montar = () => {
    const n = belenFallos(d, asign)
    if (n === 0) { setHecho(true); return }
    onFallo(n === 1 ? tr(T2('Una pieza no está en su sitio: la maqueta se derrumba.', 'Una peça no és al seu lloc: la maqueta s’esfondra.')) : tr(T2(`${n} piezas no están en su sitio: las maquetas se derrumban.`, `${n} peces no són al seu lloc: les maquetes s’esfondren.`)))
  }
  const monton = d.piezas.filter(k => !asign[k])
  const sobran = d.piezas.filter(k => d.de[k] === null).length
  if (hecho) return (
    <div className="text-center">
      <p className={enunciado}>{tr(T2('¡Maquetas montadas!', 'Maquetes muntades!'))}</p>
      <div className="grid sm:grid-cols-3 gap-3">
        {d.estilos.map(e => (
          <figure key={e} className={`${NOCHE} rounded-2xl p-2`}>
            <img src={fotoMaqueta(e, d.variantes[e])} alt={tr(ESTILO(e))} className="w-full rounded-xl" />
            <figcaption className="text-white font-black text-lg mt-1">{tr(ESTILO(e))}</figcaption>
          </figure>
        ))}
      </div>
      <button type="button" className={`${BOTON_N} mt-4`} onClick={onResuelta}>⛪ {tr(T2('Llevarlas al belén', 'Portar-les al pessebre'))}</button>
    </div>
  )
  return (
    <div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-x-4">
      <p className={enunciado}>
        {nivel === 'experto' ? tr(T2('Cada maqueta tiene su encargo: pensad de qué estilo es. ', 'Cada maqueta té el seu encàrrec: penseu de quin estil és. ')) : ''}
        {tr(T2('Tocad una pieza y después la maqueta de su estilo.', 'Toqueu una peça i després la maqueta del seu estil.'))}
        {sobran === 1 && tr(T2(' ¡Ojo: una pieza no es de ninguna y se queda en el montón!', ' Compte: una peça no és de cap i es queda a la pila!'))}
        {sobran > 1 && tr(T2(` ¡Ojo: ${sobran} piezas no son de ninguna y se quedan en el montón!`, ` Compte: ${sobran} peces no són de cap i es queden a la pila!`))}
      </p>
      <div className={`grid gap-3 lg:col-span-2 ${d.estilos.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
        {d.estilos.map((e, i) => (
          <div key={e} role="button" tabIndex={0} onClick={() => a(e)} onKeyDown={ev => { if (ev.key === 'Enter') a(e) }}
            className={`rounded-2xl border-4 border-dashed p-3 min-h-[11rem] transition-colors ${sel ? 'border-amber-300 bg-amber-300/10 cursor-pointer' : 'border-sky-300/30 bg-[#13254d]'}`}>
            <p className="text-sky-200 text-sm font-bold">{tr(T2('Maqueta', 'Maqueta'))} {i + 1}</p>
            <p className="text-white font-black text-lg sm:text-xl leading-tight">{nivel === 'experto' ? tr(ENCARGO[e]) : tr(ESTILO(e))}</p>
            {nivel === 'primaria' && PISTA_ESTILO[e] && <p className="text-white/60 text-sm">{tr(PISTA_ESTILO[e])}</p>}
            <div className="flex flex-wrap gap-2 mt-2">
              {d.piezas.filter(k => asign[k] === e).map(k => <Pieza key={k} k={k} l={l} pequena sel={sel === k} onClick={() => toca(k)} />)}
            </div>
          </div>
        ))}
      </div>
      <div role="button" tabIndex={0} onClick={() => a(null)} onKeyDown={ev => { if (ev.key === 'Enter') a(null) }}
        className={`mt-4 lg:mt-3 lg:col-span-2 rounded-2xl border-2 p-3 ${sel && asign[sel] ? 'border-amber-300 cursor-pointer' : 'border-[#7c4a23]'} bg-[#241509]`}>
        <p className="text-amber-200 font-bold mb-2">🍯 {tr(T2('El montón de piezas derretidas', 'La pila de peces desfetes'))}</p>
        <div className="flex flex-wrap gap-2 min-h-[6rem]">
          {monton.map(k => <Pieza key={k} k={k} l={l} sel={sel === k} onClick={() => toca(k)} />)}
        </div>
      </div>
      <button type="button" className={`${BOTON_N} mt-4 lg:mt-0 lg:mb-3 lg:self-center lg:col-start-2 lg:row-start-1`} onClick={montar} disabled={monton.length > sobran}>⛪ {tr(T2('Montar las maquetas', 'Muntar les maquetes'))}</button>
    </div>
  )
}

// ── 4. La fábrica de copos ──────────────────────────────────────────────────
function Ejes({ nivel }) {
  const m = 50
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <g stroke="#fbbf24" strokeWidth="0.9" strokeDasharray="2.2 2" opacity="0.9">
        <line x1={m} y1="0" x2={m} y2="100" />
        {nivel !== 'primaria' && <line x1="0" y1={m} x2="100" y2={m} />}
        {nivel !== 'primaria' && <><line x1="0" y1="0" x2="100" y2="100" /><line x1="100" y1="0" x2="0" y2="100" /></>}
      </g>
    </svg>
  )
}
function Rejilla({ nivel, d, marcadas, onToca, pequena = false }) {
  const dadas = new Set(d.dadas), m = new Set(marcadas)
  return (
    <div className={`relative ${pequena ? 'w-40' : 'w-full max-w-md'} aspect-square mx-auto`}>
      <div className="grid gap-[3px] w-full h-full" style={{ gridTemplateColumns: `repeat(${N_COPO}, 1fr)` }}>
        {Array.from({ length: N_COPO * N_COPO }, (_, i) => {
          const r = Math.floor(i / N_COPO), c = i % N_COPO, k = `${r},${c}`
          const dada = dadas.has(k), zona = nivel !== 'experto' && esDada(nivel, r, c)
          const pintada = dada || m.has(k)
          return (
            <button key={k} type="button" disabled={pequena || zona || dada} onClick={() => onToca?.(k)} aria-label={`${r + 1}, ${c + 1}`}
              className={`rounded-[3px] transition-colors ${pintada ? (dada ? 'bg-white' : 'bg-sky-300') : zona ? 'bg-slate-700/60' : 'bg-slate-800 hover:bg-slate-600'}`} />
          )
        })}
      </div>
      {nivel !== 'experto' && <Ejes nivel={nivel} />}
    </div>
  )
}
export function Copo({ nivel, d, tr, pistasUsadas, onResuelta, onFallo }) {
  const [marcadas, setMarcadas] = useState([])
  const toca = k => setMarcadas(m => (m.includes(k) ? m.filter(x => x !== k) : [...m, k]))
  const comprobar = () => {
    const n = copoFallos(d, marcadas)
    if (n === 0) onResuelta()
    else onFallo(n === 1 ? tr(T2('Una casilla no está bien.', 'Una casella no està bé.')) : tr(T2(`${n} casillas no están bien.`, `${n} caselles no estan bé.`)))
  }
  return (
    <div className="lg:grid lg:grid-cols-[1fr_28rem] lg:grid-rows-[1fr_auto_1fr] lg:gap-x-10">
      <p className={`${enunciado} lg:self-end`}>{nivel === 'experto'
        ? tr(T2('Completad el copo: tiene cuatro ejes de simetría, el vertical, el horizontal y las dos diagonales, aunque esta vez no están dibujados. Tocad las casillas para pintarlas.', 'Completeu el floc: té quatre eixos de simetria, el vertical, l’horitzontal i les dues diagonals, tot i que aquest cop no hi són dibuixats. Toqueu les caselles per pintar-les.'))
        : tr(T2('Completad el copo: cada casilla blanca tiene que repetirse, como en un espejo, al otro lado de las líneas de puntos. Tocad las casillas para pintarlas.', 'Completeu el floc: cada casella blanca s’ha de repetir, com en un mirall, a l’altre costat de les línies de punts. Toqueu les caselles per pintar-les.'))}</p>
      <div className="lg:col-start-2 lg:row-start-1 lg:row-span-3"><Rejilla nivel={nivel} d={d} marcadas={marcadas} onToca={toca} /></div>
      <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-4">
        <button type="button" className={BOTON_N} onClick={comprobar}>❄️ {tr(T2('Fabricar el copo', 'Fabricar el floc'))}</button>
        <button type="button" onClick={() => setMarcadas([])} className="rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2.5">{tr(T2('Borrar', 'Esborrar'))}</button>
      </div>
      {pistasUsadas >= 3 && (
        <div className="mt-4 text-center">
          <p className="text-sky-200 font-bold mb-2">{tr(T2('Solución', 'Solució'))}</p>
          <Rejilla nivel={nivel} d={d} marcadas={d.solucion} pequena />
        </div>
      )}
    </div>
  )
}

// ── 5. La sala de mapas ─────────────────────────────────────────────────────
const MUNDO = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'
const MapaMundo = memo(function MapaMundo() {
  return (
    <Geographies geography={MUNDO}>
      {({ geographies }) => geographies.map(geo => (
        <Geography key={geo.rsmKey} geography={geo} fill="#1e3a5f" stroke="#0b1530" strokeWidth={0.5} style={{ default: { outline: 'none' }, hover: { outline: 'none' }, pressed: { outline: 'none' } }} />
      ))}
    </Geographies>
  )
})
export function Ruta({ nivel, d, lang, tr, onResuelta, onFallo }) {
  const [orden, setOrden] = useState([])
  const l = lang === 'ca' ? 'ca' : 'es'
  const toca = id => setOrden(o => (o.includes(id) ? o.slice(0, o.indexOf(id)) : [...o, id]))
  const comprobar = () => {
    const mal = d.orden.filter((id, i) => orden[i] !== id).length
    if (mal === 0) onResuelta()
    else onFallo(tr(T2(`${mal} ciudades no están en su sitio de la ruta.`, `${mal} ciutats no són al seu lloc de la ruta.`)))
  }
  return (
    <div>
      <p className={enunciado}>{tr(T2('Tocad las ciudades en el orden en que les llega la medianoche: primero la que recibe los regalos antes. Tocad una ciudad ya elegida para deshacer.', 'Toqueu les ciutats en l’ordre en què els arriba la mitjanit: primer la que rep els regals abans. Toqueu una ciutat ja triada per desfer.'))}</p>
      <div className="lg:grid lg:grid-cols-[1fr_16rem] lg:gap-4 lg:items-start">
      <div className="rounded-2xl overflow-hidden bg-[#0b1530] border border-sky-300/20">
        <ComposableMap projection="geoEqualEarth" projectionConfig={{ scale: 170, center: [0, 22] }} width={900} height={450} style={{ width: '100%', height: 'auto' }}>
          <MapaMundo />
          {d.ciudades.map(id => {
            const c = ciudad(id), n = orden.indexOf(id)
            return (
              <Marker key={id} coordinates={[c.lon, c.lat]} onClick={() => toca(id)} style={{ default: { cursor: 'pointer' }, hover: { cursor: 'pointer' }, pressed: {} }}>
                <circle r={16} fill={n >= 0 ? '#dc2626' : '#fbbf24'} stroke="#fff" strokeWidth={3} />
                <text y={6} textAnchor="middle" fontSize={16} fontWeight={900} fill={n >= 0 ? '#fff' : '#1e293b'}>{n >= 0 ? n + 1 : '?'}</text>
                <text y={-24} textAnchor="middle" fontSize={17} fontWeight={800} fill="#fff" stroke="#0b1530" strokeWidth={4} paintOrder="stroke" style={{ pointerEvents: 'none' }}>
                  {c.nombre[l] ?? c.nombre.es}{nivel === 'eso' ? ` · ${utcTexto(c.utc)}` : ''}
                </text>
              </Marker>
            )
          })}
        </ComposableMap>
      </div>
      <div>
      <div className="flex flex-wrap lg:flex-col items-center lg:items-stretch gap-2 mt-3 lg:mt-0 min-h-[2.75rem] lg:min-h-0">
        {orden.map((id, i) => <span key={id} className="rounded-lg bg-red-700 text-white font-bold px-3 py-1.5">{i + 1}. {ciudad(id).nombre[l] ?? ciudad(id).nombre.es}</span>)}
      </div>
      <div className="flex flex-wrap gap-3 mt-2">
        <button type="button" className={BOTON_N} disabled={orden.length !== d.ciudades.length} onClick={comprobar}>🗺️ {tr(T2('Confirmar la ruta', 'Confirmar la ruta'))}</button>
        <button type="button" onClick={() => setOrden([])} className="rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2.5">{tr(T2('Empezar de nuevo', 'Tornar a començar'))}</button>
      </div>
      </div>
      </div>
    </div>
  )
}

// ── 6. El buzón de Europa ───────────────────────────────────────────────────
const NUM_A3 = Object.fromEntries(Object.entries(A3_TO_NUM).map(([a, n]) => [n, a]))
// Dónde poner el nombre de cada país (más o menos su centro)
const CENTRO = { GBR: [-2, 53], FRA: [2.5, 46.5], ITA: [12.5, 42.5], DEU: [10.4, 50.6], PRT: [-8, 39.6], NLD: [4.2, 53.9], SWE: [15.5, 62], POL: [19.4, 52], GRC: [22, 39.3], HUN: [19.3, 47.1], FIN: [26, 63.5], CZE: [15.4, 49.8], ROU: [25, 45.9] }
const COLORES = ['#ef4444', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#f97316']
export function Postales({ nivel, d, lang, tr, onResuelta, onFallo }) {
  const [sel, setSel] = useState(null)       // postal elegida (iso de su país real)
  const [asign, setAsign] = useState({})     // pais del mapa → postal
  const l = lang === 'ca' ? 'ca' : 'es'
  const colorDe = iso => COLORES[d.isos.indexOf(iso)]
  const aPais = pais => {
    if (!sel) return
    setAsign(a => { const n = Object.fromEntries(Object.entries(a).filter(([, v]) => v !== sel)); n[pais] = sel; return n })
    setSel(null)
  }
  const enviar = () => {
    const n = postalesFallos(d, asign)
    if (n === 0) onResuelta()
    else onFallo(n === 1 ? tr(T2('Una postal ha ido al país equivocado.', 'Una postal ha anat al país equivocat.')) : tr(T2(`${n} postales han ido al país equivocado.`, `${n} postals han anat al país equivocat.`)))
  }
  const puestas = new Set(Object.values(asign))
  return (
    <div className="lg:grid lg:grid-cols-[1fr_44rem] lg:grid-rows-[auto_auto_1fr] lg:gap-x-5">
      <p className={`${enunciado} lg:col-span-2`}>{tr(T2('Tocad una postal y después el país marcado del que viene.', 'Toqueu una postal i després el país marcat d’on ve.'))}</p>
      <div className="flex flex-wrap lg:flex-col gap-2 mb-3">
        {d.isos.map(iso => (
          <button key={iso} type="button" onClick={() => setSel(s => (s === iso ? null : iso))}
            className={`rounded-xl px-4 py-2.5 font-black text-lg sm:text-xl bg-[#f8f1e1] text-[#3b2a1a] border-4 transition-all ${sel === iso ? 'scale-105 shadow-xl' : puestas.has(iso) ? 'opacity-60' : ''}`}
            style={{ borderColor: colorDe(iso) }}>
            💌 {postal(iso).saludo}
          </button>
        ))}
      </div>
      <div className="lg:col-start-2 lg:row-start-2 lg:row-span-2 rounded-2xl overflow-hidden bg-[#0b1530] border border-sky-300/20">
        <ComposableMap projection="geoMercator" projectionConfig={{ center: [12, 54], scale: 450 }} width={900} height={560} style={{ width: '100%', height: 'auto' }}>
          <Geographies geography={MUNDO}>
            {({ geographies }) => geographies.map(geo => {
              const iso = NUM_A3[geo.id]
              const marcado = d.isos.includes(iso)
              const puesta = asign[iso]
              return (
                <Geography key={geo.rsmKey} geography={geo} onClick={marcado ? () => aPais(iso) : undefined}
                  fill={puesta ? colorDe(puesta) : marcado ? '#64748b' : '#1e3a5f'} stroke={marcado ? '#f8fafc' : '#0b1530'} strokeWidth={marcado ? 1.6 : 0.5}
                  style={{ default: { outline: 'none', cursor: marcado ? 'pointer' : 'default' }, hover: { outline: 'none', fill: marcado ? (sel ? '#fbbf24' : '#94a3b8') : undefined, cursor: marcado ? 'pointer' : 'default' }, pressed: { outline: 'none' } }} />
              )
            })}
          </Geographies>
          {nivel === 'primaria' && d.isos.map(iso => (
            <Marker key={iso} coordinates={CENTRO[iso]}>
              <text textAnchor="middle" fontSize={20} fontWeight={900} fill="#fff" stroke="#0b1530" strokeWidth={4} paintOrder="stroke" style={{ pointerEvents: 'none' }}>{postal(iso).pais[l]}</text>
            </Marker>
          ))}
        </ComposableMap>
      </div>
      <button type="button" className={`${BOTON_N} mt-4 lg:mt-1 lg:self-start`} disabled={puestas.size !== d.isos.length} onClick={enviar}>📮 {tr(T2('Enviar las postales', 'Enviar les postals'))}</button>
    </div>
  )
}

export const SALA_COMPONENTE = { caldera: Caldera, carga: Carga, belen: Belen, copo: Copo, ruta: Ruta, postales: Postales }
