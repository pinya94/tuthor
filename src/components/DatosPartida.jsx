// Los datos de una partida o de un examen ya acabados, en la ficha de la
// pantalla final: stats = [{ label, value, emoji }]. En el móvil van en pequeño
// y sin icono, para que «Jugar de nuevo» se vea sin bajar.
import { IconoDeEmoji } from './Iconos'

export default function DatosPartida({ stats }) {
  const n = stats.length
  return (
    <div className={`grid gap-2 sm:gap-2.5 mt-3.5 sm:mt-5 ${n === 1 ? '' : n === 2 || n === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {stats.map(s => (
        <div key={s.label} className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-2 py-1.5 sm:px-3 sm:py-2.5 flex items-center justify-center sm:justify-start gap-3 text-center sm:text-left">
          <IconoDeEmoji emoji={s.emoji} className="hidden sm:block w-8 h-8 shrink-0" />
          <div className="min-w-0">
            <p className="text-white/50 text-[10px] uppercase tracking-wide sm:tracking-widest font-semibold leading-tight">{s.label}</p>
            <p className="text-white font-black text-lg sm:text-xl tabular-nums leading-tight">{s.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
