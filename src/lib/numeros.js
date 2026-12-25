// Números con el separador de miles de cada idioma: 3.000 en castellano y
// catalán, 3,000 en inglés. useGrouping: en castellano, sin él, «3000» sale sin
// punto y al lado de «35.000» parece otra cosa.
const LOCALE = { es: 'es-ES', en: 'en-GB', ca: 'ca-ES' }
export const miles = (n, lang = 'es') => Math.round(n).toLocaleString(LOCALE[lang] ?? LOCALE.es, { useGrouping: 'always' })
// Una nota: 7,5 en castellano y catalán, 7.5 en inglés
export const decimal = (n, lang = 'es') => n.toLocaleString(LOCALE[lang] ?? LOCALE.es, { maximumFractionDigits: 2 })
