// En qué nivel se está jugando ahora mismo. Lo apunta <SelectorNivel>, que es
// la pieza que enseña y cambia el nivel en todos los juegos, y lo leen las
// estadísticas internas al contar una partida empezada o terminada. Solo en
// memoria: nada en el dispositivo.
let actual = null // { slug, nivel }

const slugAhora = () => (typeof window === 'undefined' ? null : window.location.pathname.match(/\/juegos\/([^/?#]+)/)?.[1] ?? null)

export function anotaNivel(nivel, slug = slugAhora()) { actual = slug && /^[a-z]+$/i.test(nivel) ? { slug, nivel } : null }
// null si el juego de esta página no tiene niveles (o aún no se ha empezado)
export const nivelActual = (slug = slugAhora()) => (actual && actual.slug === slug ? actual.nivel : null)

// Con cuántos aciertos seguidos se ofrece el nivel siguiente.
export const RACHA_FACIL = 4
export function nivelSugerido(ids, nivel, racha) {
  const i = ids.indexOf(nivel)
  return racha >= RACHA_FACIL && i >= 0 && i < ids.length - 1 ? ids[i + 1] : null
}
