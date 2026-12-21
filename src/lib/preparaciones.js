import { PREPARACIONES, GRUPOS } from '../data/preparaciones'

// Lógica de "¿qué es lo señalado?": sale una foto real con una zona rodeada
// y hay que decir qué es, entre varias opciones.
//
// La diferencia con el modo célula (microscopio.js) es a propósito: allí se
// PULSA el orgánulo, y se puede porque cada uno es una forma del SVG. Sobre
// una foto no hay formas, así que la zona viene ya señalada y lo que se
// evalúa es reconocerla. Es también lo que hace que valga una foto imperfecta
// o algo desenfocado: con opciones, lo que se pregunta es qué es eso, no
// dónde está exactamente.
//
// Todo aquí es puro (sin React): entra una semilla, sale la ronda.

export const OPCIONES_POR_RONDA = 4
// Cuantas más respuestas, más difícil
export const OPCIONES_NIVEL = { facil: 3, medio: 4, dificil: 6 }

export const claveRonda = (p, z) => `${p.id}:${z.id}`

// Encaja la marca (en % de la foto entera) en el trozo que se enseña.
// `razon` es ancho/alto del trozo; `r` queda en % de su ancho.
export function encuadre(preparacion, zona) {
  const c = zona.recorte ?? preparacion.recorte
  const [W, H] = preparacion.medidas
  return {
    c,
    razon: (c.w * W) / (c.h * H),
    cx: ((zona.marca.cx - c.x) / c.w) * 100,
    cy: ((zona.marca.cy - c.y) / c.h) * 100,
    r: (zona.marca.r / c.w) * 100,
  }
}

export function preparacionesDe(grupoId) {
  if (!grupoId || grupoId === 'todas') return PREPARACIONES
  return PREPARACIONES.filter(p => p.grupo === grupoId)
}

// Los grupos que de verdad tienen preparaciones detrás, en el orden de
// GRUPOS. Uno vacío no debe salir como filtro: sería un botón que no lleva
// a ninguna parte.
export function gruposDisponibles() {
  return Object.keys(GRUPOS).filter(id => PREPARACIONES.some(p => p.grupo === id))
}

const nombreEn = (zona, lang) => zona.nombre[lang] ?? zona.nombre.es

// Las falsas salen de la propia foto: sus otras zonas y las que lleva escritas
// a mano (`otras`), que son del mismo tipo de cosa. Antes se completaba con
// zonas de otras fotos, y para el núcleo de una célula salía «Pata del piojo»:
// se acertaba sin saber nada.
export function opcionesPara(preparacion, zona, lang = 'es', aleatorio = Math.random, n = OPCIONES_POR_RONDA) {
  const falsas = [...preparacion.zonas.filter(z => z.id !== zona.id).map(z => z.nombre), ...preparacion.otras]
    .map(nombre => nombre[lang] ?? nombre.es)
  return [nombreEn(zona, lang), ...barajar(falsas, aleatorio).slice(0, n - 1)]
}

// Una ronda: qué foto, qué zona se señala y con qué opciones. `aleatorio`
// se inyecta (por defecto Math.random) para poder fijarlo en los tests y
// que la ronda sea reproducible.
export function nuevaRonda(grupoId = 'todas', lang = 'es', aleatorio = Math.random, { n = OPCIONES_POR_RONDA, evitar = [] } = {}) {
  const pool = preparacionesDe(grupoId)
  if (pool.length === 0) return null

  // Sin repetir las últimas zonas vistas, mientras quede de dónde elegir
  const todas = pool.flatMap(p => p.zonas.map(z => [p, z]))
  const nuevas = todas.filter(([p, z]) => !evitar.includes(claveRonda(p, z)))
  const lista = nuevas.length ? nuevas : todas
  const [preparacion, zona] = lista[Math.floor(aleatorio() * lista.length)]

  return { preparacion, zona, opciones: barajar(opcionesPara(preparacion, zona, lang, aleatorio, n), aleatorio) }
}

// Fisher-Yates. Sin esto la respuesta correcta sería siempre la primera
// opción y el juego se resolvería sin mirar la foto.
export function barajar(lista, aleatorio = Math.random) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}
