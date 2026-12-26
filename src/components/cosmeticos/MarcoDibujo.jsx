// Marcos de avatar dibujados. En la cuenta y en los rankings se guarda el ID
// (equippedFrame / frameId), así que lo ya comprado se ve con el dibujo nuevo
// sin migrar nada. Marco nuevo = entrada en FRAMES (data/cosmetics.js) +
// dibujo aquí, en MARCO_SVG (lo exige cosmeticos.test.js).
//
// Lienzo de -64 a 64: el avatar es un círculo de radio 47 en el centro y no se
// tapa; el adorno va de 44 a 64, por fuera. Colores planos. Se ve a 24 px en
// el ranking y a 120 en la tienda: formas grandes y pocas.
import { cloneElement, memo } from 'react'

// n adornos alrededor. El giro va en el propio adorno; si se mueve (lleva
// clase) o son varias piezas, en un grupo.
const gira = (n, hijo, desde = 0) => Array.from({ length: n }, (_, i) => {
  const h = hijo(i), giro = `rotate(${desde + (360 / n) * i})`
  if (!h) return null
  return typeof h.type === 'string' && !h.props.className ? cloneElement(h, { key: i, transform: `${giro} ${h.props.transform ?? ''}` }) : <g key={i} transform={giro}>{h}</g>
})
const Aro = ({ r = 48, w = 6, c }) => <circle r={r} fill="none" stroke={c} strokeWidth={w} />

const Liso = () => <><Aro c="#7c3aed" /><Aro r={46} w={2} c="#a78bfa" /></>
const Lunares = () => (
  <>
    <Aro r={51} w={12} c="#0d9488" /><Aro r={46} w={2} c="#99f6e4" />
    {gira(12, () => <circle cy="-52.5" r="3.2" fill="#ccfbf1" />)}
  </>
)
const Caramelo = () => (
  <>
    <Aro r={51} w={12} c="#fff1f2" />
    {gira(12, () => <path d="M-9 -45.5L-2 -57h9.5L1 -45.5z" fill="#e11d48" />)}
    <Aro r={57} w={1.5} c="#fda4af" /><Aro r={45.5} w={2} c="#be123c" />
  </>
)
const TELA = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#a855f7']
const Banderines = () => (
  <>
    {gira(15, i => <path d="M-8.5 -48H8.5L7 -63L0 -57L-7 -63z" fill={TELA[i % 5]} />)}
    {gira(15, () => <path d="M0 -48H8.5L7 -63L0 -57z" fill="#0b1020" fillOpacity=".18" />)}
    <Aro r={48} w={4} c="#fff7e6" />
  </>
)
const Brujula = () => (
  <>
    <Aro r={54} w={17} c="#fbbf24" /><Aro r={47} w={3} c="#fff3c4" />
    {gira(36, i => i % 9 > 0 && <path d={`M0 -62.5v${i % 3 ? 4 : 8}`} stroke="#78350f" strokeWidth={i % 3 ? 1.4 : 2.4} />)}
    {gira(4, i => <path d="M-6.5 -49L0 -64L6.5 -49z" fill={i ? '#78350f' : '#dc2626'} />)}
  </>
)
const Estrellitas = () => (
  <>
    <Aro r={49} w={5} c="#1d4ed8" /><Aro r={46} w={2} c="#93c5fd" />
    {gira(10, i => <path transform={`translate(0 -53.5) scale(${i % 2 ? 0.75 : 1.1})`} d="M0 -9L2.6 -3.2L9 -2.5L4.3 1.8L5.6 8L0 4.8L-5.6 8L-4.3 1.8L-9 -2.5L-2.6 -3.2z" fill={i % 2 ? '#fde68a' : '#facc15'} />)}
  </>
)
const Engranaje = () => (
  <>
    {gira(12, () => <path d="M-6 -48L-4.5 -61h9L6 -48z" fill="#94a3b8" />)}
    <Aro r={50} w={9} c="#94a3b8" /><Aro r={47} w={3} c="#e2e8f0" />
    {gira(6, () => <circle cy="-51.5" r="2" fill="#475569" />, 30)}
  </>
)
const LAPIZ = ['#ef4444', '#f59e0b', '#facc15', '#22c55e', '#38bdf8', '#6366f1', '#ec4899']
const Lapices = () => (
  <>
    {gira(14, i => (
      <g>
        <path d="M-7 -46v-8L0 -64l7 10v8z" fill="#f5d6a8" />
        <path d="M-2.5 -60.5L0 -64l2.5 3.5z" fill={LAPIZ[i % 7]} />
        <path d="M-7.5 -45v-9l3.7 -2 3.8 2 3.7 -2 3.8 2v9z" fill={LAPIZ[i % 7]} />
      </g>
    ))}
    <Aro r={47} w={3} c="#fff7e6" />
  </>
)
const Cuerda = () => (
  <>
    <Aro r={50} w={10} c="#8a5a2b" />
    <circle r="50" fill="none" stroke="#d9a866" strokeWidth="8" strokeDasharray="9 4.09" />
    <path d="M-3 52Q-22 42 -21 53T-3 54M3 52Q22 42 21 53T3 54" fill="none" stroke="#f2cf96" strokeWidth="5" strokeLinecap="round" />
    <circle cy="53" r="5.5" fill="#8a5a2b" stroke="#f2cf96" strokeWidth="1.5" />
  </>
)
const Escamas = () => (
  <>
    {gira(16, i => <path d="M-9 -47L0 -60L9 -47z" fill={i % 2 ? '#b91c1c' : '#ef4444'} />, 11.25)}
    <Aro c="#991b1b" />
    {[-1, 1].map(l => <path key={l} transform={`scale(${l} 1)`} d="M16 -47Q22 -56 34 -64Q42 -52 30 -39z" fill="#fcd9a0" stroke="#991b1b" strokeWidth="2" />)}
  </>
)
const Olas = () => (
  <>
    {gira(10, () => <path d="M-17 -44Q-12 -62 4 -61Q13 -60 11 -53Q7 -56 4 -53Q4 -47 17 -45z" fill="#2563eb" />)}
    {gira(10, () => <path d="M-10 -53Q-5 -61 4 -61Q12 -60 11 -53" fill="none" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />)}
    <Aro c="#1d4ed8" /><Aro r={46} w={2} c="#7dd3fc" />
  </>
)
const Enredadera = () => (
  <>
    <Aro r={49} w={4} c="#7c4a21" />
    {gira(12, i => <path transform={`translate(0 ${i % 2 ? -53 : -48}) rotate(${i % 2 ? 60 : 115})`} d="M0 7Q-9 0 0 -12Q9 0 0 7z" fill={i % 2 ? '#22c55e' : '#15803d'} />)}
    {gira(4, () => <circle cy="-55" r="4" fill="#f43f5e" />, 15)}
  </>
)
const Laurel = () => (
  <>
    <Aro r={47} w={3} c="#b45309" />
    {[-1, 1].map(l => (
      <g key={l} transform={`scale(${l} 1)`}>
        {[22, 44, 66, 88, 110, 132, 152].map((a, i) => (
          <g key={a} transform={`rotate(${180 - a}) translate(0 -52)`}>
            <path transform="rotate(-62)" d="M0 8Q-8 0 0 -13Q8 0 0 8z" fill={i % 2 ? '#fbbf24' : '#f59e0b'} />
            <path transform="translate(0 5) rotate(-100)" d="M0 6Q-6 0 0 -10Q6 0 0 6z" fill="#d97706" />
          </g>
        ))}
      </g>
    ))}
    <path d="M-3 50l-13 -5v13zM3 50l13 -5v13z" fill="#dc2626" /><circle cy="51" r="5" fill="#991b1b" />
  </>
)
const Flores = () => (
  <>
    <Aro r={48} w={4} c="#be185d" />
    {gira(9, i => (
      <g transform={`translate(0 -53) scale(${i % 2 ? 0.8 : 1})`}>
        {gira(5, () => <ellipse cy="-6" rx="4.6" ry="5.5" fill={i % 2 ? '#fbcfe8' : '#f472b6'} />)}
        <circle r="3.5" fill="#facc15" />
      </g>
    ))}
  </>
)
const Hielo = () => (
  <>
    {gira(15, i => {
      const h = [63, 55, 59][i % 3]
      return <g><path d={`M-8 -46L-4 ${-h + 5}L0 ${-h}L5 ${-h + 7}L8 -46z`} fill={['#67e8f9', '#22d3ee', '#a5f3fc'][i % 3]} /><path d={`M0 ${-h}L5 ${-h + 7}L8 -46L1 -46z`} fill="#0891b2" fillOpacity=".55" /></g>
    })}
    <Aro r={47.5} w={5} c="#0e7490" /><Aro r={46} w={2} c="#ecfeff" />
  </>
)
const Sol = () => (
  <>
    {gira(16, i => <path d={i % 2 ? 'M-5 -48L0 -57L5 -48z' : 'M-8 -48L0 -64L8 -48z'} fill={i % 2 ? '#fbbf24' : '#f97316'} />)}
    <Aro c="#ea580c" /><Aro r={46} w={2} c="#fde68a" />
  </>
)
const Arcoiris = () => (
  <>
    {['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'].map((c, i) => <Aro key={c} r={60.5 - i * 2.8} w={3} c={c} />)}
    {[-1, 1].map(l => (
      <g key={l} transform={`translate(${l * 32} 46)`}><circle cx={-9} r="8" fill="#fff" /><circle cx={9} r="8" fill="#fff" /><circle cy="-5" r="10" fill="#fff" /><rect x="-10" width="20" height="8" fill="#e0e7ff" /></g>
    ))}
    {[[-46, -36], [44, -40], [0, -57]].map(([x, y], i) => <path key={i} className="cos-parpadea" style={{ animationDelay: `${i * 0.5}s` }} transform={`translate(${x} ${y})`} d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2z" fill="#fff" />)}
  </>
)
const LLAMA = 'M-10 -44Q-14 -54 -5 -57Q-4 -52 -2 -52Q-3 -60 4 -65Q3 -57 8 -54Q12 -50 10 -44z'
const Llamas = () => (
  <>
    {gira(12, i => <path className="cos-llama" style={{ animationDelay: `${(i * 0.37) % 1}s` }} d={LLAMA} fill={i % 2 ? '#dc2626' : '#f97316'} />)}
    {gira(12, i => <path className="cos-llama" style={{ animationDelay: `${(i * 0.23) % 1}s` }} d="M-6 -45Q-8 -52 0 -58Q0 -53 5 -50Q7 -47 6 -45z" fill="#fde047" />, 0)}
    <Aro c="#b91c1c" /><Aro r={46} w={2} c="#fde047" />
  </>
)
const Orbita = () => (
  <>
    <Aro r={49} w={9} c="#312e81" />
    {gira(9, i => <circle cy="-49" r={i % 3 ? 1.3 : 2.2} fill="#fff" />)}
    <circle r="57" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 4" />
    <g className="cos-gira">
      <circle cx="0" cy="-57" r="7" fill="#f472b6" /><path d="M-11 -54Q0 -62 11 -60" stroke="#fde68a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="48" cy="31" r="5.5" fill="#38bdf8" /><circle cx="-50" cy="28" r="4" fill="#fbbf24" />
    </g>
  </>
)
const Neon = () => (
  <>
    <Aro r={52} w={14} c="#0b0820" />
    <circle className="cos-gira" r="55" fill="none" stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="70 16.39" />
    <circle className="cos-gira-atras" r="49" fill="none" stroke="#e879f9" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="40 11.31" />
    {[0, 120, 240].map(a => <path key={a} transform={`rotate(${a})`} d="M3 -64L-7 -51h6l-3 11L7 -54H1z" fill="#a3ff12" stroke="#0b0820" strokeWidth="2" />)}
  </>
)

export const MARCO_SVG = {
  default: Liso, frame_dots: Lunares, frame_candy: Caramelo, frame_flags: Banderines, frame_compass: Brujula, frame_stars: Estrellitas,
  silver: Engranaje, frame_pencils: Lapices, frame_rope: Cuerda, red: Escamas, blue: Olas,
  green: Enredadera, gold: Laurel, pink: Flores, cyan: Hielo, orange: Sol,
  rainbow: Arcoiris, fire: Llamas, galaxy: Orbita, neon: Neon,
}

// Aparte y con memo: el tamaño (style) llega nuevo cada vez; el dibujo, no
const Adorno = memo(function Adorno({ id }) {
  const Svg = MARCO_SVG[id] ?? Liso
  return <Svg />
})

export default function MarcoDibujo({ id, className, style }) {
  return <svg viewBox="-64 -64 128 128" className={className} style={style} aria-hidden="true"><Adorno id={id} /></svg>
}
