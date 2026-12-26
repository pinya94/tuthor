// Cuánto se agranda (o se encoge) un juego para llenar la pantalla sin tener
// que bajar. Dic-2026: en un proyector 105 de 119 juegos usaban menos de la
// quinta parte y en un portátil de aula 28 obligaban a bajar para responder.
//
// Se hace con `zoom` de CSS, no con transform: el texto se vuelve a componer
// (nítido a cualquier tamaño) y lo que va con position: fixed sigue en su sitio.
// Aquí solo están las cuentas; las aplica useAjustePantalla.

export const ZOOM_MIN = 0.85 // por debajo no se lee: mejor bajar un poco
export const ZOOM_MAX = 2.1
export const ANCHO_LADO = 176 // marcador puesto al lado del juego…
export const HUECO_LADO = 28 // …y lo que lo separa de él
const MARGEN = 12 // aire a los lados del juego

const entre = (v, a, b) => Math.max(a, Math.min(b, v))

// Alto y ancho en píxeles de la pantalla. `juego` es lo que pide el juego sin
// el marcador, a tamaño normal; `reserva`, lo que crecerá al salir la
// corrección, para que no se mueva todo en el primer fallo.
//   → { zoom, lado }: lado = el marcador cabe a la izquierda y así se gana alto
export function encaja({ pantallaAncho, hueco, juegoAlto, juegoAncho, marcadorAlto = 0, reserva = 0, puedeLado = false }) {
  const con = (alto, ancho) => {
    const porAncho = Math.max(1, (pantallaAncho - 2 * MARGEN) / ancho)
    const holgado = hueco / (alto + reserva)
    // La reserva solo se guarda si sobra sitio: nunca encoge el juego
    const z = holgado >= 1 ? holgado : Math.min(1, hueco / alto)
    return entre(Math.min(z, porAncho), ZOOM_MIN, ZOOM_MAX)
  }
  const arriba = con(juegoAlto + marcadorAlto, juegoAncho)
  if (!puedeLado) return { zoom: arriba, lado: false }
  const anchoConLado = juegoAncho + 2 * (ANCHO_LADO + HUECO_LADO)
  if (pantallaAncho < anchoConLado) return { zoom: arriba, lado: false }
  return { zoom: con(juegoAlto, anchoConLado), lado: true }
}

// Pantallas que ya llenan la ventana y se reparten por dentro (líneas del
// tiempo, Spicy): iguales en el portátil y en el móvil, más grandes en un proyector.
export const agranda = (pantallaAncho, hueco) => entre(Math.min(pantallaAncho / 1200, hueco / 620), 1, ZOOM_MAX)

// Las pantallas de resultado. `alto` es lo que tiene que verse sin bajar (la
// nota y «Jugar de nuevo») y `altoTodo`, eso y los demás botones. Grandes en el
// proyector, pero con algo de lo de debajo asomando.
const ASOMA = 48
const RESPIRO = 8 // entre el último botón y el borde
export function tamanoFinal({ pantallaAncho, hueco, ancho, alto, altoTodo = alto }) {
  const porAncho = (pantallaAncho * 0.9) / ancho
  if (hueco - RESPIRO <= alto) return Math.max(ZOOM_MIN, (hueco - RESPIRO) / alto)
  return entre(Math.min((hueco - ASOMA) / Math.max(alto, altoTodo), porAncho), 1, 1.6)
}

// Desde Chrome 128, Firefox 126 y Safari 26.4 las medidas de un elemento con
// zoom salen ya ampliadas. En un navegador anterior no cuadrarían con el dedo
// (juegos de arrastrar o de tocar un mapa): ahí el juego se queda como estaba.
let vale = null
export function zoomFiable(doc = globalThis.document) {
  if (vale !== null) return vale
  if (!doc?.body) return false
  const caja = doc.createElement('div')
  caja.style.cssText = 'position:absolute;visibility:hidden;zoom:2'
  const pieza = doc.createElement('div')
  pieza.style.width = '10px'
  caja.appendChild(pieza)
  doc.body.appendChild(caja)
  vale = Math.round(pieza.getBoundingClientRect().width) === 20
  caja.remove()
  return vale
}
