// Cómo casa el buscador lo que se escribe con lo que hay. Solo la comparación:
// la lista de cosas la hace lib/descubre.js con los registros.
//
//   · Por palabras enteras o por su principio, no por trozos de dentro: «mru»
//     no tiene que salir en medio de otra palabra.
//   · Sin tildes, sin mayúsculas y sin contar plurales: «ecuaciones»
//     encuentra «ecuación».
//   · Las palabras que no dicen nada («juegos de…», «ejercicios sobre…») se
//     saltan, si queda alguna otra.
//   · Con `flexible`, si no hay nada con todas las palabras: una letra mal
//     puesta («fraciones») y, si tampoco, lo que tenga alguna de ellas.

export const normaliza = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/l[·.]l/g, 'll') // cèl·lula
  .replace(/\b([a-z])\.(?=[a-z]\b)/g, '$1').replace(/\b([a-z]{2,4})\./g, '$1 ') // m.c.m.

export const palabrasDe = s => normaliza(s).split(/[^a-z0-9]+/).filter(Boolean)

const RELLENO = new Set(('de del la el los las lo y o en un una con para por sobre que es se al mi mis tu como a i e u '
  + 'the of and in to for my an on with is how les els amb per sobre dels com '
  + 'juego juegos jugar jugando game games play jocs joc '
  + 'examen examenes test tests exam exams quiz quizzes tema temas ejercicio ejercicios exercici exercicis actividades actividad fichas ficha '
  + 'teoria teorico theory aprender repasar repaso estudiar practicar practice learn study revise revision gratis online educativo educativos html php').split(' '))

// Cómo lo escribe un alumno → cómo se llama aquí.
const ABREVIADO = { mates: 'matematicas', mate: 'matematicas', math: 'maths', cono: 'conocimiento', fyq: 'fisica', bio: 'biologia', geo: 'geografia', segundo: '2', primer: '1', primero: '1', tercer: '3', segon: '2' }

// Se busca a cada letra que se escribe: lo que sale de una palabra se calcula una vez
const recuerda = f => { const m = new Map(); return w => { if (!m.has(w)) m.set(w, f(w)); return m.get(w) } }

// La palabra y sus posibles singulares: ecuaciones, ecuacione, ecuacion. Se
// prueban todos porque «gases» es de gas y «angles», de angle.
const singulares = recuerda(p => [p, ...(p.length < 4 ? [] : [/s$/, /es$/].filter(x => x.test(p)).map(x => p.replace(x, ''))), ...(/ces$/.test(p) ? [p.replace(/ces$/, 'z')] : [])])
export const mismaPalabra = (a, b) => a === b || singulares(a).some(x => x.length > 2 && singulares(b).includes(x))

// ¿Casan dos palabras? 2, son la misma; 1, una empieza por la otra; 0, no.
const casa = (escrita, palabra) => (mismaPalabra(escrita, palabra) ? 2 : escrita.length > 1 && palabra.startsWith(escrita) ? 1 : 0)

// Una sola letra de más, de menos, cambiada o bailada. La primera no se falla
// («fraciones» no es «oraciones»), salvo por como suena: ueso, vanderas, jeografía.
const suena = recuerda(w => w.replace(/^h/, '').replace(/v/g, 'b').replace(/j/g, 'g'))
export function casiIgual(una, otra) {
  const a = suena(una), b = suena(otra)
  if (a[0] !== b[0] || Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const x = a.slice(i), y = b.slice(i)
  return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
}

const abrevia = w => ABREVIADO[w] ?? w

// Prepara cada cosa de la lista una sola vez. `claves`: textos de más a menos
// importantes; el primero es el nombre.
export const preparar = claves => claves.map((c, i) => palabrasDe(c).map(abrevia).filter(w => !i || !RELLENO.has(w)))

const mejor = (w, palabras, prueba) => palabras.reduce((m, p) => Math.max(m, prueba(w, p)), 0)

// En qué clave está cada palabra: cuanto antes y más entera, menos peso. null
// si falta alguna.
function peso(escritas, claves, prueba) {
  let total = 0
  for (const w of escritas) {
    let este = null
    claves.forEach((palabras, i) => {
      const n = mejor(w, palabras, prueba)
      if (n && (este === null || i * 2 + (2 - n) < este)) este = i * 2 + (2 - n)
    })
    if (este === null) return null
    total = Math.max(total, este)
  }
  return total
}

const PARTE_JUEGOS = 3 // de cada 8 resultados, al menos estos son juegos (si los hay)

// `lista`: [{ claves (ya preparadas), tipo, formato?, ruta, label, … }]
// `soloNombre`: que todo lo escrito esté en el nombre, no en sus otras palabras.
export function busca(lista, q, { max = 8, flexible = false, soloNombre = false } = {}) {
  const todas = palabrasDe(q).map(abrevia)
  const conSentido = todas.filter(w => !RELLENO.has(w))
  const escritas = conSentido.length ? conSentido : todas
  if (!escritas.length) return []
  const entera = todas.join(' ')

  const con = prueba => lista.flatMap(e => {
    const p = peso(escritas, soloNombre ? e.claves.slice(0, 1) : e.claves, prueba)
    if (p === null) return []
    const nombre = e.claves[0].join(' ')
    const empieza = nombre === entera ? -3 : nombre.startsWith(entera) || e.claves[0].some((x, i) => i < 2 && x === escritas[0]) ? -1 : 0
    return [{ e, peso: p + empieza + (e.formato ? 6 : 0) }]
  })

  let hallados = con(casa)
  // «ph» es el pH, no «Photosynthesis»: si lo corto está tal cual, basta
  const corta = escritas.length === 1 && escritas[0].length < 4 && hallados.filter(x => x.e.claves.some(c => c.includes(escritas[0])))
  if (corta && corta.length) hallados = corta
  if (!hallados.length && flexible) hallados = con((a, b) => (casa(a, b) || (a.length > 4 && b.length > 3 && casiIgual(a, b)) ? 1 : 0))
  if (!hallados.length && flexible && escritas.length > 1) {
    hallados = lista.flatMap(e => {
      const n = escritas.filter(w => w.length > 2 && peso([w], e.claves, casa) !== null)
      return n.length ? [{ e, peso: -10 * n.length + peso(n, e.claves, casa) + (e.formato ? 6 : 0) }] : []
    })
  }

  const vistos = new Set()
  const orden = hallados.sort((a, b) => a.peso - b.peso || a.e.label.length - b.e.label.length).map(x => x.e)
    // Ni dos veces la misma página ni el mismo nombre, salvo tema y juego que se llaman igual
    .filter(e => !vistos.has(e.ruta) && !vistos.has(e.label + (e.formato ? '' : e.tipo)) && vistos.add(e.ruta) && vistos.add(e.label) && vistos.add(e.label + e.tipo))
  const salen = orden.slice(0, max)
  // Que los temas y sus exámenes no se coman los juegos
  const faltan = Math.min(PARTE_JUEGOS, Math.floor(max / 2)) - salen.filter(e => e.tipo === 'juego').length
  const fuera = orden.slice(max).filter(e => e.tipo === 'juego').slice(0, Math.max(0, faltan))
  if (!fuera.length) return salen
  const sobran = [...salen].reverse().filter(e => e.tipo !== 'juego').slice(0, fuera.length)
  return [...salen.filter(e => !sobran.includes(e)), ...fuera]
}
