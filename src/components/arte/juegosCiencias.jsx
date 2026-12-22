// Arte de los juegos de ciencias: física (azules), química (esmeralda) y
// biología (verdes). Cada dibujo enseña la mecánica real del juego.
import { Lienzo, T, Flecha } from './base'

// ── BIOLOGÍA ───────────────────────────────────────────────────────────────

function Genetica(p) {
  const celdas = [
    { x: 104, y: 36, t: 'AA', f: '#22C55E' },
    { x: 141, y: 36, t: 'Aa', f: '#86EFAC' },
    { x: 104, y: 69, t: 'Aa', f: '#86EFAC' },
    { x: 141, y: 69, t: 'aa', f: '#FDE68A' },
  ]
  return (
    <Lienzo {...p}>
      <path d="M40 18C70 34 40 50 70 66C40 82 70 98 40 114" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 18C40 34 70 50 40 66C70 82 40 98 70 114" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
      <path d="M47 30H63M47 46H63M47 86H63M47 102H63" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
      <T x={121} y={29} s={14} c="#86EFAC">A</T>
      <T x={158} y={29} s={14} c="#86EFAC">a</T>
      <T x={94} y={56} s={14} c="#86EFAC">A</T>
      <T x={94} y={89} s={14} c="#86EFAC">a</T>
      {celdas.map(({ x, y, t, f }) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="34" height="30" rx="6" fill={f} />
          <T x={x + 17} y={y + 20} s={12} c="#14532D">{t}</T>
        </g>
      ))}
      <path d="M190 51L204 51M190 84L204 84" stroke="#475569" strokeWidth="1.5" strokeDasharray="2 3" />
      <T x={214} y={56} s={13} c="#22C55E">¾</T>
      <T x={214} y={89} s={13} c="#FDE68A">¼</T>
    </Lienzo>
  )
}

function OjoOido(p) {
  // Un ojo en corte (córnea, cristalino, retina) y un rayo de luz que lo cruza
  return (
    <Lienzo {...p}>
      <path d="M176 60L228 54V82L176 76Z" fill="#FACC15" />
      <path d="M86 40A52 52 0 1 1 86 96Z" fill="#17304F" />
      <path d="M86 40A52 52 0 1 1 86 96" fill="none" stroke="#E2E8F0" strokeWidth="6" />
      <path d="M150 30A46 46 0 0 1 150 106" fill="none" stroke="#F97316" strokeWidth="5" />
      <path d="M86 38Q58 68 86 98" fill="#7DD3FC33" stroke="#7DD3FC" strokeWidth="3" />
      <rect x="88" y="44" width="6" height="16" rx="2" fill="#A16207" />
      <rect x="88" y="76" width="6" height="16" rx="2" fill="#A16207" />
      <ellipse cx="106" cy="68" rx="8" ry="17" fill="#E0F2FE" />
      <path d="M14 60L106 64L168 68M14 76L106 72L168 68" stroke="#FDE68A" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="168" cy="68" r="5" fill="#FBBF24" />
    </Lienzo>
  )
}

function RayosX(p) {
  return (
    <Lienzo {...p}>
      <rect x="56" y="10" width="128" height="116" rx="8" fill="#0C1A33" />
      <g fill="#1E3A5F" stroke="#38BDF8" strokeOpacity=".6" strokeWidth="1.5">
        <circle cx="120" cy="28" r="11" />
        <path d="M100 42Q120 38 140 42L146 96Q120 102 94 96Z" />
      </g>
      <path d="M101 46L87 88M139 46L153 88M109 98L107 124M131 98L133 124" stroke="#1E3A5F" strokeWidth="9" strokeLinecap="round" />
      <path d="M104 54Q120 58 136 54M103 64Q120 68 137 64M104 74Q120 78 136 74" stroke="#7DD3FC" strokeOpacity=".35" strokeWidth="1.5" />
      <ellipse cx="111" cy="64" rx="8" ry="13" fill="#38BDF8" fillOpacity=".3" />
      <ellipse cx="129" cy="64" rx="8" ry="13" fill="#38BDF8" fillOpacity=".3" />
      <path d="M124 76C116 70 116 62 121 62C123 62 124 64 124 65C124 64 125 62 127 62C132 62 132 70 124 76Z" fill="#F472B6" />
      <circle cx="124" cy="69" r="11" stroke="#FBBF24" strokeWidth="2" />
      <path d="M124 55V59M124 79V83M110 69H114M134 69H138" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
      <path d="M58 90H182" stroke="#38BDF8" strokeOpacity=".5" strokeWidth="1.5" />
    </Lienzo>
  )
}

function CadenaAlimentaria(p) {
  return (
    <Lienzo {...p}>
      {[44, 120, 196].map(x => <circle key={x} cx={x} cy="68" r="26" fill="#14532D" />)}
      {/* productor: la hoja */}
      <path d="M32 80Q32 54 58 56Q58 82 32 80Z" fill="#84CC16" />
      <path d="M34 78L55 59" stroke="#365314" strokeWidth="1.8" strokeLinecap="round" />
      {/* herbívoro: el conejo */}
      <ellipse cx="114" cy="54" rx="3.8" ry="11" fill="#E7E5E4" />
      <ellipse cx="126" cy="54" rx="3.8" ry="11" fill="#E7E5E4" />
      <ellipse cx="114" cy="54" rx="1.6" ry="7" fill="#F9A8D4" />
      <ellipse cx="126" cy="54" rx="1.6" ry="7" fill="#F9A8D4" />
      <circle cx="120" cy="74" r="12" fill="#E7E5E4" />
      <circle cx="115.5" cy="72" r="1.6" fill="#1C1917" />
      <circle cx="124.5" cy="72" r="1.6" fill="#1C1917" />
      <circle cx="120" cy="77" r="1.8" fill="#F472B6" />
      {/* carnívoro: el zorro */}
      <path d="M183 62L185 48L193 60Z" fill="#EA580C" />
      <path d="M209 62L207 48L199 60Z" fill="#EA580C" />
      <path d="M182 62Q196 56 210 62L196 88Z" fill="#F97316" />
      <path d="M186 68Q192 76 196 88Q200 76 206 68Q196 72 186 68Z" fill="#FFF7ED" />
      <circle cx="190.5" cy="67" r="1.7" fill="#1C1917" />
      <circle cx="201.5" cy="67" r="1.7" fill="#1C1917" />
      <circle cx="196" cy="86" r="2.2" fill="#1C1917" />
      <Flecha x1={73} y1={68} x2={91} y2={68} c="#A3E635" />
      <Flecha x1={149} y1={68} x2={167} y2={68} c="#A3E635" />
    </Lienzo>
  )
}

function Microscopio(p) {
  const puntos = [[96, 82], [132, 56], [104, 92], [146, 66], [92, 58], [124, 96], [150, 88]]
  return (
    <Lienzo {...p}>
      <circle cx="120" cy="67" r="56" fill="#F7FEE7" stroke="#1F2937" strokeWidth="6" />
      <ellipse cx="120" cy="68" rx="42" ry="34" fill="#D9F99D" stroke="#65A30D" strokeWidth="2" />
      <path d="M94 76Q102 70 94 64M98 84Q108 80 100 74" stroke="#84CC16" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="110" cy="64" r="13" fill="#A78BFA" />
      <circle cx="112" cy="62" r="4" fill="#6D28D9" />
      <g transform="rotate(-20 140 80)">
        <ellipse cx="140" cy="80" rx="11" ry="6" fill="#FB923C" />
        <path d="M132 80L135 77L138 83L141 77L144 83L147 80" stroke="#FFF7ED" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {puntos.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.8" fill="#65A30D" />)}
      <circle cx="140" cy="80" r="16" stroke="#EF4444" strokeWidth="2" />
      <path d="M140 60V65M140 95V100M120 80H125M155 80H160" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
    </Lienzo>
  )
}

// ── FÍSICA ─────────────────────────────────────────────────────────────────

function FuerzaNeta(p) {
  return (
    <Lienzo {...p}>
      <path d="M20 112H220" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 112l-6 7M50 112l-6 7M70 112l-6 7M90 112l-6 7M150 112l-6 7M170 112l-6 7M190 112l-6 7M210 112l-6 7" stroke="#334155" strokeWidth="1.5" />
      <rect x="96" y="66" width="48" height="46" rx="4" fill="#3B82F6" />
      <T x={120} y={95} s={15} c="#FFFFFF" fontStyle="italic">m</T>
      <Flecha x1={144} y1={89} x2={208} y2={89} c="#38BDF8" w={5} />
      <Flecha x1={96} y1={89} x2={58} y2={89} c="#F87171" w={5} />
      <Flecha x1={100} y1={46} x2={160} y2={46} c="#FBBF24" w={6} />
      <T x={130} y={34} s={12} c="#FBBF24">ΣF</T>
    </Lienzo>
  )
}

function Balanza(p) {
  // 3 cajas cerca del apoyo se equilibran con 1 caja tres veces más lejos.
  const caja = (x, y, c, luz) => <g key={x + '-' + y}><rect x={x} y={y} width="22" height="22" rx="3" fill={c} /><path d={`M${x} ${y + 7}H${x + 22}`} stroke={luz} strokeWidth="3" /><rect x={x + 8} y={y + 3} width="6" height="9" fill={luz} /></g>
  return (
    <Lienzo {...p}>
      <path d="M88 76L66 112H110Z" fill="#7C3AED" /><path d="M88 76L78 112H66Z" fill="#A78BFA" />
      <path d="M12 112H228" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <rect x="22" y="70" width="200" height="8" rx="4" fill="#7DD3FC" />
      <circle cx="88" cy="74" r="5" fill="#FFFFFF" />
      {caja(27, 48, '#B45309', '#FCD34D')}{caja(49, 48, '#B45309', '#FCD34D')}{caja(38, 26, '#B45309', '#FCD34D')}
      {caja(195, 48, '#B45309', '#FCD34D')}
      <path d="M49 92H82M94 92H206" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="5 4" />
      <path d="M49 86V98M206 86V98" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
      <T x={49} y={109} s={11} c="#FDE68A">1</T><T x={206} y={109} s={11} c="#FDE68A">3</T>
    </Lienzo>
  )
}

function Orbita(p) {
  const estrellas = [[30, 24], [60, 14], [210, 104], [222, 22], [160, 122], [24, 62], [96, 124], [200, 70]]
  return (
    <Lienzo {...p}>
      {estrellas.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="#F8FAFC" fillOpacity=".6" />)}
      <ellipse cx="120" cy="67" rx="60" ry="30" stroke="#7DD3FC" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="4 4" />
      <ellipse cx="120" cy="67" rx="96" ry="46" stroke="#7DD3FC" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="120" cy="67" r="16" fill="#FBBF24" />
      <circle cx="120" cy="67" r="21" fill="#FBBF24" fillOpacity=".18" />
      <path d="M72 76Q120 20 186 36" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" />
      <circle cx="68" cy="82" r="9" fill="#38BDF8" />
      <path d="M63 79Q68 76 72 80Q70 86 64 84Z" fill="#34D399" />
      <circle cx="193.5" cy="37.4" r="8" fill="#F87171" />
      <g transform="rotate(-18 130 38)">
        <rect x="122" y="34" width="8" height="5" fill="#3B82F6" />
        <rect x="126" y="31" width="8" height="10" rx="1.5" fill="#E2E8F0" />
        <rect x="134" y="34" width="8" height="5" fill="#3B82F6" />
      </g>
    </Lienzo>
  )
}

function CircuitoCerrado(p) {
  const fondo = '#141B2E'
  return (
    <Lienzo {...p}>
      <path d="M48 34H192V104H48Z" stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
      {/* pila */}
      <rect x="38" y="58" width="20" height="22" fill={fondo} />
      <path d="M36 62H60" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
      <path d="M41 72H55" stroke="#F8FAFC" strokeWidth="5" strokeLinecap="round" />
      <T x={30} y={60} s={10} c="#F8FAFC">+</T>
      {/* interruptor cerrado */}
      <rect x="98" y="30" width="32" height="8" fill={fondo} />
      <path d="M100 34H128" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="34" r="3" fill="#F8FAFC" />
      <circle cx="128" cy="34" r="3" fill="#F8FAFC" />
      {/* bombilla encendida */}
      <circle cx="192" cy="60" r="19" fill="#FBBF24" fillOpacity=".25" />
      <circle cx="192" cy="58" r="10" fill="#FDE68A" />
      <path d="M188 60L190 56L192 60L194 56L196 60" stroke="#B45309" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="187" y="67" width="10" height="7" rx="1.5" fill="#94A3B8" />
      {/* bombilla apagada: ¿se enciende? */}
      <circle cx="120" cy="100" r="10" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
      <rect x="115" y="108" width="10" height="7" rx="1.5" fill="#94A3B8" />
      <circle cx="146" cy="96" r="9" fill="#F472B6" />
      <T x={146} y={100} s={11} c="#FFFFFF">?</T>
    </Lienzo>
  )
}

// Rayo de Luz: el láser rebota en dos espejos a 45° hasta el sensor, con la
// normal y los dos ángulos iguales en el primer rebote.
function RayoDeLuz(p) {
  return (
    <Lienzo {...p}>
      {/* láser */}
      <rect x="18" y="30" width="30" height="20" rx="4" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
      <rect x="46" y="35" width="8" height="10" rx="2" fill="#475569" />
      {/* rayo */}
      <path d="M56 40H128V98H198" stroke="#F43F5E" strokeWidth="9" strokeOpacity=".3" strokeLinejoin="round" />
      <path d="M56 40H128V98H198" stroke="#F43F5E" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M56 40H128V98H198" stroke="#FFF1F2" strokeWidth="1.2" strokeLinejoin="round" />
      {/* espejos */}
      <path d="M116 28L140 52" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
      <path d="M116 110L140 86" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
      {/* normal y ángulos iguales */}
      <path d="M128 40L114 54" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M118 40A10 10 0 0 0 121 47M121 47A10 10 0 0 0 128 50" stroke="#FBBF24" strokeWidth="2" />
      {/* sensor encendido */}
      <circle cx="206" cy="98" r="15" fill="#4ADE80" fillOpacity=".2" />
      <circle cx="206" cy="98" r="10" fill="#0F172A" stroke="#4ADE80" strokeWidth="3" />
      <circle cx="206" cy="98" r="4.5" fill="#4ADE80" />
      <path d="M206 76v-5M224 80l4-4M228 98h5M224 116l4 4" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
    </Lienzo>
  )
}

// ── QUÍMICA ────────────────────────────────────────────────────────────────

function Atomo({ cx, cy, r, f }) {
  return <circle cx={cx} cy={cy} r={r} fill={f} stroke="#0F172A" strokeOpacity=".35" strokeWidth="1" />
}

function BalanzaEcuaciones(p) {
  const H = '#F8FAFC'
  const O = '#EF4444'
  return (
    <Lienzo {...p}>
      <path d="M24 108H216" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
      <path d="M120 108L110 124H130Z" fill="#10B981" />
      {/* 2 H₂ */}
      <Atomo cx={36} cy={52} r={7} f={H} /><Atomo cx={49} cy={52} r={7} f={H} />
      <Atomo cx={36} cy={82} r={7} f={H} /><Atomo cx={49} cy={82} r={7} f={H} />
      <T x={67} y={71} s={13} c="#A7F3D0">+</T>
      {/* O₂ */}
      <Atomo cx={84} cy={66} r={9} f={O} /><Atomo cx={100} cy={66} r={9} f={O} />
      <Flecha x1={116} y1={67} x2={140} y2={67} c="#A7F3D0" w={3.5} />
      {/* 2 H₂O */}
      <Atomo cx={160} cy={40} r={6} f={H} /><Atomo cx={184} cy={40} r={6} f={H} />
      <Atomo cx={172} cy={50} r={10} f={O} />
      <Atomo cx={184} cy={80} r={6} f={H} /><Atomo cx={208} cy={80} r={6} f={H} />
      <Atomo cx={196} cy={90} r={10} f={O} />
    </Lienzo>
  )
}

function EncuentraElemento(p) {
  // Silueta de la tabla: columnas altas a los lados y bloque central.
  const filas = [[0, 9], [0, 1, 4, 5, 6, 7, 8, 9], [0, 1, 4, 5, 6, 7, 8, 9], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]]
  const color = c => (c === 0 ? '#F87171' : c === 1 ? '#FB923C' : c <= 3 ? '#FBBF24' : c <= 7 ? '#34D399' : c === 8 ? '#38BDF8' : '#A78BFA')
  const X = c => 20 + c * 14
  const Y = r => 26 + r * 14
  return (
    <Lienzo {...p}>
      {filas.map((cols, r) => cols.map(c => (
        <rect key={`${r}${c}`} x={X(c)} y={Y(r)} width="12" height="12" rx="2.5" fill={color(c)} fillOpacity={r === 1 && c === 7 ? 1 : 0.55} />
      )))}
      <rect x={X(7) - 1.5} y={Y(1) - 1.5} width="15" height="15" rx="3.5" stroke="#FFFFFF" strokeWidth="2" />
      <path d={`M${X(7) + 13} ${Y(1) + 6}L168 60`} stroke="#FFFFFF" strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="3 3" />
      <rect x="168" y="40" width="54" height="66" rx="9" fill="#F8FAFC" />
      <T x={176} y={55} s={11} c="#475569" a="start">8</T>
      <T x={195} y={88} s={32} c="#EF4444">O</T>
      <rect x="180" y="95" width="30" height="4" rx="2" fill="#CBD5E1" />
    </Lienzo>
  )
}

function CambioEstado(p) {
  return (
    <Lienzo {...p}>
      <rect x="24" y="18" width="16" height="80" rx="8" fill="#F8FAFC" />
      <circle cx="32" cy="104" r="12" fill="#EF4444" />
      <rect x="28.5" y="44" width="7" height="60" rx="3.5" fill="#EF4444" />
      <path d="M44 32h6M44 48h6M44 64h6M44 80h6" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="62" y="54" width="32" height="32" rx="5" fill="#BAE6FD" stroke="#7DD3FC" strokeWidth="1.5" />
      <path d="M68 62L74 60M68 70L72 69" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <Flecha x1={100} y1={70} x2={118} y2={70} c="#94A3B8" w={2.5} />
      <path d="M140 50Q152 66 152 76Q152 88 140 88Q128 88 128 76Q128 66 140 50Z" fill="#38BDF8" />
      <path d="M134 78Q134 84 139 84" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
      <Flecha x1={160} y1={70} x2={178} y2={70} c="#94A3B8" w={2.5} />
      <path d="M186 82Q180 82 180 76Q180 70 186 70Q187 62 195 62Q201 58 207 64Q214 64 214 72Q220 74 218 80Q216 84 210 84Z" fill="#E2E8F0" />
      <path d="M192 56Q188 50 192 44Q196 38 192 32M204 54Q200 48 204 42Q208 36 204 30" stroke="#E2E8F0" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
    </Lienzo>
  )
}

function CadenaCarbono(p) {
  // Propan-2-ol: tres carbonos en fila y el –OH arriba, con el O en rojo.
  const cs = [[56, 'CH₃'], [120, 'CH'], [184, 'CH₃']]
  return (
    <Lienzo {...p}>
      <line x1="76" y1="83" x2="104" y2="83" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="136" y1="83" x2="164" y2="83" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="120" y1="68" x2="120" y2="48" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      {cs.map(([x, t]) => <T key={x} x={x} y={90} s={20}>{t}</T>)}
      <T x={120} y={40} s={20}><tspan fill="#F87171">O</tspan>H</T>
      <circle cx="96" cy="58" r="9" fill="#FBBF24" />
      <T x={96} y={62} s={11} c="#1E1B4B" w={900}>2</T>
      <T x={120} y={120} s={12} c="#CBD5E1">propan-2-ol</T>
    </Lienzo>
  )
}

function RecetaQuimica(p) {
  // La ecuación 2 H₂ + O₂ → 2 H₂O en fichas, con los coeficientes en ámbar.
  const fichas = [[42, '2', 'H₂', 62], [116, '', 'O₂', 46], [196, '2', 'H₂O', 68]]
  return (
    <Lienzo {...p}>
      {fichas.map(([cx, c, f, w]) => (
        <g key={f}>
          <rect x={cx - w / 2} y="44" width={w} height="40" rx="9" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <T x={cx} y={70} s={17}>{c && <tspan fill="#FBBF24">{c} </tspan>}{f}</T>
        </g>
      ))}
      <T x={83} y={70} s={18} c="#94A3B8">+</T>
      <T x={151} y={70} s={16} c="#94A3B8">→</T>
      <T x={196} y={106} s={14} c="#FBBF24">?</T>
      <T x={42} y={106} s={11} c="#CBD5E1">4 mol</T>
    </Lienzo>
  )
}

function BajoPresion(p) {
  // Antes y después: el émbolo baja (V ↓), la aguja del manómetro sube (P ↑)
  // y las partículas se apiñan. Ley de Boyle en una imagen.
  const pts = (x0, y0, w, h) => [[0.2, 0.3], [0.7, 0.2], [0.45, 0.6], [0.15, 0.8], [0.8, 0.7], [0.55, 0.15], [0.35, 0.9], [0.85, 0.45]]
    .map(([a, b], i) => <circle key={i} cx={x0 + a * w} cy={y0 + b * h} r="3.6" fill="#38BDF8" />)
  const cil = (x, tope, ang) => (
    <g>
      <path d={`M${x} 34V118H${x + 62}V34`} fill="#0F1C3A" stroke="#94A3B8" strokeWidth="2.5" />
      {pts(x + 6, tope + 10, 50, 112 - tope - 16)}
      <rect x={x + 2} y={tope} width="58" height="7" rx="2" fill="#64748B" />
      <rect x={x + 28} y="20" width="6" height={tope - 20} fill="#475569" />
      <circle cx={x + 52} cy="20" r="10" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2" />
      <line x1={x + 52} y1="20" x2={x + 52 + 7 * Math.cos(ang)} y2={20 + 7 * Math.sin(ang)} stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  )
  return (
    <Lienzo {...p}>
      {cil(22, 44, Math.PI * 0.9)}
      <Flecha x1={96} y1={76} x2={142} y2={76} c="#FBBF24" />
      {cil(156, 82, Math.PI * 1.8)}
    </Lienzo>
  )
}

function ConstruyeAtomo(p) {
  // Un átomo de carbono-12 montado (6 protones rojos y 6 neutrones grises,
  // electrones 2 + 4 en sus capas), su notación y los botones de − / +.
  const nucleo = Array.from({ length: 12 }, (_, i) => {
    const r = 4.6 * Math.sqrt(i + 0.5), a = i * 2.39996
    return [74 + r * Math.cos(a), 66 + r * Math.sin(a), i % 2 ? '#94A3B8' : '#EF4444']
  })
  const capa = (n, R, g) => Array.from({ length: n }, (_, j) => {
    const a = (j / n) * 2 * Math.PI + g
    return <circle key={`${R}${j}`} cx={74 + R * Math.cos(a)} cy={66 + R * Math.sin(a)} r="3.8" fill="#38BDF8" stroke="#0F172A" strokeWidth="1" />
  })
  return (
    <Lienzo {...p}>
      <circle cx="74" cy="66" r="28" stroke="#FFFFFF33" strokeWidth="1.5" />
      <circle cx="74" cy="66" r="46" stroke="#FFFFFF33" strokeWidth="1.5" />
      {[...nucleo].reverse().map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r="4.6" fill={c} stroke="#0F172A" strokeWidth="0.8" />)}
      {capa(2, 28, -Math.PI / 2)}
      {capa(4, 46, -Math.PI / 4)}
      <T x={150} y={44} s={11} c="#FCD34D">12</T>
      <T x={150} y={60} s={11} c="#FCD34D">6</T>
      <T x={174} y={60} s={30}>C</T>
      {[['#EF4444', 82], ['#94A3B8', 100], ['#38BDF8', 118]].map(([c, y]) => (
        <g key={y}>
          <circle cx="146" cy={y - 4} r="4.5" fill={c} />
          <rect x="158" y={y - 12} width="16" height="15" rx="4" fill="#334155" />
          <T x={166} y={y} s={11} c="#FFFFFF">−</T>
          <T x={188} y={y} s={12} c="#FFFFFF">6</T>
          <rect x="200" y={y - 12} width="16" height="15" rx="4" fill="#334155" />
          <T x={208} y={y} s={11} c="#FFFFFF">+</T>
        </g>
      ))}
    </Lienzo>
  )
}

function QueEnlace(p) {
  // Un trozo de tabla periódica: Na (metal, azul) y Cl (no metal, verde)
  // marcados, y el electrón que pasa de uno a otro.
  const celdas = [[44, 'Na', '#2563EB'], [74, 'Mg', '#2563EB'], [134, 'S', '#16A34A'], [164, 'Cl', '#16A34A'], [194, 'Ar', '#9333EA']]
  return (
    <Lienzo {...p}>
      {celdas.map(([x, sim, c]) => (
        <g key={sim}>
          <rect x={x - 13} y="62" width="26" height="26" rx="4" fill={c} stroke={sim === 'Na' || sim === 'Cl' ? '#FCD34D' : 'none'} strokeWidth="3" />
          <T x={x} y={80} s={11} c="#FFFFFF">{sim}</T>
        </g>
      ))}
      <path d="M48 56Q104 14 160 56" stroke="#FCD34D" strokeWidth="2.5" fill="none" strokeDasharray="4 4" />
      <circle cx="104" cy="35" r="6" fill="#FCD34D" />
      <T x={104} y={38.5} s={9} c="#422006">e⁻</T>
      <T x={44} y={110} s={12} c="#93C5FD">Na⁺</T>
      <T x={164} y={110} s={12} c="#86EFAC">Cl⁻</T>
    </Lienzo>
  )
}

function PreparaDisolucion(p) {
  // Tres vasos con distinto volumen y tono: el más oscuro es el más concentrado.
  const vasos = [[30, 70, 0.3], [96, 44, 0.85], [162, 84, 0.5]]
  return (
    <Lienzo {...p}>
      {vasos.map(([x, alto, a]) => (
        <g key={x}>
          <rect x={x + 3} y={118 - alto} width="44" height={alto} fill="#9333EA" fillOpacity={a} />
          <path d={`M${x} 22V116Q${x} 121 ${x + 5} 121H${x + 45}Q${x + 50} 121 ${x + 50} 116V22`} stroke="#CBD5E1" strokeWidth="2.5" fill="none" />
          <path d={`M${x + 38} 60H${x + 50}M${x + 38} 90H${x + 50}`} stroke="#64748B" strokeWidth="1.5" />
        </g>
      ))}
      <T x={121} y={16} s={13} c="#FDE68A">g/L</T>
    </Lienzo>
  )
}

function MedidorPh(p) {
  const cols = ['#E11D48', '#F97316', '#F59E0B', '#FACC15', '#A3E635', '#22C55E', '#14B8A6', '#06B6D4', '#3B82F6', '#6366F1', '#7C3AED', '#9333EA']
  return (
    <Lienzo {...p}>
      {/* tira de pH con el indicador universal */}
      {cols.map((c, i) => <rect key={c} x={20 + i * 16.5} y="92" width="16.5" height="20" fill={c} />)}
      <rect x="20" y="92" width="198" height="20" rx="3" stroke="#0F172A" strokeOpacity=".4" strokeWidth="1.5" />
      <T x={22} y={124} s={10} c="#94A3B8" a="start">0</T>
      <T x={119} y={124} s={10} c="#94A3B8">7</T>
      <T x={216} y={124} s={10} c="#94A3B8" a="end">14</T>
      {/* marca colocada en el ácido */}
      <rect x="51" y="86" width="10" height="32" rx="3" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
      {/* tubo con zumo de limón, teñido */}
      <path d="M44 14h24" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <path d="M47 16v52a9 9 0 0 0 18 0V16" fill="#FFFFFF" fillOpacity=".08" stroke="#CBD5E1" strokeWidth="2.5" />
      <path d="M49 38v30a7 7 0 0 0 14 0V38Z" fill="#F97316" />
      <path d="M53 44v20" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      {/* limón */}
      <ellipse cx="102" cy="52" rx="22" ry="16" fill="#FACC15" />
      <path d="M80 52l-6-2M124 52l6-2" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />
      <path d="M92 46q6-4 12 0" stroke="#FEF9C3" strokeWidth="2" strokeLinecap="round" />
      {/* frasco de lejía, al otro extremo */}
      <rect x="166" y="34" width="34" height="44" rx="7" fill="#E0E7FF" />
      <rect x="176" y="24" width="14" height="12" rx="3" fill="#7C3AED" />
      <rect x="171" y="48" width="24" height="16" rx="3" fill="#7C3AED" fillOpacity=".7" />
      <Flecha x1={102} y1={72} x2={60} y2={86} c="#FDE68A" w={2.5} />
    </Lienzo>
  )
}

function ElTiempo(p) {
  // Sol, nube con tormenta y el triángulo del aviso.
  const rayos = Array.from({ length: 10 }, (_, i) => `M${(76 + 34 * Math.cos(i * Math.PI / 5)).toFixed(1)} ${(46 + 34 * Math.sin(i * Math.PI / 5)).toFixed(1)}L${(76 + 42 * Math.cos(i * Math.PI / 5)).toFixed(1)} ${(46 + 42 * Math.sin(i * Math.PI / 5)).toFixed(1)}`).join('')
  return (
    <Lienzo {...p}>
      <path d={rayos} stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
      <circle cx="76" cy="46" r="26" fill="#FBBF24" /><circle cx="70" cy="40" r="15" fill="#FDE68A" fillOpacity=".55" />
      <path d="M66 92a21 21 0 0 1-2-42 31 31 0 0 1 58-9 25 25 0 0 1 33 12 20 20 0 0 1-1 39Z" fill="#E2E8F0" />
      <path d="M66 92a21 21 0 0 1-19-14q26 6 58 0t67-8a20 20 0 0 1-18 22Z" fill="#94A3B8" />
      <path d="M68 100l-6 16M90 100l-6 16M140 100l-6 16" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
      <path d="M118 84L102 108H114L108 128L130 102H117L126 84Z" fill="#FACC15" stroke="#141b2e" strokeWidth="2" strokeLinejoin="round" />
      <path d="M200 58L228 106Q230 112 224 112H176Q170 112 172 106Z" fill="#F97316" stroke="#FED7AA" strokeWidth="3" strokeLinejoin="round" />
      <path d="M200 76V92" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" /><circle cx="200" cy="102" r="3.5" fill="#FFFFFF" />
    </Lienzo>
  )
}

function Engranajes(p) {
  const rueda = (cx, cy, r, z, c) => {
    let d = ''
    for (let i = 0; i < z; i++) {
      const a = (i * 2 * Math.PI) / z, st = (2 * Math.PI) / z
      for (const [rr, aa] of [[r - 4, a], [r + 4, a + st * 0.18], [r + 4, a + st * 0.48], [r - 4, a + st * 0.66]]) d += (d ? 'L' : 'M') + (cx + rr * Math.cos(aa)).toFixed(1) + ' ' + (cy + rr * Math.sin(aa)).toFixed(1)
    }
    return <g><path d={d + 'Z'} fill={c} fillOpacity=".3" stroke={c} strokeWidth="2.5" strokeLinejoin="round" /><circle cx={cx} cy={cy} r="5" fill="#0F172A" stroke={c} strokeWidth="2" /></g>
  }
  return (
    <Lienzo {...p}>
      {rueda(62, 70, 34, 16, '#94A3B8')}
      {rueda(122, 46, 22, 10, '#60A5FA')}
      {rueda(177, 74, 36, 16, '#FACC15')}
      <path d="M40 30A34 34 0 0 1 84 30" stroke="#F8FAFC" strokeWidth="2.5" fill="none" />
      <path d="M84 30l-7 -1l3 6Z" fill="#F8FAFC" />
      <T x={177} y={28} s={14} c="#FACC15">?</T>
    </Lienzo>
  )
}

function LeeLaEtiqueta(p) {
  return (
    <Lienzo {...p}>
      {/* envase */}
      <rect x="22" y="22" width="62" height="92" rx="10" fill="#EF4444" />
      <rect x="22" y="22" width="62" height="18" rx="9" fill="#B91C1C" />
      <circle cx="53" cy="70" r="16" fill="#FEF2F2" fillOpacity=".9" />
      {/* etiqueta */}
      <rect x="104" y="16" width="112" height="104" rx="6" fill="#F8FAFC" />
      <rect x="112" y="26" width="64" height="6" rx="2" fill="#0F172A" />
      <path d="M112 38H208" stroke="#0F172A" strokeWidth="2.5" />
      {[48, 60, 72, 84, 96, 108].map((y, i) => (
        <g key={y}>
          {i === 2 && <rect x="108" y={y - 7} width="104" height="11" rx="2" fill="#FDE047" />}
          <rect x="112" y={y - 3} width={i % 2 ? 44 : 58} height="4" rx="2" fill="#475569" />
          <rect x={186} y={y - 3} width="22" height="4" rx="2" fill="#0F172A" />
        </g>
      ))}
      {/* terrones */}
      {[[36, 120], [50, 120], [64, 120]].map(([x, y]) => <rect key={x} x={x} y={y - 6} width="11" height="11" rx="2" fill="#F8FAFC" stroke="#CBD5E1" />)}
    </Lienzo>
  )
}

function FlotaHunde(p) {
  return (
    <Lienzo {...p}>
      <rect x="62" y="64" width="116" height="62" fill="#3B82F6" fillOpacity=".4" />
      <rect x="84" y="46" width="34" height="26" rx="3" fill="#C08A55" />
      <circle cx="148" cy="108" r="12" fill="#94A3B8" />
      <rect x="62" y="64" width="116" height="62" fill="#3B82F6" fillOpacity=".25" />
      <path d="M62 64H178" stroke="#60A5FA" strokeWidth="2.5" />
      <path d="M60 30V124Q60 130 66 130H174Q180 130 180 124V30" stroke="#CBD5E1" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <path d="M148 24V70" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M148 78l-5 -8h10Z" fill="#F8FAFC" />
      <T x={204} y={52} s={13} c="#86EFAC">↑</T>
      <T x={204} y={112} s={13} c="#FCA5A5">↓</T>
    </Lienzo>
  )
}

function ClaveDicotomica(p) {
  // La clave como árbol: una pregunta que se abre en dos, y otra debajo.
  return (
    <Lienzo {...p}>
      <rect x="92" y="10" width="56" height="24" rx="8" fill="#22C55E" />
      <T x={120} y={27} s={13} c="#052E16">?</T>
      <path d="M120 34V44M120 44H70V58M120 44H170V58" stroke="#86EFAC" strokeWidth="2.5" fill="none" />
      <rect x="44" y="58" width="52" height="24" rx="8" fill="#14532D" stroke="#86EFAC" strokeWidth="2" />
      <T x={70} y={75} s={12} c="#BBF7D0">?</T>
      <rect x="144" y="58" width="52" height="24" rx="12" fill="#FACC15" />
      <T x={170} y={75} s={11} c="#422006">✓</T>
      <path d="M70 82V92M70 92H38V104M70 92H102V104" stroke="#86EFAC" strokeWidth="2.5" fill="none" />
      <rect x="16" y="104" width="44" height="22" rx="11" fill="#38BDF8" />
      <rect x="80" y="104" width="44" height="22" rx="11" fill="#F472B6" />
      <circle cx="214" cy="104" r="16" fill="none" stroke="#F8FAFC" strokeWidth="3" />
      <path d="M226 116L236 126" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
    </Lienzo>
  )
}

function ElLaboratorio(p) {
  // Filtrar (el embudo se queda la arena) y calentar (matraz sobre el mechero).
  return (
    <Lienzo {...p}>
      <path d="M8 124H232" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <path d="M36 14H112L80 58V72H68V58Z" fill="#E0F2FE" fillOpacity=".16" stroke="#E2E8F0" strokeWidth="3" strokeLinejoin="round" />
      <path d="M45 24H103L77 58H71Z" fill="#38BDF8" /><path d="M58 41H90L77 58H71Z" fill="#D6A860" />
      <circle cx="66" cy="37" r="2.5" fill="#D6A860" /><circle cx="80" cy="35" r="2.5" fill="#D6A860" />
      <path d="M74 76c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10Z" fill="#38BDF8" />
      <path d="M48 104H100V118Q100 122 96 122H52Q48 122 48 118Z" fill="#38BDF8" />
      <path d="M46 88V116Q46 122 52 122H96Q102 122 102 116V88" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M150 90H214M156 90L148 123M208 90L216 123" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M182 92C194 102 197 109 193 116C190 122 174 122 171 116C167 109 174 104 182 92Z" fill="#F97316" /><path d="M182 104C187 109 188 112 186 116C184 119 180 119 178 116C176 112 178 109 182 104Z" fill="#FDE047" />
      <path d="M163 66H201L209 82Q211 87 206 87H158Q153 87 155 82Z" fill="#A855F7" />
      <path d="M174 22H190M176 22V44L155 82Q153 88 159 88H205Q211 88 209 82L188 44V22" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="176" cy="76" r="3.5" fill="#E9D5FF" /><circle cx="188" cy="72" r="2.5" fill="#E9D5FF" /><circle cx="182" cy="56" r="2.5" fill="#A855F7" />
      <path d="M176 14q-5-5 0-10M188 14q5-5 0-10" stroke="#CBD5E1" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </Lienzo>
  )
}

function PlacasMovimiento(p) {
  // Corte de un borde de subducción: la oceánica se hunde bajo la continental
  // y sale un volcán; las flechas, hacia el choque.
  return (
    <Lienzo {...p}>
      <rect x="10" y="98" width="220" height="30" rx="4" fill="#9A3412" />
      <path d="M14 40H112L104 64H14Z" fill="#1D4ED8" fillOpacity=".45" />
      <path d="M14 64H104Q130 70 168 122L152 128Q120 86 96 80H14Z" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M108 50L122 30H226V92H170Q140 74 108 62Z" fill="#A16207" stroke="#FCD34D" strokeWidth="1.5" />
      <path d="M150 30L168 12H180L198 30Z" fill="#78716C" />
      <path d="M169 13L174 5L179 13Z" fill="#EF4444" />
      <path d="M154 112Q166 70 174 32" stroke="#F97316" strokeWidth="4" strokeDasharray="2 5" strokeLinecap="round" fill="none" />
      <Flecha x1={30} y1={24} x2={74} y2={24} c="#FFFFFF" />
      <Flecha x1={228} y1={18} x2={204} y2={18} c="#FFFFFF" />
    </Lienzo>
  )
}

function Brote(p) {
  // Un virus en primer plano, otro detrás y el escudo de las defensas.
  const virus = (x, y, r, c, luz, n) => (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2, u = Math.cos(a), v = Math.sin(a)
        return <g key={i}><path d={`M${x + u * r * 0.9} ${y + v * r * 0.9}L${x + u * r * 1.28} ${y + v * r * 1.28}`} stroke={c} strokeWidth={r * 0.13} /><circle cx={x + u * r * 1.34} cy={y + v * r * 1.34} r={r * 0.15} fill={luz} /></g>
      })}
      <circle cx={x} cy={y} r={r} fill={c} />
      <path d={`M${x - r * 0.7} ${y - r * 0.15}A${r * 0.75} ${r * 0.75} 0 0 1 ${x + r * 0.1} ${y - r * 0.72}`} stroke={luz} strokeWidth={r * 0.16} strokeLinecap="round" fill="none" />
      <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.2} fill={luz} fillOpacity=".55" /><circle cx={x - r * 0.35} cy={y + r * 0.35} r={r * 0.12} fill={luz} fillOpacity=".55" /><circle cx={x + r * 0.45} cy={y - r * 0.25} r={r * 0.12} fill={luz} fillOpacity=".55" />
    </g>
  )
  return (
    <Lienzo {...p}>
      {virus(134, 26, 11, '#7E22CE', '#C084FC', 9)}
      {virus(20, 118, 9, '#7E22CE', '#C084FC', 9)}
      {virus(72, 68, 36, '#DB2777', '#F9A8D4', 12)}
      <path d="M184 24C198 34 210 37 222 37C224 76 212 102 184 117C156 102 144 76 146 37C158 37 170 34 184 24Z" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="4" strokeLinejoin="round" />
      <path d="M184 24C198 34 210 37 222 37C224 76 212 102 184 117Z" fill="#0369A1" fillOpacity=".55" />
      <path d="M184 50V90M164 70H204" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" />
    </Lienzo>
  )
}

function ArbolVida(p) {
  // Un árbol evolutivo de cuatro especies con el antepasado común marcado.
  const X = [48, 96, 144, 192]
  return (
    <Lienzo {...p}>
      <path d="M72 70L48 40M72 70L96 40" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
      <path d="M96 92L72 70M96 92L144 40M120 112L96 92M120 112L192 40M120 112V126" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="72" cy="70" r="6" fill="#4ADE80" />
      {X.map((x, i) => <circle key={x} cx={x} cy="30" r="11" fill={['#38BDF8', '#FBBF24', '#F472B6', '#A78BFA'][i]} />)}
    </Lienzo>
  )
}

function CicloRocas(p) {
  // Las tres rocas en círculo con flechas: el ciclo.
  const nodos = [[120, 26, '#F97316'], [190, 92, '#EAB308'], [50, 92, '#A78BFA']]
  return (
    <Lienzo {...p}>
      <path d="M140 30 Q182 44 188 72" stroke="#94A3B8" strokeWidth="3" fill="none" />
      <path d="M184 66l5 9l4 -10Z" fill="#94A3B8" />
      <path d="M170 104 Q120 128 70 104" stroke="#94A3B8" strokeWidth="3" fill="none" />
      <path d="M76 98l-9 5l9 6Z" fill="#94A3B8" />
      <path d="M52 72 Q58 42 100 28" stroke="#94A3B8" strokeWidth="3" fill="none" />
      <path d="M94 23l9 4l-8 6Z" fill="#94A3B8" />
      {nodos.map(([x, y, c]) => (
        <path key={x} d={`M${x - 22} ${y + 6}L${x - 14} ${y - 10}L${x + 4} ${y - 14}L${x + 20} ${y - 4}L${x + 22} ${y + 10}L${x - 6} ${y + 14}Z`} fill={c} stroke="#0F172A" strokeOpacity=".5" strokeWidth="2" />
      ))}
      <ellipse cx="120" cy="92" rx="18" ry="8" fill="#EF4444" fillOpacity=".7" />
    </Lienzo>
  )
}

function NewtonAccion(p) {
  // La caja sobre un plano inclinado con el peso y la normal.
  return (
    <Lienzo {...p}>
      <polygon points="30,120 210,120 210,30" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
      <g transform="rotate(-26.6 120 70)">
        <rect x="100" y="52" width="40" height="34" rx="4" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
      </g>
      <Flecha x1={120} y1={70} x2={120} y2={118} c="#A78BFA" />
      <Flecha x1={120} y1={70} x2={100} y2={30} c="#38BDF8" />
      <Flecha x1={120} y1={70} x2={84} y2={88} c="#4ADE80" />
      <path d="M62 120A32 32 0 0 0 59 106" stroke="#A78BFA" strokeWidth="2.5" fill="none" />
      <T x={78} y={114} s={11} c="#C4B5FD">α</T>
      <T x={128} y={128} s={11} c="#C4B5FD">P</T>
      <T x={92} y={26} s={11} c="#7DD3FC">N</T>
    </Lienzo>
  )
}

function Termometro(p) {
  // El termómetro de dos escalas (°C y K) y un vaso frío y otro caliente.
  return (
    <Lienzo {...p}>
      <rect x="104" y="12" width="20" height="96" rx="10" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
      <rect x="109" y="52" width="10" height="58" fill="#EF4444" />
      <circle cx="114" cy="114" r="14" fill="#EF4444" stroke="#64748B" strokeWidth="2" />
      <path d="M86 30H100M86 78H100M128 30H142M128 78H142" stroke="#94A3B8" strokeWidth="2" />
      <T x={72} y={34} s={11} c="#CBD5E1">100°</T>
      <T x={72} y={82} s={11} c="#CBD5E1">0°</T>
      <T x={160} y={34} s={11} c="#CBD5E1">373 K</T>
      <T x={160} y={82} s={11} c="#CBD5E1">273 K</T>
      <path d="M20 80V118Q20 122 24 122H52Q56 122 56 118V80" stroke="#CBD5E1" strokeWidth="2.5" fill="none" />
      <rect x="23" y="96" width="30" height="24" fill="#3B82F6" opacity=".85" />
      <path d="M184 80V118Q184 122 188 122H216Q220 122 220 118V80" stroke="#CBD5E1" strokeWidth="2.5" fill="none" />
      <rect x="187" y="92" width="30" height="28" fill="#EF4444" opacity=".85" />
    </Lienzo>
  )
}

function CadenaEnergia(p) {
  // Tres formas de energía encadenadas: química → eléctrica → luminosa.
  const fichas = [[44, '#4ADE80'], [120, '#FACC15'], [196, '#FDE68A']]
  return (
    <Lienzo {...p}>
      {fichas.map(([x, c], i) => (
        <g key={x}>
          <rect x={x - 28} y="44" width="56" height="48" rx="12" fill={c} fillOpacity=".22" stroke={c} strokeWidth="2.5" />
          {i < 2 && <path d={`M${x + 32} 68h12`} stroke="#94A3B8" strokeWidth="3" />}
          {i < 2 && <path d={`M${x + 44} 62l8 6l-8 6Z`} fill="#94A3B8" />}
        </g>
      ))}
      <rect x="28" y="58" width="32" height="20" rx="3" fill="#4ADE80" />
      <rect x="60" y="63" width="4" height="10" fill="#4ADE80" />
      <path d="M124 52l-12 18h10l-6 16l14 -20h-10Z" fill="#FACC15" />
      <circle cx="196" cy="64" r="11" fill="#FDE68A" />
      <rect x="191" y="75" width="10" height="8" rx="2" fill="#94A3B8" />
      <path d="M182 104q14 10 28 0" stroke="#F97316" strokeWidth="2.5" fill="none" strokeDasharray="3 3" />
    </Lienzo>
  )
}

function NombraCompuesto(p) {
  // El cruce de valencias: Fe³⁺ y O²⁻ se intercambian los números.
  return (
    <Lienzo {...p}>
      <T x={62} y={46} s={26} c="#7DD3FC">Fe</T>
      <T x={84} y={30} s={13} c="#7DD3FC">3+</T>
      <T x={158} y={46} s={26} c="#F9A8D4">O</T>
      <T x={176} y={30} s={13} c="#F9A8D4">2−</T>
      <path d="M90 36L150 84M150 36L90 84" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      <T x={84} y={116} s={30} c="#4ADE80">Fe</T>
      <T x={112} y={124} s={15} c="#4ADE80">2</T>
      <T x={136} y={116} s={30} c="#4ADE80">O</T>
      <T x={158} y={124} s={15} c="#4ADE80">3</T>
    </Lienzo>
  )
}

function LeeElMovimiento(p) {
  // Una gráfica x-t de tres tramos: sube, plano, baja.
  return (
    <Lienzo {...p}>
      <path d="M30 116V16M30 116H214" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
      <path d="M30 104L86 44" stroke="#60A5FA" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M86 44H142" stroke="#F472B6" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M142 44L206 92" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M30 104H86V44" stroke="#4ADE80" strokeWidth="2" strokeDasharray="4 3" fill="none" />
      <T x={58} y={30} s={13} c="#60A5FA">A</T>
      <T x={114} y={34} s={13} c="#F472B6">B</T>
      <T x={182} y={56} s={13} c="#FBBF24">C</T>
    </Lienzo>
  )
}

export const ARTE_CIENCIAS = {
  genetica: Genetica,
  'rayos-x': RayosX,
  'ojo-y-oido': OjoOido,
  'cadena-alimentaria': CadenaAlimentaria,
  microscopio: Microscopio,
  'fuerza-neta': FuerzaNeta,
  balanza: Balanza,
  orbita: Orbita,
  'el-tiempo': ElTiempo,
  'ciclo-rocas': CicloRocas,
  'arbol-vida': ArbolVida,
  brote: Brote,
  'placas-movimiento': PlacasMovimiento,
  engranajes: Engranajes,
  'lee-el-movimiento': LeeElMovimiento,
  'cadena-energia': CadenaEnergia,
  termometro: Termometro,
  'newton-accion': NewtonAccion,
  'flota-o-se-hunde': FlotaHunde,
  'lee-la-etiqueta': LeeLaEtiqueta,
  'clave-dicotomica': ClaveDicotomica,
  'circuito-cerrado': CircuitoCerrado,
  'rayo-de-luz': RayoDeLuz,
  'balanza-ecuaciones': BalanzaEcuaciones,
  'encuentra-elemento': EncuentraElemento,
  'cambio-estado': CambioEstado,
  'medidor-ph': MedidorPh,
  'prepara-disolucion': PreparaDisolucion,
  'bajo-presion': BajoPresion,
  'construye-atomo': ConstruyeAtomo,
  'que-enlace': QueEnlace,
  'receta-quimica': RecetaQuimica,
  'cadena-carbono': CadenaCarbono,
  'nombra-compuesto': NombraCompuesto,
  'el-laboratorio': ElLaboratorio,
}
