// La carta de una científica en el tablero de ¿Quién es quién?: retrato sobre
// el fondo de su campo, nombre, país y año de nacimiento, los iconos de sus
// campos y la medalla si ganó un Nobel. Todo lo que se pregunta se puede leer
// en la carta. Sin `datos` (nivel difícil) solo quedan la cara y el nombre.
import Retrato from '../quienEsQuien/Retrato'
import { FondoCampo, IconoCampo, MedallaNobel } from './Campo'
import { LUGARES, nombreDe } from '../../data/cientificas'
import { camposDe, cuandoDe } from '../../lib/cientificasJuego'

// Retrato con su fondo, para la carta, la ficha y la página de clase
export function RetratoCampo({ c, datos = true, className = '', children }) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <FondoCampo campo={datos ? c.campos[0] : null} className="absolute inset-0 w-full h-full block" />
      <Retrato p={c} entero className="absolute inset-0 w-full h-full block" />
      {children}
    </span>
  )
}

export function EtiquetasCampo({ c, icono = 'w-4 h-4', className = '' }) {
  return (
    <span className={`flex gap-1 ${className}`}>
      {c.campos.map(k => <span key={k} className="rounded-md bg-[#0b1020]/85 p-[3px]"><IconoCampo campo={k} className={icono} /></span>)}
    </span>
  )
}

// estado: null | 'fuera' (tachada) | 'tiembla' (no había que tacharla) |
//         'elegir' (se puede señalar) | 'esElla' | 'noEsElla'
export default function Carta({ c, lang, tr, datos, estado, onClick, disabled }) {
  const nombre = nombreDe(c, lang)
  const lugar = LUGARES[c.pais].nombre[lang]
  const lee = datos
    ? `${nombre}. ${lugar}, ${cuandoDe(c, lang)}. ${camposDe(c, lang)}${c.nobel ? `. ${tr({ es: 'Premio Nobel', en: 'Nobel Prize', ca: 'Premi Nobel' })}` : ''}`
    : nombre
  const fuera = estado === 'fuera'
  const aro = estado === 'esElla' ? 'border-[#EDAE49] ring-4 ring-[#EDAE49]/70' : estado === 'elegir' ? 'border-amber-300/70 hover:border-amber-300'
    : estado === 'tiembla' || estado === 'noEsElla' ? 'border-rose-400' : 'border-white/10 hover:border-white/35'
  return (
    <button type="button" onClick={onClick} disabled={disabled || fuera} aria-label={fuera ? `${nombre}: ${tr({ es: 'tachada', en: 'crossed out', ca: 'ratllada' })}` : lee}
      className={`relative min-h-0 min-w-0 flex flex-col rounded-xl overflow-hidden border bg-[#141b2e] text-left transition-[opacity,transform,border-color] duration-300 ${aro} ${estado === 'tiembla' ? 'animate-[tiembla_.4s_ease-in-out]' : ''}`}>
      <RetratoCampo c={c} datos={datos} className={`flex-1 min-h-[44px] w-full transition-opacity duration-300 ${fuera ? 'opacity-15 grayscale' : ''}`}>
        {datos && <EtiquetasCampo c={c} icono="w-3.5 h-3.5 sm:w-5 sm:h-5" className="absolute left-1 bottom-1 sm:left-1.5 sm:bottom-1.5" />}
        {datos && c.nobel && <MedallaNobel className="absolute right-1 top-1 w-5 h-5 sm:w-7 sm:h-7" />}
      </RetratoCampo>
      {/* Hueco para un nombre de dos líneas: así todas las caras de la fila son iguales */}
      <span className={`shrink-0 block w-full px-1.5 max-[374px]:px-1 sm:px-2.5 py-1 sm:py-1.5 transition-opacity duration-300 ${datos ? 'min-h-[3.05rem] sm:min-h-[3.75rem]' : 'min-h-[2.1rem] sm:min-h-[2.75rem]'} xl:min-h-0 ${fuera ? 'opacity-25' : ''}`}>
        <span className="text-white font-bold text-[11px] sm:text-[13.5px] xl:text-[15px] 2xl:text-lg leading-[1.15] line-clamp-2">{nombre}</span>
        {datos && (
          <span className="flex flex-wrap gap-x-1 text-white/70 text-[10.5px] max-[374px]:text-[10px] max-[374px]:tracking-tight sm:text-[12.5px] xl:text-[14px] 2xl:text-base leading-[1.2] mt-0.5">
            <span className="sm:hidden">{LUGARES[c.pais].corto?.[lang] ?? lugar}</span><span className="hidden sm:inline">{lugar}</span>
            <b className="text-white font-bold">{cuandoDe(c, lang, true)}</b>
          </span>
        )}
      </span>
      {fuera && (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full">
          <path d="M8 8L92 92M92 8L8 92" stroke="#fff" strokeOpacity="0.28" strokeWidth="2.500" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
      )}
    </button>
  )
}
