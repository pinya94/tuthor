// Arte de los juegos de lengua e idiomas. Familia rosa/fucsia.
// Los juegos de inglés usan palabras en inglés porque es su material.
import { Lienzo, T, Flecha, Lapiz, estrella, destello } from './base'

function Intruso(p) {
  // Tres frutas y un martillo: el que no pega, bajo la lupa.
  const ficha = (x, y, c) => <rect x={x} y={y} width="62" height="52" rx="10" fill={c} />
  return (
    <Lienzo {...p}>
      {ficha(26, 10, '#FFF1F2')}{ficha(96, 10, '#FFF1F2')}{ficha(26, 70, '#FFF1F2')}{ficha(96, 70, '#FBCFE8')}
      {/* manzana */}
      <path d="M57 26C48 20 39 26 41 38C43 50 52 55 57 51C62 55 71 50 73 38C75 26 66 20 57 26Z" fill="#EF4444" /><path d="M57 26Q57 19 62 16" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" /><path d="M61 21q7-5 11 0q-6 5-11 0Z" fill="#22C55E" />
      {/* naranja */}
      <circle cx="127" cy="37" r="16" fill="#F97316" /><circle cx="121" cy="31" r="4" fill="#FDBA74" /><path d="M127 21q6-6 12-2q-5 6-12 2Z" fill="#22C55E" />
      {/* plátano */}
      <path d="M40 84C44 104 58 112 74 106C76 104 76 102 74 101C62 102 52 96 47 83C46 80 40 80 40 84Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
      {/* martillo */}
      <g transform="rotate(38 127 96)"><rect x="123.5" y="88" width="7" height="32" rx="3" fill="#B45309" /><path d="M112 76H136L143 82V88H112Z" fill="#64748B" /><rect x="112" y="76" width="7" height="12" fill="#94A3B8" /></g>
      <circle cx="129" cy="96" r="32" fill="#FBBF24" fillOpacity=".12" stroke="#FBBF24" strokeWidth="6" />
      <path d="M154 114L182 128" stroke="#FBBF24" strokeWidth="11" strokeLinecap="round" />
      <circle cx="197" cy="46" r="19" fill="#DB2777" /><T x={197} y={54} s={23} c="#FFFFFF">?</T>
    </Lienzo>
  )
}

function AnalizaFrases(p) {
  const bloques = [
    { x: 18, w: 34, f: '#FBCFE8', b: '#EC4899' },
    { x: 56, w: 40, f: '#FBCFE8', b: '#EC4899' },
    { x: 102, w: 30, f: '#F472B6', b: '#FFFFFF' },
    { x: 136, w: 44, f: '#FFF1F2', b: '#FBCFE8' },
    { x: 184, w: 38, f: '#FFF1F2', b: '#FBCFE8' },
  ]
  return (
    <Lienzo {...p}>
      {bloques.map(({ x, w, f, b }) => (
        <g key={x}>
          <rect x={x} y="40" width={w} height="26" rx="6" fill={f} />
          <rect x={x + 6} y="51" width={w - 12} height="4" rx="2" fill={b} />
        </g>
      ))}
      <path d="M117 36V40" stroke="#FBBF24" strokeWidth="2" />
      <rect x="105" y="20" width="24" height="16" rx="5" fill="#FBBF24" />
      <T x={117} y={32} s={10} c="#422006">V</T>
      <path d="M18 72V80H96V72" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="57" cy="97" r="11" fill="#EC4899" />
      <T x={57} y={101.5} s={12} c="#FFFFFF">S</T>
      <path d="M102 72V80H222V72" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="162" cy="97" r="11" fill="#8B5CF6" />
      <T x={162} y={101.5} s={12} c="#FFFFFF">P</T>
    </Lienzo>
  )
}

function OrdenaFrase(p) {
  return (
    <Lienzo {...p}>
      <rect x="30" y="84" width="50" height="28" rx="7" fill="#EC4899" />
      <T x={55} y={103} s={14} c="#FFFFFF">I</T>
      <rect x="95.75" y="84.75" width="48.5" height="26.5" rx="7" stroke="#F472B6" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="160" y="84" width="50" height="28" rx="7" fill="#EC4899" />
      <T x={185} y={103} s={14} c="#FFFFFF">cats</T>
      <g transform="rotate(-7 120 42)">
        <rect x="98" y="31" width="50" height="28" rx="7" fill="#000000" fillOpacity=".25" />
        <rect x="95" y="28" width="50" height="28" rx="7" fill="#FBBF24" />
        <T x={120} y={47} s={14} c="#422006">like</T>
      </g>
      <Flecha x1={120} y1={62} x2={120} y2={78} c="#FBBF24" />
    </Lienzo>
  )
}

function PiezaQueFalta(p) {
  return (
    <Lienzo {...p}>
      <rect x="18" y="70" width="64" height="30" rx="6" fill="#EC4899" />
      <circle cx="82" cy="85" r="7" fill="#EC4899" />
      <T x={48} y={90} s={13} c="#FFFFFF">She</T>
      <rect x="82.75" y="70.75" width="62.5" height="28.5" rx="6" stroke="#F472B6" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="146" y="70" width="76" height="30" rx="6" fill="#EC4899" />
      <T x={184} y={90} s={13} c="#FFFFFF">eaten</T>
      <g transform="rotate(8 114 35)">
        <rect x="82" y="20" width="64" height="30" rx="6" fill="#FBBF24" />
        <circle cx="146" cy="35" r="7" fill="#FBBF24" />
        <circle cx="82" cy="35" r="7" fill="#141B2E" />
        <T x={116} y={40} s={13} c="#422006">has</T>
      </g>
      <Flecha x1={114} y1={54} x2={114} y2={66} c="#FBBF24" />
    </Lienzo>
  )
}

function LaBiblioteca(p) {
  // Una balda con lomos de libros de colores y una línea del tiempo debajo.
  const lomos = [[40, 16, 70, '#B45309'], [58, 14, 78, '#7C2D12'], [74, 18, 64, '#1D4ED8'], [94, 13, 74, '#047857'], [109, 17, 68, '#7E22CE'], [128, 15, 76, '#BE123C'], [145, 19, 62, '#0E7490'], [166, 14, 72, '#A16207'], [182, 16, 66, '#4338CA']]
  return (
    <Lienzo {...p}>
      {lomos.map(([x, w, h, c]) => <rect key={x} x={x} y={92 - h} width={w} height={h} rx="2" fill={c} />)}
      <rect x="30" y="92" width="180" height="6" rx="2" fill="#78350F" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <rect key={i} x={30 + i * 18} y="108" width="16" height="8" rx="2" fill={i === 6 ? '#22C55E' : '#334155'} />)}
    </Lienzo>
  )
}

function DetectiveTextos(p) {
  // Una hoja de papel con renglones y una lupa que asoma por encima.
  return (
    <Lienzo {...p}>
      <rect x="54" y="16" width="100" height="104" rx="6" fill="#F5EFE0" />
      {[34, 48, 62, 76, 90, 104].map((y, i) => <rect key={y} x="66" y={y} width={i % 3 === 2 ? 52 : 76} height="5" rx="2.5" fill="#9CA3AF" />)}
      <circle cx="160" cy="72" r="24" fill="#0EA5E9" fillOpacity="0.25" stroke="#22D3EE" strokeWidth="6" />
      <line x1="177" y1="89" x2="200" y2="114" stroke="#22D3EE" strokeWidth="8" strokeLinecap="round" />
    </Lienzo>
  )
}

function Cazafiguras(p) {
  // «Tus ojos son luceros»: la lupa enseña lo que hay detrás de la palabra.
  return (
    <Lienzo {...p}>
      <path d="M18 18H146V108Q146 118 136 118H28Q18 118 18 108Z" fill="#FDF4DC" /><path d="M18 18H146V28H18Z" fill="#E9D5A8" />
      <T x={32} y={56} s={18} c="#3F2A14" a="start">Tus ojos</T>
      <rect x="28" y="68" width="106" height="28" rx="6" fill="#F0ABFC" />
      <T x={81} y={88} s={15.5} c="#701A75">son luceros</T>
      <path d="M200 92L222 118" stroke="#7E22CE" strokeWidth="13" strokeLinecap="round" />
      <circle cx="178" cy="62" r="38" fill="#1E1B4B" stroke="#E879F9" strokeWidth="7" />
      <path d={estrella(166, 58, 15) + estrella(192, 64, 12)} fill="#FACC15" stroke="#FDE68A" strokeWidth="2" strokeLinejoin="round" />
      <path d={destello(180, 40, 5) + destello(176, 82, 5)} fill="#FFFFFF" />
    </Lienzo>
  )
}

function ComaAComa(p) {
  // Una frase con su hueco y, al lado, los signos que se pueden poner.
  return (
    <Lienzo {...p}>
      <rect x="20" y="30" width="200" height="40" rx="10" fill="#1E293B" stroke="#475569" strokeWidth="2" />
      <T x={78} y={56} s={15} c="#F8FAFC">Ven aquí</T>
      <rect x="122" y="40" width="14" height="22" rx="3" fill="none" stroke="#FCD34D" strokeWidth="2" strokeDasharray="3 2" />
      <T x={170} y={56} s={15} c="#F8FAFC">Juan.</T>
      {[[52, ','], [92, ';'], [132, ':'], [172, '¿?']].map(([x, t]) => (
        <g key={t}>
          <rect x={x - 16} y="84" width="32" height="28" rx="7" fill={t === ',' ? '#22C55E' : '#334155'} />
          <T x={x} y={104} s={16} c="#F8FAFC">{t}</T>
        </g>
      ))}
    </Lienzo>
  )
}

function QueLetra(p) {
  // La palabra «escri_ir» con el hueco y las dos letras para elegir.
  return (
    <Lienzo {...p}>
      <T x={78} y={62} s={24} c="#F8FAFC">escri</T>
      <rect x="118" y="38" width="28" height="32" rx="6" fill="none" stroke="#FCD34D" strokeWidth="3" strokeDasharray="5 4" />
      <T x={132} y={62} s={22} c="#FCD34D">?</T>
      <T x={170} y={62} s={24} c="#F8FAFC">ir</T>
      <rect x="72" y="86" width="40" height="34" rx="8" fill="#16A34A" />
      <T x={92} y={110} s={22} c="#FFFFFF">b</T>
      <rect x="128" y="86" width="40" height="34" rx="8" fill="#334155" />
      <T x={148} y={110} s={22} c="#CBD5E1">v</T>
    </Lienzo>
  )
}

function FabricaPalabras(p) {
  // La base «zapat-» y la pieza «-ero» que encaja; debajo, una pareja unida.
  return (
    <Lienzo {...p}>
      <rect x="40" y="26" width="86" height="40" rx="9" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
      <T x={83} y={53} s={20} c="#F8FAFC">zapat-</T>
      <rect x="132" y="26" width="64" height="40" rx="9" fill="#F59E0B" />
      <T x={164} y={53} s={20} c="#111827">-ero</T>
      <rect x="30" y="86" width="74" height="30" rx="8" fill="#38BDF8" fillOpacity=".25" stroke="#38BDF8" strokeWidth="2" />
      <T x={67} y={106} s={14} c="#E0F2FE">alegre</T>
      <path d="M106 101H134" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="136" y="86" width="80" height="30" rx="8" fill="#38BDF8" fillOpacity=".25" stroke="#38BDF8" strokeWidth="2" />
      <T x={176} y={106} s={14} c="#E0F2FE">contento</T>
    </Lienzo>
  )
}

function PonLaTilde(p) {
  return (
    <Lienzo {...p}>
      <rect x="142" y="62" width="50" height="40" rx="8" fill="#EC4899" fillOpacity=".22" stroke="#EC4899" strokeWidth="2" />
      <T x={64} y={92} s={30} c="#F8FAFC">can</T>
      <circle cx="94" cy="84" r="2.5" fill="#94A3B8" />
      <T x={116} y={92} s={30} c="#F8FAFC">ci</T>
      <circle cx="139" cy="84" r="2.5" fill="#94A3B8" />
      <T x={166} y={92} s={30} c="#F8FAFC">on</T>
      <path d="M157.5 26V40" stroke="#F43F5E" strokeOpacity=".45" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M153 58L162 47" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" />
      <rect x="40" y="104" width="48" height="4" rx="2" fill="#475569" />
      <rect x="104" y="104" width="24" height="4" rx="2" fill="#475569" />
      <rect x="148" y="104" width="36" height="4" rx="2" fill="#EC4899" />
    </Lienzo>
  )
}

function CorrigeElTexto(p) {
  const lineas = [[28, 100], [42, 84], [56, 100], [70, 64], [84, 100], [98, 72]]
  return (
    <Lienzo {...p}>
      <rect x="46" y="14" width="124" height="108" rx="6" fill="#FFF1F2" />
      {lineas.map(([y, w]) => <rect key={y} x="58" y={y} width={w} height="6" rx="3" fill="#FBCFE8" />)}
      <rect x="98" y="56" width="34" height="6" rx="3" fill="#F43F5E" />
      <ellipse cx="115" cy="59" rx="24" ry="10" stroke="#F43F5E" strokeWidth="2.5" />
      <path d="M134 48L124 52" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      <rect x="126" y="34" width="40" height="14" rx="7" fill="#10B981" />
      <rect x="134" y="39.5" width="24" height="3" rx="1.5" fill="#D1FAE5" />
      <Lapiz x={178} y={104} ang={-50} cuerpo="#F43F5E" veta="#BE123C" goma="#FBCFE8" largo={34} />
    </Lienzo>
  )
}

function MideElVerso(p) {
  // Un pergamino con versos y la pluma contando sílabas.
  return (
    <Lienzo {...p}>
      <rect x="40" y="16" width="130" height="104" rx="6" fill="#FDF6E3" />
      {[34, 50, 66, 82, 98].map((y, i) => <path key={y} d={`M54 ${y}H${i % 2 ? 140 : 154}`} stroke="#A8A29E" strokeWidth="3" strokeLinecap="round" />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <circle key={i} cx={58 + i * 12} cy="50" r="3.5" fill="#F59E0B" />)}
      <path d="M216 14L176 92L170 106L182 96L222 18Z" fill="#E7E5E4" stroke="#78716C" strokeWidth="2" />
      <path d="M170 106L164 118" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
      <text x="198" y="122" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FBBF24">8</text>
    </Lienzo>
  )
}

function QueVes(p) {
  // La lámina del parque del propio juego (ilustración) con una lupa que
  // agranda la cometa y la ficha de la respuesta: el «veo veo» en inglés.
  // Sin hooks (el arte se pinta también en seco): si hay varias copias en la
  // página comparten el id del recorte, que es idéntico en todas.
  const id = 'a'
  const lamina = '/que-ves/escenas/park.webp'
  // La lámina (299×221) entera, de alto completo y centrada
  const W = 183, H = 135, X0 = 28
  const kx = X0 + W * 200 / 299, ky = H * 22 / 221 // la cometa
  const lx = 176, ly = 40, r = 27 // la lupa
  const zoom = 2.4
  return (
    <Lienzo {...p}>
      <defs>
        <clipPath id={`qv-marco-${id}`}><rect x={X0} y="0" width={W} height={H} rx="12" /></clipPath>
        <clipPath id={`qv-lente-${id}`}><circle cx={lx} cy={ly} r={r} /></clipPath>
      </defs>
      <rect x="0" y="0" width="240" height="135" rx="14" fill="#0F1A33" />
      <image href={lamina} x={X0} y="0" width={W} height={H} preserveAspectRatio="xMidYMid slice" clipPath={`url(#qv-marco-${id})`} />
      {/* Dentro de la lupa, la misma lámina más grande y centrada en la cometa */}
      <g clipPath={`url(#qv-lente-${id})`}>
        <circle cx={lx} cy={ly} r={r} fill="#BFE3F5" />
        <image href={lamina} x={lx - (kx - X0) * zoom} y={ly - ky * zoom} width={W * zoom} height={H * zoom} preserveAspectRatio="xMidYMid slice" />
      </g>
      <circle cx={lx} cy={ly} r={r} stroke="#F8FAFC" strokeWidth="5" />
      <circle cx={lx} cy={ly} r={r + 3} stroke="#0F172A" strokeWidth="1.5" opacity=".5" />
      <path d={`M${lx + r * 0.72} ${ly + r * 0.72}L${lx + r + 22} ${ly + r + 22}`} stroke="#7C2D12" strokeWidth="9" strokeLinecap="round" />
      <path d={`M${lx + r * 0.72} ${ly + r * 0.72}L${lx + r + 6} ${ly + r + 6}`} stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />
      {/* La ficha de la respuesta */}
      <rect x="10" y="98" width="86" height="28" rx="9" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
      <T x={53} y={117} s={15} c="#422006">a kite!</T>
    </Lienzo>
  )
}

// Hablar inglés: un micrófono, el bocadillo del personaje y el tuyo en verde
function DiloEnIngles(p) {
  return (
    <Lienzo {...p}>
      <rect x="20" y="16" width="104" height="44" rx="14" fill="#F8FAFC" />
      <path d="M40 60L34 74L54 60Z" fill="#F8FAFC" />
      {[[32, 30, 70], [32, 42, 50]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="6" rx="3" fill="#94A3B8" />)}
      <rect x="116" y="68" width="100" height="40" rx="14" fill="#10B981" />
      <path d="M196 108L204 120L182 108Z" fill="#10B981" />
      {[[128, 80, 64], [128, 92, 44]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="6" rx="3" fill="#D1FAE5" />)}
      <rect x="60" y="76" width="22" height="34" rx="11" fill="#F59E0B" />
      <path d="M54 94a17 17 0 0 0 34 0" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
      <path d="M71 111v12M62 124h18" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
      <path d="M96 84q6 8 0 16M104 79q11 13 0 26" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
    </Lienzo>
  )
}

function ElMensajero(p) {
  // Un bocadillo con la frase directa y un sobre que la lleva, ya cambiada.
  return (
    <Lienzo {...p}>
      <rect x="14" y="14" width="112" height="40" rx="10" fill="#0EA5E9" />
      <path d="M38 54L32 68L52 54Z" fill="#0EA5E9" />
      <T x={70} y={39} s={14} c="#FFFFFF">“I am…”</T>
      <Flecha x1={132} y1={44} x2={152} y2={64} c="#FBBF24" />
      <rect x="118" y="70" width="104" height="54" rx="6" fill="#E0E7FF" stroke="#6366F1" strokeWidth="2" />
      <path d="M118 72L170 102L222 72" fill="none" stroke="#6366F1" strokeWidth="2" />
      <rect x="18" y="86" width="86" height="28" rx="7" fill="#FBBF24" />
      <T x={61} y={105} s={13} c="#422006">she was…</T>
    </Lienzo>
  )
}

function MontaVerbo(p) {
  // La tabla de un tiempo: raíz fija y la ficha de la terminación entrando
  const filas = [['yo', 'cant', 'aba'], ['tú', 'cant', 'abas'], ['nosotros', 'cant', '']]
  return (
    <Lienzo {...p}>
      {filas.map(([per, raiz, fin], i) => (
        <g key={per}>
          <T x={52} y={36 + i * 34} s={11} c="#94A3B8" w={600}>{per}</T>
          <T x={104} y={36 + i * 34} s={15} c="#FFFFFF">{raiz}</T>
          {fin
            ? <><rect x="124" y={20 + i * 34} width="52" height="24" rx="6" fill="#22C55E" /><T x={150} y={36 + i * 34} s={13} c="#052E16">{fin}</T></>
            : <rect x="124.75" y={20.75 + i * 34} width="62.5" height="22.5" rx="6" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="4 3" />}
        </g>
      ))}
      <g transform="rotate(-8 196 118)">
        <rect x="160" y="104" width="68" height="28" rx="7" fill="#FBBF24" />
        <T x={194} y={123} s={14} c="#422006">ábamos</T>
      </g>
    </Lienzo>
  )
}

function VerbosIrregulares(p) {
  // Tres casillas de un verbo: el infinitivo, el pasado ya puesto y la ficha
  // del participio cayendo en su hueco.
  return (
    <Lienzo {...p}>
      <rect x="14" y="74" width="62" height="32" rx="7" fill="#EC4899" />
      <T x={45} y={95} s={15} c="#FFFFFF">go</T>
      <rect x="89" y="74" width="62" height="32" rx="7" fill="#EC4899" />
      <T x={120} y={95} s={15} c="#FFFFFF">went</T>
      <rect x="164.75" y="74.75" width="60.5" height="30.5" rx="7" stroke="#F472B6" strokeWidth="1.5" strokeDasharray="4 3" />
      <T x={45} y={122} s={9} c="#F9A8D4" w={700}>INF</T>
      <T x={120} y={122} s={9} c="#F9A8D4" w={700}>PAST</T>
      <T x={195} y={122} s={9} c="#F9A8D4" w={700}>PP</T>
      <g transform="rotate(9 195 34)">
        <rect x="167" y="21" width="58" height="30" rx="7" fill="#000000" fillOpacity=".25" />
        <rect x="164" y="18" width="58" height="30" rx="7" fill="#FBBF24" />
        <T x={193} y={38} s={14} c="#422006">gone</T>
      </g>
      <Flecha x1={195} y1={54} x2={195} y2={69} c="#FBBF24" />
      <rect x="22" y="22" width="56" height="26" rx="6" fill="#334155" />
      <T x={50} y={40} s={12} c="#94A3B8">goed</T>
      <path d="M26 35H74" stroke="#F43F5E" strokeWidth="3" strokeLinecap="round" />
    </Lienzo>
  )
}

function MaquinaLoca(p) {
  // La máquina con su orden en inglés: un bocadillo arriba y, debajo, el panel
  // con botones, una luz encendida y la palanca.
  return (
    <Lienzo {...p}>
      <rect x="14" y="10" width="212" height="30" rx="8" fill="#1E293B" />
      <T x={120} y={30} s={13} c="#FFFFFF">Press the red button!</T>
      <rect x="40" y="48" width="160" height="80" rx="12" fill="#FBCFE8" stroke="#F472B6" strokeWidth="3" />
      <circle cx="74" cy="76" r="14" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
      <rect x="104" y="63" width="26" height="26" rx="5" fill="#3B82F6" />
      <path d="M74 98L88 120H60Z" fill="#22C55E" />
      <circle cx="117" cy="108" r="10" fill="#FACC15" />
      <circle cx="117" cy="108" r="15" fill="#FACC15" opacity=".3" />
      <rect x="156" y="62" width="12" height="50" rx="6" fill="#334155" />
      <line x1="162" y1="87" x2="162" y2="68" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="162" cy="68" r="8" fill="#DC2626" />
      <Flecha x1={44} y1={46} x2={64} y2={64} c="#FBBF24" />
    </Lienzo>
  )
}

export const ARTE_LENGUA = {
  intruso: Intruso,
  'analiza-frases': AnalizaFrases,
  'ordena-frase': OrdenaFrase,
  'pieza-que-falta': PiezaQueFalta,
  'verbos-irregulares': VerbosIrregulares,
  'el-mensajero': ElMensajero,
  'maquina-loca': MaquinaLoca,
  'dilo-en-ingles': DiloEnIngles,
  'monta-el-verbo': MontaVerbo,
  'que-ves': QueVes,
  'pon-la-tilde': PonLaTilde,
  'fabrica-palabras': FabricaPalabras,
  'que-letra': QueLetra,
  'coma-a-coma': ComaAComa,
  cazafiguras: Cazafiguras,
  'detective-textos': DetectiveTextos,
  'la-biblioteca': LaBiblioteca,
  'mide-el-verso': MideElVerso,
  'corrige-el-texto': CorrigeElTexto,
}
