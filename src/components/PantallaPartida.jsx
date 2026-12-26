// La caja de una pantalla de partida que no lleva el marcador común: la ajusta
// a la ventana, como HudPartida hace con las demás. Va en lugar del <div> de
// fuera, con sus mismas clases.
//   centrado   pantallas de entremedias (elegir mejora, pausa…): en el centro y
//              del mismo tamaño que la partida
//   lleno      la caja llena la ventana y se reparte por dentro: su alto es
//              h-[var(--hueco,calc(100dvh-4rem))] (o min-h-…)
//   pantalla   cambia al pasar de una pantalla a otra: se vuelve a medir
//   ancho      lo que mide el juego, si además hay algo de lado a lado (una barra)
//   reserva    lo que crecerá luego (lo que sale debajo al responder)
//   conMenu    no esconde el menú en el móvil: es la única salida del juego
// y `corrigiendo` y `activo`, como en useAjustePantalla.
import { useAjustePantalla } from '../lib/useAjustePantalla'

export default function PantallaPartida({ className, children, pantalla, reserva = 0, ...opciones }) {
  const { ref } = useAjustePantalla({ ...opciones, propia: true, reserva, nivel: pantalla })
  return <div ref={ref} className={className}>{children}</div>
}
