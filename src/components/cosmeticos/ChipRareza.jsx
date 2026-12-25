// La rareza con sus estrellas: en la caja sorpresa y en la tienda
import { useLang } from '../../context/LangContext'
import { RAREZAS } from '../../data/cosmetics'
import { Estrella } from '../Iconos'

export default function ChipRareza({ rareza, className = '' }) {
  const { tr } = useLang()
  return (
    <span className={`inline-flex items-center gap-1 rounded-full pl-2 pr-3 py-0.5 text-xs font-black text-black ${className}`} style={{ background: rareza.color }}>
      {RAREZAS.slice(0, RAREZAS.indexOf(rareza) + 1).map(r => <Estrella key={r.id} className="w-3.5 h-3.5 [&_path]:fill-black" />)}
      {tr(rareza.uno)}
    </span>
  )
}
