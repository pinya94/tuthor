// La invitación con la caja sorpresa: al acabar una partida, un examen o en la
// tienda. Toda la tarjeta es el botón. Si ya la abrió en esta visita y no se
// quedó el premio, enseña el premio en lugar de la caja.
import { useLang } from '../../context/LangContext'
import { abrirCaja, premioDe, useCajaVista } from '../../lib/caja'
import CajaDibujo from './CajaDibujo'
import PremioDibujo from './PremioDibujo'

// uid: sesión de invitado (null = con cuenta). titulo: el de la caja cerrada.
export default function TarjetaCaja({ uid = null, actividad, titulo, texto, onAbrir, className = '' }) {
  const { tr } = useLang()
  const vista = useCajaVista(uid)
  const premio = vista ? premioDe(uid) : null
  const abre = () => { onAbrir?.(); abrirCaja({ uid, actividad, vista }) }
  return (
    <button type="button" data-bajo-monedas onClick={abre} className={`caja-tarjeta group relative w-full overflow-hidden rounded-2xl border border-amber-400/50 hover:border-amber-300 text-left flex items-center gap-3 px-3 sm:px-5 py-3 transition-colors ${className}`}>
      <span className="relative shrink-0 w-[6.5rem] sm:w-28 grid place-items-center">
        {premio ? <PremioDibujo premio={premio} px={premio.cat === 'banners' ? 54 : 88} /> : <CajaDibujo className="caja-viva w-full" />}
      </span>
      <span className="relative flex-1 min-w-0">
        <span className="block text-white font-black text-base min-[380px]:text-[17px] sm:text-lg leading-tight">
          {premio ? tr({ es: `Tu premio te espera: ${tr(premio.it.name)}`, en: `Your prize is waiting: ${tr(premio.it.name)}`, ca: `El teu premi t’espera: ${tr(premio.it.name)}` })
            : titulo ?? tr({ es: '¡Te llevas una caja sorpresa!', en: 'You’ve got a surprise box!', ca: 'T’emportes una caixa sorpresa!' })}
        </span>
        <span className="block text-white/75 text-[13px] sm:text-sm leading-snug mt-1">
          {premio ? tr({ es: 'Crea tu cuenta gratis y es tuyo.', en: 'Create your free account and it’s yours.', ca: 'Crea el teu compte gratis i és teu.' })
            : texto ?? tr({ es: 'Ábrela: lo que salga es tuyo al crear tu cuenta, gratis.', en: 'Open it: whatever’s inside is yours when you create a free account.', ca: 'Obre-la: el que surti és teu en crear el teu compte, gratis.' })}
        </span>
        <span className="inline-block mt-2.5 bg-amber-400 group-hover:bg-amber-300 text-black font-black rounded-xl px-5 py-2 text-[15px] transition-colors">
          {premio ? tr({ es: 'Quedármelo', en: 'Keep it', ca: 'Quedar-me’l' }) : tr({ es: 'Abrir mi caja', en: 'Open my box', ca: 'Obrir la caixa' })}
        </span>
      </span>
    </button>
  )
}
