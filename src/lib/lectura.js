// Trocear textos largos para que se lean en el móvil, sin tocar el contenido.

// Fin de frase: punto tras una palabra de 3+ letras, cifra o cierre (así no
// corta «Washington D. C.», «a. C.» ni «J. S. Bach») y mayúscula después.
const FIN = /([\p{L}\d)»”"%°²³]{2,}|[)»”"%°²³])[.!?]\s+(?=[\p{Lu}¿¡«“"])/gu
const ABREVIATURAS = /(?:^|[\s(])(?:p\. ej|etc|sr|sra|dr|dra|núm|pág|aprox|vs|st|mr|mrs)[.]\s+$/i

export function frases(texto) {
  const out = []
  let ini = 0
  for (const m of texto.matchAll(FIN)) {
    const fin = m.index + m[0].length
    if (ABREVIATURAS.test(texto.slice(ini, fin))) continue
    out.push(texto.slice(ini, fin).trim())
    ini = fin
  }
  out.push(texto.slice(ini).trim())
  return out.filter(Boolean)
}

// La idea principal (primeras frases hasta unas 40 letras o más) y el resto.
// Si la primera frase es larguísima no se destaca nada: sería otro muro.
export function ideaPrincipal(parrafo, max = 250) {
  const f = frases(parrafo)
  let idea = f.shift() ?? ''
  while (idea.length < 40 && f.length) idea += ' ' + f.shift()
  return idea.length > max ? { idea: null, resto: parrafo } : { idea, resto: f.join(' ') }
}

// Un texto de una pieza, en párrafos de unas `max` letras.
export function enParrafos(texto, max = 260) {
  const out = []
  for (const f of frases(texto)) {
    if (out.length && (out.at(-1) + ' ' + f).length <= max) out[out.length - 1] += ' ' + f
    else out.push(f)
  }
  return out
}

// Recorta sin partir palabras (descripciones para el buscador).
export const recorta = (t, max = 155) => (t.length <= max ? t : `${t.slice(0, max - 1).replace(/[\s,;:.]+\S*$/, '')}…`)

// Ancla de un título: «Tipos de adverbios» → tipos-de-adverbios
export const ancla = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^\p{L}\d]+/gu, '-').replace(/^-+|-+$/g, '')

// El título para Google lleva coletillas («(con tabla) — resumen y ejercicios»)
// que en la página solo hacen el H1 de seis líneas.
export const tituloVisible = (t = '') => t.replace(/\s+—\s+(?:resumen|resum|summary|ejercicios|exercicis|practice)[^—]*$/i, '').replace(/\s*\((?:con tabla|with (?:a )?table|amb taula)\)/i, '').trim()
