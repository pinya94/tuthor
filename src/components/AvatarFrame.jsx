import { DEFAULT_AVATAR_EMOJI } from '../data/cosmetics'
import AvatarDibujo from './avatares/AvatarDibujo'
import MarcoDibujo from './cosmeticos/MarcoDibujo'

const TAMANO = { xs: 24, sm: 40, md: 56, lg: 72, xl: 112 }

/**
 * Avatar circular con el marco equipado. El adorno del marco sobresale un 14 %
 * por cada lado: dejarle ese aire alrededor.
 * size: 'xs' (24px) | 'sm' (40px) | 'md' (56px) | 'lg' (72px) | 'xl' (112px), o los píxeles
 */
export default function AvatarFrame({ user, frameId = 'default', avatarEmoji = null, size = 'lg', hidePhoto = false }) {
  const px = TAMANO[size] ?? (typeof size === 'number' ? size : TAMANO.lg)
  const showPhoto = !hidePhoto && user?.photoURL

  return (
    <div className="relative shrink-0" style={{ width: px, height: px }}>
      <div className="absolute rounded-full overflow-hidden bg-violet-600 flex items-center justify-center" style={{ inset: px * 0.03 }}>
        {showPhoto
          ? <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
          : <AvatarDibujo emoji={avatarEmoji ?? DEFAULT_AVATAR_EMOJI} fallbackSize={px / 1.9} />}
      </div>
      <MarcoDibujo id={frameId} className="absolute pointer-events-none max-w-none" style={{ width: px * 1.28, height: px * 1.28, left: -px * 0.14, top: -px * 0.14 }} />
    </div>
  )
}
