// Apodo automático, fijo por uid. Módulo puro: lo usan la web y api/limpiar-nombres.js.
// Animales en masculino en los tres idiomas (para que el adjetivo concuerde)
// y emojis de Unicode ≤ 11 (Windows 10, ver emoji-support.test.js).
export const ANIMALES = [
  { emoji: '🦔', es: 'Erizo', en: 'Hedgehog', ca: 'Eriçó' },
  { emoji: '🐺', es: 'Lobo', en: 'Wolf', ca: 'Llop' },
  { emoji: '🦉', es: 'Búho', en: 'Owl', ca: 'Mussol' },
  { emoji: '🐯', es: 'Tigre', en: 'Tiger', ca: 'Tigre' },
  { emoji: '🐬', es: 'Delfín', en: 'Dolphin', ca: 'Dofí' },
  { emoji: '🐨', es: 'Koala', en: 'Koala', ca: 'Koala' },
  { emoji: '🐼', es: 'Panda', en: 'Panda', ca: 'Panda' },
  { emoji: '🦅', es: 'Halcón', en: 'Hawk', ca: 'Falcó' },
  { emoji: '🐧', es: 'Pingüino', en: 'Penguin', ca: 'Pingüí' },
  { emoji: '🐻', es: 'Oso', en: 'Bear', ca: 'Ós' },
  { emoji: '🦁', es: 'León', en: 'Lion', ca: 'Lleó' },
  { emoji: '🐱', es: 'Gato', en: 'Cat', ca: 'Gat' },
  { emoji: '🐴', es: 'Caballo', en: 'Horse', ca: 'Cavall' },
  { emoji: '🐲', es: 'Dragón', en: 'Dragon', ca: 'Drac' },
  { emoji: '🐙', es: 'Pulpo', en: 'Octopus', ca: 'Pop' },
  { emoji: '🦊', es: 'Zorro', en: 'Fox', ca: 'Guineu' },
]
// Adjetivos invariables en castellano; en catalán, la forma que va con el
// animal (Guineu es femenino: lleva su propia forma).
export const ADJETIVOS = [
  { es: 'Veloz', en: 'Swift', ca: 'Veloç', caF: 'Veloç' },
  { es: 'Valiente', en: 'Brave', ca: 'Valent', caF: 'Valenta' },
  { es: 'Feliz', en: 'Happy', ca: 'Feliç', caF: 'Feliç' },
  { es: 'Audaz', en: 'Bold', ca: 'Audaç', caF: 'Audaç' },
  { es: 'Genial', en: 'Great', ca: 'Genial', caF: 'Genial' },
  { es: 'Brillante', en: 'Bright', ca: 'Brillant', caF: 'Brillant' },
  { es: 'Ágil', en: 'Nimble', ca: 'Àgil', caF: 'Àgil' },
  { es: 'Tenaz', en: 'Tough', ca: 'Tenaç', caF: 'Tenaç' },
  { es: 'Alegre', en: 'Cheerful', ca: 'Alegre', caF: 'Alegre' },
  { es: 'Amable', en: 'Kind', ca: 'Amable', caF: 'Amable' },
  { es: 'Fuerte', en: 'Strong', ca: 'Fort', caF: 'Forta' },
  { es: 'Sagaz', en: 'Clever', ca: 'Sagaç', caF: 'Sagaç' },
]
const FEMENINO_CA = new Set([15]) // Guineu

// Clave fija del apodo a partir del uid: «animal-adjetivo-número»
export function apodoDe(uid) {
  let h = 2166136261
  for (const c of String(uid)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
  const a = h % ANIMALES.length
  const j = Math.floor(h / ANIMALES.length) % ADJETIVOS.length
  const n = 10 + (Math.floor(h / (ANIMALES.length * ADJETIVOS.length)) % 90)
  return `${a}-${j}-${n}`
}

// { emoji, texto } en el idioma pedido
export function apodoTexto(clave, lang = 'es') {
  const [a, j, n] = String(clave).split('-').map(Number)
  const an = ANIMALES[a] ?? ANIMALES[0], ad = ADJETIVOS[j] ?? ADJETIVOS[0]
  const L = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const texto = L === 'en' ? `${ad.en} ${an.en} ${n}`
    : L === 'ca' ? `${an.ca} ${FEMENINO_CA.has(a) ? ad.caF : ad.ca} ${n}`
    : `${an.es} ${ad.es} ${n}`
  return { emoji: an.emoji, texto }
}

// Lo único del nombre de una cuenta que sale en los rankings públicos: el
// nombre de pila («Marc»), nunca apellidos ni foto. Google da el nombre entero,
// a veces «Apellidos, Nombre» o un código de centro: si no queda una palabra de
// solo letras, null, y la fila sale con su apodo.
export function nombreDePila(nombre) {
  if (typeof nombre !== 'string') return null
  const partes = nombre.split(',')
  const n = (partes.length > 1 ? partes[1] : partes[0]).trim().split(/\s+/)[0]
  return /^[\p{L}\p{M}'’-]{2,20}$/u.test(n) ? n : null
}

// Fila de ranking: el dibujo sale del uid; el texto, del nombre de pila o el
// apodo. Recorta también las filas antiguas que guardan el nombre entero.
export function enRanking(uid, nombre, lang = 'es') {
  const a = apodoTexto(apodoDe(uid), lang)
  return { emoji: a.emoji, texto: nombreDePila(nombre) ?? a.texto }
}
