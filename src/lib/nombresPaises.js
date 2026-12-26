// Los países, por su nombre en los tres idiomas: enseñarlos, reconocerlos y
// sugerirlos mientras se escribe. Lo usan GeoRush, el examen de mapa y la
// pregunta diaria.
import { PAISES } from '../data/paises'

const CAMPO = { es: 'nombre', en: 'nombreEn', ca: 'nombreCa' }

export const nombrePais = (pais, lang = 'es') => pais[CAMPO[lang]] ?? pais.nombre

// Sin tildes, mayúsculas, apóstrofos ni guiones: «sud africa» vale por «Sud-àfrica»
const llano = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[’'`´]/g, '').replace(/[-\s]+/g, ' ').trim()

const POR_NOMBRE = new Map(PAISES.flatMap(p => Object.values(CAMPO).map(c => [llano(p[c]), p])))

// El país escrito en cualquiera de los tres idiomas, o null
export const buscaPais = texto => POR_NOMBRE.get(llano(texto)) ?? null

// Lo que se ofrece al escribir, siempre en el idioma de la página. Si ahí no
// coincide ninguno se mira en los otros dos: «Alem» en inglés propone «Germany».
export function sugierePaises(texto, lang, max = 6) {
  const t = llano(texto)
  if (!t) return []
  const suyos = PAISES.filter(p => llano(nombrePais(p, lang)).includes(t))
  const lista = suyos.length ? suyos : PAISES.filter(p => Object.values(CAMPO).some(c => llano(p[c]).includes(t)))
  return lista.slice(0, max).map(p => nombrePais(p, lang))
}
