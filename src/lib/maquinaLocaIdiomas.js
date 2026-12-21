// La Máquina Loca en el idioma que se aprende (21-dic-2026, idea del usuario:
// «entres desde donde entres, que te sea útil»). La web sigue en el idioma de
// la interfaz; las ÓRDENES salen en el idioma que se está aprendiendo:
// inglés, castellano o catalán.
//
// Las piezas guardan sus rasgos con claves fijas (color 'red', forma 'round',
// pos 'up'…) y aquí cada idioma las convierte en frase. Quién es cuál se
// decide antes y sin texto (ver maquinaLoca.js y maquinaLocaEscenas.js), así
// que la regla de oro —cada descripción señala una sola pieza— vale igual en
// los tres idiomas.
//
// Los generadores son síncronos: `usaIdioma` fija el idioma justo antes de
// generar una ronda y `L()` lo lee mientras se construyen las frases.

export const IDIOMAS_APRENDER = ['en', 'es', 'ca']
// Qué se aprende por defecto según la web: en castellano y catalán, inglés;
// en inglés, castellano.
export const aprenderPorDefecto = lang => (lang === 'en' ? 'es' : 'en')
// Lo que se puede elegir: los otros dos idiomas (aprender el tuyo no sirve).
export const aprenderOpciones = lang => IDIOMAS_APRENDER.filter(x => x !== lang)
// Nombre del idioma que se aprende, dicho en el idioma de la web.
export const NOMBRE_IDIOMA = {
  en: { es: 'inglés', en: 'English', ca: 'anglès' },
  es: { es: 'castellano', en: 'Spanish', ca: 'castellà' },
  ca: { es: 'catalán', en: 'Catalan', ca: 'català' },
}
// Y en su propio idioma, para el selector.
export const NOMBRE_PROPIO = { en: 'English', es: 'Español', ca: 'Català' }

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

// ── Contracciones y apóstrofos ──────────────────────────────────────────────
// Las frases se escriben «a lo bruto» (de + el banco) y aquí se pulen.
export function pule(texto, idioma) {
  if (idioma === 'es') return texto.replace(/\b([Dd])e el\b/g, '$1el').replace(/\b([Aa]) el\b/g, '$1l')
  if (idioma === 'ca') {
    return texto
      .replace(/\b([Ee])l (?=[aeiouàèéíòóúAEIOUÀÈÉÍÒÓÚhH])/g, (_, e) => (e === 'E' ? 'L’' : 'l’'))
      // la + vocal (no i/u átonas: «la universitat»): l’escola, l’oficina
      .replace(/\b([Ll])a (?=[aeoàèéòóAEO]|h[aeoàèéòó])/g, (_, l) => (l === 'L' ? 'L’' : 'l’'))
      .replace(/\b([Dd])e el\b/g, '$1el').replace(/\b([Aa]) el\b/g, '$1l')
      .replace(/\b([Dd])e (?=[aeiouàèéíòóúhH])/g, (_, d) => `${d}’`)
  }
  return texto
}

const COL_ES_M = { red: 'rojo', blue: 'azul', green: 'verde', yellow: 'amarillo', orange: 'naranja', purple: 'morado' }
const COL_ES_F = { red: 'roja', blue: 'azul', green: 'verde', yellow: 'amarilla', orange: 'naranja', purple: 'morada' }
const COL_CA = { red: 'vermell', blue: 'blau', green: 'verd', yellow: 'groc', orange: 'taronja', purple: 'lila' }

const VECES = {
  en: ['once', 'twice', 'three times'],
  es: ['una vez', 'dos veces', 'tres veces'],
  ca: ['una vegada', 'dues vegades', 'tres vegades'],
}
const vez = (l, n) => VECES[l][n - 1]

// ════════════════════════════════ LA MÁQUINA ═══════════════════════════════
const MAQ = {
  en: {
    temas: {
      helados: { nombre: 'ICE-CREAM MACHINE', palabras: ['VANILLA', 'CHOCOLATE', 'LEMON', 'MINT', 'STRAWBERRY'] },
      cocina: { nombre: 'ROBOT KITCHEN', palabras: ['PIZZA', 'SOUP', 'SALAD', 'PASTA', 'RICE'] },
    },
    rotulos: null,
    boton: (color, forma) => `the ${[color, forma].filter(Boolean).join(' ')} button`,
    luz: c => `the ${c} light`, palanca: 'the lever', rueda: 'the wheel', pantalla: 'the screen',
    rel: { under: 'under', above: 'above', next: 'next to', left: 'to the left of', right: 'to the right of' },
    botonRel: (prep, ref) => `the button ${prep} ${ref}`,
    botonFila: (o, f) => `the ${['first', 'second', 'third'][o]} button in the ${['top', 'middle', 'bottom'][f]} row`,
    pulsa: (n, v) => `press ${n}${v > 1 ? ` ${vez('en', v)}` : ''}`,
    mueve: pos => `pull the lever ${pos === 'up' ? 'down' : 'up'}`,
    gira: v => `turn the wheel ${vez('en', v)}`,
    luego: (a, b) => `${a}, then ${b}`,
    siLuz: (c, a, b) => `If the ${c} light is on, ${a}. If it is off, ${b}`,
    siPar: (par, a, b) => `If the number on the screen is ${par ? 'even' : 'odd'}, ${a}. If not, ${b}`,
    siDice: (w, a, b) => `If the screen says ${w}, ${a}. If not, ${b}`,
    tantas: a => `${a} as many times as there are lights on`,
    mismoColor: 'press the button that is the same colour as the light that is on',
    noPulses: n => `Don't press ${n}: press the button next to it`,
    pregPantalla: 'What does the screen say?', pregLuz: 'Which light is on?', pregPalanca: 'Is the lever up or down?',
    condPantalla: v => `If the screen says ${v}`, condLuz: c => `If the ${c} light is on`, condPalanca: v => `If the lever is ${v}`,
  },
  es: {
    temas: {
      helados: { nombre: 'MÁQUINA DE HELADOS', palabras: ['VAINILLA', 'CHOCOLATE', 'LIMÓN', 'MENTA', 'FRESA'] },
      cocina: { nombre: 'COCINA ROBOT', palabras: ['PIZZA', 'SOPA', 'ENSALADA', 'PASTA', 'ARROZ'] },
    },
    // lo que pone en la máquina junto a las luces y la palanca
    rotulos: { on: 'ENCENDIDA', off: 'APAGADA', up: 'ARRIBA', down: 'ABAJO' },
    boton: (color, forma) => `el botón ${[color && COL_ES_M[color], forma && { round: 'redondo', square: 'cuadrado', triangle: 'triangular' }[forma]].filter(Boolean).join(' ')}`,
    luz: c => `la luz ${COL_ES_F[c]}`, palanca: 'la palanca', rueda: 'la rueda', pantalla: 'la pantalla',
    rel: { under: 'debajo de', above: 'encima de', next: 'al lado de', left: 'a la izquierda de', right: 'a la derecha de' },
    botonRel: (prep, ref) => `el botón que está ${prep} ${ref}`,
    botonFila: (o, f) => `el ${['primer', 'segundo', 'tercer'][o]} botón de la fila ${['de arriba', 'del medio', 'de abajo'][f]}`,
    pulsa: (n, v) => `pulsa ${n}${v > 1 ? ` ${vez('es', v)}` : ''}`,
    mueve: pos => (pos === 'up' ? 'baja la palanca' : 'sube la palanca'),
    gira: v => `gira la rueda ${vez('es', v)}`,
    luego: (a, b) => `${a} y luego ${b}`,
    siLuz: (c, a, b) => `Si la luz ${COL_ES_F[c]} está encendida, ${a}. Si está apagada, ${b}`,
    siPar: (par, a, b) => `Si el número de la pantalla es ${par ? 'par' : 'impar'}, ${a}. Si no, ${b}`,
    siDice: (w, a, b) => `Si en la pantalla pone ${w}, ${a}. Si no, ${b}`,
    tantas: a => `${a} tantas veces como luces encendidas haya`,
    mismoColor: 'pulsa el botón del mismo color que la luz encendida',
    noPulses: n => `No pulses ${n}: pulsa el botón que tiene al lado`,
    pregPantalla: '¿Qué pone en la pantalla?', pregLuz: '¿Qué luz está encendida?', pregPalanca: '¿La palanca está arriba o abajo?',
    condPantalla: v => `Si en la pantalla pone ${v}`, condLuz: c => `Si la luz ${COL_ES_F[c]} está encendida`, condPalanca: v => `Si la palanca está ${v === 'up' ? 'arriba' : 'abajo'}`,
  },
  ca: {
    temas: {
      helados: { nombre: 'MÀQUINA DE GELATS', palabras: ['VAINILLA', 'XOCOLATA', 'LLIMONA', 'MENTA', 'MADUIXA'] },
      cocina: { nombre: 'CUINA ROBOT', palabras: ['PIZZA', 'SOPA', 'AMANIDA', 'PASTA', 'ARRÒS'] },
    },
    rotulos: { on: 'ENCÈS', off: 'APAGAT', up: 'AMUNT', down: 'AVALL' },
    boton: (color, forma) => `el botó ${[color && COL_CA[color], forma && { round: 'rodó', square: 'quadrat', triangle: 'triangular' }[forma]].filter(Boolean).join(' ')}`,
    luz: c => `el llum ${COL_CA[c]}`, palanca: 'la palanca', rueda: 'la roda', pantalla: 'la pantalla',
    rel: { under: 'sota', above: 'damunt de', next: 'al costat de', left: 'a l’esquerra de', right: 'a la dreta de' },
    botonRel: (prep, ref) => `el botó que hi ha ${prep} ${ref}`,
    botonFila: (o, f) => `el ${['primer', 'segon', 'tercer'][o]} botó de la fila ${['de dalt', 'del mig', 'de baix'][f]}`,
    pulsa: (n, v) => `prem ${n}${v > 1 ? ` ${vez('ca', v)}` : ''}`,
    mueve: pos => (pos === 'up' ? 'abaixa la palanca' : 'apuja la palanca'),
    gira: v => `gira la roda ${vez('ca', v)}`,
    luego: (a, b) => `${a} i després ${b}`,
    siLuz: (c, a, b) => `Si el llum ${COL_CA[c]} està encès, ${a}. Si està apagat, ${b}`,
    siPar: (par, a, b) => `Si el número de la pantalla és ${par ? 'parell' : 'senar'}, ${a}. Si no, ${b}`,
    siDice: (w, a, b) => `Si a la pantalla posa ${w}, ${a}. Si no, ${b}`,
    tantas: a => `${a} tantes vegades com llums encesos hi hagi`,
    mismoColor: 'prem el botó del mateix color que el llum encès',
    noPulses: n => `No premis ${n}: prem el botó que té al costat`,
    pregPantalla: 'Què posa a la pantalla?', pregLuz: 'Quin llum està encès?', pregPalanca: 'La palanca està amunt o avall?',
    condPantalla: v => `Si a la pantalla posa ${v}`, condLuz: c => `Si el llum ${COL_CA[c]} està encès`, condPalanca: v => `Si la palanca està ${v === 'up' ? 'amunt' : 'avall'}`,
  },
}

// ═════════════════════════════════ LA CALLE ════════════════════════════════
// Sitios con género (para el artículo y las contracciones).
const SITIOS = {
  en: ['bank', 'café', 'bakery', 'library', 'school', 'chemist’s', 'post office', 'cinema', 'museum', 'hotel', 'toy shop', 'supermarket'].map(n => ({ n, art: `the ${n}` })),
  es: [['banco', 'el'], ['cafetería', 'la'], ['panadería', 'la'], ['biblioteca', 'la'], ['escuela', 'la'], ['farmacia', 'la'], ['oficina de correos', 'la'], ['cine', 'el'], ['museo', 'el'], ['hotel', 'el'], ['juguetería', 'la'], ['supermercado', 'el']].map(([n, a]) => ({ n, art: `${a} ${n}` })),
  ca: [['banc', 'el'], ['cafeteria', 'la'], ['fleca', 'la'], ['biblioteca', 'la'], ['escola', 'la'], ['farmàcia', 'la'], ['oficina de correus', 'la'], ['cinema', 'el'], ['museu', 'el'], ['hotel', 'el'], ['botiga de joguines', 'la'], ['supermercat', 'el']].map(([n, a]) => ({ n, art: `${a} ${n}` })),
}
const NUM_F = { en: ['zero', 'one', 'two', 'three', 'four'], es: ['cero', 'una', 'dos', 'tres', 'cuatro'], ca: ['zero', 'una', 'dues', 'tres', 'quatre'] }
const mayus = s => s[0].toUpperCase() + s.slice(1)

const CALLE = {
  en: {
    letrero: 'MAIN STREET',
    // rasgos: { color, tejado: 'flat'|'pointed', pisos: 1|2, ventanas: n } (solo los que se dicen)
    edificio: r => {
      const con = []
      if (r.tejado) con.push(`a ${r.tejado} roof`)
      if (r.pisos) con.push(r.pisos === 1 ? 'one floor' : 'two floors')
      if (r.ventanas) con.push(`${NUM_F.en[r.ventanas]} window${r.ventanas > 1 ? 's' : ''}`)
      return `the ${r.color ? r.color + ' ' : ''}building${con.length ? ' with ' + con.join(' and ') : ''}`
    },
    enfrente: d => `the building opposite ${d}`,
    izquierda: d => `the building to the left of ${d}`,
    derecha: d => `the building to the right of ${d}`,
    alLado: d => `the building next to ${d}`,
    entre: (a, b) => `the building between ${a} and ${b}`,
    lado: ['on the other side of the street', 'on this side of the street'],
    enPos: (col, fila) => `the ${['first', 'second', 'third', 'fourth'][col]} building from the left ${CALLE.en.lado[fila]}`,
    verbos: [s => `Go into ${s.art}.`, s => `Knock on the door of ${s.art}.`, s => `Go into ${s.art}.`],
    es: (s, d) => `${mayus(s.art)} is ${d}.`,
    condTejado: t => `has a ${t} roof`, condPisos: f => `has ${f === 1 ? 'one floor' : 'two floors'}`,
    condVentanas: v => `has more than ${NUM_F.en[v]} window${v > 1 ? 's' : ''}`,
    siEntra: (s, d, cond) => `${mayus(s.art)} is ${d}. If it ${cond}, go into it. If not, go into the building opposite it.`,
    masVentanas: (s, fila) => `${mayus(s.art)} is the building with the most windows ${CALLE.en.lado[fila]}.`,
    noEs: (s, d) => `${mayus(s.art)} isn’t ${d}: it’s the building opposite it.`,
    dos: (s1, a, s2, b) => `${mayus(s1.art)} is ${a} and ${s2.art} is ${b}. Go into ${s1.art}, then into ${s2.art}.`,
  },
  es: {
    letrero: 'CALLE MAYOR',
    edificio: r => {
      const con = [r.tejado && `tejado ${r.tejado === 'flat' ? 'plano' : 'en punta'}`, r.ventanas && `${NUM_F.es[r.ventanas]} ventana${r.ventanas > 1 ? 's' : ''}`].filter(Boolean)
      return `el edificio${r.color ? ' ' + COL_ES_M[r.color] : ''}${r.pisos ? (r.pisos === 1 ? ' de una planta' : ' de dos plantas') : ''}${con.length ? ' con ' + con.join(' y ') : ''}`
    },
    enfrente: d => `el edificio que está enfrente de ${d}`,
    izquierda: d => `el edificio que está a la izquierda de ${d}`,
    derecha: d => `el edificio que está a la derecha de ${d}`,
    alLado: d => `el edificio que está al lado de ${d}`,
    entre: (a, b) => `el edificio que está entre ${a} y ${b}`,
    lado: ['en la otra acera', 'en esta acera'],
    enPos: (col, fila) => `el ${['primer', 'segundo', 'tercer', 'cuarto'][col]} edificio empezando por la izquierda ${CALLE.es.lado[fila]}`,
    verbos: [s => `Entra en ${s.art}.`, s => `Llama a la puerta de ${s.art}.`, s => `Entra en ${s.art}.`],
    es: (s, d) => `${mayus(s.art)} es ${d}.`,
    condTejado: t => `tiene tejado ${t === 'flat' ? 'plano' : 'en punta'}`, condPisos: f => `tiene ${f === 1 ? 'una planta' : 'dos plantas'}`,
    condVentanas: v => `tiene más de ${NUM_F.es[v]} ventana${v > 1 ? 's' : ''}`,
    siEntra: (s, d, cond) => `${mayus(s.art)} es ${d}. Si ${cond}, entra. Si no, entra en el edificio de enfrente.`,
    masVentanas: (s, fila) => `${mayus(s.art)} es el edificio con más ventanas ${CALLE.es.lado[fila]}.`,
    noEs: (s, d) => `${mayus(s.art)} no es ${d}: es el edificio de enfrente.`,
    dos: (s1, a, s2, b) => `${mayus(s1.art)} es ${a} y ${s2.art} es ${b}. Entra en ${s1.art} y luego en ${s2.art}.`,
  },
  ca: {
    letrero: 'CARRER MAJOR',
    edificio: r => {
      const con = [r.tejado && `teulada ${r.tejado === 'flat' ? 'plana' : 'punxeguda'}`, r.ventanas && `${NUM_F.ca[r.ventanas]} finestr${r.ventanas > 1 ? 'es' : 'a'}`].filter(Boolean)
      return `el edifici${r.color ? ' ' + COL_CA[r.color] : ''}${r.pisos ? (r.pisos === 1 ? ' d’una planta' : ' de dues plantes') : ''}${con.length ? ' amb ' + con.join(' i ') : ''}`
    },
    enfrente: d => `l’edifici que hi ha davant de ${d}`,
    izquierda: d => `l’edifici que hi ha a l’esquerra de ${d}`,
    derecha: d => `l’edifici que hi ha a la dreta de ${d}`,
    alLado: d => `l’edifici que hi ha al costat de ${d}`,
    entre: (a, b) => `l’edifici que hi ha entre ${a} i ${b}`,
    lado: ['a l’altra vorera', 'a aquesta vorera'],
    enPos: (col, fila) => `el ${['primer', 'segon', 'tercer', 'quart'][col]} edifici començant per l’esquerra ${CALLE.ca.lado[fila]}`,
    verbos: [s => `Entra a ${s.art}.`, s => `Truca a la porta de ${s.art}.`, s => `Entra a ${s.art}.`],
    es: (s, d) => `${mayus(s.art)} és ${d}.`,
    condTejado: t => `té la teulada ${t === 'flat' ? 'plana' : 'punxeguda'}`, condPisos: f => `té ${f === 1 ? 'una planta' : 'dues plantes'}`,
    condVentanas: v => `té més de ${NUM_F.ca[v]} finestr${v > 1 ? 'es' : 'a'}`,
    siEntra: (s, d, cond) => `${mayus(s.art)} és ${d}. Si ${cond}, entra-hi. Si no, entra a l’edifici del davant.`,
    masVentanas: (s, fila) => `${mayus(s.art)} és l’edifici amb més finestres ${CALLE.ca.lado[fila]}.`,
    noEs: (s, d) => `${mayus(s.art)} no és ${d}: és l’edifici del davant.`,
    dos: (s1, a, s2, b) => `${mayus(s1.art)} és ${a} i ${s2.art} és ${b}. Entra a ${s1.art} i després a ${s2.art}.`,
  },
}

// ═════════════════════════════════ LOS LIBROS ══════════════════════════════
const LIBROS = {
  en: {
    // rasgos: { color, grosor: 0|2, marca: true|false } (solo los que se dicen)
    libro: r => {
      const adj = [r.grosor !== undefined ? (r.grosor === 0 ? 'thin' : 'thick') : null, r.color].filter(Boolean)
      const con = r.marca !== undefined ? (r.marca ? ' with a bookmark' : ' without a bookmark') : ''
      return `the ${adj.length ? adj.join(' ') + ' ' : ''}book${con}`
    },
    pilas: ['the pile on the left', 'the pile in the middle', 'the pile on the right'],
    pide: ['Pass me', 'Give me', 'Take'],
    debajo: d => `the book under ${d}`,
    encima: d => `the book on top of ${d}`,
    entre: (a, b) => `the book between ${a} and ${b}`,
    arriba: p => `the book on top of ${p}`,
    abajo: p => `the book at the bottom of ${p}`,
    medio: p => `the book in the middle of ${p}`,
    luego: (v, a, b) => `${v} ${a}, then ${b}.`,
    supColor: (v, gordo, c) => `${v} the ${gordo ? 'thickest' : 'thinnest'} ${c} book.`,
    supPila: (v, gordo, p) => `${v} the ${gordo ? 'thickest' : 'thinnest'} book in ${p}.`,
    condMarca: 'has a bookmark', condColor: c => `is ${c}`, condGrosor: g => `is ${g === 0 ? 'thin' : 'thick'}`,
    siArriba: (p, cond) => `If the book on top of ${p} ${cond}, pass it to me. If not, pass me the book under it.`,
    noCojas: d => `Don’t take ${d}: take the book under it.`,
  },
  es: {
    libro: r => {
      const adj = [r.color && COL_ES_M[r.color], r.grosor !== undefined ? (r.grosor === 0 ? 'fino' : 'gordo') : null].filter(Boolean)
      const con = r.marca !== undefined ? (r.marca ? ' con marcapáginas' : ' sin marcapáginas') : ''
      return `el libro${adj.length ? ' ' + adj.join(' ') : ''}${con}`
    },
    pilas: ['la pila de la izquierda', 'la pila del centro', 'la pila de la derecha'],
    pide: ['Pásame', 'Dame', 'Coge'],
    debajo: d => `el libro que está debajo de ${d}`,
    encima: d => `el libro que está encima de ${d}`,
    entre: (a, b) => `el libro que está entre ${a} y ${b}`,
    arriba: p => `el libro de arriba de ${p}`,
    abajo: p => `el libro de abajo de ${p}`,
    medio: p => `el libro del medio de ${p}`,
    luego: (v, a, b) => `${v} ${a} y luego ${b}.`,
    supColor: (v, gordo, c) => `${v} el libro ${COL_ES_M[c]} más ${gordo ? 'gordo' : 'fino'}.`,
    supPila: (v, gordo, p) => `${v} el libro más ${gordo ? 'gordo' : 'fino'} de ${p}.`,
    condMarca: 'tiene marcapáginas', condColor: c => `es ${COL_ES_M[c]}`, condGrosor: g => `es ${g === 0 ? 'fino' : 'gordo'}`,
    siArriba: (p, cond) => `Si el libro de arriba de ${p} ${cond}, pásamelo. Si no, pásame el que tiene debajo.`,
    noCojas: d => `No cojas ${d}: coge el que tiene debajo.`,
  },
  ca: {
    libro: r => {
      const adj = [r.color && COL_CA[r.color], r.grosor !== undefined ? (r.grosor === 0 ? 'prim' : 'gruixut') : null].filter(Boolean)
      const con = r.marca !== undefined ? (r.marca ? ' amb punt de llibre' : ' sense punt de llibre') : ''
      return `el llibre${adj.length ? ' ' + adj.join(' ') : ''}${con}`
    },
    pilas: ['la pila de l’esquerra', 'la pila del mig', 'la pila de la dreta'],
    pide: ['Passa’m', 'Dona’m', 'Agafa'],
    debajo: d => `el llibre que hi ha sota ${d}`,
    encima: d => `el llibre que hi ha damunt de ${d}`,
    entre: (a, b) => `el llibre que hi ha entre ${a} i ${b}`,
    arriba: p => `el llibre de dalt de ${p}`,
    abajo: p => `el llibre de baix de ${p}`,
    medio: p => `el llibre del mig de ${p}`,
    luego: (v, a, b) => `${v} ${a} i després ${b}.`,
    supColor: (v, gordo, c) => `${v} el llibre ${COL_CA[c]} més ${gordo ? 'gruixut' : 'prim'}.`,
    supPila: (v, gordo, p) => `${v} el llibre més ${gordo ? 'gruixut' : 'prim'} de ${p}.`,
    condMarca: 'té punt de llibre', condColor: c => `és ${COL_CA[c]}`, condGrosor: g => `és ${g === 0 ? 'prim' : 'gruixut'}`,
    siArriba: (p, cond) => `Si el llibre de dalt de ${p} ${cond}, passa-me’l. Si no, passa’m el que té a sota.`,
    noCojas: d => `No agafis ${d}: agafa el que té a sota.`,
  },
}

// ═════════════════════════════════ EN PAREJA ═══════════════════════════════
const UI = {
  en: { veoMaquina: 'I see the machine', tengoManual: 'I have the manual', arreglada: 'Fixed! Read this number to your partner:', instrucciones: 'Instructions', manual: 'Repair manual', leeLe: 'Read this to your partner:', paso: 'Step', pregunta: 'Ask' },
  es: { veoMaquina: 'Yo veo la máquina', tengoManual: 'Yo tengo el manual', arreglada: '¡Arreglada! Léele este número a tu compañero:', instrucciones: 'Instrucciones', manual: 'Manual de reparación', leeLe: 'Léele esto a tu compañero:', paso: 'Paso', pregunta: 'Pregunta' },
  ca: { veoMaquina: 'Jo veig la màquina', tengoManual: 'Jo tinc el manual', arreglada: 'Arreglada! Llegeix-li aquest número al teu company:', instrucciones: 'Instruccions', manual: 'Manual de reparació', leeLe: 'Llegeix-li això al teu company:', paso: 'Pas', pregunta: 'Pregunta' },
}

const FRASES = {
  en: {
    maquina: { maquina: ['I can see…', 'There is a … button.', 'The light is red.', 'The lever is up.', 'The screen says…', 'Done! What now?'], manual: ['What does the screen say?', 'Which light is on?', 'Is the lever up or down?', 'Press the … button.', 'Turn the wheel twice.', 'Can you read me the code?'] },
    calle: { maquina: ['There is a red building.', 'It has got a flat roof.', 'It has got three windows.', 'It has got two floors.', 'Opposite it there is…', 'Done! What now?'], manual: ['Is there a … building?', 'How many windows has it got?', 'Has it got a flat roof?', 'How many floors has it got?', 'What is opposite it?', 'Can you read me the code?'] },
    libros: { maquina: ['There are three piles.', 'The book on top is red.', 'It is thick.', 'It has got a bookmark.', 'Under it there is…', 'Done! What now?'], manual: ['What colour is the book on top?', 'Is it thick or thin?', 'Has it got a bookmark?', 'What is under it?', 'Pass me the … book.', 'Can you read me the code?'] },
  },
  es: {
    maquina: { maquina: ['Veo…', 'Hay un botón…', 'La luz es roja.', 'La palanca está arriba.', 'En la pantalla pone…', '¡Hecho! ¿Y ahora?'], manual: ['¿Qué pone en la pantalla?', '¿Qué luz está encendida?', '¿La palanca está arriba o abajo?', 'Pulsa el botón…', 'Gira la rueda dos veces.', '¿Me lees el número?'] },
    calle: { maquina: ['Hay un edificio rojo.', 'Tiene el tejado plano.', 'Tiene tres ventanas.', 'Tiene dos plantas.', 'Enfrente hay…', '¡Hecho! ¿Y ahora?'], manual: ['¿Hay un edificio…?', '¿Cuántas ventanas tiene?', '¿Tiene el tejado plano?', '¿Cuántas plantas tiene?', '¿Qué hay enfrente?', '¿Me lees el número?'] },
    libros: { maquina: ['Hay tres pilas.', 'El libro de arriba es rojo.', 'Es gordo.', 'Tiene marcapáginas.', 'Debajo hay…', '¡Hecho! ¿Y ahora?'], manual: ['¿De qué color es el libro de arriba?', '¿Es gordo o fino?', '¿Tiene marcapáginas?', '¿Qué hay debajo?', 'Pásame el libro…', '¿Me lees el número?'] },
  },
  ca: {
    maquina: { maquina: ['Veig…', 'Hi ha un botó…', 'El llum és vermell.', 'La palanca està amunt.', 'A la pantalla posa…', 'Fet! I ara?'], manual: ['Què posa a la pantalla?', 'Quin llum està encès?', 'La palanca està amunt o avall?', 'Prem el botó…', 'Gira la roda dues vegades.', 'Em llegeixes el número?'] },
    calle: { maquina: ['Hi ha un edifici vermell.', 'Té la teulada plana.', 'Té tres finestres.', 'Té dues plantes.', 'Al davant hi ha…', 'Fet! I ara?'], manual: ['Hi ha un edifici…?', 'Quantes finestres té?', 'Té la teulada plana?', 'Quantes plantes té?', 'Què hi ha al davant?', 'Em llegeixes el número?'] },
    libros: { maquina: ['Hi ha tres piles.', 'El llibre de dalt és vermell.', 'És gruixut.', 'Té punt de llibre.', 'A sota hi ha…', 'Fet! I ara?'], manual: ['De quin color és el llibre de dalt?', 'És gruixut o prim?', 'Té punt de llibre?', 'Què hi ha a sota?', 'Passa’m el llibre…', 'Em llegeixes el número?'] },
  },
}

export const IDIOMA_UI = id => UI[id] ?? UI.en
export const frasesPareja = (id, escena) => (FRASES[id] ?? FRASES.en)[escena] ?? FRASES.en.maquina

// ── Idioma de la ronda que se está generando ───────────────────────────────
let actual = 'en'
export function usaIdioma(id) { actual = IDIOMAS_APRENDER.includes(id) ? id : 'en' }
export const idiomaActual = () => actual
export const L = () => ({ maq: MAQ[actual], calle: CALLE[actual], libros: LIBROS[actual], sitios: SITIOS[actual], id: actual })
