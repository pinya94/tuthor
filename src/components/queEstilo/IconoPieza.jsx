// Iconos de las piezas de «Construye el edificio» que no tienen ilustración
// propia (arcos y columnas usan las de public/que-estilo). Trazo sencillo en
// tono piedra sobre el fondo oscuro de la tarjeta; viewBox 48×48.
const P = '#E2D3B0' // piedra
const S = '#9C8460' // sombra
const V = '#7DB8E8' // vidriera

const ICONOS = {
  // Templo sobre gradas, sin arcos
  gradas: <><path d="M8 18L24 10L40 18Z" fill={P} /><rect x="10" y="18" width="28" height="3" fill={S} />{[13, 19, 25, 31].map(x => <rect key={x} x={x} y="21" width="3.5" height="14" fill={P} />)}<rect x="8" y="35" width="32" height="3" fill={S} /><rect x="5" y="38" width="38" height="3" fill={P} /></>,
  fronton: <><path d="M6 26L24 12L42 26Z" fill="none" stroke={P} strokeWidth="3" strokeLinejoin="round" /><rect x="6" y="26" width="36" height="4" fill={S} /><path d="M14 24L24 17L34 24" stroke={S} strokeWidth="1.5" fill="none" /></>,
  pisos: <>{[0, 1, 2].map(f => [0, 1, 2, 3].map(c => <path key={`${f}${c}`} d={`M${7 + c * 9} ${40 - f * 11}V${34 - f * 11}a4 4 0 0 1 8 0V${40 - f * 11}`} fill="none" stroke={P} strokeWidth="2" />))}<path d="M5 41H43M5 30H43M5 19H43" stroke={S} strokeWidth="1.5" /></>,
  adosadas: <><rect x="6" y="10" width="36" height="30" fill={S} opacity=".5" /><path d="M18 40V26a6 6 0 0 1 12 0V40" fill="#0b1226" />{[9, 34].map(x => <g key={x}><rect x={x} y="13" width="5" height="27" fill={P} /><rect x={x - 1} y="11" width="7" height="3" fill={P} /></g>)}</>,
  alminar: <><rect x="17" y="12" width="14" height="30" fill={P} /><rect x="15" y="10" width="18" height="3" fill={S} /><rect x="20" y="4" width="8" height="7" fill={P} /><path d="M24 1V4" stroke={P} strokeWidth="1.5" /><path d="M21 22v-3a3 3 0 0 1 6 0v3Z" fill="#0b1226" /><path d="M21 33v-3a3 3 0 0 1 6 0v3Z" fill="#0b1226" /></>,
  bicolor: <>{Array.from({ length: 9 }, (_, i) => { const a1 = Math.PI * (1 + i / 9), a2 = Math.PI * (1 + (i + 1) / 9); const p = (r, a) => `${24 + r * Math.cos(a)} ${32 + r * Math.sin(a)}`; return <path key={i} d={`M${p(12, a1)}L${p(19, a1)}A19 19 0 0 1 ${p(19, a2)}L${p(12, a2)}A12 12 0 0 0 ${p(12, a1)}Z`} fill={i % 2 ? '#C0392B' : P} /> })}<path d="M4 32H44" stroke={S} strokeWidth="2" /></>,
  alfiz: <><rect x="7" y="6" width="34" height="36" fill="none" stroke={P} strokeWidth="2.5" /><path d="M14 42V24a10 10 0 0 1 20 0V42" fill="none" stroke={P} strokeWidth="2.5" /><path d="M16 26a8 9 0 0 1 16 0" fill="none" stroke={S} strokeWidth="1.5" /></>,
  gruesos: <><rect x="4" y="8" width="40" height="34" fill={P} />{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M4 ${14 + i * 6}H44`} stroke={S} strokeWidth=".8" />)}<path d="M20 26v-6a4 4 0 0 1 8 0v6Z" fill="#0b1226" /></>,
  arquivoltas: <>{[16, 12, 8].map((r, i) => <path key={r} d={`M${24 - r} 42V${30 - i}a${r} ${r} 0 0 1 ${2 * r} 0V42`} fill="none" stroke={i ? P : S} strokeWidth="3" />)}<path d="M16 42V30a8 8 0 0 1 16 0V42" fill="#0b1226" /></>,
  maciza: <><rect x="12" y="10" width="24" height="32" fill={P} /><path d="M10 10L24 3L38 10Z" fill={S} /><path d="M21 22v-4a3 3 0 0 1 6 0v4Z" fill="#0b1226" /><path d="M22 34v-3a2 2 0 0 1 4 0v3Z" fill="#0b1226" /></>,
  roseton: <><circle cx="24" cy="24" r="18" fill={V} opacity=".35" stroke={P} strokeWidth="2.5" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M24 24L${24 + 18 * Math.cos(i * Math.PI / 4)} ${24 + 18 * Math.sin(i * Math.PI / 4)}`} stroke={P} strokeWidth="1.5" />)}<circle cx="24" cy="24" r="5" fill={P} /><circle cx="24" cy="24" r="12" fill="none" stroke={P} strokeWidth="1.2" /></>,
  arbotantes: <><rect x="27" y="6" width="9" height="36" fill={P} /><path d="M29 6L31.5 1L34 6" fill={P} /><rect x="4" y="22" width="6" height="20" fill={P} /><path d="M5 22L7 17L9 22" fill={P} /><path d="M10 24Q19 13 27 14" fill="none" stroke={P} strokeWidth="3" /><path d="M10 32Q19 23 27 24" fill="none" stroke={P} strokeWidth="2.5" /></>,
  vidrieras: <>{[8, 20, 32].map(x => <g key={x}><path d={`M${x} 44V14L${x + 4} 6L${x + 8} 14V44Z`} fill={V} opacity=".5" stroke={P} strokeWidth="1.5" /><path d={`M${x} 24H${x + 8}M${x} 34H${x + 8}M${x + 4} 10V44`} stroke={P} strokeWidth=".8" /></g>)}</>,
  agujas: <>{[[10, 18], [24, 4], [38, 18]].map(([x, y]) => <g key={x}><path d={`M${x - 4} 42V${y + 12}L${x} ${y}L${x + 4} ${y + 12}V42Z`} fill={P} /><path d={`M${x} ${y}V${y - 3}`} stroke={P} strokeWidth="1.5" /></g>)}</>,
  cupula: <><path d="M10 28a14 14 0 0 1 28 0Z" fill={P} /><path d="M24 14V8M21 8H27" stroke={P} strokeWidth="2" /><rect x="9" y="28" width="30" height="12" fill={S} />{[13, 19, 25, 31].map(x => <rect key={x} x={x} y="31" width="3" height="6" fill="#0b1226" />)}<path d="M17 28a14 16 0 0 1 7-13M31 28a14 16 0 0 0-7-13" stroke={S} strokeWidth="1" fill="none" /></>,
  almohadillado: <>{[0, 1, 2, 3, 4].map(f => [0, 1, 2].map(c => <rect key={`${f}${c}`} x={4 + c * 14 + (f % 2) * 7 - (f % 2 && c === 2 ? 0 : 0)} y={6 + f * 7.4} width="12" height="6" rx="1.5" fill={P} stroke={S} strokeWidth="1.2" />))}</>,
  pilastras: <><rect x="4" y="8" width="40" height="34" fill={S} opacity=".4" />{[7, 21, 35].map(x => <g key={x}><rect x={x} y="11" width="6" height="31" fill={P} /><rect x={x - 1} y="9" width="8" height="3" fill={P} /></g>)}<path d="M24 4V44" stroke={S} strokeDasharray="2 2" strokeWidth=".8" /></>,
  partido: <><path d="M6 26Q8 12 18 14" fill="none" stroke={P} strokeWidth="3" /><path d="M42 26Q40 12 30 14" fill="none" stroke={P} strokeWidth="3" /><circle cx="24" cy="14" r="4" fill={P} /><path d="M18 14Q20 10 22 12M30 14Q28 10 26 12" stroke={S} strokeWidth="1.2" fill="none" /><rect x="6" y="26" width="36" height="4" fill={S} /><path d="M10 40Q14 34 18 40T26 40T34 40T42 40" stroke={P} strokeWidth="1.5" fill="none" /></>,
  ondulado: <><path d="M4 40V16Q14 6 24 16T44 16V40Z" fill={P} /><path d="M4 22Q14 12 24 22T44 22" stroke={S} strokeWidth="1.5" fill="none" /><path d="M19 40V31a5 5 0 0 1 10 0V40" fill="#0b1226" /></>,
  portico: <><rect x="2" y="20" width="44" height="22" fill={S} opacity=".5" />{[4, 9, 37, 42].map(x => <rect key={x} x={x} y="26" width="2.5" height="5" fill="#0b1226" />)}<path d="M13 16L24 9L35 16Z" fill={P} /><rect x="13" y="16" width="22" height="2.5" fill={P} />{[14, 19, 25, 30].map(x => <rect key={x} x={x} y="18.5" width="3" height="20" fill={P} />)}<rect x="12" y="38.5" width="24" height="3" fill={P} /></>,
  sobrio: <><rect x="6" y="12" width="36" height="28" fill={P} />{[0, 1].map(f => [0, 1, 2, 3].map(c => <rect key={`${f}${c}`} x={10 + c * 8.3} y={16 + f * 11} width="4.5" height="7" fill="#0b1226" />))}<rect x="4" y="9" width="40" height="3" fill={S} /></>,
}

export default function IconoPieza({ id, className = '' }) {
  const d = ICONOS[id]
  if (!d) return null
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true">{d}</svg>
}

export const TIENE_ICONO = id => id in ICONOS
