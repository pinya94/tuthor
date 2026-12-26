// ── Meta de las páginas que no la sacan de un registro ──────────────────────
//
// Portadas de sección y páginas sueltas: las que no son un juego, ni un
// examen, ni una ficha, y por tanto no tienen de dónde derivar su título.
//
// Vive en src/ y no en scripts/ para que la puedan importar LAS DOS cosas que
// la necesitan: el prerender del build y las propias páginas, a través de
// <SEOEstatico>. Cuando solo la tenía el script, esas páginas no montaban
// SEOHead y el prerender las capturaba VACÍAS: se quedaba esperando un
// canonical que no iba a llegar nunca, agotaba su presupuesto de 12 s y
// escribía el cascarón con la meta inyectada y sin cuerpo. Eran diecinueve
// URLs, entre ellas todos los hubs de materia.

import { META_LANDINGS_PROFE } from '../data/landingsProfeMeta.js'

export const STATIC_META = {
  // La raíz ES el producto (Home). Entrar sin registro lleva directo a los
  // juegos y al temario. El prerender genera el HTML que ven crawlers y
  // scrapers (sin JS), así que la meta vive aquí.
  //
  // /app ya no es una página: redirige a "/". La venta a familias (con precios)
  // vive en /para-familias.
  '/': {
    es: { title: 'Juegos educativos gratis: aprende jugando', desc: 'Más de 100 juegos educativos gratis para Primaria, ESO y Bachillerato: matemáticas, lengua, inglés, ciencias, historia y más. Entra y juega, sin registrarte.' },
    en: { title: 'Free educational games: learn by playing', desc: 'Over 100 free educational games for primary and secondary school: maths, English, science, history and more. Just open one and play, no sign-up.' },
    ca: { title: 'Jocs educatius gratis: aprèn jugant', desc: 'Més de 100 jocs educatius gratis per a Primària, ESO i Batxillerat: matemàtiques, llengua, anglès, ciències, història i més. Entra i juga, sense registrar-te.' },
  },
  '/para-familias': {
    es: { title: 'Tuthor para familias: cómo funciona y planes', desc: 'Cómo Tuthor ayuda a tu hijo cuando en clase van rápido o se aburre: la misma clase explicada de varias formas, con juegos y exámenes. Qué es gratis y qué incluye el plan.' },
    en: { title: 'Tuthor for families: how it works and plans', desc: 'How Tuthor helps your child when class goes too fast or gets boring: the same lesson explained in several ways, with games and exams. What is free and what the plan includes.' },
  },
  // Sin "gratis" desde el muro de pago: los temarios y las fichas siguen
  // abiertos, pero jugar y examinarse va con la suscripción, y estas dos
  // páginas son la puerta a ambos.
  '/estudiar': {
    es: { title: 'Estudiar por materias', desc: 'Elige materia y repasa con juegos y exámenes tipo test: historia, matemáticas, geografía, ciencias e idiomas. Temario abierto para todos.' },
    en: { title: 'Study by subject', desc: 'Pick a subject and revise with games and quizzes: history, maths, geography, science and languages. Study notes open to everyone.' },
  },
  '/juegos': {
    es: { title: 'Juegos educativos por materia', desc: 'Aprende jugando: juegos educativos de matemáticas, ciencias, historia, geografía, lengua e inglés para Primaria, ESO y Bachillerato. Cada tema, visual y desde varios ángulos.' },
    en: { title: 'Educational games by subject', desc: 'Learn by playing: educational games for maths, science, history, geography, languages and English, from primary to sixth form. Every topic, visual and from several angles.' },
  },
  // El índice completo del producto. Sin cifras en la meta a propósito: la
  // página las calcula de los registros (lib/temario.js) y aquí no hay forma
  // de mantenerlas sincronizadas, que es exactamente cómo la landing acabó
  // anunciando "34 juegos y 110 exámenes" cuando ya eran 38 y 137.
  '/temario': {
    es: { title: 'Temario completo: materias, temas y exámenes', desc: 'El índice completo de Tuthor: todas las materias, sus temas y las actividades de cada uno, de Primaria a Bachillerato. Juegos y exámenes tipo test, gratis y sin registro.' },
    en: { title: 'Full syllabus: subjects, topics and quizzes', desc: 'The complete index of Tuthor: every subject, its topics and the activities in each one, from primary to sixth form. Games and quizzes, free and with no sign-up.' },
  },
  '/estudiar/historia': {
    es: { title: 'Historia — temas y exámenes', desc: 'Repasa historia con juegos: Guerra Civil, Segunda Guerra Mundial, Roma, líneas temporales y personajes. Exámenes tipo test con nota.' },
    en: { title: 'History — topics and exams', desc: 'Revise history with games: Spanish Civil War, WWII, Ancient Rome, timelines and famous figures. Multiple-choice exams with grades.' },
    ca: { title: 'Història — temes i exàmens', desc: 'Repassa història amb jocs: Guerra Civil, Segona Guerra Mundial, Roma, línies del temps i personatges. Exàmens tipus test amb nota.' },
  },
  '/estudiar/matematicas': {
    es: { title: 'Matemáticas — práctica y exámenes', desc: 'Cálculo mental, fracciones, álgebra, geometría, estadística y funciones. Practica en modo libre o ponte a prueba con exámenes con nota.' },
    en: { title: 'Maths — practice and exams', desc: 'Mental arithmetic, fractions, algebra, geometry, statistics and functions. Practise freely or test yourself with graded exams.' },
    ca: { title: 'Matemàtiques — pràctica i exàmens', desc: 'Càlcul mental, fraccions, àlgebra, geometria, estadística i funcions. Practica en mode lliure o posa’t a prova amb exàmens amb nota.' },
  },
  '/estudiar/geografia': {
    es: { title: 'Geografía — mapas y exámenes', desc: 'Aprende países, capitales y banderas de todos los continentes con mapas interactivos y exámenes tipo test. España y EE. UU. incluidos.' },
    en: { title: 'Geography — maps and exams', desc: 'Learn countries, capitals and flags of every continent with interactive maps and quizzes. Spain and USA maps included.' },
    ca: { title: 'Geografia — mapes i exàmens', desc: 'Aprèn països, capitals i banderes de tots els continents amb mapes interactius i exàmens tipus test. Amb mapes d’Espanya i dels EUA.' },
  },
  '/estudiar/quimica': {
    es: { title: 'Química — temas y exámenes', desc: 'Tabla periódica, estados de la materia, mezclas, ácidos y átomos. Teoría breve y exámenes tipo test por nivel: Primaria, ESO y Bachillerato.' },
    en: { title: 'Chemistry — topics and exams', desc: 'Periodic table, states of matter, mixtures, acids and atoms. Short theory and level-based quizzes for primary and secondary school.' },
    ca: { title: 'Química — temes i exàmens', desc: 'Taula periòdica, estats de la matèria, mescles, àcids i àtoms. Teoria breu i exàmens tipus test per nivell: Primària, ESO i Batxillerat.' },
  },
  '/estudiar/fisica': {
    es: { title: 'Física — temas y exámenes', desc: 'Fuerzas y movimiento, energía, electricidad, ondas y luz. Teoría breve y exámenes tipo test por nivel: Primaria, ESO y Bachillerato.' },
    en: { title: 'Physics — topics and exams', desc: 'Forces and motion, energy, electricity, waves and light. Short theory and level-based quizzes for primary and secondary school.' },
    ca: { title: 'Física — temes i exàmens', desc: 'Forces i moviment, energia, electricitat, ones i llum. Teoria breu i exàmens tipus test per nivell: Primària, ESO i Batxillerat.' },
  },
  '/estudiar/biologia': {
    es: { title: 'Biología — temas y exámenes', desc: 'La célula, cuerpo humano, seres vivos, ecosistemas, genética y nutrición. Teoría breve y exámenes tipo test por nivel.' },
    en: { title: 'Biology — topics and exams', desc: 'The cell, human body, living things, ecosystems, genetics and nutrition. Short theory and level-based quizzes for school.' },
    ca: { title: 'Biologia — temes i exàmens', desc: 'La cèl·lula, el cos humà, els éssers vius, els ecosistemes, la genètica i la nutrició. Teoria breu i exàmens tipus test per nivell.' },
  },
  '/estudiar/geologia': {
    es: { title: 'Geología y el Universo — temas y exámenes', desc: 'Rocas y minerales y el sistema solar. Teoría breve, juegos y exámenes tipo test por nivel: Primaria, ESO y Bachillerato.' },
    en: { title: 'Geology & the Universe — topics and exams', desc: 'Rocks and minerals and the solar system. Short theory, games and level-based quizzes for primary and secondary school.' },
    ca: { title: 'Geologia i l’Univers — temes i exàmens', desc: 'Roques i minerals i el sistema solar. Teoria breu, jocs i exàmens tipus test per nivell: Primària, ESO i Batxillerat.' },
  },
  '/estudiar/economia': {
    es: { title: 'Economía — Finanzas Personales', desc: 'Inflación, interés compuesto, deuda y señales de estafa. Repasa con el examen tipo test o vive una vida entera en el simulador Spicy.' },
    en: { title: 'Economics — Personal Finance', desc: 'Inflation, compound interest, debt and scam signals. Revise with the quiz or live a whole life in the Spicy simulator.' },
    ca: { title: 'Economia — finances personals i mercat', desc: 'Inflació, interès compost, deute i senyals d’estafa. Repassa amb l’examen tipus test o viu una vida sencera al simulador Spicy.' },
  },
  '/estudiar/musica': {
    es: { title: 'Música — teoría y exámenes', desc: 'Lectura de partituras y ritmo. Teoría breve y exámenes interactivos con piano virtual, para Primaria, ESO y Bachillerato.' },
    en: { title: 'Music — theory and exams', desc: 'Sheet music reading and rhythm. Short theory and interactive exams with a virtual piano, for primary and secondary school.' },
    ca: { title: 'Música — teoria i exàmens', desc: 'Lectura de partitures i ritme. Teoria breu i exàmens interactius amb piano virtual, per a Primària, ESO i Batxillerat.' },
  },
  '/estudiar/filosofia': {
    es: { title: 'Filosofía — historia de la filosofía para la PAU', desc: 'De los presocráticos a Platón y Aristóteles, y de Descartes a Kant, Marx, Nietzsche y Ortega. Exámenes tipo test explicados para ESO y Bachillerato.' },
    en: { title: 'Philosophy — history of philosophy revision', desc: 'From the Presocratics to Plato and Aristotle, and from Descartes to Kant, Marx, Nietzsche and Ortega. Explained quizzes for secondary school.' },
    ca: { title: 'Filosofia — història de la filosofia per a la PAU', desc: 'Dels presocràtics a Plató i Aristòtil, i de Descartes a Kant, Marx, Nietzsche i Ortega. Exàmens tipus test explicats per a ESO i Batxillerat.' },
  },
  '/estudiar/arte': {
    es: { title: 'Historia del Arte — arquitectura y pintura', desc: 'Los estilos de la arquitectura, de Grecia a Gaudí, y los grandes pintores, de Giotto a Picasso. Exámenes explicados y un juego con edificios dibujados.' },
    en: { title: 'Art History — architecture and painting', desc: 'Architectural styles from Greece to Gaudí and the great painters from Giotto to Picasso. Explained quizzes and a game with drawn buildings.' },
    ca: { title: 'Història de l’Art — arquitectura i pintura', desc: 'Els estils de l’arquitectura, de Grècia a Gaudí, i els grans pintors, de Giotto a Picasso. Exàmens explicats i un joc amb edificis dibuixats.' },
  },
  '/estudiar/vida-practica': {
    es: { title: 'Primeros Auxilios — teoría y práctica', desc: 'Practica primeros auxilios tema a tema: atragantamiento, quemaduras, desmayo, cortes y picaduras. Ordena los pasos y toma las decisiones correctas.' },
    en: { title: 'First Aid — theory and practice', desc: 'Practice first aid topic by topic: choking, burns, fainting, cuts and stings. Order the steps and make the right calls.' },
    ca: { title: 'Primers Auxilis — teoria i pràctica', desc: 'Practica primers auxilis tema a tema: ennuegament, cremades, desmai, talls i picades. Ordena els passos i pren les decisions correctes.' },
  },
  '/estudiar/idiomas': {
    es: { title: 'Idiomas — español e inglés', desc: 'Gramática y ortografía del español, grammar del inglés. Teoría breve con ejemplos y exámenes tipo test con explicación en cada respuesta.' },
    en: { title: 'Languages — Spanish and English', desc: 'Spanish grammar and spelling, English grammar. Short theory with examples and quizzes with an explanation for every answer.' },
    ca: { title: 'Idiomes — castellà i anglès', desc: 'Gramàtica i ortografia del castellà i gramàtica de l’anglès. Teoria breu amb exemples i exàmens tipus test amb explicació a cada resposta.' },
  },
  '/estudiar/idiomas/espanol': {
    es: { title: 'Lengua Española — gramática y ortografía', desc: 'Sustantivos, verbos, sintaxis, acentuación y ortografía. Teoría con ejemplos y exámenes tipo test para Primaria y ESO.' },
    en: { title: 'Spanish — grammar and spelling', desc: 'Nouns, verbs, syntax, accents and spelling. Theory with examples and multiple-choice tests for primary and secondary school.' },
    ca: { title: 'Llengua castellana — gramàtica i ortografia', desc: 'Substantius, verbs, sintaxi, accentuació i ortografia del castellà. Teoria amb exemples i exàmens tipus test per a Primària i ESO.' },
  },
  '/estudiar/idiomas/espanol/gramatica': {
    es: { title: 'Gramática española — teoría y exámenes', desc: 'Sustantivos, verbos y sintaxis con teoría breve, ejemplos y exámenes tipo test con explicación. Para Primaria y ESO.' },
    en: { title: 'Spanish grammar — theory and tests', desc: 'Nouns, verbs and syntax with short theory, examples and multiple-choice tests with explanations. For primary and secondary levels.' },
    ca: { title: 'Gramàtica castellana — teoria i exàmens', desc: 'Substantius, verbs i sintaxi amb teoria breu, exemples i exàmens tipus test amb explicació. Per a Primària i ESO.' },
  },
  '/estudiar/idiomas/espanol/ortografia': {
    es: { title: 'Ortografía española — teoría y exámenes', desc: 'Acentuación, B y V, y las reglas de ortografía que más caen en examen. Teoría breve y tests con explicación en cada respuesta.' },
    en: { title: 'Spanish spelling — theory and tests', desc: 'Accents, B vs V and the spelling rules that matter most in exams. Short theory and quizzes with explained answers.' },
    ca: { title: 'Ortografia castellana — teoria i exàmens', desc: 'Accentuació, B i V, i les regles d’ortografia castellana que més surten als exàmens. Teoria breu i tests amb explicació a cada resposta.' },
  },
  '/estudiar/idiomas/ingles': {
    es: { title: 'Inglés — grammar y exámenes', desc: 'Present simple, past simple, present perfect, articles y passive voice. Teoría breve y exámenes tipo test con explicación.' },
    en: { title: 'English — grammar and tests', desc: 'Present simple, past simple, present perfect, articles and passive voice. Short theory and multiple-choice tests with explanations.' },
    ca: { title: 'Anglès — gramàtica i exàmens', desc: 'Present simple, past simple, present perfect, articles i passive voice. Teoria breu i exàmens tipus test amb explicació.' },
  },
  '/estudiar/idiomas/ingles/grammar': {
    es: { title: 'English grammar — teoría y exámenes', desc: 'Los tiempos verbales y estructuras del inglés que entran en examen, con teoría breve, ejemplos y tests con explicación.' },
    en: { title: 'English grammar — theory and tests', desc: 'The English tenses and structures that come up in exams, with short theory, examples and explained quizzes.' },
    ca: { title: 'Gramàtica anglesa — teoria i exàmens', desc: 'Els temps verbals i les estructures de l’anglès que entren a l’examen, amb teoria breu, exemples i tests amb explicació.' },
  },
  '/examen/historia': {
    es: { title: 'Examen de Historia tipo test', desc: 'Ponte a prueba con preguntas de historia de España y universal: fechas, personajes y acontecimientos. Con nota final y explicaciones.' },
    en: { title: 'History multiple-choice exam', desc: 'Test yourself with Spanish and world history questions: dates, figures and events. Final grade and explanations included.' },
  },
  '/examen/linea-temporal': {
    es: { title: 'Examen de Línea Temporal', desc: 'Ordena acontecimientos históricos en su línea temporal: de la Prehistoria a la actualidad. Examen con nota y ranking.' },
    en: { title: 'Timeline exam', desc: 'Put historical events in the right order on the timeline, from prehistory to today. Graded exam with rankings.' },
  },
  '/info/juegos': {
    es: { title: 'Juegos educativos — base pedagógica', desc: 'Qué trabaja cada juego de Tuthor, su base pedagógica y cómo jugarlo también en papel. Guía para familias y profesores.' },
    en: { title: 'Educational games — pedagogical basis', desc: 'What each Tuthor game trains, its pedagogical basis and how to play it on paper too. A guide for families and teachers.' },
  },
  '/info/diaria': {
    es: { title: 'Reto diario — crea el hábito de estudio', desc: 'Un juego distinto cada día y una pregunta rápida, con una sola racha. La ciencia del hábito aplicada al estudio: poco cada día rinde más que mucho de golpe.' },
    en: { title: 'Daily challenge — build a study habit', desc: 'A different game every day plus a quick question, with a single streak. Habit science applied to studying: a little every day beats cramming.' },
  },
  '/privacidad': {
    es: { title: 'Política de privacidad', desc: 'Política de privacidad y protección de datos de Tuthor: qué datos tratamos, con qué finalidad y cuáles son tus derechos.' },
    en: { title: 'Privacy policy', desc: 'Tuthor privacy and data protection policy: what data we process, why, and what your rights are.' },
    ca: { title: 'Política de privacitat', desc: 'Política de privacitat i protecció de dades de Tuthor: quines dades tractem, amb quina finalitat i quins són els teus drets.' },
  },
  '/aviso-legal': {
    es: { title: 'Aviso legal', desc: 'Quién está detrás de Tuthor, cómo contactar, para qué sirve la web y las condiciones de uso de sus juegos y exámenes.' },
    en: { title: 'Legal notice', desc: 'Who is behind Tuthor, how to get in touch, what the site is for and the terms of use of its games and quizzes.' },
    ca: { title: 'Avís legal', desc: 'Qui hi ha darrere de Tuthor, com contactar, per a què serveix el web i les condicions d’ús dels seus jocs i exàmens.' },
  },
  '/recursos': {
    es: { title: 'Recursos gratis para estudiar y dar clase', desc: 'Ejercicios de funciones, ecuaciones y estadística resueltos paso a paso, el sistema solar y el globo terráqueo en 3D, y tarjetas para imprimir. Gratis y sin registro.' },
    en: { title: 'Free resources for students and teachers', desc: 'Function, equation and statistics exercises solved step by step, the solar system and the globe in 3D, and printable cards. Free, no sign-up.' },
  },
  // Recurso de funciones: una URL por tipo de problema, porque cada una es
  // una búsqueda distinta ("recta que pasa por dos puntos" no es "punto de
  // corte de dos rectas"). Ver src/lib/recursoFunciones.js.
  '/recursos/funciones': {
    es: { title: 'Calculadora de funciones: gráfica, cortes y vértice', desc: 'Escribe una función y mira su gráfica con los cortes con los ejes, el vértice y la pendiente, resueltos paso a paso con fracciones exactas. Gratis y sin registro.' },
    en: { title: 'Function calculator: graph, intercepts and vertex', desc: 'Type a function and see its graph with the axis crossings, vertex and slope, solved step by step in exact fractions. Free, no sign-up.' },
    ca: { title: 'Calculadora de funcions: gràfica, talls i vèrtex', desc: 'Escriu una funció i mira’n la gràfica amb els talls amb els eixos, el vèrtex i el pendent, resolts pas a pas amb fraccions exactes. Gratis i sense registre.' },
  },
  '/recursos/funciones/punto-de-corte': {
    es: { title: 'Punto de corte de dos funciones, paso a paso', desc: 'Calcula dónde se cortan dos rectas, o una recta y una parábola: igualamos, resolvemos y lo dibujamos. Con fracciones y raíces exactas, gratis y sin registro.' },
    en: { title: 'Where two functions cross, step by step', desc: 'Find where two lines, or a line and a parabola, cross: set them equal, solve and see it on the graph. Exact fractions and roots, free, no sign-up.' },
    ca: { title: 'Punt de tall de dues funcions, pas a pas', desc: 'Calcula on es tallen dues rectes, o una recta i una paràbola: igualem, resolem i ho dibuixem. Amb fraccions i arrels exactes, gratis i sense registre.' },
  },
  '/recursos/funciones/recta-dos-puntos': {
    es: { title: 'Recta que pasa por dos puntos, paso a paso', desc: 'Escribe dos puntos y obtén la ecuación de la recta: pendiente, ordenada en el origen y comprobación, con la gráfica y sus cortes. Gratis y sin registro.' },
    en: { title: 'Line through two points, step by step', desc: 'Enter two points and get the equation of the line: slope, y-intercept and a check, with the graph and its axis crossings. Free, no sign-up.' },
    ca: { title: 'Recta que passa per dos punts, pas a pas', desc: 'Escriu dos punts i obtén l’equació de la recta: pendent, ordenada a l’origen i comprovació, amb la gràfica i els talls. Gratis i sense registre.' },
  },
  '/recursos/funciones/recta-pendiente-punto': {
    es: { title: 'Recta con pendiente y un punto, paso a paso', desc: 'Ecuación de la recta a partir de su pendiente y un punto con la forma punto-pendiente, más sus cortes con los ejes y la gráfica. Gratis y sin registro.' },
    en: { title: 'Line from a slope and a point, step by step', desc: 'Equation of a line from its slope and one point using point-slope form, plus its axis crossings and the graph. Free, no sign-up.' },
    ca: { title: 'Recta amb pendent i un punt, pas a pas', desc: 'Equació de la recta a partir del pendent i un punt amb la forma punt-pendent, més els talls amb els eixos i la gràfica. Gratis i sense registre.' },
  },
  '/recursos/funciones/punto-pertenece': {
    es: { title: '¿Está el punto en la gráfica de la función?', desc: 'Comprueba si un punto está en la gráfica de una función sustituyendo paso a paso, y mira en el dibujo dónde cae. Gratis y sin registro.' },
    en: { title: 'Is the point on the graph of the function?', desc: 'Check whether a point lies on the graph of a function by substituting step by step, and see where it falls on the graph. Free, no sign-up.' },
    ca: { title: 'El punt és a la gràfica de la funció?', desc: 'Comprova si un punt és a la gràfica d’una funció substituint pas a pas, i mira al dibuix on cau. Gratis i sense registre.' },
  },
  '/recursos/ecuaciones': {
    es: { title: 'Resolver ecuaciones paso a paso, con comprobación', desc: 'Escribe tu ecuación de primer o segundo grado y mira cómo se resuelve paso a paso, con la comprobación y la gráfica. Fracciones exactas, gratis y sin registro.' },
    en: { title: 'Solve equations step by step, with the check', desc: 'Type a linear or quadratic equation and see it solved step by step, with the check and the graph. Exact fractions, free, no sign-up.' },
    ca: { title: 'Resoldre equacions pas a pas, amb comprovació', desc: 'Escriu la teva equació de primer o segon grau i mira com es resol pas a pas, amb la comprovació i la gràfica. Fraccions exactes, gratis i sense registre.' },
  },
  '/recursos/ecuaciones/segundo-grado': {
    es: { title: 'Resolver ecuaciones de segundo grado paso a paso', desc: 'Escribe tu ecuación de segundo grado (ax² + bx + c = 0) y resuélvela con la fórmula general paso a paso, con la comprobación y la gráfica. Gratis y sin registro.' },
    en: { title: 'Solve quadratic equations step by step', desc: 'Type your quadratic equation (ax² + bx + c = 0) and solve it with the quadratic formula step by step, with the check and the graph. Free, no sign-up.' },
    ca: { title: 'Resoldre equacions de segon grau pas a pas', desc: 'Escriu la teva equació de segon grau (ax² + bx + c = 0) i resol-la amb la fórmula general pas a pas, amb la comprovació i la gràfica. Gratis i sense registre.' },
  },
  '/recursos/ecuaciones/primer-grado': {
    es: { title: 'Resolver ecuaciones de primer grado paso a paso', desc: 'Escribe tu ecuación de primer grado, con x a los dos lados o con paréntesis, y despeja la x paso a paso, con la comprobación. Gratis y sin registro.' },
    en: { title: 'Solve linear equations step by step', desc: 'Type your linear equation, with x on both sides or with brackets, and isolate x step by step, with the check. Free, no sign-up.' },
    ca: { title: 'Resoldre equacions de primer grau pas a pas', desc: 'Escriu la teva equació de primer grau, amb x als dos costats o amb parèntesis, i aïlla la x pas a pas, amb la comprovació. Gratis i sense registre.' },
  },
  '/recursos/ecuaciones/con-fracciones': {
    es: { title: 'Ecuaciones con fracciones, resueltas paso a paso', desc: 'Escribe tu ecuación con fracciones: se quitan los denominadores con el mínimo común múltiplo y se resuelve paso a paso, con fracciones exactas. Gratis y sin registro.' },
    en: { title: 'Equations with fractions, solved step by step', desc: 'Type your equation with fractions: clear the denominators with the lowest common multiple and solve step by step, with exact fractions. Free, no sign-up.' },
    ca: { title: 'Equacions amb fraccions, resoltes pas a pas', desc: 'Escriu la teva equació amb fraccions: es treuen els denominadors amb el mínim comú múltiple i es resol pas a pas, amb fraccions exactes. Gratis i sense registre.' },
  },
  '/recursos/ecuaciones/con-parentesis': {
    es: { title: 'Ecuaciones con paréntesis, paso a paso', desc: 'Escribe tu ecuación con paréntesis: se aplica la propiedad distributiva para quitarlos y se despeja la x paso a paso, con la comprobación. Gratis y sin registro.' },
    en: { title: 'Equations with brackets, step by step', desc: 'Type your equation with brackets: apply the distributive property to remove them and isolate x step by step, with the check. Free, no sign-up.' },
    ca: { title: 'Equacions amb parèntesis, pas a pas', desc: 'Escriu la teva equació amb parèntesis: s’aplica la propietat distributiva per treure’ls i s’aïlla la x pas a pas, amb la comprovació. Gratis i sense registre.' },
  },
  '/recursos/estadistica': {
    es: { title: 'Calculadora de media, mediana y moda, paso a paso', desc: 'Escribe tus datos o tu tabla de frecuencias y calcula media, mediana, moda, rango y desviación típica paso a paso, con el diagrama de barras. Gratis y sin registro.' },
    en: { title: 'Mean, median and mode calculator, step by step', desc: 'Enter your data or frequency table and get the mean, median, mode, range and standard deviation step by step, with a bar chart. Free, no sign-up.' },
    ca: { title: 'Calculadora de mitjana, mediana i moda, pas a pas', desc: 'Escriu les teves dades o la taula de freqüències i calcula mitjana, mediana, moda, rang i desviació típica pas a pas, amb el diagrama de barres. Gratis i sense registre.' },
  },
  '/recursos/estadistica/desviacion-tipica': {
    es: { title: 'Calcular la desviación típica y la varianza paso a paso', desc: 'Escribe tus datos y calcula la varianza y la desviación típica paso a paso: la media, las diferencias al cuadrado y la raíz. Con media, mediana y moda. Gratis y sin registro.' },
    en: { title: 'Standard deviation and variance calculator, step by step', desc: 'Enter your data and get the variance and standard deviation step by step: the mean, the squared differences and the root. Plus mean, median and mode. Free, no sign-up.' },
    ca: { title: 'Calcular la desviació típica i la variància pas a pas', desc: 'Escriu les teves dades i calcula la variància i la desviació típica pas a pas: la mitjana, les diferències al quadrat i l’arrel. Amb mitjana, mediana i moda. Gratis i sense registre.' },
  },
  '/recursos/estadistica/tabla-de-frecuencias': {
    es: { title: 'Estadística con tabla de frecuencias, paso a paso', desc: 'Escribe tu tabla de frecuencias (valor y fᵢ) y calcula media, mediana, moda, rango y desviación típica con la frecuencia acumulada, paso a paso. Gratis y sin registro.' },
    en: { title: 'Statistics from a frequency table, step by step', desc: 'Enter your frequency table (value and fᵢ) and get the mean, median, mode, range and standard deviation from the cumulative frequency, step by step. Free, no sign-up.' },
    ca: { title: 'Estadística amb taula de freqüències, pas a pas', desc: 'Escriu la teva taula de freqüències (valor i fᵢ) i calcula mitjana, mediana, moda, rang i desviació típica amb la freqüència acumulada, pas a pas. Gratis i sense registre.' },
  },
  '/recursos/mcm-mcd': {
    es: { title: 'Calcular el m.c.m. y el m.c.d. paso a paso', desc: 'Escribe tus números y obtén la factorización en primos, el mínimo común múltiplo y el máximo común divisor, paso a paso y exactos. Gratis y sin registro.' },
    en: { title: 'LCM and GCD calculator, step by step', desc: 'Type your numbers and get the prime factorisation, the lowest common multiple and the greatest common divisor, step by step and exact. Free, no sign-up.' },
    ca: { title: 'Calcular el m.c.m. i el m.c.d. pas a pas', desc: 'Escriu els teus nombres i obtén la factorització en primers, el mínim comú múltiple i el màxim comú divisor, pas a pas i exactes. Gratis i sense registre.' },
  },
  '/recursos/mcm-mcd/minimo-comun-multiplo': {
    es: { title: 'Calcular el mínimo común múltiplo (m.c.m.) paso a paso', desc: 'Escribe tus números y calcula el mínimo común múltiplo: factorización en primos y cada factor al mayor exponente, paso a paso. Con el m.c.d. Gratis y sin registro.' },
    en: { title: 'Lowest common multiple (LCM) calculator, step by step', desc: 'Type your numbers and get the lowest common multiple: prime factorisation with every factor to its highest power, step by step. Plus the GCD. Free, no sign-up.' },
    ca: { title: 'Calcular el mínim comú múltiple (m.c.m.) pas a pas', desc: 'Escriu els teus nombres i calcula el mínim comú múltiple: factorització en primers i cada factor al màxim exponent, pas a pas. Amb el m.c.d. Gratis i sense registre.' },
  },
  '/recursos/mcm-mcd/maximo-comun-divisor': {
    es: { title: 'Calcular el máximo común divisor (m.c.d.) paso a paso', desc: 'Escribe tus números y calcula el máximo común divisor: factorización en primos y los factores comunes al menor exponente, paso a paso. Con el m.c.m. Gratis y sin registro.' },
    en: { title: 'Greatest common divisor (GCD) calculator, step by step', desc: 'Type your numbers and get the greatest common divisor: prime factorisation with the common factors to their lowest power, step by step. Plus the LCM. Free, no sign-up.' },
    ca: { title: 'Calcular el màxim comú divisor (m.c.d.) pas a pas', desc: 'Escriu els teus nombres i calcula el màxim comú divisor: factorització en primers i els factors comuns al mínim exponent, pas a pas. Amb el m.c.m. Gratis i sense registre.' },
  },
  '/recursos/porcentajes': {
    es: { title: 'Calculadora de porcentajes y regla de tres, paso a paso', desc: 'Calcula el X % de una cantidad, qué porcentaje es un número de otro, la regla de tres y aumentos o descuentos, paso a paso y exacto. Gratis y sin registro.' },
    en: { title: 'Percentage and rule of three calculator, step by step', desc: 'Work out X% of an amount, what percentage one number is of another, the rule of three and increases or discounts, step by step and exact. Free, no sign-up.' },
    ca: { title: 'Calculadora de percentatges i regla de tres, pas a pas', desc: 'Calcula l’X % d’una quantitat, quin percentatge és un nombre d’un altre, la regla de tres i augments o descomptes, pas a pas i exacte. Gratis i sense registre.' },
  },
  '/recursos/porcentajes/regla-de-tres': {
    es: { title: 'Regla de tres online, paso a paso', desc: 'Resuelve una regla de tres directa: si una cantidad corresponde a otra, calcula cuánto le toca a una tercera, paso a paso y exacto. Gratis y sin registro.' },
    en: { title: 'Rule of three calculator online, step by step', desc: 'Solve a direct rule of three: if one amount matches another, work out the value for a third, step by step and exact. Free, no sign-up.' },
    ca: { title: 'Regla de tres en línia, pas a pas', desc: 'Resol una regla de tres directa: si una quantitat correspon a una altra, calcula quant li toca a una tercera, pas a pas i exacte. Gratis i sense registre.' },
  },
  '/recursos/porcentajes/aumento-y-descuento': {
    es: { title: 'Calcular aumentos y descuentos porcentuales', desc: 'Sube o baja una cantidad un porcentaje: el precio con el descuento, el sueldo con la subida, el IVA. Verás las dos, paso a paso. Gratis y sin registro.' },
    en: { title: 'Percentage increase and discount calculator', desc: 'Raise or lower an amount by a percentage: the price with the discount, the salary with the rise, the VAT. You get both, step by step. Free, no sign-up.' },
    ca: { title: 'Calcular augments i descomptes percentuals', desc: 'Puja o baixa una quantitat un percentatge: el preu amb el descompte, el sou amb la pujada, l’IVA. Veuràs les dues coses, pas a pas. Gratis i sense registre.' },
  },
  '/recursos/porcentajes/que-porcentaje-es': {
    es: { title: '¿Qué porcentaje es un número de otro?', desc: 'Averigua qué porcentaje representa una parte sobre un total: tu nota sobre el máximo, qué parte del total es una cantidad, paso a paso y exacto. Gratis y sin registro.' },
    en: { title: 'What percentage is one number of another?', desc: 'Find out what percentage a part is of a total: your score out of the maximum, what share of the total an amount is, step by step. Free, no sign-up.' },
    ca: { title: 'Quin percentatge és un nombre d’un altre?', desc: 'Esbrina quin percentatge representa una part sobre un total: la teva nota sobre el màxim, quina part del total és una quantitat, pas a pas i exacte. Gratis i sense registre.' },
  },
  '/recursos/fracciones': {
    es: { title: 'Operar con fracciones paso a paso: sumar, restar…', desc: 'Suma, resta, multiplica, divide y simplifica fracciones paso a paso, con el denominador común y la forma irreducible. Exacto, gratis y sin registro.' },
    en: { title: 'Fraction calculator step by step: add, subtract…', desc: 'Add, subtract, multiply, divide and simplify fractions step by step, with the common denominator and lowest terms. Exact, free, no sign-up.' },
    ca: { title: 'Operar amb fraccions pas a pas: sumar, restar…', desc: 'Suma, resta, multiplica, divideix i simplifica fraccions pas a pas, amb el denominador comú i la forma irreductible. Exacte, gratis i sense registre.' },
  },
  '/recursos/fracciones/multiplicar-y-dividir': {
    es: { title: 'Multiplicar y dividir fracciones paso a paso', desc: 'Escribe dos fracciones y multiplícalas o divídelas: multiplicar en línea, dividir por el inverso y simplificar, paso a paso. Gratis y sin registro.' },
    en: { title: 'Multiply and divide fractions, step by step', desc: 'Type two fractions and multiply or divide them: multiply straight across, divide by the reciprocal and simplify, step by step. Free, no sign-up.' },
    ca: { title: 'Multiplicar i dividir fraccions pas a pas', desc: 'Escriu dues fraccions i multiplica-les o divideix-les: multiplicar en línia, dividir per l’invers i simplificar, pas a pas. Gratis i sense registre.' },
  },
  '/recursos/fracciones/simplificar': {
    es: { title: 'Simplificar fracciones paso a paso', desc: 'Escribe una fracción y obtén su forma irreducible dividiendo entre el máximo común divisor, paso a paso y con el decimal. Gratis y sin registro.' },
    en: { title: 'Simplify fractions to lowest terms, step by step', desc: 'Type a fraction and get its lowest terms by dividing by the greatest common divisor, step by step and with the decimal. Free, no sign-up.' },
    ca: { title: 'Simplificar fraccions pas a pas', desc: 'Escriu una fracció i obtén la seva forma irreductible dividint pel màxim comú divisor, pas a pas i amb el decimal. Gratis i sense registre.' },
  },
  '/recursos/ensayo-orquesta': {
    es: { title: 'Ensayo con la orquesta: el Himno de la alegría para tocar en clase', desc: 'Partitura de todas las voces en el proyector: flauta dulce, láminas, ukelele y percusión, o versión de orquesta. Silencia o deja sola cada voz, tempo y bucle. Gratis.' },
    en: { title: 'Orchestra rehearsal: Ode to Joy to play in class', desc: 'Every part on the projector: recorder, tuned percussion, ukulele and percussion, or the orchestra version. Mute or solo each part, tempo and loop. Free.' },
    ca: { title: 'Assaig amb l’orquestra: l’Himne de l’alegria per tocar a classe', desc: 'Partitura de totes les veus al projector: flauta dolça, làmines, ukelele i percussió, o versió d’orquestra. Silencia o deixa sola cada veu, tempo i bucle. Gratis.' },
  },
  '/juegos/quien-es-quien/cientificas': {
    es: { title: "¿Quién es quién? de mujeres científicas: juego online gratis", desc: "Juego de mujeres científicas para el 11 de febrero: pregunta, descarta y descubre a la científica secreta entre 24, de Hipatia a Wangari Maathai. Gratis y sin registro." },
    en: { title: "Who’s who? Women in science: free online game", desc: "A women in science game for 11 February: ask yes-or-no questions, rule them out and find the secret scientist among 24, from Hypatia to Wangari Maathai. Free, no sign-up." },
    ca: { title: "Qui és qui? de dones científiques: joc en línia gratis", desc: "Joc de dones científiques per a l’11 de febrer: pregunta, descarta i descobreix la científica secreta entre 24, d’Hipàtia a Wangari Maathai. Gratis i sense registre." },
  },
  '/recursos/cientificas': {
    es: { title: "Mujeres científicas: fichas, cartas y juego para el 11 de febrero", desc: "24 mujeres científicas y qué hizo cada una, con cartas y tablero para imprimir, dibujos para colorear, una ficha con soluciones, un juego y una clase de 50 minutos. Gratis." },
    en: { title: "Women in science activities: printable cards, colouring and a game", desc: "24 women scientists and what each one did, with printable cards and board, colouring pages, a worksheet with answers, a game and a 50-minute lesson plan. Free." },
    ca: { title: "Dones científiques: fitxes, cartes i joc per a l’11 de febrer", desc: "24 dones científiques i què va fer cadascuna, amb cartes i tauler per imprimir, dibuixos per pintar, una fitxa amb solucions, un joc i una classe de 50 minuts. Gratis." },
  },
  '/recursos/sistema-solar': {
    es: { title: 'Sistema solar en 3D: dónde están hoy los planetas', desc: 'Gira el sistema solar en 3D y mira dónde están los planetas en cualquier fecha, con distancias, tamaños y datos de cada uno. Posiciones reales, gratis y sin registro.' },
    en: { title: 'Solar system in 3D: where the planets are today', desc: 'Rotate the solar system in 3D and see where the planets are on any date, with distances, sizes and facts for each one. Real positions, free, no sign-up.' },
    ca: { title: 'Sistema solar en 3D: on són avui els planetes', desc: 'Gira el sistema solar en 3D i mira on són els planetes en qualsevol data, amb distàncies, mides i dades de cadascun. Posicions reals, gratis i sense registre.' },
  },
  '/recursos/globo-terraqueo': {
    es: { title: 'Globo terráqueo en 3D: países, coordenadas y día y noche', desc: 'Gira la Tierra en 3D, toca un país para ver su capital y sus datos, lee la latitud y la longitud de cualquier punto y mira dónde es de día ahora. Gratis y sin registro.' },
    en: { title: 'Globe in 3D: countries, coordinates, day and night', desc: 'Spin the Earth in 3D, tap a country to see its capital and facts, read the latitude and longitude of any point and see where it is daytime now. Free, no sign-up.' },
    ca: { title: 'Globus terraqüi en 3D: països, coordenades i dia i nit', desc: 'Gira la Terra en 3D, toca un país per veure’n la capital i les dades, llegeix la latitud i la longitud de qualsevol punt i mira on és de dia ara. Gratis i sense registre.' },
  },
  '/profesores': {
    es: { title: 'Herramientas gratis para profesores', desc: 'Pasa lista, pon notas, crea tus propios exámenes y gestiona toda la clase desde el móvil. Gratis durante la beta, sin tarjeta ni permanencia.' },
    en: { title: 'Free tools for teachers', desc: 'Take attendance, grade your students, build your own quizzes and run the whole classroom from your phone. Free during the beta, no card required.' },
  },
  // Una página por herramienta de profe (data/landingsProfe.js)
  ...Object.fromEntries(Object.entries(META_LANDINGS_PROFE).map(([slug, m]) => [`/profesores/${slug}`, m])),
}
