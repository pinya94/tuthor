import { memo } from 'react'
import { ANIMAL_SVG } from './Animales'
import { LEGENDARIO_SVG } from './Legendarios'
import { MITICO_SVG } from './Miticos'

// Avatares dibujados. En la cuenta y en los rankings el avatar se guarda como
// su emoji (equippedAvatar / avatarEmoji); aquí cada emoji tiene su dibujo, así
// que todo avatar ya comprado se ve dibujado sin migrar ningún dato. Un emoji
// sin dibujo cae al propio emoji.
//
// El 25-dic-2026 todos pasaron al estilo de los míticos (ver piezas.jsx). El
// dibujo es cuadrado: quien lo usa lo recorta en círculo.

// Clave = el emoji del avatar (data/cosmetics.js AVATARS), que es lo que se guarda.
export const AVATAR_SVG = { ...ANIMAL_SVG, ...LEGENDARIO_SVG, ...MITICO_SVG }

// El avatar dibujado de un emoji guardado; sin dibujo, el propio emoji.
export default memo(function AvatarDibujo({ emoji, className = 'w-full h-full', fallbackSize }) {
  const Svg = AVATAR_SVG[emoji]
  if (Svg) return <Svg className={className} />
  return <span style={fallbackSize ? { fontSize: fallbackSize } : undefined}>{emoji}</span>
})
