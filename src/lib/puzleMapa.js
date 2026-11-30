// Puzle de Mapas (30-nov-2026). Tres mapas: comarques de Catalunya,
// provincias y comunidades autónomas de España. Dos mecánicas:
// - Puzle: arrastrar la pieza (con su forma real) a su sitio. El mapa se va
//   llenando a lo largo de la partida; si se completa, empieza otro.
// - Pinta: «pinta la vegueria de Girona», «pinta las comunidades que limitan
//   con Portugal»: tocar todas las piezas que forman ese conjunto.
//
// Los datos de geometría están en src/data/puzleMapa/*.js (generados por
// scripts/gen-mapas-puzle.mjs) y se cargan con import() al elegir el mapa.

const T = (es, en, ca) => ({ es, en, ca })
export const tx = (o, l) => (o == null ? '' : typeof o === 'string' ? o : o[l] ?? o.es)

export const NIVELES = { facil: {}, medio: {}, dificil: {} }

// ── Nombres ────────────────────────────────────────────────────────────────
// Comarques: el topónimo oficial en catalán vale en los tres idiomas (es lo
// que usan los libros de texto en castellano); solo Aran tiene forma propia.
const COMARCA_ES = { "Val d'Aran": 'Valle de Arán' }
// Códigos del ICGC (CODIVEGUE); un test los compara con el mapa generado.
export const VEGUERIA = {
  '00': T('Valle de Arán', "Val d'Aran", "Val d'Aran"),
  '01': T('Barcelona', 'Barcelona', 'Barcelona'),
  '02': T('Girona', 'Girona', 'Girona'),
  '03': T('Lleida', 'Lleida', 'Lleida'),
  '04': T('Camp de Tarragona', 'Camp de Tarragona', 'Camp de Tarragona'),
  '05': T('Tierras del Ebro', "Terres de l'Ebre", "Terres de l'Ebre"),
  '06': T('Alt Pirineu', 'Alt Pirineu', 'Alt Pirineu'),
  '07': T('Cataluña Central', 'Central Catalonia', 'Catalunya Central'),
  '08': T('Penedès', 'Penedès', 'Penedès'),
}
// Provincias por código INE (es-atlas). Solo las que cambian de forma.
const PROVINCIA = {
  '01': T('Álava', 'Álava', 'Àlaba'), '03': T('Alicante', 'Alicante', 'Alacant'),
  '04': T('Almería', 'Almería', 'Almeria'), '05': T('Ávila', 'Ávila', 'Àvila'),
  '07': T('Illes Balears', 'Balearic Islands', 'Illes Balears'), '10': T('Cáceres', 'Cáceres', 'Càceres'),
  '11': T('Cádiz', 'Cádiz', 'Cadis'), '12': T('Castellón', 'Castellón', 'Castelló'),
  '14': T('Córdoba', 'Córdoba', 'Còrdova'), '15': T('A Coruña', 'A Coruña', 'la Corunya'),
  '16': T('Cuenca', 'Cuenca', 'Conca'), '20': T('Gipuzkoa', 'Gipuzkoa', 'Guipúscoa'),
  '22': T('Huesca', 'Huesca', 'Osca'), '24': T('León', 'León', 'Lleó'),
  '26': T('La Rioja', 'La Rioja', 'la Rioja'), '29': T('Málaga', 'Málaga', 'Màlaga'),
  '30': T('Murcia', 'Murcia', 'Múrcia'), '31': T('Navarra', 'Navarre', 'Navarra'),
  '33': T('Asturias', 'Asturias', 'Astúries'), '34': T('Palencia', 'Palencia', 'Palència'),
  '39': T('Cantabria', 'Cantabria', 'Cantàbria'), '40': T('Segovia', 'Segovia', 'Segòvia'),
  '41': T('Sevilla', 'Seville', 'Sevilla'), '42': T('Soria', 'Soria', 'Sòria'),
  '44': T('Teruel', 'Teruel', 'Terol'), '46': T('Valencia', 'Valencia', 'València'),
  '48': T('Bizkaia', 'Biscay', 'Biscaia'), '50': T('Zaragoza', 'Zaragoza', 'Saragossa'),
}
const COMUNIDAD = {
  '01': T('Andalucía', 'Andalusia', 'Andalusia'), '02': T('Aragón', 'Aragon', 'Aragó'),
  '03': T('Asturias', 'Asturias', 'Astúries'), '04': T('Illes Balears', 'Balearic Islands', 'Illes Balears'),
  '05': T('Canarias', 'Canary Islands', 'Canàries'), '06': T('Cantabria', 'Cantabria', 'Cantàbria'),
  '07': T('Castilla y León', 'Castile and León', 'Castella i Lleó'), '08': T('Castilla-La Mancha', 'Castilla–La Mancha', 'Castella-la Manxa'),
  '09': T('Cataluña', 'Catalonia', 'Catalunya'), '10': T('Comunidad Valenciana', 'Valencian Community', 'Comunitat Valenciana'),
  '11': T('Extremadura', 'Extremadura', 'Extremadura'), '12': T('Galicia', 'Galicia', 'Galícia'),
  '13': T('Comunidad de Madrid', 'Community of Madrid', 'Comunitat de Madrid'), '14': T('Región de Murcia', 'Region of Murcia', 'Regió de Múrcia'),
  '15': T('Navarra', 'Navarre', 'Navarra'), '16': T('País Vasco', 'Basque Country', 'País Basc'),
  '17': T('La Rioja', 'La Rioja', 'la Rioja'), '18': T('Ceuta', 'Ceuta', 'Ceuta'), '19': T('Melilla', 'Melilla', 'Melilla'),
}

// Estados de EE. UU. (FIPS): solo los que cambian de forma en castellano o catalán
const ESTADO = {
  '05': T('Arkansas', 'Arkansas', 'Arkansas'), '06': T('California', 'California', 'Califòrnia'),
  '12': T('Florida', 'Florida', 'Florida'), '13': T('Georgia', 'Georgia', 'Geòrgia'),
  '15': T('Hawái', 'Hawaii', 'Hawaii'), '22': T('Luisiana', 'Louisiana', 'Louisiana'),
  '26': T('Míchigan', 'Michigan', 'Michigan'), '28': T('Misisipi', 'Mississippi', 'Mississipí'),
  '29': T('Misuri', 'Missouri', 'Missouri'), '33': T('Nuevo Hampshire', 'New Hampshire', 'Nou Hampshire'),
  '34': T('Nueva Jersey', 'New Jersey', 'Nova Jersey'), '35': T('Nuevo México', 'New Mexico', 'Nou Mèxic'),
  '36': T('Nueva York', 'New York', 'Nova York'), '37': T('Carolina del Norte', 'North Carolina', 'Carolina del Nord'),
  '38': T('Dakota del Norte', 'North Dakota', 'Dakota del Nord'), '41': T('Oregón', 'Oregon', 'Oregon'),
  '42': T('Pensilvania', 'Pennsylvania', 'Pennsilvània'), '45': T('Carolina del Sur', 'South Carolina', 'Carolina del Sud'),
  '46': T('Dakota del Sur', 'South Dakota', 'Dakota del Sud'), '51': T('Virginia', 'Virginia', 'Virgínia'),
  '54': T('Virginia Occidental', 'West Virginia', 'Virgínia de l’Oest'), '11': T('Distrito de Columbia', 'District of Columbia', 'Districte de Colúmbia'),
}
// Divisiones del Census Bureau (las genera scripts/gen-mapas-puzle.mjs)
const DIVISION = {
  'nueva-inglaterra': T('Nueva Inglaterra', 'New England', 'Nova Anglaterra'),
  'atlantico-medio': T('Atlántico Medio', 'Mid-Atlantic', 'Atlàntic Mitjà'),
  'centro-noreste': T('Centro Noreste', 'East North Central', 'Centre Nord-est'),
  'centro-noroeste': T('Centro Noroeste', 'West North Central', 'Centre Nord-oest'),
  'atlantico-sur': T('Atlántico Sur', 'South Atlantic', 'Atlàntic Sud'),
  'centro-sureste': T('Centro Sureste', 'East South Central', 'Centre Sud-est'),
  'centro-suroeste': T('Centro Suroeste', 'West South Central', 'Centre Sud-oest'),
  montana: T('Montaña', 'Mountain', 'Muntanya'),
  pacifico: T('Pacífico', 'Pacific', 'Pacífic'),
}

// ── Mapas ──────────────────────────────────────────────────────────────────
// Ceuta y Melilla salen dibujadas pero no son pieza: son tan pequeñas que no
// se pueden arrastrar con el dedo. Ojo: los códigos son de cada capa (18 es
// Ceuta entre las comunidades y Granada entre las provincias).
// Washington D. C. tampoco: no es un estado y es un punto en el mapa.
const DECORADO = { comarques: new Set(), provincias: new Set(['51', '52']), comunidades: new Set(['18', '19']), 'estados-unidos': new Set(['11']) }

export const MAPAS = {
  comarques: {
    emoji: '🧩', cargar: () => import('../data/puzleMapa/comarques.js'),
    label: T('Comarcas de Cataluña', 'Comarques of Catalonia', 'Comarques de Catalunya'),
    pieza: T('comarca', 'comarque', 'comarca'),
    nombre: p => T(COMARCA_ES[p.nombre] ?? p.nombre, p.nombre, p.nombre),
    grupo: g => VEGUERIA[g],
    dato: p => T(`Capital: ${p.capital} · Veguería: ${VEGUERIA[p.grupo].es}`, `Capital: ${p.capital} · Vegueria: ${VEGUERIA[p.grupo].en}`, `Capital: ${p.capital} · Vegueria: ${VEGUERIA[p.grupo].ca}`),
    fuente: T('Mapa: © Institut Cartogràfic i Geològic de Catalunya (ICGC), CC BY 4.0', 'Map: © Institut Cartogràfic i Geològic de Catalunya (ICGC), CC BY 4.0', 'Mapa: © Institut Cartogràfic i Geològic de Catalunya (ICGC), CC BY 4.0'),
  },
  provincias: {
    emoji: '📍', cargar: () => import('../data/puzleMapa/provincias.js'),
    label: T('Provincias de España', 'Provinces of Spain', 'Províncies d’Espanya'),
    pieza: T('provincia', 'province', 'província'),
    nombre: p => PROVINCIA[p.id] ?? T(p.nombre, p.nombre, p.nombre),
    grupo: g => COMUNIDAD[g],
    dato: p => T(`Comunidad: ${COMUNIDAD[p.grupo].es}`, `Region: ${COMUNIDAD[p.grupo].en}`, `Comunitat: ${COMUNIDAD[p.grupo].ca}`),
    fuente: T('Mapa: es-atlas, a partir de datos del IGN', 'Map: es-atlas, from IGN data', 'Mapa: es-atlas, a partir de dades de l’IGN'),
  },
  comunidades: {
    emoji: '🗺️', cargar: () => import('../data/puzleMapa/comunidades.js'),
    label: T('Comunidades autónomas', 'Spain’s regions', 'Comunitats autònomes'),
    pieza: T('comunidad', 'region', 'comunitat'),
    nombre: p => COMUNIDAD[p.id],
    grupo: () => null,
    dato: p => {
      const n = NUM_PROVINCIAS[p.id]
      return n === 1 ? T('Uniprovincial: tiene una sola provincia', 'It has a single province', 'Uniprovincial: té una sola província')
        : T(`Tiene ${n} provincias`, `It has ${n} provinces`, `Té ${n} províncies`)
    },
    fuente: T('Mapa: es-atlas, a partir de datos del IGN', 'Map: es-atlas, from IGN data', 'Mapa: es-atlas, a partir de dades de l’IGN'),
  },
  'estados-unidos': {
    emoji: '🗽', cargar: () => import('../data/puzleMapa/estados-unidos.js'),
    label: T('Estados de EE. UU.', 'US states', 'Estats dels EUA'),
    pieza: T('estado', 'state', 'estat'),
    nombre: p => ESTADO[p.id] ?? T(p.nombre, p.nombre, p.nombre),
    grupo: g => DIVISION[g],
    dato: p => T(`División: ${DIVISION[p.grupo].es}`, `Census division: ${DIVISION[p.grupo].en}`, `Divisió: ${DIVISION[p.grupo].ca}`),
    fuente: T('Mapa: us-atlas, a partir de datos del Census Bureau', 'Map: us-atlas, from US Census Bureau data', 'Mapa: us-atlas, a partir de dades del Census Bureau'),
  },
}

// Sin selector: cada idioma empieza por el mapa que le toca de cerca, y al
// acabar «Otro mapa» pasa al siguiente. Los temas y exámenes entran con el
// mapa ya elegido (location.state.tema).
// El orden depende del idioma: primero lo cercano, lo más lejano al final.
export const ORDEN_POR_IDIOMA = {
  es: ['provincias', 'comunidades', 'comarques', 'estados-unidos'],
  ca: ['comarques', 'provincias', 'comunidades', 'estados-unidos'],
  en: ['estados-unidos', 'provincias', 'comunidades', 'comarques'],
}
export const ORDEN_MAPAS = ORDEN_POR_IDIOMA.es
export const mapaPorDefecto = l => (ORDEN_POR_IDIOMA[l] ?? ORDEN_MAPAS)[0]
export const siguienteMapa = (m, l = 'es') => { const o = ORDEN_POR_IDIOMA[l] ?? ORDEN_MAPAS; return o[(o.indexOf(m) + 1) % o.length] }
export const NUM_PROVINCIAS = { '01': 8, '02': 3, '03': 1, '04': 1, '05': 2, '06': 1, '07': 9, '08': 5, '09': 4, '10': 3, '11': 2, '12': 4, '13': 1, '14': 1, '15': 1, '16': 3, '17': 1 }

export const esPieza = (mapa, p) => !DECORADO[mapa].has(p.id)
export const nombrePieza = (mapa, p, l) => tx(MAPAS[mapa].nombre(p), l)
// En catalán las comarques llevan artículo en la frase: «On és l'Alta
// Ribagorça?», «Col·loca les Garrigues». Osona va sin artículo.
const ART_CA = {
  la: ['Cerdanya', 'Conca de Barberà', 'Garrotxa', 'Noguera', "Ribera d'Ebre", 'Segarra', 'Selva', 'Terra Alta', "Val d'Aran"],
  les: ['Garrigues'], cap: ['Osona'],
}
export function ambArticle(nombre) {
  if (ART_CA.cap.includes(nombre)) return nombre
  if (ART_CA.les.includes(nombre)) return `les ${nombre}`
  if (/^[AEIOUÀÈÉÍÒÓÚaeiou]/.test(nombre)) return `l'${nombre}`
  return `${ART_CA.la.includes(nombre) ? 'la' : 'el'} ${nombre}`
}
// El nombre tal como va dentro de una frase
export const nombreEnFrase = (mapa, p, l) => (mapa === 'comarques' && l === 'ca' ? ambArticle(p.nombre) : nombrePieza(mapa, p, l))
export const datoPieza = (mapa, p, l) => tx(MAPAS[mapa].dato(p), l)

// ── Rondas de pintar ───────────────────────────────────────────────────────
// Solo conjuntos indiscutibles. Comarques: vegueries (salen del mapa del ICGC,
// test). Provincias: comunidades con más de una provincia. Comunidades: datos
// fijos de frontera y costa (sin Ceuta ni Melilla, que no son pieza).
const HECHOS_CCAA = [
  { id: 'portugal', ids: ['12', '07', '11', '01'], t: T('Pinta las comunidades que limitan con Portugal', 'Colour the regions that border Portugal', 'Pinta les comunitats que limiten amb Portugal') },
  { id: 'francia', ids: ['09', '02', '15', '16'], t: T('Pinta las comunidades que limitan con Francia', 'Colour the regions that border France', 'Pinta les comunitats que limiten amb França') },
  { id: 'uniprovinciales', ids: ['03', '06', '17', '15', '13', '14', '04'], t: T('Pinta las comunidades uniprovinciales (una sola provincia)', 'Colour the regions made up of a single province', 'Pinta les comunitats uniprovincials (una sola província)') },
  { id: 'cantabrico', ids: ['12', '03', '06', '16'], t: T('Pinta las comunidades con costa en el mar Cantábrico', 'Colour the regions with a coast on the Bay of Biscay (Cantabrian Sea)', 'Pinta les comunitats amb costa al mar Cantàbric') },
  { id: 'mediterraneo', ids: ['09', '10', '14', '01', '04'], t: T('Pinta las comunidades con costa en el Mediterráneo', 'Colour the regions with a Mediterranean coast', 'Pinta les comunitats amb costa a la Mediterrània') },
  { id: 'sin-costa', ids: ['02', '07', '08', '11', '13', '15', '17'], t: T('Pinta las comunidades que no tienen costa', 'Colour the regions with no coastline', 'Pinta les comunitats que no tenen costa') },
]
export const HECHOS_COMUNIDADES = HECHOS_CCAA

// EE. UU.: divisiones del Census de tamaño razonable y la frontera con México.
const HECHOS_EEUU = [
  { id: 'mexico', ids: ['06', '04', '35', '48'], t: T('Pinta los estados que limitan con México', 'Colour the states that border Mexico', 'Pinta els estats que limiten amb Mèxic') },
  ...['nueva-inglaterra', 'atlantico-medio', 'montana', 'pacifico', 'centro-sureste', 'centro-suroeste'].map(g => ({
    id: g, grupo: g,
    t: T(`Pinta los estados de la división ${DIVISION[g].es}`, `Colour the states in the ${DIVISION[g].en} division`, `Pinta els estats de la divisió ${DIVISION[g].ca}`),
  })),
]

export function opcionesPinta(mapa, piezas) {
  if (mapa === 'comunidades') return HECHOS_CCAA.map(h => ({ clave: h.id, ids: h.ids, t: h.t }))
  if (mapa === 'estados-unidos') {
    return HECHOS_EEUU.map(h => ({ clave: h.id, t: h.t, ids: h.ids ?? piezas.filter(p => p.grupo === h.grupo && esPieza(mapa, p)).map(p => p.id) }))
  }
  const por = {}
  for (const p of piezas.filter(p => esPieza(mapa, p))) (por[p.grupo] ??= []).push(p.id)
  return Object.entries(por).filter(([, ids]) => ids.length >= 2).map(([g, ids]) => {
    const n = MAPAS[mapa].grupo(g)
    return {
      clave: g, ids,
      t: mapa === 'comarques'
        ? T(`Pinta las comarcas de la veguería de ${n.es}`, `Colour the comarques of the ${n.en} vegueria`, `Pinta les comarques de la vegueria de ${n.ca}`)
        : T(`Pinta las provincias de ${n.es}`, `Colour the provinces of ${n.en}`, `Pinta les províncies de ${n.ca}`),
    }
  })
}

export function genPinta(mapa, piezas, { rand = Math.random, evitar = [] } = {}) {
  const ops = opcionesPinta(mapa, piezas)
  const libres = ops.filter(o => !evitar.includes(o.clave))
  const o = (libres.length ? libres : ops)[Math.floor(rand() * (libres.length ? libres : ops).length)]
  return { tipo: 'pinta', clave: o.clave, ids: [...o.ids].sort(), t: o.t }
}
export const esCorrectaPinta = (ronda, sel) => [...sel].sort().join() === ronda.ids.join()

// ── Puzle ──────────────────────────────────────────────────────────────────
// ¿La pieza soltada en (x, y) está en su sitio? Vale si el punto cae dentro de
// la pieza (lo mira la página con isPointInFill) o cerca de su centro: así no
// se castiga soltar una comarca larga y estrecha medio dedo más allá.
export function tolerancia(p, nivel) {
  const base = Math.max(16, 0.45 * Math.sqrt(p.area))
  return nivel === 'facil' ? base * 1.35 : nivel === 'dificil' ? base * 0.8 : base
}
export const cercaDeSuSitio = (p, x, y, nivel) => Math.hypot(x - p.cx, y - p.cy) <= tolerancia(p, nivel)

// Orden de las piezas: en fácil primero las grandes (más fáciles de reconocer
// y de colocar), con algo de azar; en los demás, al azar.
export function ordenPiezas(mapa, piezas, nivel, rand = Math.random) {
  const ids = piezas.filter(p => esPieza(mapa, p)).map(p => ({ id: p.id, k: nivel === 'facil' ? -p.area * (0.6 + rand() * 0.8) : rand() }))
  return ids.sort((a, b) => a.k - b.k).map(x => x.id)
}

// Cada cuántas rondas toca una de pintar (nunca dos seguidas)
export const tocaPintar = (n, rand = Math.random) => n > 0 && n % 4 === 3 && rand() < 0.9

// Colores por grupo (vegueria/comunidad) para que el mapa se lea al llenarse
const PALETA = ['#22C55E', '#38BDF8', '#F59E0B', '#A78BFA', '#F472B6', '#2DD4BF', '#FB923C', '#84CC16', '#60A5FA', '#E879F9', '#FACC15', '#34D399', '#F87171', '#93C5FD', '#FDBA74', '#C4B5FD', '#5EEAD4', '#FCA5A5']
export function colorDe(mapa, p, piezas) {
  const claves = mapa === 'comunidades' ? piezas.map(x => x.id) : [...new Set(piezas.map(x => x.grupo))].sort()
  const i = claves.indexOf(mapa === 'comunidades' ? p.id : p.grupo)
  return PALETA[(i < 0 ? 0 : i) % PALETA.length]
}

// ── Examen (MechanicExam): las mismas rondas, una a una, sin mapa que se llena
export function genRondaExamen(mapa, piezas, nivel, rand = Math.random) {
  if (rand() < 0.25) return genPinta(mapa, piezas, { rand })
  const jug = piezas.filter(p => esPieza(mapa, p))
  return { tipo: 'puzle', id: jug[Math.floor(rand() * jug.length)].id }
}

// Pregunta para los datos estructurados (Google): ¿a qué grupo pertenece?
export function schemaPregunta(mapa, piezas, r, l) {
  if (r.tipo !== 'puzle' || mapa === 'comunidades') return null
  const p = piezas.find(x => x.id === r.id)
  const grupos = [...new Set(piezas.filter(x => esPieza(mapa, x)).map(x => x.grupo))]
  const nombreG = g => tx(MAPAS[mapa].grupo(g), l)
  const malas = grupos.filter(g => g !== p.grupo).slice(0, 3).map(nombreG)
  const n = nombrePieza(mapa, p, l)
  const question = mapa === 'comarques'
    ? tx(T(`¿En qué veguería está la comarca de ${n}?`, `Which vegueria is the comarque of ${n} in?`, `A quina vegueria és ${ambArticle(p.nombre)}?`), l)
    : mapa === 'provincias'
      ? tx(T(`¿En qué comunidad autónoma está la provincia de ${n}?`, `Which region of Spain is the province of ${n} in?`, `A quina comunitat autònoma és la província de ${n}?`), l)
      : tx(T(`¿En qué división del Census está ${n}?`, `Which Census division is ${n} in?`, `A quina divisió del Census és ${n}?`), l)
  return { question, correctAnswer: nombreG(p.grupo), wrongAnswers: malas }
}
