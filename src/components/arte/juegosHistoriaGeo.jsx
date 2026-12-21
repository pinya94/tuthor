// Arte de los juegos de historia (pergamino/ámbar) y geografía (verde
// azulado). Cada dibujo enseña la mecánica real del juego.
import { Lienzo, T, Punta, estrella, destello } from './base'
import { MUNDO, AFRICA, EUROPA, UE } from './mapas'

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

// Escape room de Navidad: ilustración del usuario (ChatGPT, 10-dic): el elfo
// Turrón señalando la Gran Máquina congelada delante del taller
function TallerCongelado(p) {
  return (
    <Lienzo {...p}>
      <image href="/escape/navidad/portada.webp" x="0" y="0" width="240" height="135" preserveAspectRatio="xMidYMid slice" />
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
  // Un parlamento: frontón, columnas y escalinata, con la pregunta en el centro.
  return (
    <Lienzo {...p}>
      <rect x="117.5" y="4" width="3" height="28" fill="#CBD5E1" />
      <path d="M120.5 5H146V19H120.500Z" fill="#DC2626" /><path d="M120.5 9H146V15H120.500Z" fill="#FACC15" />
      <path d="M36 62L120 26L204 62Z" fill="#F1E3C6" /><path d="M58 58L120 32L182 58Z" fill="#D9C39A" />
      <rect x="32" y="62" width="176" height="9" rx="2" fill="#FFF6E3" />
      <rect x="44" y="71" width="152" height="40" fill="#8C7550" />
      {[46, 72, 98, 128, 154, 180].map(x => (
        <g key={x}><rect x={x} y="74" width="14" height="34" fill="#F1E3C6" /><rect x={x + 9} y="74" width="5" height="34" fill="#D9C39A" /><rect x={x - 2} y="71" width="18" height="4" rx="1" fill="#FFF6E3" /><rect x={x - 2} y="107" width="18" height="4" rx="1" fill="#FFF6E3" /></g>
      ))}
      <rect x="30" y="111" width="180" height="7" rx="1.5" fill="#F1E3C6" /><rect x="20" y="118" width="200" height="8" rx="1.5" fill="#D9C39A" />
      <circle cx="120" cy="50" r="13" fill="#2563EB" stroke="#FFF6E3" strokeWidth="2.5" /><T x={120} y={56} s={17} c="#FFFFFF">?</T>
    </Lienzo>
  )
}

function Europa27(p) {
  // El mapa de verdad, con los 27 en azul y las doce estrellas encima.
  return (
    <Lienzo {...p}>
      <clipPath id="marco-eu"><rect width="240" height="135" rx="14" /></clipPath>
      <g clipPath="url(#marco-eu)">
      <rect width="240" height="135" fill="#0B1E3D" />
      <path d={EUROPA} fill="#28406B" />
      {UE.map((d, i) => <path key={i} d={d} fill="#2563EB" stroke="#93C5FD" strokeWidth=".8" strokeLinejoin="round" />)}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return <path key={i} d={estrella(122 + 46 * Math.cos(a), 72 + 46 * Math.sin(a), 8)} fill="#FACC15" stroke="#0B1E3D" strokeWidth="1.2" />
      })}
      </g>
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
      <g transform="translate(104 -4) rotate(-8 82 70)">
        <path d="M60 56L84 46L104 50L118 84L96 92L70 84Z" fill="#FBBF24" stroke="#fff" strokeWidth="2" />
      </g>
      <path d="M172 96Q146 108 112 78" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="2 5" strokeLinecap="round" />
      <Punta x={112} y={78} ang={215} c="#FBBF24" />
      <circle cx="184" cy="84" r="6" fill="#F8FAFC" stroke="#0E2A47" strokeWidth="2" />
    </Lienzo>
  )
}

function ContinentesOceanos(p) {
  // Mapamundi real con un continente ya tocado y un océano por tocar.
  return (
    <Lienzo {...p}>
      <clipPath id="marco-co"><rect width="240" height="135" rx="14" /></clipPath>
      <g clipPath="url(#marco-co)">
      <rect width="240" height="135" fill="#0C3B66" />
      <path d="M0 40H240M0 74H240M0 108H240M60 0V135M120 0V135M180 0V135" stroke="#FFFFFF" strokeOpacity=".07" strokeWidth="1.2" />
      <path d={MUNDO} fill="#7FA8C9" />
      <path d={AFRICA} fill="#22C55E" stroke="#DCFCE7" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M124 72l5 5 10-11" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="42" cy="92" r="15" fill="#FBBF24" fillOpacity=".2" />
      <circle cx="42" cy="92" r="10" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="2.5" />
      <T x={42} y={97} s={14} c="#422006">?</T>
      </g>
    </Lienzo>
  )
}

function QueHoraEs(p) {
  // El mismo mapa, medio de noche y medio de día, con dos relojes.
  const reloj = (cx, h, c) => {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2
    return (
      <g>
        <circle cx={cx} cy="78" r="33" fill="#0B1226" fillOpacity=".55" />
        <circle cx={cx} cy="78" r="29" fill="#F8FAFC" stroke={c} strokeWidth="5" />
        {[0, 1, 2, 3].map(i => <path key={i} d="M0 -22V-18" transform={`translate(${cx} 78) rotate(${i * 90})`} stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />)}
        <path d={`M${cx} 78L${(cx + 13 * Math.cos(a)).toFixed(1)} ${(78 + 13 * Math.sin(a)).toFixed(1)}`} stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
        <path d={`M${cx} 78V58`} stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        <circle cx={cx} cy="78" r="3.2" fill="#EF4444" />
      </g>
    )
  }
  return (
    <Lienzo {...p}>
      <clipPath id="marco-qh"><rect width="240" height="135" rx="14" /></clipPath>
      <g clipPath="url(#marco-qh)">
      <rect width="240" height="135" fill="#111C44" />
      <path d="M120 0H226Q240 0 240 14V121Q240 135 226 135H120Q138 68 120 0Z" fill="#38BDF8" />
      <path d={MUNDO} fill="#FFFFFF" fillOpacity=".3" />
      <path d="M40 12a11 11 0 1 0 12 15a9 9 0 0 1-12-15Z" fill="#FDE68A" />
      <path d={destello(76, 18, 4) + destello(18, 44, 3) + destello(100, 34, 3)} fill="#FDE68A" />
      <circle cx="205" cy="24" r="10" fill="#FACC15" />
      <path d="M205 8V4M205 44V40M189 24H185M225 24H221M194 13L191 10M219 38L216 35M216 13L219 10M191 38L194 35" stroke="#FACC15" strokeWidth="2.6" strokeLinecap="round" />
      {reloj(66, 3, '#A78BFA')}
      {reloj(174, 9, '#FBBF24')}
      </g>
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
  // Fichas de dominó cayendo: una cosa (ámbar) provoca el hecho (rojo, «?»)
  // y el hecho provoca las siguientes (azul).
  const fichas = [[72, 52, '#F59E0B', '#FCD34D'], [104, 40, '#F59E0B', '#FCD34D'], [136, 25, '#BE123C', '#FB7185'], [164, 10, '#0284C7', '#7DD3FC'], [193, 0, '#0284C7', '#7DD3FC'], [224, 0, '#0284C7', '#7DD3FC']]
  return (
    <Lienzo {...p}>
      <rect x="0" y="112" width="240" height="23" fill="#1E293B" />
      <path d="M12 112H228" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <path d="M34 66Q44 38 76 30" stroke="#FCD34D" strokeWidth="4" strokeLinecap="round" fill="none" />
      <Punta x={78} y={29.5} ang={-14} c="#FCD34D" w={4} l={11} />
      {fichas.map(([x, a, c, luz], i) => (
        <g key={x} transform={`rotate(${a} ${x} 111)`}>
          <rect x={x - 18} y="37" width="18" height="74" rx="4" fill={c} />
          <rect x={x - 18} y="37" width="5" height="74" rx="2.5" fill={luz} />
          {i === 2
            ? <T x={x - 6.5} y={81} s={18} c="#FFFFFF">?</T>
            : <><circle cx={x - 6.5} cy="56" r="2.8" fill="#FFFFFF" /><path d={`M${x - 11} 74H${x - 2}`} stroke="#FFFFFF" strokeOpacity=".6" strokeWidth="1.6" /><circle cx={x - 6.5} cy="92" r="2.8" fill="#FFFFFF" /></>}
        </g>
      ))}
    </Lienzo>
  )
}

function MasOMenos(p) {
  // Una ciudad con su cifra y otra por adivinar: ¿más o menos?
  const ventanas = (x, y, f, c) => Array.from({ length: f * c }, (_, i) => `M${x + (i % c) * 7} ${y + Math.floor(i / c) * 9}h3v4h-3z`).join('')
  return (
    <Lienzo {...p}>
      <rect x="8" y="10" width="106" height="115" rx="14" fill="#1D4ED8" />
      <rect x="126" y="10" width="106" height="115" rx="14" fill="#9D174D" />
      <path d="M20 125V84H38V66H58V52H80V74H102V125Z" fill="#93C5FD" />
      <path d={ventanas(62, 60, 6, 2) + ventanas(42, 74, 5, 2) + ventanas(84, 82, 4, 2)} fill="#1D4ED8" />
      <T x={61} y={40} s={20} c="#FFFFFF">3 M</T>
      <path d="M138 125V96H154V80H172V88H190V102H222V125Z" fill="#F9A8D4" />
      <path d={ventanas(158, 87, 3, 2) + ventanas(176, 95, 2, 2) + ventanas(142, 103, 2, 1)} fill="#9D174D" />
      <circle cx="162" cy="42" r="19" fill="#22C55E" /><path d="M162 50V34M155 41l7-7 7 7" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="205" cy="42" r="19" fill="#F59E0B" /><path d="M205 34V50M198 43l7 7 7-7" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Lienzo>
  )
}

function MasLejos(p) {
  // Dos trayectos que salen del mismo sitio sobre el mapa real: ¿cuál es más largo?
  return (
    <Lienzo {...p}>
      <clipPath id="marco-ml"><rect width="240" height="135" rx="14" /></clipPath>
      <g clipPath="url(#marco-ml)">
      <rect width="240" height="135" fill="#0B2A3F" />
      <path d={EUROPA} fill="#2F6B62" stroke="#0B2A3F" strokeWidth=".8" />
      <path d="M50 106Q66 40 158 52" fill="none" stroke="#FBBF24" strokeWidth="4" strokeDasharray="9 6" strokeLinecap="round" />
      <path d="M50 106Q84 80 119 106" fill="none" stroke="#38BDF8" strokeWidth="4" strokeDasharray="9 6" strokeLinecap="round" />
      <circle cx="50" cy="106" r="7" fill="#FFFFFF" stroke="#0B2A3F" strokeWidth="2.5" />
      {[[158, 52, '#FBBF24'], [119, 106, '#38BDF8']].map(([x, y, c]) => (
        <g key={x}>
          <path d={`M${x} ${y}c-5-8-12-13-12-21a12 12 0 0 1 24 0c0 8-7 13-12 21Z`} fill={c} stroke="#0B2A3F" strokeWidth="1.5" />
          <circle cx={x} cy={y - 21} r="4.5" fill="#FFFFFF" />
        </g>
      ))}
      <path d="M18 7L-2 1L-8 -9L-12 -9L-9 1L-16 0L-20 -5L-23 -5L-20 5L-23 15L-20 15L-16 10L-9 9L-12 19L-8 19L-2 9Z" transform="translate(98 58) rotate(-24)" fill="#FFFFFF" stroke="#0B2A3F" strokeWidth="1.2" strokeLinejoin="round" />
      </g>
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
