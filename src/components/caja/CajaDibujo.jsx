// La caja sorpresa (lib/caja.js), en SVG plano como el resto de los cosméticos.
// La tapa va en su propio grupo para poder saltar y salir volando: se anima con
// las clases .caja-… de index.css. La luz de dentro toma el color de --luz.
//
// Perspectiva: tapa y cuerpo son rombos el doble de anchos que altos.

// Rayo del logo, para el broche del lazo y los estampados
const Rayo = props => <path d="M4 -13L-8 2H-1L-4 13L8 -3H1z" {...props} />

// El estampado de una cara, inclinado como ella. s: -1 la izquierda, 1 la derecha
const Estampado = ({ s, c }) => [[62, 14], [62, 44], [13, 14], [13, 44]].map(([x, y]) => (
  <Rayo key={`${x}-${y}`} transform={`matrix(.8 ${-s * 0.4} 0 .8 ${x * s} ${33.5 - x / 2 + y})`} fill={c} />
))

export default function CajaDibujo({ className = '', style }) {
  return (
    <svg viewBox="-92 -82 184 190" className={`caja ${className}`} style={style} aria-hidden="true">
      <ellipse className="caja-sombra" cy="93" rx="84" ry="13" fill="#050814" opacity=".5" />
      <g className="caja-cuerpo">
        {/* Por dentro: solo se ve al abrirla */}
        <path d="M-75 -4L0 -41.5L75 -4L0 33.5z" fill="#2e1065" />
        <path className="caja-luz" d="M-69 -4L0 -38L69 -4L0 31z" /><path className="caja-luz-centro" d="M-40 -3L0 -23L40 -3L0 17z" fill="#fff" />
        <path d="M-75 -4L0 33.5V99.5L-75 62z" fill="#5b21b6" /><path d="M0 33.5L75 -4V62L0 99.5z" fill="#7c3aed" />
        <Estampado s={-1} c="#6d32cf" /><Estampado s={1} c="#9061f3" />
        <path d="M-48 9.5L-27 20V86L-48 75.5z" fill="#d18e27" /><path d="M48 9.5L27 20V86L48 75.5z" fill="#edae49" />
        {/* Sombra que hace la tapa, y la arista */}
        <path className="caja-bajotapa" d="M-75 -4L0 33.5L75 -4V7L0 44.5L-75 7z" fill="#2e1065" opacity=".45" />
        <path d="M0 33.5V99.5" stroke="#9061f3" strokeWidth="1.5" />
      </g>
      <g className="caja-tapa">
        <path d="M-84 -26L0 16V38L-84 -4z" fill="#6d28d9" /><path d="M84 -26L0 16V38L84 -4z" fill="#8b5cf6" />
        <path d="M-84 -26L0 -68L84 -26L0 16z" fill="#a78bfa" />
        <path d="M-84 -26L0 16L84 -26" fill="none" stroke="#c4b5fd" strokeWidth="2" strokeLinejoin="round" />
        {/* Cinta */}
        <path d="M-54 -11L-30 1V23L-54 11z" fill="#e09a2c" /><path d="M54 -11L30 1V23L54 11z" fill="#f4c878" />
        <path d="M-54 -11L30 -53L54 -41L-30 1z" fill="#f9dfab" /><path d="M54 -11L-30 -53L-54 -41L30 1z" fill="#f4c878" />
        {/* Lazo */}
        <path d="M-4 -30L-31 -7L-17 -9L-14 4L6 -22z" fill="#d18e27" /><path d="M4 -30L31 -7L17 -9L14 4L-6 -22z" fill="#e09a2c" />
        <path d="M0 -32C-16 -68 -60 -78 -64 -55C-67 -36 -30 -25 0 -32z" fill="#e09a2c" /><path d="M0 -32C16 -68 60 -78 64 -55C67 -36 30 -25 0 -32z" fill="#edae49" />
        <path d="M-12 -38C-22 -57 -47 -63 -50 -53C-52 -43 -32 -36 -12 -38z" fill="#945c17" /><path d="M12 -38C22 -57 47 -63 50 -53C52 -43 32 -36 12 -38z" fill="#be7b1c" />
        <circle cy="-34" r="16" fill="#fcefd3" /><circle cy="-34" r="12.5" fill="#edae49" />
        <Rayo transform="translate(0 -34) scale(.72)" fill="#5b21b6" />
      </g>
    </svg>
  )
}
