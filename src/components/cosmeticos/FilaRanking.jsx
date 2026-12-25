// Una fila del ranking como se ve en los juegos: enseña cómo queda lo que
// llevas (o pruebas) allí donde lo ven los demás. La usan la tienda y la caja.
import AvatarFrame from '../AvatarFrame'
import BannerDibujo from './BannerDibujo'
import { Medalla } from '../Iconos'

export default function FilaRanking({ banner, emoji, frameId, nombre, puntos, puesto, className = '' }) {
  return (
    <span className={`relative flex items-center gap-3 px-3 py-2 rounded-xl overflow-hidden bg-[#1a2238] ${className}`} style={{ borderLeft: `3px solid ${banner?.border ?? 'rgba(255,255,255,0.15)'}` }}>
      <BannerDibujo id={banner?.id} />
      {puesto && <Medalla puesto={puesto} className="relative w-5 h-5 shrink-0" />}
      <AvatarFrame frameId={frameId} avatarEmoji={emoji} size="xs" />
      <span className="relative flex-1 min-w-0 truncate text-left text-white text-sm font-bold [text-shadow:0_1px_3px_#000]">{nombre}</span>
      {puntos != null && <span className="relative rounded-md bg-black/55 px-1.5 py-0.5 text-white font-black text-xs tabular-nums">{puntos}</span>}
    </span>
  )
}
