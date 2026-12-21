import { Navigate, useParams, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { ciclosPorTema } from '../data/ciclosCientificos'
import { diagnosticosPorTema } from '../data/diagnostico'
import { disciplinaDeTema, getDisciplina } from '../data/ciencias'
import RecursosDelTema from '../components/RecursosDelTema'
import PageMeta from '../components/PageMeta'
import CourseSchema from '../components/CourseSchema'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import ContenidoTema, { contenidoMeta } from '../components/ContenidoTema'

const NIVEL_LABEL = {
  primaria:     { es: 'Primaria',     en: 'Primary',   ca: 'Primària' },
  eso:          { es: 'ESO',          en: 'Secondary', ca: 'ESO' },
  bachillerato: { es: 'Bachillerato', en: 'Sixth Form', ca: 'Batxillerat' },
}
const NIVEL_CONJ = { es: ' y ', en: ' & ', ca: ' i ' }

// Chip informativo con los niveles a los que se dirige un ciclo, p. ej. "ESO y Bachillerato".
function nivelesChip(niveles, lang) {
  return (niveles || []).map(n => NIVEL_LABEL[n]?.[lang] ?? NIVEL_LABEL[n]?.es ?? n).join(NIVEL_CONJ[lang] ?? NIVEL_CONJ.es)
}

const TEMAS_META = {
  es: {
    'tabla-periodica':   { titulo: 'Tabla Periódica',      emoji: '⚗️', descripcion: 'Símbolos, nombres, números atómicos, grupos y tipos de los elementos químicos.' },
    'estados-materia':   { titulo: 'Estados de la Materia',emoji: '🧪', descripcion: 'Sólido, líquido, gas y cambios de estado. Propiedades y temperatura.' },
    'mezclas-separacion':{ titulo: 'Mezclas y Separación', emoji: '🔀', descripcion: 'Mezclas homogéneas y heterogéneas. Filtración, destilación, decantación y más.' },
    'acidos-bases':      { titulo: 'Ácidos y Bases',       emoji: '🧴', descripcion: 'Escala de pH, ácidos y bases cotidianos, indicadores y neutralización.' },
    'formulacion':       { titulo: 'Formulación Química',  emoji: '🔤', descripcion: 'Valencias, números de oxidación, óxidos, hidruros, hidróxidos y sales, y cómo se nombran.' },
    'disoluciones':      { titulo: 'Disoluciones',         emoji: '🧪', descripcion: 'Soluto y disolvente, solubilidad, disoluciones saturadas, concentración en g/L, en % y molaridad.' },
    'atomos-moleculas':  { titulo: 'Átomos y Moléculas',   emoji: '⚛️', descripcion: 'Estructura atómica, partículas subatómicas, elementos y compuestos.' },
    'rocas-minerales':   { titulo: 'Rocas y Minerales',    emoji: '⛰️', descripcion: 'Rocas ígneas, sedimentarias y metamórficas, minerales y cómo se forman.' },
    'placas-tectonicas': { titulo: 'Placas Tectónicas',    emoji: '🌋', descripcion: 'Capas de la Tierra, bordes de placas, terremotos, volcanes y la deriva continental.' },
    'atmosfera-clima':   { titulo: 'Atmósfera y Clima',    emoji: '🌡️', descripcion: 'Capas de la atmósfera, tiempo y clima, efecto invernadero y cambio climático.' },
    'sistema-solar':     { titulo: 'Sistema Solar',        emoji: '🌍', descripcion: 'Planetas, astros, movimientos de traslación y rotación, y características del sistema solar.' },
    'celula':            { titulo: 'La Célula',            emoji: '🔬', descripcion: 'Tipos de célula, orgánulos, membrana, fotosíntesis y división celular.' },
    'cuerpo-humano':     { titulo: 'Cuerpo Humano',        emoji: '❤️', descripcion: 'Aparatos digestivo, circulatorio, respiratorio, excretor, locomotor y reproductor, sistemas nervioso y endocrino y los sentidos.' },
    'seres-vivos':       { titulo: 'Seres Vivos',          emoji: '🌱', descripcion: 'Los 5 reinos, clasificación, vertebrados, invertebrados, reproducción y fotosíntesis.' },
    'ecosistemas':       { titulo: 'Ecosistemas',          emoji: '🌍', descripcion: 'Cadenas tróficas, biomas, adaptaciones, relaciones entre especies y biodiversidad.' },
    'genetica':          { titulo: 'Genética',             emoji: '🧬', descripcion: 'ADN, genes, cromosomas, leyes de Mendel, mutaciones e ingeniería genética.' },
    'nutricion':         { titulo: 'Nutrición',            emoji: '🥗', descripcion: 'Macronutrientes, vitaminas, minerales, dieta mediterránea y alimentación saludable.' },
    'evolucion':         { titulo: 'Evolución',            emoji: '🧬', descripcion: 'Darwin, selección natural, adaptación, los pinzones de Galápagos y la especiación.' },
    'salud-enfermedad':  { titulo: 'Salud y Enfermedad',   emoji: '🦠', descripcion: 'Microbios y contagio, las defensas del cuerpo, vacunas, antibióticos y enfermedades no infecciosas.' },
    'fuerzas':           { titulo: 'Fuerzas y Movimiento', emoji: '⚡', descripcion: 'Leyes de Newton, masa, peso, velocidad, gravedad y rozamiento.' },
    'energia':           { titulo: 'Energía',              emoji: '🔋', descripcion: 'Energía cinética, potencial, térmica, renovable y rendimiento energético.' },
    'electricidad':      { titulo: 'Electricidad',         emoji: '💡', descripcion: 'Corriente eléctrica, circuitos, ley de Ohm, conductores, magnetismo y electroimanes.' },
    'ondas-luz':         { titulo: 'Ondas y Luz',          emoji: '🌊', descripcion: 'Ondas mecánicas, sonido, luz, reflexión, refracción y espectro electromagnético.' },
    'presion-fluidos':   { titulo: 'Presión y Fluidos',    emoji: '🎈', descripcion: 'Presión, presión hidrostática, principios de Pascal y Arquímedes, flotación y presión atmosférica.' },
    'calor-temperatura': { titulo: 'Calor y Temperatura',  emoji: '🌡️', descripcion: 'Calor frente a temperatura, escalas, dilatación, conducción, convección, radiación y calor específico.' },
    'dinamica':          { titulo: 'Dinámica', emoji: '🛷', descripcion: 'Las tres leyes de Newton, peso y masa, rozamiento, plano inclinado, momento lineal, fuerza centrípeta y gravitación universal.' },
    'enlace-quimico':    { titulo: 'El Enlace Químico', emoji: '🔗', descripcion: 'Regla del octeto, enlaces iónico, covalente y metálico, propiedades de las sustancias, polaridad, geometría molecular y fuerzas intermoleculares.' },
    'quimica-organica':  { titulo: 'Química Orgánica', emoji: '⛽', descripcion: 'El carbono y sus cadenas: hidrocarburos, grupos funcionales, nomenclatura, isomería y reacciones orgánicas.' },
    'estequiometria':    { titulo: 'El Mol y la Estequiometría', emoji: '🧮', descripcion: 'El mol y el número de Avogadro, masa molar, gases ideales, cálculos con reacciones, reactivo limitante, rendimiento y fórmula empírica.' },
    'movimiento':        { titulo: 'El Movimiento', emoji: '🏎️', descripcion: 'Trayectoria, velocidad y aceleración: el MRU, el MRUA, la caída libre y cómo leer las gráficas posición-tiempo y velocidad-tiempo.' },
    'maquinas':          { titulo: 'Máquinas y Mecanismos', emoji: '⚙️', descripcion: 'Palancas, planos inclinados, poleas, engranajes y los mecanismos que transforman el movimiento.' },
  },
  en: {
    'tabla-periodica':   { titulo: 'Periodic Table',       emoji: '⚗️', descripcion: 'Symbols, names, atomic numbers, groups and types of chemical elements.' },
    'estados-materia':   { titulo: 'States of Matter',     emoji: '🧪', descripcion: 'Solid, liquid, gas and changes of state. Properties and temperature.' },
    'mezclas-separacion':{ titulo: 'Mixtures & Separation',emoji: '🔀', descripcion: 'Homogeneous and heterogeneous mixtures. Filtration, distillation, decantation and more.' },
    'acidos-bases':      { titulo: 'Acids & Bases',        emoji: '🧴', descripcion: 'pH scale, everyday acids and bases, indicators and neutralisation.' },
    'formulacion':       { titulo: 'Chemical Formulas',    emoji: '🔤', descripcion: 'Valencies, oxidation numbers, oxides, hydrides, hydroxides and salts, and how they are named.' },
    'disoluciones':      { titulo: 'Solutions',            emoji: '🧪', descripcion: 'Solute and solvent, solubility, saturated solutions, concentration in g/L, in % and molarity.' },
    'atomos-moleculas':  { titulo: 'Atoms & Molecules',    emoji: '⚛️', descripcion: 'Atomic structure, subatomic particles, elements and compounds.' },
    'rocas-minerales':   { titulo: 'Rocks & Minerals',     emoji: '⛰️', descripcion: 'Igneous, sedimentary and metamorphic rocks, minerals and how they form.' },
    'placas-tectonicas': { titulo: 'Tectonic Plates',      emoji: '🌋', descripcion: 'Earth\'s layers, plate boundaries, earthquakes, volcanoes and continental drift.' },
    'atmosfera-clima':   { titulo: 'Atmosphere and Climate', emoji: '🌡️', descripcion: 'Layers of the atmosphere, weather and climate, the greenhouse effect and climate change.' },
    'sistema-solar':     { titulo: 'Solar System',         emoji: '🌍', descripcion: 'Planets, celestial bodies, orbital and rotational movements, and solar system features.' },
    'celula':            { titulo: 'The Cell',             emoji: '🔬', descripcion: 'Cell types, organelles, membrane, photosynthesis and cell division.' },
    'cuerpo-humano':     { titulo: 'Human Body',           emoji: '❤️', descripcion: 'Digestive, circulatory, respiratory, excretory, musculoskeletal, reproductive, nervous and endocrine systems, and the senses.' },
    'seres-vivos':       { titulo: 'Living Things',        emoji: '🌱', descripcion: 'The 5 kingdoms, classification, vertebrates, invertebrates, reproduction and photosynthesis.' },
    'ecosistemas':       { titulo: 'Ecosystems',           emoji: '🌍', descripcion: 'Food chains, biomes, adaptations, species relationships and biodiversity.' },
    'genetica':          { titulo: 'Genetics',             emoji: '🧬', descripcion: 'DNA, genes, chromosomes, Mendel\'s laws, mutations and genetic engineering.' },
    'nutricion':         { titulo: 'Nutrition',            emoji: '🥗', descripcion: 'Macronutrients, vitamins, minerals, Mediterranean diet and healthy eating.' },
    'evolucion':         { titulo: 'Evolution',            emoji: '🧬', descripcion: 'Darwin, natural selection, adaptation, the Galápagos finches and speciation.' },
    'salud-enfermedad':  { titulo: 'Health and Disease',   emoji: '🦠', descripcion: 'Germs and infection, the body\'s defences, vaccines, antibiotics and non-infectious diseases.' },
    'fuerzas':           { titulo: 'Forces and Motion',    emoji: '⚡', descripcion: 'Newton\'s laws, mass, weight, speed, gravity and friction.' },
    'energia':           { titulo: 'Energy',               emoji: '🔋', descripcion: 'Kinetic, potential, thermal and renewable energy, power and efficiency.' },
    'electricidad':      { titulo: 'Electricity',          emoji: '💡', descripcion: 'Electric current, circuits, Ohm\'s law, conductors, magnetism and electromagnets.' },
    'ondas-luz':         { titulo: 'Waves and Light',      emoji: '🌊', descripcion: 'Mechanical waves, sound, light, reflection, refraction and the electromagnetic spectrum.' },
    'presion-fluidos':   { titulo: 'Pressure and Fluids',  emoji: '🎈', descripcion: 'Pressure, hydrostatic pressure, Pascal and Archimedes, floating and atmospheric pressure.' },
    'calor-temperatura': { titulo: 'Heat and Temperature', emoji: '🌡️', descripcion: 'Heat versus temperature, scales, expansion, conduction, convection, radiation and specific heat.' },
    'dinamica':          { titulo: 'Dynamics', emoji: '🛷', descripcion: 'Newton’s three laws, weight and mass, friction, inclined planes, momentum, centripetal force and universal gravitation.' },
    'enlace-quimico':    { titulo: 'Chemical Bonding', emoji: '🔗', descripcion: 'The octet rule, ionic, covalent and metallic bonds, properties of substances, polarity, molecular shape and intermolecular forces.' },
    'quimica-organica':  { titulo: 'Organic Chemistry', emoji: '⛽', descripcion: 'Carbon and its chains: hydrocarbons, functional groups, naming, isomerism and organic reactions.' },
    'estequiometria':    { titulo: 'The Mole and Stoichiometry', emoji: '🧮', descripcion: 'The mole and Avogadro’s number, molar mass, ideal gases, reaction calculations, limiting reactant, yield and empirical formula.' },
    'movimiento':        { titulo: 'Motion', emoji: '🏎️', descripcion: 'Path, velocity and acceleration: uniform and uniformly accelerated motion, free fall and how to read position-time and velocity-time graphs.' },
    'maquinas':          { titulo: 'Machines and Mechanisms', emoji: '⚙️', descripcion: 'Levers, inclined planes, pulleys, gears and the mechanisms that transform motion.' },
  },
  ca: {
    'tabla-periodica':   { titulo: 'Taula Periòdica',      emoji: '⚗️', descripcion: 'Símbols, noms, números atòmics, grups i tipus dels elements químics.' },
    'estados-materia':   { titulo: 'Estats de la Matèria', emoji: '🧪', descripcion: 'Sòlid, líquid, gas i canvis d\'estat. Propietats i temperatura.' },
    'mezclas-separacion':{ titulo: 'Mescles i Separació',  emoji: '🔀', descripcion: 'Mescles homogènies i heterogènies. Filtració, destil·lació, decantació i més.' },
    'acidos-bases':      { titulo: 'Àcids i Bases',        emoji: '🧴', descripcion: 'Escala de pH, àcids i bases quotidians, indicadors i neutralització.' },
    'formulacion':       { titulo: 'Formulació Química', emoji: '🔤', descripcion: "Valències, números d'oxidació, òxids, hidrurs, hidròxids i sals, i com s'anomenen." },
    'disoluciones':      { titulo: 'Dissolucions',         emoji: '🧪', descripcion: 'Solut i dissolvent, solubilitat, dissolucions saturades, concentració en g/L, en % i molaritat.' },
    'atomos-moleculas':  { titulo: 'Àtoms i Molècules',    emoji: '⚛️', descripcion: 'Estructura atòmica, partícules subatòmiques, elements i compostos.' },
    'rocas-minerales':   { titulo: 'Roques i Minerals',    emoji: '⛰️', descripcion: 'Roques ígnies, sedimentàries i metamòrfiques, minerals i com es formen.' },
    'placas-tectonicas': { titulo: 'Plaques Tectòniques',  emoji: '🌋', descripcion: 'Capes de la Terra, vores de plaques, terratrèmols, volcans i la deriva continental.' },
    'atmosfera-clima':   { titulo: 'Atmosfera i Clima',    emoji: '🌡️', descripcion: "Capes de l'atmosfera, temps i clima, efecte hivernacle i canvi climàtic." },
    'sistema-solar':     { titulo: 'Sistema Solar',        emoji: '🌍', descripcion: 'Planetes, astres, moviments de translació i rotació, i característiques del sistema solar.' },
    'celula':            { titulo: 'La Cèl·lula',          emoji: '🔬', descripcion: 'Tipus de cèl·lula, orgànuls, membrana, fotosíntesi i divisió cel·lular.' },
    'cuerpo-humano':     { titulo: 'Cos Humà',             emoji: '❤️', descripcion: 'Aparells digestiu, circulatori, respiratori, excretor, locomotor i reproductor, sistemes nerviós i endocrí i els sentits.' },
    'seres-vivos':       { titulo: 'Éssers Vius',          emoji: '🌱', descripcion: 'Els 5 regnes, classificació, vertebrats, invertebrats, reproducció i fotosíntesi.' },
    'ecosistemas':       { titulo: 'Ecosistemes',          emoji: '🌍', descripcion: 'Cadenes tròfiques, biomes, adaptacions, relacions entre espècies i biodiversitat.' },
    'genetica':          { titulo: 'Genètica',             emoji: '🧬', descripcion: 'ADN, gens, cromosomes, lleis de Mendel, mutacions i enginyeria genètica.' },
    'nutricion':         { titulo: 'Nutrició',             emoji: '🥗', descripcion: 'Macronutrients, vitamines, minerals, dieta mediterrània i alimentació saludable.' },
    'evolucion':         { titulo: 'Evolució',             emoji: '🧬', descripcion: 'Darwin, selecció natural, adaptació, els pinsans de Galápagos i l\'especiació.' },
    'salud-enfermedad':  { titulo: 'Salut i Malaltia',     emoji: '🦠', descripcion: 'Microbis i contagi, les defenses del cos, vacunes, antibiòtics i malalties no infeccioses.' },
    'fuerzas':           { titulo: 'Forces i Moviment',    emoji: '⚡', descripcion: 'Lleis de Newton, massa, pes, velocitat, gravetat i fricció.' },
    'energia':           { titulo: 'Energia',              emoji: '🔋', descripcion: 'Energia cinètica, potencial, tèrmica, renovable i rendiment energètic.' },
    'electricidad':      { titulo: 'Electricitat',         emoji: '💡', descripcion: 'Corrent elèctric, circuits, llei d\'Ohm, conductors, magnetisme i electroimants.' },
    'ondas-luz':         { titulo: 'Ones i Llum',          emoji: '🌊', descripcion: 'Ones mecàniques, so, llum, reflexió, refracció i espectre electromagnètic.' },
    'presion-fluidos':   { titulo: 'Pressió i Fluids',     emoji: '🎈', descripcion: 'Pressió, pressió hidrostàtica, principis de Pascal i Arquimedes, flotació i pressió atmosfèrica.' },
    'calor-temperatura': { titulo: 'Calor i Temperatura',  emoji: '🌡️', descripcion: 'Calor enfront de temperatura, escales, dilatació, conducció, convecció, radiació i calor específica.' },
    'dinamica':          { titulo: 'Dinàmica', emoji: '🛷', descripcion: 'Les tres lleis de Newton, pes i massa, fregament, pla inclinat, moment lineal, força centrípeta i gravitació universal.' },
    'enlace-quimico':    { titulo: 'L’Enllaç Químic', emoji: '🔗', descripcion: 'Regla de l’octet, enllaços iònic, covalent i metàl·lic, propietats de les substàncies, polaritat, geometria molecular i forces intermoleculars.' },
    'quimica-organica':  { titulo: 'Química Orgànica', emoji: '⛽', descripcion: 'El carboni i les seves cadenes: hidrocarburs, grups funcionals, nomenclatura, isomeria i reaccions orgàniques.' },
    'estequiometria':    { titulo: 'El Mol i l’Estequiometria', emoji: '🧮', descripcion: 'El mol i el nombre d’Avogadro, massa molar, gasos ideals, càlculs amb reaccions, reactiu limitant, rendiment i fórmula empírica.' },
    'movimiento':        { titulo: 'El Moviment', emoji: '🏎️', descripcion: 'Trajectòria, velocitat i acceleració: el MRU, el MRUA, la caiguda lliure i com llegir les gràfiques posició-temps i velocitat-temps.' },
    'maquinas':          { titulo: 'Màquines i Mecanismes', emoji: '⚙️', descripcion: 'Palanques, plans inclinats, politges, engranatges i els mecanismes que transformen el moviment.' },
  },
}

// Modos de examen por tema: qué pruebas hay disponibles y sus detalles
const MODOS_POR_TEMA = {
  'tabla-periodica': [
    {
      id: 'examen',
      emoji: '📝',
      gradient: 'from-violet-500 to-purple-700',
      titulo: { es: 'Examen', en: 'Exam', ca: 'Examen' },
      descripcion: {
        es: 'Identifica elementos por símbolo, nombre o número atómico. Preguntas mixtas según el nivel elegido.',
        en: 'Identify elements by symbol, name or atomic number. Mixed questions based on the chosen level.',
        ca: 'Identifica elements per símbol, nom o número atòmic. Preguntes mixtes segons el nivell triat.',
      },
      detalles: {
        es: ['3 niveles', '10 preguntas', 'Hasta 6 tipos de pregunta', '2 intentos'],
        en: ['3 levels', '10 questions', 'Up to 6 question types', '2 attempts'],
        ca: ['3 nivells', '10 preguntes', 'Fins a 6 tipus de pregunta', '2 intents'],
      },
      path: 'tabla-periodica',
    },
    {
      id: 'encuentra-elemento-test', emoji: '🔬', gradient: 'from-cyan-600 to-teal-800',
      titulo: { es:'Encuentra el Elemento', en:'Find the Element', ca:'Troba l\'Element' },
      descripcion: { es:'Con la mecánica del juego: toca la celda de la tabla periódica que pide la pista — nombre, número atómico o categoría.', en:'Using the game mechanic: tap the periodic table cell the clue asks for — name, atomic number or category.', ca:'Amb la mecànica del joc: toca la cel·la de la taula periòdica que demana la pista — nom, número atòmic o categoria.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'encuentra-elemento-test',
    },
  ],
  'estados-materia': [
    {
      id: 'bajo-presion-test', emoji: '🎈', gradient: 'from-cyan-500 to-blue-800',
      titulo: { es:'Bajo Presión: leyes de los gases (con el juego)', en:'Under Pressure: gas laws (with the game)', ca:'Sota Pressió: lleis dels gasos (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: ajusta el émbolo, el manómetro o el termómetro con las leyes de Boyle, Charles y Gay-Lussac, la ley combinada y PV = nRT.', en:'Using the game mechanic: set the piston, the gauge or the thermometer with Boyle’s, Charles’s and Gay-Lussac’s laws, the combined law and PV = nRT.', ca:'Amb la mecànica del joc: ajusta l’èmbol, el manòmetre o el termòmetre amb les lleis de Boyle, Charles i Gay-Lussac, la llei combinada i PV = nRT.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'bajo-presion-test',
    },
    {
      id: 'examen', emoji: '📝', gradient: 'from-teal-500 to-cyan-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Identifica estados, cambios de estado y sus propiedades. Preguntas de opción múltiple con explicación.', en:'Identify states, changes of state and their properties. Multiple choice questions with explanation.', ca:'Identifica estats, canvis d\'estat i les seves propietats. Preguntes d\'opció múltiple amb explicació.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'estados-materia',
    },
    {
      id: 'cambio-estado-test', emoji: '🌡️', gradient: 'from-sky-500 to-blue-700',
      titulo: { es:'Estados de la Materia (con el juego)', en:'States of Matter (with the game)', ca:'Estats de la Matèria (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: di si cada sustancia está sólida, líquida o gaseosa a una temperatura dada. En el nivel difícil se tapan los puntos de fusión y ebullición.', en:'Using the game mechanic: say whether each substance is solid, liquid or gas at a given temperature. The hard level hides the melting and boiling points.', ca:'Amb la mecànica del joc: digues si cada substància és sòlida, líquida o gasosa a una temperatura donada. Al nivell difícil s\'amaguen els punts de fusió i ebullició.' },
      detalles: { es:['2 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['2 levels','10 questions','No timer','With the game'], ca:['2 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'cambio-estado-test',
    },
    {
      id: 'nombres-cambio-test', emoji: '💨', gradient: 'from-indigo-500 to-violet-700',
      titulo: { es:'Los nombres de los cambios', en:'Naming the changes of state', ca:'Els noms dels canvis' },
      descripcion: { es:'Fusión, condensación, sublimación… a partir de escenas cotidianas: el hielo que se derrite, los cristales que se empañan, la escarcha que se forma.', en:'Melting, condensation, sublimation… from everyday scenes: ice melting, windows fogging up, frost forming.', ca:'Fusió, condensació, sublimació… a partir d\'escenes quotidianes: el gel que es fon, els vidres que s\'entelen, el gebre que es forma.' },
      detalles: { es:['10 preguntas','Sin cronómetro','Escenas cotidianas'], en:['10 questions','No timer','Everyday scenes'], ca:['10 preguntes','Sense cronòmetre','Escenes quotidianes'] },
      path: 'nombres-cambio-test',
    },
  ],
  'mezclas-separacion': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-orange-500 to-amber-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Tipos de mezclas y métodos de separación: filtración, destilación, decantación, imantación y más.', en:'Types of mixtures and separation methods: filtration, distillation, decantation, magnetism and more.', ca:'Tipus de mescles i mètodes de separació: filtració, destil·lació, decantació, imantació i més.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'mezclas-separacion',
    },
    {
      id: 'el-laboratorio-test', emoji: '🥼', gradient: 'from-orange-500 to-amber-600',
      titulo: { es:'El Laboratorio (con el juego)', en:'The Lab (with the game)', ca:'El Laboratori (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: mezclas dibujadas en su vaso; el método para separarlas, en qué propiedad se basa y el orden de los pasos.', en:'Using the game mechanic: mixtures drawn in their beaker; the method to separate them, the property it relies on and the order of steps.', ca:'Amb la mecànica del joc: mescles dibuixades al seu got; el mètode per separar-les, en quina propietat es basa i l’ordre dels passos.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'el-laboratorio-test',
    },
  ],
  'acidos-bases': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-green-500 to-emerald-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'pH, ácidos y bases cotidianos, indicadores de color y reacción de neutralización.', en:'pH, everyday acids and bases, colour indicators and neutralisation reaction.', ca:'pH, àcids i bases quotidians, indicadors de color i reacció de neutralització.' },
      detalles: { es:['1 nivel (ESO)','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['1 level (Secondary)','10 questions','Multiple choice','Explanation after each answer'], ca:['1 nivell (ESO)','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'acidos-bases',
    },
    {
      id: 'medidor-ph-test', emoji: '🧪', gradient: 'from-lime-500 to-purple-700',
      titulo: { es:'Medidor de pH (con el juego)', en:'pH Meter (with the game)', ca:'Mesurador de pH (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: sitúa limón, lejía, leche o agua de mar en la escala de pH. En el nivel difícil la tira no tiene colores.', en:'Using the game mechanic: place lemon, bleach, milk or seawater on the pH scale. On the hard level the strip has no colours.', ca:'Amb la mecànica del joc: situa llimona, lleixiu, llet o aigua de mar a l’escala de pH. Al nivell difícil la tira no té colors.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'medidor-ph-test',
    },
  ],
  'atomos-moleculas': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-blue-500 to-indigo-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Estructura atómica, partículas subatómicas, elementos, compuestos e isótopos.', en:'Atomic structure, subatomic particles, elements, compounds and isotopes.', ca:'Estructura atòmica, partícules subatòmiques, elements, compostos i isòtops.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'atomos-moleculas',
    },
    {
      id: 'construye-atomo-test', emoji: '⚛️', gradient: 'from-red-500 to-sky-700',
      titulo: { es:'Construye el Átomo (con el juego)', en:'Build the Atom (with the game)', ca:'Construeix l’Àtom (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: monta átomos, iones e isótopos con protones, neutrones y electrones, y reparte los electrones en orbitales.', en:'Using the game mechanic: build atoms, ions and isotopes with protons, neutrons and electrons, and fill the orbitals with electrons.', ca:'Amb la mecànica del joc: munta àtoms, ions i isòtops amb protons, neutrons i electrons, i reparteix els electrons en orbitals.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'construye-atomo-test',
    },
    {
      id: 'balanza-ecuaciones-test', emoji: '⚗️', gradient: 'from-emerald-500 to-teal-700',
      titulo: { es:'Átomos en Equilibrio', en:'Atoms in Balance', ca:'Àtoms en Equilibri' },
      descripcion: { es:'Con la mecánica del juego: ajusta los coeficientes hasta que haya los mismos átomos de cada elemento a los dos lados de la reacción.', en:'Using the game mechanic: adjust the coefficients until there are the same atoms of each element on both sides of the reaction.', ca:'Amb la mecànica del joc: ajusta els coeficients fins que hi hagi els mateixos àtoms de cada element als dos costats de la reacció.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'balanza-ecuaciones-test',
    },
  ],
  'sistema-solar': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-indigo-500 to-purple-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Planetas, el Sol, la Luna, tipos de astros y movimientos de la Tierra. Preguntas de opción múltiple con explicación.', en:'Planets, the Sun, the Moon, types of celestial bodies and Earth\'s movements. Multiple choice questions with explanation.', ca:'Planetes, el Sol, la Lluna, tipus d\'astres i moviments de la Terra. Preguntes d\'opció múltiple amb explicació.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'sistema-solar',
    },
    {
      id: 'orbita-test', emoji: '🛰️', gradient: 'from-cyan-700 to-indigo-900',
      titulo: { es:'Órbita', en:'Orbit', ca:'Òrbita' },
      descripcion: { es:'Con la mecánica del juego: lanza la sonda a la distancia al Sol donde crees que está cada planeta.', en:'Using the game mechanic: launch the probe to the distance from the Sun where you think each planet is.', ca:'Amb la mecànica del joc: llança la sonda a la distància al Sol on creus que és cada planeta.' },
      detalles: { es:['10 preguntas','Sin cronómetro','Acierto o fallo','Con el juego'], en:['10 questions','No timer','Right or wrong','With the game'], ca:['10 preguntes','Sense cronòmetre','Encert o error','Amb el joc'] },
      path: 'orbita-test',
    },
    {
      id: 'recurso-3d', emoji: '🌌', gradient: 'from-slate-700 to-indigo-950',
      titulo: { es:'Sistema solar en 3D', en:'Solar system in 3D', ca:'Sistema solar en 3D' },
      descripcion: { es:'No es un examen: gira el sistema solar y mira dónde están de verdad los planetas en cualquier fecha, con los datos de cada uno.', en:'Not an exam: rotate the solar system and see where the planets really are on any date, with facts about each one.', ca:'No és un examen: gira el sistema solar i mira on són de veritat els planetes en qualsevol data, amb les dades de cadascun.' },
      detalles: { es:['Recurso','Posiciones reales','Gratis'], en:['Resource','Real positions','Free'], ca:['Recurs','Posicions reals','Gratis'] },
      ruta: '/recursos/sistema-solar',
    },
  ],
  'rocas-minerales': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-stone-500 to-neutral-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Rocas ígneas, sedimentarias y metamórficas, cómo se forman y en qué se diferencian de los minerales.', en:'Igneous, sedimentary and metamorphic rocks, how they form and how they differ from minerals.', ca:'Roques ígnies, sedimentàries i metamòrfiques, com es formen i en què es diferencien dels minerals.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'rocas-minerales',
    },
    {
      id: 'ciclo-rocas-test', emoji: '⛰️', gradient: 'from-stone-500 to-neutral-700',
      titulo: { es:'Ciclo de las rocas (con el juego)', en:'The Rock Cycle (with the game)', ca:'Cicle de les roques (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: el diagrama del ciclo y muestras de rocas reales; procesos, tipos de roca y de dónde viene cada metamórfica.', en:'Using the game mechanic: the cycle diagram and samples of real rocks; processes, rock types and where each metamorphic rock comes from.', ca:'Amb la mecànica del joc: el diagrama del cicle i mostres de roques reals; processos, tipus de roca i d’on ve cada metamòrfica.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'ciclo-rocas-test',
    },
  ],
  'atmosfera-clima': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-sky-500 to-emerald-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Composición y capas de la atmósfera, tiempo frente a clima, efecto invernadero, cambio climático, sus pruebas y cómo frenarlo.', en:'Composition and layers of the atmosphere, weather versus climate, the greenhouse effect, climate change, its evidence and how to curb it.', ca:"Composició i capes de l'atmosfera, temps davant de clima, efecte hivernacle, canvi climàtic, les seves proves i com frenar-lo." },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'atmosfera-clima',
    },
    {
      id: 'climograma-test', emoji: '🌧️', gradient: 'from-blue-600 to-red-700',
      titulo: { es:'Climograma (con el juego)', en:'Climate Graph (with the game)', ca:'Climograma (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: climogramas generados de los siete climas; reconoce el clima, la amplitud térmica, los meses secos y el hemisferio.', en:'Using the game mechanic: generated climate graphs for seven climates; recognise the climate, temperature range, dry months and hemisphere.', ca:'Amb la mecànica del joc: climogrames generats dels set climes; reconeix el clima, l’amplitud tèrmica, els mesos secs i l’hemisferi.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'climograma-test',
    },
    {
      id: 'el-tiempo-test', emoji: '🌦️', gradient: 'from-sky-500 to-indigo-700',
      titulo: { es:'El Tiempo (con el juego)', en:'The Weather (with the game)', ca:'El Temps (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: lee una previsión —tarjeta de app, gráfica por horas o radar de lluvia— y decide qué ropa llevar y si hace falta paraguas.', en:'Using the game mechanic: read a forecast — app card, hourly chart or rain radar — and decide what to wear and whether you need an umbrella.', ca:'Amb la mecànica del joc: llegeix una previsió —targeta d’app, gràfica per hores o radar de pluja— i decideix quina roba portar i si cal paraigua.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'el-tiempo-test',
    },
  ],
  'salud-enfermedad': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-rose-500 to-red-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Bacterias y virus, cómo se contagian, las defensas del cuerpo, vacunas y antibióticos, y enfermedades no infecciosas.', en:'Bacteria and viruses, how they spread, the body\'s defences, vaccines and antibiotics, and non-infectious diseases.', ca:'Bacteris i virus, com es contagien, les defenses del cos, vacunes i antibiòtics, i malalties no infeccioses.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'salud-enfermedad',
    },
    {
      id: 'brote-test', emoji: '🦠', gradient: 'from-rose-500 to-red-700',
      titulo: { es:'¡Brote! (con el juego)', en:'Outbreak! (with the game)', ca:'Brot! (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: microbios dibujados, qué causa cada enfermedad y cómo se contagia, antibióticos, defensas, inmunidad y brotes.', en:'Using the game mechanic: drawn microbes, what causes each disease and how it spreads, antibiotics, defences, immunity and outbreaks.', ca:'Amb la mecànica del joc: microbis dibuixats, què causa cada malaltia i com s’encomana, antibiòtics, defenses, immunitat i brots.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'brote-test',
    },
  ],
  'placas-tectonicas': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-orange-600 to-red-800',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Capas de la Tierra, tipos de bordes de placa, terremotos, volcanes y la deriva continental de Wegener.', en:'Earth\'s layers, types of plate boundaries, earthquakes, volcanoes and Wegener\'s continental drift.', ca:'Capes de la Terra, tipus de vores de placa, terratrèmols, volcans i la deriva continental de Wegener.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'placas-tectonicas',
    },
    {
      id: 'placas-movimiento-test', emoji: '🌋', gradient: 'from-red-600 to-orange-800',
      titulo: { es:'Placas en Movimiento (con el juego)', en:'Moving Plates (with the game)', ca:'Plaques en Moviment (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: un corte de la Tierra con las placas y sus flechas; tipos de borde, relieve, subducción y ejemplos reales.', en:'Using the game mechanic: a cross-section of the Earth with the plates and their arrows; boundary types, landforms, subduction and real examples.', ca:'Amb la mecànica del joc: un tall de la Terra amb les plaques i les seves fletxes; tipus de vora, relleu, subducció i exemples reals.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'placas-movimiento-test',
    },
  ],
  'celula': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-green-500 to-teal-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Células procariotas y eucariotas, orgánulos, diferencias animal/vegetal, fotosíntesis y división celular.', en:'Prokaryotic and eukaryotic cells, organelles, animal/plant differences, photosynthesis and cell division.', ca:'Cèl·lules procariotes i eucariotes, orgànuls, diferències animal/vegetal, fotosíntesi i divisió cel·lular.' },
      detalles: { es:['1 nivel (ESO)','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['1 level (Secondary)','10 questions','Multiple choice','Explanation after each answer'], ca:['1 nivell (ESO)','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'celula',
    },
    {
      id: 'microscopio-test', emoji: '🔬', gradient: 'from-cyan-600 to-teal-800',
      titulo: { es:'La Célula (con el juego)', en:'The Cell (with the game)', ca:'La Cèl·lula (amb el joc)' },
      descripcion: { es:'Con la mecánica de Bajo el Microscopio: toca sobre el dibujo el orgánulo que se te pide, en una célula animal o vegetal.', en:'Using the Under the Microscope mechanic: tap the organelle you are asked for on the diagram, in an animal or plant cell.', ca:'Amb la mecànica de Sota el Microscopi: toca sobre el dibuix l\'orgànul que se\'t demana, en una cèl·lula animal o vegetal.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Por nombre o por función'], en:['3 levels','10 questions','No timer','By name or by function'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Pel nom o per la funció'] },
      path: 'microscopio-test',
    },
  ],
  'cuerpo-humano': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-red-500 to-rose-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Los aparatos y sistemas del cuerpo —digestivo, circulatorio, respiratorio, nervioso, excretor, locomotor, endocrino y reproductor— y los sentidos.', en:'The body’s systems — digestive, circulatory, respiratory, nervous, excretory, musculoskeletal, endocrine and reproductive — and the senses.', ca:'Els aparells i sistemes del cos —digestiu, circulatori, respiratori, nerviós, excretor, locomotor, endocrí i reproductor— i els sentits.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'cuerpo-humano',
    },
    {
      id: 'rayos-x-test', emoji: '🧠', gradient: 'from-indigo-700 to-slate-900',
      titulo: { es:'Rayos X', en:'X-Ray', ca:'Raigs X' },
      descripcion: { es:'Con la mecánica del juego: toca la silueta del cuerpo donde crees que está el órgano pedido.', en:'Using the game mechanic: tap the body silhouette where you think the requested organ is.', ca:'Amb la mecànica del joc: toca la silueta del cos on creus que és l\'òrgan demanat.' },
      detalles: { es:['10 preguntas','Sin cronómetro','Acierto o fallo','Con el juego'], en:['10 questions','No timer','Right or wrong','With the game'], ca:['10 preguntes','Sense cronòmetre','Encert o error','Amb el joc'] },
      path: 'rayos-x-test',
    },
  ],
  'seres-vivos': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-emerald-500 to-green-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Los 5 reinos, clasificación de animales, plantas, hongos y bacterias. Vertebrados e invertebrados.', en:'The 5 kingdoms, classification of animals, plants, fungi and bacteria. Vertebrates and invertebrates.', ca:'Els 5 regnes, classificació d\'animals, plantes, fongs i bacteris. Vertebrats i invertebrats.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'seres-vivos',
    },
    {
      id: 'clave-dicotomica-test', emoji: '🔎', gradient: 'from-green-500 to-emerald-700',
      titulo: { es:'Clave dicotómica (con el juego)', en:'Dichotomous Key (with the game)', ca:'Clau dicotòmica (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: clasifica animales y plantas siguiendo la clave pregunta a pregunta, leyendo sus rasgos.', en:'Using the game mechanic: classify animals and plants by following the key question by question, reading their features.', ca:'Amb la mecànica del joc: classifica animals i plantes seguint la clau pregunta a pregunta, llegint-ne els trets.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'clave-dicotomica-test',
    },
  ],
  'ecosistemas': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-teal-500 to-emerald-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Cadenas y redes tróficas, biomas del planeta, adaptaciones animales y relaciones entre especies.', en:'Food chains and webs, planet biomes, animal adaptations and species relationships.', ca:'Cadenes i xarxes tròfiques, biomes del planeta, adaptacions animals i relacions entre espècies.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'ecosistemas',
    },
    {
      id: 'cadena-alimentaria-test', emoji: '🌿', gradient: 'from-lime-600 to-green-800',
      titulo: { es:'Cadena Alimentaria', en:'Food Chain', ca:'Cadena Alimentària' },
      descripcion: { es:'Con la mecánica del juego: elige el rol trófico de cada organismo (productor, consumidor o descomponedor) a partir de un dato real.', en:'Using the game mechanic: pick each organism\'s trophic role (producer, consumer or decomposer) from a real fact.', ca:'Amb la mecànica del joc: tria el rol tròfic de cada organisme (productor, consumidor o descomponedor) a partir d\'una dada real.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'cadena-alimentaria-test',
    },
  ],
  'genetica': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-purple-500 to-violet-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'ADN, cromosomas, genes, leyes de Mendel, mutaciones, ingeniería genética y clonación.', en:'DNA, chromosomes, genes, Mendel\'s laws, mutations, genetic engineering and cloning.', ca:'ADN, cromosomes, gens, lleis de Mendel, mutacions, enginyeria genètica i clonació.' },
      detalles: { es:['1 nivel (ESO)','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['1 level (Secondary)','10 questions','Multiple choice','Explanation after each answer'], ca:['1 nivell (ESO)','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'genetica',
    },
    {
      id: 'genetica-test', emoji: '🧬', gradient: 'from-emerald-500 to-green-700',
      titulo: { es:'Genética (con el juego)', en:'Genetics (with the game)', ca:'Genètica (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: predice la descendencia de un cruce con el cuadro de Punnett, deduce el genotipo de los padres y resuelve casos de dominancia incompleta.', en:'Using the game mechanic: predict the offspring of a cross with the Punnett square, deduce the parents\' genotype and solve incomplete dominance cases.', ca:'Amb la mecànica del joc: prediu la descendència d\'un encreuament amb el quadre de Punnett, dedueix el genotip dels pares i resol casos de dominància incompleta.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Cuadro de Punnett'], en:['3 levels','10 questions','No timer','Punnett square'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Quadre de Punnett'] },
      path: 'genetica-test',
    },
  ],
  'nutricion': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-lime-500 to-green-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Macronutrientes, vitaminas liposolubles e hidrosolubles, dieta mediterránea y alimentación saludable.', en:'Macronutrients, fat-soluble and water-soluble vitamins, Mediterranean diet and healthy eating.', ca:'Macronutrients, vitamines liposolubles i hidrosolubles, dieta mediterrània i alimentació saludable.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'nutricion',
    },
    {
      id: 'lee-la-etiqueta-test', emoji: '🏷️', gradient: 'from-lime-500 to-emerald-700',
      titulo: { es:'Lee la Etiqueta (con el juego)', en:'Read the Label (with the game)', ca:'Llegeix l’Etiqueta (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: etiquetas nutricionales reales del súper; azúcar y sal por 100 g y por ración, terrones y semáforo nutricional.', en:'Using the game mechanic: real supermarket nutrition labels; sugar and salt per 100 g and per serving, sugar cubes and traffic-light labels.', ca:'Amb la mecànica del joc: etiquetes nutricionals reals del súper; sucre i sal per 100 g i per ració, terrossos i semàfor nutricional.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'lee-la-etiqueta-test',
    },
  ],
  'evolucion': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-lime-600 to-green-800',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Darwin, selección natural, adaptación, los pinzones de Galápagos y Lamarck frente a Darwin.', en:'Darwin, natural selection, adaptation, the Galápagos finches and Lamarck versus Darwin.', ca:'Darwin, selecció natural, adaptació, els pinsans de Galápagos i Lamarck davant Darwin.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'evolucion',
    },
    {
      id: 'arbol-vida-test', emoji: '🦒', gradient: 'from-lime-500 to-emerald-700',
      titulo: { es:'Árbol de la Vida (con el juego)', en:'Tree of Life (with the game)', ca:'Arbre de la Vida (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: árboles evolutivos dibujados, Darwin frente a Lamarck, órganos y la historia de la vida.', en:'Using the game mechanic: drawn evolutionary trees, Darwin versus Lamarck, organs and the history of life.', ca:'Amb la mecànica del joc: arbres evolutius dibuixats, Darwin davant Lamarck, òrgans i la història de la vida.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'arbol-vida-test',
    },
  ],
  'fuerzas': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-yellow-500 to-orange-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Leyes de Newton, masa y peso, velocidad, gravedad y rozamiento.', en:'Newton\'s laws, mass and weight, speed, gravity and friction.', ca:'Lleis de Newton, massa i pes, velocitat, gravetat i fricció.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'fuerzas',
    },
    {
      id: 'fuerza-neta-test', emoji: '🧭', gradient: 'from-sky-500 to-blue-700',
      titulo: { es:'Fuerza Neta', en:'Net Force', ca:'Força Neta' },
      descripcion: { es:'Con la mecánica del juego: suma las fuerzas del diagrama y elige la dirección resultante.', en:'Using the game mechanic: add the forces in the diagram and pick the resultant direction.', ca:'Amb la mecànica del joc: suma les forces del diagrama i tria la direcció resultant.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'fuerza-neta-test',
    },
    {
      id: 'balanza-test', emoji: '⚖️', gradient: 'from-teal-500 to-emerald-700',
      titulo: { es:'Palancas y Momentos', en:'Levers & Moments', ca:'Palanques i Moments' },
      descripcion: { es:'Con la mecánica del juego: coloca el peso a la distancia que equilibra la balanza (momento = peso × distancia).', en:'Using the game mechanic: place the weight at the distance that balances the scale (moment = weight × distance).', ca:'Amb la mecànica del joc: col·loca el pes a la distància que equilibra la balança (moment = pes × distància).' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'balanza-test',
    },
  ],
  'energia': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-green-500 to-teal-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Tipos de energía, transformaciones, fuentes renovables y no renovables, rendimiento y potencia.', en:'Energy types, transformations, renewable and non-renewable sources, efficiency and power.', ca:'Tipus d\'energia, transformacions, fonts renovables i no renovables, rendiment i potència.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'energia',
    },
    {
      id: 'cadena-energia-test', emoji: '🔆', gradient: 'from-green-500 to-yellow-600',
      titulo: { es:'Cadena de energía (con el juego)', en:'Energy Chain (with the game)', ca:'Cadena d’energia (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: formas de energía, qué transforma cada aparato, cadenas de transformaciones, rendimiento y Ep = m·g·h.', en:'Using the game mechanic: forms of energy, what each device transforms, chains of transformations, efficiency and Ep = m·g·h.', ca:'Amb la mecànica del joc: formes d’energia, què transforma cada aparell, cadenes de transformacions, rendiment i Ep = m·g·h.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'cadena-energia-test',
    },
  ],
  'electricidad': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-amber-500 to-yellow-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Corriente, tensión, resistencia, ley de Ohm, circuitos serie y paralelo, conductores y magnetismo.', en:'Current, voltage, resistance, Ohm\'s law, series and parallel circuits, conductors and magnetism.', ca:'Corrent, tensió, resistència, llei d\'Ohm, circuits sèrie i paral·lel, conductors i magnetisme.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'electricidad',
    },
    {
      id: 'circuito-cerrado-test', emoji: '💡', gradient: 'from-amber-500 to-orange-700',
      titulo: { es:'Circuito Cerrado', en:'Circuit Complete', ca:'Circuit Complet' },
      descripcion: { es:'Con la mecánica del juego: predice si cada bombilla brilla apagada, tenue o a tope, según el interruptor y si están en serie o en paralelo.', en:'Using the game mechanic: predict whether each bulb is off, dim or at full brightness, based on the switch and whether they\'re in series or parallel.', ca:'Amb la mecànica del joc: prediu si cada bombeta brilla apagada, tènue o a tota potència, segons l\'interruptor i si són en sèrie o en paral·lel.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'circuito-cerrado-test',
    },
  ],
  'ondas-luz': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-blue-500 to-cyan-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Ondas mecánicas y electromagnéticas, sonido, luz, reflexión, refracción y espectro electromagnético.', en:'Mechanical and electromagnetic waves, sound, light, reflection, refraction and electromagnetic spectrum.', ca:'Ones mecàniques i electromagnètiques, so, llum, reflexió, refracció i espectre electromagnètic.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'ondas-luz',
    },
    {
      id: 'rayo-de-luz-test', emoji: '🔦', gradient: 'from-rose-500 to-fuchsia-700',
      titulo: { es:'Rayo de Luz', en:'Light Beam', ca:'Raig de Llum' },
      descripcion: { es:'Con la mecánica del juego: sigue un rayo láser por espejos a 45° y di por qué salida sale. Es la ley de la reflexión: el rayo sale con el mismo ángulo con el que llega.', en:'Using the game mechanic: follow a laser beam through 45° mirrors and say which exit it leaves by. It’s the law of reflection: the beam leaves at the same angle it arrives.', ca:'Amb la mecànica del joc: segueix un raig làser per miralls a 45° i digues per quina sortida surt. És la llei de la reflexió: el raig surt amb el mateix angle amb què arriba.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'rayo-de-luz-test',
    },
  ],
  'presion-fluidos': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-sky-500 to-indigo-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Presión y superficie, presión hidrostática, principios de Pascal y Arquímedes, flotación y presión atmosférica.', en:'Pressure and area, hydrostatic pressure, Pascal and Archimedes, floating and atmospheric pressure.', ca:'Pressió i superfície, pressió hidrostàtica, principis de Pascal i Arquimedes, flotació i pressió atmosfèrica.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'presion-fluidos',
    },
    {
      id: 'flota-o-se-hunde-test', emoji: '🚢', gradient: 'from-sky-500 to-blue-700',
      titulo: { es:'¿Flota o se hunde? (con el juego)', en:'Float or Sink? (with the game)', ca:'Sura o s’enfonsa? (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: objetos reales en ocho líquidos; predice si flotan, calcula su densidad y qué parte queda sumergida.', en:'Using the game mechanic: real objects in eight liquids; predict whether they float, work out their density and how much is submerged.', ca:'Amb la mecànica del joc: objectes reals en vuit líquids; prediu si suren, calcula’n la densitat i quina part queda submergida.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'flota-o-se-hunde-test',
    },
  ],
  'calor-temperatura': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-orange-500 to-red-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Qué distingue el calor de la temperatura, escalas Celsius y Kelvin, dilatación, las tres formas de transmisión, equilibrio térmico y calor específico.', en:'What tells heat from temperature, Celsius and Kelvin scales, expansion, the three transfer routes, thermal equilibrium and specific heat.', ca:'Què distingeix la calor de la temperatura, escales Celsius i Kelvin, dilatació, les tres formes de transmissió, equilibri tèrmic i calor específica.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'calor-temperatura',
    },
    {
      id: 'termometro-test', emoji: '🌡️', gradient: 'from-rose-500 to-orange-700',
      titulo: { es:'Termómetro (con el juego)', en:'Thermometer (with the game)', ca:'Termòmetre (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: el termómetro de dos escalas, mezclas de agua dibujadas, Q = m · c · ΔT y transmisión del calor.', en:'Using the game mechanic: the two-scale thermometer, drawn water mixes, Q = m · c · ΔT and heat transfer.', ca:'Amb la mecànica del joc: el termòmetre de dues escales, barreges d’aigua dibuixades, Q = m · c · ΔT i transmissió de la calor.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'termometro-test',
    },
  ],
  dinamica: [
    {
      id: 'examen', emoji: '📝', gradient: 'from-orange-500 to-red-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Leyes de Newton, peso y masa, suma de fuerzas, rozamiento, plano inclinado, tensiones, momento lineal e impulso, fuerza centrípeta y gravitación.', en:'Newton’s laws, weight and mass, adding forces, friction, inclined planes, tension, momentum and impulse, centripetal force and gravitation.', ca:'Lleis de Newton, pes i massa, suma de forces, fregament, pla inclinat, tensions, moment lineal i impuls, força centrípeta i gravitació.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'dinamica',
    },
    {
      id: 'newton-accion-test', emoji: '🍎', gradient: 'from-red-500 to-amber-700',
      titulo: { es:'Newton en Acción (con el juego)', en:'Newton in Action (with the game)', ca:'Newton en Acció (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: la caja con sus fuerzas dibujadas; segunda ley, rozamiento, plano inclinado y ascensor.', en:'Using the game mechanic: the box with its forces drawn; second law, friction, inclined planes and lifts.', ca:'Amb la mecànica del joc: la caixa amb les seves forces dibuixades; segona llei, fregament, pla inclinat i ascensor.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'newton-accion-test',
    },
  ],
  'enlace-quimico': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-violet-500 to-indigo-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Iónico, covalente y metálico; propiedades de cada tipo de sustancia; electronegatividad, polaridad, geometría RPECV, hibridación y fuerzas intermoleculares.', en:'Ionic, covalent and metallic; properties of each type of substance; electronegativity, polarity, VSEPR shapes, hybridisation and intermolecular forces.', ca:'Iònic, covalent i metàl·lic; propietats de cada tipus de substància; electronegativitat, polaritat, geometria RPECV, hibridació i forces intermoleculars.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'enlace-quimico',
    },
    {
      id: 'que-enlace-test', emoji: '🔗', gradient: 'from-blue-600 to-emerald-700',
      titulo: { es:'¿Qué Enlace? (con el juego)', en:'Which Bond? (with the game)', ca:'Quin Enllaç? (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: la tabla periódica con los elementos marcados; tipo de enlace, sustancias, propiedades, iones y fórmulas.', en:'Using the game mechanic: the periodic table with the elements marked; bond type, substances, properties, ions and formulas.', ca:'Amb la mecànica del joc: la taula periòdica amb els elements marcats; tipus d’enllaç, substàncies, propietats, ions i fórmules.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'que-enlace-test',
    },
  ],
  'quimica-organica': [
    {
      id: 'examen', emoji: '📝', gradient: 'from-amber-600 to-orange-800',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Hidrocarburos, nomenclatura IUPAC, alcoholes, aldehídos, cetonas, ácidos, ésteres y aminas, isomería y reacciones de combustión, adición y polimerización.', en:'Hydrocarbons, IUPAC naming, alcohols, aldehydes, ketones, acids, esters and amines, isomerism and combustion, addition and polymerisation reactions.', ca:'Hidrocarburs, nomenclatura IUPAC, alcohols, aldehids, cetones, àcids, èsters i amines, isomeria i reaccions de combustió, addició i polimerització.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'quimica-organica',
    },
    {
      id: 'cadena-carbono-test', emoji: '⛓️', gradient: 'from-zinc-600 to-emerald-700',
      titulo: { es:'Cadena de Carbono (con el juego)', en:'Carbon Chain (with the game)', ca:'Cadena de Carboni (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: moléculas dibujadas para reconocer su familia, nombrarlas, escribir su fórmula y encontrar isómeros.', en:'Using the game mechanic: drawn molecules to recognise their family, name them, write their formula and find isomers.', ca:'Amb la mecànica del joc: molècules dibuixades per reconèixer-ne la família, anomenar-les, escriure’n la fórmula i trobar isòmers.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'cadena-carbono-test',
    },
  ],
  estequiometria: [
    {
      id: 'examen', emoji: '📝', gradient: 'from-emerald-500 to-teal-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Mol, masa molar y número de Avogadro, leyes ponderales, gases ideales, cálculos estequiométricos con reactivo limitante, pureza y rendimiento, y concentración.', en:'Moles, molar mass and Avogadro’s number, mass laws, ideal gases, stoichiometry with limiting reactant, purity and yield, and concentration.', ca:'Mol, massa molar i nombre d’Avogadro, lleis ponderals, gasos ideals, càlculs estequiomètrics amb reactiu limitant, puresa i rendiment, i concentració.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'estequiometria',
    },
    {
      id: 'receta-quimica-test', emoji: '🥣', gradient: 'from-amber-500 to-orange-700',
      titulo: { es:'La Receta Química (con el juego)', en:'The Chemical Recipe (with the game)', ca:'La Recepta Química (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: la ecuación ajustada en fichas; masa molar, moles, proporciones, gramos y reactivo limitante.', en:'Using the game mechanic: the balanced equation as tiles; molar mass, moles, ratios, grams and limiting reactant.', ca:'Amb la mecànica del joc: l’equació ajustada en fitxes; massa molar, mols, proporcions, grams i reactiu limitant.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'receta-quimica-test',
    },
  ],
  movimiento: [
    {
      id: 'examen', emoji: '📝', gradient: 'from-sky-500 to-blue-700',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Trayectoria, distancia y desplazamiento, velocidad media, MRU y MRUA con sus ecuaciones y gráficas, caída libre y movimiento circular.', en:'Path, distance and displacement, average speed, uniform and accelerated motion with equations and graphs, free fall and circular motion.', ca:'Trajectòria, distància i desplaçament, velocitat mitjana, MRU i MRUA amb les seves equacions i gràfiques, caiguda lliure i moviment circular.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'movimiento',
    },
    {
      id: 'lee-el-movimiento-test', emoji: '🏁', gradient: 'from-sky-500 to-pink-600',
      titulo: { es:'Lee el movimiento (con el juego)', en:'Read the Motion (with the game)', ca:'Llegeix el moviment (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: gráficas x-t y v-t generadas; qué hace el móvil, velocidad y aceleración con la pendiente y distancia con el área.', en:'Using the game mechanic: generated x-t and v-t graphs; what the object does, velocity and acceleration from the slope and distance from the area.', ca:'Amb la mecànica del joc: gràfiques x-t i v-t generades; què fa el mòbil, velocitat i acceleració amb el pendent i distància amb l’àrea.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'lee-el-movimiento-test',
    },
  ],
  maquinas: [
    {
      id: 'examen', emoji: '📝', gradient: 'from-slate-500 to-amber-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Las máquinas simples y sus tres grados de palanca, poleas y polipastos, engranajes y correas, y los mecanismos que transforman el movimiento.', en:'Simple machines and the three classes of lever, pulleys and block and tackle, gears and belts, and the mechanisms that transform motion.', ca:'Les màquines simples i els tres graus de palanca, politges i polispastos, engranatges i corretges, i els mecanismes que transformen el moviment.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'maquinas',
    },
    {
      id: 'engranajes-test', emoji: '⚙️', gradient: 'from-slate-500 to-amber-600',
      titulo: { es:'Engranajes (con el juego)', en:'Gears (with the game)', ca:'Engranatges (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: trenes de engranajes generados; hacia dónde gira la última rueda, si va más rápida y a cuántas rpm.', en:'Using the game mechanic: generated gear trains; which way the last gear turns, whether it is faster and at how many rpm.', ca:'Amb la mecànica del joc: trens d’engranatges generats; cap a on gira l’última roda, si va més ràpida i a quantes rpm.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'engranajes-test',
    },
  ],
  formulacion: [
    {
      id: 'examen', emoji: '📝', gradient: 'from-emerald-500 to-teal-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Leer una fórmula, valencias y números de oxidación, óxidos, hidruros, hidróxidos y sales, y las reglas para nombrarlos.', en:'Reading a formula, valencies and oxidation numbers, oxides, hydrides, hydroxides and salts, and the rules for naming them.', ca:"Llegir una fórmula, valències i números d'oxidació, òxids, hidrurs, hidròxids i sals, i les regles per anomenar-los." },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'formulacion',
    },
    {
      id: 'nombra-compuesto-test', emoji: '🔣', gradient: 'from-emerald-500 to-teal-700',
      titulo: { es:'Nombra el compuesto (con el juego)', en:'Name the Compound (with the game)', ca:'Anomena el compost (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: de nombre a fórmula y de fórmula a nombre en óxidos, hidruros, sales, hidróxidos y oxoácidos, con el cruce de valencias.', en:'Using the game mechanic: from name to formula and back for oxides, hydrides, salts, hydroxides and oxoacids, with the valency swap.', ca:'Amb la mecànica del joc: de nom a fórmula i de fórmula a nom en òxids, hidrurs, sals, hidròxids i oxoàcids, amb l’encreuament de valències.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'nombra-compuesto-test',
    },
  ],
  disoluciones: [
    {
      id: 'examen', emoji: '📝', gradient: 'from-cyan-500 to-blue-600',
      titulo: { es:'Examen', en:'Exam', ca:'Examen' },
      descripcion: { es:'Soluto y disolvente, solubilidad y saturación, y los tres modos de medir la concentración: g/L, porcentaje en masa y molaridad.', en:'Solute and solvent, solubility and saturation, and the three ways of measuring concentration: g/L, mass percentage and molarity.', ca:'Solut i dissolvent, solubilitat i saturació, i les tres maneres de mesurar la concentració: g/L, percentatge en massa i molaritat.' },
      detalles: { es:['2 niveles','10 preguntas','Opción múltiple','Explicación tras cada respuesta'], en:['2 levels','10 questions','Multiple choice','Explanation after each answer'], ca:['2 nivells','10 preguntes','Opció múltiple','Explicació després de cada resposta'] },
      path: 'disoluciones',
    },
    {
      id: 'prepara-disolucion-test', emoji: '💧', gradient: 'from-violet-500 to-fuchsia-700',
      titulo: { es:'Prepara la Disolución (con el juego)', en:'Make the Solution (with the game)', ca:'Prepara la Dissolució (amb el joc)' },
      descripcion: { es:'Con la mecánica del juego: vasos de precipitados dibujados; g/L, % en masa, solubilidad, diluir y molaridad.', en:'Using the game mechanic: drawn beakers; g/L, % by mass, solubility, dilution and molarity.', ca:'Amb la mecànica del joc: gots de precipitats dibuixats; g/L, % en massa, solubilitat, diluir i molaritat.' },
      detalles: { es:['3 niveles','10 preguntas','Sin cronómetro','Con el juego'], en:['3 levels','10 questions','No timer','With the game'], ca:['3 nivells','10 preguntes','Sense cronòmetre','Amb el joc'] },
      path: 'prepara-disolucion-test',
    },
  ],
}

export default function QuimicaTema() {  const { lang, localPath } = useLang()
  const en = lang === 'en', ca = lang === 'ca'
  const { tema } = useParams()

  const temasMeta = TEMAS_META[lang] || TEMAS_META.es
  const meta = temasMeta[tema]

  const disc = getDisciplina(disciplinaDeTema(tema))
  const discPath = `/estudiar/${disc.id}`

  if (!meta) return <Navigate to={localPath('/estudiar')} replace />

  const modos = [
    ...(MODOS_POR_TEMA[tema] || []),
    ...ciclosPorTema(tema).map(c => ({
      id: c.id, emoji: c.emoji, gradient: c.gradient,
      titulo: c.label, descripcion: c.descripcion,
      detalles: {
        es: [nivelesChip(c.niveles, 'es'), `${c.total} pasos`, 'Antes o después'],
        en: [nivelesChip(c.niveles, 'en'), `${c.total} steps`, 'Before or after'],
        ca: [nivelesChip(c.niveles, 'ca'), `${c.total} passos`, 'Abans o després'],
      },
      path: `ciclo/${c.id}`,
    })),
    ...diagnosticosPorTema(tema).map(d => ({
      id: `diag-${d.id}`, emoji: '💉', gradient: 'from-cyan-500 to-teal-700',
      titulo: {
        es: `Diagnóstico: ${d.titulo.es}`, en: `Diagnosis: ${d.titulo.en}`, ca: `Diagnòstic: ${d.titulo.ca}`,
      },
      descripcion: {
        es: 'Descarta candidatos con pistas científicas progresivas hasta dar con el correcto. Otra forma de repasar el mismo temario.',
        en: 'Rule out candidates with progressive science clues until you find the right one. Another way to revise the same content.',
        ca: 'Descarta candidats amb pistes científiques progressives fins a trobar el correcte. Una altra manera de repassar el mateix temari.',
      },
      detalles: {
        es: ['Deducción', `${d.candidatos.length} candidatos`, 'Sin cronómetro'],
        en: ['Deduction', `${d.candidatos.length} candidates`, 'No timer'],
        ca: ['Deducció', `${d.candidatos.length} candidats`, 'Sense cronòmetre'],
      },
      path: `diagnostico/${d.id}`,
    })),
  ]
  const discLabel = disc.label[lang] ?? disc.label.es
  // Contenido propio del tema (resumen + puntos clave), si lo tiene. Da a la
  // página una landing con texto único y una meta más específica.
  const cMeta = contenidoMeta(tema, lang)
  const metaDesc = cMeta?.desc || meta.descripcion
  const pageMeta = <PageMeta title={cMeta?.title || meta.titulo} description={metaDesc} path={`${discPath}/${tema}`} lang={lang} />
  const courseSchema = <CourseSchema name={meta.titulo} description={metaDesc} path={`${discPath}/${tema}`} lang={lang} subject={discLabel} />
  const breadcrumb = <BreadcrumbSchema lang={lang} items={[
    { name: en ? 'Study' : ca ? 'Estudiar' : 'Estudiar', path: '/estudiar' },
    { name: discLabel, path: discPath },
    { name: meta.titulo, path: `${discPath}/${tema}` },
  ]} />

  function getLabel(obj) {
    return lang === 'en' ? obj.en : lang === 'ca' ? obj.ca : obj.es
  }

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      {pageMeta}{courseSchema}{breadcrumb}
      <div className="max-w-2xl mx-auto w-full mb-6">
        <p className="text-white/30 text-xs mb-4">
          <Link to={localPath('/estudiar')} className="inline-block text-center hover:text-white/60 transition-colors">
            {ca ? 'Estudiar' : en ? 'Study' : 'Estudiar'}
          </Link>
          {' / '}
          <Link to={localPath(discPath)} className="inline-block text-center hover:text-white/60 transition-colors">
            {discLabel}
          </Link>
          {' / '}
          <span className="text-white/50">{meta.titulo}</span>
        </p>

        <div className="flex items-center gap-4">
          <span className="text-5xl">{meta.emoji}</span>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{meta.titulo}</h1>
            <p className="text-white/40 text-sm mt-0.5">{meta.descripcion}</p>
          </div>
        </div>
      </div>

      <ContenidoTema tema={tema} lang={lang} />

      <div className="max-w-2xl mx-auto w-full space-y-4">
        <p className="text-white/30 text-xs uppercase tracking-widest font-semibold">
          {ca ? 'Proves disponibles' : en ? 'Available tests' : 'Pruebas disponibles'}
        </p>

        {modos.map(modo => (
          <Link
            key={modo.id}
            to={localPath(modo.ruta ?? `/examen/${modo.path}`)} state={{ backPath: `${discPath}/${tema}` }}
            className="block w-full group relative rounded-2xl overflow-hidden text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/40"
          >
            <div className={`bg-gradient-to-br ${modo.gradient} p-6`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl">{modo.emoji}</span>
                    <h3 className="font-black text-white text-xl">{getLabel(modo.titulo)}</h3>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed mb-4">{getLabel(modo.descripcion)}</p>
                  <div className="flex flex-wrap gap-2">
                    {getLabel(modo.detalles).map(d => (
                      <span key={d} className="text-xs font-semibold bg-black/25 text-white/80 px-2.5 py-1 rounded-full border border-white/10">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                    <span className="text-white font-black text-lg">→</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Material en papel de este tema, si lo hay: imprimiblesDeTema
          decide, y si no hay nada este bloque no pinta nada. */}
      <div className="max-w-2xl mx-auto w-full mt-10">
        <RecursosDelTema materia={disc.id} tema={tema} />
      </div>
    </div>
  )
}
