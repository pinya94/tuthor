// Misiones de El Tiempo 2.0 (4-dic-2026). Todo sale de lib/meteo.js: lo que
// se dibuja es lo que se corrige. Las de siempre (tarjeta de previsión y
// gráfica por horas, lib/elTiempo.js) siguen; el radar, el mapa y las isobaras
// se rehacen sobre el mapa real, y se suman misiones nuevas:
//
//   tormenta   Persigue la tormenta: rastro de radar (hace 2 h, hace 1 h, ahora);
//              ¿qué ciudad se mojará después? (sin cuentas de kilómetros)
//   presenta   Presenta el tiempo: coloca cada símbolo en su ciudad según el parte
//   mapa       el mapa del tiempo de siempre (playa, paraguas, nieve…)
//   alertas    Activa las alertas: pinta cada provincia de verde/amarillo/naranja/rojo
//   viento     ¿Dónde sopla más? (isobaras juntas = más viento)
//   direccion  Predice el viento: gira la flecha hacia donde sopla
//   dibuja     Dibuja la isobara: toca los puntos que tienen esa presión
//   excursion  Organiza una excursión: elige ciudad y hora con la previsión
//   compara    Compara mapas: hoy y mañana, ¿dónde cambia más la temperatura?
//   frente     El frente frío: ¿por qué ciudades ha pasado ya? (los triángulos)
import { genRonda as genRondaClasica, esCorrecta as esCorrectaClasica, respuestaBuena as buenaClasica } from './elTiempo'
import { genMapa } from './elTiempoMapas'
import {
  CIUDADES, ciudad, proyecta, KM_PX, VISTA, genCampo, viento, presion, RUMBOS, rumboDe,
  genTormenta, lluvia, nivelLluvia, entre, elige, baraja,
} from './meteo'

const T = (es, en, ca) => ({ es, en, ca })
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

export const MECANICAS = {
  facil: ['simple', 'mapa', 'presenta', 'tormenta', 'excursion'],
  medio: ['horas', 'mapa', 'presenta', 'tormenta', 'viento', 'alertas', 'excursion', 'compara'],
  dificil: ['horas', 'tormenta', 'direccion', 'dibuja', 'alertas', 'frente', 'compara', 'viento'],
}
export const nuevaBolsaMeteo = () => ({ mecs: [], ultima: null })
function saca(b, nivel, rand) {
  if (!b.mecs.length) {
    b.mecs = baraja(rand, MECANICAS[nivel] ?? MECANICAS.facil)
    if (b.mecs.length > 1 && b.mecs[0] === b.ultima) b.mecs.push(b.mecs.shift())
  }
  const m = b.mecs.shift(); b.ultima = m; return m
}

// ── Persigue la tormenta ────────────────────────────────────────────────
const DIR_TORMENTA = { este: [1, 0], noreste: [0.71, -0.71], sureste: [0.71, 0.71], norte: [0, -1] }
export const NOMBRE_RUMBO = {
  este: T('el este', 'the east', 'l’est'), oeste: T('el oeste', 'the west', 'l’oest'), norte: T('el norte', 'the north', 'el nord'), sur: T('el sur', 'the south', 'el sud'),
  noreste: T('el noreste', 'the north-east', 'el nord-est'), noroeste: T('el noroeste', 'the north-west', 'el nord-oest'), sureste: T('el sureste', 'the south-east', 'el sud-est'), suroeste: T('el suroeste', 'the south-west', 'el sud-oest'),
}
// Se lee el rastro (hace 2 h → hace 1 h → ahora) y se toca la siguiente
// ciudad en su camino: es saber que la tormenta sigue avanzando en la misma
// dirección, arrastrada por el viento, no calcular kilómetros (decisión del
// usuario, 4-dic: «es matemático, no es de esto»).
function genPersigue(rand, nivel) {
  for (let k = 0; k < 500; k++) {
    const dir = elige(rand, Object.keys(DIR_TORMENTA))
    const kmh = elige(rand, [50, 60, 70])
    const pxh = kmh / KM_PX
    const [ux, uy] = DIR_TORMENTA[dir]
    const v = [ux * pxh, uy * pxh]
    const ahora = [entre(rand, 200, 700), entre(rand, 60, 520)]
    const atras = [ahora[0] - 2 * v[0], ahora[1] - 2 * v[1]]
    if (atras[0] < VISTA.x + 30 || atras[1] < VISTA.y + 30 || atras[1] > VISTA.y + VISTA.h - 30) continue
    // Ninguna ciudad mojada ya: la pregunta es cuál será la SIGUIENTE
    const tormenta = genTormenta(rand, ahora)
    if (CIUDADES.some(c => nivelLluvia(lluvia(tormenta, c.xy[0], c.xy[1])) > 0)) continue
    const pos = CIUDADES.map(c => {
      const dx = c.xy[0] - ahora[0], dy = c.xy[1] - ahora[1]
      // lejos: fuera de la mancha de ahora y del rastro (si no, parece que ya llueve allí)
      const lejos = [0, 1, 2].every(k => Math.hypot(c.xy[0] - (ahora[0] - v[0] * k), c.xy[1] - (ahora[1] - v[1] * k)) > 62)
      return { id: c.id, a: dx * ux + dy * uy, d: Math.abs(dx * uy - dy * ux), r: Math.hypot(dx, dy), lejos }
    }).filter(p => p.lejos)
    const camino = pos.filter(p => p.a > 70 && p.d < 40).sort((p, q) => p.a - q.a)
    if (!camino.length || (camino[1] && camino[1].a - camino[0].a < 45)) continue
    // Distractores: ciudades cercanas que la tormenta deja atrás o que quedan a un lado
    const otras = baraja(rand, pos.filter(p => p.r < 330 && (p.a < -15 || p.d > (nivel === 'dificil' ? 70 : 95))))
    if (otras.length < 3) continue
    const candidatas = baraja(rand, [camino[0].id, ...otras.slice(0, 3).map(p => p.id)])
    return { tipo: 'tormenta', datos: { tormenta, v: [Math.round(v[0] * 10) / 10, Math.round(v[1] * 10) / 10], dir, kmh, candidatas }, bueno: camino[0].id }
  }
  throw new Error('genPersigue')
}

// ── Presenta el tiempo ──────────────────────────────────────────────────
const ESTACION = {
  invierno: { base: { norte: 10, meseta: 6, este: 14, sur: 15 }, cielos: ['sol', 'solNube', 'nube', 'lluvia', 'nieve'] },
  primavera: { base: { norte: 16, meseta: 19, este: 21, sur: 24 }, cielos: ['sol', 'solNube', 'nube', 'lluvia', 'tormenta'] },
  verano: { base: { norte: 24, meseta: 34, este: 30, sur: 35 }, cielos: ['sol', 'solNube', 'nube', 'tormenta'] },
}
export const NOMBRE_CIELO = {
  sol: T('soleado', 'sunny', 'assolellat'), solNube: T('sol y nubes', 'sun and clouds', 'sol i núvols'), nube: T('nublado', 'cloudy', 'ennuvolat'),
  lluvia: T('lluvia', 'rain', 'pluja'), tormenta: T('tormenta', 'thunderstorm', 'tempesta'), nieve: T('nieve', 'snow', 'neu'),
}
function genPresenta(rand) {
  const estacion = elige(rand, Object.keys(ESTACION))
  const E = ESTACION[estacion]
  for (;;) {
    const ciudades = baraja(rand, CIUDADES).slice(0, 4)
    const cielos = baraja(rand, E.cielos).slice(0, 4)
    // la nieve, solo en el interior
    if (ciudades.some((c, i) => cielos[i] === 'nieve' && c.zona !== 'meseta')) continue
    const parte = ciudades.map((c, i) => ({ id: c.id, cielo: cielos[i], temp: cielos[i] === 'nieve' ? entre(rand, -3, 1) : E.base[c.zona] + c.dt + entre(rand, -3, 3) - (['lluvia', 'tormenta'].includes(cielos[i]) ? 2 : 0) }))
    return { tipo: 'presenta', datos: { estacion, parte } }
  }
}

// ── Alertas ─────────────────────────────────────────────────────────────
// Umbrales simplificados (los de AEMET cambian por zona): se enseñan en la
// leyenda y la corrección usa exactamente esos.
export const ALERTAS = {
  lluvia: { umbrales: [40, 80, 120], unidad: 'mm', nombre: T('Lluvia en 12 horas', 'Rain in 12 hours', 'Pluja en 12 hores'), max: 170 },
  viento: { umbrales: [70, 90, 120], unidad: 'km/h', nombre: T('Rachas de viento', 'Wind gusts', 'Ratxes de vent'), max: 150 },
  calor: { umbrales: [36, 39, 42], unidad: '°C', nombre: T('Temperatura máxima', 'Maximum temperature', 'Temperatura màxima'), max: 45 },
}
export const NIVELES_AVISO = ['verde', 'amarillo', 'naranja', 'rojo']
export const nivelAviso = (fen, v) => ALERTAS[fen].umbrales.filter(u => v >= u).length
function genAlertas(rand) {
  const fen = elige(rand, Object.keys(ALERTAS))
  const A = ALERTAS[fen]
  for (;;) {
    const cs = baraja(rand, CIUDADES).slice(0, 6)
    const valores = cs.map(() => {
      for (;;) {
        const v = fen === 'calor' ? entre(rand, 31, 44) : entre(rand, fen === 'lluvia' ? 5 : 30, A.max)
        if (A.umbrales.every(u => Math.abs(v - u) >= (fen === 'calor' ? 1 : 4))) return v
      }
    })
    const niveles = valores.map(v => nivelAviso(fen, v))
    if (new Set(niveles).size < 3) continue
    return { tipo: 'alertas', datos: { fen, provincias: cs.map((c, i) => ({ id: c.prov, ciudad: c.id, valor: valores[i] })) } }
  }
}

// ── Isobaras: viento y dirección ────────────────────────────────────────
function genViento(rand) {
  for (;;) {
    const campo = genCampo(rand, { borrascas: 1, anticiclones: elige(rand, [1, 2]) })
    const cs = baraja(rand, CIUDADES).slice(0, 3)
    const v = cs.map(c => viento(campo, ...c.xy).kmh)
    const orden = [...v].sort((a, b) => b - a)
    if (orden[0] < 30 || orden[0] < orden[1] * 1.4) continue
    return { tipo: 'viento', datos: { campo, ciudades: cs.map(c => c.id), kmh: v }, bueno: cs[v.indexOf(orden[0])].id }
  }
}
function genDireccion(rand) {
  for (;;) {
    const campo = genCampo(rand, { borrascas: elige(rand, [1, 2]), anticiclones: 1 })
    const c = elige(rand, CIUDADES)
    const w = viento(campo, ...c.xy)
    // Cerca de una borrasca o de un anticiclón, donde la regla del giro se aplica clara
    const cerca = Math.min(...campo.centros.map(z => dist([z.x, z.y], c.xy)))
    if (w.kmh < 25 || cerca > 260) continue
    // Si cae casi a medio camino entre dos rumbos, valen los dos
    const f = ((w.ang / (Math.PI / 4)) % 8 + 8) % 8
    const frac = f - Math.floor(f)
    const validos = [rumboDe(w.ang)]
    if (frac > 0.38 && frac < 0.62) {
      const otro = RUMBOS[frac < 0.5 ? (Math.floor(f) + 1) % 8 : Math.floor(f) % 8]
      if (!validos.includes(otro)) validos.push(otro)
    }
    return { tipo: 'direccion', datos: { campo, ciudad: c.id, kmh: w.kmh, ang: w.ang }, validos }
  }
}

// ── Dibuja la isobara ───────────────────────────────────────────────────
function genDibuja(rand) {
  for (let k = 0; k < 100; k++) {
    const campo = genCampo(rand, { borrascas: 1, anticiclones: 1 })
    const muestras = []
    for (let i = 0; i < 1500; i++) {
      const x = VISTA.x + 30 + rand() * (VISTA.w - 60), y = VISTA.y + 30 + rand() * (VISTA.h - 60)
      muestras.push([Math.round(x), Math.round(y), presion(campo, x, y)])
    }
    const niveles = [...new Set(muestras.map(m => Math.round(m[2] / 4) * 4))]
    const nivel = elige(rand, niveles)
    const lejos = (p, lista) => lista.every(q => dist(p, q) > 70)
    const en = []
    for (const m of baraja(rand, muestras)) if (Math.abs(m[2] - nivel) < 0.35 && lejos(m, en)) en.push(m)
    if (en.length < 4) continue
    const buenos = en.slice(0, entre(rand, 4, 5))
    const otros = []
    for (const m of baraja(rand, muestras)) if (Math.abs(m[2] - nivel) >= 3 && lejos(m, [...buenos, ...otros])) otros.push(m)
    if (otros.length < 5) continue
    const puntos = baraja(rand, [...buenos.map(m => ({ x: m[0], y: m[1], p: nivel, en: true })), ...otros.slice(0, 6).map(m => ({ x: m[0], y: m[1], p: Math.round(m[2]), en: false }))])
      .map((p, i) => ({ ...p, id: i }))
    return { tipo: 'dibuja', datos: { campo, nivel, puntos } }
  }
  throw new Error('genDibuja')
}

// ── Excursión ───────────────────────────────────────────────────────────
export const FRANJAS = [9, 12, 15, 18]
export const REGLAS_EXCURSION = { lluviaMax: 30, vientoMax: 30, tMin: 15, tMax: 28 }
const vale = f => f.lluvia < REGLAS_EXCURSION.lluviaMax && f.viento < REGLAS_EXCURSION.vientoMax && f.temp >= REGLAS_EXCURSION.tMin && f.temp <= REGLAS_EXCURSION.tMax
function genExcursion(rand) {
  for (;;) {
    const cs = baraja(rand, CIUDADES).slice(0, 3)
    const tabla = cs.map(() => {
      const base = entre(rand, 8, 30)
      return FRANJAS.map((h, i) => {
        const temp = base + [0, 4, 6, 3][i] + entre(rand, -1, 1)
        const lluvia = elige(rand, [0, 10, 20, 40, 60, 80])
        const viento = elige(rand, [5, 10, 15, 20, 35, 45])
        return { temp, lluvia, viento }
      })
    })
    const buenas = []
    tabla.forEach((fila, i) => fila.forEach((f, j) => { if (vale(f)) buenas.push(`${i}:${j}`) }))
    if (buenas.length !== 1) continue
    // Cada casilla mala falla por algo concreto y hay casi-aciertos
    return { tipo: 'excursion', datos: { ciudades: cs.map(c => c.id), tabla }, bueno: buenas[0] }
  }
}

// ── Compara mapas (hoy y mañana) ────────────────────────────────────────
function genCompara(rand) {
  const estacion = elige(rand, Object.keys(ESTACION))
  for (;;) {
    const cs = baraja(rand, CIUDADES).slice(0, 7)
    const hoy = cs.map(c => ESTACION[estacion].base[c.zona] + c.dt + entre(rand, -3, 3))
    const sentido = elige(rand, ['baja', 'sube'])
    const cambio = cs.map(() => entre(rand, -6, 6))
    const manana = hoy.map((t, i) => t + cambio[i])
    const orden = [...cambio].sort((a, b) => (sentido === 'baja' ? a - b : b - a))
    const mejor = orden[0]
    if (sentido === 'baja' ? mejor > -3 : mejor < 3) continue
    if (Math.abs(orden[0] - orden[1]) < 2) continue
    return { tipo: 'compara', datos: { estacion, ciudades: cs.map(c => c.id), hoy, manana, sentido }, bueno: cs[cambio.indexOf(mejor)].id }
  }
}

// ── Frente frío ─────────────────────────────────────────────────────────
// Los triángulos del frente apuntan hacia donde avanza; detrás queda el aire
// frío. Se tocan las ciudades por las que YA ha pasado (sin cuentas).
function genFrente(rand) {
  for (;;) {
    const ang = rand() * 0.9 + 0.25 // avance hacia el este/sureste (rad, y hacia abajo)
    const n = [Math.cos(ang), Math.sin(ang)]
    const p0 = [entre(rand, 300, 560), entre(rand, 160, 420)]
    const lado = c => (c.xy[0] - p0[0]) * n[0] + (c.xy[1] - p0[1]) * n[1]
    if (CIUDADES.some(c => Math.abs(lado(c)) < 18)) continue
    const detras = CIUDADES.filter(c => lado(c) < 0).map(c => c.id)
    const delante = CIUDADES.filter(c => lado(c) > 0).map(c => c.id)
    if (detras.length < 3 || delante.length < 3) continue
    // Temperaturas para la corrección: detrás, unos grados menos
    const temps = Object.fromEntries(CIUDADES.map(c => [c.id, (lado(c) < 0 ? entre(rand, 6, 11) : entre(rand, 15, 20)) + c.dt]))
    return { tipo: 'frente', datos: { p0, n, detras, temps } }
  }
}

// ── Generador ───────────────────────────────────────────────────────────
let seq = 0
export function genMisionMeteo(nivel = 'facil', { rand = Math.random, bolsa = null, tipo = null } = {}) {
  const b = bolsa ?? nuevaBolsaMeteo()
  const m = tipo ?? saca(b, nivel, rand)
  let r
  if (m === 'simple' || m === 'horas') r = genRondaClasica(nivel, { rand, tipo: m })
  else if (m === 'mapa') r = { ...genMapa(rand), nivel }
  else r = { tormenta: genPersigue, presenta: genPresenta, alertas: genAlertas, viento: genViento, direccion: genDireccion, dibuja: genDibuja, excursion: genExcursion, compara: genCompara, frente: genFrente }[m](rand, nivel)
  return { ...r, nivel, uid: ++seq }
}
// El examen pide sus rondas seguidas
const bolsasExamen = {}
export const genRound = difficulty => genMisionMeteo(difficulty, { bolsa: (bolsasExamen[difficulty] ??= nuevaBolsaMeteo()) })

// ── Corrección ──────────────────────────────────────────────────────────
const mismoConjunto = (a, b) => Array.isArray(a) && a.length === b.length && b.every(x => a.includes(x))
export function esCorrectaMeteo(r, x) {
  if (x == null) return false
  switch (r.tipo) {
    case 'simple': case 'horas': case 'mapa': return esCorrectaClasica(r, x)
    case 'tormenta': return x === r.bueno
    case 'presenta': return r.datos.parte.every(p => x[p.id] === p.cielo)
    case 'alertas': return r.datos.provincias.every(p => (x[p.id] ?? 0) === nivelAviso(r.datos.fen, p.valor))
    case 'viento': return x === r.bueno
    case 'direccion': return r.validos.includes(x)
    case 'dibuja': return mismoConjunto(x, r.datos.puntos.filter(p => p.en).map(p => p.id))
    case 'excursion': return x === r.bueno
    case 'compara': return x === r.bueno
    case 'frente': return mismoConjunto(x, r.datos.detras)
    default: return false
  }
}
// La respuesta buena (para los tests y el schema)
export function respuestaBuenaMeteo(r) {
  switch (r.tipo) {
    case 'simple': case 'horas': case 'mapa': return buenaClasica(r)
    case 'presenta': return Object.fromEntries(r.datos.parte.map(p => [p.id, p.cielo]))
    case 'alertas': return Object.fromEntries(r.datos.provincias.map(p => [p.id, nivelAviso(r.datos.fen, p.valor)]))
    case 'direccion': return r.validos[0]
    case 'dibuja': return r.datos.puntos.filter(p => p.en).map(p => p.id)
    case 'frente': return r.datos.detras
    default: return r.bueno
  }
}

// ── Textos ──────────────────────────────────────────────────────────────
const s = (l, o) => o[l] ?? o.es
const nom = id => ciudad(id)?.nombre ?? id
export function enunciadoMeteo(r, l) {
  switch (r.tipo) {
    case 'tormenta': return s(l, T('Persigue la tormenta: mira por dónde ha venido. ¿Qué ciudad se mojará después?', 'Chase the storm: see where it has come from. Which city will get wet next?', 'Persegueix la tempesta: mira per on ha vingut. Quina ciutat es mullarà després?'))
    case 'presenta': return s(l, T('Presenta el tiempo: pon cada símbolo en su ciudad según el parte', 'Present the weather: put each symbol on its city using the report', 'Presenta el temps: posa cada símbol a la seva ciutat segons el parte'))
    case 'alertas': return s(l, T(`Activa las alertas: ${ALERTAS[r.datos.fen].nombre.es.toLowerCase()}. Toca cada provincia hasta su color.`, `Issue the warnings: ${ALERTAS[r.datos.fen].nombre.en.toLowerCase()}. Tap each province until it shows its colour.`, `Activa els avisos: ${ALERTAS[r.datos.fen].nombre.ca.toLowerCase()}. Toca cada província fins al seu color.`))
    case 'viento': return s(l, T('¿En qué ciudad soplará más el viento?', 'In which city will the wind blow hardest?', 'A quina ciutat bufarà més el vent?'))
    case 'direccion': return s(l, T(`Predice el viento: gira la flecha hacia donde sopla en ${nom(r.datos.ciudad)}`, `Predict the wind: turn the arrow to where it blows in ${nom(r.datos.ciudad)}`, `Prediu el vent: gira la fletxa cap on bufa a ${nom(r.datos.ciudad)}`))
    case 'dibuja': return s(l, T(`Dibuja la isobara de ${r.datos.nivel} hPa: toca los puntos que tienen esa presión`, `Draw the ${r.datos.nivel} hPa isobar: tap the points with that pressure`, `Dibuixa la isòbara de ${r.datos.nivel} hPa: toca els punts que tenen aquesta pressió`))
    case 'excursion': return s(l, T('Organiza la excursión: toca la ciudad y la hora que cumplen las tres reglas', 'Plan the trip: tap the city and time that meet all three rules', 'Organitza l’excursió: toca la ciutat i l’hora que compleixen les tres regles'))
    case 'compara': return r.datos.sentido === 'baja'
      ? s(l, T('Compara los mapas: ¿dónde bajará más la temperatura de hoy a mañana?', 'Compare the maps: where will the temperature drop most from today to tomorrow?', 'Compara els mapes: on baixarà més la temperatura d’avui a demà?'))
      : s(l, T('Compara los mapas: ¿dónde subirá más la temperatura de hoy a mañana?', 'Compare the maps: where will the temperature rise most from today to tomorrow?', 'Compara els mapes: on pujarà més la temperatura d’avui a demà?'))
    case 'frente': return s(l, T('Un frente frío cruza la Península. Toca las ciudades por las que YA ha pasado', 'A cold front is crossing the peninsula. Tap the cities it has ALREADY passed', 'Un front fred travessa la Península. Toca les ciutats per on JA ha passat'))
    default: return ''
  }
}

export function explicacionMeteo(r, l) {
  switch (r.tipo) {
    case 'tormenta': {
      const { kmh, dir } = r.datos
      return s(l, T(`La tormenta avanza hacia ${NOMBRE_RUMBO[dir].es} (unos ${kmh} km/h), arrastrada por el viento, y sigue en la misma dirección mientras no cambie el viento: la siguiente ciudad en su camino es ${nom(r.bueno)}. En la Península la mayoría de las borrascas llegan del Atlántico, por el oeste.`,
        `The storm is moving towards ${NOMBRE_RUMBO[dir].en} (about ${kmh} km/h), carried by the wind, and keeps the same direction as long as the wind does: the next city in its path is ${nom(r.bueno)}. Most depressions reach the Iberian Peninsula from the Atlantic, from the west.`,
        `La tempesta avança cap a ${NOMBRE_RUMBO[dir].ca} (uns ${kmh} km/h), arrossegada pel vent, i segueix en la mateixa direcció mentre el vent no canviï: la següent ciutat en el seu camí és ${nom(r.bueno)}. A la Península la majoria de borrasques arriben de l’Atlàntic, per l’oest.`))
    }
    case 'presenta': return r.datos.parte.map(p => `${nom(p.id)}: ${s(l, NOMBRE_CIELO[p.cielo])}, ${p.temp} °C`).join(' · ')
    case 'alertas': {
      const A = ALERTAS[r.datos.fen]
      const [a, n, ro] = A.umbrales
      return s(l, T(`Amarillo desde ${a} ${A.unidad}, naranja desde ${n} y rojo desde ${ro}. AEMET usa umbrales distintos según la zona; aquí, los de la leyenda.`,
        `Yellow from ${a} ${A.unidad}, orange from ${n} and red from ${ro}. AEMET uses different thresholds for each area; here, the ones in the key.`,
        `Groc des de ${a} ${A.unidad}, taronja des de ${n} i vermell des de ${ro}. L’AEMET fa servir llindars diferents segons la zona; aquí, els de la llegenda.`))
    }
    case 'viento': {
      const v = r.datos.ciudades.map((id, i) => `${nom(id)} ${r.datos.kmh[i]} km/h`).join(', ')
      return s(l, T(`Cuanto más juntas están las isobaras, más fuerte sopla el viento. ${v}.`, `The closer together the isobars, the stronger the wind. ${v}.`, `Com més juntes són les isòbares, més fort bufa el vent. ${v}.`))
    }
    case 'direccion': return s(l, T(`En el hemisferio norte el viento rodea la borrasca (B) en sentido contrario a las agujas del reloj y el anticiclón (A) en el sentido de las agujas, casi paralelo a las isobaras. En ${nom(r.datos.ciudad)} sopla hacia ${NOMBRE_RUMBO[r.validos[0]].es} a unos ${r.datos.kmh} km/h.`,
      `In the northern hemisphere the wind circles a low (L) anticlockwise and a high (H) clockwise, almost parallel to the isobars. In ${nom(r.datos.ciudad)} it blows towards ${NOMBRE_RUMBO[r.validos[0]].en} at about ${r.datos.kmh} km/h.`,
      `A l’hemisferi nord el vent envolta la borrasca (B) en sentit contrari a les agulles del rellotge i l’anticicló (A) en el sentit de les agulles, gairebé paral·lel a les isòbares. A ${nom(r.datos.ciudad)} bufa cap a ${NOMBRE_RUMBO[r.validos[0]].ca} a uns ${r.datos.kmh} km/h.`))
    case 'dibuja': return s(l, T(`Una isobara une los puntos con la misma presión. Las de ${r.datos.nivel} hPa no se cortan con las demás: van entre las de ${r.datos.nivel - 4} y ${r.datos.nivel + 4}.`,
      `An isobar joins points with the same pressure. The ${r.datos.nivel} hPa line never crosses the others: it runs between ${r.datos.nivel - 4} and ${r.datos.nivel + 4}.`,
      `Una isòbara uneix els punts amb la mateixa pressió. La de ${r.datos.nivel} hPa no es creua amb les altres: va entre les de ${r.datos.nivel - 4} i ${r.datos.nivel + 4}.`))
    case 'excursion': {
      const [i, j] = r.bueno.split(':').map(Number)
      const f = r.datos.tabla[i][j]
      return s(l, T(`${nom(r.datos.ciudades[i])} a las ${FRANJAS[j]}:00: ${f.temp} °C, ${f.lluvia} % de lluvia y viento de ${f.viento} km/h. Es la única que cumple las tres reglas.`,
        `${nom(r.datos.ciudades[i])} at ${FRANJAS[j]}:00: ${f.temp} °C, ${f.lluvia}% chance of rain and a ${f.viento} km/h wind. It is the only one that meets all three rules.`,
        `${nom(r.datos.ciudades[i])} a les ${FRANJAS[j]}:00: ${f.temp} °C, ${f.lluvia} % de pluja i vent de ${f.viento} km/h. És l’única que compleix les tres regles.`))
    }
    case 'compara': {
      const i = r.datos.ciudades.indexOf(r.bueno)
      const d = r.datos.manana[i] - r.datos.hoy[i]
      return s(l, T(`${nom(r.bueno)} pasa de ${r.datos.hoy[i]} °C a ${r.datos.manana[i]} °C: ${d > 0 ? '+' : ''}${d} grados, el cambio mayor. Hay que restar mañana menos hoy en cada ciudad.`,
        `${nom(r.bueno)} goes from ${r.datos.hoy[i]} °C to ${r.datos.manana[i]} °C: ${d > 0 ? '+' : ''}${d} degrees, the biggest change. Subtract today from tomorrow in each city.`,
        `${nom(r.bueno)} passa de ${r.datos.hoy[i]} °C a ${r.datos.manana[i]} °C: ${d > 0 ? '+' : ''}${d} graus, el canvi més gran. Cal restar demà menys avui a cada ciutat.`))
    }
    case 'frente': return s(l, T(`En los mapas, los triángulos del frente frío apuntan hacia donde avanza. Detrás queda el aire frío: al pasar el frente llueve, baja la temperatura y luego se despeja. Ya ha pasado por: ${r.datos.detras.map(nom).join(', ')}.`,
      `On weather maps, the triangles on a cold front point the way it is moving. Behind it is the cold air: as the front passes it rains, the temperature drops and then it clears. It has already passed: ${r.datos.detras.map(nom).join(', ')}.`,
      `Als mapes, els triangles del front fred apunten cap on avança. Al darrere queda l’aire fred: quan passa el front plou, baixa la temperatura i després s’aclareix. Ja ha passat per: ${r.datos.detras.map(nom).join(', ')}.`))
    default: return ''
  }
}

export { proyecta }
