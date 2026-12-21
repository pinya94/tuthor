// «Aprender: English · Español · Català» (21-dic-2026, idea del usuario:
// «entres desde donde entres, que te sea útil»). En los juegos de idiomas, el
// MATERIAL (órdenes, frases) sale en el idioma que se aprende y el resto de la
// pantalla en el de la web. Lo usan La Máquina Loca y Ordena la Frase.

export const IDIOMAS_APRENDER = ['en', 'es', 'ca']
// Por defecto: en la web en castellano o catalán se aprende inglés; en la web
// en inglés, castellano.
export const aprenderPorDefecto = lang => (lang === 'en' ? 'es' : 'en')
// Se elige entre los otros dos idiomas (aprender el tuyo no sirve).
export const aprenderOpciones = lang => IDIOMAS_APRENDER.filter(x => x !== lang)
// Nombre del idioma que se aprende, dicho en el idioma de la web.
export const NOMBRE_IDIOMA = {
  en: { es: 'inglés', en: 'English', ca: 'anglès' },
  es: { es: 'castellano', en: 'Spanish', ca: 'castellà' },
  ca: { es: 'catalán', en: 'Catalan', ca: 'català' },
}
// Y en su propio idioma, para el selector.
export const NOMBRE_PROPIO = { en: 'English', es: 'Español', ca: 'Català' }

// Un mismo valor para todos los juegos: quien elige catalán en uno lo tiene
// en los demás. Se guarda por idioma de la web.
const CLAVE = lang => `tuthor_aprender_${lang}`
export function aprenderGuardado(lang) {
  try {
    const v = localStorage.getItem(CLAVE(lang))
    if (aprenderOpciones(lang).includes(v)) return v
  } catch { /* sin almacenamiento */ }
  return aprenderPorDefecto(lang)
}
export function guardaAprender(lang, v) {
  try { localStorage.setItem(CLAVE(lang), v) } catch { /* sin almacenamiento */ }
}
