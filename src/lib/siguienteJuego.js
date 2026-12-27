// Qué juego se propone después de otro: de la misma materia (eso lo decide
// quien da la lista), del mismo curso y sin repetir los de esta visita.
import { cursosDe } from '../data/cursosDeJuego'

// Cuánto se parecen los cursos de dos juegos: 1, los mismos; 0, ninguno.
export function parecidoDeCurso(a, b) {
  const ca = cursosDe(a), cb = cursosDe(b)
  const comunes = ca.filter(c => cb.includes(c)).length
  return comunes / (ca.length + cb.length - comunes || 1)
}

// Los de curso más parecido, primero. Con empate, el orden que traían.
export const porCurso = (slug, juegos) => [...juegos].sort((x, y) => parecidoDeCurso(slug, y.slug) - parecidoDeCurso(slug, x.slug))

const MINIMO = 3 // si del mismo curso hay menos, se completa con los siguientes
const semilla = slug => [...slug].reduce((n, c) => n + c.charCodeAt(0), 0)

//   juegos    los parecidos, [{ slug, … }]
//   dia       número de día: cambia cada día…
//   jugados   …y no repite los de esta visita mientras queden otros
export function siguienteJuego(slug, juegos, { dia = 0, jugados = new Set() } = {}) {
  const orden = porCurso(slug, juegos)
  const cerca = orden.filter(j => parecidoDeCurso(slug, j.slug) >= 0.5)
  const buenos = cerca.length >= MINIMO ? cerca : orden.slice(0, MINIMO)
  const nuevos = buenos.filter(j => !jugados.has(j.slug))
  const lista = nuevos.length ? nuevos : buenos
  return lista.length ? lista[(dia + semilla(slug)) % lista.length] : null
}
