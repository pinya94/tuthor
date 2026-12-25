// Lo que distingue a cada campo en las cartas de científicas: un icono, un
// color de fondo y un dibujo de fondo detrás del retrato (órbitas, hojas,
// circuitos…). El icono de la carta y el de la pregunta son el mismo: así se
// entiende sin leyenda.
import { DIBUJOS_MATERIA } from '../IconosMateria'

export const COLOR_CAMPO = {
  mates: '#8A6A2C', astro: '#30387E', fisica: '#23699C', quimica: '#1D7565',
  bio: '#4C7636', medicina: '#97414D', tecno: '#66508F',
}

const PROPIOS = {
  // Planeta con anillo
  astro: <><circle cx="12" cy="12" r="6.200" fill="#F6C659" /><path d="M6.200 14Q12 13 17.500 9.200A6.200 6.200 0 0 1 9 17.400Z" fill="#D9952B" /><ellipse cx="12" cy="12" rx="10.800" ry="3.300" transform="rotate(-22 12 12)" fill="none" stroke="#E8EAF4" strokeWidth="1.600" /><path d="M6 12.200a6.200 6.200 0 0 1 11.800-2.300Z" fill="#F6C659" /><circle cx="20" cy="3.800" r="1.200" fill="#FFFFFF" /><circle cx="3.800" cy="20" r="1" fill="#FFFFFF" /></>,
  // Corazón con el pulso
  medicina: <><path d="M12 21C4 15.500 2 11.500 2 8.300A5.300 5.300 0 0 1 12 5.900 5.300 5.300 0 0 1 22 8.300C22 11.500 20 15.500 12 21Z" fill="#E4574C" /><path d="M3.500 11.800h4.300l1.700-3.500 2.800 7 2-4.700 1 1.200h5.200" fill="none" stroke="#FFFFFF" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" /></>,
  // Chip
  tecno: <><path d="M8 2.500V6M12 2.500V6M16 2.500V6M8 18v3.500M12 18v3.500M16 18v3.500M2.500 8H6M2.500 12H6M2.500 16H6M18 8h3.500M18 12h3.500M18 16h3.500" stroke="#EDAE49" strokeWidth="1.700" strokeLinecap="round" /><rect x="5" y="5" width="14" height="14" rx="2.200" fill="#9A86D9" /><rect x="8.500" y="8.500" width="7" height="7" rx="1.200" fill="#2B2350" /></>,
}
const DE_MATERIA = { mates: 'matematicas', fisica: 'fisica', quimica: 'quimica', bio: 'biologia' }

export function IconoCampo({ campo, className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={`shrink-0 ${className}`}>
      {PROPIOS[campo] ?? DIBUJOS_MATERIA[DE_MATERIA[campo]]}
    </svg>
  )
}

// Medalla del Nobel, para la esquina de la carta
export function MedallaNobel({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M7 2h4l2.500 7h-4ZM17 2h-4l-2.500 7h4Z" fill="#3E6FC4" />
      <circle cx="12" cy="15" r="7.200" fill="#F6C659" stroke="#B97A1C" strokeWidth="1.200" />
      <path d="M9.500 18.500v-7l5 7v-7" stroke="#8A5410" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const hexagono = (x, y, r) => {
  const p = [0, 1, 2, 3, 4, 5].map(i => [x + r * Math.sin(i * Math.PI / 3), y - r * Math.cos(i * Math.PI / 3)].map(v => v.toFixed(1)).join(' '))
  return `M${p.join('L')}Z`
}
const estrella = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`

// El dibujo se queda a los lados: en el centro va la cara
const MOTIVO = {
  mates: <>
    <path d="M6 62V24L34 62ZM11 57V37L25.500 57Z" /><circle cx="86" cy="26" r="13" /><path d="M86 26L95 17M78 58Q82 46 86 58T94 58T102 58M70 74H98M84 66V82" />
    <path d="M4 14H14M9 9V19M66 8L74 16M74 8L66 16" />
  </>,
  astro: <>
    <circle cx="84" cy="24" r="9" /><ellipse cx="84" cy="24" rx="17" ry="5" transform="rotate(-20 84 24)" /><path d="M-6 66Q22 34 60 -8M-6 88Q34 50 82 -8" strokeDasharray="1.500 5" />
    <path d={`${estrella(14, 18, 6)}${estrella(30, 8, 3)}${estrella(8, 46, 3.5)}${estrella(92, 54, 5)}${estrella(68, 7, 3)}${estrella(84, 74, 3)}`} fill="#fff" stroke="none" />
  </>,
  fisica: <>
    {[0, 60, 120].map(g => <ellipse key={g} cx="17" cy="24" rx="17" ry="6" transform={`rotate(${g} 17 24)`} />)}<circle cx="17" cy="24" r="2.500" fill="#fff" stroke="none" />
    {[0, 60, 120].map(g => <ellipse key={g} cx="87" cy="58" rx="13" ry="4.600" transform={`rotate(${g} 87 58)`} />)}<circle cx="87" cy="58" r="2" fill="#fff" stroke="none" />
    <path d="M64 16Q68 6 72 16T80 16T88 16T96 16M-4 72Q1 60 6 72T16 72T26 72" />
  </>,
  quimica: <>
    <path d={`${hexagono(12, 20, 11)}${hexagono(31, 20, 11)}${hexagono(21.5, 36.500, 11)}${hexagono(88, 48, 11)}${hexagono(78.5, 31.500, 11)}${hexagono(97.5, 31.500, 11)}`} />
    <path d="M12 9V0M2.500 25.500L-4 29M88 59V72M78.500 20.500V8M88 72L96 78" /><circle cx="78.500" cy="6" r="2.500" fill="#fff" stroke="none" /><circle cx="88" cy="73" r="2.500" fill="#fff" stroke="none" />
  </>,
  bio: <>
    <path d="M8 92Q4 52 22 16M8 74Q-8 66 -6 50Q8 54 8 74ZM8.500 62Q26 58 28 42Q12 44 8.500 62ZM11 46Q-4 42 -4 26Q10 28 11 46ZM15 33Q32 28 32 13Q17 16 15 33Z" />
    <path d="M92 92Q97 58 82 28M93.500 72Q108 62 106 48Q92 54 93.500 72ZM92.500 58Q76 56 72 42Q88 42 92.500 58ZM89 44Q102 38 100 24Q88 28 89 44ZM84 32Q70 28 70 14Q84 16 84 32Z" />
  </>,
  medicina: <>
    <path d="M-4 40H14L20 24L28 58L34 40H40M60 40H68L74 20L82 60L88 40H104" />
    <path d="M10 8H16V14H22V20H16V26H10V20H4V14H10ZM84 66H90V72H96V78H90V84H84V78H78V72H84Z" /><circle cx="72" cy="9" r="4" /><circle cx="10" cy="76" r="5" />
  </>,
  tecno: <>
    <path d="M0 18H14L22 26V44M0 34H8L14 40V62M30 0V12L36 18M100 22H86L78 30V48M100 40H92L86 46V70M68 0V10L62 16M100 62H94M0 78H10" />
    {[[22, 46], [14, 64], [37, 19], [78, 50], [86, 72], [61, 17], [92, 62], [12, 78]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="2.600" />)}
  </>,
}

export function FondoCampo({ campo, className = '' }) {
  return (
    <svg viewBox="0 0 100 86" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className={className} style={{ background: COLOR_CAMPO[campo] ?? '#3A4A6B' }}>
      <g fill="none" stroke="#fff" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" opacity="0.22">{MOTIVO[campo]}</g>
    </svg>
  )
}
