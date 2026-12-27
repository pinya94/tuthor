// Números con el separador de miles de cada idioma: 3.000 en castellano y
// catalán, 3,000 en inglés. useGrouping: en castellano, sin él, «3000» sale sin
// punto y al lado de «35.000» parece otra cosa.
const LOCALE = { es: 'es-ES', en: 'en-GB', ca: 'ca-ES' }
const formatos = {} // hacer uno nuevo por número es cien veces más lento
const formato = (lang, id, opciones) => formatos[lang + id] ??= new Intl.NumberFormat(LOCALE[lang] ?? LOCALE.es, opciones)
export const miles = (n, lang = 'es') => formato(lang, 'miles', { useGrouping: 'always' }).format(Math.round(n))
// Una nota: 7,5 en castellano y catalán, 7.5 en inglés
export const decimal = (n, lang = 'es') => formato(lang, 'decimal', { maximumFractionDigits: 2 }).format(n)
// Una fórmula ya escrita, «f(x) = 1.5x»: con coma, salvo en inglés
export const conComa = (texto, lang) => (lang === 'en' ? texto : texto.replace(/(\d)\.(?=\d)/g, '$1,'))
// «1 punto», «3 puntos»
export const cuantos = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`
// Una frase en catalán montada con una palabra que cambia: «de aigua» es «d’aigua»,
// «del oxigen», «de l’oxigen» y «de el Marroc», «del Marroc». «De iode» se queda.
const VOCAL = '(?=[hH]?(?:[aeouàèéíòóúAEOUÀÈÉÍÒÓÚ]|[iI](?!o[dg])\\p{L}))'
const ante = letras => new RegExp(`(^|[^\\p{L}’])${letras} ${VOCAL}`, 'gu')
const EL = ante('el'), EL_MAYUSCULA = ante('El'), DEL = ante('([Dd]e|[Aa])l'), DE = ante('([Dd])e')
export const contrae = (texto, lang) => (lang === 'ca'
  ? texto.replace(/(^|[^\p{L}])([Dd]e|[Aa]) el(?=s? )/gu, '$1$2l')
    .replace(EL, '$1l’').replace(EL_MAYUSCULA, '$1L’').replace(DEL, '$1$2 l’').replace(DE, '$1$2’')
  : texto)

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
