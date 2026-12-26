// ¿Quién es quién? de científicas: se juega preguntando. Hay una científica
// secreta en el tablero; en cada turno salen cuatro preguntas de sí o no y se
// elige una. La gracia está en elegir la que parte el tablero por la mitad: por
// eso en la mano siempre va la mejor, junto a otras que descartan menos. Con la
// respuesta, se tacha a las que no encajan leyendo sus datos.
//
// Solo se ofrecen preguntas que descartan a alguien, y los años de nacimiento
// son todos distintos: siempre se puede llegar a una sola.
import { CIENTIFICAS, CAMPOS, LUGARES, nombreDe } from '../data/cientificas'

const T = (es, en, ca) => ({ es, en, ca })

// `datos`: si las cartas enseñan campo, país y año. En difícil hay que acordarse.
export const NIVELES = {
  facil:   { label: T('Fácil', 'Easy', 'Fàcil'), cartas: 9, datos: true, vale: 80 },
  medio:   { label: T('Medio', 'Medium', 'Mitjà'), cartas: 12, datos: true, vale: 100 },
  dificil: { label: T('Difícil', 'Hard', 'Difícil'), cartas: 12, datos: false, vale: 150 },
}
export const RONDAS = 5
export const POR_PREGUNTA = 10  // también la pista
export const POR_FALLO = 20     // señalar a la que no es
export const POR_RESBALON = 5   // tachar a una que sí encaja, solo en difícil
export const MINIMO = 10

export const valorDe = (nivel, { preguntas = 0, fallos = 0, resbalones = 0 }) =>
  Math.max(MINIMO, NIVELES[nivel].vale - POR_PREGUNTA * preguntas - POR_FALLO * fallos - (NIVELES[nivel].datos ? 0 : POR_RESBALON * resbalones))

const baraja = (a, azar = Math.random) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  return b
}

// Un tablero nuevo con su secreta, que no haya salido todavía (`vistas`)
export function montaRonda(nivel, vistas = [], azar = Math.random) {
  const quedan = CIENTIFICAS.filter(c => !vistas.includes(c.id))
  const secreta = baraja(quedan.length ? quedan : CIENTIFICAS, azar)[0]
  const otras = baraja(CIENTIFICAS.filter(c => c.id !== secreta.id), azar).slice(0, NIVELES[nivel].cartas - 1)
  return { secreta, tablero: baraja([secreta, ...otras], azar) }
}

// ── Preguntas ───────────────────────────────────────────────────────────────
// { tipo: 'europa' | 'pais' | 'ano' | 'campo' | 'nobel', valor? }
export function responde(p, c) {
  switch (p.tipo) {
    case 'europa': return LUGARES[c.pais].europa
    case 'pais': return c.pais === p.valor
    case 'ano': return c.ano < p.valor
    case 'campo': return c.campos.includes(p.valor)
    default: return Boolean(c.nobel)
  }
}

export const claveDe = p => `${p.tipo}:${p.valor ?? ''}`

// Años redondos primero; si no separan a las que quedan, el que haga falta
const REDONDOS = [1900, 1800, 1850, 1700, 1500, 1000, 1880, 1890, 1910, 1915, 1920, 1925, 1930, 1935]
function anosPara(cartas) {
  const anos = cartas.map(c => c.ano).sort((a, b) => a - b)
  const sirve = y => !anos.includes(y) && anos[0] < y && anos[anos.length - 1] > y
  const buenos = REDONDOS.filter(sirve)
  if (buenos.length) return buenos
  const medio = Math.floor(anos.length / 2)
  return anos.length > 1 ? [Math.ceil((anos[medio - 1] + anos[medio]) / 2)].map(y => (y <= anos[medio - 1] ? y + 1 : y)) : []
}

// Todas las que descartan a alguien, de la que mejor reparte a la que peor
export function preguntasUtiles(cartas) {
  const todas = [
    { tipo: 'europa' }, { tipo: 'nobel' },
    ...Object.keys(CAMPOS).map(valor => ({ tipo: 'campo', valor })),
    ...[...new Set(cartas.map(c => c.pais))].map(valor => ({ tipo: 'pais', valor })),
    ...anosPara(cartas).map(valor => ({ tipo: 'ano', valor })),
  ]
  return todas
    .map(p => { const si = cartas.filter(c => responde(p, c)).length; return { ...p, reparto: Math.min(si, cartas.length - si) } })
    .filter(p => p.reparto > 0)
    .sort((a, b) => b.reparto - a.reparto)
}

// La mano: la que mejor reparte y tres más, de tipos distintos si puede ser y
// sin dos que descarten exactamente a las mismas.
export function manoDePreguntas(cartas, azar = Math.random) {
  const utiles = preguntasUtiles(cartas)
  if (!utiles.length) return []
  const firma = p => { const f = cartas.map(c => (responde(p, c) ? 1 : 0)).join(''); return f[0] === '1' ? f : f.replace(/[01]/g, x => (x === '1' ? '0' : '1')) }
  const mejor = baraja(utiles.filter(p => p.reparto === utiles[0].reparto), azar)[0]
  const mano = [mejor], firmas = new Set([firma(mejor)]), tipos = { [mejor.tipo]: 1 }
  const resto = baraja(utiles.filter(p => claveDe(p) !== claveDe(mejor)), azar)
  for (const tope of [1, 2, 9]) for (const p of resto) {
    if (mano.length === 4) break
    if ((tipos[p.tipo] ?? 0) >= tope || firmas.has(firma(p)) || mano.some(m => claveDe(m) === claveDe(p))) continue
    mano.push(p); firmas.add(firma(p)); tipos[p.tipo] = (tipos[p.tipo] ?? 0) + 1
  }
  return baraja(mano, azar)
}

// ── Textos ──────────────────────────────────────────────────────────────────
const NACIO = T('nació', 'was born', 'va néixer')

export function textoPregunta(p, l) {
  switch (p.tipo) {
    case 'europa': return T('¿Nació en Europa?', 'Was she born in Europe?', 'Va néixer a Europa?')[l]
    case 'pais': return T(`¿Nació ${LUGARES[p.valor].en.es}?`, `Was she born ${LUGARES[p.valor].en.en}?`, `Va néixer ${LUGARES[p.valor].en.ca}?`)[l]
    case 'ano': return T(`¿Nació antes de ${p.valor}?`, `Was she born before ${p.valor}?`, `Va néixer abans del ${p.valor}?`)[l]
    case 'campo': return CAMPOS[p.valor].pregunta[l]
    default: return T('¿Ganó un premio Nobel?', 'Did she win a Nobel Prize?', 'Va guanyar un premi Nobel?')[l]
  }
}

// Lo que ya se sabe de ella, en una ficha con ✓ o ✗
export function textoSabido(p, l) {
  switch (p.tipo) {
    case 'europa': return T('Europa', 'Europe', 'Europa')[l]
    case 'pais': return LUGARES[p.valor].nombre[l]
    case 'ano': return T(`antes de ${p.valor}`, `before ${p.valor}`, `abans del ${p.valor}`)[l]
    case 'campo': return CAMPOS[p.valor].nombre[l]
    default: return 'Nobel'
  }
}

// A quién hay que tachar después de la respuesta
export function aQuienTachar(p, si, l) {
  switch (p.tipo) {
    case 'europa': return si
      ? T('las que no nacieron en Europa', 'those not born in Europe', 'les que no van néixer a Europa')[l]
      : T('las que nacieron en Europa', 'those born in Europe', 'les que van néixer a Europa')[l]
    case 'pais': { const d = LUGARES[p.valor].en; return si
      ? T(`las que no nacieron ${d.es}`, `those not born ${d.en}`, `les que no van néixer ${d.ca}`)[l]
      : T(`las que nacieron ${d.es}`, `those born ${d.en}`, `les que van néixer ${d.ca}`)[l] }
    case 'ano': return si
      ? T(`las que nacieron después de ${p.valor}`, `those born after ${p.valor}`, `les que van néixer després del ${p.valor}`)[l]
      : T(`las que nacieron antes de ${p.valor}`, `those born before ${p.valor}`, `les que van néixer abans del ${p.valor}`)[l]
    case 'campo': {
      const a = CAMPOS[p.valor].a
      return si
        ? T(`las que no se dedicaron ${a.es}`, `those who didn’t work ${a.en}`, `les que no es van dedicar ${a.ca}`)[l]
        : T(`las que se dedicaron ${a.es}`, `those who worked ${a.en}`, `les que es van dedicar ${a.ca}`)[l]
    }
    default: return si
      ? T('las que no ganaron el Nobel', 'those who didn’t win the Nobel', 'les que no van guanyar el Nobel')[l]
      : T('las que ganaron el Nobel', 'those who won the Nobel', 'les que van guanyar el Nobel')[l]
  }
}

const y = T(' y ', ' and ', ' i ')
export const camposDe = (c, l) => c.campos.map((k, i) => (i ? CAMPOS[k].nombre[l].toLowerCase() : CAMPOS[k].nombre[l])).join(y[l])
export const cuandoDe = (c, l, corto = false) => (corto && c.corto ? c.corto[l] : c.cuando ? c.cuando[l] : String(c.ano))

// Por qué se queda la que han tocado sin tener que tacharla
export function porQueSeQueda(p, c, l) {
  const n = nombreDe(c, l)
  switch (p.tipo) {
    case 'europa': case 'pais': return `${n} ${NACIO[l]} ${LUGARES[c.pais].en[l]}`
    case 'ano': return T(`${n} nació en ${c.cuando ? `el ${c.cuando.es}` : c.ano}`, `${n} was born in ${c.cuando ? `the ${c.cuando.en}` : c.ano}`, `${n} va néixer ${c.cuando ? `al ${c.cuando.ca}` : `el ${c.ano}`}`)[l]
    case 'campo': { const a = c.campos.map(k => CAMPOS[k].a[l]).join(y[l]); return T(`${n} se dedicó ${a}`, `${n} worked ${a}`, `${n} es va dedicar ${a}`)[l] }
    default: return c.nobel ? T(`${n} sí ganó un Nobel`, `${n} did win a Nobel`, `${n} sí que va guanyar un Nobel`)[l] : T(`${n} no ganó el Nobel`, `${n} didn’t win the Nobel`, `${n} no va guanyar el Nobel`)[l]
  }
}
