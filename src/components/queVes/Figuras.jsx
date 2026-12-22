// Mascotas y juguetes dibujados de ¿Qué Ves?: los usan el parque (Parque.jsx)
// y la habitación (Habitacion.jsx). El (0,0) es el punto donde tocan el suelo.
const TINTA = '#2B2B3A'
const redondo = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

// Mascotas, sentadas o de pie junto a su dueño (unos 32 de alto)
const Ojo = ({ x, y, r = 1.9 }) => <><circle cx={x} cy={y} r={r} fill={TINTA} /><circle cx={x + 0.6} cy={y - 0.6} r={r * 0.35} fill="#fff" /></>
const MASCOTAS = {
  dog: (
    <>
      <path d="M12 -12Q22 -14 21 -25" {...redondo} stroke="#A9683A" strokeWidth="4.5" />
      <path d="M-9 -2Q-11 -20 1 -21Q15 -20 14 -2Z" fill="#C98A50" /><path d="M-8 -2V-13M-1 -2V-11M12 -2Q16 -10 8 -12" {...redondo} stroke="#C98A50" strokeWidth="5.5" /><path d="M-5 -17Q-8 -6 -4 -3Q3 -8 2 -17Z" fill="#FFF3E0" />
      <circle cx="-3" cy="-27" r="10.5" fill="#C98A50" /><ellipse cx="-3" cy="-22.5" rx="6.2" ry="5" fill="#FFF3E0" />
      <path d="M-12 -34Q-19 -31 -16 -19Q-11 -19 -10 -29ZM6 -34Q13 -31 10 -19Q5 -19 4 -29Z" fill="#7A4524" />
      <Ojo x={-7} y={-28} /><Ojo x={1} y={-28} /><ellipse cx="-3" cy="-24.5" rx="2.4" ry="1.8" fill={TINTA} /><path d="M-5 -20.500Q-3 -14 -1 -20.500Z" fill="#F0716A" /><path d="M-10 -17H4" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  cat: (
    <>
      <path d="M11 -5Q23 -5 20 -17Q18 -23 22 -27" {...redondo} stroke="#E08A2E" strokeWidth="4.5" />
      <path d="M-10 -2Q-11 -20 1 -21Q14 -20 13 -2Z" fill="#F0A146" /><path d="M-6 -2V-9M2 -2V-9" {...redondo} stroke="#FBD9A5" strokeWidth="5" />
      <path d="M-12 -28L-12 -41L-4 -35ZM7 -28V-41L-1 -35Z" fill="#F0A146" /><path d="M-10 -34V-38L-7 -35ZM5 -34V-38L2 -35Z" fill="#F7B7A3" />
      <circle cx="-2.5" cy="-27" r="10.5" fill="#F0A146" /><path d="M-2.5 -37V-33M-6 -36V-33M1 -36V-33M9 -15H13M9 -10H13.5" {...redondo} stroke="#C46F1B" strokeWidth="2" />
      <Ojo x={-6.5} y={-27.5} /><Ojo x={1.5} y={-27.5} /><path d="M-4 -24H-1L-2.5 -22.500Z" fill="#D9536B" /><path d="M-5 -21Q-3.5 -19.5 -2.5 -21.500Q-1.5 -19.5 0 -21M-9 -23L-16 -24M-9 -21L-16 -20M4 -23L11 -24M4 -21L11 -20" {...redondo} stroke={TINTA} strokeWidth="1.1" />
    </>
  ),
  rabbit: (
    <>
      <ellipse cx="-7" cy="-38" rx="3.8" ry="11" transform="rotate(-8 -7 -38)" fill="#F4F1EC" /><ellipse cx="3" cy="-38" rx="3.8" ry="11" transform="rotate(10 3 -38)" fill="#F4F1EC" /><ellipse cx="-7" cy="-37" rx="1.7" ry="7.5" transform="rotate(-8 -7 -37)" fill="#F5B5BE" /><ellipse cx="3" cy="-37" rx="1.7" ry="7.5" transform="rotate(10 3 -37)" fill="#F5B5BE" />
      <circle cx="14" cy="-7" r="4.5" fill="#fff" /><path d="M-9 -1Q-12 -17 1 -18Q14 -17 13 -1Z" fill="#E6E1D8" /><ellipse cx="-6" cy="-3" rx="5" ry="3" fill="#F4F1EC" /><ellipse cx="7" cy="-3" rx="6" ry="3" fill="#F4F1EC" />
      <circle cx="-2" cy="-22" r="9.8" fill="#F4F1EC" /><Ojo x={-6} y={-23} /><Ojo x={2} y={-23} /><ellipse cx="-2" cy="-19.5" rx="1.8" ry="1.3" fill="#E77C8D" /><path d="M-4 -17Q-2 -15.5 0 -17" {...redondo} stroke={TINTA} strokeWidth="1.2" />
    </>
  ),
  hamster: (
    <>
      <path d="M-14 -3Q-17 -29 0 -30Q17 -29 14 -3Q0 2 -14 -3Z" fill="#D99A5B" /><path d="M-8 -3Q-9 -15 0 -16Q9 -15 8 -3Q0 -1 -8 -3Z" fill="#FFF1DC" />
      <circle cx="-10" cy="-28" r="4.5" fill="#D99A5B" /><circle cx="10" cy="-28" r="4.5" fill="#D99A5B" /><circle cx="-10" cy="-28" r="2.2" fill="#F3B7A2" /><circle cx="10" cy="-28" r="2.2" fill="#F3B7A2" />
      <ellipse cx="-8" cy="-17.5" rx="5" ry="4" fill="#FFF1DC" /><ellipse cx="8" cy="-17.5" rx="5" ry="4" fill="#FFF1DC" /><Ojo x={-5.5} y={-22} /><Ojo x={5.5} y={-22} /><ellipse cx="0" cy="-19" rx="1.8" ry="1.3" fill="#D9536B" />
      <circle cx="-3" cy="-10" r="2.5" fill="#F3B7A2" /><circle cx="3" cy="-10" r="2.5" fill="#F3B7A2" /><ellipse cx="-7" cy="-1.5" rx="4" ry="2" fill="#F3B7A2" /><ellipse cx="7" cy="-1.5" rx="4" ry="2" fill="#F3B7A2" />
    </>
  ),
  turtle: (
    <>
      <path d="M-11 -7V-2M10 -7V-2" {...redondo} stroke="#8CBF4B" strokeWidth="7" /><path d="M15 -7L21 -4" {...redondo} stroke="#8CBF4B" strokeWidth="4" />
      <path d="M-14 -12Q-19 -13 -20 -20" {...redondo} stroke="#A4D45E" strokeWidth="7" /><circle cx="-21" cy="-22" r="7.5" fill="#A4D45E" /><Ojo x={-23.5} y={-23.5} /><path d="M-26 -18.500Q-23.5 -17 -21.5 -18.5" {...redondo} stroke={TINTA} strokeWidth="1.2" />
      <path d="M-17 -7Q-15 -27 1 -27Q17 -27 19 -7Z" fill="#3E7D4C" /><path d="M-6 -20L2 -23L9 -19L7 -11H-5ZM-6 -20L-13 -16M9 -19L15 -15M-5 -11L-8 -7M7 -11L10 -7" fill="#58A065" stroke="#2C5F38" strokeWidth="1.6" strokeLinejoin="round" /><path d="M-18 -7H20" {...redondo} stroke="#C9DE8B" strokeWidth="4" />
    </>
  ),
}

const COSAS = {
  football: (
    <>
      <circle cy="-18" r="18" fill="#fff" /><path d="M0 -26L8 -20L5 -11H-5L-8 -20Z" fill={TINTA} /><path d="M0 -26V-36M8 -20L17 -23M5 -11L10 -3M-5 -11L-10 -3M-8 -20L-17 -23" stroke={TINTA} strokeWidth="2.4" /><path d="M-7 -35L0 -31L7 -35ZM17 -24L14 -15L16.5 -11ZM-17 -24L-14 -15L-16.5 -11ZM-10 -3L0 -5L10 -3Q0 2 -10 -3Z" fill={TINTA} />
    </>
  ),
  teddy_bear: (
    <>
      <circle cx="-10" cy="-39" r="5.5" fill="#B9773F" /><circle cx="10" cy="-39" r="5.5" fill="#B9773F" /><circle cx="-10" cy="-39" r="2.6" fill="#E9BE8D" /><circle cx="10" cy="-39" r="2.6" fill="#E9BE8D" />
      <ellipse cx="0" cy="-12" rx="13" ry="12" fill="#B9773F" /><ellipse cx="0" cy="-11" rx="8" ry="8" fill="#E9BE8D" /><path d="M-11 -18L-18 -10M11 -18L18 -10" {...redondo} stroke="#B9773F" strokeWidth="8" /><circle cx="-11" cy="-4" r="5.5" fill="#B9773F" /><circle cx="11" cy="-4" r="5.5" fill="#B9773F" /><circle cx="-11" cy="-4" r="2.6" fill="#E9BE8D" /><circle cx="11" cy="-4" r="2.6" fill="#E9BE8D" />
      <circle cx="0" cy="-31" r="12.5" fill="#B9773F" /><ellipse cx="0" cy="-27" rx="6.5" ry="5" fill="#E9BE8D" /><Ojo x={-5} y={-33} /><Ojo x={5} y={-33} /><ellipse cx="0" cy="-29" rx="2.3" ry="1.7" fill={TINTA} /><path d="M-3 -25.500Q0 -23 3 -25.5" {...redondo} stroke={TINTA} strokeWidth="1.3" /><path d="M0 -18L-7 -21V-15ZM0 -18L7 -21V-15Z" fill="#DC2626" />
    </>
  ),
  toy_car: (
    <>
      <path d="M-26 -8V-15Q-26 -18 -22 -18L-15 -19L-8 -29Q-7 -31 -4 -31H8Q11 -31 12 -29L18 -19L24 -17Q27 -16 27 -13V-8Q27 -6 25 -6H-24Q-26 -6 -26 -8Z" fill="#DC2626" /><path d="M-11 -19L-5.5 -27H1V-19ZM4 -19V-27H8.500L14 -19Z" fill="#BFE6FA" /><path d="M-26 -12H27" stroke="#FACC15" strokeWidth="2.5" />
      <circle cx="-14" cy="-6" r="6.5" fill={TINTA} /><circle cx="15" cy="-6" r="6.5" fill={TINTA} /><circle cx="-14" cy="-6" r="2.6" fill="#E5E7EB" /><circle cx="15" cy="-6" r="2.6" fill="#E5E7EB" />
    </>
  ),
  book: (
    <>
      <path d="M-18 -37H14Q18 -37 18 -33V-4H-14Q-18 -4 -18 -8Z" fill="#2563EB" /><path d="M-18 -8Q-18 0 -12 0H18V-7H-13Q-16 -7 -18 -8Z" fill="#FFF8E7" /><path d="M-14 -3.500H18" stroke="#D6CBB0" strokeWidth="1.2" /><path d="M-12 -37V-7" stroke="#1D4ED8" strokeWidth="3" /><rect x="-6" y="-30" width="18" height="9" rx="1.5" fill="#FACC15" />
    </>
  ),
  backpack: (
    <>
      <path d="M-7 -41Q0 -50 7 -41" {...redondo} stroke="#0F766E" strokeWidth="3.5" /><path d="M-17 -4V-26Q-17 -43 0 -43Q17 -43 17 -26V-4Q17 0 13 0H-13Q-17 0 -17 -4Z" fill="#14B8A6" /><rect x="-12" y="-19" width="24" height="15" rx="4" fill="#0F766E" /><path d="M-12 -13H12" stroke="#FACC15" strokeWidth="2.2" /><path d="M-11 -29H11" {...redondo} stroke="#0F766E" strokeWidth="2.6" /><circle cx="0" cy="-10" r="2" fill="#FACC15" />
    </>
  ),
}

export const Mascota = ({ id }) => MASCOTAS[id] ?? null
export const Cosa = ({ id }) => COSAS[id] ?? MASCOTAS[id] ?? null
