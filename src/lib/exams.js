// ── Registro central de exámenes ─────────────────────────────────────────────
// Fuente única de verdad para los exámenes tipo test (ExamenMC y afines).
// La clave es el gameId con el que el examen guarda stats en Firestore.
//
// Para añadir un examen nuevo:
//   1. Crea la página (wrapper de ExamenMC con su pool de preguntas).
//   2. Añade una entrada aquí con label, emoji, subject, path y page.
// Con eso la ruta se genera sola en App.jsx y el examen aparece en la sección
// "Por materia" del perfil, sin tocar nada más.
//
// `page` es un loader dinámico (code-splitting); las entradas con `route`
// (absoluta) tienen su página montada a mano en App.jsx — `route` existe para
// que tareas/enlaces puedan llevar al examen sin duplicar la URL. Las entradas
// `retired: true` no tienen página: solo etiquetan stats antiguas y NO deben
// ofrecerse como asignables.

export const EXAMS = {
  // ── Exámenes con página propia (ruta hardcoded en App.jsx, sin loader) ──────
  'matematicas-examen': {
    label: { es: 'Examen de cálculo', en: 'Maths exam', ca: 'Examen de càlcul' },
    emoji: '🧮', subject: 'matematicas',
    // El examen real vive bajo /estudiar/matematicas/:modo/examen; se enlaza
    // al índice para que el alumno elija modo.
    route: '/estudiar/matematicas',
  },
  'portero-examen': {
    label: { es: 'El Portero (examen)', en: 'Goalkeeper (exam)', ca: 'El Porter (examen)' },
    emoji: '🥅', subject: 'matematicas',
    route: '/examen/portero',
  },
  'trayectoria-examen': {
    label: { es: 'Trayectoria (examen)', en: 'Trajectory (exam)', ca: 'Trajectòria (examen)' },
    emoji: '⚽', subject: 'matematicas',
    route: '/examen/trayectoria',
  },
  'por-que-paso-test': {
    label: { es: 'Causas y consecuencias: ¿Por Qué Pasó? (con el juego)', en: 'Causes and consequences: Why Did It Happen? (with the game)', ca: 'Causes i conseqüències: Per Què Va Passar? (amb el joc)' },
    emoji: '🗝️', subject: 'historia',
    path: 'examen/por-que-paso-test', page: () => import('../pages/PorQuePasoExamen'),
  },
  'portadas-examen': {
    label: { es: 'Portadas (examen)', en: 'Headlines (exam)', ca: 'Portades (examen)' },
    emoji: '📰', subject: 'historia',
    route: '/examen/portadas',
  },

  // ── Historia — Teoría (tipo test) por tema ──────────────────────────────────
  // Hasta ahora Historia se evaluaba solo jugando (Línea del Tiempo, ¿Quién es
  // quién?) o con Portadas (verdad/mentira, sin distinguir tema). Estos son
  // los primeros exámenes tipo test reales de la materia, uno por tema — mismo
  // patrón que Matemáticas/Física/Química/Biología (topicCatalog.js).
  'gce': {
    label: { es: 'Guerra Civil Española (teoría)', en: 'Spanish Civil War (theory)', ca: 'Guerra Civil Espanyola (teoria)' },
    emoji: '⚔️', subject: 'historia',
    path: 'examen/gce', page: () => import('../pages/HistoriaGceExamen'),
  },
  'wwii': {
    label: { es: 'Segunda Guerra Mundial (teoría)', en: 'World War II (theory)', ca: 'Segona Guerra Mundial (teoria)' },
    emoji: '⚔️', subject: 'historia',
    path: 'examen/wwii', page: () => import('../pages/HistoriaWwiiExamen'),
  },
  'roma': {
    label: { es: 'Antigua Roma (teoría)', en: 'Ancient Rome (theory)', ca: 'Antiga Roma (teoria)' },
    emoji: '🏛️', subject: 'historia',
    path: 'examen/roma', page: () => import('../pages/HistoriaRomaExamen'),
  },
  'usa': {
    label: { es: 'Independencia Americana (teoría)', en: 'American Independence (theory)', ca: 'Independència Americana (teoria)' },
    emoji: '🦅', subject: 'historia',
    path: 'examen/usa', page: () => import('../pages/HistoriaUsaExamen'),
  },
  'primaria': {
    label: { es: 'Grandes Hitos (teoría)', en: 'Great Milestones (theory)', ca: 'Grans Fites (teoria)' },
    emoji: '🌍', subject: 'historia',
    path: 'examen/primaria', page: () => import('../pages/HistoriaHitosExamen'),
  },
  'franquismo': {
    label: { es: 'Franquismo y Transición (teoría)', en: 'Francoism & Transition (theory)', ca: 'Franquisme i Transició (teoria)' },
    emoji: '🕊️', subject: 'historia',
    path: 'examen/franquismo', page: () => import('../pages/HistoriaFranquismoExamen'),
  },
  'prehistoria': {
    label: { es: 'Prehistoria (teoría)', en: 'Prehistory (theory)', ca: 'Prehistòria (teoria)' },
    emoji: '🦴', subject: 'historia',
    path: 'examen/prehistoria', page: () => import('../pages/HistoriaPrehistoriaExamen'),
  },
  'antigua': {
    label: { es: 'Edad Antigua (teoría)', en: 'Antiquity (theory)', ca: 'Edat Antiga (teoria)' },
    emoji: '🏛️', subject: 'historia',
    path: 'examen/antigua', page: () => import('../pages/HistoriaAntiguaExamen'),
  },
  'edad-media': {
    label: { es: 'Edad Media (teoría)', en: 'The Middle Ages (theory)', ca: 'Edat Mitjana (teoria)' },
    emoji: '🏰', subject: 'historia',
    path: 'examen/edad-media', page: () => import('../pages/HistoriaEdadMediaExamen'),
  },
  'edad-moderna': {
    label: { es: 'Edad Moderna (teoría)', en: 'The Early Modern Period (theory)', ca: 'Edat Moderna (teoria)' },
    emoji: '⛵', subject: 'historia',
    path: 'examen/edad-moderna', page: () => import('../pages/HistoriaEdadModernaExamen'),
  },
  // Edad Contemporánea: los cuatro temas que más pesan en 4º de ESO y
  // Bachillerato y que hasta ahora solo salían sueltos en Grandes Hitos.
  'revolucion-francesa': {
    label: { es: 'Revolución Francesa y Napoleón (teoría)', en: 'French Revolution & Napoleon (theory)', ca: 'Revolució Francesa i Napoleó (teoria)' },
    emoji: '⚜️', subject: 'historia',
    path: 'examen/revolucion-francesa', page: () => import('../pages/HistoriaRevolucionFrancesaExamen'),
  },
  'revolucion-industrial': {
    label: { es: 'Revolución Industrial (teoría)', en: 'Industrial Revolution (theory)', ca: 'Revolució Industrial (teoria)' },
    emoji: '🏭', subject: 'historia',
    path: 'examen/revolucion-industrial', page: () => import('../pages/HistoriaRevolucionIndustrialExamen'),
  },
  'primera-guerra-mundial': {
    label: { es: 'Primera Guerra Mundial (teoría)', en: 'World War I (theory)', ca: 'Primera Guerra Mundial (teoria)' },
    emoji: '🎖️', subject: 'historia',
    path: 'examen/primera-guerra-mundial', page: () => import('../pages/HistoriaPrimeraGuerraMundialExamen'),
  },
  'guerra-fria': {
    label: { es: 'Guerra Fría (teoría)', en: 'The Cold War (theory)', ca: 'Guerra Freda (teoria)' },
    emoji: '🚀', subject: 'historia',
    path: 'examen/guerra-fria', page: () => import('../pages/HistoriaGuerraFriaExamen'),
  },
  'espana-xix': {
    label: { es: 'España en el siglo XIX', en: 'Spain in the 19th Century', ca: 'Espanya al segle XIX' },
    emoji: '🎩', subject: 'historia',
    path: 'examen/espana-xix', page: () => import('../pages/HistoriaEspanaXIXExamen'),
  },
  'historia-ciencia': {
    label: { es: 'Historia de la ciencia (teoría)', en: 'History of Science (theory)', ca: 'Història de la ciència (teoria)' },
    emoji: '🔬', subject: 'historia',
    path: 'examen/historia-ciencia', page: () => import('../pages/HistoriaCienciaExamen'),
  },
  'entreguerras': {
    label: { es: 'Entreguerras (teoría)', en: 'Between the Wars (theory)', ca: 'Entreguerres (teoria)' },
    emoji: '📉', subject: 'historia',
    path: 'examen/entreguerras', page: () => import('../pages/HistoriaEntreguerrasExamen'),
  },
  'geografia-examen': {
    label: { es: 'GeoRush (examen)', en: 'GeoRush (exam)', ca: 'GeoRush (examen)' },
    emoji: '🌍', subject: 'geografia',
    route: '/examen/geografia',
  },
  'geomapa-examen': {
    label: { es: 'GeoMapa mundo', en: 'GeoMap world', ca: 'GeoMapa món' },
    emoji: '🗺️', subject: 'geografia',
    route: '/examen/geomapa',
  },
  'geomapa-espana-examen': {
    label: { es: 'GeoMapa España', en: 'GeoMap Spain', ca: 'GeoMapa Espanya' },
    emoji: '🇪🇸', subject: 'geografia',
    route: '/examen/geomapa-espana',
  },
  'geomapa-eeuu-examen': {
    label: { es: 'GeoMapa EE. UU.', en: 'GeoMap USA', ca: 'GeoMapa EUA' },
    emoji: '🇺🇸', subject: 'geografia',
    route: '/examen/geomapa-eeuu',
  },
  'climograma-test': {
    label: { es: 'Climograma (con el juego)', en: 'Climate Graph (with the game)', ca: 'Climograma (amb el joc)' },
    emoji: '🌧️', subject: 'geografia',
    path: 'examen/climograma-test', page: () => import('../pages/ClimogramaExamen'),
  },
  'quien-decide-test': {
    label: { es: '¿Quién Decide? (con el juego)', en: 'Who Decides? (with the game)', ca: 'Qui Decideix? (amb el joc)' },
    emoji: '🗳️', subject: 'geografia',
    path: 'examen/quien-decide-test', page: () => import('../pages/QuienDecideExamen'),
  },
  'europa-27-test': {
    label: { es: 'Europa a 27 (con el juego)', en: 'Europe of 27 (with the game)', ca: 'Europa a 27 (amb el joc)' },
    emoji: '⭐', subject: 'geografia',
    path: 'examen/europa-27-test', page: () => import('../pages/Europa27Examen'),
  },
  'rios-montanas-test': {
    label: { es: 'Ríos y Montañas (con el juego)', en: 'Rivers and Mountains (with the game)', ca: 'Rius i Muntanyes (amb el joc)' },
    emoji: '🏞️', subject: 'geografia',
    path: 'examen/rios-montanas-test', page: () => import('../pages/RiosMontanasExamen'),
  },
  'rios-montanas-mundo-test': {
    label: { es: 'Ríos y Montañas del mundo (con el juego)', en: 'Rivers and Mountains of the World (with the game)', ca: 'Rius i Muntanyes del món (amb el joc)' },
    emoji: '🌍', subject: 'geografia',
    path: 'examen/rios-montanas-mundo-test', page: () => import('../pages/RiosMontanasMundoExamen'),
  },
  'rios-montanas-eeuu-test': {
    label: { es: 'Ríos y Montañas de Estados Unidos (con el juego)', en: 'Rivers and Mountains of the US (with the game)', ca: 'Rius i Muntanyes dels Estats Units (amb el joc)' },
    emoji: '🗽', subject: 'geografia',
    path: 'examen/rios-montanas-eeuu-test', page: () => import('../pages/RiosMontanasEeuuExamen'),
  },
  'rios-montanas-europa-test': {
    label: { es: 'Ríos y Montañas de Europa (con el juego)', en: 'Rivers and Mountains of Europe (with the game)', ca: 'Rius i Muntanyes d’Europa (amb el joc)' },
    emoji: '🏔️', subject: 'geografia',
    path: 'examen/rios-montanas-europa-test', page: () => import('../pages/RiosMontanasEuropaExamen'),
  },
  'rios-montanas-reino-unido-test': {
    label: { es: 'Ríos y Montañas del Reino Unido (con el juego)', en: 'Rivers and Mountains of the UK (with the game)', ca: 'Rius i Muntanyes del Regne Unit (amb el joc)' },
    emoji: '🏰', subject: 'geografia',
    path: 'examen/rios-montanas-reino-unido-test', page: () => import('../pages/RiosMontanasReinoUnidoExamen'),
  },
  'piramide-poblacion-test': {
    label: { es: 'Pirámide de población (con el juego)', en: 'Population Pyramid (with the game)', ca: 'Piràmide de població (amb el joc)' },
    emoji: '👥', subject: 'geografia',
    path: 'examen/piramide-poblacion-test', page: () => import('../pages/PiramidePoblacionExamen'),
  },
  'coordenadas-test': {
    label: { es: 'Coordenadas (con el juego)', en: 'Coordinates (with the game)', ca: 'Coordenades (amb el joc)' },
    emoji: '🌐', subject: 'geografia',
    path: 'examen/coordenadas-test', page: () => import('../pages/CoordenadasExamen'),
  },
  // ── Lee el Gráfico: un examen por tema ────────────────────────────────────
  // El juego mezcla los cinco temas a contrarreloj; estos sirven para lo
  // contrario, repasar uno sin prisa. Misma generación (lib/lecturaGraficos),
  // así que una pregunta significa lo mismo en el juego y en el examen.
  'lee-grafico-tendencia': {
    label: { es: 'Tendencias y Extremos', en: 'Trends and Extremes', ca: 'Tendències i Extrems' },
    emoji: '📈', subject: 'matematicas',
    path: 'examen/lee-grafico-tendencia', page: () => import('../pages/GraficoTendenciaExamen'),
  },
  'lee-grafico-variacion': {
    label: { es: 'Variaciones y Porcentajes', en: 'Changes and Percentages', ca: 'Variacions i Percentatges' },
    emoji: '📊', subject: 'matematicas',
    path: 'examen/lee-grafico-variacion', page: () => import('../pages/GraficoVariacionExamen'),
  },
  'lee-grafico-relacion': {
    label: { es: 'Dos Series: Beneficio y Saldo', en: 'Two Series: Profit and Balance', ca: 'Dues Sèries: Benefici i Saldo' },
    emoji: '💶', subject: 'matematicas',
    path: 'examen/lee-grafico-relacion', page: () => import('../pages/GraficoRelacionExamen'),
  },
  'lee-grafico-medida': {
    label: { es: 'Media y Mediana en Gráficos', en: 'Mean and Median from Charts', ca: 'Mitjana i Mediana en Gràfics' },
    emoji: '🧮', subject: 'matematicas',
    path: 'examen/lee-grafico-medida', page: () => import('../pages/GraficoMedidaExamen'),
  },
  'lee-grafico-tabla': {
    label: { es: 'Clasificaciones y Desempates', en: 'Tables and Tiebreakers', ca: 'Classificacions i Desempats' },
    emoji: '🏆', subject: 'matematicas',
    path: 'examen/lee-grafico-tabla', page: () => import('../pages/GraficoTablaExamen'),
  },

  'geografia-humana-test': {
    label: { es: 'Geografía Humana', en: 'Human Geography', ca: 'Geografia Humana' },
    emoji: '👥', subject: 'geografia',
    path: 'examen/geografia-humana-test', page: () => import('../pages/GeografiaHumanaExamen'),
  },
  'geografia-fisica-test': {
    label: { es: 'Geografía Física', en: 'Physical Geography', ca: 'Geografia Física' },
    emoji: '⛰️', subject: 'geografia',
    path: 'examen/geografia-fisica-test', page: () => import('../pages/GeografiaFisicaExamen'),
  },
  'diagnostico': {
    // Herramienta de estudio de Ciencias; subject 'ciencias' no existe en
    // SUBJECT_DEFS a propósito (no aparece en "Por materia" ni en tareas).
    label: { es: 'Diagnóstico', en: 'Diagnosis', ca: 'Diagnòstic' },
    emoji: '💉', subject: 'ciencias',
    route: '/examen/diagnostico',
  },

  // ── Vida Práctica ──────────────────────────────────────────────────────────
  'primeros-auxilios': {
    label: { es: 'Primeros Auxilios', en: 'First Aid', ca: 'Primers Auxilis' },
    emoji: '🚑', subject: 'vida-practica',
    path: 'examen/primeros-auxilios', page: () => import('../pages/PrimerosAuxiliosExamen'),
  },
  'senal-a-senal-test': {
    label: { es: 'Señal a Señal (con el juego)', en: 'Sign by Sign (with the game)', ca: 'Senyal a Senyal (amb el joc)' },
    emoji: '🚸', subject: 'vida-practica',
    path: 'examen/senal-a-senal-test', page: () => import('../pages/SenalASenalExamen'),
  },
  'seguridad-vial': {
    label: { es: 'Seguridad Vial', en: 'Road Safety', ca: 'Seguretat Viària' },
    emoji: '🚸', subject: 'vida-practica',
    path: 'examen/seguridad-vial', page: () => import('../pages/SeguridadVialExamen'),
  },
  'ojo-al-mensaje-test': {
    label: { es: 'Ojo al Mensaje (con el juego)', en: 'Check the Message (with the game)', ca: 'Ull al Missatge (amb el joc)' },
    emoji: '🎣', subject: 'vida-practica',
    path: 'examen/ojo-al-mensaje-test', page: () => import('../pages/OjoAlMensajeExamen'),
  },
  'internet-seguro': {
    label: { es: 'Internet Seguro', en: 'Online Safety', ca: 'Internet Segur' },
    emoji: '🔐', subject: 'vida-practica',
    path: 'examen/internet-seguro', page: () => import('../pages/InternetSeguroExamen'),
  },

  // ── Música ─────────────────────────────────────────────────────────────────
  'musica': {
    label: { es: 'Lectura de Partituras', en: 'Sheet Music Reading', ca: 'Lectura de Partitures' },
    emoji: '🎼', subject: 'musica',
    path: 'examen/musica', page: () => import('../pages/MusicaExamen'),
  },
  'mas-o-menos-test': {
    label: { es: 'Datos del mundo: ¿Más o Menos? (con el juego)', en: 'World facts: More or Less? (with the game)', ca: 'Dades del món: Més o Menys? (amb el joc)' },
    emoji: '🆚', subject: 'geografia',
    path: 'examen/mas-o-menos-test', page: () => import('../pages/MasOMenosExamen'),
  },
  'mas-lejos-test': {
    label: { es: 'Distancias en el mapa: ¿Más Lejos? (con el juego)', en: 'Map distances: Further Away? (with the game)', ca: 'Distàncies al mapa: Més Lluny? (amb el joc)' },
    emoji: '✈️', subject: 'geografia',
    path: 'examen/mas-lejos-test', page: () => import('../pages/MasLejosExamen'),
  },
  'continentes-oceanos-test': {
    label: { es: 'Continentes y océanos (con el juego)', en: 'Continents and oceans (with the game)', ca: 'Continents i oceans (amb el joc)' },
    emoji: '🌍', subject: 'geografia',
    path: 'examen/continentes-oceanos-test', page: () => import('../pages/ContinentesOceanosExamen'),
  },
  'puzle-mapa-comarques-test': {
    label: { es: 'Comarcas de Cataluña (Puzle de Mapas)', en: 'Comarques of Catalonia (Map Puzzle)', ca: 'Comarques de Catalunya (Puzle de Mapes)' },
    emoji: '🧩', subject: 'geografia',
    path: 'examen/puzle-mapa-comarques-test', page: () => import('../pages/PuzleMapaExamenComarques'),
  },
  'puzle-mapa-provincias-test': {
    label: { es: 'Provincias de España (Puzle de Mapas)', en: 'Provinces of Spain (Map Puzzle)', ca: 'Províncies d’Espanya (Puzle de Mapes)' },
    emoji: '📍', subject: 'geografia',
    path: 'examen/puzle-mapa-provincias-test', page: () => import('../pages/PuzleMapaExamenProvincias'),
  },
  'puzle-mapa-comunidades-test': {
    label: { es: 'Comunidades autónomas (Puzle de Mapas)', en: 'Spain’s regions (Map Puzzle)', ca: 'Comunitats autònomes (Puzle de Mapes)' },
    emoji: '🗺️', subject: 'geografia',
    path: 'examen/puzle-mapa-comunidades-test', page: () => import('../pages/PuzleMapaExamenComunidades'),
  },
  'puzle-mapa-estados-test': {
    label: { es: 'Estados de EE. UU. (Puzle de Mapas)', en: 'US states (Map Puzzle)', ca: 'Estats dels EUA (Puzle de Mapes)' },
    emoji: '🗽', subject: 'geografia',
    path: 'examen/puzle-mapa-estados-test', page: () => import('../pages/PuzleMapaExamenEstados'),
  },
  'que-hora-es-test': {
    label: { es: '¿Qué Hora Es Allí? (con el juego)', en: 'What Time Is It There? (with the game)', ca: 'Quina Hora És Allà? (amb el joc)' },
    emoji: '🕒', subject: 'geografia',
    path: 'examen/que-hora-es-test', page: () => import('../pages/QueHoraEsExamen'),
  },
  'quien-desafina-test': {
    label: { es: '¿Quién Desafina? (con el juego)', en: 'Who’s Out of Tune? (with the game)', ca: 'Qui Desafina? (amb el joc)' },
    emoji: '🎶', subject: 'musica',
    path: 'examen/quien-desafina-test', page: () => import('../pages/QuienDesafinaExamen'),
  },
  'escalas-acordes-test': {
    label: { es: 'Escalas y Acordes (con el juego)', en: 'Scales and Chords (with the game)', ca: 'Escales i Acords (amb el joc)' },
    emoji: '🎹', subject: 'musica',
    path: 'examen/escalas-acordes-test', page: () => import('../pages/EscalasAcordesExamen'),
  },
  'la-orquesta-test': {
    label: { es: 'La Orquesta (con el juego)', en: 'The Orchestra (with the game)', ca: 'L’Orquestra (amb el joc)' },
    emoji: '🎻', subject: 'musica',
    path: 'examen/la-orquesta-test', page: () => import('../pages/LaOrquestaExamen'),
  },
  'maquina-loca-test': {
    label: { es: 'Instrucciones en inglés (La Máquina Loca)', en: 'Following instructions (The Crazy Machine)', ca: 'Instruccions en anglès (La Màquina Boja)' },
    emoji: '🤖', subject: 'ingles',
    path: 'examen/maquina-loca-test', page: () => import('../pages/MaquinaLocaExamen'),
  },
  'el-mensajero-test': {
    label: { es: 'Reported speech: El Mensajero (con el juego)', en: 'Reported speech: The Messenger (with the game)', ca: 'Reported speech: El Missatger (amb el joc)' },
    emoji: '📨', subject: 'ingles',
    path: 'examen/el-mensajero-test', page: () => import('../pages/ElMensajeroExamen'),
  },
  'el-gancho-tags-test': {
    label: { es: 'Question tags: elige la coletilla', en: 'Question tags: pick the tag', ca: 'Question tags: tria la pregunta final' },
    emoji: '❓', subject: 'ingles',
    path: 'examen/el-gancho-tags-test', page: () => import('../pages/ElGanchoTagsExamen'),
  },
  'el-gancho-relativos-test': {
    label: { es: 'Relative pronouns: who, which, where, whose', en: 'Relative pronouns: who, which, where, whose', ca: 'Relative pronouns: who, which, where, whose' },
    emoji: '🔗', subject: 'ingles',
    path: 'examen/el-gancho-relativos-test', page: () => import('../pages/ElGanchoRelativosExamen'),
  },
  'verbos-irregulares-test': {
    label: { es: 'Verbos Irregulares (con el juego)', en: 'Irregular Verbs (with the game)', ca: 'Verbs Irregulars (amb el joc)' },
    emoji: '🔁', subject: 'ingles',
    path: 'examen/verbos-irregulares-test', page: () => import('../pages/VerbosIrregularesExamen'),
  },
  'compas-completo-test': {
    label: { es: 'Compás Completo (con el juego)', en: 'Full Bar (with the game)', ca: 'Compàs Complet (amb el joc)' },
    emoji: '🥁', subject: 'musica',
    path: 'examen/compas-completo-test', page: () => import('../pages/CompasCompletoExamen'),
  },
  'musica-ritmo-test': {
    label: { es: 'Ritmo', en: 'Rhythm', ca: 'Ritme' },
    emoji: '🥁', subject: 'musica',
    path: 'examen/musica-ritmo-test', page: () => import('../pages/MusicaRitmoExamen'),
  },

  // ── Economía ───────────────────────────────────────────────────────────────
  'finanzas-personales': {
    label: { es: 'Finanzas Personales', en: 'Personal Finance', ca: 'Finances Personals' },
    emoji: '💰', subject: 'economia',
    path: 'examen/finanzas-personales', page: () => import('../pages/FinanzasPersonalesExamen'),
  },
  'punto-equilibrio': {
    label: { es: 'Punto de Equilibrio', en: 'Break-Even Point', ca: 'Punt d\'Equilibri' },
    emoji: '🏭', subject: 'economia',
    path: 'examen/punto-equilibrio', page: () => import('../pages/PuntoEquilibrioExamen'),
  },
  'cuentas-claras-test': {
    label: { es: 'Cuentas Claras (con el juego)', en: 'Money Matters (with the game)', ca: 'Comptes Clars (amb el joc)' },
    emoji: '🐷', subject: 'economia',
    path: 'examen/cuentas-claras-test', page: () => import('../pages/CuentasClarasExamen'),
  },
  'punto-muerto-test': {
    label: { es: 'Punto Muerto (con el juego)', en: 'Break-Even (with the game)', ca: 'Punt Mort (amb el joc)' },
    emoji: '🏭', subject: 'economia',
    path: 'examen/punto-muerto-test', page: () => import('../pages/PuntoMuertoExamen'),
  },
  'oferta-demanda-test': {
    label: { es: 'Oferta y demanda (con el juego)', en: 'Supply and Demand (with the game)', ca: 'Oferta i demanda (amb el joc)' },
    emoji: '🛒', subject: 'economia',
    path: 'examen/oferta-demanda-test', page: () => import('../pages/OfertaDemandaExamen'),
  },
  'mercado': {
    label: { es: 'El Mercado', en: 'The Market', ca: 'El Mercat' },
    emoji: '⚖️', subject: 'economia',
    path: 'examen/mercado', page: () => import('../pages/MercadoExamen'),
  },

  // ── Matemáticas ────────────────────────────────────────────────────────────
  'algebra': {
    label: { es: 'Álgebra', en: 'Algebra', ca: 'Àlgebra' },
    emoji: '🔣', subject: 'matematicas',
    path: 'examen/algebra', page: () => import('../pages/AlgebraExamen'),
  },
  'enteros-racionales': {
    label: { es: 'Enteros y Racionales', en: 'Integers & Rationals', ca: 'Enters i Racionals' },
    emoji: '🔢', subject: 'matematicas',
    path: 'examen/enteros-racionales', page: () => import('../pages/EnterosRacionalesExamen'),
  },
  'salta-recta-test': {
    label: { es: 'Salta la Recta', en: 'Jump the Number Line', ca: 'Salta la Recta' },
    emoji: '🐸', subject: 'matematicas',
    path: 'examen/salta-recta-test', page: () => import('../pages/SaltaRectaExamen'),
  },
  'estadistica': {
    label: { es: 'Estadística', en: 'Statistics', ca: 'Estadística' },
    emoji: '📊', subject: 'matematicas',
    path: 'examen/estadistica', page: () => import('../pages/EstadisticaExamen'),
  },
  'estadistico-media-test': {
    label: { es: 'Media', en: 'Mean', ca: 'Mitjana' },
    emoji: '📊', subject: 'matematicas',
    path: 'examen/estadistico-media-test', page: () => import('../pages/EstadisticoMediaExamen'),
  },
  'estadistico-mediana-test': {
    label: { es: 'Mediana', en: 'Median', ca: 'Mediana' },
    emoji: '📊', subject: 'matematicas',
    path: 'examen/estadistico-mediana-test', page: () => import('../pages/EstadisticoMedianaExamen'),
  },
  'estadistico-moda-test': {
    label: { es: 'Moda', en: 'Mode', ca: 'Moda' },
    emoji: '📊', subject: 'matematicas',
    path: 'examen/estadistico-moda-test', page: () => import('../pages/EstadisticoModaExamen'),
  },
  'estadistico-rango-test': {
    label: { es: 'Rango', en: 'Range', ca: 'Rang' },
    emoji: '📊', subject: 'matematicas',
    path: 'examen/estadistico-rango-test', page: () => import('../pages/EstadisticoRangoExamen'),
  },
  'fracciones': {
    label: { es: 'Fracciones', en: 'Fractions', ca: 'Fraccions' },
    emoji: '🍕', subject: 'matematicas',
    path: 'examen/fracciones', page: () => import('../pages/FraccionesExamen'),
  },
  'porcentajes': {
    label: { es: 'Proporcionalidad y Porcentajes', en: 'Proportion and Percentages', ca: 'Proporcionalitat i Percentatges' },
    emoji: '💯', subject: 'matematicas',
    path: 'examen/porcentajes', page: () => import('../pages/PorcentajesExamen'),
  },
  'rebajas-test': {
    label: { es: 'Rebajas (con el juego)', en: 'Sale! (with the game)', ca: 'Rebaixes (amb el joc)' },
    emoji: '🛍️', subject: 'matematicas',
    path: 'examen/rebajas-test', page: () => import('../pages/RebajasExamen'),
  },
  'sigue-serie-test': {
    label: { es: 'Sigue la Serie (con el juego)', en: 'Next in Line (with the game)', ca: 'Segueix la Sèrie (amb el joc)' },
    emoji: '🐚', subject: 'matematicas',
    path: 'examen/sigue-serie-test', page: () => import('../pages/SigueSerieExamen'),
  },
  'escala-universo-test': {
    label: { es: 'Escala del Universo (con el juego)', en: 'Universe Scale (with the game)', ca: 'Escala de l’Univers (amb el joc)' },
    emoji: '🔭', subject: 'matematicas',
    path: 'examen/escala-universo-test', page: () => import('../pages/EscalaUniversoExamen'),
  },
  'angulo-recto-test': {
    label: { es: 'Ángulo Recto (con el juego)', en: 'Right Angle (with the game)', ca: 'Angle Recte (amb el joc)' },
    emoji: '📐', subject: 'matematicas',
    path: 'examen/angulo-recto-test', page: () => import('../pages/AnguloRectoExamen'),
  },
  'bloques-primos-test': {
    label: { es: 'Bloques Primos (con el juego)', en: 'Prime Blocks (with the game)', ca: 'Blocs Primers (amb el joc)' },
    emoji: '🧱', subject: 'matematicas',
    path: 'examen/bloques-primos-test', page: () => import('../pages/BloquesPrimosExamen'),
  },
  'reparte-pastel-test': {
    label: { es: 'Reparte el Pastel', en: 'Slice the Cake', ca: 'Reparteix el Pastís' },
    emoji: '🍰', subject: 'matematicas',
    path: 'examen/reparte-pastel-test', page: () => import('../pages/RepartePastelExamen'),
  },
  'menor-a-mayor-test': {
    label: { es: 'Ordenar de Menor a Mayor', en: 'Ordering Least to Greatest', ca: 'Ordenar de Menor a Major' },
    emoji: '📶', subject: 'matematicas',
    path: 'examen/menor-a-mayor-test', page: () => import('../pages/MenorAMayorExamen'),
  },
  'reloj-horas-test': {
    label: { es: 'El Reloj (leer la hora)', en: 'The Clock (telling time)', ca: 'El Rellotge (llegir l\'hora)' },
    emoji: '🕐', subject: 'matematicas',
    path: 'examen/reloj-horas-test', page: () => import('../pages/RelojHorasExamen'),
  },
  'el-cambio-test': {
    label: { es: 'El Cambio (el dinero)', en: 'The Change (money)', ca: 'El Canvi (els diners)' },
    emoji: '💶', subject: 'matematicas',
    path: 'examen/el-cambio-test', page: () => import('../pages/ElCambioExamen'),
  },
  'numeros-romanos-test': {
    label: { es: 'Números Romanos', en: 'Roman Numerals', ca: 'Números Romans' },
    emoji: '🏛️', subject: 'matematicas',
    path: 'examen/numeros-romanos-test', page: () => import('../pages/NumerosRomanosExamen'),
  },
  'escalera-unidades-test': {
    label: { es: 'La Escalera de Unidades', en: 'The Unit Staircase', ca: 'L\'Escala d\'Unitats' },
    emoji: '🔟', subject: 'matematicas',
    path: 'examen/escalera-unidades-test', page: () => import('../pages/EscaleraUnidadesExamen'),
  },
  'redondeo-test': {
    label: { es: 'Redondeo', en: 'Rounding', ca: 'Arrodoniment' },
    emoji: '📍', subject: 'matematicas',
    path: 'examen/redondeo-test', page: () => import('../pages/RedondeoExamen'),
  },
  'tablas-multiplicar-test': {
    label: { es: 'Tablas de Multiplicar', en: 'Times Tables', ca: 'Taules de Multiplicar' },
    emoji: '✖️', subject: 'matematicas',
    path: 'examen/tablas-multiplicar-test', page: () => import('../pages/TablasMultiplicarExamen'),
  },
  'funciones': {
    label: { es: 'Funciones', en: 'Functions', ca: 'Funcions' },
    emoji: '📈', subject: 'matematicas',
    path: 'examen/funciones', page: () => import('../pages/FuncionesExamen'),
  },
  'geometria': {
    label: { es: 'Geometría', en: 'Geometry', ca: 'Geometria' },
    emoji: '📐', subject: 'matematicas',
    path: 'examen/geometria', page: () => import('../pages/GeometriaExamen'),
  },
  'figuras-compuestas': {
    label: { es: 'Figuras Compuestas', en: 'Composite Shapes', ca: 'Figures Compostes' },
    emoji: '📐', subject: 'matematicas',
    path: 'examen/figuras-compuestas', page: () => import('../pages/FigurasCompuestasExamen'),
  },
  'funciones-grafica-test': {
    label: { es: 'Caza la Función', en: 'Function Hunt', ca: 'Caça la Funció' },
    emoji: '📈', subject: 'matematicas',
    path: 'examen/funciones-grafica-test', page: () => import('../pages/FuncionesGraficaExamen'),
  },
  'la-fiesta-test': {
    label: { es: 'Proporcionalidad (La Fiesta)', en: 'Proportion (Party Planner)', ca: 'Proporcionalitat (La Festa)' },
    emoji: '🎉', subject: 'matematicas',
    path: 'examen/la-fiesta-test', page: () => import('../pages/LaFiestaExamen'),
  },
  'cruce-rectas-test': {
    label: { es: 'Sistemas por el método gráfico (con el juego)', en: 'Simultaneous equations: graphical method (with the game)', ca: 'Sistemes pel mètode gràfic (amb el joc)' },
    emoji: '✖️', subject: 'matematicas',
    path: 'examen/cruce-rectas-test', page: () => import('../pages/CruceRectasExamen'),
  },
  'cuanto-cabe-test': {
    label: { es: 'Áreas y volúmenes: ¿Cuánto Cabe? (con el juego)', en: 'Surface area and volume: How Much Fits? (with the game)', ca: 'Àrees i volums: Quant Hi Cap? (amb el joc)' },
    emoji: '📦', subject: 'matematicas',
    path: 'examen/cuanto-cabe-test', page: () => import('../pages/CuantoCabeExamen'),
  },
  'construye-figura-test': {
    label: { es: 'Área y perímetro: Construye la Figura (con el juego)', en: 'Area and perimeter: Build the Shape (with the game)', ca: 'Àrea i perímetre: Construeix la Figura (amb el joc)' },
    emoji: '🔲', subject: 'matematicas',
    path: 'examen/construye-figura-test', page: () => import('../pages/ConstruyeFiguraExamen'),
  },
  'caza-la-raiz-test': {
    label: { es: 'Ecuaciones de 2.º grado: Caza la Raíz (con el juego)', en: 'Quadratic equations: Root Hunt (with the game)', ca: 'Equacions de 2n grau: Caça l’Arrel (amb el joc)' },
    emoji: '🌱', subject: 'matematicas',
    path: 'examen/caza-la-raiz-test', page: () => import('../pages/CazaRaizExamen'),
  },
  'balanza-algebraica-test': {
    label: { es: 'Balanza Algebraica', en: 'Algebra Balance', ca: 'Balança Algebraica' },
    emoji: '⚖️', subject: 'matematicas',
    path: 'examen/balanza-algebraica-test', page: () => import('../pages/BalanzaAlgebraicaExamen'),
  },
  // Exámenes de álgebra GENERADOS (lib/examenesAlgebra.js): cada vez distintos,
  // con las soluciones construidas antes que los enunciados.
  'ecuaciones-segundo-grado-test': {
    label: { es: 'Ecuaciones de 2º grado', en: 'Quadratic Equations', ca: 'Equacions de 2n grau' },
    emoji: '🧮', subject: 'matematicas',
    path: 'examen/ecuaciones-segundo-grado-test', page: () => import('../pages/EcuacionesSegundoGradoExamen'),
  },
  'sistemas-ecuaciones-test': {
    label: { es: 'Sistemas de ecuaciones', en: 'Simultaneous Equations', ca: "Sistemes d'equacions" },
    emoji: '🔗', subject: 'matematicas',
    path: 'examen/sistemas-ecuaciones-test', page: () => import('../pages/SistemasEcuacionesExamen'),
  },
  'rectas-test': {
    label: { es: 'Rectas: pendiente y puntos', en: 'Lines: Slope and Points', ca: 'Rectes: pendent i punts' },
    emoji: '📏', subject: 'matematicas',
    path: 'examen/rectas-test', page: () => import('../pages/RectasExamen'),
  },

  // ── Ciencias ───────────────────────────────────────────────────────────────
  'acidos-bases': {
    label: { es: 'Ácidos y Bases', en: 'Acids & Bases', ca: 'Àcids i Bases' },
    emoji: '🧴', subject: 'quimica',
    path: 'examen/acidos-bases', page: () => import('../pages/AcidosBasesExamen'),
  },
  'atomos-moleculas': {
    label: { es: 'Átomos y Moléculas', en: 'Atoms & Molecules', ca: 'Àtoms i Molècules' },
    emoji: '⚛️', subject: 'quimica',
    path: 'examen/atomos-moleculas', page: () => import('../pages/AtomosMoleculasExamen'),
  },
  'celula': {
    label: { es: 'La Célula', en: 'The Cell', ca: 'La Cèl·lula' },
    emoji: '🔬', subject: 'biologia',
    path: 'examen/celula', page: () => import('../pages/LaCelulaExamen'),
  },
  'cuerpo-humano': {
    label: { es: 'Cuerpo Humano', en: 'Human Body', ca: 'Cos Humà' },
    emoji: '❤️', subject: 'biologia',
    path: 'examen/cuerpo-humano', page: () => import('../pages/CuerpoHumanoExamen'),
  },
  'ecosistemas': {
    label: { es: 'Ecosistemas', en: 'Ecosystems', ca: 'Ecosistemes' },
    emoji: '🌍', subject: 'biologia',
    path: 'examen/ecosistemas', page: () => import('../pages/EcosistemasExamen'),
  },
  'electricidad': {
    label: { es: 'Electricidad', en: 'Electricity', ca: 'Electricitat' },
    emoji: '💡', subject: 'fisica',
    path: 'examen/electricidad', page: () => import('../pages/ElectricidadExamen'),
  },
  'energia': {
    label: { es: 'Energía', en: 'Energy', ca: 'Energia' },
    emoji: '🔋', subject: 'fisica',
    path: 'examen/energia', page: () => import('../pages/EnergiaExamen'),
  },
  'estados-materia': {
    label: { es: 'Estados de la Materia', en: 'States of Matter', ca: 'Estats de la Matèria' },
    emoji: '🧪', subject: 'quimica',
    path: 'examen/estados-materia', page: () => import('../pages/EstadosMateriaExamen'),
  },
  'fuerzas': {
    label: { es: 'Fuerzas y Movimiento', en: 'Forces & Motion', ca: 'Forces i Moviment' },
    emoji: '⚡', subject: 'fisica',
    path: 'examen/fuerzas', page: () => import('../pages/FuerzasExamen'),
  },
  'fuerza-neta-test': {
    label: { es: 'Fuerza Neta', en: 'Net Force', ca: 'Força Neta' },
    emoji: '🧭', subject: 'fisica',
    path: 'examen/fuerza-neta-test', page: () => import('../pages/FuerzaNetaExamen'),
  },
  'balanza-test': {
    label: { es: 'Palancas y Momentos', en: 'Levers & Moments', ca: 'Palanques i Moments' },
    emoji: '⚖️', subject: 'fisica',
    path: 'examen/balanza-test', page: () => import('../pages/BalanzaExamen'),
  },
  'balanza-ecuaciones-test': {
    label: { es: 'Ajuste de Ecuaciones', en: 'Balancing Equations', ca: 'Ajust d’Equacions' },
    emoji: '⚗️', subject: 'quimica',
    path: 'examen/balanza-ecuaciones-test', page: () => import('../pages/BalanzaEcuacionesExamen'),
  },
  'genetica': {
    label: { es: 'Genética', en: 'Genetics', ca: 'Genètica' },
    emoji: '🧬', subject: 'biologia',
    path: 'examen/genetica', page: () => import('../pages/GeneticaExamen'),
  },
  'genetica-test': {
    label: { es: 'Genética (con el juego)', en: 'Genetics (with the game)', ca: 'Genètica (amb el joc)' },
    emoji: '🧬', subject: 'biologia',
    path: 'examen/genetica-test', page: () => import('../pages/GeneticaExamenJuego'),
  },
  'ojo-y-oido-test': {
    label: { es: 'Ojo y Oído (con el juego)', en: 'Eye and Ear (with the game)', ca: 'Ull i Orella (amb el joc)' },
    emoji: '👂', subject: 'biologia',
    path: 'examen/ojo-y-oido-test', page: () => import('../pages/OjoOidoExamen'),
  },
  'rayos-x-test': {
    label: { es: 'Rayos X', en: 'X-Ray', ca: 'Raigs X' },
    emoji: '🧠', subject: 'biologia',
    path: 'examen/rayos-x-test', page: () => import('../pages/RayosXExamen'),
  },
  'microscopio-test': {
    label: { es: 'La Célula', en: 'The Cell', ca: 'La Cèl·lula' },
    emoji: '🔬', subject: 'biologia',
    path: 'examen/microscopio-test', page: () => import('../pages/MicroscopioExamen'),
  },
  'cadena-alimentaria-test': {
    label: { es: 'Cadena Alimentaria', en: 'Food Chain', ca: 'Cadena Alimentària' },
    emoji: '🌿', subject: 'biologia',
    path: 'examen/cadena-alimentaria-test', page: () => import('../pages/CadenaAlimentariaExamen'),
  },
  'circuito-cerrado-test': {
    label: { es: 'Circuito Cerrado', en: 'Circuit Complete', ca: 'Circuit Complet' },
    emoji: '💡', subject: 'fisica',
    path: 'examen/circuito-cerrado-test', page: () => import('../pages/CircuitoCerradoExamen'),
  },
  'rayo-de-luz-test': {
    label: { es: 'Rayo de Luz', en: 'Light Beam', ca: 'Raig de Llum' },
    emoji: '🔦', subject: 'fisica',
    path: 'examen/rayo-de-luz-test', page: () => import('../pages/RayoDeLuzExamen'),
  },
  'placas-movimiento-test': {
    label: { es: 'Placas en Movimiento (con el juego)', en: 'Moving Plates (with the game)', ca: 'Plaques en Moviment (amb el joc)' },
    emoji: '🌋', subject: 'geologia',
    path: 'examen/placas-movimiento-test', page: () => import('../pages/PlacasMovimientoExamen'),
  },
  'brote-test': {
    label: { es: '¡Brote! (con el juego)', en: 'Outbreak! (with the game)', ca: 'Brot! (amb el joc)' },
    emoji: '🦠', subject: 'biologia',
    path: 'examen/brote-test', page: () => import('../pages/BroteExamen'),
  },
  'arbol-vida-test': {
    label: { es: 'Árbol de la Vida (con el juego)', en: 'Tree of Life (with the game)', ca: 'Arbre de la Vida (amb el joc)' },
    emoji: '🦒', subject: 'biologia',
    path: 'examen/arbol-vida-test', page: () => import('../pages/ArbolVidaExamen'),
  },
  'ciclo-rocas-test': {
    label: { es: 'Ciclo de las rocas (con el juego)', en: 'The Rock Cycle (with the game)', ca: 'Cicle de les roques (amb el joc)' },
    emoji: '⛰️', subject: 'geologia',
    path: 'examen/ciclo-rocas-test', page: () => import('../pages/CicloRocasExamen'),
  },
  'el-tiempo-test': {
    label: { es: 'El Tiempo (con el juego)', en: 'The Weather (with the game)', ca: 'El Temps (amb el joc)' },
    emoji: '🌦️', subject: 'geologia',
    path: 'examen/el-tiempo-test', page: () => import('../pages/ElTiempoExamen'),
  },
  'newton-accion-test': {
    label: { es: 'Newton en Acción (con el juego)', en: 'Newton in Action (with the game)', ca: 'Newton en Acció (amb el joc)' },
    emoji: '🍎', subject: 'fisica',
    path: 'examen/newton-accion-test', page: () => import('../pages/NewtonAccionExamen'),
  },
  'termometro-test': {
    label: { es: 'Termómetro (con el juego)', en: 'Thermometer (with the game)', ca: 'Termòmetre (amb el joc)' },
    emoji: '🌡️', subject: 'fisica',
    path: 'examen/termometro-test', page: () => import('../pages/TermometroExamen'),
  },
  'cadena-energia-test': {
    label: { es: 'Cadena de energía (con el juego)', en: 'Energy Chain (with the game)', ca: 'Cadena d’energia (amb el joc)' },
    emoji: '🔆', subject: 'fisica',
    path: 'examen/cadena-energia-test', page: () => import('../pages/CadenaEnergiaExamen'),
  },
  'lee-el-movimiento-test': {
    label: { es: 'Lee el movimiento (con el juego)', en: 'Read the Motion (with the game)', ca: 'Llegeix el moviment (amb el joc)' },
    emoji: '🏁', subject: 'fisica',
    path: 'examen/lee-el-movimiento-test', page: () => import('../pages/LeeElMovimientoExamen'),
  },
  'engranajes-test': {
    label: { es: 'Engranajes (con el juego)', en: 'Gears (with the game)', ca: 'Engranatges (amb el joc)' },
    emoji: '⚙️', subject: 'fisica',
    path: 'examen/engranajes-test', page: () => import('../pages/EngranajesExamen'),
  },
  'flota-o-se-hunde-test': {
    label: { es: '¿Flota o se hunde? (con el juego)', en: 'Float or Sink? (with the game)', ca: 'Sura o s’enfonsa? (amb el joc)' },
    emoji: '🚢', subject: 'fisica',
    path: 'examen/flota-o-se-hunde-test', page: () => import('../pages/FlotaHundeExamen'),
  },
  'clave-dicotomica-test': {
    label: { es: 'Clave dicotómica (con el juego)', en: 'Dichotomous Key (with the game)', ca: 'Clau dicotòmica (amb el joc)' },
    emoji: '🔎', subject: 'biologia',
    path: 'examen/clave-dicotomica-test', page: () => import('../pages/ClaveDicotomicaExamen'),
  },
  'lee-la-etiqueta-test': {
    label: { es: 'Lee la Etiqueta (con el juego)', en: 'Read the Label (with the game)', ca: 'Llegeix l’Etiqueta (amb el joc)' },
    emoji: '🏷️', subject: 'biologia',
    path: 'examen/lee-la-etiqueta-test', page: () => import('../pages/LeeLaEtiquetaExamen'),
  },
  'el-laboratorio-test': {
    label: { es: 'El Laboratorio (con el juego)', en: 'The Lab (with the game)', ca: 'El Laboratori (amb el joc)' },
    emoji: '🥼', subject: 'quimica',
    path: 'examen/el-laboratorio-test', page: () => import('../pages/ElLaboratorioExamen'),
  },
  'nombra-compuesto-test': {
    label: { es: 'Nombra el compuesto (con el juego)', en: 'Name the Compound (with the game)', ca: 'Anomena el compost (amb el joc)' },
    emoji: '🔣', subject: 'quimica',
    path: 'examen/nombra-compuesto-test', page: () => import('../pages/NombraCompuestoExamen'),
  },
  'cadena-carbono-test': {
    label: { es: 'Cadena de Carbono (con el juego)', en: 'Carbon Chain (with the game)', ca: 'Cadena de Carboni (amb el joc)' },
    emoji: '⛓️', subject: 'quimica',
    path: 'examen/cadena-carbono-test', page: () => import('../pages/CadenaCarbonoExamen'),
  },
  'bajo-presion-test': {
    label: { es: 'Bajo Presión (con el juego)', en: 'Under Pressure (with the game)', ca: 'Sota Pressió (amb el joc)' },
    emoji: '🎈', subject: 'quimica',
    path: 'examen/bajo-presion-test', page: () => import('../pages/BajoPresionExamen'),
  },
  'construye-atomo-test': {
    label: { es: 'Construye el Átomo (con el juego)', en: 'Build the Atom (with the game)', ca: 'Construeix l’Àtom (amb el joc)' },
    emoji: '⚛️', subject: 'quimica',
    path: 'examen/construye-atomo-test', page: () => import('../pages/ConstruyeAtomoExamen'),
  },
  'receta-quimica-test': {
    label: { es: 'La Receta Química (con el juego)', en: 'The Chemical Recipe (with the game)', ca: 'La Recepta Química (amb el joc)' },
    emoji: '🥣', subject: 'quimica',
    path: 'examen/receta-quimica-test', page: () => import('../pages/RecetaQuimicaExamen'),
  },
  'que-enlace-test': {
    label: { es: '¿Qué Enlace? (con el juego)', en: 'Which Bond? (with the game)', ca: 'Quin Enllaç? (amb el joc)' },
    emoji: '🔗', subject: 'quimica',
    path: 'examen/que-enlace-test', page: () => import('../pages/QueEnlaceExamen'),
  },
  'prepara-disolucion-test': {
    label: { es: 'Prepara la Disolución (con el juego)', en: 'Make the Solution (with the game)', ca: 'Prepara la Dissolució (amb el joc)' },
    emoji: '💧', subject: 'quimica',
    path: 'examen/prepara-disolucion-test', page: () => import('../pages/PreparaDisolucionExamen'),
  },
  'medidor-ph-test': {
    label: { es: 'Medidor de pH', en: 'pH Meter', ca: 'Mesurador de pH' },
    emoji: '🧪', subject: 'quimica',
    path: 'examen/medidor-ph-test', page: () => import('../pages/MedidorPhExamen'),
  },
  'encuentra-elemento-test': {
    label: { es: 'Encuentra el Elemento', en: 'Find the Element', ca: 'Troba l\'Element' },
    emoji: '🔬', subject: 'quimica',
    path: 'examen/encuentra-elemento-test', page: () => import('../pages/EncuentraElementoExamen'),
  },
  'mezclas-separacion': {
    label: { es: 'Mezclas y Separación', en: 'Mixtures & Separation', ca: 'Mescles i Separació' },
    emoji: '🔀', subject: 'quimica',
    path: 'examen/mezclas-separacion', page: () => import('../pages/MezclasExamen'),
  },
  'nutricion': {
    label: { es: 'Nutrición', en: 'Nutrition', ca: 'Nutrició' },
    emoji: '🥗', subject: 'biologia',
    path: 'examen/nutricion', page: () => import('../pages/NutricionExamen'),
  },
  'evolucion': {
    label: { es: 'Evolución', en: 'Evolution', ca: 'Evolució' },
    emoji: '🧬', subject: 'biologia',
    path: 'examen/evolucion', page: () => import('../pages/EvolucionExamen'),
  },
  'salud-enfermedad': {
    label: { es: 'Salud y Enfermedad', en: 'Health and Disease', ca: 'Salut i Malaltia' },
    emoji: '🦠', subject: 'biologia',
    path: 'examen/salud-enfermedad', page: () => import('../pages/SaludEnfermedadExamen'),
  },
  'enlace-quimico': {
    label: { es: 'El Enlace Químico', en: 'Chemical Bonding', ca: 'L’Enllaç Químic' },
    emoji: '🔗', subject: 'quimica',
    path: 'examen/enlace-quimico', page: () => import('../pages/EnlaceQuimicoExamen'),
  },
  'quimica-organica': {
    label: { es: 'Química Orgánica', en: 'Organic Chemistry', ca: 'Química Orgànica' },
    emoji: '⛽', subject: 'quimica',
    path: 'examen/quimica-organica', page: () => import('../pages/QuimicaOrganicaExamen'),
  },
  'estequiometria': {
    label: { es: 'El Mol y la Estequiometría', en: 'The Mole and Stoichiometry', ca: 'El Mol i l’Estequiometria' },
    emoji: '🧮', subject: 'quimica',
    path: 'examen/estequiometria', page: () => import('../pages/EstequiometriaExamen'),
  },
  'dinamica': {
    label: { es: 'Dinámica', en: 'Dynamics', ca: 'Dinàmica' },
    emoji: '🛷', subject: 'fisica',
    path: 'examen/dinamica', page: () => import('../pages/DinamicaExamen'),
  },
  'disoluciones': {
    label: { es: 'Disoluciones', en: 'Solutions', ca: 'Dissolucions' },
    emoji: '🧪', subject: 'quimica',
    path: 'examen/disoluciones', page: () => import('../pages/DisolucionesExamen'),
  },
  'formulacion': {
    label: { es: 'Formulación Química', en: 'Chemical Formulas', ca: 'Formulació Química' },
    emoji: '🔤', subject: 'quimica',
    path: 'examen/formulacion', page: () => import('../pages/FormulacionQuimicaExamen'),
  },
  'calor-temperatura': {
    label: { es: 'Calor y Temperatura', en: 'Heat & Temperature', ca: 'Calor i Temperatura' },
    emoji: '🌡️', subject: 'fisica',
    path: 'examen/calor-temperatura', page: () => import('../pages/CalorTemperaturaExamen'),
  },
  'presion-fluidos': {
    label: { es: 'Presión y Fluidos', en: 'Pressure & Fluids', ca: 'Pressió i Fluids' },
    emoji: '🎈', subject: 'fisica',
    path: 'examen/presion-fluidos', page: () => import('../pages/PresionFluidosExamen'),
  },
  'ondas-luz': {
    label: { es: 'Ondas y Luz', en: 'Waves & Light', ca: 'Ones i Llum' },
    emoji: '🌊', subject: 'fisica',
    path: 'examen/ondas-luz', page: () => import('../pages/OndasLuzExamen'),
  },
  'seres-vivos': {
    label: { es: 'Seres Vivos', en: 'Living Things', ca: 'Éssers Vius' },
    emoji: '🌱', subject: 'biologia',
    path: 'examen/seres-vivos', page: () => import('../pages/SeresVivosExamen'),
  },
  'sistema-solar': {
    label: { es: 'Sistema Solar', en: 'Solar System', ca: 'Sistema Solar' },
    emoji: '🌌', subject: 'geologia',
    path: 'examen/sistema-solar', page: () => import('../pages/SistemaSolarExamen'),
  },
  'orbita-test': {
    label: { es: 'Órbita', en: 'Orbit', ca: 'Òrbita' },
    emoji: '🛰️', subject: 'geologia',
    path: 'examen/orbita-test', page: () => import('../pages/OrbitaExamen'),
  },
  'rocas-minerales': {
    label: { es: 'Rocas y Minerales', en: 'Rocks & Minerals', ca: 'Roques i Minerals' },
    emoji: '⛰️', subject: 'geologia',
    path: 'examen/rocas-minerales', page: () => import('../pages/RocasMineralesExamen'),
  },
  'placas-tectonicas': {
    label: { es: 'Placas Tectónicas', en: 'Tectonic Plates', ca: 'Plaques Tectòniques' },
    emoji: '🌋', subject: 'geologia',
    path: 'examen/placas-tectonicas', page: () => import('../pages/PlacasTectonicasExamen'),
  },
  'atmosfera-clima': {
    label: { es: 'Atmósfera y Cambio Climático', en: 'Atmosphere and Climate Change', ca: 'Atmosfera i Canvi Climàtic' },
    emoji: '🌡️', subject: 'geologia',
    path: 'examen/atmosfera-clima', page: () => import('../pages/AtmosferaClimaExamen'),
  },
  'tabla-periodica': {
    label: { es: 'Tabla Periódica', en: 'Periodic Table', ca: 'Taula Periòdica' },
    emoji: '⚗️', subject: 'quimica',
    path: 'examen/tabla-periodica', page: () => import('../pages/TablaPeriodicaExamen'),
  },

  // ── Lengua ─────────────────────────────────────────────────────────────────
  'espanol': {
    // Examen retirado (sin ruta): etiqueta para stats antiguas
    label: { es: 'Gramática Española', en: 'Spanish Grammar', ca: 'Gramàtica Espanyola' },
    emoji: '🇪🇸', subject: 'lengua', retired: true,
  },
  'analiza-frases-test': {
    label: { es: 'Analiza la Frase', en: 'Sentence Detective', ca: 'Analitza la Frase' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/analiza-frases-test', page: () => import('../pages/AnalizaFrasesExamen'),
  },
  'frases-sintaxis-test': {
    label: { es: 'Sujeto y Predicado', en: 'Subject & Predicate', ca: 'Subjecte i Predicat' },
    emoji: '🧩', subject: 'lengua',
    path: 'examen/frases-sintaxis-test', page: () => import('../pages/FrasesSintaxisExamen'),
  },
  'frases-complementos-test': {
    label: { es: 'Complementos (CD/CI/CC)', en: 'Objects (DO/IO)', ca: 'Complements (CD/CI/CC)' },
    emoji: '🔗', subject: 'lengua',
    path: 'examen/frases-complementos-test', page: () => import('../pages/FrasesComplementosExamen'),
  },
  'frases-clases-test': {
    label: { es: 'Clases de Palabras', en: 'Word Classes', ca: 'Classes de Paraules' },
    emoji: '🏷️', subject: 'lengua',
    path: 'examen/frases-clases-test', page: () => import('../pages/FrasesClasesExamen'),
  },
  'frases-sustantivos-test': {
    label: { es: 'Sustantivos (señálalos)', en: 'Nouns (spot them)', ca: 'Substantius (assenyala\'ls)' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/frases-sustantivos-test', page: () => import('../pages/FrasesSustantivosExamen'),
  },
  'frases-verbos-test': {
    label: { es: 'Verbos (señálalos)', en: 'Verbs (spot them)', ca: 'Verbs (assenyala\'ls)' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/frases-verbos-test', page: () => import('../pages/FrasesVerbosExamen'),
  },
  'frases-adjetivos-test': {
    label: { es: 'Adjetivos (señálalos)', en: 'Adjectives (spot them)', ca: 'Adjectius (assenyala\'ls)' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/frases-adjetivos-test', page: () => import('../pages/FrasesAdjetivosExamen'),
  },
  'frases-determinantes-test': {
    label: { es: 'Artículos y Determinantes', en: 'Articles & Determiners', ca: 'Articles i Determinants' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/frases-determinantes-test', page: () => import('../pages/FrasesDeterminantesExamen'),
  },
  'frases-pronombres-test': {
    label: { es: 'Pronombres (señálalos)', en: 'Pronouns (spot them)', ca: 'Pronoms (assenyala\'ls)' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/frases-pronombres-test', page: () => import('../pages/FrasesPronombresExamen'),
  },
  'frases-adverbios-test': {
    label: { es: 'Adverbios (señálalos)', en: 'Adverbs (spot them)', ca: 'Adverbis (assenyala\'ls)' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/frases-adverbios-test', page: () => import('../pages/FrasesAdverbiosExamen'),
  },
  'frases-nexos-test': {
    label: { es: 'Preposiciones y Conjunciones', en: 'Prepositions & Conjunctions', ca: 'Preposicions i Conjuncions' },
    emoji: '🧐', subject: 'lengua',
    path: 'examen/frases-nexos-test', page: () => import('../pages/FrasesNexosExamen'),
  },
  'frases-morfologia-test': {
    label: { es: 'Género y Número', en: 'Gender & Number', ca: 'Gènere i Nombre' },
    emoji: '♀️', subject: 'lengua',
    path: 'examen/frases-morfologia-test', page: () => import('../pages/FrasesMorfologiaExamen'),
  },
  'espanol-gramatica-sustantivos-test': {
    label: { es: 'Sustantivos', en: 'Nouns', ca: 'Substantius' },
    emoji: '📚', subject: 'lengua',
    path: 'examen/espanol-gramatica-sustantivos-test', page: () => import('../pages/EspanolGramaticaSustantivosExamen'),
  },
  'espanol-gramatica-verbos-test': {
    label: { es: 'Verbos', en: 'Verbs', ca: 'Verbs' },
    emoji: '🏃', subject: 'lengua',
    path: 'examen/espanol-gramatica-verbos-test', page: () => import('../pages/EspanolGramaticaVerbosExamen'),
  },
  'espanol-gramatica-sintaxis-test': {
    label: { es: 'Sintaxis', en: 'Syntax', ca: 'Sintaxi' },
    emoji: '🔬', subject: 'lengua',
    path: 'examen/espanol-gramatica-sintaxis-test', page: () => import('../pages/EspanolGramaticaSintaxisExamen'),
  },
  'espanol-gramatica-adjetivos-test': {
    label: { es: 'Adjetivos', en: 'Adjectives', ca: 'Adjectius' },
    emoji: '🎨', subject: 'lengua',
    path: 'examen/espanol-gramatica-adjetivos-test', page: () => import('../pages/EspanolGramaticaAdjetivosExamen'),
  },
  'espanol-gramatica-determinantes-test': {
    label: { es: 'Determinantes', en: 'Determiners', ca: 'Determinants' },
    emoji: '🔖', subject: 'lengua',
    path: 'examen/espanol-gramatica-determinantes-test', page: () => import('../pages/EspanolGramaticaDeterminantesExamen'),
  },
  'espanol-gramatica-pronombres-test': {
    label: { es: 'Pronombres', en: 'Pronouns', ca: 'Pronoms' },
    emoji: '🙋', subject: 'lengua',
    path: 'examen/espanol-gramatica-pronombres-test', page: () => import('../pages/EspanolGramaticaPronombresExamen'),
  },
  'espanol-gramatica-adverbios-test': {
    label: { es: 'Adverbios', en: 'Adverbs', ca: 'Adverbis' },
    emoji: '⏱️', subject: 'lengua',
    path: 'examen/espanol-gramatica-adverbios-test', page: () => import('../pages/EspanolGramaticaAdverbiosExamen'),
  },
  'espanol-gramatica-nexos-test': {
    label: { es: 'Preposiciones y Conjunciones', en: 'Prepositions & Conjunctions', ca: 'Preposicions i Conjuncions' },
    emoji: '🔗', subject: 'lengua',
    path: 'examen/espanol-gramatica-nexos-test', page: () => import('../pages/EspanolGramaticaNexosExamen'),
  },
  'espanol-gramatica-morfologia-test': {
    label: { es: 'Género y Número', en: 'Gender & Number', ca: 'Gènere i Nombre' },
    emoji: '♀️', subject: 'lengua',
    path: 'examen/espanol-gramatica-morfologia-test', page: () => import('../pages/EspanolGramaticaMorfologiaExamen'),
  },
  'espanol-ortografia-acentuacion-test': {
    label: { es: 'Acentuación', en: 'Accentuation', ca: 'Accentuació' },
    emoji: '✍️', subject: 'lengua',
    path: 'examen/espanol-ortografia-acentuacion-test', page: () => import('../pages/EspanolOrtografiaAcentuacionExamen'),
  },
  'espanol-ortografia-bv-test': {
    label: { es: 'B y V', en: 'B and V', ca: 'B i V' },
    emoji: '🔤', subject: 'lengua',
    path: 'examen/espanol-ortografia-bv-test', page: () => import('../pages/EspanolOrtografiaBVExamen'),
  },
  'espanol-ortografia-letras-test': {
    label: { es: 'H, LL/Y y C/Z', en: 'H, LL/Y and C/Z', ca: 'H, LL/Y i C/Z' },
    emoji: '✍️', subject: 'lengua',
    path: 'examen/espanol-ortografia-letras-test', page: () => import('../pages/EspanolOrtografiaLetrasExamen'),
  },
  'espanol-ortografia-gj-test': {
    label: { es: 'G y J', en: 'G and J', ca: 'G i J' },
    emoji: '🔡', subject: 'lengua',
    path: 'examen/espanol-ortografia-gj-test', page: () => import('../pages/EspanolOrtografiaGJExamen'),
  },
  'espanol-ortografia-puntuacion-test': {
    label: { es: 'Puntuación', en: 'Punctuation', ca: 'Puntuació' },
    emoji: '❓', subject: 'lengua',
    path: 'examen/espanol-ortografia-puntuacion-test', page: () => import('../pages/EspanolOrtografiaPuntuacionExamen'),
  },
  // Examen de Corrige el Texto con textos en castellano. La versión inglesa va
  // en Inglés (corrige-el-texto-en-test): mismo juego, otra materia.
  'corrige-el-texto-test': {
    label: { es: 'Corrige el Texto (castellano)', en: 'Spot the Mistakes (Spanish)', ca: 'Corregeix el Text (castellà)' },
    emoji: '🔍', subject: 'lengua',
    path: 'examen/corrige-el-texto-test', page: () => import('../pages/CorrigeElTextoExamen'),
  },
  'espanol-literatura-test': {
    label: { es: 'Literatura', en: 'Literature', ca: 'Literatura' },
    emoji: '🖋️', subject: 'lengua',
    path: 'examen/espanol-literatura-test', page: () => import('../pages/EspanolLiteraturaExamen'),
  },
  'la-biblioteca-test': {
    label: { es: 'La Biblioteca (con el juego)', en: 'La Biblioteca (with the game)', ca: 'La Biblioteca (amb el joc)' },
    emoji: '📚', subject: 'lengua',
    path: 'examen/la-biblioteca-test', page: () => import('../pages/LaBibliotecaExamen'),
  },
  'detective-textos-test': {
    label: { es: 'Detective de Textos (con el juego)', en: 'Detective de Textos (with the game)', ca: 'Detective de Textos (amb el joc)' },
    emoji: '📑', subject: 'lengua',
    path: 'examen/detective-textos-test', page: () => import('../pages/DetectiveTextosExamen'),
  },
  'cazafiguras-test': {
    label: { es: 'Cazafiguras (con el juego)', en: 'Cazafiguras (with the game)', ca: 'Cazafiguras (amb el joc)' },
    emoji: '🎭', subject: 'lengua',
    path: 'examen/cazafiguras-test', page: () => import('../pages/CazafigurasExamen'),
  },
  'coma-a-coma-test': {
    label: { es: 'Coma a Coma (con el juego)', en: 'Coma a Coma (with the game)', ca: 'Coma a Coma (amb el joc)' },
    emoji: '🖋️', subject: 'lengua',
    path: 'examen/coma-a-coma-test', page: () => import('../pages/ComaAComaExamen'),
  },
  'monta-el-verbo-test': {
    label: { es: 'Conjugación verbal: Monta el Verbo (con el juego)', en: 'Spanish conjugation: Monta el Verbo (with the game)', ca: 'Conjugació verbal: Monta el Verbo (amb el joc)' },
    emoji: '🛠️', subject: 'lengua',
    path: 'examen/monta-el-verbo-test', page: () => import('../pages/MontaVerboExamen'),
  },
  'fabrica-palabras-test': {
    label: { es: 'La Fábrica de Palabras (con el juego)', en: 'The Word Factory (with the game)', ca: 'La Fàbrica de Paraules (amb el joc)' },
    emoji: '🏭', subject: 'lengua',
    path: 'examen/fabrica-palabras-test', page: () => import('../pages/FabricaPalabrasExamen'),
  },
  'que-letra-test': {
    label: { es: '¿Qué Letra Va? (con el juego)', en: 'Which Letter? (with the game)', ca: 'Quina Lletra Va? (amb el joc)' },
    emoji: '🔠', subject: 'lengua',
    path: 'examen/que-letra-test', page: () => import('../pages/QueLetraExamen'),
  },
  'mide-el-verso-test': {
    label: { es: 'Mide el verso (con el juego)', en: 'Measure the Verse (with the game)', ca: 'Mesura el vers (amb el joc)' },
    emoji: '✒️', subject: 'lengua',
    path: 'examen/mide-el-verso-test', page: () => import('../pages/MideElVersoExamen'),
  },
  'espanol-figuras-test': {
    label: { es: 'Figuras Literarias', en: 'Figures of Speech', ca: 'Figures Literàries' },
    emoji: '🎭', subject: 'lengua',
    path: 'examen/espanol-figuras-test', page: () => import('../pages/EspanolFigurasExamen'),
  },
  'potencias': {
    label: { es: 'Potencias y Notación Científica', en: 'Powers and Scientific Notation', ca: 'Potències i Notació Científica' },
    emoji: '🚀', subject: 'matematicas',
    path: 'examen/potencias', page: () => import('../pages/PotenciasExamen'),
  },
  'sucesiones': {
    label: { es: 'Sucesiones y Progresiones', en: 'Sequences and Progressions', ca: 'Successions i Progressions' },
    emoji: '🔢', subject: 'matematicas',
    path: 'examen/sucesiones', page: () => import('../pages/SucesionesExamen'),
  },
  'trigonometria': {
    label: { es: 'Trigonometría', en: 'Trigonometry', ca: 'Trigonometria' },
    emoji: '📐', subject: 'matematicas',
    path: 'examen/trigonometria', page: () => import('../pages/TrigonometriaExamen'),
  },
  'numeros-decimales-test': {
    label: { es: 'Números decimales', en: 'Decimals', ca: 'Nombres decimals' },
    emoji: '🔢', subject: 'matematicas',
    path: 'examen/numeros-decimales-test', page: () => import('../pages/NumerosDecimalesExamen'),
  },
  'divisibilidad': {
    label: { es: 'Divisibilidad', en: 'Divisibility', ca: 'Divisibilitat' },
    emoji: '🌳', subject: 'matematicas',
    path: 'examen/divisibilidad', page: () => import('../pages/DivisibilidadExamen'),
  },
  'movimiento': {
    label: { es: 'El Movimiento', en: 'Motion', ca: 'El Moviment' },
    emoji: '🏎️', subject: 'fisica',
    path: 'examen/movimiento', page: () => import('../pages/MovimientoExamen'),
  },
  'maquinas': {
    label: { es: 'Máquinas y Mecanismos', en: 'Machines and Mechanisms', ca: 'Màquines i Mecanismes' },
    emoji: '⚙️', subject: 'fisica',
    path: 'examen/maquinas', page: () => import('../pages/MaquinasExamen'),
  },
  'geografia-constitucion-test': {
    label: { es: 'La Constitución y el Estado', en: 'The Constitution and the State', ca: 'La Constitució i l’Estat' },
    emoji: '📜', subject: 'geografia',
    path: 'examen/geografia-constitucion-test', page: () => import('../pages/ConstitucionExamen'),
  },
  'geografia-representacion-test': {
    label: { es: 'La representación de la Tierra', en: 'Representing the Earth', ca: 'La representació de la Terra' },
    emoji: '🧭', subject: 'geografia',
    path: 'examen/geografia-representacion-test', page: () => import('../pages/RepresentacionTierraExamen'),
  },
  'geografia-ue-test': {
    label: { es: 'La Unión Europea', en: 'The European Union', ca: 'La Unió Europea' },
    emoji: '⭐', subject: 'geografia',
    path: 'examen/geografia-ue-test', page: () => import('../pages/UnionEuropeaExamen'),
  },
  'la-galeria-test': {
    label: { es: 'La Galería (con el juego)', en: 'The Gallery (with the game)', ca: 'La Galeria (amb el joc)' },
    emoji: '🖼️', subject: 'arte',
    path: 'examen/la-galeria-test', page: () => import('../pages/LaGaleriaExamen'),
  },
  'que-estilo-test': {
    label: { es: '¿Qué estilo es? (con el juego)', en: 'What Style Is It? (with the game)', ca: 'Quin estil és? (amb el joc)' },
    emoji: '⛪', subject: 'arte',
    path: 'examen/que-estilo-test', page: () => import('../pages/QueEstiloExamen'),
  },
  'filosofia-antigua': {
    label: { es: 'Filosofía antigua y medieval', en: 'Ancient and Medieval Philosophy', ca: 'Filosofia antiga i medieval' },
    emoji: '🏛️', subject: 'filosofia',
    path: 'examen/filosofia-antigua', page: () => import('../pages/FilosofiaAntiguaExamen'),
  },
  'tabla-verdad-test': {
    label: { es: 'Tabla de Verdad (con el juego)', en: 'Truth Table (with the game)', ca: 'Taula de Veritat (amb el joc)' },
    emoji: '🧠', subject: 'filosofia',
    path: 'examen/tabla-verdad-test', page: () => import('../pages/TablaVerdadExamen'),
  },
  'quien-lo-penso-antigua-test': {
    label: { es: '¿Quién lo Pensó? (Antigüedad)', en: 'Who Thought It? (Antiquity)', ca: 'Qui ho va Pensar? (Antiguitat)' },
    emoji: '🦉', subject: 'filosofia',
    path: 'examen/quien-lo-penso-antigua-test', page: () => import('../pages/QuienLoPensoAntiguaExamen'),
  },
  'quien-lo-penso-moderna-test': {
    label: { es: '¿Quién lo Pensó? (Modernidad)', en: 'Who Thought It? (Modern era)', ca: 'Qui ho va Pensar? (Modernitat)' },
    emoji: '🦉', subject: 'filosofia',
    path: 'examen/quien-lo-penso-moderna-test', page: () => import('../pages/QuienLoPensoModernaExamen'),
  },
  'filosofia-moderna': {
    label: { es: 'Filosofía moderna y contemporánea', en: 'Modern and Contemporary Philosophy', ca: 'Filosofia moderna i contemporània' },
    emoji: '💭', subject: 'filosofia',
    path: 'examen/filosofia-moderna', page: () => import('../pages/FilosofiaModernaExamen'),
  },
  'arte-arquitectura': {
    label: { es: 'Historia del Arte: Arquitectura', en: 'Art History: Architecture', ca: 'Història de l’Art: Arquitectura' },
    emoji: '🏰', subject: 'arte',
    path: 'examen/arte-arquitectura', page: () => import('../pages/ArteArquitecturaExamen'),
  },
  'arte-pintura': {
    label: { es: 'Historia del Arte: Pintura', en: 'Art History: Painting', ca: 'Història de l’Art: Pintura' },
    emoji: '🖼️', subject: 'arte',
    path: 'examen/arte-pintura', page: () => import('../pages/ArtePinturaExamen'),
  },
  'musica-instrumentos-test': {
    label: { es: 'Los Instrumentos', en: 'Musical Instruments', ca: 'Els Instruments' },
    emoji: '🎻', subject: 'musica',
    path: 'examen/musica-instrumentos-test', page: () => import('../pages/MusicaInstrumentosExamen'),
  },
  'espanol-textos-test': {
    label: { es: 'Los Textos', en: 'Types of Text', ca: 'Els Textos' },
    emoji: '📝', subject: 'lengua',
    path: 'examen/espanol-textos-test', page: () => import('../pages/EspanolTextosExamen'),
  },

  // ── Inglés ─────────────────────────────────────────────────────────────────
  'ingles': {
    // Examen retirado (sin ruta): etiqueta para stats antiguas
    label: { es: 'English Grammar', en: 'English Grammar', ca: 'English Grammar' },
    emoji: '🇬🇧', subject: 'ingles', retired: true,
  },
  // La Pieza que Falta por tema: la otra forma de examinarse de la misma
  // gramática — montando la respuesta en vez de elegirla entre cuatro. Cada
  // tema guarda sus propias stats, de ahí un examen por tema y no uno solo.
  'ingles-piezas-present-simple-test': {
    label: { es: 'Present Simple (montar la frase)', en: 'Present Simple (build the sentence)', ca: 'Present Simple (muntar la frase)' },
    emoji: '🧩', subject: 'ingles',
    path: 'examen/ingles-piezas-present-simple-test', page: () => import('../pages/InglesPiezasPresentSimpleExamen'),
  },
  'ingles-piezas-past-simple-test': {
    label: { es: 'Past Simple (montar la frase)', en: 'Past Simple (build the sentence)', ca: 'Past Simple (muntar la frase)' },
    emoji: '🧩', subject: 'ingles',
    path: 'examen/ingles-piezas-past-simple-test', page: () => import('../pages/InglesPiezasPastSimpleExamen'),
  },
  'ingles-piezas-present-perfect-test': {
    label: { es: 'Present Perfect (montar la frase)', en: 'Present Perfect (build the sentence)', ca: 'Present Perfect (muntar la frase)' },
    emoji: '🧩', subject: 'ingles',
    path: 'examen/ingles-piezas-present-perfect-test', page: () => import('../pages/InglesPiezasPresentPerfectExamen'),
  },
  'ingles-piezas-articles-test': {
    label: { es: 'Articles (montar la frase)', en: 'Articles (build the sentence)', ca: 'Articles (muntar la frase)' },
    emoji: '🧩', subject: 'ingles',
    path: 'examen/ingles-piezas-articles-test', page: () => import('../pages/InglesPiezasArticlesExamen'),
  },
  'ingles-piezas-passive-test': {
    label: { es: 'Passive Voice (montar la frase)', en: 'Passive Voice (build the sentence)', ca: 'Passive Voice (muntar la frase)' },
    emoji: '🧩', subject: 'ingles',
    path: 'examen/ingles-piezas-passive-test', page: () => import('../pages/InglesPiezasPassiveExamen'),
  },
  'ingles-piezas-conditionals-test': {
    label: { es: 'Conditionals (montar la frase)', en: 'Conditionals (build the sentence)', ca: 'Conditionals (muntar la frase)' },
    emoji: '🧩', subject: 'ingles',
    path: 'examen/ingles-piezas-conditionals-test', page: () => import('../pages/InglesPiezasConditionalsExamen'),
  },
  'ingles-piezas-modals-test': {
    label: { es: 'Modal Verbs (montar la frase)', en: 'Modal Verbs (build the sentence)', ca: 'Modal Verbs (muntar la frase)' },
    emoji: '🧩', subject: 'ingles',
    path: 'examen/ingles-piezas-modals-test', page: () => import('../pages/InglesPiezasModalsExamen'),
  },
  // Los dos que salen de Cambio de Estado: el juego se quedó con UNA mecánica
  // (decir el estado) y el vocabulario de los cambios pasó a examen propio.
  'cambio-estado-test': {
    label: { es: 'Estados de la materia (con el juego)', en: 'States of matter (with the game)', ca: 'Estats de la matèria (amb el joc)' },
    emoji: '🌡️', subject: 'quimica',
    path: 'examen/cambio-estado-test', page: () => import('../pages/CambioEstadoExamen'),
  },
  'nombres-cambio-test': {
    label: { es: 'Los nombres de los cambios de estado', en: 'Naming the changes of state', ca: "Els noms dels canvis d'estat" },
    emoji: '💨', subject: 'quimica',
    path: 'examen/nombres-cambio-test', page: () => import('../pages/NombresCambioExamen'),
  },
  'ingles-grammar-present-simple-test': {
    label: { es: 'Present Simple', en: 'Present Simple', ca: 'Present Simple' },
    emoji: '✅', subject: 'ingles',
    path: 'examen/ingles-grammar-present-simple-test', page: () => import('../pages/InglesGrammarPresentSimpleExamen'),
  },
  'ingles-grammar-past-simple-test': {
    label: { es: 'Past Simple', en: 'Past Simple', ca: 'Past Simple' },
    emoji: '⏪', subject: 'ingles',
    path: 'examen/ingles-grammar-past-simple-test', page: () => import('../pages/InglesGrammarPastSimpleExamen'),
  },
  'ingles-grammar-present-perfect-test': {
    label: { es: 'Present Perfect', en: 'Present Perfect', ca: 'Present Perfect' },
    emoji: '🔗', subject: 'ingles',
    path: 'examen/ingles-grammar-present-perfect-test', page: () => import('../pages/InglesGrammarPresentPerfectExamen'),
  },
  'ingles-grammar-articles-test': {
    label: { es: 'Articles', en: 'Articles', ca: 'Articles' },
    emoji: '📖', subject: 'ingles',
    path: 'examen/ingles-grammar-articles-test', page: () => import('../pages/InglesGrammarArticlesExamen'),
  },
  'ingles-grammar-conditionals-test': {
    label: { es: 'Conditionals & Wishes', en: 'Conditionals & Wishes', ca: 'Conditionals & Wishes' },
    emoji: '🔀', subject: 'ingles',
    path: 'examen/ingles-grammar-conditionals-test', page: () => import('../pages/InglesGrammarConditionalsExamen'),
  },
  'ingles-grammar-modals-test': {
    label: { es: 'Modal Verbs', en: 'Modal Verbs', ca: 'Modal Verbs' },
    emoji: '🔑', subject: 'ingles',
    path: 'examen/ingles-grammar-modals-test', page: () => import('../pages/InglesGrammarModalsExamen'),
  },
  // Los básicos de Primaria y 1.º-2.º ESO: una página para los cinco
  // (bancos en inglesBasicoExamenes.js, una página fina por tema), un id por tema para que cada uno guarde sus stats.
  'ingles-grammar-present-continuous-test': {
    label: { es: 'Present Continuous', en: 'Present Continuous', ca: 'Present Continuous' },
    emoji: '⏳', subject: 'ingles',
    path: 'examen/ingles-grammar-present-continuous-test', page: () => import('../pages/InglesPresentContinuousExamen'),
  },
  'ingles-grammar-have-got-test': {
    label: { es: 'Have got', en: 'Have got', ca: 'Have got' },
    emoji: '🎒', subject: 'ingles',
    path: 'examen/ingles-grammar-have-got-test', page: () => import('../pages/InglesHaveGotExamen'),
  },
  'ingles-grammar-there-is-there-are-test': {
    label: { es: 'There is / There are', en: 'There is / There are', ca: 'There is / There are' },
    emoji: '📍', subject: 'ingles',
    path: 'examen/ingles-grammar-there-is-there-are-test', page: () => import('../pages/InglesThereIsExamen'),
  },
  'ingles-grammar-possessives-test': {
    label: { es: 'Possessives (my, mine, ’s)', en: 'Possessives (my, mine, ’s)', ca: 'Possessives (my, mine, ’s)' },
    emoji: '🙋', subject: 'ingles',
    path: 'examen/ingles-grammar-possessives-test', page: () => import('../pages/InglesPossessivesExamen'),
  },
  'ingles-grammar-can-test': {
    label: { es: 'Can / Can’t', en: 'Can / Can’t', ca: 'Can / Can’t' },
    emoji: '💪', subject: 'ingles',
    path: 'examen/ingles-grammar-can-test', page: () => import('../pages/InglesCanExamen'),
  },
  'ingles-grammar-passive-test': {
    label: { es: 'Passive Voice', en: 'Passive Voice', ca: 'Passive Voice' },
    emoji: '🔄', subject: 'ingles',
    path: 'examen/ingles-grammar-passive-test', page: () => import('../pages/InglesGrammarPassiveExamen'),
  },
  'ingles-grammar-nouns-test': {
    label: { es: 'Nouns', en: 'Nouns', ca: 'Nouns' },
    emoji: '📚', subject: 'ingles',
    path: 'examen/ingles-grammar-nouns-test', page: () => import('../pages/InglesGrammarNounsExamen'),
  },
  'ingles-grammar-verbs-test': {
    label: { es: 'Verbs', en: 'Verbs', ca: 'Verbs' },
    emoji: '🏃', subject: 'ingles',
    path: 'examen/ingles-grammar-verbs-test', page: () => import('../pages/InglesGrammarVerbsExamen'),
  },
  'ingles-grammar-adjectives-test': {
    label: { es: 'Adjectives', en: 'Adjectives', ca: 'Adjectives' },
    emoji: '🎨', subject: 'ingles',
    path: 'examen/ingles-grammar-adjectives-test', page: () => import('../pages/InglesGrammarAdjectivesExamen'),
  },
  'ingles-grammar-adverbs-test': {
    label: { es: 'Adverbs', en: 'Adverbs', ca: 'Adverbs' },
    emoji: '⏱️', subject: 'ingles',
    path: 'examen/ingles-grammar-adverbs-test', page: () => import('../pages/InglesGrammarAdverbsExamen'),
  },
  'ingles-grammar-pronouns-test': {
    label: { es: 'Pronouns', en: 'Pronouns', ca: 'Pronouns' },
    emoji: '🙋', subject: 'ingles',
    path: 'examen/ingles-grammar-pronouns-test', page: () => import('../pages/InglesGrammarPronounsExamen'),
  },
  'ingles-grammar-connectors-test': {
    label: { es: 'Prepositions & Conjunctions', en: 'Prepositions & Conjunctions', ca: 'Prepositions & Conjunctions' },
    emoji: '🔗', subject: 'ingles',
    path: 'examen/ingles-grammar-connectors-test', page: () => import('../pages/InglesGrammarConnectorsExamen'),
  },
  'que-ves-test': {
    label: { es: 'Look and Write: ¿Qué Ves? (con el juego)', en: 'Look and Write: What Can You See? (with the game)', ca: 'Look and Write: Què Hi Veus? (amb el joc)' },
    emoji: '👀', subject: 'ingles',
    path: 'examen/que-ves-test', page: () => import('../pages/QueVesExamen'),
  },
  'ordena-frase-test': {
    label: { es: 'Ordena la Frase', en: 'Word Order', ca: 'Ordena la Frase' },
    emoji: '🔤', subject: 'ingles',
    path: 'examen/ordena-frase-test', page: () => import('../pages/OrdenaFraseExamen'),
  },
  'corrige-el-texto-en-test': {
    label: { es: 'Corrige el Texto (inglés)', en: 'Spot the Mistakes (English)', ca: 'Corregeix el Text (anglès)' },
    emoji: '🔍', subject: 'ingles',
    path: 'examen/corrige-el-texto-en-test', page: () => import('../pages/CorrigeElTextoExamenEn'),
  },
  'ingles-pos-nouns-test': {
    label: { es: 'Nouns (spot them)', en: 'Nouns (spot them)', ca: 'Nouns (spot them)' },
    emoji: '🧐', subject: 'ingles',
    path: 'examen/ingles-pos-nouns-test', page: () => import('../pages/InglesNounsExamen'),
  },
  'ingles-pos-verbs-test': {
    label: { es: 'Verbs (spot them)', en: 'Verbs (spot them)', ca: 'Verbs (spot them)' },
    emoji: '🧐', subject: 'ingles',
    path: 'examen/ingles-pos-verbs-test', page: () => import('../pages/InglesVerbsExamen'),
  },
  'ingles-pos-adjectives-test': {
    label: { es: 'Adjectives (spot them)', en: 'Adjectives (spot them)', ca: 'Adjectives (spot them)' },
    emoji: '🧐', subject: 'ingles',
    path: 'examen/ingles-pos-adjectives-test', page: () => import('../pages/InglesAdjectivesExamen'),
  },
  'ingles-pos-adverbs-test': {
    label: { es: 'Adverbs (spot them)', en: 'Adverbs (spot them)', ca: 'Adverbs (spot them)' },
    emoji: '🧐', subject: 'ingles',
    path: 'examen/ingles-pos-adverbs-test', page: () => import('../pages/InglesAdverbsExamen'),
  },
  'ingles-pos-pronouns-test': {
    label: { es: 'Pronouns (spot them)', en: 'Pronouns (spot them)', ca: 'Pronouns (spot them)' },
    emoji: '🧐', subject: 'ingles',
    path: 'examen/ingles-pos-pronouns-test', page: () => import('../pages/InglesPronounsExamen'),
  },
  'ingles-pos-connectors-test': {
    label: { es: 'Prepositions & Conjunctions', en: 'Prepositions & Conjunctions', ca: 'Prepositions & Conjunctions' },
    emoji: '🧐', subject: 'ingles',
    path: 'examen/ingles-pos-connectors-test', page: () => import('../pages/InglesConnectorsExamen'),
  },
}

// ── Helpers ──────────────────────────────────────────────────────────────────

export function examLabel(id, lang = 'es') {
  const e = EXAMS[id]
  if (!e) return id
  return e.label[lang] ?? e.label.es
}

// Exámenes de una materia: ids y etiquetas (para el perfil)
export function examsBySubject(subject) {
  return Object.entries(EXAMS)
    .filter(([, e]) => e.subject === subject)
    .map(([id, e]) => ({ id, ...e }))
}

// Exámenes con ruta propia (para generar las <Route> en App.jsx)
export function routableExams() {
  return Object.entries(EXAMS)
    .filter(([, e]) => e.path && e.page)
    .map(([id, e]) => ({ id, path: e.path, page: e.page }))
}

// Ruta absoluta para jugar un examen (registro o hardcodeada en App.jsx),
// o null si está retirado / no tiene página.
export function examRoute(id) {
  const e = EXAMS[id]
  if (!e || e.retired) return null
  if (e.path) return `/${e.path}`
  return e.route ?? null
}

// ── Grupos visuales para desplegables largos (optgroup) ──────────────────────
// Convención: los exámenes de una misma familia comparten prefijo de id.
// Familia nueva = una entrada aquí; los desplegables (ProfesorClase) agrupan
// solos. Los exámenes sin grupo se listan sueltos al principio.
const EXAM_GROUPS = [
  // Sin prefijo compartido (los ids son los mismos que usan Línea del Tiempo
  // / ¿Quién es quién? para category, ver topicCatalog.js): se agrupan por
  // lista explícita en vez de por prefijo.
  { match: id => ['gce', 'wwii', 'roma', 'usa', 'primaria', 'franquismo', 'prehistoria', 'antigua', 'edad-media', 'edad-moderna'].includes(id),
    label: { es: 'Historia (teoría, tipo test)', en: 'History (theory quiz)', ca: 'Història (teoria, tipus test)' } },
  { match: id => id === 'analiza-frases-test' || id.startsWith('frases-'),
    label: { es: 'Analiza la Frase (señalar)', en: 'Sentence Detective (spot them)', ca: 'Analitza la Frase (assenyalar)' } },
  { match: id => id.startsWith('espanol-gramatica-'),
    label: { es: 'Gramática (tipo test)', en: 'Grammar (quiz)', ca: 'Gramàtica (tipus test)' } },
  { match: id => id.startsWith('puzle-mapa-'),
    label: { es: 'Puzle de Mapas (por mapa)', en: 'Map Puzzle (by map)', ca: 'Puzle de Mapes (per mapa)' } },
  { match: id => id.startsWith('estadistico-'),
    label: { es: 'Estadístico Exprés (por medida)', en: 'Quick Statistician (by measure)', ca: 'Estadístic Exprés (per mesura)' } },
  { match: id => id.startsWith('espanol-ortografia-'),
    label: { es: 'Ortografía', en: 'Spelling', ca: 'Ortografia' } },
  { match: id => id.startsWith('ingles-piezas-'),
    label: { es: 'Grammar (montar la frase)', en: 'Grammar (build the sentence)', ca: 'Grammar (muntar la frase)' } },
  { match: id => id.startsWith('ingles-grammar-'),
    label: { es: 'Grammar (tipo test)', en: 'Grammar (quiz)', ca: 'Grammar (tipus test)' } },
  { match: id => id.startsWith('ingles-pos-'),
    label: { es: 'Señalar palabras', en: 'Spot the words', ca: 'Assenyalar paraules' } },
]

// Etiqueta de grupo de un examen, o null si va suelto.
export function examGroupLabel(id, lang = 'es') {
  const g = EXAM_GROUPS.find(g => g.match(id))
  return g ? (g.label[lang] ?? g.label.es) : null
}
