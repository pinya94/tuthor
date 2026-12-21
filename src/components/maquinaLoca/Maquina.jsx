// La máquina dibujada: 3 × 3 casillas con botones, luces, palanca, rueda y
// pantalla. Solo dibuja y avisa de lo que se toca (onAccion); quién lleva la
// cuenta es quien la usa (PreguntaMaquina o la partida en pareja).
import { useState, useRef, useEffect } from 'react'
import { TEMAS } from '../../lib/maquinaLoca'
import Escena from './Escenas'

export const HEX = { red: '#EF4444', blue: '#3B82F6', green: '#22C55E', yellow: '#FACC15', orange: '#F97316', purple: '#A855F7' }
const PIEL = {
  helados: { fondo: '#FCE7F3', borde: '#F472B6', casilla: '#FBCFE8', titulo: '#9D174D' },
  cocina: { fondo: '#CBD5E1', borde: '#64748B', casilla: '#B6C2D2', titulo: '#1E293B' },
}
const C = 100, Y0 = 34

function Boton({ p, x, y, pulsado }) {
  const fill = HEX[p.color]
  const dy = pulsado ? 4 : 0
  const forma = (dx, dyy, col, extra = {}) => p.forma === 'round'
    ? <circle cx={x + dx} cy={y + dyy} r="27" fill={col} {...extra} />
    : p.forma === 'square'
      ? <rect x={x - 25 + dx} y={y - 25 + dyy} width="50" height="50" rx="7" fill={col} {...extra} />
      : <path d={`M${x + dx} ${y - 28 + dyy} L${x + 29 + dx} ${y + 23 + dyy} L${x - 29 + dx} ${y + 23 + dyy} Z`} fill={col} strokeLinejoin="round" {...extra} />
  return (
    <g>
      {forma(0, 6, 'rgba(0,0,0,0.28)')}
      {forma(0, dy, fill, { stroke: 'rgba(0,0,0,0.35)', strokeWidth: 2 })}
      {!pulsado && <ellipse cx={x - (p.forma === 'triangle' ? 3 : 9)} cy={y - (p.forma === 'triangle' ? 2 : 10)} rx="8" ry="5" fill="rgba(255,255,255,0.45)" />}
    </g>
  )
}

// Rótulos de la máquina: en inglés salvo que la ronda traiga otros (idioma que se aprende)
const ROT_EN = { on: 'ON', off: 'OFF', up: 'UP', down: 'DOWN' }

function Luz({ p, x, y, rot = ROT_EN }) {
  const col = HEX[p.color]
  return (
    <g>
      {p.on && <circle cx={x} cy={y} r="34" fill={col} opacity="0.28" />}
      {p.on && [0, 45, 90, 135, 180, 225, 270, 315].map(a => {
        const r = (a * Math.PI) / 180
        return <line key={a} x1={x + Math.cos(r) * 25} y1={y + Math.sin(r) * 25} x2={x + Math.cos(r) * 33} y2={y + Math.sin(r) * 33} stroke={col} strokeWidth="3" strokeLinecap="round" />
      })}
      <rect x={x - 8} y={y + 14} width="16" height="10" rx="2" fill="#475569" />
      <circle cx={x} cy={y} r="19" fill={col} opacity={p.on ? 1 : 0.3} stroke={p.on ? '#fff' : '#475569'} strokeWidth="2.5" />
      {p.on && <circle cx={x - 6} cy={y - 6} r="5" fill="#fff" opacity="0.7" />}
      <text x={x} y={y + 40} textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">{p.on ? rot.on : rot.off}</text>
    </g>
  )
}

function Palanca({ x, y, pos, rot = ROT_EN }) {
  const ky = pos === 'up' ? y - 26 : y + 26
  return (
    <g>
      <rect x={x - 9} y={y - 36} width="18" height="72" rx="9" fill="#334155" />
      <line x1={x} y1={y} x2={x} y2={ky} stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" style={{ transition: 'all 200ms' }} />
      <circle cx={x} cy={ky} r="13" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" style={{ transition: 'all 200ms' }} />
      <text x={x + 14} y={y - 24} fontSize="10" fontWeight="800" fill="#334155">{rot.up}</text>
      <text x={x + 14} y={y + 34} fontSize="10" fontWeight="800" fill="#334155">{rot.down}</text>
    </g>
  )
}

function Rueda({ p, x, y, giros }) {
  return (
    <g style={{ transform: `rotate(${giros * 90}deg)`, transformOrigin: `${x}px ${y}px`, transition: 'transform 250ms' }}>
      <circle cx={x} cy={y} r="31" fill={HEX[p.color]} stroke="rgba(0,0,0,0.4)" strokeWidth="3" />
      <circle cx={x} cy={y} r="21" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" />
      {[0, 90].map(a => <rect key={a} x={x - 3} y={y - 30} width="6" height="60" fill="rgba(0,0,0,0.3)" transform={`rotate(${a} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r="7" fill="#1E293B" />
      <circle cx={x} cy={y - 24} r="4" fill="#fff" />
    </g>
  )
}

function Pantalla({ p, x, y }) {
  const fs = p.texto.length > 8 ? 12 : p.texto.length > 5 ? 15 : 22
  // Las palabras largas (STRAWBERRY) se ajustan al ancho de la pantalla
  const ajuste = p.texto.length > 7 ? { textLength: 72, lengthAdjust: 'spacingAndGlyphs' } : {}
  return (
    <g>
      <rect x={x - 42} y={y - 26} width="84" height="52" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="3" />
      <text x={x} y={y + fs / 3} textAnchor="middle" fontSize={fs} fontWeight="900" fill="#A3E635" fontFamily="ui-monospace, monospace" {...ajuste}>{p.texto}</text>
    </g>
  )
}

const ETIQUETA = p => p.tipo === 'boton' ? `${p.color} ${p.forma} button` : p.tipo === 'palanca' ? 'lever' : p.tipo === 'rueda' ? `${p.color} wheel` : p.tipo === 'luz' ? `${p.color} light ${p.on ? 'on' : 'off'}` : `screen ${p.texto}`

// estado = { palanca: 'up'|'down', giros: n }; resaltar = { id: 'ok'|'mira'|número }
// La calle y los libros tienen su propio dibujo (Escenas.jsx)
export default function Maquina(props) {
  return props.maquina.escena ? <Escena {...props} /> : <PanelMaquina {...props} />
}

function PanelMaquina({ maquina, estado, onAccion, resaltar = {}, guia = null, disabled = false }) {
  const piel = PIEL[maquina.tema] ?? PIEL.cocina
  const [pulsado, setPulsado] = useState(null)
  const t = useRef(null)
  useEffect(() => () => clearTimeout(t.current), [])
  const toca = p => {
    if (disabled || !onAccion) return
    const act = p.tipo === 'boton' ? 'press' : p.tipo === 'palanca' ? 'pull' : p.tipo === 'rueda' ? 'turn' : null
    if (!act) return
    if (act === 'press') { setPulsado(p.id); clearTimeout(t.current); t.current = setTimeout(() => setPulsado(null), 160) }
    onAccion({ id: p.id, act })
  }
  return (
    <svg viewBox={`0 0 300 ${Y0 + 3 * C + 6}`} className="w-full h-auto select-none touch-manipulation" role="group" aria-label={maquina.titulo ?? TEMAS[maquina.tema]?.nombre}>
      <rect x="2" y="2" width="296" height={Y0 + 3 * C + 2} rx="18" fill={piel.fondo} stroke={piel.borde} strokeWidth="4" />
      <text x="150" y="24" textAnchor="middle" fontSize="14" fontWeight="900" letterSpacing="2" fill={piel.titulo}>{maquina.titulo ?? TEMAS[maquina.tema]?.nombre}</text>
      {maquina.tema === 'helados'
        ? <g><path d="M262 12 L270 30 L278 12 Z" fill="#D97706" /><circle cx="270" cy="11" r="7" fill="#F9A8D4" /></g>
        : <g><rect x="258" y="9" width="24" height="16" rx="4" fill="#475569" /><circle cx="265" cy="17" r="3" fill="#A3E635" /><circle cx="275" cy="17" r="3" fill="#A3E635" /></g>}
      {maquina.piezas.map(p => {
        const x = p.col * C + 50, y = Y0 + p.fila * C + 50
        const r = resaltar[p.id]
        const activa = ['boton', 'palanca', 'rueda'].includes(p.tipo)
        return (
          <g key={p.id} onClick={() => toca(p)} role={activa ? 'button' : undefined} aria-label={ETIQUETA(p)}
            className={activa && !disabled ? 'cursor-pointer' : ''}>
            <rect x={p.col * C + 6} y={Y0 + p.fila * C + 4} width={C - 12} height={C - 8} rx="12" fill={piel.casilla} />
            {p.tipo === 'boton' && <Boton p={p} x={x} y={y} pulsado={pulsado === p.id} />}
            {p.tipo === 'luz' && <Luz p={p} x={x} y={y} rot={maquina.rotulos} />}
            {p.tipo === 'palanca' && <Palanca x={x} y={y} pos={estado?.palanca ?? p.pos} rot={maquina.rotulos} />}
            {p.tipo === 'rueda' && <Rueda p={p} x={x} y={y} giros={estado?.giros ?? 0} />}
            {p.tipo === 'pantalla' && <Pantalla p={p} x={x} y={y} />}
            {(r || guia === p.id) && (
              <rect x={p.col * C + 4} y={Y0 + p.fila * C + 2} width={C - 8} height={C - 4} rx="14" fill="none"
                stroke={r === 'mira' ? '#38BDF8' : r === 'mal' ? '#EF4444' : '#FBBF24'} strokeWidth="5" strokeDasharray={r === 'mira' ? '8 6' : undefined}
                className={guia === p.id ? 'animate-pulse' : ''} pointerEvents="none" />
            )}
            {typeof r === 'number' && (
              <g pointerEvents="none">
                <circle cx={p.col * C + 86} cy={Y0 + p.fila * C + 16} r="12" fill="#FBBF24" />
                <text x={p.col * C + 86} y={Y0 + p.fila * C + 21} textAnchor="middle" fontSize="13" fontWeight="900" fill="#111827">{r}</text>
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}
