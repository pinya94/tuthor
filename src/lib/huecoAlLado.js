// Con el marcador a la izquierda (HudPartida, HudExamen) queda a la derecha un
// hueco del mismo ancho: ahí salen «Seguir» y «Siguiente», y así responder no
// empuja nada. Lo pinta el marcador con ref={ponHueco}; useHuecoAlLado() da
// null si no hay sitio: entonces el botón va debajo.
import { useSyncExternalStore } from 'react'

let hueco = null
const pendientes = new Set()
export const ponHueco = e => { if (e !== hueco) { hueco = e; pendientes.forEach(f => f()) } }
const suscribe = f => { pendientes.add(f); return () => pendientes.delete(f) }
export const useHuecoAlLado = () => useSyncExternalStore(suscribe, () => hueco, () => null)
