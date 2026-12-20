// En qué nivel se está jugando ahora mismo. Lo apunta <SelectorNivel>, que es
// la pieza que enseña y cambia el nivel en todos los juegos, y lo leen las
// estadísticas internas al contar una partida empezada o terminada. Solo en
// memoria: nada en el dispositivo.
let actual = null // { slug, nivel }

// Los tres niveles de casi todos los juegos, para los que no traen los suyos
export const NIVELES_HUD = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' } },
}
// Juegos que llaman a sus niveles de otra forma: en /admin van a la misma columna
const ALIAS = { easy: 'facil', medium: 'medio', hard: 'dificil', primaria: 'facil', eso: 'medio', bach: 'dificil' }
export const nivelComun = id => ALIAS[id] ?? id

const slugAhora = () => (typeof window === 'undefined' ? null : window.location.pathname.match(/\/juegos\/([^/?#]+)/)?.[1] ?? null)

export function anotaNivel(nivel, slug = slugAhora()) { actual = slug && /^[a-z]+$/i.test(nivel) ? { slug, nivel: nivelComun(nivel) } : null }
// null si el juego de esta página no tiene niveles (o aún no se ha empezado)
export const nivelActual = (slug = slugAhora()) => (actual && actual.slug === slug ? actual.nivel : null)

// Con cuántos aciertos seguidos se ofrece el nivel siguiente.
export const RACHA_FACIL = 4
export function nivelSugerido(ids, nivel, racha) {
  const i = ids.indexOf(nivel)
  return (racha ?? 0) >= RACHA_FACIL && i >= 0 && i < ids.length - 1 ? ids[i + 1] : null
}
