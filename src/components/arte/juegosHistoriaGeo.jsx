// Arte de los juegos de historia (pergamino/ámbar) y geografía (verde
// azulado). Cada dibujo enseña la mecánica real del juego.
import { Lienzo, T, Punta } from './base'

// ── HISTORIA ───────────────────────────────────────────────────────────────

function TuthorTime(p) {
  return (
    <Lienzo {...p}>
      <circle cx="100" cy="68" r="54" stroke="#F59E0B" strokeOpacity=".14" strokeWidth="8" />
      <circle cx="100" cy="68" r="44" stroke="#F59E0B" strokeOpacity=".2" strokeWidth="3" />
      <path d="M106 18Q160 12 156 86" stroke="#B45309" strokeWidth="3" strokeDasharray="1 5" strokeLinecap="round" />
      <circle cx="100" cy="18" r="6" stroke="#B45309" strokeWidth="3" />
      <rect x="95" y="23" width="10" height="9" rx="2" fill="#B45309" />
      <circle cx="100" cy="68" r="36" fill="#B45309" />
      <circle cx="100" cy="68" r="30" fill="#FEF3C7" />
      <path d="M100 42v6M126 68h-6M100 94v-6M74 68h6" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 68L100 46" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 68L84.4 59" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="100" cy="68" r="3" fill="#78350F" />
      <rect x="146" y="76" width="72" height="32" rx="8" fill="#F59E0B" />
      <circle cx="156" cy="92" r="3.5" fill="#FEF3C7" />
      <T x={189} y={98} s={18} c="#78350F">1492</T>
    </Lienzo>
  )
}

function Tarjeta({ x, y }) {
  return (
    <g>
      <rect x={x} y={y} width="40" height="28" rx="5" fill="#FEF3C7" />
      <rect x={x + 6} y={y + 8} width="28" height="4" rx="2" fill="#D97706" />
      <rect x={x + 6} y={y + 16} width="20" height="4" rx="2" fill="#FCD34D" />
    </g>
  )
}

function LineaTemporal(p) {
  return (
    <Lienzo {...p}>
      <path d="M44 72V77M92 91V96M188 91V96" stroke="#B45309" strokeWidth="2" />
      <path d="M140 72V77" stroke="#FDE68A" strokeWidth="2" strokeDasharray="2 2" />
      <path d="M18 84H214" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
      <Punta x={220} y={84} ang={0} c="#B45309" w={4} />
      {[44, 92, 140, 188].map(x => <circle key={x} cx={x} cy="84" r="7" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" />)}
      <Tarjeta x={24} y={44} />
      <Tarjeta x={72} y={96} />
      <Tarjeta x={168} y={96} />
      <rect x="120" y="44" width="40" height="28" rx="5" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="4 3" />
      <g transform="rotate(12 146 28)">
        <rect x="129" y="17" width="40" height="28" rx="5" fill="#000000" fillOpacity=".25" />
        <rect x="126" y="14" width="40" height="28" rx="5" fill="#FDE68A" />
        <rect x="132" y="22" width="28" height="4" rx="2" fill="#B45309" />
        <rect x="132" y="30" width="20" height="4" rx="2" fill="#F59E0B" />
      </g>
    </Lienzo>
  )
}

function QuienEsQuien(p) {
  return (
    <Lienzo {...p}>
      <ellipse cx="92" cy="66" rx="40" ry="50" fill="#B45309" />
      <ellipse cx="92" cy="66" rx="33" ry="43" fill="#FEF3C7" />
      <circle cx="92" cy="54" r="13" fill="#78350F" />
      <path d="M72 100Q72 80 92 78Q112 80 112 100Q102 106 92 106Q82 106 72 100Z" fill="#78350F" />
      <T x={92} y={60} s={18} c="#FEF3C7">?</T>
      <g transform="rotate(5 179 39)">
        <rect x="146" y="26" width="66" height="26" rx="6" fill="#FEF3C7" />
        <circle cx="157" cy="39" r="7" fill="#F59E0B" />
        <T x={157} y={42.5} s={9} c="#FFFFFF">1</T>
        <rect x="168" y="33" width="36" height="4" rx="2" fill="#D97706" />
        <rect x="168" y="41" width="26" height="4" rx="2" fill="#FCD34D" />
      </g>
      <g transform="rotate(-4 175 75)">
        <rect x="142" y="62" width="66" height="26" rx="6" fill="#FDE68A" />
        <circle cx="153" cy="75" r="7" fill="#B45309" />
        <T x={153} y={78.5} s={9} c="#FFFFFF">2</T>
        <rect x="164" y="69" width="36" height="4" rx="2" fill="#B45309" />
        <rect x="164" y="77" width="26" height="4" rx="2" fill="#F59E0B" />
      </g>
      <circle cx="196" cy="102" r="11" fill="#F59E0B" fillOpacity=".12" stroke="#F59E0B" strokeWidth="3.5" />
      <path d="M204 110L214 120" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
    </Lienzo>
  )
}

// Escape room: el códice abierto con una página arrancada, la llave y el cofre con candado
function CodiceRobado(p) {
  return (
    <Lienzo {...p}>
      <path d="M58 30Q88 22 118 32L118 112Q88 102 58 110Z" fill="#F1E2BD" />
      <path d="M182 30Q152 22 122 32L122 112Q152 102 182 110Z" fill="#E6D3A3" />
      <path d="M118 32L122 32L122 112L118 112Z" fill="#8A6424" />
      <path d="M54 34L58 30L58 110L54 114Q88 106 120 116Q152 106 186 114L182 110L182 30L186 34L186 118Q152 110 120 120Q88 110 54 118Z" fill="#7C4A23" />
      {[44, 54, 64, 74, 84].map(y => <path key={y} d={`M68 ${y - 2}Q88 ${y - 6} 108 ${y}`} stroke="#B9A57A" strokeWidth="3" strokeLinecap="round" />)}
      <path d="M134 40L142 48L132 58L144 68L134 80L146 92L136 104" stroke="#B45309" strokeWidth="2.5" strokeDasharray="3 4" strokeLinecap="round" />
      <text x="158" y="80" fontSize="34" fontWeight="900" fill="#B45309" fillOpacity=".55" textAnchor="middle" fontFamily="serif">?</text>
      <circle cx="30" cy="96" r="9" stroke="#F59E0B" strokeWidth="5" />
      <path d="M38 92L54 84M48 87L51 93M52 85L55 91" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
      <rect x="194" y="84" width="36" height="28" rx="4" fill="#7C4A23" />
      <rect x="194" y="80" width="36" height="10" rx="4" fill="#92582C" />
      <path d="M205 80V72A7 7 0 0 1 219 72V80" stroke="#9CA3AF" strokeWidth="4" />
      <rect x="203" y="86" width="18" height="14" rx="3" fill="#FACC15" />
      <circle cx="212" cy="93" r="2.6" fill="#78350F" />
    </Lienzo>
  )
}

// Escape room de Navidad: el taller de noche, nevado y con la ventana
// encendida, y el regalo atrapado en un bloque de hielo
function TallerCongelado(p) {
  const copos = [[14, 18], [44, 10], [150, 14], [196, 44], [228, 70], [136, 40], [22, 52], [232, 20], [178, 24], [64, 20]]
  return (
    <Lienzo {...p}>
      <path d="M218 12A12 12 0 1 0 230 30A10 10 0 0 1 218 12Z" fill="#FEF3C7" />
      {copos.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={k % 3 ? 1.6 : 2.4} fill="#FFFFFF" opacity={k % 2 ? 0.7 : 1} />)}
      {/* abeto nevado */}
      <path d="M18 112L6 112L18 92L10 92L20 74L14 74L24 58L34 74L28 74L38 92L30 92L42 112L30 112Z" fill="#166534" />
      <path d="M24 58L29 66L19 66Z M20 74L28 74L31 79L17 79Z M18 92L30 92L33 97L15 97Z" fill="#F8FAFC" />
      <rect x="21" y="112" width="6" height="6" fill="#78350F" />
      {/* taller */}
      <rect x="52" y="62" width="86" height="56" fill="#9A3412" />
      {[72, 82, 92, 102, 112].map(y => <path key={y} d={`M52 ${y}H138`} stroke="#7C2D12" strokeWidth="1.5" />)}
      <rect x="118" y="30" width="12" height="24" fill="#7C2D12" />
      <rect x="116" y="26" width="16" height="6" rx="3" fill="#F8FAFC" />
      <path d="M44 66L95 30L146 66Z" fill="#7F1D1D" />
      <path d="M40 68L95 26L150 68Q146 75 139 71Q132 77 124 71Q116 77 108 71Q100 77 92 71Q84 77 76 71Q68 77 60 71Q52 77 46 71Q42 73 40 68Z" fill="#F8FAFC" />
      {[54, 66, 82, 98, 112, 128, 140].map((x, k) => <path key={x} d={`M${x} 72L${x + 2} ${80 + (k % 3) * 3}L${x + 4} 72Z`} fill="#BAE6FD" />)}
      <circle cx="74" cy="91" r="17" fill="#FDE68A" opacity=".25" />
      <rect x="62" y="80" width="24" height="22" rx="2" fill="#FCD34D" stroke="#78350F" strokeWidth="2.5" />
      <path d="M74 80V102M62 91H86" stroke="#78350F" strokeWidth="2" />
      <path d="M62 80Q74 76 86 80" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 118V94A10 10 0 0 1 120 94V118Z" fill="#14532D" />
      <circle cx="110" cy="98" r="5.5" stroke="#16A34A" strokeWidth="3" />
      <path d="M107 104L110 101L113 104Z" fill="#DC2626" />
      <circle cx="116" cy="108" r="1.4" fill="#FACC15" />
      {/* regalo congelado */}
      <rect x="164" y="78" width="38" height="34" rx="2" fill="#DC2626" />
      <rect x="180" y="78" width="6" height="34" fill="#FACC15" />
      <rect x="164" y="92" width="38" height="6" fill="#FACC15" />
      <path d="M183 78C172 66 166 72 174 78ZM183 78C194 66 200 72 192 78Z" fill="#FACC15" />
      <rect x="154" y="58" width="58" height="60" rx="7" fill="#7DD3FC" fillOpacity=".38" stroke="#E0F2FE" strokeWidth="2.5" />
      <path d="M160 66L172 62M160 74L182 64M204 102L208 92M196 112L208 100" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
      <path d="M152 61Q158 52 168 56Q176 50 186 55Q196 50 204 56Q212 54 214 61Q200 64 183 62Q166 64 152 61Z" fill="#F8FAFC" />
      {/* nieve del suelo */}
      <path d="M0 122Q40 110 82 116Q130 122 168 114Q206 108 240 116V135H0Z" fill="#E0F2FE" />
      <path d="M0 128Q60 120 120 126T240 124V135H0Z" fill="#F8FAFC" />
    </Lienzo>
  )
}

function Portadas(p) {
  return (
    <Lienzo {...p}>
      <rect x="52" y="14" width="110" height="110" rx="4" fill="#F5F5F4" />
      <rect x="60" y="22" width="94" height="12" fill="#1C1917" />
      <rect x="60" y="40" width="94" height="8" fill="#44403C" />
      <rect x="60" y="51" width="70" height="8" fill="#44403C" />
      <rect x="60" y="64" width="40" height="34" fill="#D6D3D1" />
      <path d="M60 98L74 80L84 90L92 82L100 98Z" fill="#A8A29E" />
      <circle cx="90" cy="72" r="3.5" fill="#A8A29E" />
      {[[106, 64, 48], [106, 72, 42], [106, 80, 48], [106, 88, 36], [60, 104, 94], [60, 112, 76]].map(([x, y, w]) => (
        <rect key={`${x}${y}`} x={x} y={y} width={w} height="4" rx="2" fill="#A8A29E" />
      ))}
      <circle cx="190" cy="46" r="16" fill="#10B981" />
      <path d="M182 46L188 52L198 40" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="190" cy="90" r="16" fill="#DC2626" />
      <path d="M184 84L196 96M196 84L184 96" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
    </Lienzo>
  )
}

function EpocasHistoricas(p) {
  return (
    <Lienzo {...p}>
      <rect x="74" y="16" width="96" height="104" rx="4" fill="#D6D3D1" transform="rotate(9 122 68)" />
      <g transform="rotate(-5 110 68)">
        <rect x="62" y="14" width="96" height="108" rx="4" fill="#F5F5F4" />
        <rect x="70" y="22" width="80" height="74" fill="#FDE68A" />
        <rect x="70" y="84" width="80" height="12" fill="#FCD34D" />
        <path d="M105 36Q95 38 101 52M115 36Q125 38 119 52" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        <path d="M104 42Q96 50 96 62Q96 80 110 88Q124 80 124 62Q124 50 116 42Z" fill="#B45309" />
        <rect x="105" y="33" width="10" height="10" fill="#B45309" />
        <rect x="102" y="30" width="16" height="4" rx="2" fill="#92400E" />
        <rect x="97" y="58" width="26" height="5" fill="#FEF3C7" />
        <rect x="78" y="104" width="44" height="5" rx="2.5" fill="#D6D3D1" />
      </g>
      <circle cx="196" cy="34" r="15" fill="#F59E0B" />
      <T x={196} y={40} s={17} c="#FFFFFF">?</T>
    </Lienzo>
  )
}

// ── GEOGRAFÍA ──────────────────────────────────────────────────────────────

function Pista({ y, n, apagada }) {
  return (
    <g opacity={apagada ? 0.45 : 1}>
      <rect x="158" y={y} width="62" height="24" rx="8" fill="#1E293B" />
      <circle cx="170" cy={y + 12} r="6" fill="#FBBF24" />
      <T x={170} y={y + 15} s={8} c="#422006">{n}</T>
      <rect x="180" y={y + 7} width="32" height="4" rx="2" fill="#64748B" />
      <rect x="180" y={y + 15} width="22" height="4" rx="2" fill="#475569" />
    </g>
  )
}

function GeoRush(p) {
  return (
    <Lienzo {...p}>
      <circle cx="98" cy="68" r="48" fill="#0EA5E9" />
      <path d="M70 44Q84 32 98 40Q104 50 94 57Q82 62 75 55Q66 49 70 44Z" fill="#34D399" />
      <path d="M108 72Q124 62 134 74Q138 90 124 96Q112 99 108 88Q102 80 108 72Z" fill="#34D399" />
      <path d="M66 80Q78 74 84 84Q86 96 76 100Q66 98 64 90Z" fill="#34D399" />
      <path d="M66 38Q78 26 94 24" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
      <path d="M113 61L122 76L131 61Z" fill="#EF4444" />
      <circle cx="122" cy="56" r="11" fill="#EF4444" />
      <T x={122} y={61} s={13} c="#FFFFFF">?</T>
      <Pista y={24} n="1" />
      <Pista y={56} n="2" />
      <Pista y={88} n="3" apagada />
    </Lienzo>
  )
}

function GeoMapa(p) {
  return (
    <Lienzo {...p}>
      <rect x="18" y="14" width="204" height="108" rx="10" fill="#0C4A6E" />
      <path d="M18 68H222M120 14V122" stroke="#0EA5E9" strokeOpacity=".15" strokeWidth="1" />
      <g fill="#0F766E">
        <path d="M38 30Q58 22 78 30Q86 42 74 52Q62 58 56 70Q46 62 44 52Q32 44 38 30Z" />
        <path d="M66 72Q78 68 82 82Q80 100 70 112Q62 98 62 86Q60 76 66 72Z" />
        <path d="M110 30Q124 26 132 34Q128 42 118 44Q110 42 110 30Z" />
        <path d="M112 50Q130 48 136 60Q134 80 124 96Q114 84 110 70Q108 56 112 50Z" />
        <path d="M136 28Q168 22 194 32Q202 46 188 56Q170 62 154 54Q140 48 136 38Z" />
        <path d="M176 84Q192 80 200 90Q196 100 182 100Q170 96 176 84Z" />
      </g>
      <path d="M158 42Q170 40 172 50Q168 62 161 57Q154 50 158 42Z" fill="#FBBF24" />
      <circle cx="164" cy="50" r="15" stroke="#FBBF24" strokeWidth="2" />
      <path d="M164 31V35M164 65V69M145 50H149M179 50H183" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
    </Lienzo>
  )
}

function Coordenadas(p) {
  return (
    <Lienzo {...p}>
      <circle cx="116" cy="66" r="50" fill="#0369A1" />
      <path d="M90 40Q104 32 116 40Q118 50 106 54Q94 54 90 46Z" fill="#0F766E" />
      <path d="M120 70Q136 64 144 76Q142 90 130 92Q120 88 120 70Z" fill="#0F766E" />
      <g stroke="#7DD3FC" strokeOpacity=".45" strokeWidth="1.2">
        <ellipse cx="116" cy="66" rx="18" ry="50" />
        <ellipse cx="116" cy="66" rx="36" ry="50" />
        <path d="M116 16V116M71.1 44H160.9M71.1 88H160.9M81.3 30H150.7M81.3 102H150.7" />
      </g>
      <path d="M66 66H166" stroke="#7DD3FC" strokeOpacity=".8" strokeWidth="1.5" />
      <path d="M133 44H58M138 49V110" stroke="#FBBF24" strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="138" cy="44" r="5" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="12" y="35" width="46" height="18" rx="9" fill="#FBBF24" />
      <T x={35} y={48} s={10} c="#422006">40°N</T>
      <rect x="116" y="110" width="46" height="18" rx="9" fill="#FBBF24" />
      <T x={139} y={123} s={10} c="#422006">20°E</T>
    </Lienzo>
  )
}

function QuienLoPenso(p) {
  // Un búho (el de Minerva) sobre una línea del tiempo con puntos.
  return (
    <Lienzo {...p}>
      <line x1="24" y1="112" x2="216" y2="112" stroke="#475569" strokeWidth="3" />
      {[40, 70, 96, 150, 176, 200].map((x, i) => <circle key={x} cx={x} cy="112" r={i === 3 ? 7 : 4} fill={i === 3 ? '#22C55E' : '#64748B'} />)}
      <ellipse cx="120" cy="66" rx="30" ry="34" fill="#A16207" />
      <ellipse cx="120" cy="76" rx="18" ry="20" fill="#FDE68A" />
      <circle cx="108" cy="56" r="10" fill="#F8FAFC" /><circle cx="132" cy="56" r="10" fill="#F8FAFC" />
      <circle cx="108" cy="56" r="4.5" fill="#0F172A" /><circle cx="132" cy="56" r="4.5" fill="#0F172A" />
      <path d="M116 66 L120 74 L124 66 Z" fill="#F59E0B" />
      <path d="M96 38 L102 26 L108 36 M132 36 L138 26 L144 38" fill="#A16207" />
    </Lienzo>
  )
}

function QuienDecide(p) {
  // El organigrama del Estado en pequeño: la Corona arriba y tres poderes debajo.
  const cols = [[44, '#3B82F6'], [120, '#F59E0B'], [196, '#22C55E']]
  return (
    <Lienzo {...p}>
      <rect x="92" y="12" width="56" height="22" rx="6" fill="#FACC15" />
      <path d="M120 34 V46 M44 46 H196 M44 46 V56 M120 46 V56 M196 46 V56" stroke="#94A3B8" strokeWidth="2.5" fill="none" />
      {cols.map(([x, c]) => (
        <g key={x}>
          <rect x={x - 30} y="56" width="60" height="18" rx="5" fill={c} />
          <rect x={x - 30} y="80" width="60" height="16" rx="5" fill="#1E293B" stroke={c} strokeWidth="2" />
          <rect x={x - 30} y="100" width="60" height="16" rx="5" fill="#1E293B" stroke={c} strokeWidth="2" />
        </g>
      ))}
    </Lienzo>
  )
}

function Europa27(p) {
  // El círculo de doce estrellas de la bandera europea sobre azul.
  const estrella = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return (
    <Lienzo {...p}>
      <rect x="62" y="14" width="116" height="80" rx="8" fill="#1D4ED8" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return <polygon key={i} points={estrella(120 + 28 * Math.cos(a), 54 + 28 * Math.sin(a), 6)} fill="#FACC15" />
      })}
      <T x={120} y={118} s={13} c="#CBD5E1">27</T>
    </Lienzo>
  )
}

function PuzleMapa(p) {
  // Un mapa a medio montar: piezas ya encajadas de colores, un hueco y la
  // pieza que se está arrastrando hacia él.
  return (
    <Lienzo {...p}>
      <rect x="14" y="10" width="212" height="115" rx="12" fill="#0E2A47" />
      {/* silueta del territorio */}
      <path d="M40 30L78 18L110 24L132 16L150 30L146 52L160 70L150 96L120 112L84 116L56 104L38 82L44 58Z" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" strokeLinejoin="round" />
      {/* piezas ya colocadas */}
      <path d="M40 30L78 18L84 46L60 56L44 58Z" fill="#22C55E" stroke="#0E2A47" strokeWidth="1.5" />
      <path d="M78 18L110 24L104 50L84 46Z" fill="#38BDF8" stroke="#0E2A47" strokeWidth="1.5" />
      <path d="M110 24L132 16L150 30L146 52L104 50Z" fill="#A78BFA" stroke="#0E2A47" strokeWidth="1.5" />
      <path d="M44 58L60 56L70 84L56 104L38 82Z" fill="#F472B6" stroke="#0E2A47" strokeWidth="1.5" />
      <path d="M104 50L146 52L160 70L150 96L118 84Z" fill="#2DD4BF" stroke="#0E2A47" strokeWidth="1.5" />
      {/* el hueco */}
      <path d="M60 56L84 46L104 50L118 84L96 92L70 84Z" fill="#0b1226" stroke="#FBBF24" strokeWidth="2" strokeDasharray="4 3" />
      {/* la pieza arrastrada */}
      <g transform="translate(118 -4) rotate(-8 82 70)">
        <path d="M60 56L84 46L104 50L118 84L96 92L70 84Z" fill="#FBBF24" stroke="#fff" strokeWidth="2" />
      </g>
      <path d="M182 96Q150 110 112 78" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="2 5" strokeLinecap="round" />
      <Punta x={112} y={78} ang={215} c="#FBBF24" />
      <circle cx="196" cy="84" r="6" fill="#F8FAFC" stroke="#0E2A47" strokeWidth="2" />
    </Lienzo>
  )
}

function ContinentesOceanos(p) {
  // Mapamundi sencillo: un continente ya tocado (verde), puntos de océano y
  // la etiqueta del que se acaba de acertar.
  return (
    <Lienzo {...p}>
      <rect x="14" y="10" width="212" height="112" rx="12" fill="#0E2A47" />
      {/* América */}
      <path d="M40 30q14-8 30-2q4 10-6 18q-6 6-2 12q6 4 10 14q2 14-6 28q-4 6-8 0q-4-14-10-22q-6-8-4-16q-12-6-12-16q0-10 8-16z" fill="#2B4A7A" />
      {/* Europa y África (África, la tocada) */}
      <path d="M108 28q10-6 22-2q2 8-6 12q-8 2-14-2q-4-4-2-8z" fill="#2B4A7A" />
      <path d="M106 48q14-6 28 0q6 10 2 22q-4 12-12 22q-6 6-10-2q-4-12-8-20q-6-10 0-22z" fill="#22C55E" />
      {/* Asia y Oceanía */}
      <path d="M134 26q24-8 52-2q12 6 8 18q-8 10-24 10q-8 8-18 4q-10-6-14-16q-6-6-4-14z" fill="#2B4A7A" />
      <path d="M176 82q12-6 24 0q4 8-4 14q-10 4-18 0q-6-6-2-14z" fill="#2B4A7A" />
      {/* Puntos de océano */}
      <circle cx="84" cy="66" r="6" fill="#F8FAFC" stroke="#0E2A47" strokeWidth="2" />
      <circle cx="160" cy="84" r="6" fill="#38BDF8" stroke="#0E2A47" strokeWidth="2" />
      <circle cx="30" cy="94" r="6" fill="#F8FAFC" stroke="#0E2A47" strokeWidth="2" />
      <rect x="128" y="96" width="64" height="18" rx="9" fill="#38BDF8" />
      <T x={160} y={109} s={11} c="#0E2A47">ÍNDICO</T>
      <T x={120} y={72} s={11} c="#0E2A47">ÁFRICA</T>
    </Lienzo>
  )
}

function QueHoraEs(p) {
  // Franjas de husos sobre el planeta y dos relojes con horas distintas.
  const reloj = (cx, h, c) => {
    const a = (h % 12) / 12 * Math.PI * 2 - Math.PI / 2
    return (
      <g>
        <circle cx={cx} cy="96" r="22" fill="#F8FAFC" stroke={c} strokeWidth="4" />
        <path d={`M${cx} 96L${(cx + 12 * Math.cos(a)).toFixed(1)} ${(96 + 12 * Math.sin(a)).toFixed(1)}`} stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        <path d={`M${cx} 96V80`} stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx={cx} cy="96" r="2.5" fill="#0F172A" />
      </g>
    )
  }
  return (
    <Lienzo {...p}>
      <rect x="24" y="12" width="192" height="58" rx="10" fill="#0E2A47" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={24 + i * 24} y="12" width="24" height="58" fill={i % 2 ? '#1E40AF' : '#1D4ED8'} opacity={i === 3 ? 1 : 0.55} />)}
      <path d="M46 38q14-10 30-2t26 6q10-4 22 2M150 30q16 8 34 0" stroke="#34D399" strokeWidth="6" strokeLinecap="round" />
      <path d="M108 12V70" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 3" />
      {reloj(70, 10, '#FBBF24')}
      <path d="M100 96h32" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <path d="M126 90l7 6-7 6" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {reloj(162, 6, '#38BDF8')}
    </Lienzo>
  )
}

function RiosMontanas(p) {
  // Una cordillera con nieve y un río que baja serpenteando hasta el mar.
  return (
    <Lienzo {...p}>
      <rect x="0" y="104" width="240" height="31" fill="#0E2A47" />
      <path d="M8 104 L48 40 L70 70 L98 26 L128 72 L150 50 L190 104 Z" fill="#92400E" />
      <path d="M48 40 L58 56 L50 54 L42 58 Z M98 26 L110 46 L100 42 L90 48 Z M150 50 L158 62 L150 60 L143 63 Z" fill="#F1F5F9" />
      <path d="M100 44 C 92 64, 128 70, 116 86 S 150 98, 168 104" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M186 104 Q 214 98 236 104" stroke="#38BDF8" strokeWidth="2" opacity="0.6" />
    </Lienzo>
  )
}

function PiramidePoblacion(p) {
  // Una pirámide regresiva con un hueco señalado.
  const filas = [26, 34, 42, 50, 54, 56, 54, 50, 44, 36, 26]
  return (
    <Lienzo {...p}>
      {filas.map((w, i) => {
        const y = 118 - i * 9.5, ancho = i === 4 ? w * 0.6 : w
        return (
          <g key={i}>
            <rect x={116 - ancho} y={y} width={ancho} height="7.5" rx="1.5" fill="#60A5FA" />
            <rect x={124} y={y} width={ancho * (i > 8 ? 1.15 : 1)} height="7.5" rx="1.5" fill="#F472B6" />
          </g>
        )
      })}
      <rect x="56" y="78" width="128" height="12" rx="3" fill="none" stroke="#FBBF24" strokeWidth="2" strokeDasharray="4 3" />
      <T x={204} y={89} s={14} c="#FBBF24">◀</T>
    </Lienzo>
  )
}

function Climograma(p) {
  // Un climograma mediterráneo: barras de lluvia que se hunden en verano bajo
  // la línea de temperatura (los meses secos, en naranja).
  const lluvia = [62, 50, 44, 40, 30, 14, 5, 9, 38, 70, 74, 66]
  const temp = [10, 11, 13, 15, 19, 23, 26, 26, 23, 19, 14, 11]
  const X = m => 56 + m * 11.5, Y = u => 118 - u * 1.9
  return (
    <Lienzo {...p}>
      <path d="M50 18V118H196" stroke="#94A3B8" strokeWidth="2" />
      {lluvia.map((v, m) => <rect key={m} x={X(m) - 4} y={Y(v / 2)} width="8" height={118 - Y(v / 2)} rx="1.5" fill={v < 2 * temp[m] ? '#FB923C' : '#3B82F6'} />)}
      <path d={temp.map((t, m) => `${m ? 'L' : 'M'}${X(m)} ${Y(t)}`).join('')} stroke="#EF4444" strokeWidth="3" strokeLinejoin="round" />
      <T x={30} y={30} s={12} c="#FCA5A5">°C</T>
      <T x={214} y={30} s={12} c="#93C5FD">mm</T>
    </Lienzo>
  )
}

function LaGaleria(p) {
  // Tres cuadros colgados: fondo dorado, pinceladas sueltas y planos cubistas.
  return (
    <Lienzo {...p}>
      <rect x="10" y="102" width="220" height="4" fill="#475569" />
      <g>
        <rect x="16" y="30" width="58" height="66" fill="#7C5A1E" />
        <rect x="21" y="35" width="48" height="56" fill="#C99A2E" />
        <circle cx="45" cy="50" r="7" fill="#F4D36B" />
        <path d="M37 60 L53 60 L56 88 L34 88 Z" fill="#1D4ED8" />
      </g>
      <g>
        <rect x="88" y="20" width="66" height="76" fill="#7C5A1E" />
        <rect x="93" y="25" width="56" height="66" fill="#A5B4FC" />
        {[[98, 32, '#F59E0B'], [112, 40, '#FB923C'], [126, 34, '#FDE68A'], [100, 60, '#38BDF8'], [118, 70, '#1E40AF'], [132, 58, '#F472B6'], [104, 80, '#34D399'], [130, 82, '#60A5FA']].map(([x, y, c]) => <line key={x + '-' + y} x1={x} y1={y} x2={x + 10} y2={y + 1} stroke={c} strokeWidth="4" strokeLinecap="round" />)}
        <circle cx="134" cy="44" r="6" fill="#F97316" />
      </g>
      <g>
        <rect x="168" y="34" width="56" height="62" fill="#7C5A1E" />
        <rect x="173" y="39" width="46" height="52" fill="#A8A29E" />
        <polygon points="176,44 200,40 196,64" fill="#78716C" stroke="#1C1917" />
        <polygon points="196,52 216,48 212,86 190,80" fill="#A16207" stroke="#1C1917" />
        <polygon points="176,70 196,64 188,88" fill="#57534E" stroke="#1C1917" />
      </g>
    </Lienzo>
  )
}

function QueEstilo(p) {
  // Tres arcos en fila: medio punto, herradura y apuntado.
  return (
    <Lienzo {...p}>
      <rect x="18" y="26" width="204" height="94" fill="#D6C4A0" />
      <path d="M34 118V78A22 22 0 0 1 78 78V118Z" fill="#1E293B" stroke="#9C8460" strokeWidth="4" />
      <path d="M98 118V80A26 26 0 1 1 142 80V118Z" fill="#1E293B" stroke="#B91C1C" strokeWidth="4" />
      <path d="M162 118V84A44 44 0 0 1 184 46A44 44 0 0 1 206 84V118Z" fill="#1E293B" stroke="#9C8460" strokeWidth="4" />
    </Lienzo>
  )
}

function TablaVerdad(p) {
  const filas = [['V', 'V', 'V'], ['V', 'F', 'F'], ['F', 'V', 'V'], ['F', 'F', null]]
  return (
    <Lienzo {...p}>
      <rect x="40" y="10" width="160" height="116" rx="8" fill="#1E1B4B" />
      <T x={70} y={30} s={13} c="#C4B5FD">p</T>
      <T x={110} y={30} s={13} c="#C4B5FD">q</T>
      <T x={162} y={30} s={13} c="#FBBF24">p → q</T>
      <path d="M48 38H192M134 16V120" stroke="#4C1D95" strokeWidth="2" />
      {filas.map(([a, b, c], i) => {
        const yy = 58 + i * 21
        const col = x => (x === 'V' ? '#7DD3FC' : '#FDA4AF')
        return (
          <g key={i}>
            <T x={70} y={yy} s={13} c={col(a)}>{a}</T>
            <T x={110} y={yy} s={13} c={col(b)}>{b}</T>
            {c
              ? <><rect x="148" y={yy - 15} width="28" height="20" rx="5" fill={c === 'V' ? '#0369A1' : '#BE123C'} /><T x={162} y={yy} s={13} c="#FFFFFF">{c}</T></>
              : <rect x="148.75" y={yy - 14.25} width="26.5" height="18.5" rx="5" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3 3" />}
          </g>
        )
      })}
    </Lienzo>
  )
}

function PorQuePaso(p) {
  // Causas → hecho → consecuencias: dos fichas a cada lado de un sello central
  return (
    <Lienzo {...p}>
      <rect x="14" y="26" width="58" height="22" rx="6" fill="#FBBF24" /><rect x="14" y="62" width="58" height="22" rx="6" fill="#FBBF24" />
      <rect x="168" y="26" width="58" height="22" rx="6" fill="#38BDF8" /><rect x="168" y="62" width="58" height="22" rx="6" fill="#38BDF8" />
      <circle cx="120" cy="56" r="28" fill="#BE123C" stroke="#FDE68A" strokeWidth="3" />
      <T x={120} y={63} s={20} c="#FDE68A">?</T>
      <path d="M74 40L92 50M74 72L92 62M148 50L166 38M148 62L166 74" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <T x={43} y={108} s={11} c="#FBBF24">CAUSAS</T>
      <T x={197} y={108} s={11} c="#38BDF8">CONSECUENCIAS</T>
    </Lienzo>
  )
}

function MasOMenos(p) {
  // Dos barras (una gris, otra ámbar) con sus flechas de más y menos
  return (
    <Lienzo {...p}>
      <rect x="40" y="20" width="62" height="90" rx="8" fill="#94A3B8" />
      <rect x="138" y="52" width="62" height="58" rx="8" fill="#FBBF24" />
      <path d="M30 112H210" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <T x={120} y={46} s={22} c="#FFFFFF">?</T>
      <path d="M169 22L159 36H179Z" fill="#34D399" />
      <path d="M216 52L206 38H226Z" fill="#38BDF8" />
      <T x={120} y={128} s={12} c="#E2E8F0">+ / −</T>
    </Lienzo>
  )
}

function MasLejos(p) {
  // Dos trayectos sobre un mapa: uno gris discontinuo y otro ámbar con avión
  return (
    <Lienzo {...p}>
      <rect x="14" y="12" width="212" height="112" rx="10" fill="#0A1733" />
      <path d="M30 70Q50 40 84 46T130 40Q150 56 176 50T214 66V112H30Z" fill="#2B3A6B" />
      <path d="M44 92Q90 62 136 88" fill="none" stroke="#94A3B8" strokeWidth="3" strokeDasharray="6 4" />
      <circle cx="44" cy="92" r="4.5" fill="#94A3B8" /><circle cx="136" cy="88" r="4.5" fill="#94A3B8" />
      <path d="M70 52Q138 6 206 46" fill="none" stroke="#FBBF24" strokeWidth="3.5" />
      <circle cx="70" cy="52" r="5" fill="#FBBF24" /><circle cx="206" cy="46" r="5" fill="#FBBF24" />
      <T x={138} y={34} s={20} c="#FFFFFF">✈</T>
      <T x={186} y={108} s={13} c="#FBBF24">¿+ / −?</T>
    </Lienzo>
  )
}

export const ARTE_HISTORIA_GEO = {
  'tuthor-time': TuthorTime,
  'codice-robado': CodiceRobado,
  'taller-congelado': TallerCongelado,
  'linea-temporal': LineaTemporal,
  'por-que-paso': PorQuePaso,
  'quien-es-quien': QuienEsQuien,
  portadas: Portadas,
  'epocas-historicas': EpocasHistoricas,
  georush: GeoRush,
  geomapa: GeoMapa,
  coordenadas: Coordenadas,
  'piramide-poblacion': PiramidePoblacion,
  'europa-27': Europa27,
  'que-hora-es': QueHoraEs,
  'continentes-oceanos': ContinentesOceanos,
  'puzle-mapa': PuzleMapa,
  'mas-lejos': MasLejos,
  'mas-o-menos': MasOMenos,
  'rios-montanas': RiosMontanas,
  'quien-decide': QuienDecide,
  'quien-lo-penso': QuienLoPenso,
  'tabla-verdad': TablaVerdad,
  climograma: Climograma,
  'que-estilo': QueEstilo,
  'la-galeria': LaGaleria,
}
