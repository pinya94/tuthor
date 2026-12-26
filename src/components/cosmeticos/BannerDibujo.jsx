// Fondos de fila (banners) dibujados: un paisaje de lado a lado. Se guarda el
// ID (equippedBanner / bannerId), así que lo ya comprado se ve con el dibujo
// nuevo. Banner nuevo = entrada en BANNERS (data/cosmetics.js) + dibujo aquí,
// en BANNER_SVG (lo exige cosmeticos.test.js).
//
// Lienzo de 640×40 anclado a la derecha: en una fila corta se ve solo el
// tramo final, así que lo importante va de x=420 a 640. El motivo principal,
// hacia x=545: en el escaparate de la tienda, a la izquierda lo tapa el avatar
// y arriba a la derecha, la etiqueta de rareza. Tonos apagados: encima va el
// nombre en blanco, con un velo oscuro a la izquierda.
import { memo } from 'react'

const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const Fondo = ({ c }) => <rect width="640" height="40" fill={c} />
// Lo que se repite y no se mueve va en un solo trazo: con un elemento por
// estrella, copo o pino, la tienda tardaba en abrirse en los móviles modestos.
// Una de cada cuatro estrellas parpadea, salvo que sean `quietas`.
const Estrellas = ({ n = 40, c = '#fff', y = 2, alto = 34, quietas = false }) => {
  const todas = rep(n, i => ({ i, x: (i * 83) % 640, y: y + ((i * 47) % alto), r: i % 3 ? 0.6 : 1.1 }))
  const viva = p => !quietas && p.i % 4 === 0
  return (
    <>
      {[0.6, 1.1].map(r => <path key={r} d={todas.filter(p => p.r === r && !viva(p)).map(p => `M${p.x} ${p.y}h.01`).join('')} stroke={c} strokeWidth={r * 2} strokeLinecap="round" />)}
      {todas.filter(viva).map(p => <circle key={p.i} className="cos-parpadea" style={{ animationDelay: `${(p.i % 7) * 0.3}s` }} cx={p.x} cy={p.y} r={p.r} fill={c} />)}
    </>
  )
}
const Nube = ({ x, y, e = 1, c = '#fff' }) => <g transform={`translate(${x} ${y}) scale(${e})`} fill={c}><circle cx="-9" r="6" /><circle cy="-4" r="8" /><circle cx="10" r="6" /><rect x="-10" width="21" height="6" rx="3" /></g>
const pino = (x, h) => `M${x} ${40 - h}l${h * 0.3} ${h * 0.45}h-${h * 0.13}l${h * 0.2} ${h * 0.4}h-${h * 0.74}l${h * 0.2} -${h * 0.4}h-${h * 0.13}z`
const Pinos = ({ n, x = 0, cada, h, c }) => <path d={rep(n, i => pino(x + i * cada, h(i))).join('')} fill={c} />

const Colina = ({ c, d }) => <path d={`M0 40V${d}V40z`} fill={c} />
const Molino = ({ x, y, e = 1, g = 20 }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <path d="M-5 0L-3.5 -13h7L5 0z" fill="#f4ecdb" /><path d="M1 0V-13h2.5L5 0z" fill="#cbbb9c" /><path d="M-4.8 -12.5L0 -18l4.8 5.5z" fill="#4b3a2c" /><path d="M-1.5 0v-4.5h3V0z" fill="#4b3a2c" />
    {rep(4, i => <path key={i} transform={`translate(0 -12) rotate(${g + i * 90})`} d="M-.6 0V-11.5H3.6V-3H.6V0z" fill="#fffaf0" stroke="#8a7a62" strokeWidth=".5" />)}
  </g>
)
const Molinos = () => (
  <>
    <Fondo c="#3b7fb0" /><circle cx="476" cy="11" r="7" fill="#ffe08a" /><Nube x={440} y={11} e={0.7} c="#7fb2d6" /><Nube x={532} y={8} e={0.6} c="#7fb2d6" /><Nube x={330} y={13} e={0.8} c="#7fb2d6" /><Nube x={610} y={10} e={0.8} c="#7fb2d6" />
    <Colina c="#5f9150" d="28q80 -10 160 0t160 -2 160 2 160 -4" /><Molino x={507} y={28} e={0.95} g={35} /><Molino x={400} y={30} e={0.85} g={5} /><Molino x={596} y={28} e={0.85} g={10} /><Molino x={250} y={30} e={0.8} />
    <Colina c="#cf9f45" d="33q100 -7 200 0t200 -1 240 -2" /><Molino x={549} y={34} e={1.35} g={18} />
    <Colina c="#a97a2e" d="38q120 -5 240 -1t240 0 160 -1" />
  </>
)
const Globo = ({ x, y, e = 1, a, b }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <path d="M0 -14C8 -14 12 -8 12 -2C12 4 6 8 3.5 12H-3.5C-6 8 -12 4 -12 -2C-12 -8 -8 -14 0 -14z" fill={a} /><path d="M0 -14C3.5 -14 5.5 -8 5.5 -2C5.5 4 3 8 1.6 12H-1.6C-3 8 -5.5 4 -5.5 -2C-5.5 -8 -3.5 -14 0 -14z" fill={b} />
    <path d="M0 -14C8 -14 12 -8 12 -2C12 4 6 8 3.5 12H0z" fill="#0b1020" fillOpacity=".16" /><path d="M-3 12.5L-2.2 16M3 12.5L2.2 16" stroke="#3b2a1a" strokeWidth=".8" /><rect x="-3" y="15.5" width="6" height="4.5" rx="1" fill="#7a4a24" />
  </g>
)
const Globos = () => (
  <>
    <Fondo c="#2b6ca6" /><rect y="24" width="640" height="16" fill="#3f82bb" />
    <Nube x={470} y={31} c="#8fbfe2" /><Nube x={585} y={9} e={0.7} c="#6ba4d3" /><Nube x={522} y={9} e={0.6} c="#6ba4d3" /><Nube x={390} y={12} e={0.7} c="#6ba4d3" /><Nube x={300} y={30} e={0.9} c="#8fbfe2" /><Nube x={595} y={33} e={1.1} c="#8fbfe2" /><Nube x={200} y={14} e={0.8} c="#6ba4d3" />
    <Globo x={547} y={17} a="#e2504a" b="#ffd15c" /><Globo x={503} y={20} e={0.72} a="#1f9d8b" b="#f3f7ee" /><Globo x={446} y={15} e={0.6} a="#8557d6" b="#f3b6d8" /><Globo x={618} y={15} e={0.55} a="#f08a3c" b="#fff0c8" /><Globo x={350} y={18} e={0.65} a="#e2504a" b="#f3f7ee" />
    <path d="M0 40v-3q80 -5 160 0t160 -1 160 1 160 -2v5z" fill="#1d4f7d" />
  </>
)
const Nevada = () => (
  <>
    <Fondo c="#3d6699" /><path d="M0 40V28l70 -14 60 16 80 -20 70 20 60 -12 70 14 60 -18 60 16 70 -14 40 10v14z" fill="#5a83b4" /><path d="M210 10l-20 5 8 1 6 4 8 -4 14 3zM470 14l-16 5 7 0 7 4 6 -4 11 2z" fill="#eaf3fc" />
    <Pinos n={17} x={10} cada={39} h={i => 20 + ((i * 7) % 6)} c="#2b5570" />
    <path d="M0 40v-6q90 -7 180 -1t180 0 150 -2 130 0v9z" fill="#e4eef9" />
    <g transform="translate(4 0)"><path d="M493 34V25l12 -8 12 8v9z" fill="#7a4a2e" /><path d="M487 26l18 -14 18 14 -2 2 -16 -11.5 -16 11.5z" fill="#fff" /><rect x="501" y="25" width="8" height="6" fill="#ffd66b" /><path d="M505 25v6M501 28h8" stroke="#7a4a2e" /></g>
    <g transform="translate(-10 0)"><circle cx="557" cy="30" r="7.5" fill="#fff" /><circle cx="557" cy="20" r="5.5" fill="#f4f9ff" /><circle cx="557" cy="11.5" r="4.3" fill="#fff" /><path d="M557 22.5a7.5 7.5 0 0 1 0 15zM557 14.5a5.5 5.5 0 0 1 0 11zM557 7.2a4.3 4.3 0 0 1 0 8.6z" fill="#c9dcf0" /><path d="M551 8.5h12M553.5 8V3.5h7V8z" fill="#26324a" stroke="#26324a" strokeWidth="1.5" /><path d="M556 12l-6 1.2 6 .8z" fill="#f28c38" /><circle cx="555.5" cy="10.5" r=".7" fill="#26324a" /><circle cx="559" cy="10.5" r=".7" fill="#26324a" /><path d="M552 16h10l1 2.5h-12zM560 18l3 7h-3z" fill="#e23b4e" /><path d="M552 20l-8 -5M562 20l9 -4" stroke="#6b4a2f" strokeWidth="1.2" strokeLinecap="round" /></g>
    <Estrellas quietas n={60} y={1} alto={36} />
  </>
)
const Granja = () => (
  <>
    <Fondo c="#4287ad" /><circle cx="590" cy="9" r="6" fill="#ffe08a" /><Nube x={500} y={9} e={0.7} c="#8dbcd6" /><Nube x={420} y={12} e={0.8} c="#8dbcd6" /><Nube x={310} y={10} e={0.6} c="#8dbcd6" />
    <Colina c="#5c9446" d="30q90 -9 180 -1t180 0 280 -3" />
    <g transform="translate(5 0)">
    <path d="M566 34V14h10v20z" fill="#c4ced8" /><path d="M571 14h5v20h-5z" fill="#97a5b3" /><path d="M566 14a5 5 0 0 1 10 0z" fill="#7d8b9a" />
    <path d="M529 35V20l8 -9h16l8 9v15z" fill="#b3372f" /><path d="M545 11h8l8 9v15h-16z" fill="#96291f" /><path d="M526 21l9.5 -11.5h19L564 21l-2.5 1.5 -9 -10h-15l-9 10z" fill="#f3e6d2" /><path d="M538 35V24h14v11z" fill="#f3e6d2" /><path d="M539.5 25.5h11v9.5h-11zM539.5 25.5l11 9.5M550.5 25.5l-11 9.5" fill="none" stroke="#b3372f" strokeWidth="1.3" /><rect x="542.5" y="15" width="5" height="4.5" fill="#4b1a14" />
    <circle cx="508" cy="31" r="5" fill="#dba93e" /><circle cx="508" cy="31" r="2.8" fill="none" stroke="#a87820" /><circle cx="517.5" cy="32.5" r="3.8" fill="#c9962f" /><circle cx="517.5" cy="32.5" r="2" fill="none" stroke="#96691a" />
    </g>
    <path d="M0 40v-5q160 -4 320 0t320 -1v6z" fill="#8a6a34" /><path d={rep(33, i => `M${i * 20} 40l4 -4.5`).join('')} stroke="#6f5326" strokeWidth="1.5" />
    <path d={rep(12, i => `M${436 - i * 9} 36v-8l1.5 -1.5 1.5 1.5v8z`).join('')} fill="#eef2ea" /><path d="M334 30h108M334 33.5h108" stroke="#eef2ea" strokeWidth="1.3" />
  </>
)
const Acampada = () => (
  <>
    <Fondo c="#16264a" /><Estrellas quietas n={44} alto={22} c="#dbe6ff" /><circle cx="488" cy="11" r="7" fill="#f7ecc0" /><circle cx="485" cy="9" r="1.5" fill="#dccf98" /><circle cx="490" cy="13.5" r="1" fill="#dccf98" />
    <path d="M0 40V28l60 -12 70 14 80 -18 70 16 80 -12 80 14 60 -10 60 12 80 -14v22z" fill="#23396b" />
    <Pinos n={15} x={6} cada={43} h={i => i === 13 ? 0 : 21 + ((i * 14) % 8)} c="#1a3357" />
    <Pinos n={15} x={27.5} cada={43} h={i => i === 12 ? 0 : 21 + ((i * 14 + 7) % 8)} c="#132645" />
    <path d="M0 40v-4q160 -4 320 0t320 -1v5z" fill="#284a3a" />
    <g transform="translate(-3 0)">
    <circle cx="573" cy="33" r="13" fill="#ffb347" fillOpacity=".16" /><path d="M523 37L544 13l21 24z" fill="#e0793a" /><path d="M544 13l21 24h-13z" fill="#b2551f" /><path d="M544 13l8 24h-15z" fill="#ffd98a" /><path d="M544 19l3.5 18h-7z" fill="#8a3f17" /><path d="M541 10.5l3 3 3 -3" stroke="#f3e6d2" strokeWidth="1.2" fill="none" />
    <path d="M573 24q6 5 4.5 11h-9q-1 -5 2 -7 0 2 1.5 2.5 -.5 -4 1 -6.5z" fill="#f2632b" /><path d="M573 29.5q3 3 2 5.5h-4q-.5 -3 2 -5.5z" fill="#ffd34d" /><path d="M566 37l14 -2.5M566 34.5l14 2.5" stroke="#7a4a24" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  </>
)
const Cuaderno = () => (
  <>
    <Fondo c="#24407a" />
    <path d={rep(64, i => `M${i * 10 + 4} 0v40`).join('') + rep(4, i => `M0 ${5 + i * 10}h640`).join('')} stroke="#35579b" strokeWidth=".6" />
    <path d="M346 27l24 -19v19zM358 23l7 -5.5v5.5z" fill="none" stroke="#dbeafe" strokeWidth="1.4" strokeLinejoin="round" /><path d="M398 17q6 -14 12 0t12 0" fill="none" stroke="#dbeafe" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M0 40V30l80 -9 90 12 100 -14 90 14 100 -18 60 16 60 -10 60 12v7z" fill="#3b62ad" /><path d="M460 15l60 16 -40 9h-30z" fill="#2f5299" />
    <path d="M448 19q18 -14 38 -5" fill="none" stroke="#a9c3ef" strokeWidth="1.3" strokeDasharray="3 3" strokeLinecap="round" /><path d="M486 17l28 -11 -15 18 -3.5 -6z" fill="#f8fafc" /><path d="M514 6l-18.5 12 -1 7 4.5 -1z" fill="#b9c9e6" />
    <path d="M0 40v-3q110 -9 220 -3t220 1 200 -8v13z" fill="#eaf0fb" /><path d="M0 40v-.5q110 -7 220 -2t220 1 200 -7v8.5z" fill="none" stroke="#a9bfe6" strokeWidth=".8" />
    <g transform="translate(556 23.5) rotate(-24)"><path d="M-24 -5.5H11V5.5H-24z" fill="#f59e0b" /><path d="M-24 -5.5H11V-2H-24z" fill="#fcc548" /><path d="M-24 2H11V5.5H-24z" fill="#cf7a06" /><path d="M11 -5.5L24 0 11 5.5z" fill="#fde7c3" /><path d="M19 -2.2L24 0l-5 2.2z" fill="#1f2937" /><path d="M-29 -5.5h5v11h-5z" fill="#cbd5e1" /><path d="M-34 -5.5h5v11h-5q-2 -5.5 0 -11z" fill="#f472b6" /></g>
    <path transform="translate(541 13) scale(.9)" d="M0 -10l2.6 5.7 6.2 .7 -4.6 4.2 1.3 6.1 -5.5 -3.1 -5.5 3.1 1.3 -6.1 -4.6 -4.2 6.2 -.7z" fill="#fde047" />
  </>
)
const Pizarra = () => (
  <>
    <Fondo c="#1f4d3d" /><path d="M0 8q160 14 320 2t320 4v10q-160 10 -320 0t-320 4z" fill="#275a48" />
    <g fill="none" stroke="#e8f5ee" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M334 5v21h28M334 23q13 -2 17 -9t11 -9M472 11l11 -5 11 5v10l-11 5 -11 -5zM472 11l11 5 11 -5M483 16v10" /><circle cx="394" cy="16" r="2.5" fill="#e8f5ee" />{rep(3, i => <ellipse key={i} cx="394" cy="16" rx="13" ry="4.7" transform={`rotate(${i * 60} 394 16)`} />)}
      <path d="M521 6.5a6 6 0 0 0 -8 7.5c1 2 2 2.5 2 4.5h6c0 -2 1 -2.5 2 -4.5a6 6 0 0 0 -2 -7.5M515.5 21h5" stroke="#fde68a" />
    </g>
    <text x="416" y="20.5" fontSize="12.5" fontWeight="800" fill="#fde68a">E=mc²</text>
    <rect y="29" width="640" height="3" fill="#b07a42" /><rect y="32" width="640" height="8" fill="#7a4d26" /><rect x="502" y="27.5" width="11" height="2.5" rx="1" fill="#fff" /><rect x="516" y="27.5" width="8" height="2.5" rx="1" fill="#fda4af" />
    <g transform="translate(-5 0)">
    <path d="M534 34h28v-6h-28z" fill="#3b82c4" /><path d="M536 28h27v-5h-27z" fill="#f0b429" /><path d="M533 23h26v-5h-26z" fill="#d9534a" /><path d="M558 34h4v-6h-4zM559 28h4v-5h-4zM555 23h4v-5h-4z" fill="#f8f4e8" /><path d="M534 34h28v-2h-28zM536 28h27v-1.5h-27zM533 23h26v-1.5h-26z" fill="#0b1020" fillOpacity=".2" />
    <path d="M545 9.5q-6 -2 -6.5 3.5 .5 5 4.5 5 1.5 -.7 2 -.7t2 .7q4 0 4.5 -5 -.5 -5.5 -6.5 -3.5z" fill="#e23b3b" /><path d="M545 9.5q6 -2 6.5 3.5 -.5 5 -4.5 5 -1.5 -.7 -2 -.7z" fill="#b92a2f" /><path d="M545 10V7" stroke="#5b3a1e" strokeWidth="1.2" strokeLinecap="round" /><path d="M545.5 7.5q1 -3 5 -2.5 -1 3 -5 2.5z" fill="#5fb55c" />
    <path d="M566 14a12 12 0 0 0 14 14.5" fill="none" stroke="#d9a441" strokeWidth="1.8" /><circle cx="576" cy="17" r="9" fill="#3a9bd9" /><path d="M576 8a9 9 0 0 1 0 18z" fill="#2b7db5" /><path d="M570 12l5 -2 3 3 -2 4 -5 1 -2 -3zM578 19l5 -1 -2 5 -4 1z" fill="#6fcf7c" /><path d="M575 28h3v4h-3zM570 34h13l-2 -3h-9z" fill="#d9a441" />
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
    <Pinos n={34} x={8} cada={19.5} h={i => 22 + ((i * 7) % 9)} c="#1f5a44" />
    <Pinos n={22} cada={31} h={i => i === 18 || i === 19 ? 12 : 26 + ((i * 5) % 11)} c="#0e2b22" />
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
      const pisos = rep(Math.floor(h / 7), j => ({ j, d: `M${x + 4} ${44 - h + j * 6}h4M${x + 12} ${44 - h + j * 6}h4` })), viva = p => (i + p.j) % 4 === 0
      return <g key={i} stroke={c} strokeWidth="2.2"><path d={`M${x} 41V${40 - h}h20V41`} fill="#0a0720" strokeWidth="1.3" /><path d={pisos.filter(p => !viva(p)).map(p => p.d).join('')} />{pisos.filter(viva).map(p => <path key={p.j} className="cos-parpadea" d={p.d} />)}</g>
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
  banner_windmills: Molinos, banner_balloons: Globos, banner_snow: Nevada, banner_farm: Granja, banner_camp: Acampada,
  banner_notebook: Cuaderno, banner_chalk: Pizarra,
  banner_crimson: Volcan, banner_ocean: Mar, banner_forest: Bosque, banner_amber: Desierto,
  banner_dusk: Castillo, banner_sunset: Playa, banner_aurora: Aurora,
  banner_fire: FuegoB, banner_galaxy: Espacio, banner_neon: Ciudad, banner_rainbow: ArcoirisB,
}

/**
 * El paisaje, de fondo de su contenedor (que debe ser `relative overflow-hidden`).
 * velo: oscurece la izquierda para que se lea el nombre.
 * grande: caja alta (escaparate, perfil): encuadra el dibujo principal.
 */
export default memo(function BannerDibujo({ id, velo = true, grande = false }) {
  const Svg = BANNER_SVG[id]
  if (!Svg) return null
  return (
    <span className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg viewBox={grande ? '0 0 584 40' : '0 0 640 40'} preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 w-full h-full"><Svg /></svg>
      {velo && <span className="absolute inset-0 bg-gradient-to-r from-[#0b1020]/85 via-[#0b1020]/45 to-transparent" />}
    </span>
  )
})
