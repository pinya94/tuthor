// Captura real de una partida, dentro de un marco de móvil. Es una <img> con
// nombre, medidas y descripción (los dibujos del catálogo son SVG incrustados
// y Google Imágenes no los ve). Las genera scripts/gen-capturas.mjs, a mano.
import { useLang } from '../context/LangContext'
import { rutaCaptura } from '../lib/capturas'

export default function CapturaJuego({ slug, className = '', prioridad = false }) {
  const { tr, lang } = useLang()
  const c = rutaCaptura(slug, lang)
  if (!c) return null
  return (
    <figure className={`mx-auto w-full max-w-[290px] ${className}`}>
      <img src={c.src} width={c.w} height={c.h} loading={prioridad ? 'eager' : 'lazy'} decoding="async"
        alt={tr({ es: `Captura del juego ${c.titulo}: ${c.sub}`, en: `Screenshot of the game ${c.titulo}: ${c.sub}`, ca: `Captura del joc ${c.titulo}: ${c.sub}` })}
        className="block w-full h-auto rounded-[1.6rem] border-[6px] border-[#26304a] bg-[#0b1020] shadow-xl shadow-black/40" />
      <figcaption className="text-white/55 text-xs text-center mt-2">{tr({ es: 'Una ronda real del juego', en: 'A real round of the game', ca: 'Una ronda real del joc' })}</figcaption>
    </figure>
  )
}
