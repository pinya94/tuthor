// ── Motor de "Lee el Gráfico" ────────────────────────────────────────────────
// Genera un gráfico con datos y una pregunta sobre ÉL, para el juego
// (src/pages/LeeElGrafico.jsx) y su examen. Igual que el motor de Estadístico
// Exprés, una sola fuente para que la pregunta signifique lo mismo en los dos.
//
// QUÉ LO DISTINGUE DE LO QUE YA HABÍA. Estadístico Exprés CALCULA una medida
// (media, mediana) y Caza la Función AJUSTA una fórmula a una curva. Aquí no se
// calcula ni se ajusta casi nada: se INTERPRETA una forma. "¿Está creciendo o
// decreciendo?", "¿entre qué dos años subió más?", "¿qué serie adelanta a cuál?"
// son preguntas cuya respuesta es un juicio sobre el dibujo, no una operación.
// Esa competencia —leer un gráfico— sale en matemáticas, en geografía, en
// economía y en ciencias, y no la entrenaba nada del sitio.
//
// EL CONTEXTO NO ES DECORADO. El mismo array de números se presenta como la
// población de un país, las ventas de una empresa o las temperaturas de una
// ciudad, y eso cambia las unidades, el enunciado y qué respuesta tiene
// sentido. Es a propósito: un gráfico sin saber de qué habla no se puede leer,
// y es justo el error que se quiere corregir.
//
// LA TRAMPA DEL EJE (dificultad media). Gráficos con el eje Y sin empezar en
// cero: visualmente la barra se dispara y numéricamente sube un 3 %. Es la
// manipulación más común de la prensa y de las presentaciones de empresa, y
// la única forma de aprender a verla es que te la hagan.
//
// LOS PARES (dificultad difícil). Ver PARES más abajo. Difícil no es lo mismo
// con más puntos: son dos series que se relacionan —ingresos y gastos,
// nacimientos y defunciones— y una pregunta sobre lo que sale de restarlas,
// que no está dibujado en ninguna parte.

import { miles, contrae } from './numeros'

export function rng(min, max) { return min + Math.floor(Math.random() * (max - min + 1)) }
export function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ── Los contextos ────────────────────────────────────────────────────────────
// OJO con `sujeto`: va dentro de "¿Qué está haciendo {sujeto}?", así que
// tiene que ir en SINGULAR. Con uno plural sale "¿Qué está haciendo los
// usuarios de una aplicación?". Ha pasado dos veces, así que hay un test que
// lo comprueba en los tres idiomas.
// `escala` multiplica los valores generados para que las cifras suenen reales
// (miles de habitantes, miles de euros). `formato` decide cómo se escribe un
// valor en el eje y en las opciones.
export const CONTEXTOS = {
  poblacion: {
    id: 'poblacion', emoji: '👥', grafico: 'linea', escala: 1000, decimales: 0,
    materia: { es: 'Demografía', en: 'Demography', ca: 'Demografia' },
    sujeto: { es: 'la población de Vallalta', en: "Vallalta's population", ca: 'la població de Vallalta' },
    magnitud: { es: 'habitantes', en: 'inhabitants', ca: 'habitants' },
    ejeX: { es: 'Año', en: 'Year', ca: 'Any' },
    unidad: { es: 'hab.', en: 'inhab.', ca: 'hab.' },
    etiquetas: años => años,
  },
  ventas: {
    id: 'ventas', emoji: '📈', grafico: 'barras', escala: 1000, decimales: 0,
    materia: { es: 'Economía', en: 'Economics', ca: 'Economia' },
    sujeto: { es: 'la facturación de una empresa', en: "a company's revenue", ca: 'la facturació d\'una empresa' },
    magnitud: { es: 'euros vendidos', en: 'euros of sales', ca: 'euros venuts' },
    ejeX: { es: 'Año', en: 'Year', ca: 'Any' },
    unidad: { es: '€', en: '€', ca: '€' },
    etiquetas: años => años,
  },
  temperatura: {
    id: 'temperatura', emoji: '🌡️', grafico: 'linea', escala: 1, decimales: 0,
    // Medias mensuales de verdad, de 8 a 32 °C: con los pasos de las demás
    // salían meses de 98 °C.
    pasos: [2, 4], techo: 32,
    materia: { es: 'Geografía', en: 'Geography', ca: 'Geografia' },
    sujeto: { es: 'la temperatura media mensual', en: 'the monthly average temperature', ca: 'la temperatura mitjana mensual' },
    magnitud: { es: 'grados', en: 'degrees', ca: 'graus' },
    ejeX: { es: 'Mes', en: 'Month', ca: 'Mes' },
    unidad: { es: '°C', en: '°C', ca: '°C' },
    etiquetas: (_, n, lang) => tr3(MESES, lang).slice(0, n),
  },
  visitas: {
    id: 'visitas', emoji: '🌐', grafico: 'barras', escala: 100, decimales: 0,
    materia: { es: 'Tecnología', en: 'Technology', ca: 'Tecnologia' },
    sujeto: { es: 'el tráfico de una web', en: "a website's traffic", ca: "el trànsit d'un web" },
    magnitud: { es: 'visitas', en: 'visits', ca: 'visites' },
    ejeX: { es: 'Mes', en: 'Month', ca: 'Mes' },
    unidad: { es: '', en: '', ca: '' },
    etiquetas: (_, n, lang) => tr3(MESES, lang).slice(0, n),
  },
  vivienda: {
    id: 'vivienda', emoji: '🏠', grafico: 'linea', escala: 1000, decimales: 0,
    materia: { es: 'Economía', en: 'Economics', ca: 'Economia' },
    sujeto: { es: 'el precio medio de la vivienda', en: 'the average house price', ca: 'el preu mitjà de l\'habitatge' },
    magnitud: { es: 'euros por m²', en: 'euros per m²', ca: 'euros per m²' },
    ejeX: { es: 'Año', en: 'Year', ca: 'Any' },
    unidad: { es: '€', en: '€', ca: '€' },
    etiquetas: años => años,
  },
  usuarios: {
    id: 'usuarios', emoji: '📱', grafico: 'linea', escala: 1000, decimales: 0,
    materia: { es: 'Tecnología', en: 'Technology', ca: 'Tecnologia' },
    sujeto: { es: 'el número de usuarios de una aplicación', en: "an app's user count", ca: "el nombre d'usuaris d'una aplicació" },
    magnitud: { es: 'usuarios', en: 'users', ca: 'usuaris' },
    ejeX: { es: 'Mes', en: 'Month', ca: 'Mes' },
    unidad: { es: '', en: '', ca: '' },
    etiquetas: (_, n, lang) => tr3(MESES, lang).slice(0, n),
  },
  biblioteca: {
    id: 'biblioteca', emoji: '📚', grafico: 'barras', escala: 10, decimales: 0,
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'el préstamo de libros de la biblioteca', en: "the library's book lending", ca: 'el préstec de llibres de la biblioteca' },
    magnitud: { es: 'libros prestados', en: 'books lent', ca: 'llibres prestats' },
    ejeX: { es: 'Mes', en: 'Month', ca: 'Mes' },
    unidad: { es: '', en: '', ca: '' },
    etiquetas: (_, n, lang) => tr3(MESES, lang).slice(0, n),
  },
  luz: {
    id: 'luz', emoji: '💡', grafico: 'barras', escala: 100, decimales: 0,
    materia: { es: 'Medio ambiente', en: 'Environment', ca: 'Medi ambient' },
    sujeto: { es: 'el consumo eléctrico de un instituto', en: "a school's electricity use", ca: "el consum elèctric d'un institut" },
    magnitud: { es: 'kilovatios hora', en: 'kilowatt hours', ca: 'quilowatts hora' },
    ejeX: { es: 'Mes', en: 'Month', ca: 'Mes' },
    unidad: { es: 'kWh', en: 'kWh', ca: 'kWh' },
    etiquetas: (_, n, lang) => tr3(MESES, lang).slice(0, n),
  },
  residuos: {
    id: 'residuos', emoji: '♻️', grafico: 'barras', escala: 1, decimales: 0,
    materia: { es: 'Medio ambiente', en: 'Environment', ca: 'Medi ambient' },
    sujeto: { es: 'la basura reciclada en un municipio', en: 'the waste recycled in a town', ca: 'la brossa reciclada en un municipi' },
    magnitud: { es: 'toneladas', en: 'tonnes', ca: 'tones' },
    ejeX: { es: 'Año', en: 'Year', ca: 'Any' },
    unidad: { es: ' t', en: ' t', ca: ' t' },
    etiquetas: años => años,
  },
}

export const CONTEXTO_IDS = Object.keys(CONTEXTOS)

const MESES = {
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ca: ['Gen', 'Febr', 'Març', 'Abr', 'Maig', 'Juny', 'Jul', 'Ag', 'Set', 'Oct', 'Nov', 'Des'],
}

export const RANGOS = {
  facil:   { n: 5, series: 1, ruido: 0,  ejeTruncado: false, tipos: ['tendencia', 'maximo', 'minimo', 'comparar-puntos'] },
  medio:   { n: 6, series: 1, ruido: 1,  ejeTruncado: true, tipos: ['tendencia', 'maximo', 'minimo', 'variacion', 'mayor-subida', 'comparar-puntos'] },
  // Difícil no es "lo mismo pero con más puntos": la respuesta ya no está
  // dibujada en ninguna parte y hay que sacarla. Tres familias, para que no
  // se convierta en una sola mecánica repetida:
  //
  //   relacion · dos series que se restan (ingresos y gastos → beneficio)
  //   medida   · una serie de la que hay que sacar la media o la mediana
  //   grupos   · dos personas con varias notas: ¿quién tiene mejor media?
  //   tabla    · una clasificación con empate y criterio de desempate escrito
  //
  // Las tres piden lo mismo en el fondo —calcular sobre lo que se ve— pero
  // con datos y preguntas distintas, que es lo que evita que la partida se
  // haga previsible.
  dificil: {
    n: 5,
    familias: ['relacion', 'medida', 'grupos', 'tabla'],
    tipos: ['signo-año', 'derivada-valor', 'derivada-max', 'cambio-signo', 'derivada-tendencia'],
    tiposMedida: ['media', 'mediana', 'sobre-media'],
    tiposGrupos: ['mejor-media', 'mas-regular', 'media-de-uno'],
    tiposTabla: ['tabla-ganador', 'tabla-diferencia', 'tabla-mejor-dif'],
  },
}

// ── Los datos ────────────────────────────────────────────────────────────────
// Se generan por TENDENCIA y no al azar: una nube de puntos aleatorios no tiene
// forma, y sin forma no hay nada que leer. Se elige primero si crece, decrece o
// se mantiene, y el ruido se añade encima con un tope que nunca puede invertir
// el paso — así "está creciendo" sigue siendo verdad mirando el dibujo, que es
// lo que se le pide al alumno.
function serie(n, base, paso, ruido) {
  const vals = []
  for (let i = 0; i < n; i++) {
    const limite = Math.max(0, Math.floor(Math.abs(paso) / 2) - 1)
    const r = ruido > 0 && i > 0 && i < n - 1 ? rng(-Math.min(ruido, limite), Math.min(ruido, limite)) : 0
    vals.push(base + paso * i + r)
  }
  return vals
}

const TENDENCIAS = ['sube', 'baja', 'estable']

// Las tres tendencias NO salen a partes iguales. Una serie estable solo admite
// la pregunta de la tendencia (ver más abajo), así que con un tercio de series
// planas un tercio de la partida era la misma pregunta con la misma respuesta:
// jugando ocho rondas seguidas salieron cuatro "se mantiene estable". Sigue
// apareciendo —hace falta, porque es una de las tres respuestas posibles— pero
// una de cada seis veces en lugar de una de cada tres.
const SORTEO_TENDENCIA = ['sube', 'sube', 'baja', 'baja', 'estable', 'pico', 'pico', 'valle', 'valle']

// Qué forma de serie hace interesante cada pregunta. Un máximo pide un pico
// (si no, la respuesta es siempre un extremo); una tendencia pide una serie
// que suba, baje o se quede quieta (un pico no hace ninguna de las tres); y
// las de comparar dos puntos valen con cualquiera.
const FORMAS_PARA = {
  tendencia: ['sube', 'sube', 'baja', 'baja', 'estable'],
  maximo: ['pico', 'pico', 'pico', 'sube', 'baja'],
  minimo: ['valle', 'valle', 'valle', 'sube', 'baja'],
  variacion: ['sube', 'baja', 'pico', 'valle'],
  // Nunca una que solo baja: «¿en qué tramo creció más?» no tendría respuesta.
  'mayor-subida': ['sube', 'sube', 'pico', 'valle'],
  porcentaje: ['sube', 'baja'],
  cruce: ['sube', 'baja'],
  'serie-mayor': ['sube', 'baja'],
  'comparar-puntos': ['sube', 'baja', 'pico', 'valle'],
}

// Una serie con pico sube hasta un punto interior y baja, o al revés. Es la
// única forma con la que "¿cuándo fue el máximo?" obliga a mirar el dibujo:
// con una serie monótona la respuesta es siempre uno de los dos extremos.
function serieConPico(n, base, subida, bajada, cumbre, haciaAbajo) {
  const signo = haciaAbajo ? -1 : 1
  return Array.from({ length: n }, (_, i) => i <= cumbre
    ? base + signo * subida * i
    : base + signo * (subida * cumbre - bajada * (i - cumbre)))
}

// El suelo de la serie. No es cosmético: una población o unas ventas negativas
// no significan nada, y con base 20 y siete puntos bajando de 9 en 9 el motor
// las producía (2.154 de 21.000 en la prueba de estrés). El arranque se calcula
// desde el final para que el último punto no baje de aquí.
const MINIMO = 8

// `pasos` (lo que cambia de un punto al siguiente) y `techo` los pone el
// contexto cuando sus números no pueden ser cualquiera, como la temperatura.
export function generarDatos(dif, formaPedida = null, { pasos = [4, 9], techo = Infinity } = {}) {
  const tendencia = formaPedida ?? pick(SORTEO_TENDENCIA)
  const n = dif.n

  if (tendencia === 'pico' || tendencia === 'valle') {
    const haciaAbajo = tendencia === 'valle'
    for (let intento = 0; intento < 30; intento++) {
      const cumbre = rng(1, n - 2)
      const subida = rng(...pasos)
      const bajada = rng(...pasos)
      // Los dos extremos no pueden quedar a la misma altura: si empatan, el
      // mínimo de un pico tiene dos respuestas buenas.
      if (subida * cumbre === bajada * (n - 1 - cumbre)) continue
      const base = MINIMO + (haciaAbajo ? subida * cumbre : 0) + rng(0, 20)
      const valores = serieConPico(n, base, subida, bajada, cumbre, haciaAbajo)
      if (valores.some(v => v < 0 || v > techo)) continue
      return { tendencia, valores, segunda: null, cumbre }
    }
    // Si en 30 intentos no sale, se construye a mano en vez de caer a una
    // serie monótona: quien pidió un pico lo pidió por algo.
    const cumbre = Math.floor(n / 2)
    const base = MINIMO + (haciaAbajo ? 6 * cumbre : 0) + 5
    return { tendencia, valores: serieConPico(n, base, 6, 4, cumbre, haciaAbajo), segunda: null, cumbre }
  }

  const paso = tendencia === 'sube' ? rng(...pasos) : tendencia === 'baja' ? -rng(...pasos) : 0
  const caida = paso < 0 ? -paso * (n - 1) : 0
  const subidaTotal = paso > 0 ? paso * (n - 1) : 0
  const baseMin = MINIMO + caida + dif.ruido
  const base = rng(baseMin, Math.max(baseMin, Math.min(MINIMO + caida + 45, techo - subidaTotal - 1)))
  const valores = serie(n, base, paso, tendencia === 'estable' ? 1 : dif.ruido)

  // La segunda serie corta a la primera a propósito cuando la dificultad la
  // pide: si no se cruzaran nunca, "¿en qué año adelanta B a A?" no existiría.
  let segunda = null
  if (dif.series === 2) {
    const cruce = rng(1, n - 2)
    const pasoB = paso >= 0 ? -rng(3, 7) : rng(3, 7)
    const baseB = valores[cruce] - pasoB * cruce
    segunda = serie(n, baseB, pasoB, 0).map(v => Math.max(1, v))
  }
  return { tendencia, valores, segunda }
}


// ── Pares de series con una relación real (dificultad difícil) ──────────────
// La primera versión de la dificultad alta pintaba dos series llamadas A y B
// y preguntaba cuándo se cruzaban. Era difícil de mirar y no significaba
// nada: dos líneas sin relación entre ellas no producen ninguna pregunta que
// un profesor haría. Aquí las dos series son las dos mitades de una misma
// cuenta, y la pregunta va siempre sobre la magnitud DERIVADA:
//
//   ingresos y gastos        → beneficio (¿en qué año hubo pérdidas?)
//   nacimientos y defunciones → crecimiento vegetativo (¿cuándo empieza a
//                               perder población?)
//
// Eso es lo que hace difícil una lectura de gráfico de verdad: no que haya
// más puntos, sino que la respuesta no esté dibujada y haya que sacarla
// relacionando dos cosas. Y trae de propina la trampa buena: el año de más
// ingresos casi nunca es el de más beneficio.
// `positivo` y `negativo`, en inglés, sin conjugar: van detrás de «did it…»
export const PARES = {
  empresa: {
    id: 'empresa', emoji: '💶', escala: 1000, unidad: { es: '€', en: '€', ca: '€' },
    materia: { es: 'Economía', en: 'Economics', ca: 'Economia' },
    sujeto: { es: 'una empresa', en: 'a company', ca: 'una empresa' },
    a: { es: 'Ingresos', en: 'Revenue', ca: 'Ingressos' },
    b: { es: 'Gastos', en: 'Costs', ca: 'Despeses' },
    derivada: { es: 'beneficio', en: 'profit', ca: 'benefici' },
    genero: 'm',
    positivo: { es: 'ganó dinero', en: 'make money', ca: 'va guanyar diners' },
    negativo: { es: 'tuvo pérdidas', en: 'make a loss', ca: 'va tenir pèrdues' },
    ejeX: 'año',
  },
  demografia: {
    id: 'demografia', emoji: '👥', escala: 100, unidad: { es: 'pers.', en: 'people', ca: 'pers.' },
    materia: { es: 'Demografía', en: 'Demography', ca: 'Demografia' },
    sujeto: { es: 'un municipio', en: 'a town', ca: 'un municipi' },
    a: { es: 'Nacimientos', en: 'Births', ca: 'Naixements' },
    b: { es: 'Defunciones', en: 'Deaths', ca: 'Defuncions' },
    derivada: { es: 'crecimiento vegetativo', en: 'natural growth', ca: 'creixement vegetatiu' },
    genero: 'm',
    positivo: { es: 'ganó población', en: 'gain people', ca: 'va guanyar població' },
    negativo: { es: 'perdió población', en: 'lose people', ca: 'va perdre població' },
    ejeX: 'año',
  },
  comercio: {
    id: 'comercio', emoji: '🚢', escala: 1000, unidad: { es: 'M€', en: '€M', ca: 'M€' },
    materia: { es: 'Economía', en: 'Economics', ca: 'Economia' },
    sujeto: { es: 'un país', en: 'a country', ca: 'un país' },
    a: { es: 'Exportaciones', en: 'Exports', ca: 'Exportacions' },
    b: { es: 'Importaciones', en: 'Imports', ca: 'Importacions' },
    derivada: { es: 'saldo comercial', en: 'trade balance', ca: 'saldo comercial' },
    genero: 'm',
    positivo: { es: 'vendió más de lo que compró', en: 'sell more than it bought', ca: 'va vendre més del que va comprar' },
    negativo: { es: 'compró más de lo que vendió', en: 'buy more than it sold', ca: 'va comprar més del que va vendre' },
    ejeX: 'año',
  },
  embalse: {
    id: 'embalse', emoji: '💧', escala: 1, unidad: { es: 'hm³', en: 'hm³', ca: 'hm³' },
    materia: { es: 'Medio ambiente', en: 'Environment', ca: 'Medi ambient' },
    sujeto: { es: 'un embalse', en: 'a reservoir', ca: 'un embassament' },
    a: { es: 'Agua que entra', en: 'Water in', ca: "Aigua que entra" },
    b: { es: 'Agua consumida', en: 'Water used', ca: 'Aigua consumida' },
    derivada: { es: 'balance de agua', en: 'water balance', ca: "balanç d'aigua" },
    genero: 'm',
    positivo: { es: 'el embalse subió', en: 'rise', ca: "l'embassament va pujar" },
    negativo: { es: 'el embalse bajó', en: 'fall', ca: "l'embassament va baixar" },
    ejeX: 'año',
  },
  energia: {
    id: 'energia', emoji: '⚡', escala: 100, unidad: { es: 'GWh', en: 'GWh', ca: 'GWh' },
    materia: { es: 'Medio ambiente', en: 'Environment', ca: 'Medi ambient' },
    sujeto: { es: 'una región', en: 'a region', ca: 'una regió' },
    a: { es: 'Energía producida', en: 'Energy produced', ca: 'Energia produïda' },
    b: { es: 'Energía consumida', en: 'Energy used', ca: 'Energia consumida' },
    derivada: { es: 'balance energético', en: 'energy balance', ca: 'balanç energètic' },
    genero: 'm',
    positivo: { es: 'produjo más de lo que gastó', en: 'produce more than it used', ca: 'va produir més del que va gastar' },
    negativo: { es: 'gastó más de lo que produjo', en: 'use more than it produced', ca: 'va gastar més del que va produir' },
    ejeX: 'año',
  },
  migracion: {
    id: 'migracion', emoji: '🧳', escala: 100, unidad: { es: 'pers.', en: 'people', ca: 'pers.' },
    materia: { es: 'Geografía', en: 'Geography', ca: 'Geografia' },
    sujeto: { es: 'una ciudad', en: 'a city', ca: 'una ciutat' },
    a: { es: 'Llegadas', en: 'Arrivals', ca: 'Arribades' },
    b: { es: 'Salidas', en: 'Departures', ca: 'Sortides' },
    derivada: { es: 'saldo migratorio', en: 'migration balance', ca: 'saldo migratori' },
    genero: 'm',
    positivo: { es: 'ganó habitantes', en: 'gain residents', ca: 'va guanyar habitants' },
    negativo: { es: 'perdió habitantes', en: 'lose residents', ca: 'va perdre habitants' },
    ejeX: 'año',
  },
  club: {
    id: 'club', emoji: '🎫', escala: 10, unidad: { es: 'socios', en: 'members', ca: 'socis' },
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'un club', en: 'a club', ca: 'un club' },
    a: { es: 'Altas', en: 'Joined', ca: 'Altes' },
    b: { es: 'Bajas', en: 'Left', ca: 'Baixes' },
    derivada: { es: 'variación de socios', en: 'net change in members', ca: 'variació de socis' },
    genero: 'f',
    positivo: { es: 'ganó socios', en: 'gain members', ca: 'va guanyar socis' },
    negativo: { es: 'perdió socios', en: 'lose members', ca: 'va perdre socis' },
    ejeX: 'año',
  },
}

export const PAR_IDS = Object.keys(PARES)

// Se genera al revés, como el motor de Estadístico Exprés: primero la forma
// que tiene que tener la DERIVADA —que es de lo que se pregunta— y luego se
// reparte en las dos series. Así "hubo pérdidas en 2021" es exacto por
// construcción y no algo que salga por casualidad del sorteo.
//
// Todo va en múltiplos de 5 para que las barras caigan en la cuadrícula y se
// puedan leer; sin eso, "¿cuál fue el beneficio?" sería medir píxeles.
const PASO = 5

// Las tres historias que puede contar una serie de estas. Son las tres que se
// cuentan de verdad, y las tres A LA MISMA FRECUENCIA a propósito: la primera
// versión solo generaba "iba mal y empezó a ir bien", así que el 83 % de las
// respuestas a "¿qué le pasa al beneficio?" eran "mejora" y se podía acertar
// sin mirar el gráfico.
//
//   un-negativo · un año malo suelto en medio de años buenos
//   a-mejor     · perdía y pasa a ganar (empresa que remonta)
//   a-peor      · ganaba y pasa a perder (empresa en crisis, pueblo que
//                 empieza a perder población — que es la historia demográfica
//                 de media España)
const FORMAS = ['un-negativo', 'a-mejor', 'a-peor']

// Qué formas admite cada pregunta. Y aquí manda la PREGUNTA: se sortea el tipo
// y después una forma que lo permita, igual que en la familia de una serie.
// Al revés —forma primero y descartar preguntas después— pasaban dos cosas:
// "¿en qué año perdió dinero?" solo cabe en 'un-negativo', así que salía un
// tercio de las veces que le tocaba y el examen fácil se quedaba en un 83 % de
// "¿mejora o empeora?", que tiene dos opciones y por tanto se aprobaba a cara
// o cruz; y esa misma pregunta caía sobre 'un-negativo', donde la serie es
// ruido con un bache y no una historia que mejore ni empeore: no había forma
// de razonarla, solo de acertarla.
const FORMAS_DE_PAR = {
  'signo-año': ['un-negativo'],
  'cambio-signo': ['a-mejor', 'a-peor'],
  'derivada-tendencia': ['a-mejor', 'a-peor'],
  'derivada-valor': FORMAS,
  'derivada-max': FORMAS,
}

function generarPar(dif, forma) {
  const par = PARES[pick(PAR_IDS)]
  const n = dif.n
  const corte = rng(1, n - 2)      // último índice del tramo inicial
  const negativoEn = rng(1, n - 2)

  const derivada = Array.from({ length: n }, (_, i) => {
    if (forma === 'un-negativo') return i === negativoEn ? -rng(1, 4) * PASO : rng(1, 6) * PASO
    const enElPrimerTramo = i <= corte
    const bueno = forma === 'a-mejor' ? !enElPrimerTramo : enElPrimerTramo
    return bueno ? rng(1, 6) * PASO : -rng(1, 4) * PASO
  })

  // El máximo tiene que ser ÚNICO: "¿en qué año fue mayor el beneficio?" con
  // dos años empatados tiene dos respuestas buenas y solo una puntúa (pasaba
  // 405 veces de cada 8.000). Se sube el primero de los empatados hasta que
  // destaque, que además deja una gráfica con un pico claro.
  let tope = Math.max(...derivada)
  while (derivada.filter(v => v === tope).length > 1) {
    derivada[derivada.indexOf(tope)] = tope + PASO
    tope = Math.max(...derivada)
  }

  // Los gastos (o las defunciones) son la base: van holgados por encima de la
  // derivada negativa más grande para que los ingresos nunca salgan negativos.
  const suelo = Math.max(0, -Math.min(...derivada))
  const b = Array.from({ length: n }, () => (rng(6, 12) * PASO) + suelo)
  const a = b.map((v, i) => v + derivada[i])
  return { par, a, b, derivada, forma, corte, negativoEn }
}
// ── Las preguntas ────────────────────────────────────────────────────────────
const T = {
  tendencia: {
    es: '¿Qué está haciendo {sujeto}?', en: 'What is {sujeto} doing?', ca: 'Què està fent {sujeto}?',
  },
  'comparar-puntos': {
    // La lectura más básica de todas y no estaba: mirar dos puntos y decir
    // cuál es mayor. Es el paso previo a "¿cuánto cambió?" y encaja en fácil,
    // donde solo había tendencia, máximo y mínimo.
    es: '¿Cuándo hubo MÁS: en {a} o en {b}?', en: 'When was there MORE: in {a} or in {b}?', ca: 'Quan hi va haver MÉS: el {a} o el {b}?',
  },
  // "¿Cuándo alcanzó SU valor más alto?" — ¿su, de quién? El sujeto solo
  // estaba en el título del gráfico. Nombrarlo además deja de repetir tres
  // enunciados idénticos en un examen de diez: ahora cambian con el contexto.
  maximo: {
    es: '¿Cuándo alcanzó {sujeto} su valor MÁS ALTO?', en: 'When did {sujeto} reach its HIGHEST value?', ca: 'Quan va assolir {sujeto} el seu valor MÉS ALT?',
  },
  minimo: {
    es: '¿Cuándo alcanzó {sujeto} su valor MÁS BAJO?', en: 'When did {sujeto} reach its LOWEST value?', ca: 'Quan va assolir {sujeto} el seu valor MÉS BAIX?',
  },
  variacion: {
    es: '¿Cuánto cambió entre {a} y {b}?', en: 'How much did it change between {a} and {b}?', ca: 'Quant va canviar entre {a} i {b}?',
  },
  'mayor-subida': {
    // "Entre qué dos puntos consecutivos hubo el mayor aumento" era correcto y
    // no lo entendía nadie. Las opciones ya se ven como "2018 → 2019", así que
    // la pregunta solo tiene que decir qué se busca: el tramo que más sube.
    es: '¿En qué tramo CRECIÓ MÁS?', en: 'In which stretch did it GROW THE MOST?', ca: 'En quin tram va CRÉIXER MÉS?',
  },
  cruce: {
    es: '¿En qué punto la serie B supera por primera vez a la A?', en: 'At which point does series B first overtake A?', ca: 'En quin punt la sèrie B supera per primera vegada la A?',
  },
  'serie-mayor': {
    es: '¿Qué serie tiene el valor más alto en {a}?', en: 'Which series has the highest value at {a}?', ca: 'Quina sèrie té el valor més alt a {a}?',
  },
  porcentaje: {
    es: 'Aproximadamente, ¿qué porcentaje cambió entre {a} y {b}?', en: 'Roughly, what percentage did it change between {a} and {b}?', ca: 'Aproximadament, quin percentatge va canviar entre {a} i {b}?',
  },
}

const T_PAR = {
  'signo-año': {
    es: '¿En qué año {negativo}?', en: 'In which year did it {negativo}?', ca: 'En quin any {negativo}?',
  },
  'derivada-valor': {
    es: '¿Cuál fue {el} {derivada} en {a}?', en: 'What was the {derivada} in {a}?', ca: 'Quin va ser {el} {derivada} el {a}?',
  },
  'derivada-max': {
    es: '¿En qué año fue MAYOR {el} {derivada}?', en: 'In which year was the {derivada} HIGHEST?', ca: 'En quin any va ser MAJOR {el} {derivada}?',
  },
  // Dos plantillas y no una: la serie puede pasar de mal a bien o de bien a
  // mal, y preguntar siempre "¿desde cuándo va bien?" delataría la forma.
  'cambio-signo': {
    es: '¿A partir de qué año {positivo}?', en: 'From which year on did it {positivo}?', ca: 'A partir de quin any {positivo}?',
  },
  'cambio-signo-peor': {
    es: '¿A partir de qué año {negativo}?', en: 'From which year on did it {negativo}?', ca: 'A partir de quin any {negativo}?',
  },
  'derivada-tendencia': {
    es: 'Mirando todo el periodo, ¿qué le pasa {al} {derivada}?', en: 'Over the whole period, what happens to the {derivada}?', ca: 'Mirant tot el període, què li passa {al} {derivada}?',
  },
}

const RESP_DERIVADA = {
  mejora:  { es: 'Mejora con los años', en: 'It improves over the years', ca: 'Millora amb els anys' },
  empeora: { es: 'Empeora con los años', en: 'It gets worse over the years', ca: 'Empitjora amb els anys' },
}
const RESP_TENDENCIA = {
  sube:    { es: 'Creciendo', en: 'Growing', ca: 'Creixent' },
  baja:    { es: 'Decreciendo', en: 'Shrinking', ca: 'Decreixent' },
  estable: { es: 'Se mantiene estable', en: 'Staying stable', ca: 'Es manté estable' },
}

const tr3 = (o, lang) => o?.[lang] ?? o?.es ?? ''

// «Sem. 1», «Sem. 2»…: las etiquetas del eje que son un número de orden
const numera = texto => (n, lang) => Array.from({ length: n }, (_, i) => tr3(texto, lang).replace('#', i + 1))

// Un valor con su unidad, en singular si es uno solo: «1 gol», «3 goles»
const conUnidad = (v, serie, lang) => `${v} ${tr3((v === 1 && serie.uno) || serie.unidad, lang)}`.trim()

// Formatea un valor con su escala y unidad: 45 → "45.000 hab." o "23 °C".
export function formatear(v, ctx, lang = 'es') {
  return `${miles(v * ctx.escala, lang)} ${tr3(ctx.unidad, lang).trim()}`.trim()
}

// Tres distractores distintos del correcto y entre sí. Se piden a una función
// para no repetir en cada tipo de pregunta el bucle de "genera hasta que no
// choque", que es donde salen los duplicados y las opciones repetidas.
function distractores(correcta, candidatos, n = 3) {
  const fuera = []
  for (const c of candidatos) {
    if (c !== correcta && !fuera.includes(c) && fuera.length < n) fuera.push(c)
  }
  return fuera
}


// ── Familia "medida": una serie y una medida estadística ────────────────────
// No es Estadístico Exprés con otro nombre. Allí se da una lista de números
// escrita y se pide la media contrarreloj; aquí los números hay que SACARLOS
// de un gráfico primero, que es el paso que de verdad cuesta en un examen:
// nadie te da la tabla, te dan el diagrama de barras.
//
// Cinco valores, impar a propósito: con un número par la mediana es el
// promedio de los dos centrales y puede salir con decimales.
// Lo más lejos que pueden quedar el valor más alto y el más bajo en una
// pregunta que exige promediar. Por encima de esto deja de ser leer un
// gráfico y pasa a ser una cuenta a mano, que ya tiene su propio juego.
const MAX_RECORRIDO = 8

const DIAS_SEMANA = {
  es: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ca: ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'],
}

// Ningún sujeto puede decir CUÁNTOS valores hay ("en cinco partidos"): el
// número de barras lo decide el nivel del examen —5 en fácil, 7 en difícil— y
// el enunciado se quedaba contradiciendo al gráfico que tenía al lado. Por lo
// mismo, etiquetas() tiene que saber dar tantas como se le pidan: la semana
// laboral se quedaba en cinco y las dos últimas barras salían sin nombre.
export const SERIES_MEDIDA = {
  notas: {
    id: 'notas', emoji: '📕', escala: 1, unidad: { es: '', en: '', ca: '' },
    materia: { es: 'Matemáticas', en: 'Maths', ca: 'Matemàtiques' },
    sujeto: { es: 'las notas de Marta en los exámenes del curso', en: "Marta's marks in the tests of the year", ca: 'les notes de la Marta als exàmens del curs' },
    corto: { es: 'nota', en: 'mark', ca: 'nota' },
    etiquetas: n => Array.from({ length: n }, (_, i) => `Ex. ${i + 1}`),
    rango: [3, 9],
  },
  goles: {
    id: 'goles', emoji: '⚽', escala: 1, unidad: { es: 'goles', en: 'goals', ca: 'gols' }, uno: { es: 'gol', en: 'goal', ca: 'gol' },
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'los goles de un equipo en cada partido', en: "a team's goals in each match", ca: "els gols d'un equip en cada partit" },
    corto: { es: 'goles', en: 'goals', ca: 'gols' },
    etiquetas: numera({ es: 'P#', en: 'M#', ca: 'P#' }),
    rango: [0, 6],
  },
  estudio: {
    id: 'estudio', emoji: '⏰', escala: 1, unidad: { es: 'h', en: 'h', ca: 'h' },
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'las horas que estudió cada día de la semana', en: 'the hours studied each weekday', ca: 'les hores que va estudiar cada dia de la setmana' },
    corto: { es: 'horas', en: 'hours', ca: 'hores' },
    etiquetas: (n, lang) => tr3(DIAS_SEMANA, lang).slice(0, n),
    rango: [1, 7],
  },
  libros: {
    id: 'libros', emoji: '📚', escala: 1, unidad: { es: 'libros', en: 'books', ca: 'llibres' }, uno: { es: 'libro', en: 'book', ca: 'llibre' },
    materia: { es: 'Lengua', en: 'Language', ca: 'Llengua' },
    sujeto: { es: 'los libros que leyó cada mes', en: 'the books read each month', ca: 'els llibres que va llegir cada mes' },
    corto: { es: 'libros', en: 'books', ca: 'llibres' },
    etiquetas: (n, lang) => tr3(MESES, lang).slice(0, n),
    rango: [0, 7],
  },
  // Tres contextos más, con el eje x de tres clases distintas (días, semanas,
  // años): con cinco series, un examen de diez preguntas repetía el mismo
  // enunciado media docena de veces.
  temperatura: {
    id: 'temperatura', emoji: '🌡️', escala: 1, unidad: { es: '°C', en: '°C', ca: '°C' },
    materia: { es: 'Ciencias', en: 'Science', ca: 'Ciències' },
    sujeto: { es: 'la temperatura máxima de cada día', en: 'the highest temperature each day', ca: 'la temperatura màxima de cada dia' },
    corto: { es: 'grados', en: 'degrees', ca: 'graus' },
    etiquetas: (n, lang) => tr3(DIAS_SEMANA, lang).slice(0, n),
    rango: [12, 30],
  },
  reciclaje: {
    id: 'reciclaje', emoji: '♻️', escala: 1, unidad: { es: 'kg', en: 'kg', ca: 'kg' },
    materia: { es: 'Ciencias', en: 'Science', ca: 'Ciències' },
    sujeto: { es: 'los kilos de papel que recicló la clase cada semana', en: 'the kilos of paper the class recycled each week', ca: 'els quilos de paper que va reciclar la classe cada setmana' },
    corto: { es: 'kilos', en: 'kilos', ca: 'quilos' },
    etiquetas: numera({ es: 'Sem. #', en: 'Wk #', ca: 'Set. #' }),
    rango: [4, 18],
  },
  arboles: {
    id: 'arboles', emoji: '🌳', escala: 1, unidad: { es: 'árboles', en: 'trees', ca: 'arbres' }, uno: { es: 'árbol', en: 'tree', ca: 'arbre' },
    materia: { es: 'Ciencias', en: 'Science', ca: 'Ciències' },
    sujeto: { es: 'los árboles que plantó el pueblo cada año', en: 'the trees the town planted each year', ca: 'els arbres que va plantar el poble cada any' },
    corto: { es: 'árboles', en: 'trees', ca: 'arbres' },
    etiquetas: n => Array.from({ length: n }, (_, i) => String(2019 + i)),
    rango: [2, 16],
  },
  lluvia: {
    id: 'lluvia', emoji: '🌧️', escala: 1, unidad: { es: 'días', en: 'days', ca: 'dies' }, uno: { es: 'día', en: 'day', ca: 'dia' },
    materia: { es: 'Geografía', en: 'Geography', ca: 'Geografia' },
    sujeto: { es: 'los días de lluvia de cada mes', en: 'the rainy days each month', ca: 'els dies de pluja de cada mes' },
    corto: { es: 'días', en: 'days', ca: 'dies' },
    etiquetas: (n, lang) => tr3(MESES, lang).slice(0, n),
    rango: [2, 14],
  },
}
export const MEDIDA_IDS = Object.keys(SERIES_MEDIDA)

// Generado al revés, como en Estadístico Exprés: se fija primero la media y
// se reparten desviaciones que suman cero, para que la respuesta sea siempre
// un entero exacto y nunca haya que discutir si tocaba redondear.
function generarMedida(nPedido = 5) {
  const serie = SERIES_MEDIDA[pick(MEDIDA_IDS)]
  // Impar siempre: con un número par de valores la mediana es el promedio de
  // los dos centrales y puede salir con decimales.
  const n = nPedido % 2 === 0 ? nPedido + 1 : nPedido
  const [lo, hi] = serie.rango
  for (let intento = 0; intento < 40; intento++) {
    const media = rng(lo + 1, hi - 1)
    const desv = Array.from({ length: n - 1 }, () => rng(-2, 2))
    const valores = [...desv, -desv.reduce((a, b) => a + b, 0)].map(d => media + d)
    if (valores.some(v => v < lo || v > hi)) continue
    // El quinto valor es el que compensa a los otros cuatro, así que puede
    // dispararse: con desviaciones −2 −2 −2 −2 el último sale +8 y la serie
    // queda 2, 2, 2, 2, 12. Está dentro del rango del contexto y aun así ya
    // no se promedia de cabeza, que es de lo que va esta familia.
    if (Math.max(...valores) - Math.min(...valores) > MAX_RECORRIDO) continue
    const orden = [...valores].sort((a, b) => a - b)
    const mediana = orden[Math.floor(n / 2)]
    // La media y la mediana tienen que ser DISTINTAS: si coinciden, las dos
    // preguntas tienen la misma respuesta y da igual haber entendido cuál
    // era cuál, que es justo lo que se quiere distinguir.
    if (mediana === media) continue
    return { serie, valores, media, mediana }
  }
  // Red de seguridad CONSTRUIDA, no una lista fija: las desviaciones
  // −2 −1 −1 +1 +3 suman cero (así la media es exacta) y dejan la mediana un
  // punto por debajo de la media, que es la condición que hay que cumplir.
  // La lista fija que había antes era [4,5,6,6,9]: media 6 y mediana 6, o sea
  // justo el caso que el bucle descarta.
  const media = lo + 3
  // Se estira a la longitud pedida repitiendo la media, que no cambia ni la
  // media ni la mediana pero sí el número de barras.
  const desv = [-2, -1, -1, 1, 3, ...Array(Math.max(0, n - 5)).fill(0)]
  const valores = desv.slice(0, n).map(d => media + d)
  const orden = [...valores].sort((a, b) => a - b)
  return { serie, valores, media, mediana: orden[Math.floor(n / 2)] }
}

const T_MEDIDA = {
  media: {
    es: '¿Cuál es la MEDIA de {sujeto}?', en: 'What is the MEAN of {sujeto}?', ca: 'Quina és la MITJANA de {sujeto}?',
  },
  mediana: {
    es: '¿Cuál es la MEDIANA de {sujeto}?', en: 'What is the MEDIAN of {sujeto}?', ca: 'Quina és la MEDIANA de {sujeto}?',
  },
  'sobre-media': {
    // Sin sujeto —"¿cuántas veces se quedó…?"— el verbo colgaba y no quedaba
    // claro qué se contaba: ¿meses, alumnos, partidos? Se cuentan BARRAS, que
    // es literalmente lo que hay delante y no depende del contexto que salga.
    es: '¿Cuántas barras quedan POR ENCIMA de la media?', en: 'How many bars are ABOVE the mean?', ca: 'Quantes barres queden PER SOBRE de la mitjana?',
  },
}

function preguntaDeMedida(dif, lang) {
  const { serie, valores, media, mediana } = generarMedida(dif.nMedida ?? 5)
  const etiquetas = serie.etiquetas(valores.length, lang)
  const tipo = pick(dif.tiposMedida)
  const pregunta = tr3(T_MEDIDA[tipo], lang).replace('{sujeto}', tr3(serie.sujeto, lang)).replace(' de els ', ' dels ')
  const base = {
    contexto: serie, etiquetas, valores, segunda: null, tipo, familia: 'medida',
    grafico: 'barras', ejeTruncado: false, etiquetarValores: true, leyenda: null,
  }

  if (tipo === 'sobre-media') {
    const cuantas = valores.filter(v => v > media).length
    // Con cinco valores hay pocos números posibles (0 a 5), así que el pool
    // los recorre todos en vez de sortear y arriesgarse a quedarse corto.
    const otros = [cuantas + 1, cuantas - 1, cuantas + 2, cuantas - 2, valores.length - cuantas,
      ...Array.from({ length: valores.length + 1 }, (_, k) => k)]
      .filter(v => v >= 0 && v <= valores.length).map(String)
    return { ...base, pregunta, correcta: String(cuantas), bruto: cuantas,
      opciones: shuffle([String(cuantas), ...distractores(String(cuantas), otros)]) }
  }

  // El distractor clave de "media" es la MEDIANA y al revés: confundirlas es
  // el error del tema, así que la otra medida siempre está entre las opciones.
  const correcta = tipo === 'media' ? media : mediana
  const otra = tipo === 'media' ? mediana : media
  const con = v => conUnidad(v, serie, lang)
  // Pool ancho a propósito: con pocos candidatos dos coinciden (la otra
  // medida puede ser justo correcta+1) y la pregunta sale con tres opciones.
  const otros = [otra, correcta + 1, correcta - 1, correcta + 2, correcta - 2,
    Math.max(...valores), Math.min(...valores), correcta + 3]
    .filter(v => v >= 0).map(con)
  return { ...base, pregunta, correcta: con(correcta), bruto: correcta,
    opciones: shuffle([con(correcta), ...distractores(con(correcta), otros)]) }
}

// ── Familia "grupos": dos protagonistas con varias marcas cada uno ──────────
// Aquí las dos series no se restan: se comparan. Y la trampa es la de
// siempre y la buena: quien saca la nota más alta de todas no suele ser quien
// tiene mejor media, porque una nota altísima con tres bajas no compensa.
export const DUELOS = {
  clase: {
    id: 'clase', emoji: '📕', unidad: { es: '', en: '', ca: '' },
    materia: { es: 'Matemáticas', en: 'Maths', ca: 'Matemàtiques' },
    sujeto: { es: 'las notas de dos alumnos', en: "two students' marks", ca: 'les notes de dos alumnes' },
    a: { es: 'Marta', en: 'Marta', ca: 'Marta' },
    b: { es: 'Iván', en: 'Ivan', ca: 'Ivan' },
    que: { es: 'nota media', en: 'average mark', ca: 'nota mitjana' },
    calculable: true,
    etiquetas: numera({ es: '#ª ev.', en: 'Term #', ca: '#a av.' }),
    rango: [3, 10],
  },
  tienda: {
    id: 'tienda', emoji: '🏪', unidad: { es: 'ventas', en: 'sales', ca: 'vendes' },
    materia: { es: 'Economía', en: 'Economics', ca: 'Economia' },
    sujeto: { es: 'las ventas de dos tiendas', en: "two shops' sales", ca: 'les vendes de dues botigues' },
    a: { es: 'Tienda Norte', en: 'North Shop', ca: 'Botiga Nord' },
    b: { es: 'Tienda Sur', en: 'South Shop', ca: 'Botiga Sud' },
    que: { es: 'media de ventas', en: 'average sales', ca: 'mitjana de vendes' },
    calculable: false,
    etiquetas: numera({ es: 'T#', en: 'Q#', ca: 'T#' }),
    rango: [10, 60],
  },
  equipos: {
    id: 'equipos', emoji: '⚽', unidad: { es: 'goles', en: 'goals', ca: 'gols' }, uno: { es: 'gol', en: 'goal', ca: 'gol' },
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'los goles de dos equipos', en: "two teams' goals", ca: "els gols de dos equips" },
    a: { es: 'Los Lobos', en: 'The Wolves', ca: 'Els Llops' },
    b: { es: 'Las Águilas', en: 'The Eagles', ca: 'Les Àligues' },
    que: { es: 'media de goles', en: 'average goals', ca: 'mitjana de gols' },
    calculable: true,
    etiquetas: numera({ es: 'Jorn. #', en: 'Round #', ca: 'Jorn. #' }),
    rango: [0, 8],
  },
  cafeterias: {
    id: 'cafeterias', emoji: '☕', unidad: { es: 'clientes', en: 'customers', ca: 'clients' },
    materia: { es: 'Economía', en: 'Economics', ca: 'Economia' },
    sujeto: { es: 'los clientes de dos cafeterías', en: "two cafés' customers", ca: 'els clients de dues cafeteries' },
    a: { es: 'Café Central', en: 'Café Central', ca: 'Cafè Central' },
    b: { es: 'Café Estación', en: 'Station Café', ca: 'Cafè Estació' },
    que: { es: 'media de clientes', en: 'average customers', ca: 'mitjana de clients' },
    calculable: false,
    etiquetas: numera({ es: 'Sem. #', en: 'Wk #', ca: 'Set. #' }),
    rango: [15, 55],
  },
  atletas: {
    id: 'atletas', emoji: '🏃', unidad: { es: 'puntos', en: 'points', ca: 'punts' },
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'los puntos de dos atletas', en: "two athletes' points", ca: 'els punts de dos atletes' },
    a: { es: 'Nadia', en: 'Nadia', ca: 'Nadia' },
    b: { es: 'Bruno', en: 'Bruno', ca: 'Bruno' },
    que: { es: 'media de puntos', en: 'average points', ca: 'mitjana de punts' },
    calculable: true,
    etiquetas: numera({ es: 'Prueba #', en: 'Event #', ca: 'Prova #' }),
    rango: [7, 19],
  },
}
export const DUELO_IDS = Object.keys(DUELOS)

// Cuatro marcas por protagonista, con dos condiciones que hacen la pregunta
// honesta: las medias tienen que ser enteras (para que la respuesta no dependa
// de redondear) y DISTINTAS (si empatan no hay respuesta). La trampa —que el
// dueño de la marca más alta no sea el de mejor media— se busca, y si el
// sorteo no la da, se acepta igual: forzarla siempre la volvería predecible.
function generarDuelo() {
  const duelo = DUELOS[pick(DUELO_IDS)]
  const n = 4
  const [lo, hi] = duelo.rango
  const cuatro = media => {
    const d = [rng(-2, 2), rng(-2, 2), rng(-2, 2)]
    return [...d, -d.reduce((x, y) => x + y, 0)].map(x => media + x * Math.max(1, Math.round((hi - lo) / 12)))
  }
  for (let intento = 0; intento < 250; intento++) {
    const mediaA = rng(lo + 2, hi - 2)
    const mediaB = rng(lo + 2, hi - 2)
    if (mediaA === mediaB) continue
    const a = cuatro(mediaA)
    const b = cuatro(mediaB)
    if ([...a, ...b].some(v => v < lo || v > hi)) continue
    // Misma razón que arriba: la cuarta marca compensa a las tres anteriores
    // y puede quedar muy lejos del resto.
    if (Math.max(...a) - Math.min(...a) > MAX_RECORRIDO) continue
    if (Math.max(...b) - Math.min(...b) > MAX_RECORRIDO) continue
    // Rangos distintos, o "¿quién es más regular?" no tiene respuesta.
    const rangoA = Math.max(...a) - Math.min(...a)
    const rangoB = Math.max(...b) - Math.min(...b)
    if (rangoA === rangoB) continue
    return { duelo, a, b, mediaA, mediaB, rangoA, rangoB, n }
  }
  // Red de seguridad que CUMPLE las dos condiciones, no una pareja cualquiera:
  // medias distintas (6 y 5) y recorridos distintos (2 y 5). La que había —
  // [5,7,5,7] contra [6,6,6,6]— daba media 6 en las dos, o sea justo el caso
  // que el bucle descarta, y dejaba "¿quién tiene mejor media?" sin respuesta.
  const a = [5, 5, 7, 7], b = [3, 4, 5, 8]
  return { duelo, a, b, mediaA: 6, mediaB: 5, rangoA: 2, rangoB: 5, n: 4 }
}

const T_GRUPOS = {
  'mejor-media': {
    es: '¿Quién tiene mejor {que}?', en: 'Who has the better {que}?', ca: 'Qui té millor {que}?',
  },
  'mas-regular': {
    es: '¿Quién ha sido MÁS REGULAR (menos diferencia entre su mejor y su peor marca)?', en: 'Who has been the MOST CONSISTENT (smallest gap between best and worst)?', ca: 'Qui ha estat MÉS REGULAR (menys diferència entre la seva millor i la seva pitjor marca)?',
  },
  'media-de-uno': {
    es: '¿Cuál es la {que} de {quien}?', en: "What is {quien}'s {que}?", ca: 'Quina és la {que} de {quien}?',
  },
}

function preguntaDeGrupos(dif, lang) {
  const { duelo, a, b, mediaA, mediaB, rangoA, rangoB, n } = generarDuelo()
  // "¿Cuál es la media de Bruno?" solo se ofrece si sus números son
  // pequeños: con ventas de 27, 35, 39 y 43 la pregunta deja de ser de
  // lectura de gráficos y pasa a ser una cuenta a mano.
  const tipo = pick(dif.tiposGrupos.filter(t => t !== 'media-de-uno' || duelo.calculable))
  const nombreA = tr3(duelo.a, lang)
  const nombreB = tr3(duelo.b, lang)
  const base = {
    contexto: duelo, etiquetas: duelo.etiquetas(n, lang), valores: a, segunda: b, tipo, familia: 'grupos',
    grafico: 'barras', ejeTruncado: false, etiquetarValores: true, leyenda: [nombreA, nombreB],
  }
  const q = extra => conNombre(tr3(T_GRUPOS[tipo], lang).replace('{que}', tr3(duelo.que, lang)), extra?.quien ?? '', lang)

  if (tipo === 'mejor-media') {
    return { ...base, pregunta: q(), correcta: mediaA > mediaB ? nombreA : nombreB,
      opciones: shuffle([nombreA, nombreB]) }
  }
  if (tipo === 'mas-regular') {
    return { ...base, pregunta: q(), correcta: rangoA < rangoB ? nombreA : nombreB,
      opciones: shuffle([nombreA, nombreB]) }
  }
  // media-de-uno: hay que sumar las cuatro barras de uno y dividir entre 4.
  const deA = Math.random() < 0.5
  const media = deA ? mediaA : mediaB
  const otra = deA ? mediaB : mediaA
  const con = v => conUnidad(v, duelo, lang)
  const serie = deA ? a : b
  const otros = [otra, media + 1, media - 1, media + 2, media - 2,
    Math.max(...serie), Math.min(...serie), media + 3].filter(v => v >= 0).map(con)
  return { ...base, pregunta: q({ quien: deA ? nombreA : nombreB }), correcta: con(media), bruto: media,
    marcar: [], opciones: shuffle([con(media), ...distractores(con(media), otros)]) }
}

// El nombre dentro de la frase: «The Wolves’ goal difference», «la diferència dels Llops».
const conNombre = (txt, quien, lang) => lang === 'ca'
  ? contrae(txt.replace('{quien}', quien.replace(/^(Els?|La|Les) /, a => a.toLowerCase())), 'ca')
  : txt.replace("{quien}'s", quien + (quien.endsWith('s') ? '’' : '’s')).replace('{quien}', quien)

// ── Familia "tabla": una clasificación con criterio de desempate ────────────
// Idea del usuario, con una corrección importante: si el juego diera por
// sabido que en una liga desempata la diferencia de goles, estaría examinando
// de fútbol y no de lectura de datos — quien no sigue el fútbol perdería por
// algo que no tiene nada que ver con la destreza. Así que LA REGLA VA SIEMPRE
// ESCRITA EN EL ENUNCIADO. Con eso deja de ser cultura general y pasa a ser
// lo que interesa: aplicar un criterio dado a una tabla.
//
// Y aporta tres cosas que no había:
//   · se lee una TABLA, no un gráfico (destreza propia, y del currículo);
//   · se comparan MÁS DE DOS entidades (hasta ahora el máximo eran dos);
//   · el criterio tiene DOS PASOS: primero los puntos y, si empatan, la
//     diferencia — que hay que calcular restando dos columnas.
//
// Por eso mismo no es solo de fútbol: un torneo de clase o un concurso de
// ciencias funcionan igual y dejan claro que la mecánica no va de deporte.
export const COMPETICIONES = {
  liga: {
    id: 'liga', emoji: '⚽',
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'la clasificación de la liga', en: 'the league table', ca: 'la classificació de la lliga' },
    quien: { es: 'equipo', en: 'team', ca: 'equip' },
    aFavor: { es: 'Goles a favor', en: 'Goals for', ca: 'Gols a favor' },
    enContra: { es: 'Goles en contra', en: 'Goals against', ca: 'Gols en contra' },
    diferencia: { es: 'diferencia de goles', en: 'goal difference', ca: 'diferència de gols' },
    nombres: { es: ['Los Lobos', 'Las Águilas', 'El Puerto', 'La Cantera', 'Río Alto'], en: ['The Wolves', 'The Eagles', 'The Harbour', 'The Quarry', 'High River'], ca: ['Els Llops', 'Les Àligues', 'El Port', 'La Pedrera', 'Riu Alt'] },
  },
  torneo: {
    id: 'torneo', emoji: '🏫',
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'el torneo entre clases', en: 'the inter-class tournament', ca: 'el torneig entre classes' },
    quien: { es: 'clase', en: 'class', ca: 'classe' },
    aFavor: { es: 'Puntos a favor', en: 'Points for', ca: 'Punts a favor' },
    enContra: { es: 'Puntos en contra', en: 'Points against', ca: 'Punts en contra' },
    diferencia: { es: 'diferencia de puntos', en: 'points difference', ca: 'diferència de punts' },
    nombres: { es: ['1º A', '1º B', '2º A', '2º B', '3º A'], en: ['1A', '1B', '2A', '2B', '3A'], ca: ['1r A', '1r B', '2n A', '2n B', '3r A'] },
  },
  ciencias: {
    id: 'ciencias', emoji: '🔬',
    materia: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    sujeto: { es: 'el concurso de ciencias', en: 'the science contest', ca: 'el concurs de ciències' },
    quien: { es: 'grupo', en: 'group', ca: 'grup' },
    aFavor: { es: 'Aciertos', en: 'Correct', ca: 'Encerts' },
    enContra: { es: 'Fallos', en: 'Wrong', ca: 'Errors' },
    diferencia: { es: 'diferencia entre aciertos y fallos', en: 'difference between correct and wrong', ca: "diferència entre encerts i errors" },
    nombres: {
      es: ['Grupo Azul', 'Grupo Verde', 'Grupo Rojo', 'Grupo Amarillo', 'Grupo Naranja'],
      en: ['Blue Group', 'Green Group', 'Red Group', 'Yellow Group', 'Orange Group'],
      ca: ['Grup Blau', 'Grup Verd', 'Grup Vermell', 'Grup Groc', 'Grup Taronja'],
    },
  },
}
export const COMPETICION_IDS = Object.keys(COMPETICIONES)

// Cuatro filas, y las DOS PRIMERAS empatadas a puntos con diferencias
// distintas: si no empatara nadie, el desempate sobraría y la pregunta se
// contestaría mirando una sola columna. El empate es el ejercicio.
function generarTabla(nFilas, lang) {
  const comp = COMPETICIONES[pick(COMPETICION_IDS)]
  const todos = tr3(comp.nombres, lang)
  const n = Math.min(Math.max(3, nFilas), todos.length)
  const nombres = shuffle(todos).slice(0, n)
  const puntosTope = rng(9, 16)

  for (let intento = 0; intento < 60; intento++) {
    // Dos arriba empatados, y los otros dos por debajo y sin empatar entre sí.
    // Los dos primeros empatados y el resto bajando sin empatar entre sí.
    const puntos = [puntosTope, puntosTope]
    for (let k = 2; k < n; k++) puntos.push(puntos[k - 1] - rng(1, 3))
    if (puntos.at(-1) < 0) continue

    const filas = nombres.map((nombre, i) => {
      const gf = rng(8, 26)
      const gc = rng(6, 24)
      return { nombre, gf, gc, puntos: puntos[i], dif: gf - gc }
    })
    // Los dos empatados tienen que tener diferencias distintas, o el desempate
    // tampoco resuelve nada. Y todas las diferencias distintas entre sí, para
    // que "¿quién tiene la mejor diferencia?" también tenga una sola respuesta.
    const difs = filas.map(f => f.dif)
    if (new Set(difs).size !== difs.length) continue
    return { comp, filas }
  }
  const filas = nombres.map((nombre, i) => ({
    nombre, gf: 20 - i, gc: 10 + i, puntos: i === 0 ? 12 : 12 - Math.max(0, i - 1) * 3, dif: (20 - i) - (10 + i),
  }))
  return { comp, filas }
}

const T_TABLA = {
  'tabla-ganador': {
    es: 'Dos van empatados a puntos. Desempata la {diferencia}: ¿quién va PRIMERO?',
    en: 'Two are level on points. The tiebreaker is the {diferencia}: who is FIRST?',
    ca: 'Dos van empatats a punts. Desempata la {diferencia}: qui va PRIMER?',
  },
  'tabla-diferencia': {
    es: '¿Cuál es la {diferencia} de {quien}?',
    en: 'What is {quien}\'s {diferencia}?',
    ca: 'Quina és la {diferencia} de {quien}?',
  },
  'tabla-mejor-dif': {
    // Sin "aunque no vaya primero": a veces el de mejor diferencia SÍ es el
    // líder, y la coletilla sugería que la respuesta nunca era él.
    es: '¿Quién tiene la MEJOR {diferencia}?',
    en: 'Who has the BEST {diferencia}?',
    ca: 'Qui té la MILLOR {diferencia}?',
  },
}

function preguntaDeTabla(dif, lang) {
  const { comp, filas } = generarTabla(dif.nFilas ?? 4, lang)
  const tipo = pick(dif.tiposTabla)
  const nombres = filas.map(f => f.nombre)
  const base = {
    contexto: comp, comp, filas, tipo, familia: 'tabla',
    formato: 'tabla', etiquetas: nombres, valores: filas.map(f => f.gf), segunda: filas.map(f => f.gc),
    leyenda: [tr3(comp.aFavor, lang), tr3(comp.enContra, lang)],
  }
  const q = extra => conNombre(tr3(T_TABLA[tipo], lang).replace('{diferencia}', tr3(comp.diferencia, lang)), extra?.quien ?? '', lang)
    .replace(' de Grup', ' del Grup')

  if (tipo === 'tabla-ganador') {
    // Los dos primeros van empatados a puntos por construcción.
    const [a, b] = filas
    const correcta = a.dif > b.dif ? a.nombre : b.nombre
    return { ...base, pregunta: q(), correcta, opciones: shuffle(nombres) }
  }

  if (tipo === 'tabla-mejor-dif') {
    const mejor = filas.reduce((x, y) => (y.dif > x.dif ? y : x))
    return { ...base, pregunta: q(), correcta: mejor.nombre, opciones: shuffle(nombres) }
  }

  // tabla-diferencia: restar dos columnas de una fila.
  const fila = pick(filas)
  const signo = d => (d === 0 ? '0' : d > 0 ? `+${d}` : `−${Math.abs(d)}`)
  const otros = [fila.dif + 1, fila.dif - 1, -fila.dif, fila.dif + 2, fila.dif - 2,
    fila.gf, fila.gc, fila.gf + fila.gc].map(signo)
  return { ...base, pregunta: q({ quien: fila.nombre }), correcta: signo(fila.dif), bruto: fila.dif,
    marcarFila: filas.indexOf(fila),
    opciones: shuffle([signo(fila.dif), ...distractores(signo(fila.dif), otros)]) }
}
// Las preguntas de par. Todas van sobre la DERIVADA, que es lo que no está
// dibujado: el alumno tiene que restar las dos barras de un año para saber si
// hubo pérdidas, o comparar las restas de varios años para ver dónde fue
// mayor el beneficio. Ese es el salto de dificultad — no más puntos, más
// razonamiento.
function preguntaDePar(dif, lang) {
  const tipo = pick(dif.tipos)
  const { par, a, b, derivada, forma, corte, negativoEn } = generarPar(dif, pick(FORMAS_DE_PAR[tipo] ?? FORMAS))
  const n = a.length
  const añoBase = rng(2016, 2020)
  const etiquetas = Array.from({ length: n }, (_, i) => String(añoBase + i))

  // La misma pregunta con las dos redacciones según hacia dónde vaya la
  // serie: "¿desde cuándo ganó dinero?" o "¿desde cuándo tuvo pérdidas?".
  const plantilla = tipo === 'cambio-signo' && forma === 'a-peor' ? 'cambio-signo-peor' : tipo

  const base = {
    par, contexto: par, etiquetas, valores: a, segunda: b, derivada, tipo, forma, familia: 'relacion',
    leyenda: [tr3(par.a, lang), tr3(par.b, lang)],
    grafico: 'barras', ejeTruncado: false, etiquetarValores: true,
  }
  // El artículo se calcula, no se escribe en la plantilla: "el variación de
  // socios" es lo que salía antes. En inglés los dos casos son "the".
  const f = par.genero === 'f'
  const EL = { es: f ? 'la' : 'el', ca: f ? 'la' : 'el', en: 'the' }
  const AL = { es: f ? 'a la' : 'al', ca: f ? 'a la' : 'al', en: 'the' }
  const rellena = (txt, extra = {}) => txt
    .replace('{el}', EL[lang] ?? EL.es)
    .replace('{al}', AL[lang] ?? AL.es)
    .replace('{derivada}', tr3(par.derivada, lang))
    .replace('{negativo}', tr3(par.negativo, lang))
    .replace('{positivo}', tr3(par.positivo, lang))
    .replace('{a}', extra.a ?? '')
  const q = extra => rellena(tr3(T_PAR[plantilla], lang), extra)

  if (tipo === 'signo-año') {
    const correcta = etiquetas[negativoEn]
    return { ...base, pregunta: q(), correcta,
      opciones: shuffle([correcta, ...distractores(correcta, shuffle(etiquetas))]) }
  }

  if (tipo === 'derivada-valor') {
    const i = rng(0, n - 1)
    // El cero no lleva signo: "+0 M€" se lee como un error de formato, no
    // como "ni ganó ni perdió".
    const signo = d => (d === 0 ? '' : d > 0 ? '+' : '−') + formatear(Math.abs(d), par, lang)
    const correcta = signo(derivada[i])
    const otros = [derivada[i] + 5, derivada[i] - 5, -derivada[i], derivada[i] + 10, derivada[i] - 10, a[i]].map(signo)
    return { ...base, pregunta: q({ a: etiquetas[i] }), marcar: [i], correcta, bruto: derivada[i],
      opciones: shuffle([correcta, ...distractores(correcta, otros)]) }
  }

  if (tipo === 'derivada-max') {
    // La trampa buena y la razón de ser de esta pregunta: el año de más
    // ingresos casi nunca es el de más beneficio, y el distractor natural es
    // justo el año de la barra más alta.
    const mejor = derivada.indexOf(Math.max(...derivada))
    const masAlto = a.indexOf(Math.max(...a))
    const correcta = etiquetas[mejor]
    const otros = [etiquetas[masAlto], ...shuffle(etiquetas)]
    return { ...base, pregunta: q(), correcta,
      opciones: shuffle([correcta, ...distractores(correcta, otros)]) }
  }

  if (tipo === 'cambio-signo') {
    const correcta = etiquetas[corte + 1]
    return { ...base, pregunta: q(), correcta,
      opciones: shuffle([correcta, ...distractores(correcta, shuffle(etiquetas))]) }
  }

  // derivada-tendencia
  const mejora = derivada.at(-1) > derivada[0]
  return { ...base, pregunta: q(),
    correcta: tr3(mejora ? RESP_DERIVADA.mejora : RESP_DERIVADA.empeora, lang),
    opciones: shuffle([tr3(RESP_DERIVADA.mejora, lang), tr3(RESP_DERIVADA.empeora, lang)]) }
}

export function generarPregunta(dif, lang = 'es', ctxId = null) {
  if (dif.familias) {
    const familia = pick(dif.familias)
    if (familia === 'medida') return preguntaDeMedida(dif, lang)
    if (familia === 'grupos') return preguntaDeGrupos(dif, lang)
    if (familia === 'tabla') return preguntaDeTabla(dif, lang)
    return preguntaDePar(dif, lang)
  }
  const ctx = CONTEXTOS[ctxId] ?? CONTEXTOS[pick(CONTEXTO_IDS)]

  // La PREGUNTA elige la forma, y no al revés. Sorteando la forma primero, el
  // máximo caía en el primer o el último punto el 100 % de las veces en fácil
  // (y el 70 % después de añadir los picos): contestar "un extremo" a ciegas
  // ganaba más veces que mirar el gráfico, que es lo contrario de lo que se
  // quiere enseñar. Pidiendo un pico cuando se pregunta por el máximo, baja
  // al 40 % — que es la proporción sana: a veces el máximo SÍ está al final,
  // y descartarlo por sistema sería otra regla que aprenderse sin mirar.
  const tipoPedido = pick(dif.tipos)
  const { tendencia, valores, segunda } = generarDatos(dif, pick(FORMAS_PARA[tipoPedido] ?? SORTEO_TENDENCIA), ctx)
  const n = valores.length
  const añoBase = rng(2010, 2018)
  const etiquetas = ctx.etiquetas(Array.from({ length: n }, (_, i) => String(añoBase + i)), n, lang)

  // Una serie ESTABLE es plana, y sobre una recta horizontal casi ninguna
  // pregunta tiene una respuesta única: el máximo empata con el mínimo, el
  // tramo de mayor subida empata con todos los demás y la variación entre
  // dos años es "+0 hab.", que además de inútil parece un error. Cuando la
  // serie no se mueve, lo único que se puede preguntar de verdad es
  // justamente eso: qué está haciendo.
  // Un pico no "sube" ni "baja": sube y luego baja. Preguntar la tendencia
  // sobre él no tendría una respuesta buena, así que ahí se pregunta por el
  // máximo, el mínimo o lo que cambió — que es justo para lo que sirve.
  const conPico = tendencia === 'pico' || tendencia === 'valle'
  // El tipo pedido manda, salvo que la forma que salió no lo admita: una
  // serie plana solo da para la tendencia y un pico no da para ella.
  const posibles = tendencia === 'estable'
    ? ['tendencia']
    : [tipoPedido, ...dif.tipos].filter(t => (segunda || (t !== 'cruce' && t !== 'serie-mayor'))
      && !(conPico && t === 'tendencia'))

  // "¿En qué tramo creció más?" solo se puede preguntar si alguno crece y UNO
  // crece más que todos los demás. El ruido puede hacer que dos tramos suban
  // exactamente lo mismo, y entonces hay dos respuestas buenas y solo una
  // cuenta. Cuando pasa, se pregunta otra cosa sobre estos mismos datos en
  // vez de rehacerlos: los datos están bien, la pregunta era la que no valía.
  // (Hasta dic-2026 una de cada tres salía sobre una serie que solo bajaba.)
  const saltos = valores.slice(1).map((v, i) => v - valores[i])
  const mayorSalto = Math.max(...saltos)
  const sinTramo = mayorSalto <= 0 || saltos.filter(d => d === mayorSalto).length > 1
  const elegibles = sinTramo ? posibles.filter(t => t !== 'mayor-subida') : posibles
  const tipo = elegibles.includes(tipoPedido) ? tipoPedido
    : pick(elegibles.length > 0 ? elegibles : ['tendencia'])
  const q = t => tr3(T[tipo], lang).replace('{sujeto}', tr3(ctx.sujeto, lang)).replace('{a}', t?.a ?? '').replace('{b}', t?.b ?? '')

  // El eje truncado se reserva a las preguntas de FORMA. En "¿cuánto cambió
  // entre 2015 y 2016?" hay que leer dos valores concretos, y con el eje
  // recortado y sin cifras encima de las barras eso es adivinar, no leer:
  // salían así el 100 % de esas preguntas. Con el máximo o la tendencia no
  // molesta —se comparan alturas, no se miden— y ahí la trampa sigue viva.
  const DE_FORMA = ['tendencia', 'maximo', 'minimo', 'mayor-subida']
  const base = {
    contexto: ctx, etiquetas, valores, segunda, tendencia, tipo,
    ejeTruncado: Boolean(dif.ejeTruncado) && DE_FORMA.includes(tipo),
  }

  if (tipo === 'tendencia') {
    return { ...base, pregunta: q(), correcta: tr3(RESP_TENDENCIA[tendencia], lang),
      opciones: shuffle(TENDENCIAS.map(t => tr3(RESP_TENDENCIA[t], lang))) }
  }

  if (tipo === 'comparar-puntos') {
    // Los dos puntos tienen que estar a distinta altura y no ser vecinos: si
    // son consecutivos en una serie que sube, la respuesta es automática.
    let a = 0, b = n - 1
    for (let intento = 0; intento < 20; intento++) {
      const x = rng(0, n - 3), y = rng(x + 2, n - 1)
      if (valores[x] !== valores[y]) { a = x; b = y; break }
    }
    const alto = valores[a] > valores[b] ? etiquetas[a] : etiquetas[b]
    return { ...base, pregunta: q({ a: etiquetas[a], b: etiquetas[b] }), marcar: [a, b],
      correcta: alto, opciones: shuffle([etiquetas[a], etiquetas[b]]) }
  }
  if (tipo === 'maximo' || tipo === 'minimo') {
    const objetivo = tipo === 'maximo' ? Math.max(...valores) : Math.min(...valores)
    const i = valores.indexOf(objetivo)
    return { ...base, pregunta: q(), correcta: etiquetas[i],
      opciones: shuffle([etiquetas[i], ...distractores(etiquetas[i], shuffle(etiquetas))]) }
  }

  if (tipo === 'variacion') {
    // Los dos puntos tienen que estar a DISTINTA altura. Con una serie
    // monótona eso pasaba solo, pero en un pico la subida y la bajada cruzan
    // el mismo valor dos veces, y entonces la pregunta era "¿cuánto cambió?"
    // con respuesta "+0", que no dice nada.
    let a = 0, b = n - 1
    for (let intento = 0; intento < 20; intento++) {
      const x = rng(0, n - 2), y = rng(x + 1, n - 1)
      if (valores[x] !== valores[y]) { a = x; b = y; break }
    }
    const dif2 = valores[b] - valores[a]
    const signo = d => (d >= 0 ? '+' : '−') + formatear(Math.abs(d), ctx, lang)
    const correcta = signo(dif2)
    // Pool ancho a propósito: con solo tres candidatos, un dif2 de 0 o un
    // sorteo desafortunado hacía que dos coincidieran y la pregunta salía con
    // tres opciones en vez de cuatro (910 veces de 21.000 en la prueba).
    const otros = [dif2 + 2, dif2 - 2, -dif2, dif2 + 5, dif2 - 5, dif2 * 2, dif2 + 9, dif2 - 9]
      .map(signo)
    return { ...base, pregunta: q({ a: etiquetas[a], b: etiquetas[b] }), marcar: [a, b], correcta, bruto: dif2,
      opciones: shuffle([correcta, ...distractores(correcta, otros)]) }
  }

  if (tipo === 'mayor-subida') {
    // El tramo de mayor PENDIENTE, que no es el del valor más alto: es el
    // error más común al leer una gráfica y por eso los distractores son
    // justamente otros tramos reales.
    let mejor = 0, mejorD = -Infinity
    for (let i = 0; i < n - 1; i++) {
      const d = valores[i + 1] - valores[i]
      if (d > mejorD) { mejorD = d; mejor = i }
    }
    const tramo = i => `${etiquetas[i]} → ${etiquetas[i + 1]}`
    const todos = shuffle(Array.from({ length: n - 1 }, (_, i) => tramo(i)))
    return { ...base, pregunta: q(), correcta: tramo(mejor),
      opciones: shuffle([tramo(mejor), ...distractores(tramo(mejor), todos)]) }
  }

  if (tipo === 'cruce') {
    let i = segunda.findIndex((v, k) => v > valores[k])
    if (i < 0) i = n - 1
    return { ...base, pregunta: q(), correcta: etiquetas[i],
      opciones: shuffle([etiquetas[i], ...distractores(etiquetas[i], shuffle(etiquetas))]) }
  }

  if (tipo === 'serie-mayor') {
    const a = rng(0, n - 1)
    const correcta = valores[a] >= segunda[a] ? 'A' : 'B'
    return { ...base, pregunta: q({ a: etiquetas[a] }), marcar: [a], correcta,
      opciones: ['A', 'B'] }
  }

  // porcentaje: se redondea a un múltiplo de 5 y la pregunta dice
  // "aproximadamente", porque exigir el decimal exacto convertiría un
  // ejercicio de lectura en uno de calculadora.
  const a = 0, b = n - 1
  const pct = Math.round(((valores[b] - valores[a]) / valores[a]) * 100 / 5) * 5
  const etiqueta = p => (p >= 0 ? '+' : '−') + Math.abs(p) + ' %'
  const otros = [pct + 10, pct - 10, -pct, pct + 25].map(etiqueta)
  return { ...base, pregunta: q({ a: etiquetas[a], b: etiquetas[b] }), marcar: [a, b], correcta: etiqueta(pct), bruto: pct,
    opciones: shuffle([etiqueta(pct), ...distractores(etiqueta(pct), otros)]) }
}

// ── Por qué ──────────────────────────────────────────────────────────────────
// Lo que se lee al fallar en el juego y al corregir en los exámenes: los números
// del dibujo que llevan a la respuesta. Casi todo son cuentas, que se escriben
// igual en los tres idiomas. Sin punto final: muchas unidades ya lo llevan.
export function explicacion(r, lang = 'es') {
  const { tipo, valores: a, segunda: b, etiquetas, filas } = r
  const t = (es, en, ca) => tr3({ es, en, ca }, lang)
  const signo = (d, escribe = String) => (d > 0 ? '+' : d < 0 ? '−' : '') + escribe(Math.abs(d))
  const promedio = s => s.reduce((x, y) => x + y, 0) / s.length
  const cuenta = s => `(${s.join(' + ')}) ÷ ${s.length} = ${r.correcta}`

  if (r.familia === 'tabla') {
    const resta = f => `${f.gf} − ${f.gc} = ${signo(f.dif)}`
    if (tipo === 'tabla-diferencia') return resta(filas[r.marcarFila])
    // Los dos que se disputan la respuesta, el bueno delante
    return (tipo === 'tabla-ganador' ? filas.slice(0, 2) : [...filas]).sort((x, y) => y.dif - x.dif).slice(0, 2)
      .map(f => `${f.nombre}: ${resta(f)}`).join(' · ')
  }

  if (r.familia === 'relacion') {
    const n = v => miles(v * r.par.escala, lang)
    const resta = i => `${etiquetas[i]}: ${n(a[i])} − ${n(b[i])} = ${signo(r.derivada[i], d => formatear(d, r.par, lang))}`
    const buena = etiquetas.indexOf(r.correcta)
    const cuales = {
      'signo-año': [buena],
      'derivada-valor': r.marcar,
      'derivada-max': [buena, a.indexOf(Math.max(...a))], // y la barra más alta, que es la trampa
      'cambio-signo': [buena - 1, buena],
      'derivada-tendencia': [0, a.length - 1],
    }[tipo]
    return [...new Set(cuales)].map(resta).join(' · ')
  }

  if (r.familia === 'grupos') {
    if (tipo === 'media-de-uno') return cuenta(promedio(a) === r.bruto ? a : b)
    const de = s => (tipo === 'mejor-media'
      ? `${promedio(s)} ${t('de media', 'on average', 'de mitjana')}`
      : `${Math.max(...s)} − ${Math.min(...s)} = ${Math.max(...s) - Math.min(...s)}`)
    return [a, b].map((s, i) => `${r.leyenda[i]}: ${de(s)}`).join(' · ')
  }

  if (r.familia === 'medida') {
    const orden = [...a].sort((x, y) => x - y)
    if (tipo === 'media') return cuenta(a)
    if (tipo === 'mediana') return `${t('De menor a mayor', 'From lowest to highest', 'De més petit a més gran')}: ${orden.join(', ')}. ${t('El del medio es', 'The middle one is', 'El del mig és')} ${orden[(orden.length - 1) / 2]}`
    const media = promedio(a)
    return `${t('La media es', 'The mean is', 'La mitjana és')} ${media}. ${t('Por encima', 'Above it', 'Per sobre')}: ${new Intl.ListFormat(lang).format(orden.filter(v => v > media).map(String))}`
  }

  // Una sola serie: lo que vale cada punto que decide
  const vale = i => formatear(a[i], r.contexto, lang)
  const n = v => miles(v * r.contexto.escala, lang)
  const [i, j] = r.marcar ?? [0, a.length - 1]
  switch (tipo) {
    case 'maximo': return `${t('El punto más alto es', 'The highest point is', 'El punt més alt és')} ${r.correcta}: ${vale(etiquetas.indexOf(r.correcta))}`
    case 'minimo': return `${t('El punto más bajo es', 'The lowest point is', 'El punt més baix és')} ${r.correcta}: ${vale(etiquetas.indexOf(r.correcta))}`
    case 'variacion': return `${n(a[j])} − ${n(a[i])} = ${r.correcta}`
    case 'porcentaje': return `(${n(a[j])} − ${n(a[i])}) ÷ ${n(a[i])} ≈ ${r.correcta}`
    case 'mayor-subida': {
      const sube = Math.max(...a.slice(1).map((v, k) => v - a[k]))
      return `${r.correcta}: ${signo(sube, d => formatear(d, r.contexto, lang))} · ${t('Ningún otro tramo sube tanto', 'No other stretch rises as much', 'Cap altre tram puja tant')}`
    }
    default: return `${etiquetas[i]}: ${vale(i)} · ${etiquetas[j]}: ${vale(j)}` // tendencia y comparar-puntos
  }
}

// ── Los temas, para los exámenes ────────────────────────────────────────────
// El juego mezcla todo a contrarreloj; un examen sirve para lo contrario:
// repasar UNA cosa sin prisa. Mismo motor, misma generación y las mismas
// garantías —así "media" significa exactamente lo mismo en los dos sitios—,
// pero cada examen se queda con su familia de preguntas.
//
// Los tres niveles de cada examen no cambian el tipo de pregunta, cambian el
// TAMAÑO del problema: más puntos en la serie, más filas en la tabla, más
// valores que promediar. Es la única forma honesta de graduar algo que ya
// está acotado a un tema.
export const TEMAS_EXAMEN = {
  tendencia: {
    label: { es: 'Tendencias y extremos', en: 'Trends and extremes', ca: 'Tendències i extrems' },
    niveles: {
      facil:   { n: 5, ruido: 0, ejeTruncado: false, tipos: ['tendencia', 'maximo', 'minimo', 'comparar-puntos'] },
      medio:   { n: 6, ruido: 1, ejeTruncado: true,  tipos: ['tendencia', 'maximo', 'minimo', 'comparar-puntos'] },
      // Difícil suelta 'comparar-puntos': es la lectura previa a todo lo demás
      // (dos puntos, cuál es mayor) y solo tiene DOS opciones, así que en el
      // nivel alto era una de cada cuatro preguntas que se aprobaba a cara o
      // cruz. Lo que sube aquí no es solo el tamaño, es también el suelo.
      dificil: { n: 8, ruido: 2, ejeTruncado: true,  tipos: ['tendencia', 'maximo', 'minimo'] },
    },
  },
  variacion: {
    label: { es: 'Variaciones y porcentajes', en: 'Changes and percentages', ca: 'Variacions i percentatges' },
    niveles: {
      facil:   { n: 5, ruido: 0, ejeTruncado: false, tipos: ['variacion'] },
      medio:   { n: 6, ruido: 1, ejeTruncado: false, tipos: ['variacion', 'mayor-subida'] },
      dificil: { n: 8, ruido: 2, ejeTruncado: false, tipos: ['variacion', 'mayor-subida', 'porcentaje'] },
    },
  },
  relacion: {
    label: { es: 'Dos series: beneficio y saldo', en: 'Two series: profit and balance', ca: 'Dues sèries: benefici i saldo' },
    niveles: {
      // Fácil incluye 'derivada-valor' —restar dos barras para sacar UN
      // beneficio— porque es de lo que va el tema y los valores van escritos
      // encima de las barras: es una resta leída, no una medida. Sin ella el
      // nivel se quedaba en dos preguntas y una de las dos era de dos opciones.
      facil:   { n: 4, familias: ['relacion'], tipos: ['signo-año', 'derivada-valor', 'derivada-tendencia'] },
      medio:   { n: 5, familias: ['relacion'], tipos: ['signo-año', 'derivada-valor', 'derivada-tendencia', 'cambio-signo'] },
      dificil: { n: 6, familias: ['relacion'], tipos: ['signo-año', 'derivada-valor', 'derivada-max', 'cambio-signo', 'derivada-tendencia'] },
    },
  },
  medida: {
    label: { es: 'Media y mediana en gráficos', en: 'Mean and median from charts', ca: 'Mitjana i mediana en gràfics' },
    niveles: {
      // Las listas van con repeticiones a propósito, como SORTEO_TENDENCIA: el
      // sorteo es uniforme sobre el array, así que repetir una entrada le da
      // más peso. Hacen falta dos pesos:
      //   · 'medida' el doble que 'grupos', porque TODAS las de grupos son de
      //     dos opciones (A o B) y sin esto la mitad del examen se aprobaba a
      //     cara o cruz;
      //   · 'media' el doble que 'sobre-media', porque "¿cuántas barras quedan
      //     por encima?" es UNA frase fija y salía cinco veces literalmente
      //     igual en un examen de diez.
      facil:   { familias: ['medida'], nMedida: 5, tiposMedida: ['media', 'media', 'sobre-media'] },
      medio:   { familias: ['medida', 'medida', 'grupos'], nMedida: 5, tiposMedida: ['media', 'mediana', 'sobre-media'], tiposGrupos: ['mejor-media', 'mas-regular'] },
      dificil: { familias: ['medida', 'medida', 'grupos'], nMedida: 7, tiposMedida: ['media', 'mediana', 'sobre-media'], tiposGrupos: ['mejor-media', 'mas-regular', 'media-de-uno'] },
    },
  },
  tabla: {
    label: { es: 'Clasificaciones y desempates', en: 'Tables and tiebreakers', ca: 'Classificacions i desempats' },
    niveles: {
      facil:   { familias: ['tabla'], nFilas: 3, tiposTabla: ['tabla-diferencia', 'tabla-ganador'] },
      medio:   { familias: ['tabla'], nFilas: 4, tiposTabla: ['tabla-ganador', 'tabla-diferencia', 'tabla-mejor-dif'] },
      dificil: { familias: ['tabla'], nFilas: 5, tiposTabla: ['tabla-ganador', 'tabla-diferencia', 'tabla-mejor-dif'] },
    },
  },
}

export const TEMA_EXAMEN_IDS = Object.keys(TEMAS_EXAMEN)

// Una ronda del examen del tema `temaId` en el nivel `nivel`. Es lo único que
// necesitan las páginas de examen: el resto (opciones, garantías, idiomas) ya
// lo da generarPregunta.
export function rondaDeExamen(temaId, nivel, lang = 'es') {
  const tema = TEMAS_EXAMEN[temaId]
  return generarPregunta(tema.niveles[nivel] ?? tema.niveles.medio, lang)
}
