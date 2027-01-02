// ¿Qué hora es? — lógica del juego del reloj analógico. La usan el juego
// (src/pages/RelojHoras.jsx) y el examen (RelojHorasExamen.jsx).
//
// Se da una hora (en digital y en palabras) y el jugador coloca las manecillas
// del reloj. Objetivo: leer y poner la hora, medida del tiempo de Primaria.
//   · Fácil:   en punto y y media (:00, :30).
//   · Medio:   los cuartos (:00, :15, :30, :45).
//   · Difícil: cualquier minuto de 5 en 5.

const DIFS = {
  facil:   { minutos: [0, 30] },
  medio:   { minutos: [0, 15, 30, 45] },
  dificil: { minutos: Array.from({ length: 12 }, (_, i) => i * 5) }, // 0,5,…,55
}

const pick = (arr, rand) => arr[Math.floor(rand() * arr.length)]

export function nuevaHora(difId = 'facil', rand = Math.random) {
  const dif = DIFS[difId] ?? DIFS.facil
  const hora = 1 + Math.floor(rand() * 12)   // 1..12
  const minuto = pick(dif.minutos, rand)
  return { hora, minuto }
}

export function formatoDigital(hora, minuto) {
  return `${hora}:${String(minuto).padStart(2, '0')}`
}

// La hora "siguiente" para las expresiones con "menos / to" (12 → 1).
const siguiente = h => (h === 12 ? 1 : h + 1)

function horaPalabra(h, lang) {
  if (lang === 'en') return `${h}`
  if (h === 1) return lang === 'ca' ? 'la una' : 'la una'
  return lang === 'ca' ? `les ${h}` : `las ${h}`
}

// El sistema tradicional catalán cuenta los cuartos de la hora que VIENE: las
// 3:30 son «dos quarts de quatre». Es el que se enseña en Cataluña; el otro
// («les 3 i mitja») es el de Baleares y la Comunidad Valenciana. Se dan los dos.
const HORAS_CA = ['una', 'dues', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou', 'deu', 'onze', 'dotze']
function quartsCa(hora, minuto) {
  const quarts = Math.floor(minuto / 15)
  if (!quarts) return null
  const cual = ['un quart', 'dos quarts', 'tres quarts'][quarts - 1]
  const resto = { 5: ' i cinc', 10: ' i deu' }[minuto % 15] ?? ''
  const h = HORAS_CA[siguiente(hora) - 1]
  return `${cual}${resto} ${/^[uo]/.test(h) ? 'd’' : 'de '}${h}`
}

// La hora en palabras. El digital se muestra siempre como ancla, así que esto
// refuerza el vocabulario (y cuarto / y media / menos cuarto…).
export function enPalabras(hora, minuto, lang = 'es') {
  const H = horaPalabra(hora, lang)
  const sig = siguiente(hora)
  const Hsig = horaPalabra(sig, lang)
  const resto = 60 - minuto

  if (lang === 'en') {
    if (minuto === 0) return `${H} o'clock`
    if (minuto === 15) return `quarter past ${H}`
    if (minuto === 30) return `half past ${H}`
    if (minuto === 45) return `quarter to ${sig}`
    if (minuto < 30) return `${minuto} past ${H}`
    return `${resto} to ${sig}`
  }
  if (lang === 'ca') {
    if (minuto === 0) return `${H} en punt`
    if (minuto < 15) return `${H} i ${minuto}`
    const internacional = minuto === 15 ? `${H} i quart`
      : minuto === 30 ? `${H} i mitja`
      : minuto === 45 ? `${Hsig} menys quart`
      : minuto < 30 ? `${H} i ${minuto}` : `${Hsig} menys ${resto}`
    return `${quartsCa(hora, minuto)} · ${internacional}`
  }
  // es
  if (minuto === 0) return `${H} en punto`
  if (minuto === 15) return `${H} y cuarto`
  if (minuto === 30) return `${H} y media`
  if (minuto === 45) return `${Hsig} menos cuarto`
  if (minuto < 30) return `${H} y ${minuto}`
  return `${Hsig} menos ${resto}`
}

// Tolerancia (en grados) de la aguja de la HORA: hay que ponerla cerca de su
// sitio realista, pero no clavada al grado. 10° ≈ 20 minutos de arco.
export const MARGEN_HORA = 10

// Ángulo (desde las 12) de la aguja de la HORA para una hora, REALISTA: avanza
// medio grado por minuto, así que a y media queda entre las dos horas. Es lo
// que hay que clavar (con margen): para las 11:20 no vale apuntar al 11 justo.
export function anguloHora({ hora, minuto }) {
  return (((hora % 12) + minuto / 60) * 30 + 360) % 360
}

// ¿La hora puesta coincide con la pedida? El minuto tiene que ser exacto (se
// ajusta de 5 en 5); la aguja de la hora, dentro del margen de su sitio real.
// `puesta` = { minuto, horaAng }.
export function esCorrecta(objetivo, puesta) {
  if (puesta.minuto !== objetivo.minuto) return false
  let d = Math.abs(puesta.horaAng - anguloHora(objetivo)) % 360
  if (d > 180) d = 360 - d
  return d < MARGEN_HORA
}

// Dónde va cada aguja y por qué, para enseñarlo al corregir.
export function explicacion({ hora, minuto }, lang = 'es') {
  const n = minuto / 5 || 12, sig = siguiente(hora)
  const cuenta = minuto ? `: ${n} × 5 = ${minuto}.` : '.'
  if (lang === 'en') {
    const corta = minuto === 0 ? `points exactly to ${hora}` : minuto < 30 ? `is past ${hora}, on its way to ${sig}`
      : minuto === 30 ? `is halfway between ${hora} and ${sig}` : `is closer to ${sig} than to ${hora}`
    return `The long hand (minutes) points to ${n}${cuenta} The short hand (the hour) ${corta}.`
  }
  if (lang === 'ca') {
    // «l’1» i «l’11» s’apostrofen
    const el = k => (k === 1 || k === 11 ? `l’${k}` : `el ${k}`)
    const al = k => (k === 1 || k === 11 ? `a l’${k}` : `al ${k}`)
    const del = k => (k === 1 || k === 11 ? `de l’${k}` : `del ${k}`)
    const corta = minuto === 0 ? `just ${al(hora)}` : minuto < 30 ? `passat ${el(hora)} i camí ${del(sig)}`
      : minuto === 30 ? `a mig camí entre ${el(hora)} i ${el(sig)}` : `més a prop ${del(sig)} que ${del(hora)}`
    return `L’agulla llarga (els minuts) va ${al(n)}${cuenta} La curta (l’hora), ${corta}.`
  }
  const corta = minuto === 0 ? `justo al ${hora}` : minuto < 30 ? `pasado el ${hora} y camino del ${sig}`
    : minuto === 30 ? `a medio camino entre el ${hora} y el ${sig}` : `más cerca del ${sig} que del ${hora}`
  return `La aguja larga (los minutos) va al ${n}${cuenta} La corta (la hora), ${corta}.`
}
