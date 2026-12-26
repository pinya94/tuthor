import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'

// La clase preparada de un día señalado (data/diasSenalados.js) en una tarjeta:
// en /recursos, en su tema de estudio, en la ficha del juego y, los días antes,
// en el panel del profesor.
export default function ClasePreparada({ dia, className = '' }) {
  const { tr, localPath } = useLang()
  return (
    <Link to={localPath(dia.path)} className={`group flex items-stretch rounded-2xl border border-white/10 hover:border-amber-400/50 bg-[#141b2e] overflow-hidden transition-colors ${className}`}>
      <img src={`/dias/${dia.id}.webp`} alt="" width="640" height="360" loading="lazy" className="w-28 sm:w-64 shrink-0 object-cover max-sm:object-[34%_50%]" />
      <span className="min-w-0 self-center p-4 sm:px-6 sm:py-5">
        <span className="block text-[#EDAE49] text-[11.5px] font-bold uppercase tracking-wider">{tr({ es: 'Clase preparada', en: 'Ready-made lesson', ca: 'Classe preparada' })} · {tr(dia.fecha)}</span>
        <span className="block text-white font-black text-[17px] sm:text-xl leading-tight mt-1 group-hover:text-amber-300 transition-colors">{tr(dia.titulo)}{'\u00a0'}<span aria-hidden="true">→</span></span>
        <span className="block text-white/70 text-[14px] sm:text-[15px] leading-snug mt-1.5">{tr(dia.texto)}</span>
      </span>
    </Link>
  )
}
