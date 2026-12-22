// Carátulas en escena: el dibujo llena la tarjeta entera (240×135) en vez de
// ser un símbolo suelto sobre el fondo. Cada una enseña lo que se hace en su
// juego. Sin hooks: el arte se pinta también en seco (prerender, og).
import { EUROPA, UE } from './mapas'
import { Escena, T, Flecha, Balon, destello } from './base'

const circ = (lista, r, fill, extra) => lista.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={fill} {...extra} />)

function Portero(p) {
  // El portero vuela a una de las cuatro zonas de la portería.
  return (
    <Escena fondo="#14305E" {...p}>
      <path d="M0 0H240V30H0Z" fill="#0D2146" />
      {circ(Array.from({ length: 34 }, (_, i) => [4 + i * 7.2, 10 + (i * 7) % 13]), 3.4, '#28497F')}
      {circ(Array.from({ length: 12 }, (_, i) => [10 + i * 20, 12 + (i * 5) % 9]), 3.4, '#EDAE49', { opacity: 0.75 })}
      <rect y="108" width="240" height="27" fill="#2E9E4F" />
      <path d="M0 108H34L14 135H0ZM74 108H114L108 135H58ZM154 108H194L206 135H152Z" fill="#37B35C" />
      <rect x="22" y="22" width="196" height="88" fill="#0D2146" opacity=".55" />
      <path d={[38, 54, 70, 86, 102, 118, 134, 150, 166, 182, 198].map(x => `M${x} 24V110`).join('') + [38, 52, 66, 80, 94].map(y => `M24 ${y}H216`).join('')} stroke="#B9CBE8" strokeOpacity=".32" />
      <path d="M120 24V110M24 66H216" stroke="#FDE68A" strokeOpacity=".7" strokeWidth="1.6" strokeDasharray="5 5" />
      <path d="M22 112V22H218V112" stroke="#F8FAFC" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      {/* el portero, estirado hacia la escuadra */}
      <g transform="rotate(-24 118 78)">
        <path d="M84 74L58 66M84 84L60 96" stroke="#F1C7A5" strokeWidth="9" strokeLinecap="round" />
        <path d="M66 68.5L54 65M67 92.5L57 97" stroke="#EDAE49" strokeWidth="9" strokeLinecap="round" />
        <path d="M54 65L49 60M57 97L51 95" stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
        <path d="M78 68H100V90H78Q74 79 78 68Z" fill="#1E293B" />
        <path d="M96 66Q116 62 132 68V90Q116 96 96 91Z" fill="#EDAE49" />
        <path d="M108 65V93" stroke="#C98A27" strokeWidth="4" />
        <path d="M130 72L160 66M130 85L160 78" stroke="#EDAE49" strokeWidth="10" strokeLinecap="round" />
        <circle cx="143" cy="84" r="10.5" fill="#F1C7A5" /><path d="M133 86A10.5 10.5 0 0 1 145 73.7Q139 79 141 85Z" fill="#5B3417" />
        <circle cx="147" cy="82" r="1.4" fill="#1E293B" />
        <rect x="156" y="58" width="15" height="13" rx="5" fill="#F8FAFC" /><rect x="156" y="73" width="15" height="13" rx="5" fill="#F8FAFC" />
      </g>
      <path d="M232 100L198 62M238 84L206 52M218 108L190 72" stroke="#F8FAFC" strokeOpacity=".5" strokeWidth="2.5" strokeLinecap="round" />
      <Balon cx={184} cy={47} r={13} />
    </Escena>
  )
}

function Rebajas(p) {
  // El escaparate: la camiseta con su etiqueta, el precio de antes y el de ahora.
  return (
    <Escena fondo="#7F1D3A" {...p}>
      <path d="M0 0H240V24H0Z" fill="#F8FAFC" />
      {[0, 2, 4, 6, 8, 10].map(i => <path key={i} d={`M${i * 21.9} 0h21.9v24a10.95 9 0 0 1-21.9 0Z`} fill="#EF4444" />)}
      {[1, 3, 5, 7, 9].map(i => <path key={i} d={`M${i * 21.9} 0h21.9v24a10.95 9 0 0 1-21.9 0Z`} fill="#F8FAFC" />)}
      <rect y="116" width="240" height="19" fill="#5B1229" />
      <path d="M20 46H118" stroke="#FBCFE8" strokeWidth="3" strokeLinecap="round" />
      <path d="M69 46Q69 40 74 40M69 46L50 57H88Z" stroke="#FBCFE8" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M52 54L28 66L36 86L46 82V120H92V82L102 86L110 66L86 54Q69 66 52 54Z" fill="#38BDF8" />
      <path d="M46 90H92V102H46Z" fill="#F8FAFC" /><path d="M52 54Q69 66 86 54Q69 72 52 54Z" fill="#0284C7" />
      <path d="M96 74Q112 62 128 66" stroke="#F8FAFC" strokeWidth="1.5" />
      <g transform="rotate(7 170 78)">
        <path d="M122 66L140 46H212Q218 46 218 52V104Q218 110 212 110H140L122 90Z" fill="#FDE68A" />
        <circle cx="134" cy="78" r="5" fill="#7F1D3A" />
        <T x={168} y={70} s={17} c="#94713A">40 €</T><path d="M146 64H190" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        <T x={177} y={101} s={29} w={900} c="#7F1D3A">30 €</T>
      </g>
      <path d={Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, r = i % 2 ? 19 : 23; return `${i ? 'L' : 'M'}${(214 + r * Math.cos(a)).toFixed(1)} ${(42 + r * Math.sin(a)).toFixed(1)}` }).join('') + 'Z'} fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
      <T x={214} y={46.5} s={12} c="#FFFFFF" w={900}>−25%</T>
    </Escena>
  )
}

function BajoPresion(p) {
  // El mismo gas, comprimido: el émbolo baja, las partículas se apiñan y la
  // aguja del manómetro sube.
  return (
    <Escena fondo="#0C3B4A" {...p}>
      <path d="M0 112H240V135H0Z" fill="#082A36" />
      <path d="M0 26H240M0 58H240M0 90H240M40 0V112M120 0V112M200 0V112" stroke="#145367" strokeWidth="1.5" />
      {/* cilindro */}
      <rect x="24" y="18" width="94" height="100" rx="8" fill="#BAE6FD" opacity=".22" />
      <rect x="29" y="70" width="84" height="44" fill="#E8702A" />
      {[[38, 80], [52, 76], [66, 82], [80, 77], [95, 81], [105, 90], [42, 94], [57, 91], [73, 95], [88, 93], [36, 107], [50, 106], [64, 108], [79, 107], [94, 106], [106, 104]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}l${i % 2 ? -7 : 7} ${i % 3 ? 5 : -5}`} stroke="#FFF7ED" strokeOpacity=".5" strokeWidth="1.5" /><circle cx={x} cy={y} r="4.2" fill="#FFF7ED" /></g>)}
      <rect x="28" y="56" width="86" height="15" rx="3" fill="#CBD5E1" /><path d="M28 61H114M28 66H114" stroke="#64748B" strokeWidth="1.5" />
      <rect x="64" y="14" width="14" height="43" fill="#94A3B8" /><rect x="66" y="14" width="4" height="43" fill="#E2E8F0" />
      <rect x="44" y="6" width="54" height="11" rx="5" fill="#EDAE49" />
      <path d="M24 16V112Q24 118 30 118H112Q118 118 118 112V16" stroke="#E0F2FE" strokeWidth="4" strokeLinecap="round" />
      <path d="M33 24V50" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
      <Flecha x1={14} y1={22} x2={14} y2={54} c="#EDAE49" w={4} />
      {/* tubo y manómetro */}
      <path d="M118 104H176V96" stroke="#94A3B8" strokeWidth="8" strokeLinejoin="round" />
      <circle cx="176" cy="60" r="42" fill="#94A3B8" /><circle cx="176" cy="60" r="36" fill="#F8FAFC" />
      <path d="M152 77A29 29 0 0 1 160 36" stroke="#22C55E" strokeWidth="7" /><path d="M160 36A29 29 0 0 1 192 36" stroke="#FACC15" strokeWidth="7" /><path d="M192 36A29 29 0 0 1 200 77" stroke="#EF4444" strokeWidth="7" />
      <path d="M176 60L198 47" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" /><circle cx="176" cy="60" r="5.5" fill="#0F172A" />
      <T x={176} y={86} s={14} c="#0F172A" w={900}>P</T>
    </Escena>
  )
}

function Microscopio(p) {
  // El microscopio y lo que se ve por él: la célula del propio juego
  // (LadyofHats, dominio público).
  return (
    <Escena fondo="#0F3D3E" {...p}>
      <path d="M0 114H240V135H0Z" fill="#0A2B2C" />
      <circle cx="160" cy="66" r="62" fill="#071F20" /><circle cx="160" cy="66" r="56" fill="#E8FBF3" />
      <clipPath id="ocular-escena"><circle cx="160" cy="66" r="56" /></clipPath>
      <g clipPath="url(#ocular-escena)"><image href="/microscopio/celula/animal-mini.webp" x="92" y="18" width="146" height="96" /></g>
      <path d="M116 42A52 52 0 0 1 142 18" stroke="#FFFFFF" strokeOpacity=".9" strokeWidth="5" strokeLinecap="round" />
      <path d="M77 40L112 26M77 92L112 108" stroke="#5EEAD4" strokeOpacity=".35" strokeWidth="2" strokeDasharray="4 4" />
      {/* el microscopio */}
      <path d="M18 122H88V114Q88 110 84 110H24Q18 110 18 116Z" fill="#E2E8F0" /><path d="M18 118H88V123H18Z" fill="#94A3B8" />
      <path d="M58 34Q88 48 84 78Q82 100 64 111" stroke="#E2E8F0" strokeWidth="13" />
      <rect x="22" y="86" width="52" height="7" rx="2" fill="#1E293B" /><rect x="30" y="82" width="28" height="4" rx="1" fill="#5EEAD4" />
      <g transform="rotate(-14 46 48)"><rect x="37" y="20" width="20" height="40" rx="4" fill="#F8FAFC" /><rect x="40" y="8" width="14" height="14" rx="2" fill="#1E293B" /><rect x="37" y="42" width="20" height="6" fill="#EDAE49" /><path d="M39 60H55L52 74H42Z" fill="#64748B" /></g>
      <circle cx="80" cy="82" r="7.5" fill="#1E293B" /><circle cx="80" cy="82" r="3" fill="#64748B" />
      <path d="M45 95L36 111H54Z" fill="#FDE68A" opacity=".8" />
    </Escena>
  )
}

function LaGaleria(p) {
  // La sala del museo: tres cuadros iluminados y una visitante mirando.
  const marco = (x, y, w, h) => <><rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill="#8A5A17" /><rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} fill="#EDAE49" /><rect x={x - 1.5} y={y - 1.5} width={w + 3} height={h + 3} fill="#6B430F" /></>
  return (
    <Escena fondo="#6D2036" {...p}>
      <path d="M0 106H240V135H0Z" fill="#B7793C" /><path d="M0 106H240M0 120H240M40 106L20 135M100 106L92 135M150 106L160 135M205 106L228 135" stroke="#8F5A28" strokeWidth="1.5" />
      <rect y="100" width="240" height="7" fill="#F3E3C8" />
      <path d="M44 0L10 96H84L52 0ZM116 0L70 100H172L128 0ZM196 0L166 96H236L204 0Z" fill="#FDE68A" opacity=".13" />
      {/* retrato renacentista */}
      {marco(18, 26, 46, 58)}
      <rect x="18" y="26" width="46" height="58" fill="#7C8F5A" /><path d="M18 58Q30 50 41 56T64 52V84H18Z" fill="#55683D" />
      <path d="M31 50Q28 32 41 32T51 50L53 64H29Z" fill="#3B2314" /><ellipse cx="41" cy="46" rx="7.5" ry="9.5" fill="#F0C9A0" /><path d="M37.5 45h2M42.5 45h2M38.5 50.5q2.5 1.3 5 0" stroke="#3B2314" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M24 84Q24 62 37 60Q41 66 45 60Q58 62 58 84Z" fill="#8C1D2F" />
      {/* noche de remolinos */}
      {marco(86, 18, 72, 60)}
      <rect x="86" y="18" width="72" height="60" fill="#1D4ED8" />
      <path d="M88 36Q100 24 110 34T126 40Q132 30 122 28T112 40M90 50Q106 42 120 50T156 46M88 28Q96 22 104 25M134 58Q146 52 156 57" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
      <circle cx="144" cy="31" r="10" fill="#FDE047" opacity=".4" /><circle cx="144" cy="31" r="6" fill="#FDE047" />{circ([[96, 42], [130, 24], [132, 48]], 2.6, '#FEF08A')}
      <path d="M86 68Q104 56 122 66T158 62V78H86Z" fill="#14532D" /><path d="M96 78Q94 52 101 42Q108 54 105 78Z" fill="#0B2E1B" />
      {/* cubista */}
      {marco(180, 28, 44, 54)}
      <rect x="180" y="28" width="44" height="54" fill="#F5E6C8" /><path d="M180 28H206L190 56L180 50Z" fill="#EA580C" /><path d="M206 28H224V60L200 48Z" fill="#0EA5E9" /><path d="M190 56L200 48L214 82H184Z" fill="#1E293B" /><path d="M200 48L224 60V82H214Z" fill="#FACC15" /><circle cx="202" cy="44" r="6" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" /><circle cx="203" cy="44" r="2" fill="#1E293B" />
      {/* visitante de espaldas */}
      <path d="M106 135Q104 104 122 103Q140 104 138 135Z" fill="#14B8A6" /><circle cx="122" cy="91" r="10" fill="#2B1A10" /><path d="M113 91Q111 104 115 108H129Q133 104 131 91Z" fill="#2B1A10" />
    </Escena>
  )
}

function OfertaDemanda(p) {
  // El puesto del mercado y, en su pizarra, las dos curvas cruzándose.
  return (
    <Escena fondo="#7DD3FC" {...p}>
      <path d="M0 96H240V135H0Z" fill="#CBB28A" /><path d="M0 96V60H22V46H44V66H66V96Z" fill="#5BB4E0" />
      <rect x="10" y="30" width="5" height="96" fill="#92400E" /><rect x="119" y="30" width="5" height="96" fill="#92400E" />
      {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${12 + i * 18.7} 12h18.7l${(i - 2) * 1.5} 22a9.6 8 0 0 1-19 0Z`} fill={i % 2 ? '#F8FAFC' : '#EF4444'} />)}
      {/* tendera */}
      <path d="M46 92Q46 72 66 71T86 92Z" fill="#16A34A" /><path d="M56 72H76V92H56Z" fill="#F8FAFC" /><circle cx="66" cy="58" r="12" fill="#D9A06F" /><path d="M54 60Q51 43 66 43T78 60Q76 50 66 50T54 60Z" fill="#3B2314" />{circ([[62, 59], [70, 59]], 1.5, '#1E293B')}<path d="M62 64Q66 68 70 64" stroke="#7C2D12" strokeWidth="1.6" strokeLinecap="round" />
      {/* cajas de fruta */}
      <path d="M8 104H126V132H8Z" fill="#B45309" /><path d="M8 113H126M47 104V132M87 104V132" stroke="#7C3A07" strokeWidth="2.5" />
      {circ([[16, 100], [28, 100], [40, 100], [22, 92], [34, 92]], 7, '#EF4444')}{circ([[54, 100], [67, 100], [80, 100], [60, 92], [74, 92]], 7, '#F59E0B')}{circ([[94, 100], [106, 100], [118, 100], [100, 92], [112, 92]], 7, '#65A30D')}
      <path d="M22 86v-3M34 86v-3M100 86v-3M112 86v-3" stroke="#3F2A14" strokeWidth="1.5" />
      {/* pizarra */}
      <path d="M144 112L136 133M220 112L228 133" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
      <rect x="134" y="16" width="98" height="100" rx="5" fill="#92400E" /><rect x="140" y="22" width="86" height="88" rx="2" fill="#17322B" />
      <path d="M152 30V100H220" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M160 38L212 92" stroke="#60A5FA" strokeWidth="5" strokeLinecap="round" /><path d="M160 92L212 38" stroke="#F472B6" strokeWidth="5" strokeLinecap="round" />
      <path d="M152 65H186V100" stroke="#FDE68A" strokeWidth="1.8" strokeDasharray="4 3" /><circle cx="186" cy="65" r="7" fill="#EDAE49" stroke="#17322B" strokeWidth="2.5" />
    </Escena>
  )
}

function CadenaAlimentaria(p) {
  // El prado entero: hierba, conejo, zorro y águila, cada uno mirando a su presa.
  return (
    <Escena fondo="#9BD8F0" {...p}>
      <circle cx="28" cy="24" r="13" fill="#FDE68A" /><path d="M0 74L44 40L84 70L128 36L178 72L212 50L240 66V100H0Z" fill="#6FAFA0" />
      <path d="M0 84Q60 66 124 80T240 74V135H0Z" fill="#5BAE4B" /><path d="M0 108Q70 92 140 106T240 102V135H0Z" fill="#3F8F3A" />
      {/* hierba */}
      {[8, 18, 28, 38].map((x, i) => <path key={x} d={`M${x} 130Q${x - 6} 112 ${x - 7} 102M${x} 130Q${x + 1} 108 ${x + 3} 96M${x} 130Q${x + 7} 114 ${x + 10} 106`} stroke={i % 2 ? '#BEF264' : '#84CC16'} strokeWidth="4" strokeLinecap="round" />)}
      {/* conejo */}
      <ellipse cx="82" cy="112" rx="19" ry="14" fill="#E7DFD3" /><circle cx="100" cy="113" r="6" fill="#FFFFFF" /><path d="M66 90Q56 72 62 68T72 88M74 88Q72 66 79 67T80 90" fill="#E7DFD3" /><path d="M66 86Q61 75 64 73M76 84Q75 73 78 72" stroke="#F5A9B8" strokeWidth="2.5" strokeLinecap="round" /><circle cx="70" cy="98" r="12" fill="#F1EADF" /><circle cx="66" cy="96" r="2" fill="#1C1917" /><circle cx="58.5" cy="100" r="2" fill="#F472B6" /><path d="M70 124H60M94 125H80" stroke="#F1EADF" strokeWidth="6" strokeLinecap="round" />
      {/* zorro al acecho */}
      <path d="M196 106Q232 108 232 82Q222 80 214 90Q206 96 194 96Z" fill="#EA580C" /><path d="M232 82Q222 80 217 87L226 96Q232 92 232 82Z" fill="#FFF7ED" />
      <path d="M142 98Q170 84 202 98L204 116H146Z" fill="#F97316" /><path d="M150 112V128M160 114V128M190 112V128M199 110V128" stroke="#7C2D12" strokeWidth="6" strokeLinecap="round" />
      <path d="M130 76L134 90L122 100L142 110Q158 106 158 92L160 74L148 84H140Z" fill="#F97316" /><path d="M122 100L142 110Q150 108 154 101Q142 102 134 96Z" fill="#FFF7ED" /><circle cx="122.5" cy="100" r="2.5" fill="#1C1917" /><circle cx="140" cy="93" r="2" fill="#1C1917" />
      {/* águila */}
      <path d="M146 40Q120 34 100 10Q128 12 150 28Q156 8 188 2Q180 26 164 38Q168 46 178 52L160 52Q150 52 146 40Z" fill="#6B4423" /><path d="M100 10Q128 12 150 28L148 33Q122 28 100 10ZM188 2Q180 26 164 38L160 34Q172 22 188 2Z" fill="#4A2D14" />
      <circle cx="145" cy="41" r="8" fill="#F8FAFC" /><path d="M138 41L131 46L140 47Z" fill="#F59E0B" /><circle cx="142.5" cy="40" r="1.5" fill="#1C1917" />
    </Escena>
  )
}

function PlacasMovimiento(p) {
  // Corte de la Tierra: la placa del océano se hunde y alimenta el volcán.
  return (
    <Escena fondo="#FDBA8C" {...p}>
      <circle cx="40" cy="26" r="12" fill="#FEF3C7" />
      <path d="M176 24Q160 22 162 11T182 4Q190 -8 206 -2T226 10Q232 22 214 23Z" fill="#6B5B63" />
      <path d="M132 58L152 52L170 28H184L206 52L240 46V84H132Z" fill="#7A5C3E" /><path d="M170 28H184L190 35L183 40L177 35L171 41L165 35Z" fill="#EF4444" />
      <path d="M208 50L226 34L240 44V56H200Z" fill="#93714E" /><path d="M221 38.5L226 34L233 39L228 42Z" fill="#F8FAFC" />
      {circ([[164, 18], [190, 16], [177, 13]], 2.5, '#F97316')}
      <path d="M0 48Q10 44 20 48T40 48T60 48T80 48T100 48T120 48T146 56L132 78H0Z" fill="#2B8FD0" /><path d="M0 48Q10 44 20 48T40 48T60 48T80 48T100 48T120 48T138 55" stroke="#BAE6FD" strokeWidth="2.5" />
      <path d="M0 104H240V135H0Z" fill="#C2410C" /><path d="M0 84H240V110H0Z" fill="#E2601F" /><path d="M10 124Q50 112 88 124M150 122Q190 112 232 124" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" />
      <path d="M126 76L140 54Q190 60 240 54V98H176Q150 94 126 76Z" fill="#A97C4F" /><path d="M140 66Q190 72 240 66M150 80Q190 86 240 80" stroke="#8B6238" strokeWidth="2.5" />
      <path d="M0 74H100Q138 78 182 135H150Q118 98 94 96H0Z" fill="#475569" /><path d="M0 74H100Q138 78 182 135" stroke="#94A3B8" strokeWidth="3" /><path d="M0 86H98Q126 90 160 132" stroke="#334155" strokeWidth="2" />
      <path d="M164 108Q184 92 177 30" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" /><path d="M164 108Q184 92 177 30" stroke="#FDBA3B" strokeWidth="3" strokeLinecap="round" /><circle cx="166" cy="107" r="8" fill="#FDBA3B" />
      <Flecha x1={24} y1={86} x2={66} y2={86} c="#FFFFFF" w={5} /><Flecha x1={228} y1={88} x2={196} y2={88} c="#FFFFFF" w={5} />
    </Escena>
  )
}

function MaquinaLoca(p) {
  // La máquina da la orden en inglés y una mano pulsa el botón rojo.
  return (
    <Escena fondo="#4C2A85" {...p}>
      <path d="M0 116H240V135H0Z" fill="#351C61" />{circ([[14, 20], [28, 92], [226, 24], [214, 100], [10, 60], [230, 66]], 3, '#8B5CF6')}
      <path d="M62 22Q48 22 48 8M178 22Q192 22 192 8" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" /><circle cx="48" cy="9" r="6" fill="#FACC15" /><circle cx="192" cy="9" r="6" fill="#34D399" />
      <rect x="32" y="18" width="176" height="106" rx="16" fill="#F472B6" /><rect x="32" y="106" width="176" height="18" rx="9" fill="#BE3A83" />
      {circ([[42, 28], [198, 28], [42, 98], [198, 98]], 3, '#9D2B69')}
      <rect x="50" y="26" width="140" height="28" rx="7" fill="#10203A" /><T x={120} y={44.5} s={12} c="#7CF5C4">Press the red one!</T>
      <circle cx="74" cy="83" r="19" fill="#7F1D1D" /><circle cx="74" cy="80" r="17" fill="#EF4444" /><path d="M63 75Q66 68 74 67" stroke="#FECACA" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="105" y="66" width="28" height="30" rx="7" fill="#1E3A8A" /><rect x="105" y="63" width="28" height="28" rx="7" fill="#3B82F6" />
      <circle cx="154" cy="68" r="7" fill="#FACC15" /><circle cx="154" cy="68" r="11" fill="#FACC15" opacity=".35" /><circle cx="154" cy="90" r="7" fill="#14532D" />
      <rect x="173" y="62" width="14" height="36" rx="7" fill="#1E293B" /><path d="M180 84L190 66" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" /><circle cx="191" cy="64" r="8" fill="#F97316" />
      {/* la mano */}
      <path d="M92 137L78 112Q74 104 71 90Q70 83 75 82T82 87L86 101L94 99Q99 98 101 102L108 101Q112 101 114 105L118 137Z" fill="#F1C7A5" stroke="#8A5230" strokeWidth="2" strokeLinejoin="round" /><path d="M94 100L97 110M102 103L105 111" stroke="#8A5230" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M52 66L45 61M55 60L51 53M94 66L99 60" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </Escena>
  )
}

function QuienLoPenso(p) {
  // El busto del filósofo ante su templo, con la idea en el aire.
  return (
    <Escena fondo="#2A2E6E" {...p}>
      <circle cx="82" cy="60" r="58" fill="#3B4199" /><path d="M0 116H240V135H0Z" fill="#1B1E4D" />
      <path d="M4 40L82 6L160 40Z" fill="#5A61C2" /><path d="M4 40H160V48H4Z" fill="#767DDB" />{[12, 34, 118, 140].map(x => <path key={x} d={`M${x} 48h13v66h-13ZM${x - 2} 48h17v5h-17ZM${x - 2} 109h17v6h-17Z`} fill="#6870CF" />)}
      {/* busto de mármol */}
      <path d="M42 127Q44 104 66 100V88H98V100Q120 104 122 127Z" fill="#E8E4DA" /><path d="M82 100Q100 100 100 88H98V100Q120 104 122 127H96Q98 110 82 100Z" fill="#C9C3B4" />
      <path d="M58 58Q55 28 82 28T106 58L104 76Q100 104 82 106T60 76Z" fill="#F4F1EA" /><path d="M88 29Q107 32 106 58L104 76Q100 104 84 106Q98 88 96 64Q96 42 88 29Z" fill="#CFC9BA" />
      <path d="M56 60Q50 28 82 25T108 60Q106 46 98 42Q90 46 82 41Q73 46 66 42Q59 46 56 60Z" fill="#D9D4C6" />
      <path d="M58 72Q62 84 72 82Q82 77 92 82Q102 84 106 72Q108 114 82 118Q56 114 58 72Z" fill="#D9D4C6" /><path d="M66 90Q70 100 68 108M76 94V112M88 94V112M98 90Q94 100 96 108" stroke="#ABA48F" strokeWidth="2" strokeLinecap="round" />
      <path d="M64 56Q70 51 77 56M87 56Q94 51 100 56" stroke="#8E866F" strokeWidth="3" strokeLinecap="round" /><path d="M67 62H76M88 62H97" stroke="#8E866F" strokeWidth="3" strokeLinecap="round" /><path d="M82 58L78 74H86" stroke="#ABA48F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M76 87Q82 90 88 87" stroke="#8E866F" strokeWidth="2.5" strokeLinecap="round" />
      {/* la idea */}
      {circ([[124, 62]], 4, '#F8FAFC')}{circ([[136, 54]], 6, '#F8FAFC')}<path d="M160 74Q140 72 144 54Q140 36 158 32Q166 12 188 18Q208 8 218 26Q236 32 230 50Q234 68 216 72Q204 82 190 76Q174 84 160 74Z" fill="#F8FAFC" />
      <path d="M187 26A17 17 0 0 0 177 57V62H197V57A17 17 0 0 0 187 26Z" fill="#EDAE49" /><path d="M182 57V48L178 43M192 57V48L196 43M182 48Q187 52 192 48" stroke="#8A5A17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M179 66H195M182 71H192" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M212 34L218 30M215 45H222M162 34L156 30M159 45H152" stroke="#EDAE49" strokeWidth="3" strokeLinecap="round" />
    </Escena>
  )
}

function CicloRocas(p) {
  // El ciclo con las tres muestras de verdad: granito, arenisca en capas y gneis.
  const roca = 'M-27 8L-22 -13L-4 -21L18 -16L28 2L20 18L-14 20Z'
  return (
    <Escena fondo="#3A2A24" {...p}>
      <path d="M0 0H240V62Q200 74 160 64T80 68T0 60Z" fill="#8FC7DE" /><path d="M0 60L30 40L52 54L86 26L98 26L132 58L176 46L240 62V70H0Z" fill="#6E8B57" />
      <path d="M0 62Q60 54 120 64T240 62V135H0Z" fill="#6B4A36" /><path d="M0 88Q60 80 120 90T240 88V135H0Z" fill="#523628" /><path d="M0 118Q60 108 120 118T240 114V135H0Z" fill="#D9480F" /><path d="M12 129Q50 118 86 130M150 128Q190 118 230 128" stroke="#FDBA3B" strokeWidth="4" strokeLinecap="round" />
      <path d="M62 60Q70 36 90 32" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" /><path d="M152 32Q174 38 182 58" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" /><path d="M158 104Q120 124 82 106" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
      <path d="M84 23L98 31L86 41ZM171 55L184 67L191 51ZM90 97L73 103L86 115Z" fill="#FFFFFF" />
      <g transform="translate(121 34) scale(1.05)"><path d={roca} fill="#D6CFC9" stroke="#2A1B14" strokeWidth="2.5" strokeLinejoin="round" />{[[-14, -4, '#F08A8A'], [-2, -12, '#3F3A38'], [10, -6, '#F08A8A'], [-8, 9, '#3F3A38'], [5, 5, '#FFFFFF'], [17, 5, '#3F3A38'], [-18, 6, '#FFFFFF'], [12, 13, '#F08A8A'], [2, -3, '#8A827C'], [-1, 14, '#8A827C']].map(([x, y, c], i) => <path key={i} d={`M${x - 3.5} ${y}l3-3.5 4 1 .5 4-4 2.5Z`} fill={c} />)}</g>
      <g transform="translate(192 88) scale(1.05)"><path d={roca} fill="#E9B872" /><path d="M-25 -1Q0 -8 26 -2L28 2L25 8Q0 2 -27 7Z" fill="#C98543" /><path d="M-20 -14L-4 -21L18 -16L20 -13Q0 -18 -22 -10ZM-23 12Q0 8 22 14L20 18L-14 20Z" fill="#A9622B" /><path d={roca} stroke="#2A1B14" strokeWidth="2.5" strokeLinejoin="round" /></g>
      <g transform="translate(48 88) scale(1.05)"><path d={roca} fill="#9AA0B5" /><path d="M-24 -3Q-10 -14 2 -4T27 -4M-26 6Q-12 -4 2 6T26 6M-18 15Q-6 6 6 15T20 14M-14 -15Q-2 -20 8 -13T22 -10" stroke="#4B5069" strokeWidth="4" /><path d={roca} stroke="#2A1B14" strokeWidth="2.5" strokeLinejoin="round" /></g>
    </Escena>
  )
}

function QueEstilo(p) {
  // Una calle con tres estilos: templo griego, catedral gótica y arco califal.
  return (
    <Escena fondo="#F2A65A" {...p}>
      <circle cx="196" cy="28" r="16" fill="#FEF3C7" /><path d="M0 70L50 52L110 66L170 50L240 68V118H0Z" fill="#D9824A" /><path d="M0 116H240V135H0Z" fill="#7A4B2A" />
      {/* templo */}
      <path d="M4 58L42 36L80 58Z" fill="#FFF6E3" /><path d="M16 56L42 41L68 56Z" fill="#DCC9A3" /><rect x="6" y="58" width="72" height="8" fill="#FFF6E3" />{[9, 23, 37, 51, 65].map(x => <g key={x}><path d={`M${x} 66h10v42h-10Z`} fill="#FFF6E3" /><path d={`M${x + 6} 66h4v42h-4Z`} fill="#DCC9A3" /></g>)}<path d="M4 108H80V113H4ZM0 113H84V119H0Z" fill="#FFF6E3" />
      {/* catedral */}
      <path d="M90 119V36L99 10L108 36V52L121 32L134 52V36L143 10L152 36V119Z" fill="#8FA3C4" /><path d="M99 10L108 36V119H103V36ZM143 10L152 36V119H147V36Z" fill="#6F84A8" /><path d="M99 4V12M143 4V12" stroke="#5B6E90" strokeWidth="2" />
      <circle cx="121" cy="64" r="10" fill="#26345A" /><path d="M121 54V74M111 64H131M114 57L128 71M128 57L114 71" stroke="#F472B6" strokeWidth="1.8" /><circle cx="121" cy="64" r="3" fill="#FACC15" />
      <path d="M95 60V46Q99 38 103 46V60ZM139 60V46Q143 38 147 46V60Z" fill="#26345A" /><path d="M111 119V94Q113 84 121 78Q129 84 131 94V119Z" fill="#26345A" /><path d="M94 119V98Q95 90 99 86Q103 90 104 98V119ZM138 119V98Q139 90 143 86Q147 90 148 98V119Z" fill="#3B4C78" />
      {/* arco de herradura */}
      <rect x="164" y="48" width="70" height="71" fill="#F6E2BC" />{[166, 178, 190, 202, 214, 226].map(x => <path key={x} d={`M${x} 48v-9l3.5-4 3.5 4v9Z`} fill="#F6E2BC" />)}
      {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (0.86 + i * 1.28 / 11), b = a + Math.PI * 1.28 / 11, q = (r, t) => `${(199 + r * Math.cos(t)).toFixed(1)} ${(85 + r * Math.sin(t)).toFixed(1)}`; return <path key={i} d={`M${q(20, a)}L${q(30, a)}L${q(30, b)}L${q(20, b)}Z`} fill={i % 2 ? '#FFF6E3' : '#C2352B'} /> })}
      <path d="M183 119V96A20 20 0 1 1 215 96V119Z" fill="#4A2413" /><path d="M178 96h7v23h-7ZM213 96h7v23h-7Z" fill="#B98B52" />
    </Escena>
  )
}

function RayosX(p) {
  // La radiografía del propio juego (LadyofHats y M. Häggström, dominio
  // público) en el negatoscopio, con la mira sobre las costillas.
  return (
    <Escena fondo="#06182E" {...p}>
      <rect x="8" y="7" width="224" height="121" rx="8" fill="#0A2C50" /><path d="M8 40H232M8 74H232M8 108H232M50 7V128M190 7V128" stroke="#1B4F84" strokeOpacity=".5" />
      <ellipse cx="120" cy="82" rx="74" ry="60" fill="#1C5C93" opacity=".45" />
      <clipPath id="placa-escena"><rect x="8" y="7" width="224" height="121" rx="8" /></clipPath>
      <image href="/rayos-x/radiografia.webp" x="42" y="9" width="156" height="134" clipPath="url(#placa-escena)" />
      <path d="M8 58H232" stroke="#67E8F9" strokeWidth="2" /><rect x="8" y="58" width="224" height="14" fill="#67E8F9" opacity=".14" />
      <circle cx="137" cy="88" r="17" stroke="#EDAE49" strokeWidth="3.5" /><path d="M137 64V76M137 100V112M113 88H125M149 88H161" stroke="#EDAE49" strokeWidth="3.5" strokeLinecap="round" />
      <T x={24} y={28} s={14} c="#E0F2FE" w={900}>R</T>
      <path d="M8 15Q8 7 16 7H224Q232 7 232 15V120Q232 128 224 128H16Q8 128 8 120Z" stroke="#CBD5E1" strokeWidth="3" />
    </Escena>
  )
}

function Termometro(p) {
  // Del hielo al fuego: un termómetro con dos escalas en medio.
  return (
    <Escena fondo="#1D6FB8" {...p}>
      <path d="M120 0H240V135H120Z" fill="#D9480F" />
      {/* frío */}
      <path d="M0 104Q30 92 60 102T120 98V135H0Z" fill="#E0F2FE" /><path d="M14 104L30 66L46 104ZM40 104L52 80L66 104Z" fill="#7CC4EE" /><path d="M30 66L46 104H32ZM52 80L66 104H54Z" fill="#4DA3DA" />
      {[[26, 34, 14], [66, 52, 9], [60, 18, 7]].map(([x, y, r]) => <path key={x} d={[0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r, s = Math.sin(a * Math.PI / 180) * r; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}` }).join('')} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />)}
      {/* calor */}
      <path d="M198 128Q168 124 172 94Q174 80 186 68Q186 80 194 82Q190 56 210 38Q210 62 222 76Q232 90 226 108Q220 126 198 128Z" fill="#FDBA3B" /><path d="M198 128Q182 122 186 106Q190 96 198 88Q200 98 206 100Q214 108 210 118Q206 126 198 128Z" fill="#FFF3C4" /><path d="M172 30q6-6 0-12t0-12M230 28q6-6 0-12t0-10" stroke="#FDBA3B" strokeWidth="3.5" strokeLinecap="round" />
      {/* termómetro */}
      <path d="M106 18A14 14 0 0 1 134 18V88A23 23 0 1 1 106 88Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
      <path d="M115 44H125V94H115Z" fill="#EF4444" /><circle cx="120" cy="106" r="16" fill="#EF4444" /><path d="M110 104A10 10 0 0 1 116 97" stroke="#FECACA" strokeWidth="3" strokeLinecap="round" />
      <path d="M106 26H113M106 38H111M106 50H113M106 62H111M106 74H113M134 26H127M134 38H129M134 50H127M134 62H129M134 74H127" stroke="#0F172A" strokeWidth="2" />
      <T x={88} y={34} s={17} c="#FFFFFF" w={900}>°C</T><T x={150} y={34} s={17} c="#FFFFFF" w={900}>K</T>
    </Escena>
  )
}

function CuentasClaras(p) {
  // La hucha, las monedas que crecen y el recibo con la cuenta.
  const pila = (x, n) => Array.from({ length: n }, (_, i) => <g key={i}><rect x={x} y={114 - i * 8} width="26" height="9" rx="4" fill="#B7791F" /><rect x={x} y={112 - i * 8} width="26" height="8" rx="4" fill="#FACC15" /></g>)
  return (
    <Escena fondo="#0F766E" {...p}>
      <circle cx="74" cy="62" r="66" fill="#14897F" /><path d="M0 116H240V135H0Z" fill="#0A544E" />
      <path d="M36 98V120M56 104V120M92 104V120M108 98V120" stroke="#C02672" strokeWidth="12" strokeLinecap="round" />
      <path d="M20 70Q8 68 12 58T22 58" stroke="#DB2777" strokeWidth="4" strokeLinecap="round" /><ellipse cx="72" cy="76" rx="52" ry="38" fill="#F472B6" /><path d="M24 88Q40 114 72 114T122 86Q112 104 72 104T24 88Z" fill="#DB2777" opacity=".5" />
      <path d="M88 44L98 24L112 48Z" fill="#DB2777" /><ellipse cx="121" cy="78" rx="12" ry="14" fill="#EC4899" />{circ([[118, 78], [125, 78]], 2.3, '#831843')}<circle cx="101" cy="66" r="4" fill="#1E293B" /><circle cx="102.5" cy="64.5" r="1.4" fill="#FFFFFF" /><path d="M46 52Q58 44 72 44" stroke="#FBCFE8" strokeWidth="4" strokeLinecap="round" />
      <rect x="56" y="37" width="30" height="5" rx="2.5" fill="#831843" />
      <circle cx="71" cy="21" r="16" fill="#B7791F" /><circle cx="71" cy="20" r="15" fill="#FACC15" /><T x={71} y={27} s={19} c="#854D0E" w={900}>€</T>
      {pila(142, 2)}{pila(172, 5)}{pila(202, 9)}
      <path d="M148 82Q180 72 208 24" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" /><path d="M197 25L211 18L215 34Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
    </Escena>
  )
}

function Reaccion(p) {
  // Una emergencia de verdad: alguien en el suelo, quien ayuda y el reloj.
  return (
    <Escena fondo="#A7DDF0" {...p}>
      <path d="M0 40H26V22H54V46H82V30H104V84H0Z" fill="#7DC3DD" /><path d="M0 82H240V135H0Z" fill="#94A3B8" /><path d="M0 82H240V89H0Z" fill="#CBD5E1" /><path d="M6 128H50M196 128H236" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
      {/* tumbado, sobre la acera */}
      <path d="M118 112H170" stroke="#1D4ED8" strokeWidth="14" strokeLinecap="round" /><path d="M170 112H180" stroke="#1E293B" strokeWidth="13" strokeLinecap="round" /><rect x="70" y="101" width="54" height="21" rx="9" fill="#F59E0B" /><path d="M92 121H120" stroke="#F1C7A5" strokeWidth="7" strokeLinecap="round" /><circle cx="57" cy="110" r="13" fill="#F1C7A5" /><path d="M45 116Q40 98 57 96Q50 104 51 118Z" fill="#5B3417" /><path d="M55 106h5M63 106h4M60 115h4" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      {/* quien ayuda, de rodillas, con las manos en el pecho */}
      <path d="M122 84Q146 82 146 100H112" stroke="#1E293B" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><path d="M96 54Q108 42 124 50L136 84H110Z" fill="#EF4444" /><path d="M106 58L97 78L98 98M114 60L104 78L101 98" stroke="#EF4444" strokeWidth="8" strokeLinejoin="round" /><path d="M98 84V99M103 84L101 99" stroke="#C68A5B" strokeWidth="7" strokeLinecap="round" />
      <path d="M118 60h6v5h5v6h-5v5h-6v-5h-5v-6h5Z" fill="#FFFFFF" /><circle cx="101" cy="37" r="13" fill="#C68A5B" /><path d="M95 26Q112 18 115 36Q115 44 111 47Q110 36 101 34Q95 33 95 26Z" fill="#2B1A10" />{circ([[93, 38], [100, 40]], 1.6, '#1E293B')}
      {/* reloj y botiquín */}
      <rect x="194" y="3" width="12" height="9" rx="2" fill="#0F172A" /><circle cx="200" cy="40" r="31" fill="#0F172A" /><circle cx="200" cy="40" r="25" fill="#FFFFFF" /><path d="M200 40V15A25 25 0 0 1 221.7 52.5Z" fill="#EF4444" /><path d="M200 40L221 52" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" /><circle cx="200" cy="40" r="4" fill="#0F172A" />
      <path d="M203 94V88H217V94" stroke="#7F1D1D" strokeWidth="4" /><rect x="190" y="93" width="40" height="29" rx="5" fill="#DC2626" /><path d="M210 98V117M200.5 107.5H219.5" stroke="#FFFFFF" strokeWidth="7" />
    </Escena>
  )
}

function LeeElMovimiento(p) {
  // El ciclista y, encima, la gráfica de su trayecto: sube, se para y vuelve.
  return (
    <Escena fondo="#12325C" {...p}>
      <path d={[24, 48, 72, 96, 120, 144, 168, 192, 216].map(x => `M${x} 0V84`).join('') + [14, 31, 48, 65].map(y => `M0 ${y}H240`).join('')} stroke="#24507F" />
      <path d="M24 78L92 24H148L218 62V84H24Z" fill="#EDAE49" opacity=".16" />
      <path d="M24 8V82H228" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><T x={12} y={18} s={14} c="#CBD5E1">x</T><T x={229} y={76} s={14} c="#CBD5E1">t</T>
      <path d="M24 78L92 24" stroke="#4ADE80" strokeWidth="6" strokeLinecap="round" /><path d="M148 24L216 62" stroke="#F87171" strokeWidth="6" strokeLinecap="round" /><path d="M92 24H148" stroke="#EDAE49" strokeWidth="6" strokeLinecap="round" />{circ([[92, 24], [148, 24]], 5, '#FFFFFF')}
      <path d="M0 98Q60 88 120 96T240 92V135H0Z" fill="#2F8F5B" /><path d="M0 118H240V135H0Z" fill="#334155" /><path d="M6 127H30M54 127H78M150 127H174M198 127H222" stroke="#FDE68A" strokeWidth="3" />
      {/* ciclista */}
      <circle cx="92" cy="108" r="14" stroke="#F8FAFC" strokeWidth="4" /><circle cx="140" cy="108" r="14" stroke="#F8FAFC" strokeWidth="4" /><path d="M92 108L104 88H130L112 109ZM104 88L112 109M126 78L140 108M126 78H134M99 84H108" stroke="#38BDF8" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M103 80L118 92L112 108H119" stroke="#1E293B" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /><path d="M103 80Q104 64 116 61" stroke="#EF4444" strokeWidth="12" strokeLinecap="round" /><path d="M116 64L122 76L131 78" stroke="#F1C7A5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="125" cy="53" r="8.5" fill="#F1C7A5" /><path d="M114 53Q114 41 126 42Q136 43 135 51Z" fill="#FACC15" />
      <path d="M50 92H70M42 102H68M52 112H70" stroke="#F8FAFC" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
    </Escena>
  )
}

function LaBiblioteca(p) {
  // La estantería de madera con un hueco y el libro que va en él.
  const libro = (x, y, w, h, c, banda = '#FDE68A') => <g key={x + '-' + y}><rect x={x} y={y - h} width={w} height={h} rx="1.5" fill={c} /><path d={`M${x} ${y - h + 8}h${w}M${x} ${y - 9}h${w}`} stroke={banda} strokeWidth="2.5" /><path d={`M${x + 1.5} ${y - h + 1}V${y}`} stroke="#FFFFFF" strokeOpacity=".25" strokeWidth="2" /></g>
  return (
    <Escena fondo="#4A2A17" {...p}>
      <rect x="8" y="6" width="224" height="50" fill="#2E190C" /><rect x="8" y="66" width="224" height="54" fill="#2E190C" />
      {libro(14, 56, 13, 42, '#B91C1C')}{libro(28, 56, 16, 46, '#1D4ED8')}{libro(45, 56, 12, 38, '#047857')}{libro(58, 56, 15, 44, '#7E22CE')}{libro(74, 56, 12, 40, '#C2410C')}
      <g transform="rotate(12 94 56)">{libro(91, 55, 13, 42, '#0E7490')}</g>
      {/* busto y tintero con pluma */}
      <path d="M132 56V45H160V56Z" fill="#1E293B" /><path d="M137 45Q137 38 146 38T155 45Z" fill="#334155" /><path d="M147 40Q152 18 170 9Q172 26 153 35Z" fill="#F8FAFC" /><path d="M147 41Q155 24 169 10" stroke="#94A3B8" strokeWidth="1.5" />
      {libro(176, 56, 15, 45, '#BE123C')}{libro(192, 56, 13, 40, '#A16207', '#1E293B')}{libro(206, 56, 18, 46, '#4338CA')}
      {libro(14, 120, 16, 46, '#0F766E')}{libro(31, 120, 13, 42, '#9F1239')}{libro(45, 120, 17, 48, '#1E40AF')}{libro(63, 120, 12, 40, '#A16207', '#1E293B')}
      {libro(160, 120, 14, 44, '#6D28D9')}{libro(175, 120, 17, 48, '#15803D')}{libro(193, 120, 13, 41, '#C2410C')}{libro(207, 120, 18, 46, '#0369A1')}
      <rect x="82" y="70" width="34" height="50" rx="2" stroke="#EDAE49" strokeWidth="2.5" strokeDasharray="5 4" />
      <path d="M0 0H240V7H0ZM0 56H240V67H0ZM0 120H240V135H0ZM0 0H9V135H0ZM231 0H240V135H231Z" fill="#9A5B2C" /><path d="M0 56H240M0 120H240" stroke="#C98549" strokeWidth="2.5" />
      {/* el libro que se coloca */}
      <g transform="rotate(-9 126 76)"><rect x="104" y="44" width="48" height="64" rx="4" fill="#7F1D1D" /><rect x="100" y="41" width="48" height="64" rx="4" fill="#DC2626" /><path d="M107 41V105" stroke="#991B1B" strokeWidth="3" /><rect x="113" y="49" width="29" height="48" rx="2" stroke="#EDAE49" strokeWidth="2" />
        {/* molino */}
        <path d="M121 91L124 68H132L135 91Z" fill="#FEF3C7" /><path d="M123 68L128 61L133 68Z" fill="#EDAE49" /><path d="M117 57L139 79M139 57L117 79" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" /></g>
      <path d={destello(164, 80, 9)} fill="#FDE68A" />
    </Escena>
  )
}

function Spicy(p) {
  // Una vida de decisiones con el dinero: alguien ante la bifurcación y, al
  // fondo, una moneda que hace de sol.
  return (
    <Escena fondo="#2B1B4D" {...p}>
      <path d="M0 26H240V135H0Z" fill="#5A2A66" /><path d="M0 44H240V135H0Z" fill="#9B3A6A" /><path d="M0 60H240V135H0Z" fill="#DB5C5C" /><path d="M0 74H240V135H0Z" fill="#F08A4B" />
      <path d="M18 14h.1M52 24h.1M88 10h.1M162 12h.1M206 22h.1M228 8h.1M34 36h.1" stroke="#FDE9C9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="120" cy="58" r="36" fill="#EDAE49" opacity=".3" /><circle cx="120" cy="58" r="28" fill="#B97A1C" /><circle cx="120" cy="58" r="25" fill="#F6C659" /><circle cx="120" cy="58" r="20" stroke="#B97A1C" strokeWidth="2" />
      <path d="M129 48A12.5 12.5 0 1 0 129 68M103 55H121M103 61H120" stroke="#8A5410" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 74L26 58L48 72L74 54L104 78V135H0Z" fill="#4A2352" /><path d="M240 78L214 64L190 78L168 70L136 80V135H240Z" fill="#4A2352" />
      {/* la casa */}
      <path d="M18 70L38 54L58 70V88H18Z" fill="#1D1233" /><path d="M46 58V52H51V64" fill="#1D1233" /><path d="M26 72h8v8h-8ZM42 72h8v16h-8Z" fill="#F6C659" />
      {/* la ciudad */}
      <path d="M178 90V44H192V90ZM194 90V28H208V90ZM210 90V52H226V90Z" fill="#1D1233" /><path d="M201 28V20" stroke="#1D1233" strokeWidth="2" />
      <path d="M182 50h2M187 50h2M182 58h2M187 66h2M182 74h2M198 36h2M203 36h2M198 46h2M203 54h2M198 62h2M203 70h2M214 58h2M220 58h2M214 68h2M220 76h2" stroke="#F6C659" strokeWidth="3" />
      <path d="M0 88Q60 78 120 86T240 84V135H0Z" fill="#2A1640" />
      {/* el camino que se abre */}
      <path d="M84 135Q108 116 111 106Q90 94 44 88L56 86Q104 90 121 101Q140 90 186 86L198 88Q152 94 130 106Q134 118 158 135Z" fill="#6B3F7A" />
      <path d="M121 134V127M60 88.5L72 91M82 93.5L94 97M182 88.5L170 91M160 93.5L148 97" stroke="#F6C659" strokeWidth="2.5" strokeLinecap="round" />
      {/* quien decide, de espaldas */}
      <path d="M115 122L113 134M125 122L127 134" stroke="#0E0820" strokeWidth="6" strokeLinecap="round" /><path d="M108 92Q120 86 132 92L130 124H110Z" fill="#0E0820" /><path d="M109 94L104 114M131 94L136 114" stroke="#0E0820" strokeWidth="5" strokeLinecap="round" /><circle cx="120" cy="80" r="7.5" fill="#0E0820" /><path d="M118 86h4v6h-4Z" fill="#0E0820" />
      <rect x="112" y="95" width="16" height="19" rx="4" fill="#DB5C5C" /><path d="M115 107H125" stroke="#9B3A4A" strokeWidth="2" />
    </Escena>
  )
}

function QueVes(p) {
  // Como una lámina de vocabulario: el parque al atardecer, la lupa en la
  // cometa y las etiquetas con lo que falta por nombrar.
  const etiqueta = (x, y, w, t, c = '#F8FAFC', tc = '#0F2A3A') => <><rect x={x} y={y} width={w} height="17" rx="4" fill={c} /><T x={x + w / 2} y={y + 12.5} s={11} c={tc}>{t}</T></>
  return (
    <Escena fondo="#BFE4E3" {...p}>
      <path d="M0 0H240V30H0Z" fill="#8CCBD6" /><path d="M0 24Q60 16 120 26T240 20V44H0Z" fill="#A6D8DB" />
      <path d="M0 70L18 52L34 60L58 38L80 58L104 46L130 66L164 48L196 64L240 50V100H0Z" fill="#6FB1AE" />
      <path d="M0 80Q14 66 28 74Q38 58 56 70Q70 60 84 72Q104 62 120 74Q140 62 160 74Q184 62 204 74Q222 64 240 74V110H0Z" fill="#2F7F78" />
      <path d="M0 92Q80 80 160 90T240 88V135H0Z" fill="#57A05A" /><path d="M96 135Q112 112 170 104T240 100V135Z" fill="#3B8FB0" /><path d="M128 124Q150 114 176 113M160 128Q190 118 222 117" stroke="#9AD3E4" strokeWidth="2" strokeLinecap="round" />
      {/* árbol */}
      <path d="M26 118V74M26 94L16 82M26 88L38 76" stroke="#5B3A24" strokeWidth="6" strokeLinecap="round" /><path d="M2 66Q-2 48 14 44Q18 26 36 32Q54 32 54 50Q62 66 46 74Q30 84 18 76Q4 78 2 66Z" fill="#1F5F4B" /><path d="M10 58Q10 46 22 44Q28 34 40 40Q36 52 24 56Q18 64 10 58Z" fill="#358263" />
      {/* banco y farola */}
      <path d="M62 100H98M62 94H98M62 107H100" stroke="#8A4B2A" strokeWidth="4" strokeLinecap="round" /><path d="M66 108V120M95 108V120" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <path d="M112 116V64Q112 58 118 58" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" /><path d="M114 58h12l-2 10h-8Z" fill="#F6C659" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
      {/* cometa bajo la lupa */}
      <path d="M176 72Q168 92 150 98" stroke="#0F2A3A" strokeWidth="1.5" />
      <path d="M208 70L230 95" stroke="#0F2A3A" strokeWidth="11" strokeLinecap="round" /><path d="M213 76L229 94" stroke="#EDAE49" strokeWidth="5" strokeLinecap="round" />
      <circle cx="184" cy="42" r="37" fill="#0F2A3A" /><circle cx="184" cy="42" r="33" stroke="#EDAE49" strokeWidth="2.5" /><circle cx="184" cy="42" r="30" fill="#D9F1F0" /><path d="M155 50Q170 42 184 50T213 46V52A30 30 0 0 1 157 55Z" fill="#B7DFE0" />
      <path d="M190 16L206 34L178 66L168 30Z" fill="#D94841" /><path d="M190 16L206 34L187 32ZM187 32L178 66L168 30Z" fill="#F6C659" /><path d="M190 16L178 66M168 30L206 34" stroke="#5B1A17" strokeWidth="1.5" /><path d="M178 66Q172 68 173 72" stroke="#0F2A3A" strokeWidth="1.5" /><path d="M160 34A26 26 0 0 1 172 20" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      {/* etiquetas */}
      <path d="M62 34L46 42M80 88V82" stroke="#0F2A3A" strokeWidth="1.5" />{etiqueta(58, 22, 34, 'tree')}{etiqueta(62, 71, 42, 'bench')}
      {etiqueta(150, 108, 50, 'kite?', '#EDAE49', '#3B2008')}
    </Escena>
  )
}

function NombraCompuesto(p) {
  // El frasco del laboratorio con su fórmula y la etiqueta del nombre en blanco.
  return (
    <Escena fondo="#173B45" {...p}>
      <path d="M0 0H240V40H0Z" fill="#12303A" /><path d="M0 40H240V46H0Z" fill="#0C232B" />
      <path d="M10 40V16H26V40ZM30 40V8H42V40ZM214 40V12H230V40ZM196 40V20H210V40Z" fill="#285866" /><path d="M12 30H24M32 26H40M216 28H228M198 32H208" stroke="#5FA7B5" strokeWidth="5" />
      <path d="M0 112H240V135H0Z" fill="#C68B52" /><path d="M0 112H240V117H0Z" fill="#E0AC74" />
      {/* frasco de óxido de hierro */}
      <path d="M36 14H84V28H36Z" fill="#0C1B22" /><path d="M40 28H80V36Q102 42 102 60V114Q102 120 96 120H24Q18 120 18 114V60Q18 42 40 36Z" fill="#E8F4F3" opacity=".28" />
      <path d="M22 72Q40 64 60 72T98 70V113Q98 117 94 117H26Q22 117 22 113Z" fill="#A63A1E" /><path d="M22 72Q40 64 60 72T98 70V78Q80 84 60 78T22 80Z" fill="#CF5A2E" />
      <path d="M40 30V36Q18 42 18 60V114Q18 120 24 120H96Q102 120 102 114V60Q102 42 80 36V30" stroke="#D5ECEC" strokeWidth="3" strokeLinejoin="round" /><path d="M27 58Q28 48 38 45" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <rect x="26" y="78" width="68" height="32" rx="3" fill="#FFF8E7" /><path d="M26 82H94" stroke="#EDAE49" strokeWidth="3" />
      <T x={46} y={103} s={18} c="#7A2412" w={900}>Fe</T><T x={62} y={107} s={11} c="#7A2412" w={900}>2</T><T x={74} y={103} s={18} c="#7A2412" w={900}>O</T><T x={86} y={107} s={11} c="#7A2412" w={900}>3</T>
      {/* las cargas que se cruzan */}
      <circle cx="140" cy="38" r="20" fill="#E0703A" /><path d="M126 32A15 15 0 0 1 136 24" stroke="#FFD9C2" strokeWidth="3" strokeLinecap="round" /><T x={138} y={45} s={17} c="#FFFFFF" w={900}>Fe</T><T x={164} y={24} s={14} c="#FFC9A8" w={900}>3+</T>
      <circle cx="206" cy="62" r="15" fill="#D6455D" /><path d="M196 57A11 11 0 0 1 203 51" stroke="#FFD1D8" strokeWidth="3" strokeLinecap="round" /><T x={206} y={68} s={16} c="#FFFFFF" w={900}>O</T><T x={226} y={50} s={14} c="#FFB3BF" w={900}>2−</T>
      <path d="M161 46L189 56" stroke="#EDAE49" strokeWidth="5" strokeLinecap="round" />
      {/* la etiqueta por rellenar */}
      <g transform="rotate(-5 172 100)"><path d="M118 100L130 86H224Q228 86 228 90V110Q228 114 224 114H130Z" fill="#FFF8E7" /><circle cx="132" cy="100" r="3.5" fill="#173B45" /><path d="M146 104H176M184 104H214" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" /><path d="M146 95H200" stroke="#D6CDB6" strokeWidth="3" strokeLinecap="round" /></g>
      <path d="M128 99Q112 98 101 88" stroke="#FFF8E7" strokeWidth="1.5" />
    </Escena>
  )
}

function FuerzaNeta(p) {
  // Una caja en el muelle, tirada por dos cables con fuerzas distintas.
  return (
    <Escena fondo="#F0B067" {...p}>
      <path d="M0 0H240V28H0Z" fill="#E88B4F" /><circle cx="196" cy="34" r="17" fill="#FDE9C9" />
      <path d="M0 80V52H18V44H46V80ZM170 80V58H206V48H240V80Z" fill="#B9603F" /><path d="M14 80V14H20V80M8 18H92M17 6L88 18M17 6L4 18V24M70 18V36" stroke="#8A3F2F" strokeWidth="4" strokeLinejoin="round" /><path d="M62 36h16v9h-16Z" fill="#8A3F2F" />
      <path d="M0 78H240V96H0Z" fill="#2E7C93" /><path d="M14 86H44M150 84H186M196 90H228" stroke="#7FC3D0" strokeWidth="2" strokeLinecap="round" />
      <path d="M0 96H240V135H0Z" fill="#4B5563" /><path d="M0 96H240V102H0Z" fill="#6B7280" /><path d="M0 118H240" stroke="#EDAE49" strokeWidth="4" strokeDasharray="16 10" />
      {/* contenedor */}
      <rect x="80" y="48" width="76" height="58" rx="2" fill="#1D5FA8" /><path d="M89 55V99M99 55V99M109 55V99M119 55V99M129 55V99M139 55V99M148 55V99" stroke="#174C87" strokeWidth="4" /><rect x="80" y="48" width="76" height="58" rx="2" stroke="#0E2F57" strokeWidth="4" /><circle cx="118" cy="77" r="15" fill="#F8FAFC" /><T x={118} y={83.5} s={18} c="#0E2F57" fontStyle="italic" w={900}>m</T>
      {/* las dos fuerzas y el resultado */}
      <path d="M78 72H46V60L14 79L46 98V86H78Z" fill="#D9413B" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" /><T x={52} y={83} s={12} c="#FFFFFF" w={900}>20 N</T>
      <path d="M158 68H196V54L236 79L196 104V90H158Z" fill="#1E9E62" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" /><T x={189} y={84} s={14} c="#FFFFFF" w={900}>50 N</T>
      <path d="M92 28H128V20L146 33L128 46V38H92Z" fill="#EDAE49" stroke="#5B3410" strokeWidth="2.5" strokeLinejoin="round" /><T x={113} y={37} s={11} c="#3B2008" w={900}>?</T>
    </Escena>
  )
}

function ClaveDicotomica(p) {
  // La clave: cada pregunta abre dos caminos y al final está el ser vivo.
  const hoja = (x, y, a, c) => <path key={`${x}-${y}`} d={`M${x} ${y}q14 -16 34 -4q-14 16 -34 4Z`} fill={c} transform={`rotate(${a} ${x} ${y})`} />
  return (
    <Escena fondo="#12402F" {...p}>
      {[[-6, 20, 20], [4, 60, -30], [-8, 100, 10], [214, 8, 140], [226, 50, 170], [212, 120, -20], [100, 134, -60], [60, 6, 60]].map(([x, y, a], i) => hoja(x, y, a, i % 2 ? '#1C5A41' : '#0D3325'))}
      <path d="M120 34V48M120 48H64V58M120 48H180V58M64 76V86M64 86H34V92M64 86H96V92" stroke="#F3E7C9" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="120" cy="22" r="16" fill="#EDAE49" /><T x={120} y={30} s={22} c="#3B2008" w={900}>?</T><circle cx="64" cy="68" r="12" fill="#EDAE49" /><T x={64} y={74.5} s={17} c="#3B2008" w={900}>?</T>
      {/* mariposa */}
      <rect x="8" y="90" width="50" height="40" rx="7" fill="#F3E7C9" />
      <path d="M33 110Q22 92 14 98Q12 110 33 112ZM33 110Q44 92 52 98Q54 110 33 112Z" fill="#E0703A" /><path d="M33 112Q18 112 19 122Q28 128 33 113ZM33 112Q48 112 47 122Q38 128 33 113Z" fill="#C2491D" /><path d="M33 102V122M33 103L28 95M33 103L38 95" stroke="#2A1A10" strokeWidth="2.5" strokeLinecap="round" />{[[19, 102], [47, 102], [24, 119], [42, 119]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#FDE9C9" />)}
      {/* escarabajo */}
      <rect x="71" y="90" width="50" height="40" rx="7" fill="#F3E7C9" />
      <path d="M84 104L78 100M83 111H76M85 118L79 123M108 104L114 100M109 111H116M107 118L113 123M92 97L88 93M100 97L104 93" stroke="#2A1A10" strokeWidth="2.2" strokeLinecap="round" /><ellipse cx="96" cy="112" rx="13" ry="14" fill="#0F766E" /><path d="M96 101V126" stroke="#073B37" strokeWidth="2" /><path d="M85 105Q96 92 107 105Q96 109 85 105Z" fill="#1E293B" /><path d="M89 110Q88 116 91 120" stroke="#7FE0D0" strokeWidth="2.5" strokeLinecap="round" />
      {/* lagarto sobre la piedra */}
      <rect x="136" y="60" width="92" height="70" rx="9" fill="#F3E7C9" /><path d="M142 124Q146 102 172 102T220 124Z" fill="#9AA3A0" /><path d="M150 124Q156 110 172 109" stroke="#C5CCC8" strokeWidth="3" strokeLinecap="round" />
      <path d="M214 74Q224 84 212 92T186 98" stroke="#3E8E41" strokeWidth="6" strokeLinecap="round" /><path d="M160 90Q172 84 192 96Q196 102 188 104Q170 104 158 96Z" fill="#4DA851" /><path d="M164 88Q152 72 142 82Q140 90 152 94Z" fill="#4DA851" /><path d="M168 100L162 109M184 102L190 111M174 92L182 82" stroke="#3E8E41" strokeWidth="4.5" strokeLinecap="round" /><circle cx="150" cy="83" r="2.2" fill="#1C1917" /><path d="M166 92Q176 90 187 98" stroke="#F6C659" strokeWidth="2.5" strokeDasharray="1 5" strokeLinecap="round" />
      <circle cx="218" cy="66" r="11" fill="#1E9E62" stroke="#12402F" strokeWidth="2.5" /><path d="M213 66L217 70L223.5 62" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Escena>
  )
}

function MideElVerso(p) {
  // «Con diez cañones por banda» (Espronceda): ocho sílabas contadas, y el barco.
  const silabas = [['Con', 26], ['diez', 56], ['ca', 85], ['ño', 102], ['nes', 122], ['por', 152], ['ban', 184], ['da', 206]]
  return (
    <Escena fondo="#14244F" {...p}>
      <circle cx="186" cy="38" r="26" fill="#F3E7C9" opacity=".18" /><circle cx="186" cy="38" r="19" fill="#F3E7C9" /><circle cx="180" cy="33" r="3.5" fill="#DDCDA3" /><circle cx="192" cy="43" r="2.5" fill="#DDCDA3" />
      <path d="M20 16h.1M48 30h.1M126 12h.1M150 24h.1M226 14h.1M14 46h.1M222 56h.1" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M0 70Q30 64 60 70T120 70T180 70T240 70V135H0Z" fill="#1F4B80" /><path d="M160 76H212M168 82H204M174 88H198" stroke="#F3E7C9" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" />
      {/* el velero bergantín */}
      <path d="M44 60H126L114 77H56Z" fill="#3B1D12" /><path d="M48 64H122" stroke="#EDAE49" strokeWidth="2" /><path d="M68 60V14M96 60V10M126 60L142 50" stroke="#24110A" strokeWidth="3" strokeLinecap="round" />
      <path d="M54 22Q68 18 82 22Q86 32 82 40Q68 36 54 40Q58 32 54 22ZM52 43Q68 39 84 43Q88 50 84 57Q68 54 52 57Q56 50 52 43Z" fill="#F8F1DE" /><path d="M86 16Q98 12 110 16Q114 27 110 36Q98 32 86 36Q90 27 86 16ZM87 40Q99 36 113 40Q117 49 113 57Q99 53 87 57Q91 49 87 40Z" fill="#E7DCC0" /><path d="M114 24L138 51L116 56Z" fill="#F8F1DE" /><path d="M96 10L110 5L96 2Z" fill="#D9413B" />
      <path d="M34 78Q46 73 58 78T82 78T106 78T132 78" stroke="#8FC1E3" strokeWidth="3" strokeLinecap="round" />
      {/* el verso */}
      <path d="M8 88Q120 82 232 88V130Q120 124 8 130Z" fill="#F3E3BD" /><path d="M8 88Q120 82 232 88" stroke="#C9AE74" strokeWidth="2" />
      {silabas.map(([s, x], i) => <g key={i}><T x={x} y={106} s={12} c="#3B1D12">{s}</T><path d={`M${x - 9} 110Q${x} 116 ${x + 9} 110`} stroke="#C2491D" strokeWidth="2" strokeLinecap="round" /><T x={x} y={124} s={9} c="#C2491D" w={900}>{i + 1}</T></g>)}
    </Escena>
  )
}

function Climograma(p) {
  // El climograma mediterráneo sobre su paisaje: lluvia en barras, temperatura en rojo.
  const lluvia = [44, 38, 34, 32, 22, 11, 4, 8, 26, 46, 52, 48]
  const temp = [[27, 78], [44, 74], [61, 67], [78, 59], [95, 48], [112, 37], [129, 29], [146, 30], [163, 40], [180, 54], [197, 68], [214, 76]]
  return (
    <Escena fondo="#F7C98B" {...p}>
      <circle cx="138" cy="24" r="14" fill="#FFF1C9" /><path d="M0 72L40 46L78 66L120 42L170 64L206 48L240 62V135H0Z" fill="#E39A62" /><path d="M0 84Q60 70 120 82T240 78V135H0Z" fill="#C97845" />
      <path d="M12 30Q2 30 4 20T18 14Q26 2 40 8T58 18Q66 28 54 30Z" fill="#7C8CA8" /><path d="M16 36L12 46M30 36L26 46M44 36L40 46" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
      <path d="M190 26Q182 26 184 18T196 13Q203 4 214 9T228 17Q234 26 224 26Z" fill="#7C8CA8" /><path d="M194 32L190 42M208 32L204 42M222 32L218 42" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
      <rect x="14" y="22" width="212" height="102" rx="4" fill="#0F2740" opacity=".78" /><path d="M18 48H222M18 73H222M18 98H222" stroke="#FFFFFF" strokeOpacity=".15" />
      {lluvia.map((h, i) => <g key={i}><rect x={21 + i * 17} y={118 - h} width="12" height={h} rx="1.5" fill="#4EA5F0" /><rect x={21 + i * 17} y={118 - h} width="4" height={h} rx="1.5" fill="#9CD0FF" /></g>)}
      <path d={'M' + temp.map(q => q.join(' ')).join('L')} stroke="#0F2740" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" /><path d={'M' + temp.map(q => q.join(' ')).join('L')} stroke="#F25C4A" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      {temp.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#FFFFFF" />)}
      <path d="M18 118H222" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" /><T x={34} y={38} s={13} c="#FF9A8C" w={900}>°C</T><T x={205} y={38} s={13} c="#9CD0FF" w={900}>mm</T>
    </Escena>
  )
}

function GeoMapa(p) {
  // Europa de cerca, cada país de un color, y la chincheta en el que hay que decir.
  const tonos = ['#5FB49C', '#E9C46A', '#F4A261', '#8AB17D', '#7FA6D6', '#D98C8C']
  return (
    <Escena fondo="#1B5E86" {...p}>
      <path d="M-10 20Q40 40 60 90T40 150M0 0Q60 30 80 90" stroke="#2A76A3" strokeWidth="3" />
      <g transform="translate(-96 -131) scale(1.9)">
        <path d={EUROPA} fill="#C9BFA5" stroke="#1B4B6B" strokeWidth=".7" />
        {UE.map((d, i) => <path key={i} d={d} fill={i === 18 ? '#D9413B' : tonos[(i * 5 + 1) % 6]} stroke="#FFFFFF" strokeWidth=".9" strokeLinejoin="round" />)}
      </g>
      <ellipse cx="122" cy="77" rx="9" ry="3" fill="#0F2A3A" opacity=".4" /><path d="M122 76Q102 50 102 38A20 20 0 0 1 142 38Q142 50 122 76Z" fill="#EDAE49" stroke="#3B2008" strokeWidth="2.5" strokeLinejoin="round" /><circle cx="122" cy="38" r="12" fill="#FFF8E7" /><T x={122} y={45} s={19} c="#3B2008" w={900}>?</T>
    </Escena>
  )
}

export const ARTE_ESCENAS = {
  'nombra-compuesto': NombraCompuesto,
  'fuerza-neta': FuerzaNeta,
  'clave-dicotomica': ClaveDicotomica,
  'mide-el-verso': MideElVerso,
  climograma: Climograma,
  geomapa: GeoMapa,
  portero: Portero,
  rebajas: Rebajas,
  'bajo-presion': BajoPresion,
  microscopio: Microscopio,
  'la-galeria': LaGaleria,
  spicy: Spicy,
  'oferta-demanda': OfertaDemanda,
  'cadena-alimentaria': CadenaAlimentaria,
  'placas-movimiento': PlacasMovimiento,
  'maquina-loca': MaquinaLoca,
  'quien-lo-penso': QuienLoPenso,
  'ciclo-rocas': CicloRocas,
  'que-estilo': QueEstilo,
  'que-ves': QueVes,
  'rayos-x': RayosX,
  termometro: Termometro,
  'cuentas-claras': CuentasClaras,
  reaccion: Reaccion,
  'lee-el-movimiento': LeeElMovimiento,
  'la-biblioteca': LaBiblioteca,
}
