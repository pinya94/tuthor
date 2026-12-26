// ── Registro central de juegos ───────────────────────────────────────────────
// Fuente única de verdad para todo juego que guarda stats (saveActivity).
// La clave es el `game` id usado en Firestore (users/*/stats, leaderboards).
//
// Para añadir un juego nuevo:
//   1. Añade una entrada aquí (label, emoji, subject, coins).
//   2. En la página del juego: computeCoins(id, result) → saveActivity + CoinsAnimation.
// Con eso el juego aparece en el perfil y reparte monedas de forma consistente.
//
// `coins(result)` recibe lo que el juego sepa de la partida (score, correct,
// total, diff...) y devuelve las monedas ganadas. saveActivity aplica un tope
// global de 500 como red de seguridad.

const DEFAULT_COINS = ({ score }) => Math.min(Math.floor((score || 0) / 10), 200)

export const GAMES = {
  'tuthor-time': {
    label: { es: 'Tuthor Time', en: 'Tuthor Time', ca: 'Tuthor Time' },
    emoji: '🕰️',
    subject: 'historia',
    route: '/juegos/tuthor-time',
    // iframe externo sin puntuación: recompensa el tiempo de estudio
    // (5 monedas/min, tope 100) para que jugarlo no sea el único juego
    // del catálogo que "no renta".
    coins: ({ timeSpent = 0 } = {}) => Math.min(Math.floor(timeSpent / 60) * 5, 100),
  },
  'tuthor-time-roguelike': {
    label: { es: 'Tuthor Time Roguelike', en: 'Tuthor Time RL', ca: 'Tuthor Time Roguelike' },
    emoji: '⚡',
    subject: 'historia',
    route: '/juegos/tuthor-time',
    coins: DEFAULT_COINS,
  },
  'orden-temporal': {
    label: { es: 'Línea Temporal', en: 'Timeline', ca: 'Línia Temporal' },
    emoji: '📜',
    subject: 'historia',
    route: '/juegos/linea-temporal',
    coins: DEFAULT_COINS,
  },
  'por-que-paso': {
    label: { es: '¿Por Qué Pasó?', en: 'Why Did It Happen?', ca: 'Per Què Va Passar?' },
    emoji: '🗝️',
    subject: 'historia',
    route: '/juegos/por-que-paso',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'quien-es-quien': {
    label: { es: '¿Quién es Quién?', en: 'Who is Who?', ca: 'Qui és qui?' },
    emoji: '🕵️',
    subject: 'historia',
    route: '/juegos/quien-es-quien',
    coins: DEFAULT_COINS,
  },
  'portadas': {
    label: { es: 'Portadas', en: 'Headlines', ca: 'Portades' },
    emoji: '📰',
    subject: 'historia',
    route: '/juegos/portadas',
    coins: DEFAULT_COINS,
  },
  'georush': {
    label: { es: 'GeoRush', en: 'GeoRush', ca: 'GeoRush' },
    emoji: '🌍',
    subject: 'geografia',
    route: '/juegos/georush',
    coins: DEFAULT_COINS,
  },
  'geomapa': {
    label: { es: 'GeoMapa', en: 'GeoMap', ca: 'GeoMapa' },
    emoji: '🗺️',
    subject: 'geografia',
    route: '/juegos/geomapa',
    coins: DEFAULT_COINS,
  },
  'matematicas': {
    label: { es: 'Cálculo Mental', en: 'Mental Maths', ca: 'Càlcul Mental' },
    emoji: '🧮',
    subject: 'matematicas',
    route: '/estudiar/matematicas',
    coins: DEFAULT_COINS,
  },
  'acercate-clasico': {
    label: { es: 'Acércate (Clásico)', en: 'Target Number', ca: "Acosta't (Clàssic)" },
    emoji: '🎯',
    subject: 'matematicas',
    route: '/juegos/acercate',
    // diff = distancia al objetivo: exacto 100, cerca 50, lejos 0
    coins: ({ diff }) => (diff === 0 ? 100 : diff <= 2 ? 50 : 0),
  },
  'acercate-roguelike': {
    label: { es: 'Acércate (Roguelike)', en: 'Target Number RL', ca: "Acosta't (Roguelike)" },
    emoji: '🎲',
    subject: 'matematicas',
    route: '/juegos/acercate',
    coins: DEFAULT_COINS,
  },
  'numpath': {
    label: { es: 'NumPath', en: 'NumPath', ca: 'NumPath' },
    emoji: '🔢',
    subject: 'matematicas',
    route: '/juegos/numpath',
    coins: DEFAULT_COINS,
  },
  'menor-a-mayor': {
    label: { es: 'De Menor a Mayor', en: 'Least to Greatest', ca: 'De Menor a Major' },
    emoji: '📶',
    subject: 'matematicas',
    route: '/juegos/menor-a-mayor',
    // aciertos × puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'reloj-horas': {
    label: { es: '¿Qué hora es?', en: 'What time is it?', ca: 'Quina hora és?' },
    emoji: '🕐',
    subject: 'matematicas',
    route: '/juegos/reloj-horas',
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'el-cambio': {
    label: { es: 'El Cambio', en: 'The Change', ca: 'El Canvi' },
    emoji: '💶',
    subject: 'matematicas',
    route: '/juegos/el-cambio',
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'numeros-romanos': {
    label: { es: 'Números Romanos', en: 'Roman Numerals', ca: 'Números Romans' },
    emoji: '🏛️',
    subject: 'matematicas',
    route: '/juegos/numeros-romanos',
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'escalera-unidades': {
    label: { es: 'La Escalera de Unidades', en: 'The Unit Staircase', ca: 'L\'Escala d\'Unitats' },
    emoji: '🔟',
    subject: 'matematicas',
    route: '/juegos/escalera-unidades',
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'redondeo': {
    label: { es: 'Redondeo', en: 'Rounding', ca: 'Arrodoniment' },
    emoji: '📍',
    subject: 'matematicas',
    route: '/juegos/redondeo',
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'tablas-multiplicar': {
    label: { es: 'Tablas de Multiplicar', en: 'Times Tables', ca: 'Taules de Multiplicar' },
    emoji: '✖️',
    subject: 'matematicas',
    route: '/juegos/tablas-multiplicar',
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'rebajas': {
    label: { es: 'Rebajas', en: 'Sale!', ca: 'Rebaixes' },
    emoji: '🛍️',
    subject: 'matematicas',
    route: '/juegos/rebajas',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'sigue-serie': {
    label: { es: 'Sigue la Serie', en: 'Next in Line', ca: 'Segueix la Sèrie' },
    emoji: '🐚',
    subject: 'matematicas',
    route: '/juegos/sigue-serie',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'escala-universo': {
    label: { es: 'Escala del Universo', en: 'Universe Scale', ca: 'Escala de l’Univers' },
    emoji: '🔭',
    subject: 'matematicas',
    route: '/juegos/escala-universo',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'angulo-recto': {
    label: { es: 'Ángulo Recto', en: 'Right Angle', ca: 'Angle Recte' },
    emoji: '📐',
    subject: 'matematicas',
    route: '/juegos/angulo-recto',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'bloques-primos': {
    label: { es: 'Bloques Primos', en: 'Prime Blocks', ca: 'Blocs Primers' },
    emoji: '🧱',
    subject: 'matematicas',
    route: '/juegos/bloques-primos',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'reparte-pastel': {
    label: { es: 'Reparte el Pastel', en: 'Slice the Cake', ca: 'Reparteix el Pastís' },
    emoji: '🍰',
    subject: 'matematicas',
    route: '/juegos/reparte-pastel',
    coins: DEFAULT_COINS,
  },
  'salta-recta': {
    label: { es: 'Salta la Recta', en: 'Jump the Number Line', ca: 'Salta la Recta' },
    emoji: '🐸',
    subject: 'matematicas',
    route: '/juegos/salta-recta',
    coins: DEFAULT_COINS,
  },
  'lee-el-grafico': {
    label: { es: 'Lee el Gráfico', en: 'Read the Chart', ca: 'Llegeix el Gràfic' },
    emoji: '📉',
    subject: 'matematicas',
    route: '/juegos/lee-el-grafico',
    coins: DEFAULT_COINS,
  },
  'estadistico-expres': {
    label: { es: 'Estadístico Exprés', en: 'Quick Statistician', ca: 'Estadístic Exprés' },
    emoji: '📊',
    subject: 'matematicas',
    route: '/juegos/estadistico-expres',
    coins: DEFAULT_COINS,
  },
  'trayectoria': {
    label: { es: 'Trayectoria', en: 'Trajectory', ca: 'Trajectòria' },
    emoji: '⚽',
    subject: 'matematicas',
    route: '/juegos/trayectoria',
    coins: DEFAULT_COINS,
  },
  'portero': {
    label: { es: 'El Portero', en: 'The Goalkeeper', ca: 'El Porter' },
    emoji: '🥅',
    subject: 'matematicas',
    route: '/juegos/portero',
    coins: DEFAULT_COINS,
  },
  'intruso': {
    label: { es: 'El Intruso', en: 'The Odd One Out', ca: "L'Intrús" },
    emoji: '🔍',
    subject: 'lengua',
    route: '/juegos/intruso',
    // % de aciertos sobre 150 monedas máx
    coins: ({ correct, total }) => (total > 0 ? Math.round((correct / total) * 150) : 0),
  },
  'mas-o-menos': {
    label: { es: '¿Más o Menos?', en: 'More or Less?', ca: 'Més o Menys?' },
    emoji: '🆚',
    subject: 'geografia',
    route: '/juegos/mas-o-menos',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'mas-lejos': {
    label: { es: '¿Más Lejos?', en: 'Further Away?', ca: 'Més Lluny?' },
    emoji: '✈️',
    subject: 'geografia',
    route: '/juegos/mas-lejos',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'continentes-oceanos': {
    label: { es: 'Continentes y Océanos', en: 'Continents and Oceans', ca: 'Continents i Oceans' },
    emoji: '🌍',
    subject: 'geografia',
    route: '/juegos/continentes-oceanos',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'puzle-mapa': {
    label: { es: 'Puzle de Mapas', en: 'Map Puzzle', ca: 'Puzle de Mapes' },
    emoji: '🧩',
    subject: 'geografia',
    route: '/juegos/puzle-mapa',
    // piezas colocadas × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'que-hora-es': {
    label: { es: '¿Qué Hora Es Allí?', en: 'What Time Is It There?', ca: 'Quina Hora És Allà?' },
    emoji: '🕒',
    subject: 'geografia',
    route: '/juegos/que-hora-es',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'quien-desafina': {
    label: { es: '¿Quién Desafina?', en: 'Who’s Out of Tune?', ca: 'Qui Desafina?' },
    emoji: '🎶',
    subject: 'musica',
    route: '/juegos/quien-desafina',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'escalas-acordes': {
    label: { es: 'Escalas y Acordes', en: 'Scales and Chords', ca: 'Escales i Acords' },
    emoji: '🎹',
    subject: 'musica',
    route: '/juegos/escalas-acordes',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'toca-con-la-orquesta': {
    label: { es: 'Toca con la Orquesta', en: 'Play with the Orchestra', ca: 'Toca amb l’Orquestra' },
    emoji: '🎻',
    subject: 'musica',
    route: '/juegos/toca-con-la-orquesta',
    // Por estrellas (% de notas bien: ⭐ 60, ⭐⭐ 85, ⭐⭐⭐ 95; los mismos umbrales
    // que UMBRALES_ESTRELLAS de lib/tocaOrquesta, comprobado en su test)
    coins: ({ score = 0 } = {}) => [0, 5, 10, 20][[60, 85, 95].filter(u => score >= u).length],
  },
  'la-orquesta': {
    label: { es: 'La Orquesta', en: 'The Orchestra', ca: 'L’Orquestra' },
    emoji: '🎻',
    subject: 'musica',
    route: '/juegos/la-orquesta',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'compas-completo': {
    label: { es: 'Compás Completo', en: 'Full Bar', ca: 'Compàs Complet' },
    emoji: '🥁',
    subject: 'musica',
    route: '/juegos/compas-completo',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'pentagrama-path': {
    label: { es: 'Pentagrama Path', en: 'Pentagrama Path', ca: 'Pentagrama Path' },
    emoji: '🎼',
    subject: 'musica',
    route: '/juegos/pentagrama-path',
    // puntos por nota leída (100 máx/nota, con multiplicador de racha) → hasta 200 monedas
    coins: DEFAULT_COINS,
  },
  'cuentas-claras': {
    label: { es: 'Cuentas Claras', en: 'Money Matters', ca: 'Comptes Clars' },
    emoji: '🐷',
    subject: 'economia',
    route: '/juegos/cuentas-claras',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'punto-muerto': {
    label: { es: 'Punto Muerto', en: 'Break-Even', ca: 'Punt Mort' },
    emoji: '🏭',
    subject: 'economia',
    route: '/juegos/punto-muerto',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'oferta-demanda': {
    label: { es: 'Oferta y demanda', en: 'Supply and Demand', ca: 'Oferta i demanda' },
    emoji: '🛒',
    subject: 'economia',
    route: '/juegos/oferta-demanda',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'spicy': {
    label: { es: 'Spicy', en: 'Spicy', ca: 'Spicy' },
    emoji: '🌶️',
    subject: 'economia',
    route: '/juegos/spicy',
    // nota financiera 0-10000 → hasta 200 monedas con nota ≥ 2000
    coins: DEFAULT_COINS,
  },
  'ojo-al-mensaje': {
    label: { es: 'Ojo al Mensaje', en: 'Check the Message', ca: 'Ull al Missatge' },
    emoji: '🎣',
    subject: 'vida-practica',
    route: '/juegos/ojo-al-mensaje',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'senal-a-senal': {
    label: { es: 'Señal a Señal', en: 'Sign by Sign', ca: 'Senyal a Senyal' },
    emoji: '🚸',
    subject: 'vida-practica',
    route: '/juegos/senal-a-senal',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'reaccion': {
    label: { es: 'Reacción', en: 'Reacción', ca: 'Reacció' },
    emoji: '🚑',
    subject: 'vida-practica',
    route: '/juegos/reaccion',
    // puntuación / 5 (tope 200), menos 15 monedas por cada decisión peligrosa
    coins: ({ score = 0, peligrosas = 0 } = {}) => Math.min(score / 5, 200) - peligrosas * 15,
  },
  'fuerza-neta': {
    label: { es: 'Fuerza Neta', en: 'Net Force', ca: 'Força Neta' },
    emoji: '🧭',
    subject: 'fisica',
    route: '/juegos/fuerza-neta',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'balanza': {
    label: { es: 'Balanza', en: 'Balance', ca: 'Balança' },
    emoji: '⚖️',
    subject: 'fisica',
    route: '/juegos/balanza',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'circuito-cerrado': {
    label: { es: 'Circuito Cerrado', en: 'Circuit Complete', ca: 'Circuit Complet' },
    emoji: '💡',
    subject: 'fisica',
    route: '/juegos/circuito-cerrado',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'rayo-de-luz': {
    label: { es: 'Rayo de Luz', en: 'Light Beam', ca: 'Raig de Llum' },
    emoji: '🔦',
    subject: 'fisica',
    route: '/juegos/rayo-de-luz',
    // 10-25 puntos por tablero → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'el-laboratorio': {
    label: { es: 'El Laboratorio', en: 'The Lab', ca: 'El Laboratori' },
    emoji: '🥼',
    subject: 'quimica',
    route: '/juegos/el-laboratorio',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'nombra-compuesto': {
    label: { es: 'Nombra el compuesto', en: 'Name the Compound', ca: 'Anomena el compost' },
    emoji: '🔣',
    subject: 'quimica',
    route: '/juegos/nombra-compuesto',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'cadena-carbono': {
    label: { es: 'Cadena de Carbono', en: 'Carbon Chain', ca: 'Cadena de Carboni' },
    emoji: '⛓️',
    subject: 'quimica',
    route: '/juegos/cadena-carbono',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'bajo-presion': {
    label: { es: 'Bajo Presión', en: 'Under Pressure', ca: 'Sota Pressió' },
    emoji: '🎈',
    subject: 'quimica',
    route: '/juegos/bajo-presion',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'construye-atomo': {
    label: { es: 'Construye el Átomo', en: 'Build the Atom', ca: 'Construeix l’Àtom' },
    emoji: '⚛️',
    subject: 'quimica',
    route: '/juegos/construye-atomo',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'receta-quimica': {
    label: { es: 'La Receta Química', en: 'The Chemical Recipe', ca: 'La Recepta Química' },
    emoji: '🥣',
    subject: 'quimica',
    route: '/juegos/receta-quimica',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'que-enlace': {
    label: { es: '¿Qué Enlace?', en: 'Which Bond?', ca: 'Quin Enllaç?' },
    emoji: '🔗',
    subject: 'quimica',
    route: '/juegos/que-enlace',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'prepara-disolucion': {
    label: { es: 'Prepara la Disolución', en: 'Make the Solution', ca: 'Prepara la Dissolució' },
    emoji: '💧',
    subject: 'quimica',
    route: '/juegos/prepara-disolucion',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'medidor-ph': {
    label: { es: 'Medidor de pH', en: 'pH Meter', ca: 'Mesurador de pH' },
    emoji: '🧪',
    subject: 'quimica',
    route: '/juegos/medidor-ph',
    // 10-15 puntos por acierto → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'placas-movimiento': {
    label: { es: 'Placas en Movimiento', en: 'Moving Plates', ca: 'Plaques en Moviment' },
    emoji: '🌋',
    subject: 'geologia',
    route: '/juegos/placas-movimiento',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  brote: {
    label: { es: '¡Brote!', en: 'Outbreak!', ca: 'Brot!' },
    emoji: '🦠',
    subject: 'biologia',
    route: '/juegos/brote',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'arbol-vida': {
    label: { es: 'Árbol de la Vida', en: 'Tree of Life', ca: 'Arbre de la Vida' },
    emoji: '🦒',
    subject: 'biologia',
    route: '/juegos/arbol-vida',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'ciclo-rocas': {
    label: { es: 'Ciclo de las rocas', en: 'The Rock Cycle', ca: 'Cicle de les roques' },
    emoji: '⛰️',
    subject: 'geologia',
    route: '/juegos/ciclo-rocas',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'el-tiempo': {
    label: { es: 'El Tiempo', en: 'The Weather', ca: 'El Temps' },
    emoji: '🌦️',
    subject: 'geologia',
    route: '/juegos/el-tiempo',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'newton-accion': {
    label: { es: 'Newton en Acción', en: 'Newton in Action', ca: 'Newton en Acció' },
    emoji: '🍎',
    subject: 'fisica',
    route: '/juegos/newton-accion',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'termometro': {
    label: { es: 'Termómetro', en: 'Thermometer', ca: 'Termòmetre' },
    emoji: '🌡️',
    subject: 'fisica',
    route: '/juegos/termometro',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'cadena-energia': {
    label: { es: 'Cadena de energía', en: 'Energy Chain', ca: 'Cadena d’energia' },
    emoji: '🔆',
    subject: 'fisica',
    route: '/juegos/cadena-energia',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'lee-el-movimiento': {
    label: { es: 'Lee el movimiento', en: 'Read the Motion', ca: 'Llegeix el moviment' },
    emoji: '🏁',
    subject: 'fisica',
    route: '/juegos/lee-el-movimiento',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'engranajes': {
    label: { es: 'Engranajes', en: 'Gears', ca: 'Engranatges' },
    emoji: '⚙️',
    subject: 'fisica',
    route: '/juegos/engranajes',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'flota-o-se-hunde': {
    label: { es: '¿Flota o se hunde?', en: 'Float or Sink?', ca: 'Sura o s’enfonsa?' },
    emoji: '🚢',
    subject: 'fisica',
    route: '/juegos/flota-o-se-hunde',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'clave-dicotomica': {
    label: { es: 'Clave dicotómica', en: 'Dichotomous Key', ca: 'Clau dicotòmica' },
    emoji: '🔎',
    subject: 'biologia',
    route: '/juegos/clave-dicotomica',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'lee-la-etiqueta': {
    label: { es: 'Lee la Etiqueta', en: 'Read the Label', ca: 'Llegeix l’Etiqueta' },
    emoji: '🏷️',
    subject: 'biologia',
    route: '/juegos/lee-la-etiqueta',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'analiza-frases': {
    label: { es: 'Analiza la Frase', en: 'Sentence Detective', ca: 'Analitza la Frase' },
    emoji: '🧐',
    subject: 'lengua',
    route: '/juegos/analiza-frases',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'balanza-ecuaciones': {
    label: { es: 'Átomos en Equilibrio', en: 'Atoms in Balance', ca: 'Àtoms en Equilibri' },
    emoji: '⚗️',
    subject: 'quimica',
    route: '/juegos/balanza-ecuaciones',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'encuentra-elemento': {
    label: { es: 'Encuentra el Elemento', en: 'Find the Element', ca: 'Troba l\'Element' },
    emoji: '🔬',
    subject: 'quimica',
    route: '/juegos/encuentra-elemento',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'funciones-grafica': {
    label: { es: 'Caza la Función', en: 'Function Hunt', ca: 'Caça la Funció' },
    emoji: '📈',
    subject: 'matematicas',
    route: '/juegos/funciones-grafica',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  // 'genetica' ya es el id del examen teórico de biología (exams.js), así que
  // el juego lleva sufijo para no pisarle las stats.
  'genetica-juego': {
    label: { es: 'Genética', en: 'Genetics', ca: 'Genètica' },
    emoji: '🧬',
    subject: 'biologia',
    route: '/juegos/genetica',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'que-ves': {
    label: { es: '¿Qué Ves?', en: 'What Can You See?', ca: 'Què Hi Veus?' },
    emoji: '👀',
    subject: 'ingles',
    route: '/juegos/que-ves',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'ordena-frase': {
    label: { es: 'Ordena la Frase', en: 'Word Order', ca: 'Ordena la Frase' },
    emoji: '🔤',
    subject: 'ingles',
    route: '/juegos/ordena-frase',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'pieza-que-falta': {
    label: { es: 'La Pieza que Falta', en: 'Missing Piece', ca: 'La Peça que Falta' },
    emoji: '🧩',
    subject: 'ingles',
    route: '/juegos/pieza-que-falta',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'dilo-en-ingles': {
    label: { es: 'Dilo en Inglés', en: 'Dilo en Inglés', ca: 'Dilo en Inglés' },
    emoji: '🎙️',
    subject: 'ingles',
    route: '/juegos/dilo-en-ingles',
    idiomas: ['es'], // pistas y correcciones en castellano (para hispanohablantes)
    // 20 por frase perfecta, 12 si se entiende → hasta 20 monedas por situación
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 5), 40),
  },
  'maquina-loca': {
    label: { es: 'La Máquina Loca', en: 'The Crazy Machine', ca: 'La Màquina Boja' },
    emoji: '🤖',
    subject: 'ingles',
    route: '/juegos/maquina-loca',
    // aciertos × 10 (solo) o hasta 200 (pareja) → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'el-mensajero': {
    label: { es: 'El Mensajero', en: 'The Messenger', ca: 'El Missatger' },
    emoji: '📨',
    subject: 'ingles',
    route: '/juegos/el-mensajero',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'verbos-irregulares': {
    label: { es: 'Verbos Irregulares', en: 'Irregular Verbs', ca: 'Verbs Irregulars' },
    emoji: '🔁',
    subject: 'ingles',
    route: '/juegos/verbos-irregulares',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'la-fiesta': {
    label: { es: 'La Fiesta', en: 'Party Planner', ca: 'La Festa' },
    emoji: '🎉',
    subject: 'matematicas',
    route: '/juegos/la-fiesta',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'cruce-rectas': {
    label: { es: 'Cruce de Rectas', en: 'Line Crossing', ca: 'Encreuament de Rectes' },
    emoji: '✖️',
    subject: 'matematicas',
    route: '/juegos/cruce-rectas',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'cuanto-cabe': {
    label: { es: '¿Cuánto Cabe?', en: 'How Much Fits?', ca: 'Quant Hi Cap?' },
    emoji: '📦',
    subject: 'matematicas',
    route: '/juegos/cuanto-cabe',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'construye-figura': {
    label: { es: 'Construye la Figura', en: 'Build the Shape', ca: 'Construeix la Figura' },
    emoji: '🔲',
    subject: 'matematicas',
    route: '/juegos/construye-figura',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'caza-la-raiz': {
    label: { es: 'Caza la Raíz', en: 'Root Hunt', ca: 'Caça l’Arrel' },
    emoji: '🌱',
    subject: 'matematicas',
    route: '/juegos/caza-la-raiz',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'balanza-algebraica': {
    label: { es: 'Balanza Algebraica', en: 'Algebra Balance', ca: 'Balança Algebraica' },
    emoji: '⚖️',
    subject: 'matematicas',
    route: '/juegos/balanza-algebraica',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'epocas-historicas': {
    label: { es: '¿Qué Época Es?', en: 'What Era Is This?', ca: 'Quina Època És?' },
    emoji: '🏺',
    subject: 'historia',
    route: '/juegos/epocas-historicas',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'orbita': {
    label: { es: 'Órbita', en: 'Orbit', ca: 'Òrbita' },
    emoji: '🛰️',
    subject: 'geologia',
    route: '/juegos/orbita',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'mide-el-verso': {
    label: { es: 'Mide el verso', en: 'Measure the Verse', ca: 'Mesura el vers' },
    emoji: '✒️',
    subject: 'lengua',
    route: '/juegos/mide-el-verso',
    idiomas: ['es'], // métrica castellana: ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'la-galeria': {
    label: { es: 'La Galería', en: 'The Gallery', ca: 'La Galeria' },
    emoji: '🖼️',
    subject: 'arte',
    route: '/juegos/la-galeria',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'que-estilo': {
    label: { es: '¿Qué estilo es?', en: 'What Style Is It?', ca: 'Quin estil és?' },
    emoji: '⛪',
    subject: 'arte',
    route: '/juegos/que-estilo',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'climograma': {
    label: { es: 'Climograma', en: 'Climate Graph', ca: 'Climograma' },
    emoji: '🌧️',
    subject: 'geografia',
    route: '/juegos/climograma',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'tabla-verdad': {
    label: { es: 'Tabla de Verdad', en: 'Truth Table', ca: 'Taula de Veritat' },
    emoji: '🧠',
    subject: 'filosofia',
    route: '/juegos/tabla-verdad',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'quien-lo-penso': {
    label: { es: '¿Quién lo Pensó?', en: 'Who Thought It?', ca: 'Qui ho va Pensar?' },
    emoji: '🦉',
    subject: 'filosofia',
    route: '/juegos/quien-lo-penso',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'quien-decide': {
    label: { es: '¿Quién Decide?', en: 'Who Decides?', ca: 'Qui Decideix?' },
    emoji: '🗳️',
    subject: 'geografia',
    route: '/juegos/quien-decide',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'europa-27': {
    label: { es: 'Europa a 27', en: 'Europe of 27', ca: 'Europa a 27' },
    emoji: '⭐',
    subject: 'geografia',
    route: '/juegos/europa-27',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'rios-montanas': {
    label: { es: 'Ríos y Montañas', en: 'Rivers and Mountains', ca: 'Rius i Muntanyes' },
    emoji: '🏞️',
    subject: 'geografia',
    route: '/juegos/rios-montanas',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'piramide-poblacion': {
    label: { es: 'Pirámide de población', en: 'Population Pyramid', ca: 'Piràmide de població' },
    emoji: '👥',
    subject: 'geografia',
    route: '/juegos/piramide-poblacion',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'coordenadas': {
    label: { es: 'Coordenadas', en: 'Coordinates', ca: 'Coordenades' },
    emoji: '🌐',
    subject: 'geografia',
    route: '/juegos/coordenadas',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'ojo-y-oido': {
    label: { es: 'Ojo y Oído', en: 'Eye and Ear', ca: 'Ull i Orella' },
    emoji: '👂',
    subject: 'biologia',
    route: '/juegos/ojo-y-oido',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'rayos-x': {
    label: { es: 'Rayos X', en: 'X-Ray', ca: 'Raigs X' },
    emoji: '🧠',
    subject: 'biologia',
    route: '/juegos/rayos-x',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'cambio-estado': {
    label: { es: 'Cambio de Estado', en: 'Change of State', ca: 'Canvi d\'Estat' },
    emoji: '🌡️',
    subject: 'quimica',
    route: '/juegos/cambio-estado',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'corrige-el-texto': {
    label: { es: 'Corrige el Texto', en: 'Spot the Mistakes', ca: 'Corregeix el Text' },
    emoji: '🔍',
    subject: 'lengua',
    route: '/juegos/corrige-el-texto',
    // Aquí no hay aciertos que contar: la nota ES el tiempo, y los puntos ya
    // vienen de restarlo (puntosDe en lib/corrigeTexto). Se aplica la misma
    // conversión de siempre para que 250 puntos valgan lo mismo aquí que en
    // cualquier otro juego.
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'la-biblioteca': {
    label: { es: 'La Biblioteca', en: 'La Biblioteca', ca: 'La Biblioteca' },
    emoji: '📚',
    subject: 'lengua',
    route: '/juegos/la-biblioteca',
    idiomas: ['es'], // literatura en lengua castellana: ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'detective-textos': {
    label: { es: 'Detective de Textos', en: 'Detective de Textos', ca: 'Detective de Textos' },
    emoji: '📑',
    subject: 'lengua',
    route: '/juegos/detective-textos',
    idiomas: ['es'], // fragmentos en castellano: ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  cazafiguras: {
    label: { es: 'Cazafiguras', en: 'Cazafiguras', ca: 'Cazafiguras' },
    emoji: '🎭',
    subject: 'lengua',
    route: '/juegos/cazafiguras',
    idiomas: ['es'], // versos y frases en castellano: ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'codice-robado': {
    label: { es: 'El Códice Robado', en: 'El Códice Robado', ca: 'El Códice Robado' },
    emoji: '📖',
    subject: 'historia',
    route: '/juegos/codice-robado',
    idiomas: ['es'], // escape room de Historia de España con guion en castellano
    escape: true,    // es un escape room: etiqueta propia en el catálogo
    // 600 por resolverlo + los segundos que sobran del reloj → hasta 150 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 22), 150),
  },
  'taller-congelado': {
    label: { es: 'El Taller Congelado', en: 'El Taller Congelado', ca: 'El Taller Glaçat' },
    emoji: '🎁',
    subject: 'matematicas',
    route: '/juegos/taller-congelado',
    idiomas: ['es', 'ca'], // escape room de Navidad con guion en castellano y catalán
    escape: true,
    // 600 por arrancar la máquina + los segundos que sobran del reloj → hasta 150 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 22), 150),
  },
  'coma-a-coma': {
    label: { es: 'Coma a Coma', en: 'Coma a Coma', ca: 'Coma a Coma' },
    emoji: '🖋️',
    subject: 'lengua',
    route: '/juegos/coma-a-coma',
    idiomas: ['es'], // puntuación castellana (¿ ¡ incluidos): ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'monta-el-verbo': {
    label: { es: 'Monta el Verbo', en: 'Monta el Verbo', ca: 'Monta el Verbo' },
    emoji: '🛠️',
    subject: 'lengua',
    route: '/juegos/monta-el-verbo',
    idiomas: ['es'], // conjugación castellana: ver disponibleEn
    // tablas × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'fabrica-palabras': {
    label: { es: 'La Fábrica de Palabras', en: 'The Word Factory', ca: 'La Fàbrica de Paraules' },
    emoji: '🏭',
    subject: 'lengua',
    route: '/juegos/fabrica-palabras',
    idiomas: ['es'], // formación de palabras del castellano: ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'que-letra': {
    label: { es: '¿Qué Letra Va?', en: 'Which Letter?', ca: 'Quina Lletra Va?' },
    emoji: '🔠',
    subject: 'lengua',
    route: '/juegos/que-letra',
    idiomas: ['es'], // ortografía castellana: ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'pon-la-tilde': {
    label: { es: 'Pon la Tilde', en: 'Spanish Accents', ca: 'Posa l\'Accent' },
    emoji: '✏️',
    subject: 'lengua',
    route: '/juegos/pon-la-tilde',
    idiomas: ['es'], // acentuación castellana: ver disponibleEn
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  microscopio: {
    label: { es: 'Bajo el Microscopio', en: 'Under the Microscope', ca: 'Sota el Microscopi' },
    emoji: '🔬',
    subject: 'biologia',
    route: '/juegos/microscopio',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
  'cadena-alimentaria': {
    label: { es: 'Cadena Alimentaria', en: 'Food Chain', ca: 'Cadena Alimentària' },
    emoji: '🌿',
    subject: 'biologia',
    route: '/juegos/cadena-alimentaria',
    // aciertos × 10 puntos → hasta 200 monedas
    coins: ({ score = 0 } = {}) => Math.min(Math.floor(score / 10), 200),
  },
}

// ── Helpers ──────────────────────────────────────────────────────────────────

// ¿Se ofrece este juego en ese idioma? Los que llevan `idiomas` solo funcionan
// en esos (los de ortografía, acentuación o métrica castellanas): en el resto
// no salen en el catálogo de juegos, las páginas por curso, el buscador, el
// índice de fichas ni el bloque «Más para practicar». Acepta también el id de
// su examen «<juego>-test».
export function disponibleEn(id, lang = 'es') {
  const g = GAMES[id] ?? GAMES[String(id).replace(/-test$/, '')]
  return !g?.idiomas || g.idiomas.includes(lang)
}

export function isKnownGame(id) {
  return Boolean(GAMES[id])
}

// Variantes de un juego con página propia: comparten ranking, monedas y ficha
// con él, pero /admin las cuenta aparte (`juego/variante`, que es también el
// final de su ruta). No salen en el catálogo ni son juegos nuevos.
export const VARIANTES = {
  'quien-es-quien/cientificas': { label: { es: '¿Quién es Quién? de científicas', en: 'Who is Who? Women in science', ca: 'Qui és qui? de científiques' }, emoji: '🔬' },
}

export function gameLabel(id, lang = 'es') {
  const g = GAMES[id] ?? VARIANTES[id]
  if (!g) return id
  return g.label[lang] ?? g.label.es
}

export function gameEmoji(id) {
  return (GAMES[id] ?? VARIANTES[id])?.emoji ?? '🎮'
}

// Calcula las monedas de una partida. Única fuente de verdad: el mismo valor
// se pasa a saveActivity (coinsEarned) y a <CoinsAnimation coins={...} />.
export function computeCoins(id, result = {}) {
  const g = GAMES[id]
  const raw = g ? g.coins(result) : DEFAULT_COINS(result)
  return Math.min(Math.max(0, Math.round(raw || 0)), 500)
}
