// El parque de ¿Qué Ves?, dibujado entero en SVG: el sitio, los niños, sus
// mascotas y los animales y flores que se cuentan. Cada acción tiene su lugar
// fijo (se nada en el estanque, se duerme en la manta, se canta en el
// escenario, se lee bajo el árbol…), así que los personajes están DENTRO del
// dibujo, no pegados encima. Nada de imágenes sueltas aquí: la escena anterior
// las usaba y se veía como un collage.
// Medidas: los pies de cada figura son su (0,0) y un niño de pie mide unos 84.

const PIEL = { clara: '#F7CFAE', media: '#E0A577', oscura: '#9C6342' }
// Cada nombre es siempre la misma persona.
const LOOK = {
  Tom: { piel: PIEL.clara, pelo: '#C4622D', peinado: 'corto', ropa: '#2563EB', bajo: '#334155' },
  Leo: { piel: PIEL.oscura, pelo: '#2B1A12', peinado: 'rizado', ropa: '#F59E0B', bajo: '#1E3A8A' },
  Max: { piel: PIEL.media, pelo: '#3B2417', peinado: 'flequillo', ropa: '#DC2626', bajo: '#1F2937' },
  Anna: { piel: PIEL.clara, pelo: '#F2C14E', peinado: 'trenzas', ropa: '#DB2777', bajo: '#4338CA' },
  Lucy: { piel: PIEL.media, pelo: '#4A2A18', peinado: 'coleta', ropa: '#7C3AED', bajo: '#0F766E' },
  Emma: { piel: PIEL.oscura, pelo: '#22140E', peinado: 'monos', ropa: '#0D9488', bajo: '#9D174D' },
}
const TINTA = '#2B2B3A'
const redondo = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

function PeloDetras({ l }) {
  if (l.peinado === 'coleta') return <path d="M-10 -10Q-30 -14 -29 6Q-28 14 -22 17Q-23 4 -10 4Z" fill={l.pelo} />
  if (l.peinado === 'trenzas') return <><path d="M-13 2Q-21 10 -17 22M13 2Q21 10 17 22" {...redondo} stroke={l.pelo} strokeWidth="7" /><circle cx="-17" cy="22" r="3" fill="#F472B6" /><circle cx="17" cy="22" r="3" fill="#F472B6" /></>
  if (l.peinado === 'monos') return <><circle cx="-13" cy="-15" r="8" fill={l.pelo} /><circle cx="13" cy="-15" r="8" fill={l.pelo} /></>
  return null
}
function PeloDelante({ l }) {
  if (l.peinado === 'rizado') return <g fill={l.pelo}>{[[-14, -5, 6], [-11, -13, 7], [-2, -17, 8], [8, -15, 7], [14, -7, 6]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
  if (l.peinado === 'corto') return <path d="M-16 1Q-19 -20 1 -20Q19 -20 16 1Q14 -7 9 -9Q4 -5 -4 -9Q-12 -8 -16 1Z" fill={l.pelo} />
  if (l.peinado === 'flequillo') return <path d="M-16 2Q-20 -20 0 -20Q20 -20 16 2Q15 -5 12 -7L8 -4L3 -8L-2 -4L-7 -8L-12 -5Q-15 -3 -16 2Z" fill={l.pelo} />
  return <path d="M-16 4Q-20 -19 0 -19Q20 -19 16 4Q14 -8 3 -11Q-10 -9 -16 4Z" fill={l.pelo} />
}

// Cabeza de frente (centro en 0,0; radio 15). dx: hacia dónde mira.
function Cabeza({ l, x, y, giro = 0, dx = 0, ojos = 'abiertos', boca = 'sonrisa', gorro = null }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <PeloDetras l={l} />
      <circle cx="-15" cy="2" r="3.4" fill={l.piel} /><circle cx="15" cy="2" r="3.4" fill={l.piel} />
      <circle r="15.5" fill={l.piel} />
      <circle cx={-8 + dx} cy="5.5" r="3" fill="#F0716A" fillOpacity=".4" /><circle cx={8 + dx} cy="5.5" r="3" fill="#F0716A" fillOpacity=".4" />
      {ojos === 'abiertos'
        ? <><ellipse cx={-5.5 + dx} cy="0" rx="2" ry="2.6" fill={TINTA} /><ellipse cx={5.5 + dx} cy="0" rx="2" ry="2.6" fill={TINTA} /><circle cx={-4.8 + dx} cy="-1" r=".7" fill="#fff" /><circle cx={6.2 + dx} cy="-1" r=".7" fill="#fff" /></>
        : ojos === 'abajo'
          ? <path d={`M${-8 + dx} 0h5M${3 + dx} 0h5`} {...redondo} stroke={TINTA} strokeWidth="1.8" />
          : <path d={`M${-8 + dx} 0q2.5 2.5 5 0M${3 + dx} 0q2.5 2.5 5 0`} {...redondo} stroke={TINTA} strokeWidth="1.8" />}
      {boca === 'sonrisa' && <path d={`M${-4 + dx} 6q4 4 8 0`} {...redondo} stroke={TINTA} strokeWidth="1.7" />}
      {boca === 'canta' && <ellipse cx={dx} cy="8" rx="3.6" ry="4.2" fill="#8F2430" />}
      {boca === 'dormido' && <ellipse cx={dx} cy="7.5" rx="1.8" ry="1.5" fill="#A2473F" />}
      {gorro !== 'bano' && <PeloDelante l={l} />}
      {gorro === 'casco' && <><path d="M-18 -4Q-18 -24 1 -24Q19 -23 19 -4Q0 -10 -18 -4Z" fill="#38BDF8" /><path d="M-9 -20Q-7 -13 -8 -8M1 -23V-9M11 -20Q9 -13 10 -8" {...redondo} stroke="#0B6FA8" strokeWidth="2.5" /></>}
      {gorro === 'bano' && <><path d="M-16.5 0Q-18 -19 0 -19Q18 -19 16.5 0Q0 -9 -16.5 0Z" fill="#E11D48" /><path d="M-15 -8Q0 -15 15 -8" {...redondo} stroke="#fff" strokeWidth="2.2" /></>}
    </g>
  )
}
const Brazo = ({ l, d }) => <path d={d} {...redondo} stroke={l.piel} strokeWidth="6.5" />
const Manga = ({ l, d }) => <path d={d} {...redondo} stroke={l.ropa} strokeWidth="8.5" />
const Pierna = ({ l, muslo, pie, punta }) => (
  <>
    <path d={pie} {...redondo} stroke={l.piel} strokeWidth="6.5" />
    <path d={muslo} {...redondo} stroke={l.bajo} strokeWidth="9" />
    <path d={punta} {...redondo} stroke="#F8FAFC" strokeWidth="6" />
  </>
)
const Sombra = ({ rx = 24, x = 0 }) => <ellipse cx={x} cy="1" rx={rx} ry="4.5" fill="#1F5B34" fillOpacity=".28" />

const NINOS = {
  run: l => (
    <>
      <Sombra rx={26} />
      <Manga l={l} d="M-3 -46L-12 -42" /><Brazo l={l} d="M-12 -42L-20 -35L-24 -42" />
      <Pierna l={l} muslo="M-2 -28L-9 -18" pie="M-9 -18L-22 -16" punta="M-23 -19L-25 -12" />
      <path d="M-7 -28L-5 -50H9L10 -28Z" fill={l.ropa} stroke={l.ropa} strokeWidth="4" strokeLinejoin="round" />
      <Pierna l={l} muslo="M5 -28L15 -21" pie="M15 -21L17 -6" punta="M17 -3H23" />
      <Manga l={l} d="M7 -46L14 -38" /><Brazo l={l} d="M14 -38L23 -37L27 -46" />
      <Cabeza l={l} x={6} y={-66} dx={4} giro={6} />
      <path d="M-34 -66H-22M-40 -56H-27M-35 -46H-28" {...redondo} stroke="#fff" strokeOpacity=".8" strokeWidth="2.5" />
    </>
  ),
  football: l => (
    <>
      <Sombra rx={20} />
      <Manga l={l} d="M-6 -46L-14 -40" /><Brazo l={l} d="M-14 -40L-22 -34" />
      <Pierna l={l} muslo="M-4 -28L-6 -18" pie="M-6 -18L-6 -5" punta="M-6 -3H0" />
      <path d="M-8 -28V-50H7V-28Z" fill={l.ropa} stroke={l.ropa} strokeWidth="4" strokeLinejoin="round" />
      <Pierna l={l} muslo="M4 -28L14 -21" pie="M14 -21L24 -13" punta="M26 -12L30 -17" />
      <Manga l={l} d="M6 -46L14 -44" /><Brazo l={l} d="M14 -44L22 -49" />
      <Cabeza l={l} x={-1} y={-66} dx={4} />
      <g transform="translate(43 -9)"><ellipse cx="0" cy="10" rx="9" ry="2.5" fill="#1F5B34" fillOpacity=".28" /><circle r="9" fill="#fff" /><path d="M0 -4L4 -1L2.5 4H-2.500L-4 -1Z" fill={TINTA} /><path d="M0 -4V-9M4 -1L8.5 -3M2.5 4L5 7.500M-2.5 4L-5 7.500M-4 -1L-8.5 -3" stroke={TINTA} strokeWidth="1.6" /></g>
    </>
  ),
  bike: l => {
    const rueda = x => <g><circle cx={x} cy="-14" r="12.5" fill="none" stroke="#2B2B3A" strokeWidth="3.5" /><path d={`M${x - 11} -14H${x + 11}M${x} -25V-3`} stroke="#94A3B8" strokeWidth="1" /><circle cx={x} cy="-14" r="2.5" fill="#94A3B8" /></g>
    return (
      <>
        <Sombra rx={36} />
        <path d="M-6 -34L0 -14" {...redondo} stroke={l.bajo} strokeWidth="8" strokeOpacity=".75" />
        {rueda(-21)}{rueda(22)}
        <path d="M-21 -14L-9 -33L15 -34L0 -14H-21M-9 -33L0 -14M22 -14L14 -40" {...redondo} stroke="#EF4444" strokeWidth="3.5" />
        <path d="M-15 -36H-4" {...redondo} stroke="#2B2B3A" strokeWidth="4.5" /><path d="M10 -42L18 -43" {...redondo} stroke="#2B2B3A" strokeWidth="3.5" />
        <path d="M-9 -38L-3 -57L8 -54L2 -37Z" fill={l.ropa} stroke={l.ropa} strokeWidth="5" strokeLinejoin="round" />
        <path d="M9 -24L4 -8" {...redondo} stroke={l.piel} strokeWidth="6.5" /><path d="M-5 -37L9 -25" {...redondo} stroke={l.bajo} strokeWidth="9" /><path d="M3 -6H9" {...redondo} stroke="#F8FAFC" strokeWidth="6" />
        <Manga l={l} d="M4 -53L9 -48" /><Brazo l={l} d="M9 -48L15 -44" />
        <Cabeza l={l} x={4} y={-74} dx={4} gorro="casco" />
      </>
    )
  },
  read: l => (
    <>
      <Sombra rx={28} />
      <path d="M-9 -8V-33Q-9 -36 -5 -36H5Q9 -36 9 -33V-8Z" fill={l.ropa} stroke={l.ropa} strokeWidth="4" strokeLinejoin="round" />
      <path d="M-9 -10Q-26 -10 -20 -4Q-14 0 8 -3M9 -10Q26 -10 20 -4Q14 0 -8 -3" {...redondo} stroke={l.bajo} strokeWidth="8.5" />
      <path d="M-14 -1H-20M14 -1H20" {...redondo} stroke="#F8FAFC" strokeWidth="5" />
      <Cabeza l={l} x={0} y={-50} ojos="abajo" />
      <path d="M0 -13Q-8 -19 -19 -16V-32Q-8 -34 0 -28Q8 -34 19 -32V-16Q8 -19 0 -13Z" fill="#FACC15" stroke="#FFFDF2" strokeWidth="1.5" /><path d="M0 -28V-13" stroke="#C98A06" strokeWidth="2" />
      <Manga l={l} d="M-10 -32L-17 -26" /><Manga l={l} d="M10 -32L17 -26" />
      <circle cx="-19" cy="-22" r="4" fill={l.piel} /><circle cx="19" cy="-22" r="4" fill={l.piel} />
    </>
  ),
  // Sentado detrás de la mesa de pícnic (la mesa la pinta el parque delante)
  eat: l => (
    <>
      <path d="M-9 -20V-45Q-9 -48 -5 -48H5Q9 -48 9 -45V-20Z" fill={l.ropa} stroke={l.ropa} strokeWidth="5" strokeLinejoin="round" />
      <Manga l={l} d="M-9 -43L-15 -34" /><Brazo l={l} d="M-15 -34L-8 -28" />
      <Cabeza l={l} x={0} y={-63} boca="ninguna" />
      <circle cx="4" cy="-53" r="7" fill="#DC2626" /><path d="M4 -59Q5 -63 8 -64" {...redondo} stroke="#6B4423" strokeWidth="1.8" /><path d="M-3 -57A4.5 4.5 0 0 0 -2 -49A8 8 0 0 1 -3 -57Z" fill="#FFF3D6" stroke="#FFF3D6" strokeWidth="3" />
      <Manga l={l} d="M9 -43L17 -37" /><Brazo l={l} d="M17 -37L10 -48" />
    </>
  ),
  sing: l => (
    <>
      <Pierna l={l} muslo="M-4 -27L-5 -18" pie="M-5 -18V-5" punta="M-5 -3H-10" />
      <Pierna l={l} muslo="M4 -27L5 -18" pie="M5 -18V-5" punta="M5 -3H10" />
      <path d="M-8 -28V-50H8V-28Z" fill={l.ropa} stroke={l.ropa} strokeWidth="4" strokeLinejoin="round" />
      <Manga l={l} d="M-7 -47L-15 -43" /><Brazo l={l} d="M-15 -43L-24 -52" />
      <Cabeza l={l} x={0} y={-66} ojos="cerrados" boca="canta" />
      <path d="M9 -50L4 -55" {...redondo} stroke="#374151" strokeWidth="4" /><circle cx="3" cy="-56.5" r="4" fill="#1F2937" />
      <Manga l={l} d="M7 -46L15 -41" /><Brazo l={l} d="M15 -41L9 -48" />
      <g fill="#FFF7D6"><circle cx="25" cy="-68" r="3.2" /><path d="M26.5 -68V-80L34 -82V-78L28.5 -76.500V-68Z" /><circle cx="-29" cy="-70" r="2.8" /><path d="M-28 -70V-81L-22 -78L-26 -77V-70Z" /></g>
    </>
  ),
  // Tumbado en la manta, tapado con una colcha
  sleep: l => (
    <>
      <rect x="-42" y="-20" width="34" height="18" rx="8" fill="#FDFBF5" />
      <Cabeza l={l} x={-22} y={-17} giro={-14} ojos="cerrados" boca="dormido" />
      <path d="M-9 -3V-17Q-8 -23 0 -23Q20 -26 36 -18Q43 -14 43 -3Z" fill={l.ropa} /><path d="M-9 -3V-17Q-8 -23 0 -23L4 -23.500V-3Z" fill="#fff" fillOpacity=".55" />
      <path d="M14 -23V-3M25 -22V-3M35 -18V-3" stroke="#fff" strokeOpacity=".25" strokeWidth="3" />
      <g fill="none" stroke="#fff" strokeLinejoin="round" strokeLinecap="round"><path d="M3 -34h6l-6 7h6" strokeWidth="2.4" /><path d="M15 -47h8l-8 9h8" strokeWidth="2.8" /></g>
    </>
  ),
  // En el agua: medio cuerpo fuera, brazada y ondas
  swim: l => (
    <>
      <ellipse cx="0" cy="2" rx="38" ry="9" fill="#8ADCF7" />
      <path d="M-30 0Q-20 -11 -8 -8L-6 0Z" fill={l.piel} />
      <Brazo l={l} d="M-10 -5L-22 -20L-8 -27" />
      <Cabeza l={l} x={8} y={-13} dx={3} gorro="bano" />
      <Brazo l={l} d="M16 0L30 -2" />
      <path d="M-40 3Q-30 -3 -20 2T0 2T20 2T40 2Q38 14 0 14T-40 3Z" fill="#46B4E3" />
      <path d="M-34 7q7 -4 14 0t14 0M4 8q7 -4 14 0t12 -1" {...redondo} stroke="#fff" strokeOpacity=".85" strokeWidth="2" />
      <g fill="#fff"><circle cx="-31" cy="-14" r="2.2" /><circle cx="-35" cy="-6" r="1.7" /><circle cx="-2" cy="-33" r="1.9" /></g>
    </>
  ),
}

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

const FIGURAS = {
  birds: (
    <>
      <path d="M-9 2L-19 -2L-18 5L-9 6Z" fill="#1D5FAF" /><path d="M-11 4Q-8 -6 4 -6Q9 -11 14 -6Q17 -2 13 3Q8 11 -3 9Q-9 8 -11 4Z" fill="#2F7FD6" /><path d="M-2 9Q8 10 12 3Q5 5 -4 4Z" fill="#DCEEFF" /><path d="M16 -5L22 -3L15 -1Z" fill="#F59E0B" />
      <path d="M-3 0Q-14 -8 -11 -18Q2 -15 6 -2Z" fill="#1D5FAF" /><circle cx="11" cy="-4.5" r="1.5" fill={TINTA} />
    </>
  ),
  butterflies: (
    <>
      <path d="M-1 0Q-14 -15 -15 -3Q-15 4 -1 2ZM1 0Q14 -15 15 -3Q15 4 1 2Z" fill="#F472B6" /><path d="M-1 2Q-12 4 -9 11Q-5 14 -1 4ZM1 2Q12 4 9 11Q5 14 1 4Z" fill="#C026D3" /><circle cx="-9" cy="-3" r="2.3" fill="#FDE2F1" /><circle cx="9" cy="-3" r="2.3" fill="#FDE2F1" />
      <path d="M0 -5V9" {...redondo} stroke={TINTA} strokeWidth="2.6" /><path d="M0 -5Q-2 -10 -5 -11M0 -5Q2 -10 5 -11" {...redondo} stroke={TINTA} strokeWidth="1.2" />
    </>
  ),
  flowers: (
    <>
      <path d="M0 0V-20" {...redondo} stroke="#2F8F4E" strokeWidth="3" /><path d="M0 -3Q-11 -4 -11 -13Q-1 -12 0 -3ZM0 -5Q10 -7 11 -15Q1 -14 0 -5Z" fill="#3FA65A" />
      <path d="M-8 -34L-4 -30L0 -36L4 -30L8 -34Q11 -19 0 -19T-8 -34Z" fill="#E11D48" /><path d="M-4 -30L0 -36L4 -30Q4 -22 0 -19Q-4 -22 -4 -30Z" fill="#FB7185" />
    </>
  ),
  ducks: (
    <>
      <path d="M-14 -7Q-17 -13 -18 -15Q-10 -13 -7 -11Q2 -14 6 -9Q13 -10 13 -4Q12 3 0 3T-14 -7Z" fill="#FBCB3A" /><path d="M-7 -6Q-2 -11 5 -6Q1 0 -7 -6Z" fill="#E5A51B" />
      <circle cx="8" cy="-15" r="6.8" fill="#FBCB3A" /><path d="M14 -16Q20 -15 20 -13Q17 -11 13.5 -12Z" fill="#EA7317" /><circle cx="10" cy="-16.5" r="1.5" fill={TINTA} />
      <path d="M-18 2Q-12 -2 -6 2T6 2T18 1" {...redondo} stroke="#DFF6FF" strokeWidth="2" />
    </>
  ),
}
const SITIOS = {
  birds: [[52, 42], [118, 30], [180, 50], [244, 31], [102, 68]],
  butterflies: [[28, 322], [66, 317], [104, 324], [142, 308], [176, 324]],
  flowers: [[30, 376], [65, 380], [100, 376], [135, 380], [170, 376]],
  ducks: [[300, 316], [330, 332], [302, 346], [320, 367], [266, 313]],
}

// Dónde va cada acción (x, y de los pies), su mascota y su nombre, respecto a
// los pies. De atrás a delante: fila del fondo, camino y estanque.
// Cada mascota va pegada a su dueño y lejos de los demás sitios: de quién es se
// pregunta en el juego.
const LUGAR = {
  read: { x: 70, y: 176, pet: [-39, 3], nombre: [0, 9] },
  eat: { x: 150, y: 170, pet: [-46, 8], nombre: [0, 15] },
  sing: { x: 240, y: 158, pet: [-36, 2], nombre: [0, 21], petK: 0.9 },
  sleep: { x: 312, y: 178, pet: [31, 1], nombre: [18, 9], petK: 0.85 },
  run: { x: 66, y: 270, pet: [-45, 4], nombre: [0, 8] },
  bike: { x: 188, y: 270, pet: [-52, 6], nombre: [0, 8] },
  football: { x: 284, y: 262, pet: [-36, 4], nombre: [2, 8] },
  swim: { x: 250, y: 351, pet: [-54, 10], nombre: [0, 16] },
}

const Arbol = ({ x, y, k = 1, tono = '#3E9B55' }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cx="0" cy="0" rx="30" ry="5" fill="#1F5B34" fillOpacity=".22" />
    <path d="M-7 1Q-4 -20 -6 -50H7Q5 -20 9 1Z" fill="#8A5A36" /><path d="M-1 -34L-14 -48M2 -30L15 -46" stroke="#8A5A36" strokeWidth="5" strokeLinecap="round" />
    <path d="M-36 -52a19 19 0 0 1 4 -33a23 23 0 0 1 38 -17a22 22 0 0 1 32 22a18 18 0 0 1 -4 31Q0 -40 -36 -52Z" fill={tono} />
    <path d="M-28 -70a14 14 0 0 1 16 -15M2 -90a15 15 0 0 1 18 8M-8 -62a12 12 0 0 0 16 0" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="4" strokeLinecap="round" />
  </g>
)
const Escenario = () => (
  <g transform="translate(234 158)">
    <path d="M-40 0V-92M40 0V-92" stroke="#F1E7D6" strokeWidth="4" /><path d="M-46 -90Q0 -124 46 -90Z" fill="#D9485F" /><path d="M-30.5 -90Q-22 -106 0 -107Q-14 -100 -15 -90ZM15 -90Q14 -100 0 -107Q22 -106 30.5 -90Z" fill="#FBE4DC" />
    <path d="M-46 -90H46V-86H-46Z" fill="#B5354B" /><path d="M-44 -1H44L48 12H-48Z" fill="#C99463" /><path d="M-48 12H48V20H-48Z" fill="#8F5F38" />
  </g>
)
const Mesa = ({ comida }) => (
  <g transform="translate(150 170)">
    <path d="M-22 -14L-30 8M22 -14L30 8" stroke="#8F5F38" strokeWidth="5" strokeLinecap="round" /><path d="M-36 2H36" stroke="#A9713F" strokeWidth="6" strokeLinecap="round" />
    <path d="M-34 -21H34V-14H-34Z" fill="#C98F58" /><path d="M-34 -21H34V-19H-34Z" fill="#E3B27C" />
    {comida && <><ellipse cx="-20" cy="-22" rx="9" ry="2.5" fill="#fff" /><path d="M18 -22V-32H26V-22Z" fill="#7DD3FC" /></>}
  </g>
)
const Manta = () => (
  <g transform="translate(312 178)">
    <path d="M-46 -8L-40 -24H42L47 -8L50 5H-52Z" fill="#E8604C" /><path d="M-30 -24L-37 5M-10 -24L-13 5M10 -24L11 5M29 -24L35 5M-44 -14H45M-49 -4H48" stroke="#FBE4DC" strokeOpacity=".6" strokeWidth="3" />
  </g>
)

export default function Parque({ esc, etiqueta = 'Park' }) {
  const donde = Object.fromEntries(esc.ninos.map(p => [p.accion, p]))
  const persona = accion => {
    const p = donde[accion]
    if (!p) return null
    const { x, y } = LUGAR[accion]
    return <g transform={`translate(${x} ${y})`} data-tipo="accion">{NINOS[accion](LOOK[p.n])}</g>
  }
  // La mascota y el nombre van después del mueble, para que no los tape
  const compania = accion => {
    const p = donde[accion]
    if (!p) return null
    const { x, y, pet, nombre, petK = 1 } = LUGAR[accion]
    const ancho = p.n.length * 8.5 + 14
    return (
      <g transform={`translate(${x} ${y})`}>
        <g transform={`translate(${pet[0]} ${pet[1]}) scale(${p.mascota === 'turtle' ? petK * 0.86 : petK})`} data-tipo="mascota"><ellipse cx="1" cy="0" rx="17" ry="3.5" fill="#1F5B34" fillOpacity=".28" />{MASCOTAS[p.mascota]}</g>
        <g transform={`translate(${nombre[0]} ${nombre[1]})`}>
          <rect x={-ancho / 2} y="0" width={ancho} height="18" rx="9" fill="#fff" /><text y="13.5" textAnchor="middle" fontSize="13" fontWeight="800" fill={TINTA}>{p.n}</text>
        </g>
      </g>
    )
  }
  const grupo = id => SITIOS[id].slice(0, esc.grupos[id]).map(([x, y], i) => (
    <g key={i} transform={`translate(${x} ${y})`} data-tipo={id}>{FIGURAS[id]}</g>
  ))
  return (
    <svg viewBox="0 8 360 380" className="w-full h-auto block select-none" role="img" aria-label={etiqueta}>
      <rect width="360" height="392" fill="#BDE6F8" />
      <circle cx="322" cy="34" r="30" fill="#FFF1B8" fillOpacity=".55" /><circle cx="322" cy="34" r="19" fill="#FFD04D" />
      <path d="M8 74a11 11 0 0 1 9 -17a16 16 0 0 1 29 0a11 11 0 0 1 9 17ZM258 72a9 9 0 0 1 7 -14a13 13 0 0 1 24 0a9 9 0 0 1 7 14Z" fill="#fff" fillOpacity=".7" />
      <path d="M0 116Q60 78 128 104T258 92T360 108V200H0Z" fill="#A9D8A0" />
      <path d="M0 136Q80 114 170 128T360 122V392H0Z" fill="#83C678" />
      <Arbol x={142} y={138} k={0.55} tono="#5BAF68" /><Arbol x={344} y={138} k={0.7} tono="#4FA560" />
      <path d="M0 222Q90 206 190 218T360 210V276Q270 286 180 280T0 288Z" fill="#EFDCB0" /><path d="M0 222Q90 206 190 218T360 210V214Q280 222 190 222T0 226Z" fill="#D9C08A" fillOpacity=".7" />
      <path d="M8 206q3 -8 5 0q3 -9 6 0M118 200q3 -8 5 0q3 -9 6 0M190 300q3 -8 5 0q3 -9 6 0M346 202q3 -8 5 0" {...redondo} stroke="#4E9B57" strokeWidth="2" />
      {grupo('birds')}

      <Arbol x={24} y={172} k={1.05} />
      {persona('read')}{compania('read')}
      <Escenario />{persona('sing')}{compania('sing')}
      {persona('eat')}<Mesa comida={!!donde.eat} />{compania('eat')}
      <Manta />{persona('sleep')}{compania('sleep')}

      {['run', 'bike', 'football'].map(a => <g key={a}>{persona(a)}{compania(a)}</g>)}

      <path d="M4 352Q50 340 100 344T196 354Q202 392 196 392H4Z" fill="#8B5E3C" /><path d="M4 352Q50 340 100 344T196 354" {...redondo} stroke="#6E472B" strokeWidth="3" /><path d="M16 368h6M50 362h6M84 386h6M118 364h6M152 384h6M184 368h6" {...redondo} stroke="#A97A52" strokeWidth="2.5" />
      <path d="M206 342Q204 302 262 298Q322 288 354 312Q368 348 348 376Q300 396 240 386Q208 376 206 342Z" fill="#D9C08A" /><path d="M213 342Q212 308 264 304Q320 295 348 317Q360 346 342 370Q298 389 243 380Q214 371 213 342Z" fill="#5CC0EA" /><path d="M226 330Q232 314 262 311Q300 305 328 314" {...redondo} stroke="#fff" strokeOpacity=".45" strokeWidth="3" />
      {grupo('ducks')}
      {persona('swim')}{compania('swim')}
      {grupo('flowers')}{grupo('butterflies')}
    </svg>
  )
}
