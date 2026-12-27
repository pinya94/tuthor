// ── Reparte el Pastel ─────────────────────────────────────────────────────
// Lo que comparten el juego (pages/RepartePastel.jsx) y su examen
// (pages/RepartePastelExamen.jsx): las rondas y lo que se explica al corregir.
//  - identifica: el pastel trae m de n porciones sombreadas y hay que leer la
//    fracción.
//  - construye: se pide a/b en un pastel que puede tener más porciones que el
//    denominador (n = b·k): hay que caer en que a/b = (a·k)/(b·k).

export const RANGOS = {
  facil:   { denominadores: [2, 3, 4],          multiplicidad: [1],       nMax: 6 },
  medio:   { denominadores: [2, 3, 4, 5, 6],    multiplicidad: [1, 2],    nMax: 10 },
  dificil: { denominadores: [3, 4, 5, 6, 7, 8], multiplicidad: [1, 2, 3], nMax: 12 },
}

export function rng(min, max, rand = Math.random) { return min + Math.floor(rand() * (max - min + 1)) }
export function pick(arr, rand = Math.random) { return arr[Math.floor(rand() * arr.length)] }

// Tres distractores DISTINTOS y distintos de la respuesta. Con 1/2 casi todos
// los candidatos son la propia respuesta: por eso la lista es larga.
export function opcionesIdentifica(m, n, rand = Math.random) {
  const correcta = `${m}/${n}`
  const pool = [
    `${n - m}/${n}`, `${n}/${m}`, `${Math.min(m + 1, n - 1)}/${n}`, `${Math.max(1, m - 1)}/${n}`,
    `${m}/${n + 1}`, `${m + 1}/${n + 1}`, `${m}/${n + 2}`, `${n - m + 1}/${n + 1}`,
  ]
  const opciones = [correcta]
  for (const c of pool) if (!opciones.includes(c) && opciones.length < 4) opciones.push(c)
  for (let i = opciones.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[opciones[i], opciones[j]] = [opciones[j], opciones[i]]
  }
  return opciones
}

export function generarRonda(dif, tipo, rand = Math.random) {
  const b = pick(dif.denominadores, rand)
  const a = rng(1, b - 1, rand)
  const ks = dif.multiplicidad.filter(k => b * k <= dif.nMax)
  const k = pick(ks.length ? ks : [1], rand)
  const r = { tipo, a, b, n: b * k, m: a * k }
  return tipo === 'identifica' ? { ...r, opciones: opcionesIdentifica(r.m, r.n, rand) } : r
}

export const esCorrecta = (r, respuesta) => (r.tipo === 'identifica' ? respuesta === `${r.m}/${r.n}` : respuesta === r.m)

export function explicacion({ tipo, a, b, n, m }, l) {
  const k = n / b
  if (tipo === 'identifica') {
    const igual = k === 1 ? '' : { es: ` Es lo mismo que ${a}/${b}.`, en: ` That is the same as ${a}/${b}.`, ca: ` És el mateix que ${a}/${b}.` }[l]
    return {
      es: `El pastel tiene ${n} porciones iguales y hay ${m} ${m === 1 ? 'sombreada' : 'sombreadas'}: ${m}/${n}.${igual}`,
      en: `The cake has ${n} equal slices and ${m} ${m === 1 ? 'is' : 'are'} shaded: ${m}/${n}.${igual}`,
      ca: `El pastís té ${n} porcions iguals i n'hi ha ${m} ${m === 1 ? "d'ombrejada" : "d'ombrejades"}: ${m}/${n}.${igual}`,
    }[l]
  }
  const paso = k === 1 ? '' : {
    es: `${a}/${b} = ${m}/${n} (por ${k} arriba y abajo). `,
    en: `${a}/${b} = ${m}/${n} (times ${k}, top and bottom). `,
    ca: `${a}/${b} = ${m}/${n} (per ${k} a dalt i a baix). `,
  }[l]
  return paso + {
    es: `De las ${n} porciones se ${m === 1 ? 'pinta' : 'pintan'} ${m}.`,
    en: `Out of ${n} slices, ${m} ${m === 1 ? 'is' : 'are'} shaded.`,
    ca: `De les ${n} porcions se'n ${m === 1 ? 'pinta' : 'pinten'} ${m}.`,
  }[l]
}
