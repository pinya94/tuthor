// «Terminar partida» para los juegos con cabecera propia (los demás lo llevan
// en HudPartida). Corta la partida y va a la pantalla final, con sus puntos y
// monedas: antes solo se podía salir y se perdían.
import { useLang } from '../context/LangContext'
import { TXT } from '../lib/ritmoPartida'
import { marcarSalida } from '../lib/analytics'

export default function TerminarPartida({ onTerminar, className = '' }) {
  const { tr } = useLang()
  return (
    <button type="button" onClick={() => { marcarSalida(); onTerminar() }}
      className={`text-[11px] font-bold text-white/45 hover:text-white underline underline-offset-2 whitespace-nowrap ${className}`}>
      {tr(TXT.terminarPartida)}
    </button>
  )
}
