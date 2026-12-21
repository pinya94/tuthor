// La portada de cada clase en el panel del profesor: los alumnos de espaldas
// mirando a la pizarra. Con la clase vacía, solo las sillas. `semilla` (el id
// de la clase) elige qué hay escrito y el color de la pared, para que dos
// clases no se confundan.
import { Lienzo, T } from './base'

const PAREDES = ['#1E3A5F', '#3B2A5C', '#124B4B', '#5A2F45']
const PIEL = ['#F2C6A0', '#C98A5E', '#8D5A3B', '#F6D3B3', '#A9714B']
const PELO = ['#3B2314', '#111827', '#B45309', '#5B2C12', '#D6A04A']
const ROPA = ['#F59E0B', '#38BDF8', '#F472B6', '#34D399', '#A78BFA']

const PIZARRAS = [
  // geometría
  <g key="g"><path d="M74 58V26L112 58Z" /><path d="M74 50H82V58" /><T x={148} y={48} s={14} c="#ECFDF5" stroke="none">a² + b²</T></g>,
  // átomo
  <g key="a"><ellipse cx="92" cy="42" rx="22" ry="8" transform="rotate(30 92 42)" /><ellipse cx="92" cy="42" rx="22" ry="8" transform="rotate(-30 92 42)" /><circle cx="92" cy="42" r="3" fill="#FDE68A" stroke="none" /><T x={150} y={49} s={18} c="#ECFDF5" stroke="none">H₂O</T></g>,
  // letras
  <g key="l"><T x={94} y={53} s={26} c="#ECFDF5" stroke="none">Abc</T><path d="M130 34H172M130 44H164M130 54H170" /></g>,
  // gráfica
  <g key="f"><path d="M72 24V58H114M76 54Q88 52 94 40T112 26" /><circle cx="150" cy="42" r="15" /><path d="M150 42V27M150 42L163 49" /></g>,
]

function Alumno({ x, i }) {
  const piel = PIEL[i % 5], pelo = PELO[(i * 3 + 1) % 5], ropa = ROPA[i % 5]
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-20 135V126Q-20 112 -6 111H6Q20 112 20 126V135Z" fill={ropa} />
      <rect x="-5" y="104" width="10" height="10" rx="3" fill={piel} />
      <circle cx="-12.5" cy="96" r="3" fill={piel} /><circle cx="12.5" cy="96" r="3" fill={piel} />
      {i % 3 === 1 && <path d="M-14 94Q-16 118 -9 119H9Q16 118 14 94Z" fill={pelo} />}
      <path d="M-13 95A13 14 0 0 1 13 95Q13 107 0 107T-13 95Z" fill={pelo} />
      {i % 3 === 2 && <circle cx="0" cy="79" r="6" fill={pelo} />}
      {i % 3 === 0 && <path d="M-9 104H9V107Q0 111 -9 107Z" fill={piel} />}
    </g>
  )
}

export function ArteAula({ alumnos = 0, semilla = '', className }) {
  const s = [...String(semilla)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 0)
  const n = Math.min(alumnos, 5)
  return (
    <Lienzo className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="240" height="135" fill={PAREDES[s % 4]} />
      <path d="M0 98H240V135H0Z" fill="#0B1226" fillOpacity=".45" />
      {/* pizarra */}
      <rect x="50" y="10" width="140" height="62" rx="5" fill="#C98A3B" /><rect x="55" y="15" width="130" height="52" rx="2" fill="#0F5F4E" />
      <path d="M55 15H120L85 67H55Z" fill="#FFFFFF" fillOpacity=".05" />
      <g stroke="#ECFDF5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">{PIZARRAS[(s >>> 3) % 4]}</g>
      <rect x="62" y="71" width="116" height="5" rx="2" fill="#8A5A22" /><rect x="140" y="68" width="14" height="4" rx="1.5" fill="#F8FAFC" /><rect x="160" y="69" width="9" height="3" rx="1.5" fill="#FDE68A" />
      {/* ventana y globo terráqueo */}
      <rect x="204" y="16" width="28" height="42" rx="3" fill="#7DD3FC" stroke="#F1F5F9" strokeWidth="3" /><path d="M218 16V58M204 37H232" stroke="#F1F5F9" strokeWidth="2.5" />
      <rect x="4" y="74" width="38" height="5" rx="1.5" fill="#C98A3B" /><path d="M15 73H31M23 73V67" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" /><circle cx="23" cy="55" r="12" fill="#38BDF8" /><path d="M14 50q6-6 11-3t-1 8t-9 1ZM26 59q5-2 6 1q-3 5-6 5Z" fill="#4ADE80" />
      {[0, 1, 2, 3, 4].map(i => (i < n
        ? <Alumno key={i} x={28 + i * 46} i={(i + (s >>> 5)) % 15} />
        : <g key={i} transform={`translate(${28 + i * 46} 0)`}><rect x="-15" y="106" width="30" height="16" rx="4" fill="#B45309" /><path d="M-11 122V135M11 122V135" stroke="#64748B" strokeWidth="3" /></g>
      ))}
    </Lienzo>
  )
}
