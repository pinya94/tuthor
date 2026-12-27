// ── Catálogo por tema: el modelo uniforme de TODA la plataforma ──────────────
//
//        Materia  →  Tema  →  Formato  →  Nivel
//
//   Materia   qué asignatura            (historia, matematicas…)
//   Tema      qué trozo del temario     (Guerra Civil, Sumas…)
//   Formato   con qué MECÁNICA se hace  (Línea del Tiempo, Portadas, NumPath…)
//   Nivel     con qué dificultad        (Primaria, ESO, Bachillerato)
//
// `formato` es SIEMPRE la mecánica, nunca el nivel: eso es lo que hace que la
// estructura sea la misma en historia, matemáticas y cualquier materia futura.
// El nivel es un cuarto eje aparte, y solo existe si el formato lo usa
// (¿Quién es quién? y Portadas no tienen dificultad).
//
// Este fichero es la ÚNICA fuente de verdad de qué combinaciones existen. Lo
// consumen por igual las páginas del alumno (HistoriaTema, MatematicasTema),
// el selector de tareas del profesor y el enrutado/etiquetado de tareas, así
// que no pueden desincronizarse. Las páginas deciden CÓMO se ve cada tarjeta
// (copy, gradientes); el catálogo decide QUÉ está disponible.
//
// Las listas de disponibilidad se escriben aquí a mano (y NO se derivan
// importando historiaEvents/portadas) para no arrastrar ~140 kB de datos a
// cada bundle que use el catálogo. Un test de invariantes las valida contra
// los datos reales, así que no pueden quedarse obsoletas en silencio.

import { MODOS, GRADOS } from './mathEngine'
import { EXAMS } from './exams'

const NIVEL_IDS = Object.keys(GRADOS) // primaria, eso, bachillerato

// Temas de matemáticas = modos de cálculo. 'funciones' queda fuera: no es una
// operación con niveles, tiene sus propios juegos y exámenes en el catálogo.
const MATH_TEMA_IDS = Object.keys(MODOS).filter(id => id !== 'funciones')

const nivelLabel = id => ({
  es: GRADOS[id].label,
  en: GRADOS[id].labelEn || GRADOS[id].label,
  ca: GRADOS[id].labelCa || GRADOS[id].label,
})

export const LEVELS = Object.fromEntries(
  NIVEL_IDS.map(id => [id, { label: nivelLabel(id), emoji: GRADOS[id].emoji }])
)

// Materias basadas en exámenes (ExamenMC): cada combinación tema+formato ES un
// examen distinto del registro, y ExamenMC guarda `category = su propio id`.
// Se declaran con el mapa `formatos: { <formato>: <examId> }` dentro del tema,
// que además permite ids irregulares (ortografía no sigue el patrón de
// gramática). El formato solo aporta la etiqueta; el examen sale del tema.
//
// `extra.niveles` es el CURSO en el que se da el tema (Primaria / ESO /
// Bachillerato), y no tiene nada que ver con la dificultad de un formato: un
// examen tipo test no tiene dificultad (`usesLevel: false`) y aun así su tema
// se da en un curso concreto. Confundir los dos ejes es un error real que ya
// se cometió una vez — ver el test de regresión en temario.test.js.
//
// Hasta septiembre de 2026 este dato vivía en el `const TEMAS` privado de
// cada página de materia (QuimicaIndex.jsx, GeografiaIndex.jsx…), duplicado y
// fuera del alcance de quien dice ser la fuente única. Ahora vive aquí y esas
// páginas lo leen con nivelesDeTema(). Un tema SIN niveles declarados vale
// para cualquier curso: si no consta, no se esconde.
const examTema = (formatos, extra = {}) => ({ niveles: [], formatos, ...extra })
const examFormato = (label, emoji) => ({ label, emoji, usesLevel: false, tracksTopic: true })
// Examen COMPARTIDO por varios temas (p.ej. el mismo examen de GeoMapa sirve
// para Europa, Asia…: la región va en la dirección, ?tema=asia). Como la página
// guarda `category` fija, no puede decir qué tema se jugó: la category de la
// tarea es el tema (para etiquetar y enrutar) y el match cae a solo-juego.
const compartido = exam => ({ exam, shared: true })

export const TOPIC_CATALOG = {
  historia: {
    // Niveles con eventos para cada tema (validado en tests contra
    // historiaEvents.js). Un tema sin nivel disponible no se puede jugar.
    // Cada tema mantiene sus niveles (para la mecánica) y AHORA además
    // declara `formatos.teoria`: el examen tipo test propio del tema, que
    // topicFormats() fusiona con los de mecánica de abajo (ver el comentario
    // de esa función — antes de este cambio, declarar cualquier formato por
    // examen apagaba los de mecánica del tema entero).
    temas: {
      primaria: { niveles: ['primaria'], formatos: { teoria: 'primaria' } },
      gce: { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'gce' } },
      wwii: { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'wwii' } },
      roma: { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'roma' } },
      usa: { niveles: ['bachillerato'], formatos: { teoria: 'usa' } },
      // Con eventos reales en historiaEvents.js (categoria: 'franquismo'),
      // así que además de teoría tiene Línea del Tiempo y Juego de Fechas —
      // ver la restricción `temas` de esos dos formatos abajo. Sin
      // quien-es-quien ni portadas: esos piden un pool propio (personajes/
      // portadas) que no existe para este tema, igual que en 'roma'/'antigua'.
      franquismo: { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'franquismo' } },
      prehistoria: { niveles: ['primaria', 'eso', 'bachillerato'], formatos: { teoria: 'prehistoria' } },
      // Panorama de Mesopotamia/Egipto/Grecia — Roma ya tiene su propio tema
      // 'roma'. Ahora con eventos reales en historiaEvents.js (categoria:
      // 'antigua'), así que además de teoría tiene Línea del Tiempo y Juego
      // de Fechas — ver la restricción `temas` de esos dos formatos abajo.
      antigua: { niveles: ['primaria', 'eso', 'bachillerato'], formatos: { teoria: 'antigua' } },
      'edad-media': { niveles: ['primaria', 'eso', 'bachillerato'], formatos: { teoria: 'edad-media' } },
      'edad-moderna': { niveles: ['primaria', 'eso', 'bachillerato'], formatos: { teoria: 'edad-moderna' } },
      // Edad Contemporánea, con eventos en historiaEvents.js solo de ESO y
      // Bachillerato (no se dan en Primaria). Sin quien-es-quien ni portadas:
      // no hay pool de personajes ni titulares propios de estos temas.
      'revolucion-francesa': { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'revolucion-francesa' } },
      'revolucion-industrial': { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'revolucion-industrial' } },
      'primera-guerra-mundial': { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'primera-guerra-mundial' } },
      'guerra-fria': { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'guerra-fria' } },
      entreguerras: { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'entreguerras' } },
      // Con su propia tanda de personajes (PERSONAJES_CIENCIA) para ¿Quién es quién?
      ciencia: { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'historia-ciencia' } },
      'espana-xix': { niveles: ['eso', 'bachillerato'], formatos: { teoria: 'espana-xix' } },
    },
    formatos: {
      teoria: examFormato({ es: 'Teoría (tipo test)', en: 'Theory (quiz)', ca: 'Teoria (tipus test)' }, '📝'),
      'linea-temporal': {
        label: { es: 'Línea del Tiempo', en: 'Timeline', ca: 'Línia del Temps' },
        emoji: '📜',
        game: 'linea-temporal',
        usesLevel: true,
        tracksTopic: true,
        temas: ['primaria', 'gce', 'wwii', 'roma', 'usa', 'antigua', 'franquismo', 'prehistoria', 'edad-media', 'edad-moderna', 'revolucion-francesa', 'revolucion-industrial', 'primera-guerra-mundial', 'guerra-fria', 'entreguerras', 'espana-xix', 'ciencia'],
      },
      // ¿Por Qué Pasó?: causas y consecuencias. La página guarda category = tema
      // al llegar con uno (solo hechos de ese tema).
      'por-que-paso': {
        label: { es: '¿Por Qué Pasó? Causas y consecuencias (juego)', en: 'Why Did It Happen? Causes and consequences (game)', ca: 'Per Què Va Passar? Causes i conseqüències (joc)' },
        emoji: '🗝️',
        game: 'por-que-paso',
        usesLevel: false,
        tracksTopic: true,
        temas: ['prehistoria', 'roma', 'edad-media', 'ciencia', 'edad-moderna', 'usa', 'revolucion-francesa', 'revolucion-industrial', 'espana-xix', 'primera-guerra-mundial', 'entreguerras', 'gce', 'wwii', 'guerra-fria', 'franquismo'],
      },
      'quien-es-quien': {
        label: { es: '¿Quién es quién?', en: 'Who is who?', ca: 'Qui és qui?' },
        emoji: '🕵️',
        game: 'quien-es-quien',
        usesLevel: false, // el pool de personajes no depende del nivel
        tracksTopic: true,
        // Roma/Antigua/Prehistoria se quedan fuera: sin pool propio de
        // personajes. Prehistoria además no puede tenerlo NUNCA — no hay
        // ningún nombre propio conocido de esa época, por definición.
        temas: ['primaria', 'gce', 'wwii', 'usa', 'franquismo', 'edad-media', 'edad-moderna', 'ciencia'],
      },
      'portadas': {
        label: { es: 'Portadas', en: 'Headlines', ca: 'Portades' },
        emoji: '📰',
        game: 'portadas-examen',
        usesLevel: false,
        // La página guarda category fija ('portadas-examen'), así que no puede
        // decir qué tema se jugó: la tarea se completa jugando Portadas de
        // cualquier tema. Cambiarlo rompería el conteo de aprobados del perfil.
        tracksTopic: false,
        // Roma/Antigua/Edad Media/Prehistoria se quedan fuera a propósito:
        // no existía prensa escrita en esas épocas — un titular de periódico
        // ahí sería anacrónico, no un descuido. Edad Moderna entra pero con
        // datos.temas filtrados a partir de ~1600 (los primeros periódicos
        // reales), no con toda su franja 1492-1789.
        temas: ['primaria', 'gce', 'wwii', 'usa', 'franquismo', 'edad-moderna'],
      },
      'juego-fechas': {
        label: { es: 'Juego de Fechas', en: 'Date Game', ca: 'Joc de Dates' },
        emoji: '📅',
        game: 'juego-fechas',
        usesLevel: true,
        tracksTopic: true,
        temas: ['primaria', 'gce', 'wwii', 'roma', 'usa', 'antigua', 'franquismo', 'prehistoria', 'edad-media', 'edad-moderna', 'revolucion-francesa', 'revolucion-industrial', 'primera-guerra-mundial', 'guerra-fria', 'entreguerras', 'espana-xix', 'ciencia'],
        // Escribir el año exacto es inviable en Primaria (rango demasiado amplio)
        niveles: {
          primaria: [],
          gce: ['eso', 'bachillerato'],
          wwii: ['eso', 'bachillerato'],
          roma: ['eso', 'bachillerato'],
          usa: ['bachillerato'],
          antigua: ['eso', 'bachillerato'],
          franquismo: ['eso', 'bachillerato'],
          prehistoria: ['eso', 'bachillerato'],
          'edad-media': ['eso', 'bachillerato'],
          'edad-moderna': ['eso', 'bachillerato'],
          'revolucion-francesa': ['eso', 'bachillerato'],
          'revolucion-industrial': ['eso', 'bachillerato'],
          'primera-guerra-mundial': ['eso', 'bachillerato'],
          'guerra-fria': ['eso', 'bachillerato'],
          entreguerras: ['eso', 'bachillerato'],
          'espana-xix': ['eso', 'bachillerato'],
          ciencia: ['eso', 'bachillerato'],
        },
      },
    },
  },

  matematicas: {
    temas: {
      // Modos de cálculo: se practican en los tres niveles con las mecánicas
      // de abajo (formato por mecánica, no por examen).
      ...Object.fromEntries(MATH_TEMA_IDS.map(id => [id, { niveles: [...NIVEL_IDS] }])),
      // Temas con página propia en /estudiar/matematicas/<tema>: aquí el
      // formato es qué prueba se hace, igual que en ciencias.
      funciones: examTema({
        teoria: 'funciones',
        'caza-funcion': 'funciones-grafica-test',
        trayectoria: 'trayectoria-examen',
        portero: 'portero-examen',
        rectas: 'rectas-test',
      }, { niveles: ['eso', 'bachillerato'] }),
      algebra: examTema({
        teoria: 'algebra',
        'balanza-algebraica': 'balanza-algebraica-test',
        'segundo-grado': 'ecuaciones-segundo-grado-test',
        'caza-la-raiz': 'caza-la-raiz-test',
        sistemas: 'sistemas-ecuaciones-test',
        'cruce-rectas': 'cruce-rectas-test',
      }, { niveles: ['eso', 'bachillerato'] }),
      geometria: examTema({ teoria: 'geometria', 'figuras-compuestas': 'figuras-compuestas', 'construye-figura': 'construye-figura-test' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      // Cuerpos geométricos: áreas y volúmenes, con su juego.
      'cuerpos-geometricos': examTema({ 'cuanto-cabe': 'cuanto-cabe-test' }, { niveles: ['primaria', 'eso'] }),
      fracciones: examTema({ teoria: 'fracciones', 'reparte-pastel': 'reparte-pastel-test', 'menor-a-mayor': 'menor-a-mayor-test' }, { niveles: ['primaria', 'eso'] }),
      porcentajes: examTema({ teoria: 'porcentajes', rebajas: 'rebajas-test' }, { niveles: ['primaria', 'eso'] }),
      proporcionalidad: examTema({ 'la-fiesta': 'la-fiesta-test' }, { niveles: ['primaria', 'eso'] }),
      divisibilidad: examTema({ teoria: 'divisibilidad', 'bloques-primos': 'bloques-primos-test' }, { niveles: ['primaria', 'eso'] }),
      trigonometria: examTema({ teoria: 'trigonometria', 'angulo-recto': 'angulo-recto-test' }, { niveles: ['eso', 'bachillerato'] }),
      potencias: examTema({ teoria: 'potencias', escala: 'escala-universo-test' }, { niveles: ['primaria', 'eso'] }),
      sucesiones: examTema({ teoria: 'sucesiones', serie: 'sigue-serie-test' }, { niveles: ['eso', 'bachillerato'] }),
      estadistica: examTema({
        teoria: 'estadistica',
        'estadistico-media': 'estadistico-media-test',
        'estadistico-mediana': 'estadistico-mediana-test',
        'estadistico-moda': 'estadistico-moda-test',
        'estadistico-rango': 'estadistico-rango-test',
      }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      graficos: examTema({
        'grafico-tendencia': 'lee-grafico-tendencia',
        'grafico-variacion': 'lee-grafico-variacion',
        'grafico-relacion': 'lee-grafico-relacion',
        'grafico-medida': 'lee-grafico-medida',
        'grafico-tabla': 'lee-grafico-tabla',
      }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      'enteros-racionales': examTema({ teoria: 'enteros-racionales', 'salta-recta': 'salta-recta-test' }, { niveles: ['eso'] }),
      'medida-tiempo': examTema({ reloj: 'reloj-horas-test' }, { niveles: ['primaria'] }),
      'el-dinero': examTema({ dinero: 'el-cambio-test' }, { niveles: ['primaria'] }),
      'numeros-romanos': examTema({ romanos: 'numeros-romanos-test' }, { niveles: ['primaria', 'eso'] }),
      'conversion-unidades': examTema({ escalera: 'escalera-unidades-test' }, { niveles: ['primaria', 'eso'] }),
      'redondeo': examTema({ redondeo: 'redondeo-test' }, { niveles: ['primaria', 'eso'] }),
      'numeros-decimales': examTema({ teoria: 'numeros-decimales-test' }, { niveles: ['primaria', 'eso'] }),
      'tablas-multiplicar': examTema({ tablas: 'tablas-multiplicar-test' }, { niveles: ['primaria'] }),
    },
    formatos: {
      // Formatos por examen (temas con página propia)
      teoria: examFormato({ es: 'Teoría (tipo test)', en: 'Theory (quiz)', ca: 'Teoria (tipus test)' }, '📝'),
      'caza-funcion': examFormato({ es: 'Caza la Función (con el juego)', en: 'Function Hunt (with the game)', ca: 'Caça la Funció (amb el joc)' }, '📈'),
      trayectoria: examFormato({ es: 'Trayectoria (con el juego)', en: 'Trajectory (with the game)', ca: 'Trajectòria (amb el joc)' }, '⚽'),
      portero: examFormato({ es: 'El Portero (con el juego)', en: 'The Goalkeeper (with the game)', ca: 'El Porter (amb el joc)' }, '🥅'),
      'balanza-algebraica': examFormato({ es: 'Balanza Algebraica (con el juego)', en: 'Algebra Balance (with the game)', ca: 'Balança Algebraica (amb el joc)' }, '⚖️'),
      'segundo-grado': examFormato({ es: 'Ecuaciones de 2º grado', en: 'Quadratic equations', ca: 'Equacions de 2n grau' }, '🧮'),
      'construye-figura': examFormato({ es: 'Construye la Figura: área y perímetro (con el juego)', en: 'Build the Shape: area and perimeter (with the game)', ca: 'Construeix la Figura: àrea i perímetre (amb el joc)' }, '🔲'),
      'cuanto-cabe': examFormato({ es: '¿Cuánto Cabe? Áreas y volúmenes (con el juego)', en: 'How Much Fits? Surface area and volume (with the game)', ca: 'Quant Hi Cap? Àrees i volums (amb el joc)' }, '📦'),
      'caza-la-raiz': examFormato({ es: 'Caza la Raíz: ecuaciones de 2.º grado (con el juego)', en: 'Root Hunt: quadratic equations (with the game)', ca: 'Caça l’Arrel: equacions de 2n grau (amb el joc)' }, '🌱'),
      'cruce-rectas': examFormato({ es: 'Cruce de Rectas: método gráfico (con el juego)', en: 'Line Crossing: graphical method (with the game)', ca: 'Encreuament de Rectes: mètode gràfic (amb el joc)' }, '✖️'),
      sistemas: examFormato({ es: 'Sistemas de ecuaciones', en: 'Simultaneous equations', ca: "Sistemes d'equacions" }, '🔗'),
      rectas: examFormato({ es: 'Rectas: pendiente y puntos', en: 'Lines: slope and points', ca: 'Rectes: pendent i punts' }, '📏'),
      'reparte-pastel': examFormato({ es: 'Reparte el Pastel (con el juego)', en: 'Slice the Cake (with the game)', ca: 'Reparteix el Pastís (amb el joc)' }, '🍰'),
      rebajas: examFormato({ es: 'Rebajas (con el juego)', en: 'Sale! (with the game)', ca: 'Rebaixes (amb el joc)' }, '🛍️'),
      'la-fiesta': examFormato({ es: 'La Fiesta (con el juego)', en: 'Party Planner (with the game)', ca: 'La Festa (amb el joc)' }, '🎉'),
      'bloques-primos': examFormato({ es: 'Bloques Primos (con el juego)', en: 'Prime Blocks (with the game)', ca: 'Blocs Primers (amb el joc)' }, '🧱'),
      'angulo-recto': examFormato({ es: 'Ángulo Recto (con el juego)', en: 'Right Angle (with the game)', ca: 'Angle Recte (amb el joc)' }, '📐'),
      escala: examFormato({ es: 'Escala del Universo (con el juego)', en: 'Universe Scale (with the game)', ca: 'Escala de l’Univers (amb el joc)' }, '🔭'),
      serie: examFormato({ es: 'Sigue la Serie (con el juego)', en: 'Next in Line (with the game)', ca: 'Segueix la Sèrie (amb el joc)' }, '🐚'),
      'menor-a-mayor': examFormato({ es: 'De Menor a Mayor (con el juego)', en: 'Least to Greatest (with the game)', ca: 'De Menor a Major (amb el joc)' }, '📶'),
      'figuras-compuestas': examFormato({ es: 'Figuras Compuestas', en: 'Composite Shapes', ca: 'Figures Compostes' }, '📐'),
      'grafico-tendencia': examFormato({ es: 'Tendencias y extremos', en: 'Trends and extremes', ca: 'Tendències i extrems' }, '📈'),
      'grafico-variacion': examFormato({ es: 'Variaciones y porcentajes', en: 'Changes and percentages', ca: 'Variacions i percentatges' }, '📊'),
      'grafico-relacion': examFormato({ es: 'Dos series: beneficio y saldo', en: 'Two series: profit and balance', ca: 'Dues sèries: benefici i saldo' }, '💶'),
      'grafico-medida': examFormato({ es: 'Media y mediana en gráficos', en: 'Mean and median from charts', ca: 'Mitjana i mediana en gràfics' }, '🧮'),
      'grafico-tabla': examFormato({ es: 'Clasificaciones y desempates', en: 'Tables and tiebreakers', ca: 'Classificacions i desempats' }, '🏆'),
      'salta-recta': examFormato({ es: 'Salta la Recta (con el juego)', en: 'Jump the Number Line (with the game)', ca: 'Salta la Recta (amb el joc)' }, '🐸'),
      reloj: examFormato({ es: 'El Reloj (con el juego)', en: 'The Clock (with the game)', ca: 'El Rellotge (amb el joc)' }, '🕐'),
      dinero: examFormato({ es: 'El Cambio (con el juego)', en: 'The Change (with the game)', ca: 'El Canvi (amb el joc)' }, '💶'),
      romanos: examFormato({ es: 'Números Romanos (con el juego)', en: 'Roman Numerals (with the game)', ca: 'Números Romans (amb el joc)' }, '🏛️'),
      escalera: examFormato({ es: 'La Escalera de Unidades (con el juego)', en: 'The Unit Staircase (with the game)', ca: 'L\'Escala d\'Unitats (amb el joc)' }, '🔟'),
      redondeo: examFormato({ es: 'Redondeo (con el juego)', en: 'Rounding (with the game)', ca: 'Arrodoniment (amb el joc)' }, '📍'),
      tablas: examFormato({ es: 'Tablas de Multiplicar (con el juego)', en: 'Times Tables (with the game)', ca: 'Taules de Multiplicar (amb el joc)' }, '✖️'),
      'estadistico-media': examFormato({ es: 'Solo Media', en: 'Mean Only', ca: 'Només Mitjana' }, '📊'),
      'estadistico-mediana': examFormato({ es: 'Solo Mediana', en: 'Median Only', ca: 'Només Mediana' }, '📊'),
      'estadistico-moda': examFormato({ es: 'Solo Moda', en: 'Mode Only', ca: 'Només Moda' }, '📊'),
      'estadistico-rango': examFormato({ es: 'Solo Rango', en: 'Range Only', ca: 'Només Rang' }, '📊'),
      // Formatos por mecánica (solo para los modos de cálculo)
      'examen-practica': {
        temas: MATH_TEMA_IDS,
        label: { es: 'Examen de práctica', en: 'Practice exam', ca: 'Examen de pràctica' },
        emoji: '📝',
        game: 'matematicas-examen',
        usesLevel: true,
        tracksTopic: false, // guarda category fija 'matematicas-examen'
      },
      'acercate': {
        temas: MATH_TEMA_IDS,
        label: { es: 'Acércate al número', en: 'Target Number', ca: "Apropa't al nombre" },
        emoji: '🎯',
        game: 'matematicas',
        usesLevel: true,
        tracksTopic: true,
        // Único formato que guarda tema Y nivel en la category
        category: (tema, nivel) => `${tema}-${nivel}`,
      },
      'numpath': {
        temas: MATH_TEMA_IDS,
        label: { es: 'NumPath', en: 'NumPath', ca: 'NumPath' },
        emoji: '🧮',
        game: 'numpath',
        usesLevel: true,
        tracksTopic: false, // guarda solo game, sin category
      },
    },
  },

  // La misma materia analizada de dos maneras: señalar sobre la frase real
  // (familia frases-*, la mecánica de Analiza la Frase) o tipo test
  // (familia espanol-*). Antes eran 23 exámenes planos con nombres casi
  // idénticos ("Sustantivos" salía dos veces).
  lengua: {
    temas: {
      sustantivos: examTema({ senalar: 'frases-sustantivos-test', test: 'espanol-gramatica-sustantivos-test' }, { niveles: ['primaria', 'eso'] }),
      verbos: examTema({ senalar: 'frases-verbos-test', test: 'espanol-gramatica-verbos-test', montaVerbo: 'monta-el-verbo-test' }, { niveles: ['primaria', 'eso'] }),
      adjetivos: examTema({ senalar: 'frases-adjetivos-test', test: 'espanol-gramatica-adjetivos-test' }, { niveles: ['primaria', 'eso'] }),
      determinantes: examTema({ senalar: 'frases-determinantes-test', test: 'espanol-gramatica-determinantes-test' }, { niveles: ['primaria', 'eso'] }),
      pronombres: examTema({ senalar: 'frases-pronombres-test', test: 'espanol-gramatica-pronombres-test' }, { niveles: ['primaria', 'eso'] }),
      adverbios: examTema({ senalar: 'frases-adverbios-test', test: 'espanol-gramatica-adverbios-test' }, { niveles: ['primaria', 'eso'] }),
      nexos: examTema({ senalar: 'frases-nexos-test', test: 'espanol-gramatica-nexos-test' }, { niveles: ['primaria', 'eso'] }),
      morfologia: examTema({ senalar: 'frases-morfologia-test', test: 'espanol-gramatica-morfologia-test' }, { niveles: ['primaria', 'eso'] }),
      sintaxis: examTema({ senalar: 'frases-sintaxis-test', test: 'espanol-gramatica-sintaxis-test' }, { niveles: ['eso', 'bachillerato'] }),
      complementos: examTema({ senalar: 'frases-complementos-test' }, { niveles: ['eso', 'bachillerato'] }),
      clases: examTema({ senalar: 'frases-clases-test' }, { niveles: ['primaria', 'eso'] }),
      acentuacion: examTema({ test: 'espanol-ortografia-acentuacion-test' }, { niveles: ['primaria', 'eso'] }),
      bv: examTema({ test: 'espanol-ortografia-bv-test' }, { niveles: ['primaria', 'eso'] }),
      gj: examTema({ test: 'espanol-ortografia-gj-test' }, { niveles: ['primaria', 'eso'] }),
      letras: examTema({ test: 'espanol-ortografia-letras-test', letra: 'que-letra-test' }, { niveles: ['primaria', 'eso'] }),
      puntuacion: examTema({ test: 'espanol-ortografia-puntuacion-test', coma: 'coma-a-coma-test' }, { niveles: ['primaria', 'eso'] }),
      vocabulario: examTema({ fabrica: 'fabrica-palabras-test' }, { niveles: ['primaria', 'eso'] }),
      literatura: examTema({ test: 'espanol-literatura-test', biblioteca: 'la-biblioteca-test' }, { niveles: ['eso', 'bachillerato'] }),
      textos: examTema({ test: 'espanol-textos-test', detective: 'detective-textos-test' }, { niveles: ['primaria', 'eso'] }),
      figuras: examTema({ test: 'espanol-figuras-test', cazar: 'cazafiguras-test' }, { niveles: ['eso', 'bachillerato'] }),
      metrica: examTema({ medir: 'mide-el-verso-test' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      // Un tema, dos formatos: el juego (arcade, por tiempo) y su examen (sin
      // reloj, con nota). Los dos sobre textos EN CASTELLANO: el inglés cuelga
      // de Inglés → spelling, y el catalán no tiene tema porque no hay materia.
      correccion: examTema({ corregirExamen: 'corrige-el-texto-test' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
    },
    formatos: {
      // El juego mezcla clases de palabra, género y número: su sitio es el tema
      // "Clases de Palabras" y no los temas sueltos, que prometerían más
      // precisión de la que tiene. tracksTopic: false porque no guarda category
      // (ver su saveActivity) — mismo criterio que Portadas y NumPath.
      // La página guarda category = 'acentuacion', así que la tarea del
      // profesor se completa sola al jugarla.
      // ¿Qué Letra Va? cubre b/v, g/j y el resto de letras dudosas. Su examen
      // cuelga solo de «letras» (un examen en tres temas colisiona al volver de
      // una tarea); en b/v y g/j sale el juego. tracksTopic: false porque la
      // página guarda siempre category = 'letras'.
      fabrica: examFormato({ es: 'La Fábrica de Palabras (con el juego)', en: 'The Word Factory (with the game)', ca: 'La Fàbrica de Paraules (amb el joc)' }, '🏭'),
      queLetra: {
        label: { es: '¿Qué Letra Va? (juego)', en: 'Which Letter? (game)', ca: 'Quina Lletra Va? (joc)' },
        emoji: '🔠',
        game: 'que-letra',
        usesLevel: false,
        tracksTopic: false,
        temas: ['bv', 'gj'],
      },
      tilde: {
        label: { es: 'Pon la Tilde (juego)', en: 'Spanish Accents (game)', ca: 'Posa l\'Accent (joc)' },
        emoji: '✏️',
        game: 'pon-la-tilde',
        usesLevel: false,
        tracksTopic: true,
        temas: ['acentuacion'],
      },
      // La página guarda category según el idioma del texto ('correccion' en
      // castellano, ver CATEGORIA_POR_IDIOMA en lib/corrigeTexto.js), así que
      // esta tarea no se completa jugando el texto en inglés o en catalán.
      corregir: {
        label: { es: 'Corrige el Texto (juego)', en: 'Spot the Mistakes (game)', ca: 'Corregeix el Text (joc)' },
        emoji: '🔍',
        game: 'corrige-el-texto',
        usesLevel: false,
        tracksTopic: true,
        temas: ['correccion'],
      },
      medir: examFormato({ es: 'Mide el verso (con el juego)', en: 'Measure the Verse (with the game)', ca: 'Mesura el vers (amb el joc)' }, '✒️'),
      coma: examFormato({ es: 'Coma a Coma (con el juego)', en: 'Coma a Coma (with the game)', ca: 'Coma a Coma (amb el joc)' }, '🖋️'),
      montaVerbo: examFormato({ es: 'Monta el Verbo: conjugación (con el juego)', en: 'Monta el Verbo: conjugation (with the game)', ca: 'Monta el Verbo: conjugació (amb el joc)' }, '🛠️'),
      cazar: examFormato({ es: 'Cazafiguras (con el juego)', en: 'Cazafiguras (with the game)', ca: 'Cazafiguras (amb el joc)' }, '🎭'),
      letra: examFormato({ es: '¿Qué Letra Va? (con el juego)', en: 'Which Letter? (with the game)', ca: 'Quina Lletra Va? (amb el joc)' }, '🔠'),
      detective: examFormato({ es: 'Detective de Textos (con el juego)', en: 'Detective de Textos (with the game)', ca: 'Detective de Textos (amb el joc)' }, '📑'),
      biblioteca: examFormato({ es: 'La Biblioteca (con el juego)', en: 'La Biblioteca (with the game)', ca: 'La Biblioteca (amb el joc)' }, '📚'),
      corregirExamen: examFormato({ es: 'Corregir el texto (examen)', en: 'Proofread the text (exam)', ca: 'Corregir el text (examen)' }, '🔍'),
      intruso: {
        label: { es: 'El Intruso (juego)', en: 'The Odd One Out (game)', ca: "L'Intrús (joc)" },
        emoji: '🔍',
        game: 'intruso',
        usesLevel: false,
        tracksTopic: false,
        temas: ['clases'],
      },
      senalar: examFormato({ es: 'Señalar en la frase', en: 'Spot in the sentence', ca: 'Assenyalar a la frase' }, '🧐'),
      test: examFormato({ es: 'Tipo test', en: 'Multiple choice', ca: 'Tipus test' }, '📚'),
    },
  },

  // Tema = la región (las 7 de /estudiar/geografia); formato = la mecánica.
  // Los cinco continentes comparten sus exámenes (la región va en la dirección);
  // España y EE. UU. tienen examen propio.
  geografia: {
    temas: {
      europa: examTema({ pistas: compartido('geografia-examen'), mapa: compartido('geomapa-examen'), coordenadas: compartido('coordenadas-test') }, { niveles: ['eso'] }),
      america: examTema({ pistas: compartido('geografia-examen'), mapa: compartido('geomapa-examen'), coordenadas: compartido('coordenadas-test') }, { niveles: ['eso'] }),
      asia: examTema({ pistas: compartido('geografia-examen'), mapa: compartido('geomapa-examen'), coordenadas: compartido('coordenadas-test') }, { niveles: ['eso', 'bachillerato'] }),
      africa: examTema({ pistas: compartido('geografia-examen'), mapa: compartido('geomapa-examen'), coordenadas: compartido('coordenadas-test') }, { niveles: ['bachillerato'] }),
      // Sin pistas ni mapa: son exámenes de 10 países y aquí hay 3 (las coordenadas repiten)
      oceania: examTema({ coordenadas: compartido('coordenadas-test') }, { niveles: ['bachillerato'] }),
      // Puzle de Mapas: cada mapa es su propio examen (el juego no tiene selector)
      espana: examTema({ mapa: 'geomapa-espana-examen', puzleProvincias: 'puzle-mapa-provincias-test', puzleComunidades: 'puzle-mapa-comunidades-test', puzleComarques: 'puzle-mapa-comarques-test' }, { niveles: ['primaria'] }),
      eeuu: examTema({ mapa: 'geomapa-eeuu-examen', puzleEstados: 'puzle-mapa-estados-test' }, { niveles: ['primaria', 'eso'] }),
      // El único tema de geografía que no es una región: aquí no se señala
      // nada en el mapa, se pregunta por los conceptos (relieve, ríos, clima).
      fisica: examTema({ teoria: 'geografia-fisica-test', masOMenos: 'mas-o-menos-test', climograma: 'climograma-test', rios: 'rios-montanas-test', riosMundo: 'rios-montanas-mundo-test', riosEeuu: 'rios-montanas-eeuu-test', riosEuropa: 'rios-montanas-europa-test', riosReinoUnido: 'rios-montanas-reino-unido-test' }, { niveles: ['primaria', 'eso'] }),
      humana: examTema({ teoria: 'geografia-humana-test', piramide: 'piramide-poblacion-test' }, { niveles: ['primaria', 'eso'] }),
      'union-europea': examTema({ teoria: 'geografia-ue-test', europa27: 'europa-27-test' }, { niveles: ['eso', 'bachillerato'] }),
      constitucion: examTema({ teoria: 'geografia-constitucion-test', quienDecide: 'quien-decide-test' }, { niveles: ['eso', 'bachillerato'] }),
      // Mapas, escalas, coordenadas y husos horarios (1.º de ESO), con su juego
      representacion: examTema({ teoria: 'geografia-representacion-test', husos: 'que-hora-es-test', distancias: 'mas-lejos-test' }, { niveles: ['primaria', 'eso'] }),
      // El mapa del mundo a grandes rasgos (Primaria y 1.º ESO), con su juego
      'continentes-oceanos': examTema({ continentes: 'continentes-oceanos-test' }, { niveles: ['primaria', 'eso'] }),
    },
    formatos: {
      pistas: examFormato({ es: 'Adivina por pistas', en: 'Guess from clues', ca: 'Endevina per pistes' }, '🌍'),
      mapa: examFormato({ es: 'Señala en el mapa', en: 'Point on the map', ca: 'Assenyala al mapa' }, '🗺️'),
      puzleProvincias: examFormato({ es: 'Puzle de las provincias (con el juego)', en: 'Provinces puzzle (with the game)', ca: 'Puzle de les províncies (amb el joc)' }, '📍'),
      puzleComunidades: examFormato({ es: 'Puzle de las comunidades (con el juego)', en: 'Regions puzzle (with the game)', ca: 'Puzle de les comunitats (amb el joc)' }, '🧩'),
      puzleComarques: examFormato({ es: 'Puzle de las comarcas de Cataluña (con el juego)', en: 'Comarques of Catalonia puzzle (with the game)', ca: 'Puzle de les comarques de Catalunya (amb el joc)' }, '🧩'),
      puzleEstados: examFormato({ es: 'Puzle de los estados (con el juego)', en: 'US states puzzle (with the game)', ca: 'Puzle dels estats (amb el joc)' }, '🗽'),
      // España y EE. UU. no lo tienen: Coordenadas trabaja con el pool de
      // PAÍSES curado (coordenadasPaises.js), no con comunidades autónomas
      // ni estados — esa sería una mecánica distinta con datos que aún no
      // existen (lat/lon de cada comunidad/estado).
      coordenadas: examFormato({ es: 'Latitud y longitud (con el juego)', en: 'Latitude & longitude (with the game)', ca: 'Latitud i longitud (amb el joc)' }, '🌐'),
      teoria: examFormato({ es: 'Teoría (tipo test)', en: 'Theory (quiz)', ca: 'Teoria (tipus test)' }, '📝'),
      climograma: examFormato({ es: 'Climograma (con el juego)', en: 'Climate Graph (with the game)', ca: 'Climograma (amb el joc)' }, '🌧️'),
      piramide: examFormato({ es: 'Pirámide de población (con el juego)', en: 'Population Pyramid (with the game)', ca: 'Piràmide de població (amb el joc)' }, '👥'),
      rios: examFormato({ es: 'Ríos y Montañas de España (con el juego)', en: 'Rivers and Mountains of Spain (with the game)', ca: 'Rius i Muntanyes d’Espanya (amb el joc)' }, '🏞️'),
      riosReinoUnido: examFormato({ es: 'Ríos y Montañas del Reino Unido (con el juego)', en: 'Rivers and Mountains of the UK (with the game)', ca: 'Rius i Muntanyes del Regne Unit (amb el joc)' }, '🏰'),
      riosEuropa: examFormato({ es: 'Ríos y Montañas de Europa (con el juego)', en: 'Rivers and Mountains of Europe (with the game)', ca: 'Rius i Muntanyes d’Europa (amb el joc)' }, '🏔️'),
      riosEeuu: examFormato({ es: 'Ríos y Montañas de Estados Unidos (con el juego)', en: 'Rivers and Mountains of the US (with the game)', ca: 'Rius i Muntanyes dels Estats Units (amb el joc)' }, '🗽'),
      riosMundo: examFormato({ es: 'Ríos y Montañas del mundo (con el juego)', en: 'Rivers and Mountains of the World (with the game)', ca: 'Rius i Muntanyes del món (amb el joc)' }, '🌍'),
      europa27: examFormato({ es: 'Europa a 27 (con el juego)', en: 'Europe of 27 (with the game)', ca: 'Europa a 27 (amb el joc)' }, '⭐'),
      quienDecide: examFormato({ es: '¿Quién Decide? (con el juego)', en: 'Who Decides? (with the game)', ca: 'Qui Decideix? (amb el joc)' }, '🗳️'),
      continentes: examFormato({ es: 'Continentes y Océanos (con el juego)', en: 'Continents and Oceans (with the game)', ca: 'Continents i Oceans (amb el joc)' }, '🌍'),
      masOMenos: examFormato({ es: '¿Más o Menos? Población, superficie y relieve (con el juego)', en: 'More or Less? Population, area and landscape (with the game)', ca: 'Més o Menys? Població, superfície i relleu (amb el joc)' }, '🆚'),
      distancias: examFormato({ es: '¿Más Lejos? Distancias (con el juego)', en: 'Further Away? Distances (with the game)', ca: 'Més Lluny? Distàncies (amb el joc)' }, '✈️'),
      husos: examFormato({ es: '¿Qué Hora Es Allí? (con el juego)', en: 'What Time Is It There? (with the game)', ca: 'Quina Hora És Allà? (amb el joc)' }, '🕒'),
    },
  },

  // Ciencias: los temas son los de TEMA_DISCIPLINA (src/data/ciencias.js) y
  // los formatos, las pruebas que ya ofrece /estudiar/<disciplina>/<tema>:
  // el examen teórico y, en los temas que tienen juego, su examen.
  fisica: {
    temas: {
      fuerzas: examTema({ teoria: 'fuerzas', 'fuerza-neta': 'fuerza-neta-test', balanza: 'balanza-test' }, { niveles: ['primaria', 'eso'] }),
      energia: examTema({ teoria: 'energia', cadena: 'cadena-energia-test' }, { niveles: ['primaria', 'eso'] }),
      electricidad: examTema({ teoria: 'electricidad', circuito: 'circuito-cerrado-test' }, { niveles: ['primaria', 'eso'] }),
      'ondas-luz': examTema({ teoria: 'ondas-luz', 'rayo-de-luz': 'rayo-de-luz-test' }, { niveles: ['primaria', 'eso'] }),
      'presion-fluidos': examTema({ teoria: 'presion-fluidos', flota: 'flota-o-se-hunde-test' }, { niveles: ['primaria', 'eso'] }),
      'calor-temperatura': examTema({ teoria: 'calor-temperatura', termometro: 'termometro-test' }, { niveles: ['primaria', 'eso'] }),
      maquinas: examTema({ teoria: 'maquinas', engranajes: 'engranajes-test' }, { niveles: ['primaria', 'eso'] }),
      movimiento: examTema({ teoria: 'movimiento', graficas: 'lee-el-movimiento-test' }, { niveles: ['eso', 'bachillerato'] }),
      dinamica: examTema({ teoria: 'dinamica', newton: 'newton-accion-test' }, { niveles: ['eso', 'bachillerato'] }),
    },
    formatos: {
      teoria: examFormato({ es: 'Teoría (tipo test)', en: 'Theory (quiz)', ca: 'Teoria (tipus test)' }, '📝'),
      'fuerza-neta': examFormato({ es: 'Fuerza Neta (con el juego)', en: 'Net Force (with the game)', ca: 'Força Neta (amb el joc)' }, '🧭'),
      balanza: examFormato({ es: 'Balanza (con el juego)', en: 'Balance (with the game)', ca: 'Balança (amb el joc)' }, '⚖️'),
      circuito: examFormato({ es: 'Circuito Cerrado (con el juego)', en: 'Circuit Complete (with the game)', ca: 'Circuit Complet (amb el joc)' }, '💡'),
      'rayo-de-luz': examFormato({ es: 'Rayo de Luz (con el juego)', en: 'Light Beam (with the game)', ca: 'Raig de Llum (amb el joc)' }, '🔦'),
      cadena: examFormato({ es: 'Cadena de energía (con el juego)', en: 'Energy Chain (with the game)', ca: 'Cadena d’energia (amb el joc)' }, '🔆'),
      termometro: examFormato({ es: 'Termómetro (con el juego)', en: 'Thermometer (with the game)', ca: 'Termòmetre (amb el joc)' }, '🌡️'),
      newton: examFormato({ es: 'Newton en Acción (con el juego)', en: 'Newton in Action (with the game)', ca: 'Newton en Acció (amb el joc)' }, '🍎'),
      graficas: examFormato({ es: 'Lee el movimiento (con el juego)', en: 'Read the Motion (with the game)', ca: 'Llegeix el moviment (amb el joc)' }, '🏁'),
      engranajes: examFormato({ es: 'Engranajes (con el juego)', en: 'Gears (with the game)', ca: 'Engranatges (amb el joc)' }, '⚙️'),
      flota: examFormato({ es: '¿Flota o se hunde? (con el juego)', en: 'Float or Sink? (with the game)', ca: 'Sura o s’enfonsa? (amb el joc)' }, '🚢'),
    },
  },

  quimica: {
    temas: {
      'atomos-moleculas': examTema({ teoria: 'atomos-moleculas', construye: 'construye-atomo-test', 'balanza-ecuaciones': 'balanza-ecuaciones-test' }, { niveles: ['primaria', 'eso'] }),
      'tabla-periodica': examTema({ teoria: 'tabla-periodica', 'encuentra-elemento': 'encuentra-elemento-test' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      'estados-materia': examTema({ teoria: 'estados-materia', gases: 'bajo-presion-test', 'estado-test': 'cambio-estado-test', 'nombres-cambio': 'nombres-cambio-test' }, { niveles: ['primaria', 'eso'] }),
      'mezclas-separacion': examTema({ teoria: 'mezclas-separacion', laboratorio: 'el-laboratorio-test' }, { niveles: ['primaria', 'eso'] }),
      'acidos-bases': examTema({ teoria: 'acidos-bases', 'medidor-ph': 'medidor-ph-test' }, { niveles: ['eso'] }),
      formulacion: examTema({ teoria: 'formulacion', nombra: 'nombra-compuesto-test' }, { niveles: ['eso'] }),
      disoluciones: examTema({ teoria: 'disoluciones', disolucion: 'prepara-disolucion-test' }, { niveles: ['eso'] }),
      estequiometria: examTema({ teoria: 'estequiometria', receta: 'receta-quimica-test' }, { niveles: ['eso', 'bachillerato'] }),
      'enlace-quimico': examTema({ teoria: 'enlace-quimico', enlace: 'que-enlace-test' }, { niveles: ['eso', 'bachillerato'] }),
      'quimica-organica': examTema({ teoria: 'quimica-organica', cadena: 'cadena-carbono-test' }, { niveles: ['eso', 'bachillerato'] }),
    },
    formatos: {
      teoria: examFormato({ es: 'Teoría (tipo test)', en: 'Theory (quiz)', ca: 'Teoria (tipus test)' }, '📝'),
      'balanza-ecuaciones': examFormato({ es: 'Átomos en Equilibrio (con el juego)', en: 'Atoms in Balance (with the game)', ca: "Àtoms en Equilibri (amb el joc)" }, '⚗️'),
      gases: examFormato({ es: 'Bajo Presión (con el juego)', en: 'Under Pressure (with the game)', ca: 'Sota Pressió (amb el joc)' }, '🎈'),
      construye: examFormato({ es: 'Construye el Átomo (con el juego)', en: 'Build the Atom (with the game)', ca: 'Construeix l’Àtom (amb el joc)' }, '⚛️'),
      'encuentra-elemento': examFormato({ es: 'Encuentra el Elemento (con el juego)', en: 'Find the Element (with the game)', ca: "Troba l'Element (amb el joc)" }, '🔬'),
      disolucion: examFormato({ es: 'Prepara la Disolución (con el juego)', en: 'Make the Solution (with the game)', ca: 'Prepara la Dissolució (amb el joc)' }, '💧'),
      enlace: examFormato({ es: '¿Qué Enlace? (con el juego)', en: 'Which Bond? (with the game)', ca: 'Quin Enllaç? (amb el joc)' }, '🔗'),
      receta: examFormato({ es: 'La Receta Química (con el juego)', en: 'The Chemical Recipe (with the game)', ca: 'La Recepta Química (amb el joc)' }, '🥣'),
      cadena: examFormato({ es: 'Cadena de Carbono (con el juego)', en: 'Carbon Chain (with the game)', ca: 'Cadena de Carboni (amb el joc)' }, '⛓️'),
      // Formato por MECÁNICA: la página guarda category = 'estados-materia',
      // así que la tarea del profesor se completa sola al jugarla.
      'estado-test': examFormato({ es: 'Estados de la materia (examen)', en: 'States of matter (exam)', ca: 'Estats de la matèria (examen)' }, '🌡️'),
      laboratorio: examFormato({ es: 'El Laboratorio (con el juego)', en: 'The Lab (with the game)', ca: 'El Laboratori (amb el joc)' }, '🥼'),
      nombra: examFormato({ es: 'Nombra el compuesto (con el juego)', en: 'Name the Compound (with the game)', ca: 'Anomena el compost (amb el joc)' }, '🔣'),
      'medidor-ph': examFormato({ es: 'Medidor de pH (con el juego)', en: 'pH Meter (with the game)', ca: 'Mesurador de pH (amb el joc)' }, '🧪'),
      'nombres-cambio': examFormato({ es: 'Nombres de los cambios (examen)', en: 'Naming the changes (exam)', ca: 'Noms dels canvis (examen)' }, '💨'),
      'cambio-estado': {
        label: { es: 'Cambio de Estado (juego)', en: 'Change of State (game)', ca: "Canvi d'Estat (joc)" },
        emoji: '🌡️',
        game: 'cambio-estado',
        usesLevel: false,
        tracksTopic: true,
        temas: ['estados-materia'],
      },
    },
  },

  biologia: {
    temas: {
      celula: examTema({ teoria: 'celula', microscopioTest: 'microscopio-test' }, { niveles: ['eso', 'bachillerato'] }),
      'cuerpo-humano': examTema({ teoria: 'cuerpo-humano', rayosX: 'rayos-x-test' }, { niveles: ['primaria', 'eso'] }),
      // Los sentidos: tema propio en Primaria y 1.º/3.º de ESO, con su juego.
      'los-sentidos': examTema({ ojoOido: 'ojo-y-oido-test' }, { niveles: ['primaria', 'eso'] }),
      'seres-vivos': examTema({ teoria: 'seres-vivos', clave: 'clave-dicotomica-test' }, { niveles: ['primaria', 'eso'] }),
      ecosistemas: examTema({ teoria: 'ecosistemas', cadena: 'cadena-alimentaria-test' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      genetica: examTema({ teoria: 'genetica', 'punnett': 'genetica-test' }, { niveles: ['eso'] }),
      nutricion: examTema({ teoria: 'nutricion', etiqueta: 'lee-la-etiqueta-test' }, { niveles: ['primaria', 'eso'] }),
      evolucion: examTema({ teoria: 'evolucion', arbol: 'arbol-vida-test' }, { niveles: ['eso', 'bachillerato'] }),
      'salud-enfermedad': examTema({ teoria: 'salud-enfermedad', brote: 'brote-test' }, { niveles: ['eso', 'bachillerato'] }),
    },
    formatos: {
      teoria: examFormato({ es: 'Teoría (tipo test)', en: 'Theory (quiz)', ca: 'Teoria (tipus test)' }, '📝'),
      punnett: examFormato({ es: 'Cuadro de Punnett (con el juego)', en: 'Punnett square (with the game)', ca: 'Quadre de Punnett (amb el joc)' }, '🧬'),
      ojoOido: examFormato({ es: 'Ojo y Oído (con el juego)', en: 'Eye and Ear (with the game)', ca: 'Ull i Orella (amb el joc)' }, '👂'),
      rayosX: examFormato({ es: 'Rayos X (con el juego)', en: 'X-Ray (with the game)', ca: 'Raigs X (amb el joc)' }, '🧠'),
      cadena: examFormato({ es: 'Cadena Alimentaria (con el juego)', en: 'Food Chain (with the game)', ca: 'Cadena Alimentària (amb el joc)' }, '🌿'),
      arbol: examFormato({ es: 'Árbol de la Vida (con el juego)', en: 'Tree of Life (with the game)', ca: 'Arbre de la Vida (amb el joc)' }, '🦒'),
      brote: examFormato({ es: '¡Brote! (con el juego)', en: 'Outbreak! (with the game)', ca: 'Brot! (amb el joc)' }, '🦠'),
      microscopioTest: examFormato({ es: 'La célula (con el juego)', en: 'The cell (with the game)', ca: 'La cèl·lula (amb el joc)' }, '🔬'),
      clave: examFormato({ es: 'Clave dicotómica (con el juego)', en: 'Dichotomous Key (with the game)', ca: 'Clau dicotòmica (amb el joc)' }, '🔎'),
      etiqueta: examFormato({ es: 'Lee la Etiqueta (con el juego)', en: 'Read the Label (with the game)', ca: 'Llegeix l’Etiqueta (amb el joc)' }, '🏷️'),
      // Formato por MECÁNICA (el juego arcade, no un examen): la página
      // guarda category = 'celula', así que la tarea se completa sola.
      microscopio: {
        label: { es: 'Bajo el Microscopio (juego)', en: 'Under the Microscope (game)', ca: 'Sota el Microscopi (joc)' },
        emoji: '🔬',
        game: 'microscopio',
        usesLevel: false,
        tracksTopic: true,
        temas: ['celula'],
      },
    },
  },

  geologia: {
    temas: {
      'sistema-solar': examTema({ teoria: 'sistema-solar', orbita: 'orbita-test' }, { niveles: ['primaria', 'eso'] }),
      'rocas-minerales': examTema({ teoria: 'rocas-minerales', ciclo: 'ciclo-rocas-test' }, { niveles: ['primaria', 'eso'] }),
      'placas-tectonicas': examTema({ teoria: 'placas-tectonicas', placas: 'placas-movimiento-test' }, { niveles: ['eso', 'bachillerato'] }),
      'atmosfera-clima': examTema({ teoria: 'atmosfera-clima', 'el-tiempo': 'el-tiempo-test', climograma: compartido('climograma-test') }, { niveles: ['eso', 'bachillerato'] }),
    },
    formatos: {
      teoria: examFormato({ es: 'Teoría (tipo test)', en: 'Theory (quiz)', ca: 'Teoria (tipus test)' }, '📝'),
      orbita: examFormato({ es: 'Órbita (con el juego)', en: 'Orbit (with the game)', ca: 'Òrbita (amb el joc)' }, '🛰️'),
      ciclo: examFormato({ es: 'Ciclo de las rocas (con el juego)', en: 'The Rock Cycle (with the game)', ca: 'Cicle de les roques (amb el joc)' }, '⛰️'),
      placas: examFormato({ es: 'Placas en Movimiento (con el juego)', en: 'Moving Plates (with the game)', ca: 'Plaques en Moviment (amb el joc)' }, '🌋'),
      'el-tiempo': examFormato({ es: 'El Tiempo (con el juego)', en: 'The Weather (with the game)', ca: 'El Temps (amb el joc)' }, '🌦️'),
      climograma: examFormato({ es: 'Climograma (con el juego)', en: 'Climate Graph (with the game)', ca: 'Climograma (amb el joc)' }, '🌧️'),
    },
  },

  // Señalar sobre la frase (familia pos-*) para las clases de palabra, y
  // gramática (familia grammar-*) para los tiempos verbales y estructuras.
  ingles: {
    temas: {
      nouns: examTema({ test: 'ingles-grammar-nouns-test', senalar: 'ingles-pos-nouns-test' }, { niveles: ['primaria', 'eso'] }),
      verbs: examTema({ test: 'ingles-grammar-verbs-test', senalar: 'ingles-pos-verbs-test' }, { niveles: ['primaria', 'eso'] }),
      adjectives: examTema({ test: 'ingles-grammar-adjectives-test', senalar: 'ingles-pos-adjectives-test' }, { niveles: ['primaria', 'eso'] }),
      adverbs: examTema({ test: 'ingles-grammar-adverbs-test', senalar: 'ingles-pos-adverbs-test' }, { niveles: ['eso'] }),
      pronouns: examTema({ test: 'ingles-grammar-pronouns-test', senalar: 'ingles-pos-pronouns-test' }, { niveles: ['primaria', 'eso'] }),
      connectors: examTema({ test: 'ingles-grammar-connectors-test', senalar: 'ingles-pos-connectors-test' }, { niveles: ['eso', 'bachillerato'] }),
      'present-simple': examTema({ test: 'ingles-grammar-present-simple-test', piezasExamen: 'ingles-piezas-present-simple-test' }, { niveles: ['primaria', 'eso'] }),
      'past-simple': examTema({ test: 'ingles-grammar-past-simple-test', piezasExamen: 'ingles-piezas-past-simple-test' }, { niveles: ['eso'] }),
      'present-perfect': examTema({ test: 'ingles-grammar-present-perfect-test', piezasExamen: 'ingles-piezas-present-perfect-test' }, { niveles: ['eso', 'bachillerato'] }),
      articles: examTema({ test: 'ingles-grammar-articles-test', piezasExamen: 'ingles-piezas-articles-test' }, { niveles: ['primaria', 'eso'] }),
      passive: examTema({ test: 'ingles-grammar-passive-test', piezasExamen: 'ingles-piezas-passive-test' }, { niveles: ['eso', 'bachillerato'] }),
      conditionals: examTema({ test: 'ingles-grammar-conditionals-test', piezasExamen: 'ingles-piezas-conditionals-test' }, { niveles: ['eso', 'bachillerato'] }),
      modals: examTema({ test: 'ingles-grammar-modals-test', piezasExamen: 'ingles-piezas-modals-test' }, { niveles: ['primaria', 'eso'] }),
      'present-continuous': examTema({ test: 'ingles-grammar-present-continuous-test' }, { niveles: ['primaria', 'eso'] }),
      'have-got': examTema({ test: 'ingles-grammar-have-got-test' }, { niveles: ['primaria', 'eso'] }),
      'there-is-there-are': examTema({ test: 'ingles-grammar-there-is-there-are-test' }, { niveles: ['primaria', 'eso'] }),
      possessives: examTema({ test: 'ingles-grammar-possessives-test' }, { niveles: ['primaria', 'eso'] }),
      can: examTema({ test: 'ingles-grammar-can-test' }, { niveles: ['primaria', 'eso'] }),
      // El orden de las palabras es un tema propio del temario, no un formato
      // de los demás: su examen mezcla adjetivos, adverbios y preguntas a
      // propósito, así que colgarlo de "Adjectives" o "Present Simple" daría
      // al profesor un examen que no va de ese tema.
      'word-order': examTema({ ordenar: 'ordena-frase-test' }, { niveles: ['primaria', 'eso'] }),
      // Corrige el Texto con el banco inglés: sus faltas son las del inglés
      // (dobles consonantes, letras mudas, their/there), no las del castellano.
      spelling: examTema({ corregirExamen: 'corrige-el-texto-en-test' }, { niveles: ['primaria', 'eso'] }),
      // Las tres formas de los verbos irregulares: tema propio (todas las listas
      // de clase lo tratan aparte del pasado simple), con su juego y su examen.
      'irregular-verbs': examTema({ irregularesExamen: 'verbos-irregulares-test' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      // Estilo indirecto: tema propio de 3.º-4.º de ESO, con su juego y su examen.
      'reported-speech': examTema({ mensajeroExamen: 'el-mensajero-test' }, { niveles: ['eso', 'bachillerato'] }),
      // Seguir instrucciones: imperativo, preposiciones de lugar, then e if.
      instructions: examTema({ maquinaExamen: 'maquina-loca-test' }, { niveles: ['primaria', 'eso'] }),
      // Coletillas y relativos: temas de 3.º-4.º de ESO, cada uno con su examen
      // de un toque por frase (es un test, así que no se ofrece como juego).
      'question-tags': examTema({ ganchoExamen: 'el-gancho-tags-test' }, { niveles: ['eso', 'bachillerato'] }),
      'relative-pronouns': examTema({ ganchoExamen: 'el-gancho-relativos-test' }, { niveles: ['eso', 'bachillerato'] }),
    },
    formatos: {
      // Único formato por MECÁNICA de la materia: un solo juego para los cinco
      // temas de gramática, que hasta ahora solo tenían examen tipo test. La
      // página guarda category = tema, así que la tarea se completa sola.
      piezas: {
        label: { es: 'La Pieza que Falta (juego)', en: 'Missing Piece (game)', ca: 'La Peça que Falta (joc)' },
        emoji: '🧩',
        game: 'pieza-que-falta',
        usesLevel: false,
        tracksTopic: true,
        // Las clases de palabra (nouns, verbs…) se quedan fuera: el juego va de
        // formas verbales, artículos y pasiva, no de identificar categorías.
        temas: ['present-simple', 'past-simple', 'present-perfect', 'articles', 'passive', 'conditionals', 'modals'],
      },
      senalar: examFormato({ es: 'Señalar en la frase', en: 'Spot in the sentence', ca: 'Assenyalar a la frase' }, '🧐'),
      test: examFormato({ es: 'Tipo test', en: 'Multiple choice', ca: 'Tipus test' }, '📚'),
      ordenar: examFormato({ es: 'Ordenar la frase', en: 'Order the sentence', ca: 'Ordenar la frase' }, '🔤'),
      // El mismo juego, en versión examen: 10 frases del tema, sin reloj y con
      // nota. Es un formato aparte de `piezas` (el arcade) porque son dos
      // cosas distintas de asignar: una entrena, la otra evalúa.
      piezasExamen: examFormato({ es: 'Montar la frase (examen)', en: 'Build the sentence (exam)', ca: 'Muntar la frase (examen)' }, '🧩'),
      // El mismo juego que en Lengua con otra category: la página guarda
      // 'spelling' cuando el texto va en inglés, y abre en inglés al llegar
      // con este tema.
      corregir: {
        label: { es: 'Corrige el Texto (juego)', en: 'Spot the Mistakes (game)', ca: 'Corregeix el Text (joc)' },
        emoji: '🔍',
        game: 'corrige-el-texto',
        usesLevel: false,
        tracksTopic: true,
        temas: ['spelling'],
      },
      // ¿Qué Ves?: un juego con dibujo para los cinco básicos de Primaria que
      // solo tenían test. La página guarda category = tema al llegar con uno.
      queVes: {
        label: { es: '¿Qué Ves? (juego con dibujo)', en: 'What Can You See? (picture game)', ca: 'Què Hi Veus? (joc amb dibuix)' },
        emoji: '👀',
        game: 'que-ves',
        usesLevel: false,
        tracksTopic: true,
        temas: ['there-is-there-are', 'have-got', 'present-continuous', 'can', 'possessives'],
      },
      irregulares: {
        label: { es: 'Verbos Irregulares (juego)', en: 'Irregular Verbs (game)', ca: 'Verbs Irregulars (joc)' },
        emoji: '🔁',
        game: 'verbos-irregulares',
        usesLevel: false,
        tracksTopic: true,
        temas: ['irregular-verbs'],
      },
      maquina: {
        label: { es: 'La Máquina Loca (juego)', en: 'The Crazy Machine (game)', ca: 'La Màquina Boja (joc)' },
        emoji: '🤖',
        game: 'maquina-loca',
        usesLevel: false,
        tracksTopic: true,
        temas: ['instructions'],
      },
      maquinaExamen: examFormato({ es: 'Sigue la orden (examen)', en: 'Follow the order (exam)', ca: 'Segueix l’ordre (examen)' }, '🤖'),
      mensajero: {
        label: { es: 'El Mensajero (juego)', en: 'The Messenger (game)', ca: 'El Missatger (joc)' },
        emoji: '📨',
        game: 'el-mensajero',
        usesLevel: false,
        tracksTopic: true,
        temas: ['reported-speech'],
      },
      ganchoExamen: examFormato({ es: 'Elige la palabra (examen)', en: 'Pick the word (exam)', ca: 'Tria la paraula (examen)' }, '📝'),
      mensajeroExamen: examFormato({ es: 'Reported speech (examen)', en: 'Reported speech (exam)', ca: 'Reported speech (examen)' }, '📨'),
      irregularesExamen: examFormato({ es: 'Verbos irregulares (examen)', en: 'Irregular verbs (exam)', ca: 'Verbs irregulars (examen)' }, '🔁'),
      corregirExamen: examFormato({ es: 'Corregir el texto (examen)', en: 'Proofread the text (exam)', ca: 'Corregir el text (examen)' }, '🔍'),
    },
  },

  // Materias de un solo examen por ahora: entran igualmente para que la
  // estructura ya exista cuando se añadan más formatos o temas.
  economia: {
    temas: {
      'finanzas-personales': examTema({ examen: 'finanzas-personales', cuentasExamen: 'cuentas-claras-test' }, { niveles: ['eso', 'bachillerato'] }),
      'punto-equilibrio': examTema({ examen: 'punto-equilibrio', puntoMuerto: 'punto-muerto-test' }, { niveles: ['bachillerato'] }),
      mercado: examTema({ examen: 'mercado', oferta: 'oferta-demanda-test' }, { niveles: ['eso', 'bachillerato'] }),
    },
    formatos: {
      // Spicy no lleva `temas`: con dos temas en la materia saldría también en
      // Punto de Equilibrio, y el juego va de finanzas personales.
      spicy: {
        label: { es: 'Spicy (juego)', en: 'Spicy (game)', ca: 'Spicy (joc)' },
        emoji: '🌶️', game: 'spicy', usesLevel: false, tracksTopic: false,
        temas: ['finanzas-personales'],
      },
      // Cuentas Claras sí dice qué tema se jugó: guarda category = finanzas-personales
      cuentas: {
        label: { es: 'Cuentas Claras (juego)', en: 'Money Matters (game)', ca: 'Comptes Clars (joc)' },
        emoji: '🐷', game: 'cuentas-claras', usesLevel: false, tracksTopic: true,
        temas: ['finanzas-personales'],
      },
      cuentasExamen: examFormato({ es: 'Cuentas Claras (examen)', en: 'Money Matters (exam)', ca: 'Comptes Clars (examen)' }, '🐷'),
      examen: examFormato({ es: 'Examen', en: 'Exam', ca: 'Examen' }, '📝'),
      oferta: examFormato({ es: 'Oferta y demanda (con el juego)', en: 'Supply and Demand (with the game)', ca: 'Oferta i demanda (amb el joc)' }, '🛒'),
      puntoMuerto: examFormato({ es: 'Punto Muerto (con el juego)', en: 'Break-Even (with the game)', ca: 'Punt Mort (amb el joc)' }, '🏭'),
    },
  },

  musica: {
    temas: {
      musica: examTema({ examen: 'musica' }, { niveles: ['primaria', 'eso'] }),
      ritmo: examTema({ examen: 'musica-ritmo-test', compas: 'compas-completo-test' }, { niveles: ['primaria', 'eso'] }),
      instrumentos: examTema({ examen: 'musica-instrumentos-test', orquesta: 'la-orquesta-test' }, { niveles: ['primaria', 'eso'] }),
      // Intervalos, escalas y acordes (teoría de 2.º-4.º de ESO), con su juego
      armonia: examTema({ escalasExamen: 'escalas-acordes-test' }, { niveles: ['eso'] }),
      // El sonido: altura (frecuencia) y afinación, con oído
      sonido: examTema({ desafinaExamen: 'quien-desafina-test' }, { niveles: ['primaria', 'eso'] }),
    },
    formatos: {
      pentagrama: {
        label: { es: 'Pentagrama Path (juego)', en: 'Pentagrama Path (game)', ca: 'Pentagrama Path (joc)' },
        emoji: '🎼', game: 'pentagrama-path', usesLevel: false, tracksTopic: false,
      },
      examen: examFormato({ es: 'Examen', en: 'Exam', ca: 'Examen' }, '📝'),
      compas: examFormato({ es: 'Compás Completo (con el juego)', en: 'Full Bar (with the game)', ca: 'Compàs Complet (amb el joc)' }, '🥁'),
      escalas: {
        label: { es: 'Escalas y Acordes (juego)', en: 'Scales and Chords (game)', ca: 'Escales i Acords (joc)' },
        emoji: '🎹', game: 'escalas-acordes', usesLevel: false, tracksTopic: true,
        temas: ['armonia'],
      },
      desafina: {
        label: { es: '¿Quién Desafina? (juego)', en: 'Who’s Out of Tune? (game)', ca: 'Qui Desafina? (joc)' },
        emoji: '🎶', game: 'quien-desafina', usesLevel: false, tracksTopic: true,
        temas: ['sonido'],
      },
      desafinaExamen: examFormato({ es: '¿Quién Desafina? (examen)', en: 'Who’s Out of Tune? (exam)', ca: 'Qui Desafina? (examen)' }, '🎶'),
      escalasExamen: examFormato({ es: 'Escalas y Acordes (examen)', en: 'Scales and Chords (exam)', ca: 'Escales i Acords (examen)' }, '🎹'),
      orquesta: examFormato({ es: 'La Orquesta (con el juego)', en: 'The Orchestra (with the game)', ca: 'L’Orquestra (amb el joc)' }, '🎻'),
    },
  },

  // Historia del Arte: cada tema tiene su juego y su examen de teoría: la
  // arquitectura, ¿Qué estilo es?; la pintura, La Galería.
  arte: {
    temas: {
      arquitectura: examTema({ examen: 'arte-arquitectura', estilos: 'que-estilo-test' }, { niveles: ['eso', 'bachillerato'] }),
      pintura: examTema({ examen: 'arte-pintura', galeria: 'la-galeria-test' }, { niveles: ['eso', 'bachillerato'] }),
    },
    formatos: {
      examen: examFormato({ es: 'Examen', en: 'Exam', ca: 'Examen' }, '📝'),
      estilos: examFormato({ es: '¿Qué estilo es? (con el juego)', en: 'What Style Is It? (with the game)', ca: 'Quin estil és? (amb el joc)' }, '⛪'),
      galeria: examFormato({ es: 'La Galería (con el juego)', en: 'The Gallery (with the game)', ca: 'La Galeria (amb el joc)' }, '🖼️'),
    },
  },

  // Filosofía: dos épocas, cada una con su examen tipo test y el de ¿Quién lo Pensó?.
  filosofia: {
    temas: {
      'antigua-medieval': examTema({ examen: 'filosofia-antigua', quienLoPenso: 'quien-lo-penso-antigua-test' }, { niveles: ['eso', 'bachillerato'] }),
      'moderna-contemporanea': examTema({ examen: 'filosofia-moderna', quienLoPenso: 'quien-lo-penso-moderna-test' }, { niveles: ['eso', 'bachillerato'] }),
      // La lógica proposicional de 1.º de Bachillerato (argumentación), con su juego
      logica: examTema({ tablaExamen: 'tabla-verdad-test' }, { niveles: ['bachillerato'] }),
    },
    formatos: {
      examen: examFormato({ es: 'Examen', en: 'Exam', ca: 'Examen' }, '📝'),
      tabla: {
        label: { es: 'Tabla de Verdad (juego)', en: 'Truth Table (game)', ca: 'Taula de Veritat (joc)' },
        emoji: '🧠',
        game: 'tabla-verdad',
        usesLevel: false,
        tracksTopic: true,
        temas: ['logica'],
      },
      tablaExamen: examFormato({ es: 'Tabla de Verdad (examen)', en: 'Truth Table (exam)', ca: 'Taula de Veritat (examen)' }, '🧠'),
      quienLoPenso: examFormato({ es: '¿Quién lo Pensó? (con el juego)', en: 'Who Thought It? (with the game)', ca: 'Qui ho va Pensar? (amb el joc)' }, '🦉'),
    },
  },

  'vida-practica': {
    temas: {
      'primeros-auxilios': examTema({ examen: 'primeros-auxilios' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
      'seguridad-vial': examTema({ examen: 'seguridad-vial', senal: 'senal-a-senal-test' }, { niveles: ['primaria', 'eso'] }),
      'internet-seguro': examTema({ examen: 'internet-seguro', mensaje: 'ojo-al-mensaje-test' }, { niveles: ['primaria', 'eso', 'bachillerato'] }),
    },
    formatos: {
      reaccion: {
        label: { es: 'Reacción (juego)', en: 'Reaction (game)', ca: 'Reacció (joc)' },
        emoji: '🚑', game: 'reaccion', usesLevel: false, tracksTopic: false,
        // Reacción es de primeros auxilios: no tiene nada de tráfico ni de internet.
        temas: ['primeros-auxilios'],
      },
      examen: examFormato({ es: 'Examen', en: 'Exam', ca: 'Examen' }, '📝'),
      senal: examFormato({ es: 'Señal a Señal (con el juego)', en: 'Sign by Sign (with the game)', ca: 'Senyal a Senyal (amb el joc)' }, '🚸'),
      mensaje: examFormato({ es: 'Ojo al Mensaje (con el juego)', en: 'Check the Message (with the game)', ca: 'Ull al Missatge (amb el joc)' }, '🎣'),
    },
  },
}

// ── Consultas ────────────────────────────────────────────────────────────────

export const TOPIC_SUBJECT_IDS = Object.keys(TOPIC_CATALOG)

export function hasTopics(materia) {
  return Boolean(TOPIC_CATALOG[materia])
}

export function topicIds(materia) {
  return Object.keys(TOPIC_CATALOG[materia]?.temas ?? {})
}

// El CURSO en el que se da un tema (no la dificultad de un formato — ver el
// comentario de examTema). [] significa "no consta", y por la regla de oro un
// tema sin curso declarado vale para todos.
//
// Lo usan las páginas de materia para no volver a escribir esta lista a mano:
// pasan `niveles: nivelesDeTema('quimica', 'disoluciones')` a su TEMAS y
// TemarioGrid filtra igual que siempre, pero con un solo sitio que mantener.
export function nivelesDeTema(materia, tema) {
  return TOPIC_CATALOG[materia]?.temas?.[tema]?.niveles ?? []
}

// Niveles en los que ese formato se puede jugar para ese tema. [] si el
// formato no usa nivel (o si no hay ninguno disponible → no jugable).
export function formatLevels(materia, tema, formatoId) {
  const fmt = TOPIC_CATALOG[materia]?.formatos?.[formatoId]
  const temaCfg = TOPIC_CATALOG[materia]?.temas?.[tema]
  if (!fmt || !temaCfg) return []
  if (!fmt.usesLevel) return []
  const propios = fmt.niveles?.[tema]
  // Un formato con restricción propia se cruza con los niveles del tema
  return (propios ?? temaCfg.niveles).filter(n => temaCfg.niveles.includes(n))
}

// Formatos jugables para (materia, tema), ya resueltos con sus niveles.
export function topicFormats(materia, tema) {
  const subj = TOPIC_CATALOG[materia]
  const temaCfg = subj?.temas?.[tema]
  if (!temaCfg) return []
  // Un tema puede declarar SUS PROPIOS formatos por examen (`temaCfg.formatos`)
  // Y, a la vez, seguir recibiendo los formatos por mecánica del nivel de la
  // materia (los que traen su propio `game` y no restringen `temas`, o lo
  // restringen incluyendo este tema) — es el caso de historia, donde Línea
  // del Tiempo/¿Quién es quién?/Portadas/Juego de Fechas (mecánica, sin mapa
  // por tema) conviven con un examen de teoría propio por tema (declarado).
  // Antes esto era todo-o-nada: declarar CUALQUIER formato por examen apagaba
  // los de mecánica del tema entero. Los declarados ganan si hay colisión de
  // id (no debería darse: son namespaces con nombres distintos).
  const declarados = temaCfg.formatos
    ? Object.keys(temaCfg.formatos).filter(id => subj.formatos[id])
    : []
  const mecanica = Object.keys(subj.formatos).filter(id => {
    const fmt = subj.formatos[id]
    return fmt.game && (!fmt.temas || fmt.temas.includes(tema)) && !declarados.includes(id)
  })
  const ids = [...mecanica, ...declarados]
  return ids
    // resolveFormat aplica lo que declare el tema (examen propio o compartido)
    .map(id => ({ id, ...resolveFormat(materia, tema, id), niveles: formatLevels(materia, tema, id) }))
    // Un formato que usa nivel pero no tiene ninguno disponible no es jugable
    .filter(f => !f.usesLevel || f.niveles.length > 0)
}

// Exámenes ya cubiertos por algún tema de la materia: el desplegable plano
// ("Examen general (sin tema)") los omite para no ofrecer lo mismo dos veces.
export function examsCoveredByTopics(materia) {
  const subj = TOPIC_CATALOG[materia]
  const ids = new Set()
  // Declarados por el tema (materias basadas en exámenes)
  for (const cfg of Object.values(subj?.temas ?? {})) {
    for (const entry of Object.values(cfg.formatos ?? {})) {
      ids.add(typeof entry === 'object' ? entry.exam : entry)
    }
  }
  // Declarados por el formato (materias por mecánica: Portadas, Examen de
  // práctica…): también se llegan por tema, así que tampoco van en la lista
  // plana. Se filtran a exámenes reales: un formato por mecánica puede
  // apuntar a un id de juego (linea-temporal…) que no es un examen.
  for (const fmt of Object.values(subj?.formatos ?? {})) {
    if (typeof fmt.game === 'string' && EXAMS[fmt.game]) ids.add(fmt.game)
  }
  return ids
}

// Nivel por defecto de un tema: el primero disponible (Primaria para
// "Grandes Hitos", ESO para Guerra Civil, Bachillerato para USA…).
export function defaultLevel(materia, tema, formatoId) {
  const niveles = formatoId
    ? formatLevels(materia, tema, formatoId)
    : (TOPIC_CATALOG[materia]?.temas?.[tema]?.niveles ?? [])
  return niveles[0] ?? null
}

// El nivel que pide un enlace o una tarea, si ese formato lo tiene en ese tema;
// si no, el de partida.
export function nivelPedido(materia, tema, formatoId, pedido) {
  return formatLevels(materia, tema, formatoId).includes(pedido) ? pedido : defaultLevel(materia, tema, formatoId)
}

// { tema, nivel } que pide la dirección de un examen que sirve para varios temas
// (temaEnDireccion.js). Vacío si no trae tema o ese formato no lo tiene: la página
// enseña entonces el examen general o deja elegir.
export function temaPedido(search, materia, formatoId) {
  const p = new URLSearchParams(search)
  const tema = p.get('tema')
  if (!topicFormats(materia, tema).some(f => f.id === formatoId)) return {}
  return { tema, nivel: nivelPedido(materia, tema, formatoId, p.get('nivel')) }
}

// ── Tarea asignable ──────────────────────────────────────────────────────────
// (materia, tema, formato, nivel) → lo que se guarda en el documento de tarea.
// `category` debe coincidir con lo que la página guarda en saveActivity para
// que la tarea se complete sola (salvo formatos con tracksTopic: false).
// Resuelve una combinación concreta a sus datos efectivos. Unifica las tres
// formas de declarar un formato: por mecánica (el formato trae el `game`),
// por examen propio del tema, y por examen compartido entre temas.
export function resolveFormat(materia, tema, formatoId) {
  const subj = TOPIC_CATALOG[materia]
  const fmt = subj?.formatos?.[formatoId]
  if (!fmt || !subj.temas?.[tema]) return null
  const entry = subj.temas[tema].formatos?.[formatoId]
  if (entry) {
    const shared = typeof entry === 'object' && entry.shared
    const exam = typeof entry === 'object' ? entry.exam : entry
    return {
      ...fmt,
      game: exam,
      // Examen propio: ExamenMC guarda `category = su propio id`, así que el
      // match es exacto. Compartido: la category real es fija, así que se usa
      // el tema para etiquetar/enrutar y el match cae a solo-juego.
      resolvedCategory: shared ? tema : exam,
      tracksTopic: !shared,
      usesLevel: false,
      compartido: !!shared,
    }
  }
  return fmt
}

export function topicTask(materia, tema, formatoId, nivel = null) {
  const fmt = resolveFormat(materia, tema, formatoId)
  if (!fmt) return null
  const category = fmt.resolvedCategory
    ?? (typeof fmt.category === 'function' ? fmt.category(tema, nivel) : tema)
  return {
    gameId: fmt.game,
    category,
    level: fmt.usesLevel ? nivel : null,
  }
}

// Inversa de topicTask por búsqueda exhaustiva (el espacio es pequeño: ~40
// combinaciones). Devuelve también el formato para poder etiquetar y enrutar.
export function findTopic({ gameId, category, level } = {}) {
  if (!category) return null
  for (const [materia, subj] of Object.entries(TOPIC_CATALOG)) {
    for (const tema of Object.keys(subj.temas)) {
      for (const formatoId of Object.keys(subj.formatos)) {
        const niveles = formatLevels(materia, tema, formatoId)
        const candidatos = niveles.length > 0 ? niveles : [null]
        for (const nivel of candidatos) {
          const t = topicTask(materia, tema, formatoId, nivel)
          if (t.gameId === gameId && t.category === category) {
            return { materia, tema, formato: formatoId, nivel: level ?? t.level }
          }
        }
      }
    }
  }
  return null
}

// ¿Una partida completa esta tarea? Los formatos que no saben decir qué tema
// se jugó (tracksTopic: false) se completan jugando ese juego, sin más.
export function taskMatchesPlay(task, play) {
  if (task.kind !== 'catalog' || task.gameId !== play.gameId) return false
  if (!task.category) return true
  const topic = findTopic(task)
  const fmt = topic && resolveFormat(topic.materia, topic.tema, topic.formato)
  if (fmt && !fmt.tracksTopic) return true
  return task.category === play.category
}

// ── Etiquetas y rutas ────────────────────────────────────────────────────────

// "Guerra Civil Española — 📜 Línea del Tiempo · ESO"
// `subjects` es SUBJECTS de statsAggregation.js (se pasa como parámetro para
// no crear un ciclo de imports); games/exams son GAMES/EXAMS.
export function catalogTaskLabel(task, lang, { games, exams, subjects }) {
  const topic = task.category ? findTopic(task) : null
  if (topic) {
    const subj = subjects.find(s => s.id === topic.materia)
    const temaLbl = subj?.examLabels[topic.tema]
    const temaText = temaLbl?.[lang] || temaLbl?.es || topic.tema
    const fmt = TOPIC_CATALOG[topic.materia].formatos[topic.formato]
    const fmtText = `${fmt.emoji} ${fmt.label[lang] || fmt.label.es}`
    const nivel = topic.nivel && LEVELS[topic.nivel]
    const nivelText = nivel ? ` · ${nivel.label[lang] || nivel.label.es}` : ''
    return `${temaText} — ${fmtText}${nivelText}`
  }
  const g = games[task.gameId] || exams[task.gameId]
  return g ? `${g.emoji} ${g.label[lang] || g.label.es}` : task.gameId
}

// URL estable de una combinación tema+formato (+nivel): la resuelve
// ExamenTema.jsx, que la traduce a la página de cada formato (destinoTema.js).
export function topicRoute(materia, tema, formatoId, nivel = null) {
  const base = `/examen/${materia}/${tema}/${formatoId}`
  return nivel ? `${base}?nivel=${nivel}` : base
}

// Ruta para JUGAR una tarea (el alumno pincha y va al juego/examen), o null si
// no hay página (tarea de texto, examen retirado).
export function catalogTaskRoute(task, { games, exams }) {
  if (task.kind !== 'catalog') return null
  const topic = task.category ? findTopic(task) : null
  if (topic) return topicRoute(topic.materia, topic.tema, topic.formato, topic.nivel)
  if (games[task.gameId]) return games[task.gameId].route
  const e = exams[task.gameId]
  if (!e || e.retired) return null
  if (e.path) return `/${e.path}`
  return e.route ?? null
}
