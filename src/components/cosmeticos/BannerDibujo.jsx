// Fondos de fila (banners) dibujados: un paisaje de lado a lado. Se guarda el
// ID (equippedBanner / bannerId), así que lo ya comprado se ve con el dibujo
// nuevo. Banner nuevo = entrada en BANNERS (data/cosmetics.js) + dibujo aquí,
// en BANNER_SVG (lo exige cosmeticos.test.js).
//
// Lienzo de 640×40 anclado a la derecha: en una fila corta se ve solo el
// tramo final, así que lo importante va de x=420 a 640. Tonos apagados: encima
// va el nombre en blanco, con un velo oscuro a la izquierda.

const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const Fondo = ({ c }) => <rect width="640" height="40" fill={c} />
const Estrellas = ({ n = 40, c = '#fff', alto = 34 }) => rep(n, i => (
  <circle key={i} className={i % 4 === 0 ? 'cos-parpadea' : undefined} style={i % 4 === 0 ? { animationDelay: `${(i % 7) * 0.3}s` } : undefined}
    cx={(i * 83) % 640} cy={2 + ((i * 47) % alto)} r={i % 3 ? 0.6 : 1.1} fill={c} />
))
const Nube = ({ x, y, e = 1, c = '#fff' }) => <g transform={`translate(${x} ${y}) scale(${e})`} fill={c}><circle cx="-9" r="6" /><circle cy="-4" r="8" /><circle cx="10" r="6" /><rect x="-10" width="21" height="6" rx="3" /></g>
const Pino = ({ x, h, c }) => <path d={`M${x} ${40 - h}l${h * 0.3} ${h * 0.45}h-${h * 0.13}l${h * 0.2} ${h * 0.4}h-${h * 0.74}l${h * 0.2} -${h * 0.4}h-${h * 0.13}z`} fill={c} />

const Cuaderno = () => (
  <>
    <Fondo c="#24407a" />
    {rep(64, i => <path key={i} d={`M${i * 10} 0v40`} stroke="#3a5a9c" strokeWidth=".6" />)}
    {rep(4, i => <path key={i} d={`M0 ${5 + i * 10}h640`} stroke="#3a5a9c" strokeWidth=".6" />)}
    <g transform="translate(-42 0)">
    <g fill="none" stroke="#dbeafe" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M432 30l14 -20 14 20z" /><circle cx="490" cy="20" r="10" /><path d="M490 20h10M340 28q8 -20 16 0t16 0" />
      <path d="M598 9l3 7 7 .6 -5.5 5 1.7 7 -6.2 -3.7 -6.2 3.7 1.7 -7 -5.5 -5 7 -.6z" stroke="#fde047" />
    </g>
    <g transform="translate(556 21) rotate(-28)"><rect x="-22" y="-4" width="32" height="8" fill="#f59e0b" /><path d="M10 -4l10 4 -10 4z" fill="#fde7c3" /><path d="M16.5 -1.4l3.5 1.4 -3.5 1.4z" fill="#1f2937" /><rect x="-27" y="-4" width="5" height="8" fill="#f472b6" /></g>
    </g>
  </>
)
const Tiza = () => (
  <>
    <Fondo c="#1f4d3d" /><rect y="36" width="640" height="4" fill="#8a5a2b" />
    <g transform="translate(-50 0)">
    <g fill="none" stroke="#e8f5ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M440 6v24h32M440 26q14 -2 18 -10t12 -10" /><circle cx="505" cy="18" r="3" fill="#e8f5ee" />
      <ellipse cx="505" cy="18" rx="15" ry="5.5" /><ellipse cx="505" cy="18" rx="15" ry="5.5" transform="rotate(60 505 18)" /><ellipse cx="505" cy="18" rx="15" ry="5.5" transform="rotate(120 505 18)" />
      <path d="M350 28l22 0 0 -18z" />
    </g>
    <text x="536" y="25" fontSize="17" fontWeight="800" fill="#fde68a">a²+b²=c²</text>
    <rect x="395" y="33" width="14" height="3.5" rx="1" fill="#fff" /><rect x="415" y="33" width="9" height="3.5" rx="1" fill="#fda4af" />
    </g>
  </>
)
const Volcan = () => (
  <>
    <Fondo c="#45161f" /><path d="M0 40V28l60 -10 70 14 90 -16 80 14 70 -12 90 16 180 0V40z" fill="#6a2027" />
    <path d="M250 40l38 -24h10l34 24z" fill="#2b0f17" /><path d="M284 18l4 -2h10l3 2 -5 7 -4 -4 -4 6z" fill="#f97316" />
    <g className="cos-flota"><circle cx="553" cy="4" r="6" fill="#7c4a52" /><circle cx="564" cy="1" r="7" fill="#8d5a61" /><circle cx="577" cy="4" r="5" fill="#7c4a52" /></g>
    <path d="M490 40l56 -30h28l58 30z" fill="#260c14" />
    <path d="M543 12l3 -2h28l4 2 8 14 -7 -4 -6 14 -6 -17 -7 21 -5 -19 -8 9 -3 -7z" fill="#f97316" /><path d="M550 10h20l2 8 -6 -2 -4 9 -4 -8 -7 3z" fill="#fde047" />
    <path d="M534 9l-7 -5M584 8l8 -5M560 7V1" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" />
  </>
)
const Pez = ({ x, y, c, e = 1, className }) => <g className={className} transform={`translate(${x} ${y})`}><g transform={`scale(${e})`}><path d="M7 0l8 -6v12z" fill={c} /><ellipse rx="10" ry="6" fill={c} /><path d="M-1 -6q4 6 0 12" stroke="#fff" strokeWidth="2" fill="none" /><circle cx="-6" cy="-1" r="1.4" fill="#0b1020" /></g></g>
const Mar = () => (
  <>
    <Fondo c="#0d4a73" /><path d="M0 0h640v7q-20 6 -40 0t-40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0 -40 0z" fill="#13608f" />
    <path d="M0 40v-6q80 -8 160 0t160 0 160 -1 160 0v7z" fill="#b98d4f" />
    {rep(16, i => <path key={i} d={`M${20 + i * 41} 36q-5 -7 0 -12t0 -11`} stroke={i % 2 ? '#22a06b' : '#137a54'} strokeWidth="3.5" fill="none" strokeLinecap="round" />)}
    <path d="M572 36v-14M572 29q-9 0 -9 -9M572 26q9 0 9 -10M566 36q-10 -3 -10 -9" stroke="#f0567a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Pez x={530} y={18} c="#f59e0b" /><Pez x={480} y={23} c="#e879a8" e={0.7} /><Pez x={452} y={13} c="#e879a8" e={0.6} /><Pez x={310} y={18} c="#f59e0b" e={0.8} />
    {[[522, 12], [519, 6], [617, 14], [621, 7], [420, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="none" stroke="#bae6fd" />)}
  </>
)
const Bosque = () => (
  <>
    <Fondo c="#163a35" /><circle cx="560" cy="13" r="8" fill="#e8efc6" />
    {rep(34, i => <Pino key={i} x={8 + i * 19.5} h={22 + ((i * 7) % 9)} c="#1f5a44" />)}
    {rep(22, i => <Pino key={i} x={i * 31} h={i === 18 || i === 19 ? 12 : 26 + ((i * 5) % 11)} c="#0e2b22" />)}
    <path d="M0 40v-3q160 -5 320 0t320 -1v4z" fill="#2f7a4a" />
    <g fill="#c98a4b"><ellipse cx="578" cy="28" rx="8" ry="4.5" /><path d="M572 30v8M576 31v7M582 31v7M585 29v9" stroke="#c98a4b" strokeWidth="2" /><path d="M570 29l-2 -7 5 -2 6 5z" /><ellipse cx="567" cy="20.5" rx="4.5" ry="2.6" transform="rotate(12 567 20.5)" /><path d="M572 18l5 -2 -3 4z" /><path d="M568 18l-3 -7M566 14l-4 -1M570 18l2 -8M571 14l4 -2" stroke="#e8d2a8" strokeWidth="1.2" fill="none" strokeLinecap="round" /><circle cx="566" cy="20" r=".7" fill="#1c1917" /></g>
  </>
)
const Desierto = () => (
  <>
    <Fondo c="#7a4a1c" /><circle cx="553" cy="11" r="8" fill="#fcd34d" />
    <path d="M448 36l30 -27 30 27z" fill="#c98a3a" /><path d="M478 9l30 27h-20z" fill="#8f5c22" /><path d="M500 36l21 -18 21 18z" fill="#c98a3a" /><path d="M521 18l21 18h-14z" fill="#8f5c22" />
    <path d="M180 36l22 -19 22 19z" fill="#a8702c" /><path d="M202 17l22 19h-15z" fill="#7d4f1d" />
    <path d="M0 40v-8q90 -9 180 0t190 -1 150 1 120 -3v11z" fill="#a86a28" /><path d="M0 40v-3q150 -7 300 0t340 -1v4z" fill="#8a5320" />
    <path d="M572 37V17M572 29h-7v-7M572 26h7v-6" stroke="#2f7a4a" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M350 38V24M350 32h5v-4" stroke="#2f7a4a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
  </>
)
const Castillo = () => (
  <>
    <Fondo c="#2e2158" /><Estrellas n={34} c="#d8ccff" alto={22} /><circle cx="466" cy="13" r="9" fill="#f5e9b8" /><circle cx="470" cy="11" r="8" fill="#2e2158" />
    <path d="M0 40V30q80 -14 160 0t160 -2 160 2 160 -4v14z" fill="#463480" />
    <g fill="#150e30"><path d="M486 40V18h4v-3h4v3h4v-3h4v3h4v22zM556 40V18h4v-3h4v3h4v-3h4v3h4v22z" /><path d="M506 40V26h50v14z" /><path d="M518 28V12h26v16z" /><path d="M515 13l16 -12 16 12zM484 16l12 -9 12 9zM554 16l12 -9 12 9z" fill="#6d4fc4" /></g>
    <g fill="#fcd34d"><rect x="528" y="16" width="6" height="7" rx="3" /><rect x="494" y="24" width="4" height="6" rx="2" /><rect x="564" y="24" width="4" height="6" rx="2" /></g><path d="M524 40v-6q7 -7 14 0v6z" fill="#8a5a2b" />
    {[[440, 12], [425, 19], [330, 12]].map(([x, y]) => <path key={x} d={`M${x} ${y}q-4 -5 -9 -2 4 1 4 4 3 -2 5 1 2 -3 5 -1 0 -3 4 -4 -5 -3 -9 2z`} fill="#150e30" />)}
  </>
)
const Playa = () => (
  <>
    <Fondo c="#a8433f" /><rect y="10" width="640" height="14" fill="#c65f3f" /><circle cx="500" cy="24" r="14" fill="#fcd34d" />
    <rect y="24" width="640" height="16" fill="#3a3f78" />{rep(9, i => <path key={i} d={`M${480 + (i % 3) * 14 - i} ${27 + i * 1.3}h${18 - i}`} stroke="#fbbf77" strokeWidth="1.2" />)}
    <g transform="translate(-22 0)"><path d="M438 27h26l-5 6h-17z" fill="#f8fafc" /><path d="M450 25V8l12 17zM447 25V12l-8 13z" fill="#fde7c3" /></g>
    <path d="M520 40q22 -12 120 -11v11z" fill="#d9a35c" /><g transform="translate(-44 0)"><path d="M602 32q-4 -12 3 -22" stroke="#5b3414" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M605 10q-12 -8 -20 1 10 -3 20 -1zM605 10q-13 0 -15 10 6 -8 15 -10zM605 10q9 -9 19 -1 -10 -2 -19 1zM605 10q12 1 13 11 -5 -8 -13 -11zM605 10q0 -8 8 -10 -3 5 -8 10z" fill="#1f6b46" /></g>
    <path d="M0 40v-4q60 -5 120 4z" fill="#d9a35c" />
  </>
)
const Aurora = () => (
  <>
    <Fondo c="#0f2b45" /><Estrellas n={36} alto={24} />
    <g className="cos-flota" fill="none" strokeLinecap="round"><path d="M-10 22q80 -26 160 -8t160 -4 160 0 180 -4" stroke="#1f9e7a" strokeWidth="9" opacity=".75" /><path d="M-10 14q90 -18 170 -4t150 -6 170 4 170 -6" stroke="#34d399" strokeWidth="4" opacity=".85" /><path d="M-10 27q90 -20 170 -6t160 -5 160 2 170 -6" stroke="#8b5cf6" strokeWidth="5" opacity=".7" /></g>
    <path d="M0 40l50 -14 40 9 60 -16 60 18 70 -13 60 12 70 -15 60 14 50 -16 46 17 74 -11V40z" fill="#29506f" /><path d="M450 24l20 -3 -4 -0M460 30z" fill="#fff" /><path d="M506 25l14 -6 13 5 -6 1 -5 4 -5 -4 -4 3z" fill="#e6f3fb" /><path d="M138 22l12 -3 12 4 -6 4 -6 -3 -5 3z" fill="#e6f3fb" />
    <path d="M0 40v-3q160 -5 320 0t320 -1v4z" fill="#dcecf7" /><g transform="translate(-26 0)"><path d="M566 37q1 -13 15 -13t15 13z" fill="#f8fbff" /><path d="M590 37v-4q5 -6 10 0v4z" fill="#29506f" /><path d="M570 30h22M568 34h20M578 25v5M573 30v4M584 30v4" stroke="#a9c8de" strokeWidth="1" /></g>
  </>
)
const FuegoB = () => (
  <>
    <Fondo c="#4a1212" />
    {rep(24, i => <path key={i} className="cos-llama-b" style={{ animationDelay: `${(i * 0.31) % 1}s` }} d={`M${i * 28 - 8} 42q-6 -14 6 -${20 + ((i * 5) % 9)}q0 7 5 8q1 -12 11 -${8 + (i % 3) * 3}q-3 12 6 14q5 8 -2 20z`} fill={i % 2 ? '#dc2626' : '#c2410c'} />)}
    {rep(24, i => <path key={i} className="cos-llama-b" style={{ animationDelay: `${(i * 0.47) % 1}s` }} d={`M${i * 28 + 2} 42q-4 -9 5 -${14 + ((i * 3) % 6)}q1 6 5 7q5 5 0 14z`} fill="#f59e0b" />)}
    {rep(18, i => <circle key={i} className="cos-parpadea" style={{ animationDelay: `${(i % 6) * 0.3}s` }} cx={(i * 97) % 640} cy={3 + ((i * 13) % 14)} r="1.3" fill="#fde047" />)}
  </>
)
const Espacio = () => (
  <>
    <Fondo c="#17123d" /><Estrellas n={70} /><path d="M330 34q90 -34 200 -18" stroke="#3b2f80" strokeWidth="12" fill="none" strokeLinecap="round" />
    <g transform="translate(-26 0)"><circle cx="586" cy="21" r="12" fill="#e8925a" /><path d="M575 17h21M574.5 23h23" stroke="#c96d3c" strokeWidth="2.5" /><ellipse cx="586" cy="21" rx="22" ry="5" fill="none" stroke="#fde2b0" strokeWidth="2.5" transform="rotate(-14 586 21)" /><path d="M574.6 18a12 12 0 0 1 23 -1l-23 6z" fill="#e8925a" /></g>
    <circle cx="452" cy="13" r="7" fill="#38a3d8" /><path d="M447 10q5 3 9 -1M447 15q4 2 8 2" stroke="#7ee0a8" strokeWidth="2.5" fill="none" strokeLinecap="round" /><circle cx="632" cy="9" r="4" fill="#c4b5fd" /><circle cx="250" cy="24" r="6" fill="#d9669b" />
    <g className="cos-flota"><g transform="translate(492 20) rotate(68)"><path d="M0 -14q7 6 6 18h-12q-1 -12 6 -18z" fill="#f1f5f9" /><path d="M0 -14q4 3 5 8h-10q1 -5 5 -8zM-6 -1l-5 7 5 -1zM6 -1l5 7 -5 -1z" fill="#ef4444" /><circle cy="-2" r="2.5" fill="#38a3d8" /><path d="M-4 5h8l-4 10z" fill="#fbbf24" /></g></g>
  </>
)
const Ciudad = () => (
  <>
    <Fondo c="#140d33" /><circle cx="548" cy="20" r="15" fill="#d9468f" />{[15, 20, 25, 30].map((y, i) => <path key={y} d={`M530 ${y}h36`} stroke="#140d33" strokeWidth={1 + i * 0.5} />)}
    {rep(27, i => {
      const h = 14 + ((i * 11) % 20), x = i * 24, c = ['#22d3ee', '#e879f9', '#a3e635'][i % 3]
      if (i === 22 || i === 23) return null
      return <g key={i}><path d={`M${x} 41V${40 - h}h20V41`} fill="#0a0720" stroke={c} strokeWidth="1.3" />{rep(Math.floor(h / 7), j => <path key={j} className={(i + j) % 4 === 0 ? 'cos-parpadea' : undefined} d={`M${x + 4} ${44 - h + j * 6}h4M${x + 12} ${44 - h + j * 6}h4`} stroke={c} strokeWidth="2.2" />)}</g>
    })}
    <path d="M0 39.2h640" stroke="#22d3ee" strokeWidth="1.5" />
  </>
)
const ArcoirisB = () => (
  <>
    <Fondo c="#2b5a94" />
    {['#e0524f', '#ea8a3c', '#f0c94a', '#4fae6a', '#4b7fe0', '#8a63d2'].map((c, i) => <g key={c} fill="none" stroke={c} strokeWidth="3.2"><circle cx="535" cy="52" r={48 - i * 3} /><circle cx="235" cy="56" r={48 - i * 3} /></g>)}
    <path d="M0 40v-4q160 -8 320 0t320 -1v5z" fill="#3f8a55" />
    <g className="cos-flota"><Nube x={486} y={28} c="#dbe8f7" /><Nube x={588} y={27} e={1.1} c="#dbe8f7" /><Nube x={425} y={12} e={0.7} c="#a9c4e4" /><Nube x={622} y={9} e={0.6} c="#a9c4e4" /><Nube x={190} y={28} c="#dbe8f7" /><Nube x={330} y={13} e={0.8} c="#a9c4e4" /></g>
  </>
)

export const BANNER_SVG = {
  banner_notebook: Cuaderno, banner_chalk: Tiza,
  banner_crimson: Volcan, banner_ocean: Mar, banner_forest: Bosque, banner_amber: Desierto,
  banner_dusk: Castillo, banner_sunset: Playa, banner_aurora: Aurora,
  banner_fire: FuegoB, banner_galaxy: Espacio, banner_neon: Ciudad, banner_rainbow: ArcoirisB,
}

/**
 * El paisaje, de fondo de su contenedor (que debe ser `relative overflow-hidden`).
 * velo: oscurece la izquierda para que se lea el nombre.
 * grande: caja alta (escaparate, perfil): encuadra el dibujo principal.
 */
export default function BannerDibujo({ id, velo = true, grande = false }) {
  const Svg = BANNER_SVG[id]
  if (!Svg) return null
  return (
    <span className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg viewBox={grande ? '0 0 584 40' : '0 0 640 40'} preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 w-full h-full"><Svg /></svg>
      {velo && <span className="absolute inset-0 bg-gradient-to-r from-[#0b1020]/85 via-[#0b1020]/45 to-transparent" />}
    </span>
  )
}
