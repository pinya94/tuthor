// El reparto de las pantallas de resultado, el mismo en los juegos
// (GameEndScreen) y en los exámenes (ResultadoExamen):
//   ficha      lo conseguido: puntos o nota, monedas, datos
//   acciones   la invitación, jugar otra vez, compartir… A la derecha si la
//              pantalla es ancha; si no, justo debajo de la ficha
//   children   más datos: ranking, detalles de la partida
//   pie        lo demás del mismo tema
// Lo principal se ve entero sin bajar (lib/useTamanoFinal.js): en una columna,
// hasta lo que lleve data-a-la-vista en `acciones`.
import { useTamanoFinal } from '../lib/useTamanoFinal'

export default function PantallaFinal({ ficha, acciones, children, pie }) {
  const ref = useTamanoFinal()
  return (
    <div className="relative z-10 px-4 py-3 sm:py-5">
      <div ref={ref} className="w-full max-w-lg lg:max-w-5xl mx-auto lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-[auto_1fr] lg:gap-x-5">
        <div data-a-la-vista className="rounded-2xl bg-[#141b2e] border border-white/[0.08] px-4 py-3.5 sm:px-7 sm:py-6 text-center">{ficha}</div>
        <div data-acciones className="mt-3 lg:mt-0 space-y-3 lg:col-start-2 lg:row-start-1 lg:row-span-2">{acciones}</div>
        <div className="mt-4 space-y-4 lg:col-start-1 lg:row-start-2 text-center">{children}</div>
        <div className="mt-6 lg:col-span-2">{pie}</div>
      </div>
    </div>
  )
}
