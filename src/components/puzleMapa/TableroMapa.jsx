// Tablero del Puzle de Mapas: arrastrar la pieza a su sitio (o tocarla y luego
// tocar el mapa) y las rondas de pintar un conjunto de piezas.
import { useRef, useState, useMemo } from 'react'
import { useLang } from '../../context/LangContext'
import { MAPAS, esPieza, nombrePieza, datoPieza, cercaDeSuSitio, colorDe, tx } from '../../lib/puzleMapa'

const BASE = '#1E293B'
const BORDE = '#94A3B8'

// Punto del cliente → coordenadas del SVG (viewBox)
function aSvg(svg, cx, cy) {
  const m = svg?.getScreenCTM()
  if (!m) return null
  const p = new DOMPoint(cx, cy).matrixTransform(m.inverse())
  return { x: p.x, y: p.y }
}

function Recuadro({ datos }) {
  const R = datos.RECUADRO_CANARIAS
  if (!R) return null
  return <rect x={R[0][0]} y={R[0][1]} width={R[1][0] - R[0][0]} height={R[1][1] - R[0][1]} rx="6" fill="none" stroke={BORDE} strokeOpacity=".5" strokeWidth="1.5" />
}

// Fondo: silueta del territorio. En fácil se ven todas las fronteras (huecos
// donde encajar); en medio y difícil, solo el contorno exterior: el trazo de
// las fronteras interiores queda tapado por el relleno de las dos vecinas.
function Fondo({ piezas, fronteras }) {
  return (
    <g>
      {!fronteras && piezas.map(p => <path key={`b${p.id}`} d={p.d} fill="none" stroke={BORDE} strokeWidth="4" strokeLinejoin="round" />)}
      {/* sin fronteras: un borde del mismo color tapa las juntas por donde asomaría el contorno */}
      {piezas.map(p => <path key={p.id} d={p.d} fill={BASE} stroke={fronteras ? '#475569' : BASE} strokeWidth={fronteras ? 0.8 : 1.6} strokeLinejoin="round" />)}
    </g>
  )
}

function Etiqueta({ p, texto, color = '#fff', s = 15 }) {
  return (
    <g pointerEvents="none">
      <text x={p.cx} y={p.cy} textAnchor="middle" dominantBaseline="middle" fontSize={s} fontWeight="800"
        stroke="#0b1226" strokeWidth={s / 3.6} paintOrder="stroke" fill={color}>{texto}</text>
    </g>
  )
}

// ── Puzle ──────────────────────────────────────────────────────────────────
function Puzle({ mapa, datos, nivel, ronda, colocadas, revelado, resultado, onResponder, l, tr }) {
  const svgRef = useRef(null)
  const destinoRef = useRef(null)
  const [drag, setDrag] = useState(null) // {x, y} en coords del mapa
  const [elegida, setElegida] = useState(false) // tocada sin arrastrar: ahora se toca el mapa
  const inicio = useRef(null)
  const piezas = datos.piezas
  const p = piezas.find(x => x.id === ronda.id)
  const nombre = nombrePieza(mapa, p, l)
  const oculto = nivel === 'dificil' && !revelado

  function soltar(x, y) {
    const dentro = (() => { try { return destinoRef.current?.isPointInFill(new DOMPoint(x, y)) ?? false } catch { return false } })()
    const ok = dentro || cercaDeSuSitio(p, x, y, nivel)
    setDrag(null); setElegida(false)
    onResponder({ ok, x, y })
  }

  const down = e => {
    if (revelado) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    inicio.current = { x: e.clientX, y: e.clientY, movido: false }
  }
  const move = e => {
    if (!inicio.current || revelado) return
    if (Math.hypot(e.clientX - inicio.current.x, e.clientY - inicio.current.y) > 6) inicio.current.movido = true
    if (inicio.current.movido) setDrag(aSvg(svgRef.current, e.clientX, e.clientY))
  }
  const up = e => {
    const i = inicio.current
    inicio.current = null
    if (!i || revelado) return
    if (!i.movido) { setElegida(v => !v); setDrag(null); return }
    const q = aSvg(svgRef.current, e.clientX, e.clientY)
    const r = svgRef.current?.getBoundingClientRect()
    const sobreMapa = r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    if (q && sobreMapa) soltar(q.x, q.y)
    else setDrag(null)
  }
  const tocaMapa = e => {
    if (!elegida || revelado) return
    const q = aSvg(svgRef.current, e.clientX, e.clientY)
    if (q) soltar(q.x, q.y)
  }

  // La pieza en la bandeja, ampliada para que se reconozca la forma
  const [x0, y0, x1, y1] = p.caja
  const lado = Math.max(x1 - x0, y1 - y0) * 1.12 + 6
  const vb = `${(x0 + x1) / 2 - lado / 2} ${(y0 + y1) / 2 - lado / 2} ${lado} ${lado}`

  return (
    <>
      <p className="text-white font-bold text-center mb-2 leading-snug">
        {oculto
          ? tr({ es: `¿Dónde va esta ${tx(MAPAS[mapa].pieza, 'es')}?`, en: `Where does this ${tx(MAPAS[mapa].pieza, 'en')} go?`, ca: `On va aquesta ${tx(MAPAS[mapa].pieza, 'ca')}?` })
          : <>{tr({ es: 'Coloca', en: 'Place', ca: 'Col·loca' })} <span className="text-amber-300">{nombre}</span></>}
      </p>
      <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0b1226]">
        <svg ref={svgRef} viewBox={`0 0 ${datos.W} ${datos.H}`} className="block w-full h-auto select-none"
          style={{ touchAction: drag || elegida ? 'none' : 'auto', cursor: elegida ? 'crosshair' : 'default' }} onClick={tocaMapa}>
          <Recuadro datos={datos} />
          <Fondo piezas={piezas} fronteras={nivel === 'facil'} />
          {piezas.filter(x => !esPieza(mapa, x)).map(x => <path key={`d${x.id}`} d={x.d} fill="#334155" />)}
          {piezas.filter(x => colocadas[x.id]).map(x => (
            <path key={`c${x.id}`} d={x.d} fill={colorDe(mapa, x, piezas)} fillOpacity={colocadas[x.id] === 'ok' ? 0.85 : 0.45}
              stroke="#0b1226" strokeWidth="0.8" />
          ))}
          {/* El sitio de la pieza: invisible para comprobar; visible al corregir */}
          <path ref={destinoRef} d={p.d} fill={revelado ? (resultado?.ok ? colorDe(mapa, p, piezas) : '#EF4444') : 'transparent'}
            fillOpacity={revelado ? 0.9 : 0} stroke={revelado ? '#fff' : 'none'} strokeWidth="2" pointerEvents="none" />
          {revelado && !resultado?.ok && resultado && (
            <g pointerEvents="none">
              <circle cx={resultado.x} cy={resultado.y} r="7" fill="none" stroke="#FCA5A5" strokeWidth="2.5" />
              <path d={`M${resultado.x} ${resultado.y}L${p.cx} ${p.cy}`} stroke="#FCA5A5" strokeWidth="2" strokeDasharray="5 4" />
            </g>
          )}
          {revelado && <Etiqueta p={p} texto={nombre} />}
          {drag && <path d={p.d} transform={`translate(${drag.x - p.cx} ${drag.y - p.cy})`} fill="#FBBF24" fillOpacity=".8" stroke="#fff" strokeWidth="1.5" pointerEvents="none" />}
        </svg>
      </div>
      {!revelado && (
        <div className="mt-2 flex items-center gap-3">
          <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { inicio.current = null; setDrag(null) }}
            role="button" tabIndex={0} aria-label={oculto ? tr({ es: 'Pieza', en: 'Piece', ca: 'Peça' }) : nombre}
            className={`shrink-0 w-28 h-28 rounded-xl border-2 bg-[#0b1226] cursor-grab active:cursor-grabbing ${elegida ? 'border-amber-300 ring-2 ring-amber-300/40' : 'border-white/20'} ${drag ? 'opacity-30' : ''}`}
            style={{ touchAction: 'none' }}>
            <svg viewBox={vb} className="w-full h-full pointer-events-none">
              <path d={p.d} fill="#FBBF24" stroke="#fff" strokeWidth={lado / 90} />
            </svg>
          </div>
          <p className="text-white/50 text-xs leading-snug">
            {elegida
              ? tr({ es: 'Ahora toca en el mapa dónde va.', en: 'Now tap the map where it goes.', ca: 'Ara toca al mapa on va.' })
              : tr({ es: 'Arrástrala a su sitio en el mapa (o tócala y luego toca el mapa).', en: 'Drag it to its place on the map (or tap it, then tap the map).', ca: 'Arrossega-la al seu lloc del mapa (o toca-la i després toca el mapa).' })}
          </p>
        </div>
      )}
      {revelado && <p className="mt-2 text-white/75 text-sm rounded-xl px-3 py-2 bg-white/5 border border-white/10">📍 <b className="text-white">{nombre}</b> · {datoPieza(mapa, p, l)}</p>}
    </>
  )
}

// ── Pinta ──────────────────────────────────────────────────────────────────
function Pinta({ mapa, datos, ronda, revelado, onResponder, l, tr }) {
  const [sel, setSel] = useState([])
  const piezas = datos.piezas
  const buenas = useMemo(() => new Set(ronda.ids), [ronda])
  const toca = id => { if (!revelado) setSel(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id])) }
  const color = p => {
    const on = sel.includes(p.id)
    if (!revelado) return on ? { fill: '#FBBF24', op: 0.9 } : { fill: BASE, op: 1 }
    if (buenas.has(p.id)) return on ? { fill: '#22C55E', op: 0.9 } : { fill: '#22C55E', op: 0.35 }
    return on ? { fill: '#EF4444', op: 0.9 } : { fill: BASE, op: 1 }
  }
  return (
    <>
      <p className="text-white font-bold text-center mb-2 leading-snug">🖌️ {tx(ronda.t, l)}</p>
      <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0b1226]">
        <svg viewBox={`0 0 ${datos.W} ${datos.H}`} className="block w-full h-auto select-none">
          <Recuadro datos={datos} />
          {piezas.map(p => {
            const pieza = esPieza(mapa, p)
            const c = pieza ? color(p) : { fill: '#334155', op: 1 }
            return (
              <path key={p.id} d={p.d} fill={c.fill} fillOpacity={c.op} stroke="#64748B" strokeWidth="0.9"
                className={pieza && !revelado ? 'cursor-pointer hover:brightness-125' : ''}
                onClick={pieza ? () => toca(p.id) : undefined} />
            )
          })}
          {revelado && piezas.filter(p => buenas.has(p.id)).map(p => <Etiqueta key={`e${p.id}`} p={p} s={11} texto={nombrePieza(mapa, p, l)} />)}
        </svg>
      </div>
      {!revelado && (
        <button type="button" disabled={!sel.length} onClick={() => onResponder({ ok: [...sel].sort().join() === ronda.ids.join(), sel })}
          className="mt-3 w-full py-3 rounded-2xl bg-[#EDAE49] text-black font-black text-base disabled:opacity-35">
          {tr({ es: `Comprobar (${sel.length})`, en: `Check (${sel.length})`, ca: `Comprovar (${sel.length})` })}
        </button>
      )}
      {revelado && (
        <p className="mt-2 text-white/75 text-sm rounded-xl px-3 py-2 bg-white/5 border border-white/10">
          💡 {ronda.ids.map(id => nombrePieza(mapa, piezas.find(p => p.id === id), l)).join(', ')}
        </p>
      )}
    </>
  )
}

export default function TableroMapa(props) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const p = { ...props, l, tr }
  return (
    <div className="w-full">
      {props.ronda.tipo === 'pinta' ? <Pinta {...p} /> : <Puzle {...p} />}
      <p className="mt-2 text-white/25 text-[10px] text-center">{tx(MAPAS[props.mapa].fuente, l)}</p>
    </div>
  )
}
