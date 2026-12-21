// «Aprender: English · Català»: qué idioma se practica en los juegos de
// idiomas (ver lib/aprenderIdioma). Solo ofrece los dos que no son el de la web.
import { useLang } from '../context/LangContext'
import { aprenderOpciones, NOMBRE_PROPIO } from '../lib/aprenderIdioma'

export default function SelectorAprender({ aprender, onCambia }) {
  const { lang, tr } = useLang()
  return (
    <div className="flex items-center justify-center gap-1.5 text-xs">
      <span className="text-white/45">{tr({ es: 'Aprender:', en: 'Learn:', ca: 'Aprendre:' })}</span>
      {aprenderOpciones(lang).map(id => (
        <button key={id} onClick={() => onCambia(id)} aria-pressed={aprender === id}
          className={`px-2.5 py-1 rounded-full font-bold transition-colors ${aprender === id ? 'bg-[#EDAE49] text-black' : 'bg-white/5 border border-white/15 text-white/60 hover:text-white'}`}>
          {NOMBRE_PROPIO[id]}
        </button>
      ))}
    </div>
  )
}
