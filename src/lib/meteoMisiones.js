// Misiones de El Tiempo 2.0 (4-dic-2026). Todo sale de lib/meteo.js: lo que
// se dibuja es lo que se corrige. Las de siempre (tarjeta de previsión y
// gráfica por horas, lib/elTiempo.js) siguen; el radar, el mapa y las isobaras
// se rehacen sobre el mapa real, y se suman misiones nuevas:
//
//   tormenta   Persigue la tormenta: tres imágenes de radar (hace 2 h, hace
//              1 h, ahora); arrastra la lluvia a donde estará dentro de N h
//   presenta   Presenta el tiempo: coloca cada símbolo en su ciudad según el parte
//   mapa       el mapa del tiempo de siempre (playa, paraguas, nieve…)
//   alertas    Activa las alertas: pinta cada provincia de verde/amarillo/naranja/rojo
//   viento     ¿Dónde sopla más? (isobaras juntas = más viento)
//   direccion  Predice el viento: gira la flecha hacia donde sopla
//   dibuja     Dibuja la isobara: toca los puntos que tienen esa presión
//   excursion  Organiza una excursión: elige ciudad y hora con la previsión
//   compara    Compara mapas: hoy y mañana, ¿dónde cambia más la temperatura?
//   frente     El frente frío: ¿a qué ciudades llega en 12 horas?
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
function genPersigue(rand, nivel) {
  const horas = nivel === 'facil' ? 3 : nivel === 'medio' ? elige(rand, [3, 4]) : elige(rand, [4, 5])
  for (let k = 0; k < 300; k++) {
    const dir = elige(rand, Object.keys(DIR_TORMENTA))
    const kmh = elige(rand, [40, 50, 60, 70])
    const pxh = kmh / KM_PX
    const [ux, uy] = DIR_TORMENTA[dir]
    const v = [ux * pxh, uy * pxh]
    const destino = elige(rand, CIUDADES).xy
    const ahora = [destino[0] - v[0] * horas, destino[1] - v[1] * horas]
    const atras = [ahora[0] - 2 * v[0], ahora[1] - 2 * v[1]]
    const dentro = p => p[0] > VISTA.x + 40 && p[0] < VISTA.x + VISTA.w - 40 && p[1] > VISTA.y + 40 && p[1] < VISTA.y + VISTA.h - 40
    if (!dentro(ahora) || !dentro(atras)) continue
    const tormenta = genTormenta(rand, ahora)
    const meta = [Math.round(v[0] * horas), Math.round(v[1] * horas)]
    const mojadas = CIUDADES.filter(c => nivelLluvia(lluvia(tormenta, c.xy[0], c.xy[1], meta[0], meta[1])) > 0).map(c => c.id)
    if (!mojadas.length) continue
    return { tipo: 'tormenta', datos: { tormenta, v: [Math.round(v[0] * 10) / 10, Math.round(v[1] * 10) / 10], dir, kmh, horas, meta, mojadas } }
  }
  throw new Error('genPersigue')
}
export const toleranciaTormenta = r => Math.max(20, 0.3 * Math.hypot(...r.datos.meta))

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
    if (w.kmh < 25) continue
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
function genFrente(rand) {
  for (;;) {
    const ang = rand() * 0.9 + 0.25 // dirección de avance, hacia el sureste/este (rad, y abajo)
    const n = [Math.cos(ang), Math.sin(ang)]
    const kmh = elige(rand, [25, 30, 35, 40])
    const D = Math.round((kmh * 12) / KM_PX)
    const p0 = [entre(rand, 150, 300), entre(rand, 80, 220)]
    const lado = c => (c.xy[0] - p0[0]) * n[0] + (c.xy[1] - p0[1]) * n[1]
    const dudosas = CIUDADES.filter(c => Math.abs(lado(c)) < 14 || Math.abs(lado(c) - D) < 14)
    if (dudosas.length) continue
    const llega = CIUDADES.filter(c => lado(c) > 0 && lado(c) <= D).map(c => c.id)
    const delante = CIUDADES.filter(c => lado(c) > 0).length
    if (llega.length < 2 || llega.length > 6 || delante - llega.length < 2) continue
    return { tipo: 'frente', datos: { p0, n, D, kmh, llega } }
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
    case 'tormenta': return Array.isArray(x) && dist(x, r.datos.meta) <= toleranciaTormenta(r)
    case 'presenta': return r.datos.parte.every(p => x[p.id] === p.cielo)
    case 'alertas': return r.datos.provincias.every(p => (x[p.id] ?? 0) === nivelAviso(r.datos.fen, p.valor))
    case 'viento': return x === r.bueno
    case 'direccion': return r.validos.includes(x)
    case 'dibuja': return mismoConjunto(x, r.datos.puntos.filter(p => p.en).map(p => p.id))
    case 'excursion': return x === r.bueno
    case 'compara': return x === r.bueno
    case 'frente': return mismoConjunto(x, r.datos.llega)
    default: return false
  }
}
// La respuesta buena (para los tests y el schema)
export function respuestaBuenaMeteo(r) {
  switch (r.tipo) {
    case 'simple': case 'horas': case 'mapa': return buenaClasica(r)
    case 'tormenta': return r.datos.meta
    case 'presenta': return Object.fromEntries(r.datos.parte.map(p => [p.id, p.cielo]))
    case 'alertas': return Object.fromEntries(r.datos.provincias.map(p => [p.id, nivelAviso(r.datos.fen, p.valor)]))
    case 'direccion': return r.validos[0]
    case 'dibuja': return r.datos.puntos.filter(p => p.en).map(p => p.id)
    case 'frente': return r.datos.llega
    default: return r.bueno
  }
}

// ── Textos ──────────────────────────────────────────────────────────────
const s = (l, o) => o[l] ?? o.es
const nom = id => ciudad(id)?.nombre ?? id
export function enunciadoMeteo(r, l) {
  switch (r.tipo) {
    case 'tormenta': return s(l, T(`Persigue la tormenta: ¿dónde estará dentro de ${r.datos.horas} ${r.datos.horas === 1 ? 'hora' : 'horas'}? Arrástrala.`, `Chase the storm: where will it be in ${r.datos.horas} ${r.datos.horas === 1 ? 'hour' : 'hours'}? Drag it.`, `Persegueix la tempesta: on serà d’aquí a ${r.datos.horas} ${r.datos.horas === 1 ? 'hora' : 'hores'}? Arrossega-la.`))
    case 'presenta': return s(l, T('Presenta el tiempo: pon cada símbolo en su ciudad según el parte', 'Present the weather: put each symbol on its city using the report', 'Presenta el temps: posa cada símbol a la seva ciutat segons el parte'))
    case 'alertas': return s(l, T(`Activa las alertas: ${ALERTAS[r.datos.fen].nombre.es.toLowerCase()}. Toca cada provincia hasta su color.`, `Issue the warnings: ${ALERTAS[r.datos.fen].nombre.en.toLowerCase()}. Tap each province until it shows its colour.`, `Activa els avisos: ${ALERTAS[r.datos.fen].nombre.ca.toLowerCase()}. Toca cada província fins al seu color.`))
    case 'viento': return s(l, T('¿En qué ciudad soplará más el viento?', 'In which city will the wind blow hardest?', 'A quina ciutat bufarà més el vent?'))
    case 'direccion': return s(l, T(`Predice el viento: gira la flecha hacia donde sopla en ${nom(r.datos.ciudad)}`, `Predict the wind: turn the arrow to where it blows in ${nom(r.datos.ciudad)}`, `Prediu el vent: gira la fletxa cap on bufa a ${nom(r.datos.ciudad)}`))
    case 'dibuja': return s(l, T(`Dibuja la isobara de ${r.datos.nivel} hPa: toca los puntos que tienen esa presión`, `Draw the ${r.datos.nivel} hPa isobar: tap the points with that pressure`, `Dibuixa la isòbara de ${r.datos.nivel} hPa: toca els punts que tenen aquesta pressió`))
    case 'excursion': return s(l, T('Organiza la excursión: toca la ciudad y la hora que cumplen las tres reglas', 'Plan the trip: tap the city and time that meet all three rules', 'Organitza l’excursió: toca la ciutat i l’hora que compleixen les tres regles'))
    case 'compara': return r.datos.sentido === 'baja'
      ? s(l, T('Compara los mapas: ¿dónde bajará más la temperatura de hoy a mañana?', 'Compare the maps: where will the temperature drop most from today to tomorrow?', 'Compara els mapes: on baixarà més la temperatura d’avui a demà?'))
      : s(l, T('Compara los mapas: ¿dónde subirá más la temperatura de hoy a mañana?', 'Compare the maps: where will the temperature rise most from today to tomorrow?', 'Compara els mapes: on pujarà més la temperatura d’avui a demà?'))
    case 'frente': return s(l, T(`Llega un frente frío a ${r.datos.kmh} km/h: toca las ciudades por las que habrá pasado dentro de 12 horas`, `A cold front is coming at ${r.datos.kmh} km/h: tap the cities it will have passed in 12 hours`, `Arriba un front fred a ${r.datos.kmh} km/h: toca les ciutats per on haurà passat d’aquí a 12 hores`))
    default: return ''
  }
}

export function explicacionMeteo(r, l) {
  switch (r.tipo) {
    case 'tormenta': {
      const { kmh, horas, dir, mojadas } = r.datos
      const lista = mojadas.map(nom).join(', ')
      return s(l, T(`Va hacia ${NOMBRE_RUMBO[dir].es} a ${kmh} km/h: en ${horas} h recorre ${kmh * horas} km. Mira las tres imágenes: avanza lo mismo cada hora. Lloverá en: ${lista}.`,
        `It is moving towards ${NOMBRE_RUMBO[dir].en} at ${kmh} km/h: in ${horas} h it travels ${kmh * horas} km. Look at the three images: it moves the same each hour. It will rain in: ${lista}.`,
        `Va cap a ${NOMBRE_RUMBO[dir].ca} a ${kmh} km/h: en ${horas} h recorre ${kmh * horas} km. Mira les tres imatges: avança el mateix cada hora. Plourà a: ${lista}.`))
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
    case 'frente': return s(l, T(`A ${r.datos.kmh} km/h, en 12 horas avanza ${r.datos.kmh * 12} km. Tras el frente frío baja la temperatura y suele llover. Llega a: ${r.datos.llega.map(nom).join(', ')}.`,
      `At ${r.datos.kmh} km/h, in 12 hours it moves ${r.datos.kmh * 12} km. Behind a cold front the temperature drops and it often rains. It reaches: ${r.datos.llega.map(nom).join(', ')}.`,
      `A ${r.datos.kmh} km/h, en 12 hores avança ${r.datos.kmh * 12} km. Darrere el front fred baixa la temperatura i sol ploure. Arriba a: ${r.datos.llega.map(nom).join(', ')}.`))
    default: return ''
  }
}

export { proyecta }
