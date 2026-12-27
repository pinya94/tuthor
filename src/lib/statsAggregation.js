// Agregación de stats de un usuario (por juego y por materia), extraída de
// Perfil.jsx para poder reutilizarla tanto en el perfil propio como en el
// panel de profesor (una llamada por alumno de la clase).
import { GAMES } from './games'
import { examsBySubject } from './exams'
import { MODOS, GRADOS } from './mathEngine'
import { TOPIC_CATALOG, topicIds, topicFormats, topicTask } from './topicCatalog'

function todayStr() { return new Date().toISOString().slice(0, 10) }

// La racha que se enseña: días seguidos con CUALQUIER actividad (un juego, un
// examen o el reto). `streak` solo se recalcula al guardar algo, así que si el
// último día activo fue anteayer el doc aún dice 5 y la racha ya está rota:
// solo vale si se jugó hoy o ayer.
// Antes el reto tenía su propia racha (dailyStreak, solo días con reto hecho)
// y convivían dos números con el mismo nombre; ahora el reto es una forma más
// de mantener la única racha. dailyStreak se sigue escribiendo, pero no se
// enseña.
export function rachaVigente(stats) {
  if (!stats?.lastActiveDate) return 0
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  return stats.lastActiveDate === todayStr() || stats.lastActiveDate === yesterday ? (stats.streak || 0) : 0
}

// ── Categorías de matemáticas, derivadas de mathEngine ────────────────────
// MatematicasPractica guarda category `${modo}-${nivel}`; aquí se generan
// los ids y etiquetas de todas las combinaciones para "Por materia" y para
// los temas del catálogo por tema (topicCatalog.js usa los mismos modos).
const MATH_MODO_IDS = Object.keys(MODOS).filter(id => id !== 'funciones')
const modoLabel = m => ({ es: m.titulo, en: m.tituloEn || m.titulo, ca: m.tituloCa || m.titulo })
const MATH_CAT_IDS = MATH_MODO_IDS.flatMap(modo => Object.keys(GRADOS).map(nivel => `${modo}-${nivel}`))
const MATH_CAT_LABELS = {
  // El modo a secas (tema del selector de tareas): "Divisiones"
  ...Object.fromEntries(MATH_MODO_IDS.map(id => [id, modoLabel(MODOS[id])])),
  // La combinación (fila de stats): "Divisiones (ESO)"
  ...Object.fromEntries(MATH_MODO_IDS.flatMap(modo => Object.keys(GRADOS).map(nivel => {
    const m = modoLabel(MODOS[modo])
    const g = GRADOS[nivel]
    return [`${modo}-${nivel}`, {
      es: `${m.es} (${g.label})`,
      en: `${m.en} (${g.labelEn || g.label})`,
      ca: `${m.ca} (${g.label})`,
    }]
  }))),
  // Los temas de matemáticas se etiquetan solos salvo los que NO comparten id
  // con un examen homónimo. "graficos" agrupa los cinco exámenes de Lee el
  // Gráfico y no es ninguno de ellos, así que necesita su etiqueta a mano.
  graficos: { es: 'Lectura de Gráficos', en: 'Reading Charts', ca: 'Lectura de Gràfics' },
  'medida-tiempo': { es: 'El Reloj y la Hora', en: 'The Clock and Time', ca: 'El Rellotge i l\'Hora' },
  'el-dinero': { es: 'El Dinero (euros)', en: 'Money (euros)', ca: 'Els Diners (euros)' },
  'numeros-romanos': { es: 'Números Romanos', en: 'Roman Numerals', ca: 'Números Romans' },
  'numeros-decimales': { es: 'Números decimales', en: 'Decimals', ca: 'Nombres decimals' },
  'cuerpos-geometricos': { es: 'Cuerpos geométricos', en: 'Solid shapes', ca: 'Cossos geomètrics' },
  'conversion-unidades': { es: 'Conversión de Unidades', en: 'Unit Conversion', ca: 'Conversió d\'Unitats' },
  'redondeo': { es: 'Redondeo', en: 'Rounding', ca: 'Arrodoniment' },
  'tablas-multiplicar': { es: 'Tablas de Multiplicar', en: 'Times Tables', ca: 'Taules de Multiplicar' },
  proporcionalidad: { es: 'Proporcionalidad', en: 'Proportion', ca: 'Proporcionalitat' },
}

// ── Juegos reales, derivados del registro central (src/lib/games.js) ──────
export const GAME_LABELS = Object.fromEntries(
  Object.entries(GAMES).map(([id, g]) => [id, { ...g.label, emoji: g.emoji }])
)

// ── Agrupación por materia ────────────────────────────────────────────────
// Los exámenes (examIds/examLabels) y los juegos del catálogo se derivan de
// los registros centrales (src/lib/exams.js, src/lib/games.js): un juego o
// examen nuevo aparece aquí sin tocar este fichero. gameIds solo lista los
// ids de stats SIN entrada en GAMES (formatos de examen por tema como
// juego-fechas/linea-temporal); el resto se completa solo desde GAMES.
// catIds son categorías de juego (no exámenes) y mantienen sus etiquetas.
export const SUBJECT_DEFS = [
  {
    id: 'historia', emoji: '⚔️',
    label: { es: 'Historia', en: 'History', ca: 'Història' },
    gameIds: ['juego-fechas', 'linea-temporal'],
    catIds: ['gce', 'wwii', 'roma', 'usa', 'primaria', 'franquismo', 'prehistoria', 'antigua', 'edad-media', 'edad-moderna', 'revolucion-francesa', 'revolucion-industrial', 'primera-guerra-mundial', 'guerra-fria', 'entreguerras', 'espana-xix', 'ciencia', 'global'],
    catLabels: {
      'gce':     { es: 'Guerra Civil Española',    en: 'Spanish Civil War',     ca: 'Guerra Civil Espanyola'  },
      'wwii':    { es: 'Segunda Guerra Mundial',   en: 'World War II',          ca: 'Segona Guerra Mundial'   },
      'roma':    { es: 'Antigua Roma',             en: 'Ancient Rome',          ca: 'Roma Antiga'             },
      'usa':     { es: 'Independencia Americana',  en: 'American Independence', ca: 'Independència Americana' },
      'primaria':{ es: 'Grandes Hitos',            en: 'Great Milestones',      ca: 'Grans Fites'             },
      'franquismo': { es: 'Franquismo y Transición', en: 'Francoism & Transition', ca: 'Franquisme i Transició' },
      'prehistoria': { es: 'Prehistoria', en: 'Prehistory', ca: 'Prehistòria' },
      'antigua': { es: 'Edad Antigua', en: 'Antiquity', ca: 'Edat Antiga' },
      'edad-media': { es: 'Edad Media', en: 'The Middle Ages', ca: 'Edat Mitjana' },
      'edad-moderna': { es: 'Edad Moderna', en: 'The Early Modern Period', ca: 'Edat Moderna' },
      'revolucion-francesa': { es: 'Revolución Francesa y Napoleón', en: 'French Revolution & Napoleon', ca: 'Revolució Francesa i Napoleó' },
      'revolucion-industrial': { es: 'Revolución Industrial', en: 'Industrial Revolution', ca: 'Revolució Industrial' },
      'primera-guerra-mundial': { es: 'Primera Guerra Mundial', en: 'World War I', ca: 'Primera Guerra Mundial' },
      'guerra-fria': { es: 'Guerra Fría', en: 'The Cold War', ca: 'Guerra Freda' },
      entreguerras: { es: 'Entreguerras', en: 'Between the Wars', ca: 'Entreguerres' },
      'espana-xix': { es: 'España en el siglo XIX', en: 'Spain in the 19th Century', ca: 'Espanya al segle XIX' },
      ciencia: { es: 'Historia de la ciencia', en: 'History of Science', ca: 'Història de la ciència' },
      'global':  { es: 'Historia Global',          en: 'World History',         ca: 'Història Global'         },
    },
  },
  {
    id: 'geografia', emoji: '🌍',
    label: { es: 'Geografía', en: 'Geography', ca: 'Geografia' },
    gameIds: [],
    catIds: [],
    // Temas = las 7 regiones de /estudiar/geografia (topicCatalog.js)
    catLabels: {
      europa:  { es: 'Europa',          en: 'Europe',        ca: 'Europa' },
      america: { es: 'América',         en: 'America',       ca: 'Amèrica' },
      asia:    { es: 'Asia',            en: 'Asia',          ca: 'Àsia' },
      africa:  { es: 'África',          en: 'Africa',        ca: 'Àfrica' },
      oceania: { es: 'Oceanía',         en: 'Oceania',       ca: 'Oceania' },
      espana:  { es: 'España',          en: 'Spain',         ca: 'Espanya' },
      eeuu:    { es: 'Estados Unidos',  en: 'United States', ca: 'Estats Units' },
      fisica:  { es: 'Geografía Física', en: 'Physical Geography', ca: 'Geografia Física' },
      humana:  { es: 'Geografía Humana', en: 'Human Geography', ca: 'Geografia Humana' },
      'union-europea': { es: 'La Unión Europea', en: 'The European Union', ca: 'La Unió Europea' },
      constitucion: { es: 'La Constitución y el Estado', en: 'The Constitution and the State', ca: 'La Constitució i l’Estat' },
      'continentes-oceanos': { es: 'Continentes y océanos', en: 'Continents and oceans', ca: 'Continents i oceans' },
      representacion: { es: 'La representación de la Tierra', en: 'Representing the Earth', ca: 'La representació de la Terra' },
    },
  },
  {
    id: 'matematicas', emoji: '🔢',
    label: { es: 'Matemáticas', en: 'Maths', ca: 'Matemàtiques' },
    gameIds: [],
    // Combinaciones modo×nivel derivadas de mathEngine + ids legacy de
    // stats antiguas (singular / dificultades retiradas), solo lectura.
    catIds: [...MATH_CAT_IDS, 'facil', 'medio', 'dificil',
             'multiplicacion-primaria', 'multiplicacion-eso', 'multiplicacion-bachillerato',
             'division-primaria', 'division-eso', 'division-bachillerato'],
    catLabels: MATH_CAT_LABELS,
  },
  {
    id: 'quimica', emoji: '⚗️',
    label: { es: 'Química', en: 'Chemistry', ca: 'Química' },
    gameIds: [],
    catIds: [],
    catLabels: {},
  },
  {
    id: 'fisica', emoji: '⚡',
    label: { es: 'Física', en: 'Physics', ca: 'Física' },
    gameIds: [],
    catIds: [],
    // Los temas del catálogo comparten id con su examen teórico y ya llevan
    // etiqueta desde exams.js.
    catLabels: {},
  },
  {
    id: 'biologia', emoji: '🧬',
    label: { es: 'Biología', en: 'Biology', ca: 'Biologia' },
    gameIds: [],
    catIds: [],
    catLabels: {
      'los-sentidos': { es: 'Los sentidos', en: 'The senses', ca: 'Els sentits' },
    },
  },
  {
    id: 'geologia', emoji: '🌌',
    label: { es: 'Geología y el Universo', en: 'Geology & the Universe', ca: "Geologia i l'Univers" },
    gameIds: [],
    catIds: [],
    catLabels: {},
  },
  {
    id: 'lengua', emoji: '📖',
    // El id y las rutas siguen siendo 'lengua' (las stats guardadas en
    // Firestore dependen de él), pero de cara al alumno la materia se llama
    // SIEMPRE "Español": es como se anuncia en /estudiar, y en inglés y
    // catalán "Language"/"Llengua" se confundía con la clase de lengua de
    // ese idioma. Un solo nombre visible por materia, en todas las pantallas.
    label: { es: 'Español', en: 'Spanish', ca: 'Castellà' },
    gameIds: [],
    catIds: [],
    // Temas del catálogo (topicCatalog.js): cada uno se examina señalando
    // sobre la frase o tipo test.
    catLabels: {
      sustantivos:   { es: 'Sustantivos',            en: 'Nouns',                       ca: 'Substantius' },
      verbos:        { es: 'Verbos',                 en: 'Verbs',                       ca: 'Verbs' },
      adjetivos:     { es: 'Adjetivos',              en: 'Adjectives',                  ca: 'Adjectius' },
      determinantes: { es: 'Determinantes',          en: 'Determiners',                 ca: 'Determinants' },
      pronombres:    { es: 'Pronombres',             en: 'Pronouns',                    ca: 'Pronoms' },
      adverbios:     { es: 'Adverbios',              en: 'Adverbs',                     ca: 'Adverbis' },
      nexos:         { es: 'Preposiciones y Conjunciones', en: 'Prepositions & Conjunctions', ca: 'Preposicions i Conjuncions' },
      morfologia:    { es: 'Género y Número',        en: 'Gender & Number',             ca: 'Gènere i Nombre' },
      sintaxis:      { es: 'Sintaxis',               en: 'Syntax',                      ca: 'Sintaxi' },
      complementos:  { es: 'Complementos (CD/CI/CC)', en: 'Objects (DO/IO)',            ca: 'Complements (CD/CI/CC)' },
      clases:        { es: 'Clases de Palabras',     en: 'Word Classes',                ca: 'Classes de Paraules' },
      acentuacion:   { es: 'Acentuación',            en: 'Accentuation',                ca: 'Accentuació' },
      bv:            { es: 'B y V',                  en: 'B and V',                     ca: 'B i V' },
      gj:            { es: 'G y J',                  en: 'G and J',                     ca: 'G i J' },
      letras:        { es: 'H, LL/Y y C/Z',          en: 'H, LL/Y and C/Z',             ca: 'H, LL/Y i C/Z' },
      puntuacion:    { es: 'Puntuación',             en: 'Punctuation',                 ca: 'Puntuació' },
      vocabulario:   { es: 'Vocabulario',            en: 'Vocabulary',                  ca: 'Vocabulari' },
      literatura:    { es: 'Literatura',             en: 'Literature',                  ca: 'Literatura' },
      textos:        { es: 'Los Textos',             en: 'Types of Text',               ca: 'Els Textos' },
      figuras:       { es: 'Figuras Literarias',     en: 'Figures of Speech',           ca: 'Figures Literàries' },
      metrica:       { es: 'Métrica',                en: 'Metre',                       ca: 'Mètrica' },
      correccion:    { es: 'Corregir un Texto',      en: 'Proofreading',                ca: 'Corregir un Text' },
    },
  },
  {
    id: 'ingles', emoji: '🇬🇧',
    label: { es: 'Inglés', en: 'English', ca: 'Anglès' },
    gameIds: [],
    catIds: [],
    // Temas del catálogo (topicCatalog.js): clases de palabra y gramática
    catLabels: {
      nouns:             { es: 'Nouns (sustantivos)',      en: 'Nouns',            ca: 'Nouns (substantius)' },
      verbs:             { es: 'Verbs (verbos)',           en: 'Verbs',            ca: 'Verbs (verbs)' },
      adjectives:        { es: 'Adjectives (adjetivos)',   en: 'Adjectives',       ca: 'Adjectives (adjectius)' },
      adverbs:           { es: 'Adverbs (adverbios)',      en: 'Adverbs',          ca: 'Adverbs (adverbis)' },
      pronouns:          { es: 'Pronouns (pronombres)',    en: 'Pronouns',         ca: 'Pronouns (pronoms)' },
      connectors:        { es: 'Prepositions & Conjunctions', en: 'Prepositions & Conjunctions', ca: 'Prepositions & Conjunctions' },
      'present-simple':  { es: 'Present Simple',           en: 'Present Simple',   ca: 'Present Simple' },
      'past-simple':     { es: 'Past Simple',              en: 'Past Simple',      ca: 'Past Simple' },
      'present-perfect': { es: 'Present Perfect',          en: 'Present Perfect',  ca: 'Present Perfect' },
      articles:          { es: 'Articles',                 en: 'Articles',         ca: 'Articles' },
      passive:           { es: 'Passive Voice',            en: 'Passive Voice',    ca: 'Passive Voice' },
      conditionals:      { es: 'Conditionals (condicionales)', en: 'Conditionals', ca: 'Conditionals (condicionals)' },
      modals:            { es: 'Modal Verbs (modales)',    en: 'Modal Verbs',      ca: 'Modal Verbs (modals)' },
      'present-continuous': { es: 'Present Continuous',    en: 'Present Continuous', ca: 'Present Continuous' },
      'have-got':        { es: 'Have got',                 en: 'Have got',         ca: 'Have got' },
      'there-is-there-are': { es: 'There is / There are',  en: 'There is / There are', ca: 'There is / There are' },
      possessives:       { es: 'Possessives (posesivos)',  en: 'Possessives',      ca: 'Possessives (possessius)' },
      can:               { es: 'Can / Can’t',              en: 'Can / Can’t',      ca: 'Can / Can’t' },
      'word-order':      { es: 'Word Order (orden de las palabras)', en: 'Word Order', ca: 'Word Order (ordre de les paraules)' },
      'irregular-verbs': { es: 'Irregular Verbs (verbos irregulares)', en: 'Irregular Verbs', ca: 'Irregular Verbs (verbs irregulars)' },
      instructions:      { es: 'Instructions (instrucciones y preposiciones)', en: 'Instructions', ca: 'Instructions (instruccions i preposicions)' },
      'reported-speech': { es: 'Reported Speech (estilo indirecto)', en: 'Reported Speech', ca: 'Reported Speech (estil indirecte)' },
      'question-tags': { es: 'Question Tags (coletillas)', en: 'Question Tags', ca: 'Question Tags (preguntes finals)' },
      'relative-pronouns': { es: 'Relative Pronouns (relativos)', en: 'Relative Pronouns', ca: 'Relative Pronouns (relatius)' },
      spelling:          { es: 'Spelling (ortografía)',    en: 'Spelling',         ca: 'Spelling (ortografia)' },
    },
  },
  {
    id: 'economia', emoji: '💰',
    label: { es: 'Economía', en: 'Economics', ca: 'Economia' },
    gameIds: [],
    catIds: [],
    catLabels: {
      'finanzas-personales': { es: 'Finanzas personales', en: 'Personal finance', ca: 'Finances personals' },
    },
  },
  {
    id: 'musica', emoji: '🎼',
    label: { es: 'Música', en: 'Music', ca: 'Música' },
    gameIds: [],
    catIds: [],
    catLabels: {
      musica: { es: 'Lectura de Partituras', en: 'Sheet Music Reading', ca: 'Lectura de Partitures' },
      ritmo:  { es: 'Ritmo',                 en: 'Rhythm',              ca: 'Ritme' },
      instrumentos: { es: 'Los Instrumentos', en: 'Musical Instruments', ca: 'Els Instruments' },
      armonia: { es: 'Intervalos, escalas y acordes', en: 'Intervals, scales and chords', ca: 'Intervals, escales i acords' },
      sonido: { es: 'El sonido: altura y afinación', en: 'Sound: pitch and tuning', ca: 'El so: altura i afinació' },
    },
  },
  {
    id: 'arte', emoji: '🎨',
    label: { es: 'Historia del Arte', en: 'Art History', ca: 'Història de l’Art' },
    gameIds: [],
    catIds: [],
    catLabels: {
      arquitectura: { es: 'Arquitectura', en: 'Architecture', ca: 'Arquitectura' },
      pintura: { es: 'Pintura', en: 'Painting', ca: 'Pintura' },
    },
  },
  {
    id: 'filosofia', emoji: '🦉',
    label: { es: 'Filosofía', en: 'Philosophy', ca: 'Filosofia' },
    gameIds: [],
    catIds: [],
    catLabels: {
      'antigua-medieval': { es: 'Filosofía antigua y medieval', en: 'Ancient and medieval philosophy', ca: 'Filosofia antiga i medieval' },
      'moderna-contemporanea': { es: 'Filosofía moderna y contemporánea', en: 'Modern and contemporary philosophy', ca: 'Filosofia moderna i contemporània' },
      logica: { es: 'Lógica proposicional', en: 'Propositional logic', ca: 'Lògica proposicional' },
    },
  },
  {
    id: 'vida-practica', emoji: '🚑',
    label: { es: 'Vida Práctica', en: 'Life Skills', ca: 'Vida Pràctica' },
    gameIds: [],
    catIds: [],
    catLabels: {
      'primeros-auxilios': { es: 'Primeros Auxilios', en: 'First Aid',     ca: 'Primers Auxilis' },
      'seguridad-vial':    { es: 'Seguridad Vial',    en: 'Road Safety',   ca: 'Seguretat Viària' },
      'internet-seguro':   { es: 'Internet Seguro',   en: 'Online Safety', ca: 'Internet Segur' },
    },
  },
]

export const SUBJECTS = SUBJECT_DEFS.map(s => {
  const exams = examsBySubject(s.id)
  const registryGameIds = Object.entries(GAMES)
    .filter(([, g]) => g.subject === s.id)
    .map(([id]) => id)
  return {
    ...s,
    gameIds: [...new Set([...registryGameIds, ...s.gameIds])],
    examIds: exams.map(e => e.id),
    examLabels: {
      ...Object.fromEntries(exams.map(e => [e.id, e.label])),
      ...s.catLabels,
    },
  }
})

// Calcula los bloques que muestra el perfil (propio o de un alumno visto
// desde el panel de profesor) a partir del doc de stats/global y el idioma.
export function aggregateStudentStats(stats, lang) {
  const streak = rachaVigente(stats)
  const dailyStreak = stats?.dailyStreak || 0
  const dailyDoneToday = stats?.lastDailyDate === todayStr()

  const statsByGame     = stats?.statsByGame     || {}
  const statsByCategory = stats?.statsByCategory || {}

  // Only real games (those in GAME_LABELS), with at least 1 play
  const gameEntries = Object.entries(GAME_LABELS)
    .map(([key, lbl]) => {
      const s = statsByGame[key] || {}
      return { key, label: lbl[lang] || lbl.es, emoji: lbl.emoji, ...s }
    })
    .filter(g => (g.plays || 0) > 0)
    .sort((a, b) => (b.bestScore || 0) - (a.bestScore || 0))

  // Per-subject: aggregate games + exams
  const subjectEntries = SUBJECTS.map(subj => {
    // Game stats
    const gameStats = subj.gameIds.reduce((acc, gId) => {
      const s = statsByGame[gId] || {}
      acc.plays += s.plays || 0
      acc.timeSpent += s.timeSpent || 0
      return acc
    }, { plays: 0, timeSpent: 0 })

    // Exam rows (from statsByGame for ExamenMC, statsByCategory for historia/geo exams)
    const examRows = [
      ...subj.examIds.map(id => {
        const s = statsByGame[id] || {}
        if (!s.plays) return null
        const lbl = subj.examLabels[id]
        return { id, label: lbl?.[lang] || lbl?.es || id, plays: s.plays, passed: statsByCategory[id]?.examsPassed || 0, timeSpent: s.timeSpent || 0 }
      }),
      // En historia el examen de teoría de cada tema se llama igual que la
      // category del tema ('gce'…): sin este filtro salía dos veces —por
      // examId y por catId— y el perfil duplicaba aprobados y suspensos.
      ...subj.catIds.filter(id => !subj.examIds.includes(id)).map(id => {
        const s = statsByCategory[id] || {}
        if (!s.plays) return null
        // Only show if it looks like an exam (has examsPassed data or type examen)
        if ((s.examsPassed ?? -1) < 0) return null
        const lbl = subj.examLabels[id]
        return { id, label: lbl?.[lang] || lbl?.es || id, plays: s.plays, passed: s.examsPassed || 0, timeSpent: s.timeSpent || 0 }
      }),
    ].filter(Boolean)

    const totalExamPlays  = examRows.reduce((a, r) => a + r.plays, 0)
    const totalPassed     = examRows.reduce((a, r) => a + r.passed, 0)
    const examTimeSpent   = examRows.reduce((a, r) => a + (r.timeSpent || 0), 0)
    const totalPlays      = gameStats.plays + totalExamPlays

    return { ...subj, gameStats, examRows, totalExamPlays, totalPassed, totalPlays, timeSpent: gameStats.timeSpent + examTimeSpent }
  }).filter(s => s.totalPlays > 0)

  // Titulares del perfil
  const totalBestPts = Object.values(stats?.bestScores || {}).reduce((a, b) => a + b, 0)
  const examsTaken   = subjectEntries.reduce((a, s) => a + s.totalExamPlays, 0)

  return { streak, dailyStreak, dailyDoneToday, gameEntries, subjectEntries, totalBestPts, examsTaken }
}

// ── Temas tocados por materia ────────────────────────────────────────────────
// «Física: 4 de 12 temas». Un tema cuenta como tocado si el alumno ha jugado
// alguna de sus combinaciones (formato × nivel) del catálogo por tema: el
// juego o examen de esa combinación tiene partidas Y su `category` también.
// Pedir las dos cosas evita falsos positivos cuando dos juegos comparten un
// nombre de category (p.ej. 'primaria').
// Los formatos que no saben qué tema se jugó (tracksTopic: false, como
// Portadas) no cuentan: marcarían todos sus temas a la vez.
// → { [materia]: { tocados, total } } solo para materias del catálogo.
export function temasTocados(stats) {
  const porJuego = stats?.statsByGame || {}
  const porCat = stats?.statsByCategory || {}
  const out = {}
  for (const materia of Object.keys(TOPIC_CATALOG)) {
    const temas = topicIds(materia)
    let tocados = 0
    for (const tema of temas) {
      const jugado = topicFormats(materia, tema).some(f => {
        if (f.tracksTopic === false) return false
        return (f.niveles.length ? f.niveles : [null]).some(nivel => {
          const t = topicTask(materia, tema, f.id, nivel)
          return t && (porJuego[t.gameId]?.plays || 0) > 0 && (porCat[t.category]?.plays || 0) > 0
        })
      })
      if (jugado) tocados++
    }
    out[materia] = { tocados, total: temas.length }
  }
  return out
}
