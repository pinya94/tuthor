// Lo que comparten todos los avatares dibujados. Un estilo: lienzo de 128×128
// con su paisaje (el círculo lo recorta quien lo usa), media cara y su espejo,
// colores planos en facetas y el lado derecho en sombra. Lo que separa los
// tramos es la expresión: hasta los legendarios, cachorros de ojos redondos;
// los míticos (Miticos.jsx), adultos y serios.

import { Children, cloneElement } from 'react'

export function Lienzo({ className, children }) {
  return <svg viewBox="0 0 128 128" className={className} aria-hidden="true">{children}</svg>
}

// children: las piezas de la mitad derecha, con x desde el centro. Cada una se
// pinta con su espejo, que entra un pelo (.4) por debajo de ella: por mitades
// enteras, en el centro asomaba una línea. sil: silueta en sombra.
export function Cara({ sil, sombra = 0.16, children }) {
  const lleva = (c, key, t) => cloneElement(c, { key, transform: c.props.transform ? `${t} ${c.props.transform}` : t })
  return (
    <>
      {Children.map(children, c => <>{lleva(c, 'espejo', 'translate(64.4 0) scale(-1 1)')}{lleva(c, 'pieza', 'translate(64 0)')}</>)}
      <path transform="translate(64 0)" d={sil} fill="#050817" opacity={sombra} />
    </>
  )
}

// Una pieza es [color, trazo]; con un número detrás es una línea de ese grosor.
// En vez de trazo, [x, y, radio] o [x, y, rx, ry]: un círculo o un óvalo.
const pinta = (de = [], sil) => de.map(([c, d, w], i) => Array.isArray(d) ? <ellipse key={i} cx={d[0]} cy={d[1]} rx={d[2]} ry={d[3] ?? d[2]} fill={c} />
  : w ? <path key={i} d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  : <path key={i} d={d === CABEZA ? sil : d} fill={c} />)
export const CABEZA = 'cabeza' // en `media`: la silueta entera, sin repetir su trazo

// El brillo va en el mismo lado en los dos ojos: por eso no salen del espejo.
// raja: pupila de reptil.
function Ojos({ x, y, r, iris, raja, c = '#1d1426' }) {
  const lados = x ? [-x, x] : [0] // uno solo, en el centro
  // Un punto en cada ojo, a (dx, dy) de su centro, en un solo trazo
  const par = (k, color, dx = 0, dy = 0) => <path d={lados.map(l => `M${64 + l + dx * r} ${y + dy * r}h.01`).join('')} stroke={color} strokeWidth={k * r * 2} strokeLinecap="round" />
  return (
    <>
      {iris && par(1, iris)}
      {raja ? lados.map(l => <ellipse key={l} cx={64 + l} cy={y} rx={r * 0.32} ry={r * 0.8} fill={c} />) : par(iris ? 0.68 : 1, c)}
      {par(0.3, '#fff', -0.3, -0.36)}
      {par(0.14, '#fff', 0.32, 0.34)}
    </>
  )
}

// Un avatar entero, de atrás a delante: fondo, detras, media (y su espejo),
// encima (lo que no es simétrico), ojos y delante.
export const dibujo = ({ fondo, detras, sil, sombra, media, encima, ojos, delante }) => function Dibujo(p) {
  return (
    <Lienzo {...p}>
      <rect width="128" height="128" fill={fondo} />
      {pinta(detras)}
      {media && <Cara sil={sil} sombra={sombra}>{pinta(media, sil)}</Cara>}
      {pinta(encima)}
      {ojos && <Ojos {...ojos} />}
      {pinta(delante)}
    </Lienzo>
  )
}

// Corona de n puntas (melenas, púas, soles)
export const pinchos = (n, R, r, cy = 66) => `M${Array.from({ length: n * 2 }, (_, i) => {
  const a = (Math.PI * i) / n, d = i % 2 ? r : R
  return `${(64 + d * Math.sin(a)).toFixed(1)} ${(cy - d * Math.cos(a)).toFixed(1)}`
}).join('L')}z`
