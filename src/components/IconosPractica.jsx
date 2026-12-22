// Iconos dibujados de Vida Práctica (situaciones de primeros auxilios y
// accesos) y de los métodos de El Laboratorio. Antes eran emojis: cambiaban de
// aspecto según el móvil y algunos no decían nada (✋ para un atragantamiento).
const base = { viewBox: '0 0 48 48', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': true }
const Cara = ({ c = '#F2C6A0' }) => <><path d="M8 46Q8 34 24 34T40 46Z" fill="#38BDF8" /><rect x="19" y="28" width="10" height="9" fill={c} /><circle cx="24" cy="19" r="13" fill={c} /><path d="M11 18Q11 5 24 5T37 18Q30 13 24 13T11 18Z" fill="#5B2C12" /></>

const PRACTICA = {
  // manos al cuello
  atragantamiento: <><Cara /><circle cx="19" cy="20" r="1.8" fill="#1E293B" /><circle cx="29" cy="20" r="1.8" fill="#1E293B" /><ellipse cx="24" cy="26" rx="3" ry="3.4" fill="#7F1D1D" /><path d="M7 44Q10 35 20 34M41 44Q38 35 28 34" stroke="#F2C6A0" strokeWidth="6" strokeLinecap="round" /></>,
  // mano con llama
  quemadura: <><path d="M8 46V34Q8 27 14 27H27Q32 27 32 31T27 35H21" stroke="#F2C6A0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M31 3C41 12 44 18 40 24C37 29 25 29 22 24C19 18 25 13 31 3Z" fill="#F97316" /><path d="M31 13C36 18 36 21 34 24Q31 27 28 24C26 21 28 18 31 13Z" fill="#FDE047" /></>,
  // persona tumbada
  desmayo: <><path d="M3 41H45" stroke="#64748B" strokeWidth="3" strokeLinecap="round" /><circle cx="10" cy="31" r="6.5" fill="#F2C6A0" /><path d="M4 30Q4 23 11 24Q7 27 5 34Z" fill="#5B2C12" /><path d="M20 33H29" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" /><path d="M33 35H43" stroke="#1D4ED8" strokeWidth="6" strokeLinecap="round" /><path d="M14 13l2 3 3 1-3 1-2 3-2-3-3-1 3-1ZM27 6l1.5 3 3 1-3 1-1.5 3-1.5-3-3-1 3-1Z" fill="#FACC15" /></>,
  // gota y venda
  corte: <><path d="M24 4C34 17 38 23 38 30A14 14 0 0 1 10 30C10 23 14 17 24 4Z" fill="#DC2626" /><path d="M16 29a8 8 0 0 0 6 9" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" /><g transform="rotate(-24 30 36)"><rect x="16" y="30" width="29" height="12" rx="6" fill="#F6D3B3" /><rect x="26" y="30" width="9" height="12" fill="#FFF7ED" /></g></>,
  // abeja
  picadura: <><ellipse cx="21" cy="13" rx="7" ry="10" transform="rotate(-24 21 13)" fill="#BAE6FD" /><ellipse cx="32" cy="13" rx="7" ry="10" transform="rotate(20 32 13)" fill="#E0F2FE" /><ellipse cx="25" cy="29" rx="17" ry="12" fill="#FACC15" /><path d="M21 17.500V40.500M29 17.500V40.5" stroke="#1E293B" strokeWidth="5" /><path d="M42 29L47 32L41 34Z" fill="#1E293B" /><circle cx="13" cy="27" r="2" fill="#1E293B" /></>,
  'seguridad-vial': <><path d="M24 4L45 42H3Z" fill="#DC2626" stroke="#DC2626" strokeWidth="3" strokeLinejoin="round" /><path d="M24 12L39 39H9Z" fill="#F8FAFC" /><circle cx="24" cy="21" r="3" fill="#1E293B" /><path d="M24 25V31M24 31L19 37M24 31L29 37M18 28L24 26L30 29" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
  'internet-seguro': <><path d="M24 3C30 8 37 9 42 9C43 27 37 39 24 46C11 39 5 27 6 9C11 9 18 8 24 3Z" fill="#0EA5E9" /><path d="M24 3C30 8 37 9 42 9C43 27 37 39 24 46Z" fill="#0369A1" /><rect x="15" y="21" width="18" height="14" rx="3" fill="#FACC15" /><path d="M18 21V18a6 6 0 0 1 12 0V21" stroke="#F8FAFC" strokeWidth="3" /><circle cx="24" cy="28" r="2.5" fill="#78350F" /></>,
  examen: <><rect x="8" y="5" width="32" height="39" rx="4" fill="#F8FAFC" /><path d="M14 15l2.5 2.500L21 13M14 26l2.5 2.500L21 24" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M26 16H34M26 27H34M14 37H34" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" /></>,
}
const VIDRIO = { stroke: '#E2E8F0', strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' }
const METODO = {
  filtrar: <><path d="M9 9H39L27 25V33H21V25Z" fill="#7DD3FC" fillOpacity=".35" {...VIDRIO} /><path d="M15 15H33L26 24H22Z" fill="#D6A860" /><path d="M24 36c2.5 4 3.5 5 3.5 7a3.5 3.5 0 0 1-7 0c0-2 1-3 3.5-7Z" fill="#38BDF8" /></>,
  tamizar: <><path d="M5 14H43L39 26H9Z" fill="#B45309" /><path d="M12 26H36" stroke="#FDE68A" strokeWidth="3" strokeDasharray="3 2.5" /><circle cx="17" cy="11" r="4" fill="#94A3B8" /><circle cx="27" cy="10" r="5" fill="#64748B" /><path d="M15 33v1M21 31v1M27 33v1M33 31v1M18 40v1M24 38v1M30 40v1" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" /></>,
  iman: <><path d="M10 6V24A14 14 0 0 0 38 24V6H29V24A5 5 0 0 1 19 24V6Z" fill="#DC2626" /><path d="M10 6H19V14H10ZM29 6H38V14H29Z" fill="#E2E8F0" /></>,
  decantar: <><path d="M19 4H29M24 4V9M24 9C13 11 11 22 24 33C37 22 35 11 24 9Z" fill="#FACC15" {...VIDRIO} /><path d="M15.5 21H32.500Q30 27 24 32Q18 27 15.5 21Z" fill="#38BDF8" /><path d="M24 33V44M19 37H29" {...VIDRIO} /></>,
  evaporar: <><path d="M8 25H40Q38 35 24 35T8 25Z" fill="#38BDF8" {...VIDRIO} /><path d="M16 19q-4-4 0-8M24 19q-4-4 0-8M32 19q-4-4 0-8" stroke="#BAE6FD" strokeWidth="2.8" strokeLinecap="round" /><path d="M24 37c4 4 5 6 3 8.500h-6c-2-2.5-1-4.5 3-8.500Z" fill="#F97316" /></>,
  destilar: <><path d="M11 8H17V20L24 34Q25 38 21 38H7Q3 38 4 34L11 20Z" fill="#A855F7" fillOpacity=".55" {...VIDRIO} /><path d="M16 12L39 24V30" {...VIDRIO} /><path d="M33 33H45V43H33Z" fill="#38BDF8" {...VIDRIO} /></>,
  cromato: <><path d="M9 14V41H39V14" {...VIDRIO} /><rect x="11" y="35" width="26" height="5" fill="#38BDF8" /><rect x="18" y="5" width="12" height="33" fill="#F8FAFC" /><path d="M21 13H27" stroke="#2563EB" strokeWidth="3.5" /><path d="M21 20H27" stroke="#DB2777" strokeWidth="3.5" /><path d="M21 27H27" stroke="#F59E0B" strokeWidth="3.5" /></>,
  disolver: <><path d="M10 10V38Q10 43 15 43H33Q38 43 38 38V10" {...VIDRIO} /><path d="M12 22H36V38Q36 41 33 41H15Q12 41 12 38Z" fill="#38BDF8" /><path d="M31 4L21 34" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" /><circle cx="17" cy="30" r="1.8" fill="#fff" /><circle cx="29" cy="35" r="1.8" fill="#fff" /><circle cx="30" cy="27" r="1.5" fill="#fff" /></>,
}
const pinta = tabla => function Icono({ id, className = 'w-9 h-9' }) {
  return tabla[id] ? <svg {...base} className={className}>{tabla[id]}</svg> : null
}
export const IconoPractica = pinta(PRACTICA)
export const IconoMetodo = pinta(METODO)
