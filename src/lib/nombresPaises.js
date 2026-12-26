// Los países, por su nombre en los tres idiomas: enseñarlos, reconocerlos y
// sugerirlos mientras se escribe. Lo usan GeoRush, los exámenes de países, el
// globo y la pregunta diaria.
import { PAISES } from '../data/paises'

const CAMPO = { es: 'nombre', en: 'nombreEn', ca: 'nombreCa' }
const CAPITAL = { en: 'capitalEn', ca: 'capitalCa' }

export const nombrePais = (pais, lang = 'es') => pais[CAMPO[lang]] ?? pais.nombre
export const capitalDe = (pais, lang = 'es') => pais[CAPITAL[lang]] ?? pais.capital

// Otras formas de escribirlo que también valen
const OTROS = {
  NLD: ['Holanda', 'Holland'], CZE: ['Chequia', 'Czechia', 'Txèquia'], MMR: ['Birmania', 'Burma', 'Birmània'],
  USA: ['EEUU', 'EE.UU.', 'EE. UU.', 'EUA', 'USA', 'US', 'Estados Unidos de América', 'United States of America', 'Estats Units d’Amèrica'],
  GBR: ['Gran Bretaña', 'Great Britain', 'Gran Bretanya', 'UK'], TUR: ['Türkiye'], SAU: ['Arabia Saudí'],
  ARE: ['EAU', 'UAE', 'Emiratos Árabes', 'Emirats Àrabs', 'Emirates'], COD: ['Congo', 'RD Congo', 'DR Congo'],
  CIV: ['Côte d’Ivoire'], KOR: ['Corea', 'Korea'], KAZ: ['Kazajstán'], PNG: ['Papúa', 'Papua'], TTO: ['Trinidad i Tobago'],
}
// Todas las formas de un país, primero la del idioma de la página
export const nombresPais = (pais, lang = 'es') => [nombrePais(pais, lang), ...Object.values(CAMPO).map(c => pais[c]), ...(OTROS[pais.iso] ?? [])]

// Sin tildes, mayúsculas, apóstrofos, puntos ni guiones: «sud africa» vale por «Sud-àfrica»
export const llano = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[’'`´.]/g, '').replace(/[-\s]+/g, ' ').trim()

const POR_NOMBRE = new Map(PAISES.flatMap(p => nombresPais(p).map(n => [llano(n), p])))

// El país, escrito en cualquiera de los tres idiomas, o null
export const buscaPais = texto => POR_NOMBRE.get(llano(texto)) ?? null

// Lo que se ofrece al escribir, siempre en el idioma de la página y primero lo que
// empieza así. Si en ese idioma no coincide ninguno se mira en los otros nombres:
// «Alem» en inglés propone «Germany», y «Holanda», «Países Bajos».
export function sugierePaises(texto, lang, max = 6) {
  const t = llano(texto)
  if (!t) return []
  const suyos = PAISES.filter(p => llano(nombrePais(p, lang)).includes(t))
  const lista = suyos.length ? suyos : PAISES.filter(p => nombresPais(p).some(n => llano(n).includes(t)))
  const nombres = lista.map(p => nombrePais(p, lang)), empieza = n => llano(n).startsWith(t)
  return [...nombres.filter(empieza), ...nombres.filter(n => !empieza(n))].slice(0, max)
}
