// ── Qué se practica con cada ejercicio ───────────────────────────────────────
// Espejo COMPACTO de los títulos de `beneficios` de infoJuegosFichas.js, para
// alimentar la propiedad `teaches` de schema.org (ver QuizSchema.jsx).
//
// Por qué un fichero aparte y no importar las fichas: infoJuegosFichas.js pesa
// cientos de KB (lleva intro, ejemplo, versión en papel, FAQ…) y esto hace
// falta en TODAS las páginas de examen. Aquí solo van los títulos, y solo de
// los ejercicios donde el enunciado es un dibujo y no se puede publicar.
//
// GENERADO por scripts/gen-exerciseSkills.mjs a partir de las fichas — no
// editar a mano. exerciseSkills.test.js comprueba que no se desincronice.
export const EXERCISE_SKILLS = {
  'genetica': {
    es: ["La proporción 3:1 con sentido", "Entender qué es un portador", "Cuando la dominancia no es completa"],
    en: ["The 3:1 ratio, but understood", "Understanding what a carrier is", "When dominance is not complete"],
    ca: ["La proporció 3:1 amb sentit", "Entendre què és un portador", "Quan la dominància no és completa"],
  },
  'ordena-frase': {
    es: ["El orden fijo del inglés", "Los errores típicos del hispanohablante", "Gramática sin memorizar reglas"],
    en: ["English word order is fixed", "The typical Spanish-speaker mistakes", "Grammar without memorising rules"],
    ca: ["L’ordre fix de l’anglès", "Els errors típics del catalanoparlant", "Gramàtica sense memoritzar regles"],
  },
  'analiza-frases': {
    es: ["Sintaxis sin miedo", "Clases de palabras", "Género y número"],
    en: ["Syntax without fear", "Word classes", "Gender and number"],
    ca: ["Sintaxi sense por", "Classes de paraules", "Gènere i nombre"],
  },
  'balanza': {
    es: ["Ley de la Palanca", "Proporcionalidad Inversa", "Cálculo Ágil"],
    en: ["The Law of the Lever", "Inverse Proportion", "Quick Calculation"],
    ca: ["Llei de la Palanca", "Proporcionalitat Inversa", "Càlcul Àgil"],
  },
  'balanza-ecuaciones': {
    es: ["Ley de Conservación de la Masa", "Ajuste de Coeficientes", "Razonamiento y Múltiplos"],
    en: ["Conservation of Mass", "Balancing Coefficients", "Reasoning & Multiples"],
    ca: ["Llei de Conservació de la Massa", "Ajust de Coeficients", "Raonament i Múltiples"],
  },
  'funciones-grafica': {
    es: ["Leer gráficas", "Sentido de los parámetros", "De la gráfica a la ecuación"],
    en: ["Reading graphs", "Feel for parameters", "From graph to equation"],
    ca: ["Llegir gràfiques", "Sentit dels paràmetres", "De la gràfica a l’equació"],
  },
  'balanza-algebraica': {
    es: ["El método de la balanza", "Operaciones inversas", "Sin miedo a empezar"],
    en: ["The balance method", "Inverse operations", "No fear of starting"],
    ca: ["El mètode de la balança", "Operacions inverses", "Sense por a començar"],
  },
  'fuerza-neta': {
    es: ["Suma de Vectores", "Concepto de Equilibrio", "Razonamiento Espacial"],
    en: ["Vector Addition", "Concept of Equilibrium", "Spatial Reasoning"],
    ca: ["Suma de Vectors", "Concepte d'Equilibri", "Raonament Espacial"],
  },
  'acercate': {
    es: ["Flexibilidad Cognitiva", "Memoria de Trabajo", "Reducción de la Ansiedad Matemática"],
    en: ["Cognitive Flexibility", "Working Memory", "Maths Anxiety Reduction"],
    ca: ["Flexibilitat Cognitiva", "Memòria de Treball", "Reducció de l'Ansietat Matemàtica"],
  },
  'tuthor-time': {
    es: ["Contextualización temporal", "Aprendizaje por error calibrado", "Repetición espaciada natural"],
    en: ["Temporal context", "Calibrated-error learning", "Natural spaced repetition"],
    ca: ["Contextualització temporal", "Aprenentatge per error calibrat", "Repetició espaiada natural"],
  },
  'linea-temporal': {
    es: ["Razonamiento relacional", "Un mapa mental donde colgar lo nuevo", "Detección de anacronismos"],
    en: ["Relational reasoning", "A mental map to hang new facts on", "Spotting anachronisms"],
    ca: ["Raonament relacional", "Un mapa mental on penjar el que és nou", "Detecció d'anacronismes"],
  },
  'quien-es-quien': {
    es: ["Pensamiento deductivo", "Biografías completas, no fechas sueltas", "Decidir con información incompleta"],
    en: ["Deductive thinking", "Whole biographies, not loose dates", "Deciding with incomplete information"],
    ca: ["Pensament deductiu", "Biografies senceres, no dates soltes", "Decidir amb informació incompleta"],
  },
  'portadas': {
    es: ["Pensamiento crítico aplicado", "Atención al detalle", "Cronología por consecuencias"],
    en: ["Applied critical thinking", "Attention to detail", "Chronology through consequences"],
    ca: ["Pensament crític aplicat", "Atenció al detall", "Cronologia per conseqüències"],
  },
  'epocas-historicas': {
    es: ["Distinguir la época del registro", "Cronología a simple vista", "Trabajo con fuentes primarias"],
    en: ["Telling the record from the period", "Chronology at a glance", "Working with primary sources"],
    ca: ["Distingir l'època del registre", "Cronologia a simple vista", "Treball amb fonts primàries"],
  },
  'georush': {
    es: ["Cruzar datos de varias asignaturas", "Velocidad de recuperación", "Geografía asociativa, no listas"],
    en: ["Crossing facts from several subjects", "Speed of recall", "Associative geography, not lists"],
    ca: ["Creuar dades de diverses assignatures", "Velocitat de recuperació", "Geografia associativa, no llistes"],
  },
  'geomapa': {
    es: ["Memoria espacial", "Alfabetización geográfica", "Del error a la pista"],
    en: ["Spatial memory", "Geographical literacy", "From mistake to hint"],
    ca: ["Memòria espacial", "Alfabetització geogràfica", "De l'error a la pista"],
  },
  'numpath': {
    es: ["Planificación de varios pasos", "Cálculo mental encadenado", "Razonamiento inverso"],
    en: ["Multi-step planning", "Chained mental arithmetic", "Backward reasoning"],
    ca: ["Planificació de diversos passos", "Càlcul mental encadenat", "Raonament invers"],
  },
  'reparte-pastel': {
    es: ["Fracción como Algo que se Ve, no que se Memoriza", "Equivalencia sin Explicarla con Palabras", "Repetición sin Aburrir"],
    en: ["A Fraction as Something You See, not Memorise", "Equivalence without Explaining it in Words", "Repetition without Boredom"],
    ca: ["Una Fracció com Alguna Cosa que es Veu, no que es Memoritza", "Equivalència sense Explicar-la amb Paraules", "Repetició sense Avorrir"],
  },
  'salta-recta': {
    es: ["La Regla de Signos, Vista, no Memorizada", "Dos Sentidos del Mismo Concepto", "Repetición sin Aburrir"],
    en: ["The Sign Rule, Seen, not Memorised", "Two Directions of the Same Idea", "Repetition without Boredom"],
    ca: ["La Regla de Signes, Vista, no Memoritzada", "Dos Sentits del Mateix Concepte", "Repetició sense Avorrir"],
  },
  'estadistico-expres': {
    es: ["Calcular, no Predecir", "Las Cuatro Medidas, no Solo la Media", "Repetición sin Aburrir"],
    en: ["Calculating, not Predicting", "All Four Measures, not Just the Mean", "Repetition without Boredom"],
    ca: ["Calcular, no Predir", "Les Quatre Mesures, no Només la Mitjana", "Repetició sense Avorrir"],
  },
  'trayectoria': {
    es: ["Interpretación Visual de Funciones", "Razonamiento Analítico", "Aprendizaje por Error Inmediato"],
    en: ["Visual Interpretation of Functions", "Analytical Reasoning", "Immediate Error Feedback"],
    ca: ["Interpretació Visual de Funcions", "Raonament Analític", "Aprenentatge per Error Immediat"],
  },
  'intruso': {
    es: ["Pensamiento Categorial", "Vocabulario en Contexto", "Presión Temporal Adaptada"],
    en: ["Categorical Thinking", "Vocabulary in Context", "Calibrated Time Pressure"],
    ca: ["Pensament Categorial", "Vocabulari en Context", "Pressió Temporal Calibrada"],
  },
  'portero': {
    es: ["Razonamiento Espacial", "Toma de Decisiones Bajo Presión", "Lectura de Probabilidades"],
    en: ["Spatial Reasoning", "Decision-Making Under Pressure", "Reading Probabilities"],
    ca: ["Raonament Espacial", "Presa de Decisions sota Pressió", "Lectura de Probabilitats"],
  },
  'spicy': {
    es: ["Educación Financiera Vivida, no Memorizada", "Pensamiento Probabilístico", "Reconocimiento de Señales de Riesgo"],
    en: ["Financial Education Lived, not Memorised", "Probabilistic Thinking", "Recognising Risk Signals"],
    ca: ["Educació Financera Viscuda, no Memoritzada", "Pensament Probabilístic", "Reconeixement de Senyals de Risc"],
  },
  'pentagrama-path': {
    es: ["Lectura Musical Real", "Memoria Visual y Espacial", "Coordinación y Ritmo"],
    en: ["Real Music Reading", "Visual & Spatial Memory", "Coordination & Rhythm"],
    ca: ["Lectura Musical Real", "Memòria Visual i Espacial", "Coordinació i Ritme"],
  },
  'reaccion': {
    es: ["Protocolos que Salvan Vidas", "Decidir Bajo Presión", "Desmontar Mitos Peligrosos"],
    en: ["Protocols that Save Lives", "Deciding Under Pressure", "Busting Dangerous Myths"],
    ca: ["Protocols que Salven Vides", "Decidir Sota Pressió", "Desmuntar Mites Perillosos"],
  },
  'orbita': {
    es: ["El orden se aprende jugando, no memorizando", "Proporciones reales, no una lista plana", "Un dato nuevo en cada lanzamiento"],
    en: ["The order sticks because you use it, not recite it", "Real proportions, not a flat list", "A new fact with every launch"],
    ca: ["L'ordre s'aprèn jugant, no memoritzant", "Proporcions reals, no una llista plana", "Una dada nova a cada llançament"],
  },
  'coordenadas': {
    es: ["Latitud y longitud, no solo un mapa mudo", "La distancia real decide, no una casilla", "Un hemisferio a la vez"],
    en: ["Latitude and longitude, not just a blank map", "Real distance decides, not a tickbox", "One hemisphere at a time"],
    ca: ["Latitud i longitud, no només un mapa mut", "La distància real decideix, no una casella", "Un hemisferi cada vegada"],
  },
  'rayos-x': {
    es: ["Cada parte en su sitio y con su forma", "Función y dato en cada intento", "28 partes, 6 sistemas y tres niveles"],
    en: ["Every part in its place, with its shape", "Function and fact on every attempt", "28 parts, 6 systems and three levels"],
    ca: ["Cada part al seu lloc i amb la seva forma", "Funció i dada en cada intent", "28 parts, 6 sistemes i tres nivells"],
  },
  'circuito-cerrado': {
    es: ["Serie y paralelo, con las manos", "No es solo encendida o apagada", "De un interruptor a un circuito mixto"],
    en: ["Series and parallel, hands-on", "It's not just on or off", "From one switch to a mixed circuit"],
    ca: ["Sèrie i paral·lel, amb les mans", "No és només encesa o apagada", "D'un interruptor a un circuit mixt"],
  },
  'encuentra-elemento': {
    es: ["Traducir de verdad, no elegir entre 4", "La categoría también es una pista de posición", "De 12 elementos a la tabla completa hasta el Radón"],
    en: ["Real translation, not picking from 4", "Category is also a position clue", "From 12 elements to the full table up to Radon"],
    ca: ["Traduir de veritat, no triar entre 4", "La categoria també és una pista de posició", "De 12 elements a la taula completa fins al Radó"],
  },
}

export function skillsFor(gameId, lang = 'es') {
  const entry = EXERCISE_SKILLS[gameId]
  return entry && (entry[lang] ?? entry.es)
}
