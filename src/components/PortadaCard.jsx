// La portada de periódico de «Portadas históricas», en el juego y en el examen.
// Los tamaños salen de lo ancha que sea la tarjeta (@container), no de la pantalla.
import { useLang } from '../context/LangContext'
import { fechaPortada, lugarPortada, categoriaPortada } from '../data/portadas'

const CAT_STYLE = {
  política:   'bg-blue-500/20 text-blue-300 border-blue-500/30',
  ciencia:    'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  guerra:     'bg-red-500/20 text-red-300 border-red-500/30',
  cultura:    'bg-purple-500/20 text-purple-300 border-purple-500/30',
  deportes:   'bg-orange-500/20 text-orange-300 border-orange-500/30',
  catástrofe: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  espacio:    'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
}

export default function PortadaCard({ p }) {
  const { tr, lt, lang } = useLang()
  return (
    <div className="@container">
      <div className="bg-[#f5f0e3] rounded-2xl overflow-hidden shadow-2xl border border-[#c8b89a]" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
        <div className="h-3 @lg:h-4 bg-gray-900" />
        <div className="px-5 @lg:px-10 pt-3.5 @lg:pt-6 pb-3 @lg:pb-5 border-b-2 border-gray-800 text-center">
          <p className="text-[10px] @lg:text-xs uppercase tracking-widest text-gray-500 mb-1">{lugarPortada(p, lang)} · {fechaPortada(p, lang)}</p>
          <h1 className="text-2xl @lg:text-4xl font-black uppercase tracking-wide text-gray-900 leading-tight">{p.periodico}</h1>
          <div className="flex items-center justify-between mt-2 @lg:mt-3 text-[9px] @lg:text-xs text-gray-400">
            <span>{tr({ es: 'Portada recreada', en: 'Recreated front page', ca: 'Portada recreada' })}</span>
            <span className={`font-bold uppercase px-2 py-0.5 rounded border ${CAT_STYLE[p.categoria] || 'bg-white/10 text-white/50 border-white/10'}`}>{categoriaPortada(p, lang)}</span>
            <span>{tr({ es: 'Precio: 10 ctos.', en: 'Price: 10 cts.', ca: 'Preu: 10 cts.' })}</span>
          </div>
        </div>
        <div className="mx-5 @lg:mx-10 border-t-2 border-b border-gray-700" style={{ marginTop: '3px', paddingTop: '1px' }} />
        <div className="px-5 @lg:px-10 py-3.5 @lg:py-5">
          <h2 className="text-lg @sm:text-xl @lg:text-2xl font-black leading-snug text-gray-900 mb-3 @lg:mb-4">{lt(p, 'titular')}</h2>
          <div className="border-t border-b border-gray-300 py-2.5 @lg:py-4">
            <p className="text-xs @sm:text-sm @lg:text-base leading-relaxed text-gray-600">{lt(p, 'subtitular')}</p>
          </div>
        </div>
        <div className="h-1.5 @lg:h-2 bg-gray-900 mx-5 @lg:mx-10 mb-3.5 @lg:mb-6 rounded-sm" />
      </div>
    </div>
  )
}
