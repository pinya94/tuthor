// El dibujo de un premio de la caja (lib/caja.js) a cualquier tamaño.
// px: alto aproximado. El marco se enseña puesto sobre un avatar.
import AvatarFrame from '../AvatarFrame'
import AvatarDibujo from '../avatares/AvatarDibujo'
import BannerDibujo from '../cosmeticos/BannerDibujo'

export default function PremioDibujo({ premio, px, emoji, className = '', style }) {
  if (premio.cat === 'marcos') {
    return <span className={`block ${className}`} style={{ padding: px * 0.11, ...style }}><AvatarFrame frameId={premio.it.id} avatarEmoji={emoji} size={px * 0.78} hidePhoto /></span>
  }
  const banner = premio.cat === 'banners'
  return (
    <span className={`relative block overflow-hidden ${banner ? 'rounded-2xl' : 'rounded-full'} ${className}`} style={{ width: banner ? px * 1.9 : px, height: banner ? px * 0.72 : px, ...style }}>
      {banner ? <BannerDibujo id={premio.it.id} velo={false} grande /> : <AvatarDibujo emoji={premio.it.emoji} />}
    </span>
  )
}
