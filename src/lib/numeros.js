// Números con el separador de miles de cada idioma: 3.000 en castellano y
// catalán, 3,000 en inglés. useGrouping: en castellano, sin él, «3000» sale sin
// punto y al lado de «35.000» parece otra cosa.
const LOCALE = { es: 'es-ES', en: 'en-GB', ca: 'ca-ES' }
export const miles = (n, lang = 'es') => Math.round(n).toLocaleString(LOCALE[lang] ?? LOCALE.es, { useGrouping: 'always' })
// Una nota: 7,5 en castellano y catalán, 7.5 en inglés
export const decimal = (n, lang = 'es') => n.toLocaleString(LOCALE[lang] ?? LOCALE.es, { maximumFractionDigits: 2 })

// Lo que deja la cuenta del ordenador: 1.5 / 0.30000000000000004 no es un
// 4.999999999999999, es un 5.
export const sinPolvo = n => Math.round(n * 1e9) / 1e9

// Una nota sobre 10 con dos decimales, que es como se califica: con uno, un 4,95
// era un 5 y aprobaba. Y sin que un suspenso llegue a 5 al redondear: 4,996 es
// un 4,99.
export function redondeaNota(n) {
  const nota = sinPolvo(n)
  const r = Math.round(nota * 100) / 100
  return nota < 5 && r >= 5 ? 4.99 : r
}

// Un año como se lee: 476, «753 a. C.», «40.000 a. C.»
export const textoAno = (año, lang) => (año < 0 ? `${año <= -10000 ? miles(-año, lang) : -año} ${{ en: 'BC', ca: 'aC' }[lang] ?? 'a. C.'}` : String(año))
