// Dibujos de la calle y de los libros (lib/maquinaLocaEscenas). Todos los
// edificios son el mismo dibujo y todos los libros también: solo cambian los
// rasgos que nombran las órdenes (color, ventanas, tejado, pisos; color,
// grosor, marcapáginas), para que se distingan por la descripción y no
// porque ponga «bank».
const HEX = { red: '#EF4444', blue: '#3B82F6', green: '#22C55E', yellow: '#FACC15', orange: '#F97316', purple: '#A855F7' }
const OSCURO = { red: '#991B1B', blue: '#1E40AF', green: '#166534', yellow: '#A16207', orange: '#9A3412', purple: '#6B21A8' }

// Marco de resaltado común: amarillo = lo que había que tocar (o su número
// de orden), azul discontinuo = lo que había que mirar, rojo = lo tocado mal.
function Marco({ x, y, w, h, r, guia }) {
  if (!r && !guia) return null
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} rx="8" fill="none" strokeWidth="4"
        stroke={r === 'mira' ? '#38BDF8' : r === 'mal' ? '#EF4444' : '#FBBF24'} strokeDasharray={r === 'mira' ? '7 5' : undefined}
        className={guia ? 'animate-pulse' : ''} />
      {typeof r === 'number' && (
        <g>
          <circle cx={x + w - 4} cy={y + 4} r="11" fill="#FBBF24" />
          <text x={x + w - 4} y={y + 9} textAnchor="middle" fontSize="13" fontWeight="900" fill="#111827">{r}</text>
        </g>
      )}
    </g>
  )
}

// ── La calle ────────────────────────────────────────────────────────────────
const BW = 62, SUELO = [146, 340]
const bx = col => 9 + col * 72

function Edificio({ p }) {
  const x = bx(p.col), suelo = SUELO[p.fila]
  const alto = p.pisos === 1 ? 54 : 96
  const top = suelo - alto
  // Ventanas: en dos pisos, arriba la mitad redondeada hacia arriba
  const filas = p.pisos === 1 ? [p.ventanas] : [Math.ceil(p.ventanas / 2), Math.floor(p.ventanas / 2)]
  const filaY = p.pisos === 1 ? [suelo - 48] : [top + 10, suelo - 48]
  return (
    <g>
      {p.tejado === 'pointed'
        ? <path d={`M${x - 4} ${top} L${x + BW / 2} ${top - 24} L${x + BW + 4} ${top} Z`} fill={OSCURO[p.color]} />
        : <rect x={x - 3} y={top - 7} width={BW + 6} height="8" rx="1.5" fill={OSCURO[p.color]} />}
      <rect x={x} y={top} width={BW} height={alto} fill={HEX[p.color]} stroke={OSCURO[p.color]} strokeWidth="2" />
      {p.pisos === 2 && <line x1={x} y1={top + alto / 2} x2={x + BW} y2={top + alto / 2} stroke={OSCURO[p.color]} strokeWidth="1.5" opacity=".5" />}
      {filas.map((n, f) => Array.from({ length: n }, (_, i) => {
        const wx = x + (BW / (n + 1)) * (i + 1) - 6.5
        return (
          <g key={`${f}-${i}`}>
            <rect x={wx} y={filaY[f]} width="13" height="15" rx="1.5" fill="#DBEAFE" stroke="#1F2937" strokeWidth="1.5" />
            <line x1={wx + 6.5} y1={filaY[f]} x2={wx + 6.5} y2={filaY[f] + 15} stroke="#1F2937" strokeWidth="1" />
          </g>
        )
      }))}
      <rect x={x + BW / 2 - 8} y={suelo - 24} width="16" height="24" rx="2" fill="#78350F" />
      <circle cx={x + BW / 2 + 4} cy={suelo - 12} r="1.6" fill="#FDE68A" />
    </g>
  )
}

function Calle({ maquina, onAccion, resaltar, guia, disabled }) {
  return (
    <svg viewBox="0 0 300 358" className="w-full h-auto select-none touch-manipulation" role="group" aria-label={maquina.letrero ?? 'Main Street'}>
      <rect x="0" y="0" width="300" height="358" rx="16" fill="#BAE6FD" />
      <rect x="0" y="146" width="300" height="8" fill="#9CA3AF" />
      <rect x="0" y="154" width="300" height="50" fill="#4B5563" />
      {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={8 + i * 50} y="177" width="28" height="4" rx="2" fill="#F9FAFB" />)}
      <rect x="0" y="340" width="300" height="18" fill="#9CA3AF" />
      <g>
        <rect x="104" y="183" width="92" height="17" rx="3" fill="#065F46" />
        <text x="150" y="195.5" textAnchor="middle" fontSize="10" fontWeight="900" letterSpacing="1.5" fill="#fff">{maquina.letrero ?? 'MAIN STREET'}</text>
      </g>
      {maquina.piezas.map(p => {
        const x = bx(p.col), suelo = SUELO[p.fila], alto = p.pisos === 1 ? 54 : 96
        const top = suelo - alto - (p.tejado === 'pointed' ? 24 : 7)
        return (
          <g key={p.id} onClick={() => !disabled && onAccion?.({ id: p.id, act: 'tap' })} role="button"
            aria-label={`${p.color} building, ${p.pisos} floor${p.pisos > 1 ? 's' : ''}, ${p.ventanas} window${p.ventanas > 1 ? 's' : ''}, ${p.tejado} roof`} className={disabled ? '' : 'cursor-pointer'}>
            <rect x={x - 5} y={top - 3} width={BW + 10} height={suelo - top + 5} fill="transparent" />
            <Edificio p={p} />
            <Marco x={x - 6} y={top - 5} w={BW + 12} h={suelo - top + 8} r={resaltar[p.id]} guia={guia === p.id} />
          </g>
        )
      })}
    </svg>
  )
}

// ── Los libros ──────────────────────────────────────────────────────────────
const GROSOR = [12, 21, 32], LW = 80, MESA = 128
const px = pila => 52 + pila * 98

function posLibro(m, p) {
  let y = MESA
  for (const q of m.piezas) if (q.pila === p.pila && q.alt < p.alt) y -= GROSOR[q.grosor]
  const h = GROSOR[p.grosor]
  // Un pequeño desplazamiento para que parezca una pila de verdad
  const dx = ((p.id * 37) % 9) - 4
  return { x: px(p.pila) - LW / 2 + dx, y: y - h, h }
}

function Libro({ p, x, y, h }) {
  return (
    <g>
      <rect x={x} y={y} width={LW} height={h} rx="3" fill={HEX[p.color]} stroke={OSCURO[p.color]} strokeWidth="1.5" />
      {/* las hojas, a la derecha */}
      <rect x={x + LW - 10} y={y + 2.5} width="8" height={h - 5} rx="1" fill="#FEFCE8" />
      {Array.from({ length: Math.max(1, Math.floor(h / 7)) }, (_, i) => {
        const ly = y + (h / (Math.max(1, Math.floor(h / 7)) + 1)) * (i + 1)
        return <line key={i} x1={x + LW - 10} x2={x + LW - 2} y1={ly} y2={ly} stroke="#D6D3D1" strokeWidth=".8" />
      })}
      {/* el lomo, a la izquierda */}
      <rect x={x} y={y} width="7" height={h} rx="2" fill={OSCURO[p.color]} opacity=".55" />
      {/* el marcapáginas asoma por el lado de las hojas */}
      {p.marca && <path d={`M${x + LW - 4} ${y + h / 2 - 4} h11 l-3 4 l3 4 h-11 Z`} fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />}
    </g>
  )
}

function Libros({ maquina, onAccion, resaltar, guia, disabled }) {
  return (
    <svg viewBox="0 0 300 170" className="w-full h-auto select-none touch-manipulation" role="group" aria-label="Books on a table">
      <rect x="0" y="0" width="300" height="170" rx="16" fill="#FEF3C7" />
      <rect x="6" y={MESA} width="288" height="12" rx="3" fill="#92400E" />
      <rect x="22" y={MESA + 12} width="12" height="26" fill="#78350F" />
      <rect x="266" y={MESA + 12} width="12" height="26" fill="#78350F" />
      {maquina.piezas.map(p => {
        const { x, y, h } = posLibro(maquina, p)
        return (
          <g key={p.id} onClick={() => !disabled && onAccion?.({ id: p.id, act: 'tap' })} role="button"
            aria-label={`${['thin', 'medium', 'thick'][p.grosor]} ${p.color} book${p.marca ? ' with a bookmark' : ''}`} className={disabled ? '' : 'cursor-pointer'}>
            <Libro p={p} x={x} y={y} h={h} />
            <Marco x={x - 5} y={y - 3} w={LW + 10} h={h + 6} r={resaltar[p.id]} guia={guia === p.id} />
          </g>
        )
      })}
    </svg>
  )
}

export default function Escena({ maquina, ...props }) {
  const P = { resaltar: {}, ...props }
  return maquina.escena === 'calle' ? <Calle maquina={maquina} {...P} /> : <Libros maquina={maquina} {...P} />
}
