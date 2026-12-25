// 24 mujeres científicas para el 11 de febrero (Día Internacional de la Mujer y
// la Niña en la Ciencia): el tablero de /juegos/quien-es-quien/cientificas y la
// página /recursos/cientificas, con las cartas para imprimir.
//
// Cada carta enseña lo que hace falta para deducir (campo, país y año en que
// nació, y si ganó el Nobel), así que se puede jugar sin conocer a ninguna. Por
// eso los datos tienen que ser los que daría cualquier enciclopedia:
//   ano     año de nacimiento; `cuando` (y `corto`, en la carta) si no se sabe
//           el año exacto: `ano` es entonces aproximado y solo sirve para ordenar
//   pais    donde nació, con el nombre que tiene hoy (Marie Curie, Polonia)
//   campos  a qué se dedicó; dos si de verdad fueron dos
//   tema    lo suyo, en dos palabras: para la ficha, no para el juego
//   nobel   si ganó el premio, de lo que sea (Maathai, el de la Paz)
//   pista   lo que hizo, sin decir quién es: es la primera pista del juego
//   bio     lo que se cuenta al descubrirla
// Solo mujeres que ya murieron: se dibuja su retrato (rostros.js y caras.js).

const T = (es, en, ca) => ({ es, en, ca })

// `a`: «se dedicó a…»; `pregunta`: la del juego
export const CAMPOS = {
  mates:    { nombre: T('Matemáticas', 'Maths', 'Matemàtiques'), a: T('a las matemáticas', 'in maths', 'a les matemàtiques'), pregunta: T('¿Se dedicó a las matemáticas?', 'Did she work in maths?', 'Es va dedicar a les matemàtiques?') },
  astro:    { nombre: T('Astronomía', 'Astronomy', 'Astronomia'), a: T('a la astronomía', 'in astronomy', 'a l’astronomia'), pregunta: T('¿Se dedicó a la astronomía?', 'Did she work in astronomy?', 'Es va dedicar a l’astronomia?') },
  fisica:   { nombre: T('Física', 'Physics', 'Física'), a: T('a la física', 'in physics', 'a la física'), pregunta: T('¿Se dedicó a la física?', 'Did she work in physics?', 'Es va dedicar a la física?') },
  quimica:  { nombre: T('Química', 'Chemistry', 'Química'), a: T('a la química', 'in chemistry', 'a la química'), pregunta: T('¿Se dedicó a la química?', 'Did she work in chemistry?', 'Es va dedicar a la química?') },
  bio:      { nombre: T('Biología', 'Biology', 'Biologia'), a: T('a la biología', 'in biology', 'a la biologia'), pregunta: T('¿Se dedicó a la biología?', 'Did she work in biology?', 'Es va dedicar a la biologia?') },
  medicina: { nombre: T('Medicina', 'Medicine', 'Medicina'), a: T('a la medicina', 'in medicine', 'a la medicina'), pregunta: T('¿Se dedicó a la medicina?', 'Did she work in medicine?', 'Es va dedicar a la medicina?') },
  tecno:    { nombre: T('Tecnología', 'Technology', 'Tecnologia'), a: T('a la tecnología', 'in technology', 'a la tecnologia'), pregunta: T('¿Se dedicó a la tecnología?', 'Did she work in technology?', 'Es va dedicar a la tecnologia?') },
}

export const LUGARES = {
  alemania:  { europa: true, nombre: T('Alemania', 'Germany', 'Alemanya'), en: T('en Alemania', 'in Germany', 'a Alemanya') },
  austria:   { europa: true, nombre: T('Austria', 'Austria', 'Àustria'), en: T('en Austria', 'in Austria', 'a Àustria') },
  china:     { europa: false, nombre: T('China', 'China', 'Xina'), en: T('en China', 'in China', 'a la Xina') },
  egipto:    { europa: false, nombre: T('Egipto', 'Egypt', 'Egipte'), en: T('en Egipto', 'in Egypt', 'a Egipte') },
  eeuu:      { europa: false, nombre: T('Estados Unidos', 'United States', 'Estats Units'), corto: T('EE. UU.', 'USA', 'EUA'), en: T('en Estados Unidos', 'in the United States', 'als Estats Units') },
  espana:    { europa: true, nombre: T('España', 'Spain', 'Espanya'), en: T('en España', 'in Spain', 'a Espanya') },
  francia:   { europa: true, nombre: T('Francia', 'France', 'França'), en: T('en Francia', 'in France', 'a França') },
  italia:    { europa: true, nombre: T('Italia', 'Italy', 'Itàlia'), en: T('en Italia', 'in Italy', 'a Itàlia') },
  kenia:     { europa: false, nombre: T('Kenia', 'Kenya', 'Kenya'), en: T('en Kenia', 'in Kenya', 'a Kenya') },
  polonia:   { europa: true, nombre: T('Polonia', 'Poland', 'Polònia'), en: T('en Polonia', 'in Poland', 'a Polònia') },
  uk:        { europa: true, nombre: T('Reino Unido', 'United Kingdom', 'Regne Unit'), corto: T('R. Unido', 'UK', 'R. Unit'), en: T('en el Reino Unido', 'in the United Kingdom', 'al Regne Unit') },
}

// Con qué seguir después de cada una: un tema o un juego de Tuthor
export const SIGUE = {
  '/estudiar/matematicas/geometria': T('Geometría', 'Geometry', 'Geometria'),
  '/estudiar/matematicas/multiplicaciones': T('Multiplicaciones', 'Multiplication', 'Multiplicacions'),
  '/estudiar/matematicas/algebra': T('Álgebra', 'Algebra', 'Àlgebra'),
  '/estudiar/fisica/energia': T('La energía', 'Energy', 'L’energia'),
  '/estudiar/fisica/ondas-luz': T('Ondas y luz', 'Waves and light', 'Ones i llum'),
  '/estudiar/quimica/tabla-periodica': T('La tabla periódica', 'The periodic table', 'La taula periòdica'),
  '/estudiar/quimica/atomos-moleculas': T('Átomos y moléculas', 'Atoms and molecules', 'Àtoms i molècules'),
  '/estudiar/biologia/celula': T('La célula', 'The cell', 'La cèl·lula'),
  '/estudiar/biologia/cuerpo-humano': T('El cuerpo humano', 'The human body', 'El cos humà'),
  '/estudiar/biologia/salud-enfermedad': T('Salud y enfermedad', 'Health and disease', 'Salut i malaltia'),
  '/estudiar/biologia/seres-vivos': T('Los seres vivos', 'Living things', 'Els éssers vius'),
  '/estudiar/biologia/evolucion': T('La evolución', 'Evolution', 'L’evolució'),
  '/estudiar/biologia/genetica': T('El ADN y la genética', 'DNA and genetics', 'L’ADN i la genètica'),
  '/estudiar/biologia/ecosistemas': T('Los ecosistemas', 'Ecosystems', 'Els ecosistemes'),
  '/estudiar/geologia/sistema-solar': T('El sistema solar', 'The Solar System', 'El sistema solar'),
  '/juegos/tabla-verdad': T('Lógica: Tabla de Verdad', 'Logic: Truth Table', 'Lògica: Taula de Veritat'),
}

export const CIENTIFICAS = [
  {
    id: 'hipatia', nombre: T('Hipatia de Alejandría', 'Hypatia of Alexandria', 'Hipàtia d’Alexandria'), color: '#b45309',
    ano: 360, cuando: T('siglo IV', '4th century', 'segle IV'), corto: T('s. IV', '4th c.', 's. IV'), pais: 'egipto', campos: ['mates', 'astro'], sigue: '/estudiar/matematicas/geometria',
    tema: T('geometría y astros', 'geometry and the stars', 'geometria i astres'),
    pista: T('Enseñaba matemáticas y astronomía en Alejandría hace unos 1.600 años.', 'She taught maths and astronomy in Alexandria about 1,600 years ago.', 'Ensenyava matemàtiques i astronomia a Alexandria fa uns 1.600 anys.'),
    bio: T('Es la primera matemática de cuya vida sabemos bastante. Explicaba los grandes libros de geometría de su época a alumnos que venían de lejos. Una multitud la asesinó hacia el año 415, en plena lucha por el poder en la ciudad.',
      'She is the first woman mathematician whose life we know quite a lot about. She explained the great geometry books of her time to students who came from far away. A mob murdered her around the year 415, in the middle of a power struggle in the city.',
      'És la primera matemàtica de la vida de la qual sabem força coses. Explicava els grans llibres de geometria de la seva època a alumnes que venien de lluny. Una multitud la va assassinar cap a l’any 415, en plena lluita pel poder a la ciutat.'),
  },
  {
    id: 'hildegarda', nombre: T('Hildegarda de Bingen', 'Hildegard of Bingen', 'Hildegarda de Bingen'), color: '#14532d',
    ano: 1098, pais: 'alemania', campos: ['medicina'], sigue: '/estudiar/biologia/salud-enfermedad',
    tema: T('plantas medicinales', 'medicinal plants', 'plantes medicinals'),
    pista: T('Dirigía un convento en la Edad Media y escribió para qué servían cientos de plantas.', 'She ran a convent in the Middle Ages and wrote down what hundreds of plants were good for.', 'Dirigia un convent a l’edat mitjana i va escriure per a què servien centenars de plantes.'),
    bio: T('En sus libros de medicina explicaba remedios con hierbas y hablaba del cuerpo de las mujeres, algo rarísimo en el siglo XII. También componía música que se sigue cantando hoy.',
      'In her medical books she explained herbal remedies and wrote about women’s bodies, something very rare in the 12th century. She also composed music that is still sung today.',
      'En els seus llibres de medicina explicava remeis amb herbes i parlava del cos de les dones, una cosa raríssima al segle XII. També componia música que avui encara es canta.'),
  },
  {
    id: 'merian', nombre: 'Maria Sibylla Merian', color: '#be185d',
    ano: 1647, pais: 'alemania', campos: ['bio'], sigue: '/estudiar/biologia/seres-vivos',
    tema: T('insectos', 'insects', 'insectes'),
    pista: T('Dibujó paso a paso cómo una oruga se convierte en mariposa.', 'She drew, step by step, how a caterpillar turns into a butterfly.', 'Va dibuixar pas a pas com una eruga es converteix en papallona.'),
    bio: T('Criaba orugas en casa para ver qué salía de ellas, cuando mucha gente creía que los insectos nacían del barro. Con 52 años viajó con su hija a Surinam, en América del Sur, para estudiar los de la selva.',
      'She raised caterpillars at home to see what came out of them, at a time when many people thought insects were born from mud. At 52 she travelled with her daughter to Suriname, in South America, to study those of the rainforest.',
      'Criava erugues a casa per veure què en sortia, quan molta gent creia que els insectes naixien del fang. Amb 52 anys va viatjar amb la seva filla a Surinam, a l’Amèrica del Sud, per estudiar els de la selva.'),
  },
  {
    id: 'chatelet', nombre: 'Émilie du Châtelet', color: '#4c1d95',
    ano: 1706, pais: 'francia', campos: ['fisica', 'mates'], sigue: '/estudiar/fisica/energia',
    tema: T('la energía', 'energy', 'l’energia'),
    pista: T('Tradujo al francés el gran libro de Newton, y su traducción todavía se lee.', 'She translated Newton’s great book into French, and her translation is still read.', 'Va traduir al francès el gran llibre de Newton, i la seva traducció encara es llegeix.'),
    bio: T('También defendió, con experimentos de bolas que caen sobre arcilla, que si algo va el doble de rápido lleva el cuádruple de energía. Terminó la traducción poco antes de morir, con 42 años.',
      'She also argued, using experiments with balls dropped onto clay, that something moving twice as fast carries four times as much energy. She finished the translation shortly before she died, aged 42.',
      'També va defensar, amb experiments de boles que cauen sobre argila, que si una cosa va el doble de ràpid porta el quàdruple d’energia. Va acabar la traducció poc abans de morir, amb 42 anys.'),
  },
  {
    id: 'casamayor', nombre: 'María Andresa Casamayor', color: '#9a3412',
    ano: 1720, pais: 'espana', campos: ['mates'], sigue: '/estudiar/matematicas/multiplicaciones',
    tema: T('aritmética', 'arithmetic', 'aritmètica'),
    pista: T('Con 17 años escribió un libro para aprender a sumar, restar, multiplicar y dividir.', 'At 17 she wrote a book for learning to add, subtract, multiply and divide.', 'Amb 17 anys va escriure un llibre per aprendre a sumar, restar, multiplicar i dividir.'),
    bio: T('Lo firmó con nombre de hombre, Casandro Mamés de La Marca y Araioa: son las mismas letras que «María Andresa Casamayor de La Coma», en otro orden. Es el primer libro de ciencia escrito por una mujer en España que se conserva. Fue maestra de niñas en Zaragoza.',
      'She signed it with a man’s name, Casandro Mamés de La Marca y Araioa: the same letters as “María Andresa Casamayor de La Coma” in a different order. It is the oldest surviving science book written by a woman in Spain. She taught girls in Zaragoza.',
      'El va signar amb nom d’home, Casandro Mamés de La Marca y Araioa: són les mateixes lletres que «María Andresa Casamayor de La Coma», en un altre ordre. És el primer llibre de ciència escrit per una dona a Espanya que es conserva. Va ser mestra de nenes a Saragossa.'),
  },
  {
    id: 'herschel', nombre: 'Caroline Herschel', color: '#1e3a8a',
    ano: 1750, pais: 'alemania', campos: ['astro'], sigue: '/estudiar/geologia/sistema-solar',
    tema: T('cometas', 'comets', 'cometes'),
    pista: T('Descubrió ocho cometas mirando el cielo noche tras noche.', 'She discovered eight comets by watching the sky night after night.', 'Va descobrir vuit cometes mirant el cel nit rere nit.'),
    bio: T('Era cantante y dejó los escenarios para ayudar a su hermano a construir telescopios en Inglaterra. El rey le puso un sueldo: fue la primera mujer que cobró por hacer ciencia.',
      'She was a singer and left the stage to help her brother build telescopes in England. The king gave her a salary: she was the first woman to be paid for doing science.',
      'Era cantant i va deixar els escenaris per ajudar el seu germà a construir telescopis a Anglaterra. El rei li va posar un sou: va ser la primera dona que va cobrar per fer ciència.'),
  },
  {
    id: 'anning', nombre: 'Mary Anning', color: '#166534',
    ano: 1799, pais: 'uk', campos: ['bio'], sigue: '/estudiar/biologia/evolucion',
    tema: T('fósiles', 'fossils', 'fòssils'),
    pista: T('Buscaba fósiles en los acantilados y encontró reptiles marinos de la época de los dinosaurios.', 'She hunted for fossils on the cliffs and found sea reptiles from the time of the dinosaurs.', 'Buscava fòssils als penya-segats i va trobar rèptils marins de l’època dels dinosaures.'),
    bio: T('Con 12 años desenterró un ictiosaurio, un reptil que nadaba en el mar hace unos 200 millones de años. Vendía sus fósiles a los sabios de la época, que muchas veces presentaban el hallazgo sin decir quién lo había hecho.',
      'At 12 she dug up an ichthyosaur, a reptile that swam in the sea about 200 million years ago. She sold her fossils to the scholars of the day, who often presented the find without saying who had made it.',
      'Amb 12 anys va desenterrar un ictiosaure, un rèptil que nedava al mar fa uns 200 milions d’anys. Venia els seus fòssils als savis de l’època, que moltes vegades presentaven la troballa sense dir qui l’havia feta.'),
  },
  {
    id: 'lovelace', nombre: 'Ada Lovelace', color: '#4c1d95',
    ano: 1815, pais: 'uk', campos: ['mates', 'tecno'], sigue: '/juegos/tabla-verdad',
    tema: T('programación', 'programming', 'programació'),
    pista: T('Escribió el primer programa de ordenador cuando aún no había ordenadores.', 'She wrote the first computer program before there were any computers.', 'Va escriure el primer programa d’ordinador quan encara no hi havia ordinadors.'),
    bio: T('Era para la máquina analítica, un aparato de ruedas dentadas que Charles Babbage diseñó y nunca terminó de construir. Fue la primera en ver que una máquina así serviría para algo más que hacer cuentas: también podría componer música.',
      'It was for the analytical engine, a machine made of gears that Charles Babbage designed and never finished building. She was the first to see that a machine like that could do more than sums: it could also compose music.',
      'Era per a la màquina analítica, un aparell de rodes dentades que Charles Babbage va dissenyar i mai no va acabar de construir. Va ser la primera a veure que una màquina així serviria per a alguna cosa més que fer comptes: també podria compondre música.'),
  },
  {
    id: 'aleu', nombre: 'Dolors Aleu', color: '#0f766e',
    ano: 1857, pais: 'espana', campos: ['medicina'], sigue: '/estudiar/biologia/cuerpo-humano',
    tema: T('mujeres y niños', 'women and children', 'dones i infants'),
    pista: T('Fue la primera mujer licenciada en Medicina en España.', 'She was the first woman to graduate in medicine in Spain.', 'Va ser la primera dona llicenciada en Medicina a Espanya.'),
    bio: T('Estudió en Barcelona, y su padre le pagaba dos escoltas para que nadie la molestara de camino a clase. Después abrió su propia consulta y atendió durante más de dos décadas a mujeres y niños.',
      'She studied in Barcelona, and her father paid two bodyguards so that nobody would bother her on the way to class. She then opened her own surgery and looked after women and children for more than two decades.',
      'Va estudiar a Barcelona, i el seu pare li pagava dos escortes perquè ningú no la molestés de camí a classe. Després va obrir la seva pròpia consulta i va atendre durant més de dues dècades dones i infants.'),
  },
  {
    id: 'marie_curie', nombre: 'Marie Curie', color: '#4a044e', nobel: true,
    ano: 1867, pais: 'polonia', campos: ['fisica', 'quimica'], sigue: '/estudiar/quimica/tabla-periodica',
    tema: T('radiactividad', 'radioactivity', 'radioactivitat'),
    pista: T('Descubrió dos elementos, el polonio y el radio, y ganó dos premios en dos ciencias distintas.', 'She discovered two elements, polonium and radium, and won two prizes in two different sciences.', 'Va descobrir dos elements, el poloni i el radi, i va guanyar dos premis en dues ciències diferents.'),
    bio: T('En su país las mujeres no podían ir a la universidad: estudió a escondidas y después se marchó a París. Es la única persona con un Nobel de Física y otro de Química. En la Primera Guerra Mundial llevó al frente coches con aparatos de rayos X para los heridos.',
      'In her country women could not go to university: she studied in secret and then moved to Paris. She is the only person with a Nobel Prize in Physics and another in Chemistry. In the First World War she took cars with X-ray machines to the front for the wounded.',
      'Al seu país les dones no podien anar a la universitat: va estudiar d’amagat i després se’n va anar a París. És l’única persona amb un Nobel de Física i un altre de Química. A la Primera Guerra Mundial va portar al front cotxes amb aparells de raigs X per als ferits.'),
  },
  {
    id: 'meitner', nombre: 'Lise Meitner', color: '#334155',
    ano: 1878, pais: 'austria', campos: ['fisica'], sigue: '/estudiar/quimica/atomos-moleculas',
    tema: T('fisión nuclear', 'nuclear fission', 'fissió nuclear'),
    pista: T('Explicó cómo se parte en dos el núcleo de un átomo.', 'She explained how the nucleus of an atom splits in two.', 'Va explicar com es parteix en dos el nucli d’un àtom.'),
    bio: T('Se llama fisión nuclear. Era de familia judía, tuvo que huir de la Alemania nazi en 1938 y lo resolvió en Suecia, paseando por la nieve con su sobrino. El Nobel se lo dieron solo a su compañero Otto Hahn. El elemento 109, el meitnerio, lleva su nombre.',
      'It is called nuclear fission. She came from a Jewish family, had to flee Nazi Germany in 1938 and worked it out in Sweden, on a walk in the snow with her nephew. Only her colleague Otto Hahn was given the Nobel Prize. Element 109, meitnerium, is named after her.',
      'Se’n diu fissió nuclear. Era de família jueva, va haver de fugir de l’Alemanya nazi el 1938 i ho va resoldre a Suècia, passejant per la neu amb el seu nebot. El Nobel només el van donar al seu company Otto Hahn. L’element 109, el meitneri, porta el seu nom.'),
  },
  {
    id: 'noether', nombre: 'Emmy Noether', color: '#7c2d12',
    ano: 1882, pais: 'alemania', campos: ['mates'], sigue: '/estudiar/matematicas/algebra',
    tema: T('álgebra y simetrías', 'algebra and symmetry', 'àlgebra i simetries'),
    pista: T('Demostró que detrás de cada simetría hay algo que nunca cambia, como la energía.', 'She proved that behind every symmetry there is something that never changes, such as energy.', 'Va demostrar que darrere de cada simetria hi ha alguna cosa que no canvia mai, com l’energia.'),
    bio: T('Durante años dio clase en la universidad sin cobrar y con el nombre de un compañero en el cartel, porque no dejaban enseñar a una mujer. Su teorema se usa hoy en toda la física.',
      'For years she lectured at the university without pay and with a colleague’s name on the notice, because a woman was not allowed to teach. Her theorem is used today throughout physics.',
      'Durant anys va fer classe a la universitat sense cobrar i amb el nom d’un company al cartell, perquè no deixaven ensenyar a una dona. El seu teorema es fa servir avui a tota la física.'),
  },
  {
    id: 'ruiz_robles', nombre: 'Ángela Ruiz Robles', color: '#9d174d',
    ano: 1895, pais: 'espana', campos: ['tecno'], sigue: null,
    tema: T('libro mecánico', 'mechanical book', 'llibre mecànic'),
    pista: T('Era maestra e inventó un libro mecánico, antepasado del libro electrónico.', 'She was a teacher and invented a mechanical book, an ancestor of the e-book.', 'Era mestra i va inventar un llibre mecànic, avantpassat del llibre electrònic.'),
    bio: T('Lo patentó en 1949 para que sus alumnos llevaran menos peso en la cartera: las lecciones iban en bobinas que se cambiaban según la asignatura. Nunca llegó a fabricarse para las escuelas.',
      'She patented it in 1949 so that her pupils would have lighter schoolbags: the lessons came on reels that were swapped for each subject. It was never manufactured for schools.',
      'El va patentar el 1949 perquè els seus alumnes portessin menys pes a la cartera: les lliçons anaven en bobines que es canviaven segons l’assignatura. No es va arribar a fabricar mai per a les escoles.'),
  },
  {
    id: 'curie_irene', nombre: 'Irène Joliot-Curie', color: '#312e81', nobel: true,
    ano: 1897, pais: 'francia', campos: ['quimica'], sigue: '/estudiar/quimica/atomos-moleculas',
    tema: T('radiactividad artificial', 'artificial radioactivity', 'radioactivitat artificial'),
    pista: T('Consiguió fabricar los primeros elementos radiactivos artificiales.', 'She managed to make the first artificial radioactive elements.', 'Va aconseguir fabricar els primers elements radioactius artificials.'),
    bio: T('Con 17 años ya hacía radiografías a los heridos de la Primera Guerra Mundial con su madre, Marie Curie. Ganó el Nobel de Química en 1935 junto a su marido, Frédéric Joliot.',
      'At 17 she was already X-raying the wounded of the First World War with her mother, Marie Curie. She won the 1935 Nobel Prize in Chemistry with her husband, Frédéric Joliot.',
      'Amb 17 anys ja feia radiografies als ferits de la Primera Guerra Mundial amb la seva mare, Marie Curie. Va guanyar el Nobel de Química el 1935 amb el seu marit, Frédéric Joliot.'),
  },
  {
    id: 'hopper', nombre: 'Grace Hopper', color: '#1e40af',
    ano: 1906, pais: 'eeuu', campos: ['tecno'], sigue: '/juegos/tabla-verdad',
    tema: T('programación', 'programming', 'programació'),
    pista: T('Creó uno de los primeros programas que traducen nuestras órdenes al lenguaje del ordenador.', 'She created one of the first programs that translate our instructions into the computer’s language.', 'Va crear un dels primers programes que tradueixen les nostres ordres al llenguatge de l’ordinador.'),
    bio: T('Ese tipo de programa se llama compilador, y gracias a él se programa con palabras en vez de con números. Fue contraalmirante de la Marina de Estados Unidos y se jubiló con 79 años.',
      'That kind of program is called a compiler, and thanks to it we can program with words instead of numbers. She was a rear admiral in the US Navy and retired at 79.',
      'Aquest tipus de programa es diu compilador, i gràcies a ell es programa amb paraules en lloc de números. Va ser contraalmirall de la Marina dels Estats Units i es va jubilar amb 79 anys.'),
  },
  {
    id: 'levi_montalcini', nombre: 'Rita Levi-Montalcini', color: '#0f766e', nobel: true,
    ano: 1909, pais: 'italia', campos: ['medicina'], sigue: '/estudiar/biologia/celula',
    tema: T('el sistema nervioso', 'the nervous system', 'el sistema nerviós'),
    pista: T('Descubrió la sustancia que hace crecer a las células nerviosas.', 'She discovered the substance that makes nerve cells grow.', 'Va descobrir la substància que fa créixer les cèl·lules nervioses.'),
    bio: T('Las leyes fascistas la echaron de la universidad por ser judía. Montó un laboratorio en su dormitorio y siguió investigando con huevos de gallina. Ganó el Nobel de Medicina en 1986 y vivió 103 años.',
      'Fascist laws threw her out of the university for being Jewish. She set up a laboratory in her bedroom and carried on doing research with hens’ eggs. She won the Nobel Prize in Medicine in 1986 and lived to be 103.',
      'Les lleis feixistes la van fer fora de la universitat per ser jueva. Va muntar un laboratori al seu dormitori i va continuar investigant amb ous de gallina. Va guanyar el Nobel de Medicina el 1986 i va viure 103 anys.'),
  },
  {
    id: 'wu', nombre: 'Chien-Shiung Wu', color: '#b91c1c',
    ano: 1912, pais: 'china', campos: ['fisica'], sigue: '/estudiar/quimica/atomos-moleculas',
    tema: T('el núcleo del átomo', 'the atomic nucleus', 'el nucli de l’àtom'),
    pista: T('Un experimento suyo con átomos muy fríos demostró que la naturaleza distingue la izquierda de la derecha.', 'One of her experiments with very cold atoms proved that nature can tell left from right.', 'Un experiment seu amb àtoms molt freds va demostrar que la natura distingeix l’esquerra de la dreta.'),
    bio: T('Era la prueba de una idea de dos compañeros. A ellos les dieron el Nobel en 1957; a ella, no. De pequeña fue a una escuela para niñas que había fundado su padre.',
      'It was the proof of an idea put forward by two colleagues. They were given the Nobel Prize in 1957; she was not. As a child she went to a school for girls that her father had founded.',
      'Era la prova d’una idea de dos companys. A ells els van donar el Nobel el 1957; a ella, no. De petita va anar a una escola per a nenes que havia fundat el seu pare.'),
  },
  {
    id: 'lamarr', nombre: 'Hedy Lamarr', color: '#831843',
    ano: 1914, pais: 'austria', campos: ['tecno'], sigue: '/estudiar/fisica/ondas-luz',
    tema: T('comunicaciones por radio', 'radio communications', 'comunicacions per ràdio'),
    pista: T('Actriz de cine que inventó una radio que salta de frecuencia para que nadie la bloquee.', 'A film actress who invented a radio that hops between frequencies so that nobody can jam it.', 'Actriu de cinema que va inventar una ràdio que salta de freqüència perquè ningú no la bloquegi.'),
    bio: T('La ideó con un músico, George Antheil, para guiar torpedos en la Segunda Guerra Mundial, y la patentaron en 1942. El Bluetooth de hoy también va saltando de una frecuencia a otra.',
      'She came up with it together with a musician, George Antheil, to guide torpedoes in the Second World War, and they patented it in 1942. Today’s Bluetooth also hops from one frequency to another.',
      'La va idear amb un músic, George Antheil, per guiar torpedes a la Segona Guerra Mundial, i la van patentar el 1942. El Bluetooth d’avui també va saltant d’una freqüència a una altra.'),
  },
  {
    id: 'johnson', nombre: 'Katherine Johnson', color: '#1d4ed8',
    ano: 1918, pais: 'eeuu', campos: ['mates'], sigue: '/estudiar/geologia/sistema-solar',
    tema: T('vuelos espaciales', 'space flights', 'vols espacials'),
    pista: T('Calculó a mano el camino de los primeros vuelos espaciales de su país.', 'She calculated by hand the path of her country’s first space flights.', 'Va calcular a mà el camí dels primers vols espacials del seu país.'),
    bio: T('Trabajaba en la NASA. Antes de dar la vuelta a la Tierra, el astronauta John Glenn pidió que fuera ella quien repasara los números del ordenador. Había empezado en una oficina solo para mujeres negras, separada de las demás.',
      'She worked at NASA. Before orbiting the Earth, the astronaut John Glenn asked for her to check the computer’s numbers. She had started out in an office only for Black women, separate from the others.',
      'Treballava a la NASA. Abans de fer la volta a la Terra, l’astronauta John Glenn va demanar que fos ella qui repassés els números de l’ordinador. Havia començat en una oficina només per a dones negres, separada de les altres.'),
  },
  {
    id: 'rosalind_franklin', nombre: 'Rosalind Franklin', color: '#1e40af',
    ano: 1920, pais: 'uk', campos: ['quimica', 'bio'], sigue: '/estudiar/biologia/genetica',
    tema: T('la forma del ADN', 'the shape of DNA', 'la forma de l’ADN'),
    pista: T('Consiguió con rayos X la imagen que reveló la forma del ADN.', 'Using X-rays, she obtained the image that revealed the shape of DNA.', 'Va aconseguir amb raigs X la imatge que va revelar la forma de l’ADN.'),
    bio: T('James Watson y Francis Crick usaron la imagen, sin que ella lo supiera, para proponer la doble hélice. Les dieron el Nobel en 1962, cuatro años después de que ella muriera. También estudió los virus y el carbón.',
      'James Watson and Francis Crick used the image, without her knowing, to propose the double helix. They were given the Nobel Prize in 1962, four years after her death. She also studied viruses and coal.',
      'James Watson i Francis Crick van fer servir la imatge, sense que ella ho sabés, per proposar la doble hèlix. Els van donar el Nobel el 1962, quatre anys després de la seva mort. També va estudiar els virus i el carbó.'),
  },
  {
    id: 'rubin', nombre: 'Vera Rubin', color: '#312e81',
    ano: 1928, pais: 'eeuu', campos: ['astro'], sigue: '/estudiar/geologia/sistema-solar',
    tema: T('galaxias', 'galaxies', 'galàxies'),
    pista: T('Midió cómo giran las galaxias y encontró pruebas de que existe la materia oscura.', 'She measured how galaxies spin and found evidence that dark matter exists.', 'Va mesurar com giren les galàxies i va trobar proves que existeix la matèria fosca.'),
    bio: T('Vio que las estrellas de los bordes giran casi tan deprisa como las de dentro: tiene que haber mucha materia que no vemos. En 1965 fue la primera mujer con permiso oficial para observar desde Monte Palomar, donde ni siquiera había aseo de mujeres.',
      'She saw that the stars at the edges move almost as fast as those further in: there must be a lot of matter we cannot see. In 1965 she was the first woman officially allowed to observe at Palomar, where there was not even a women’s toilet.',
      'Va veure que les estrelles de les vores giren gairebé tan de pressa com les de dins: hi ha d’haver molta matèria que no veiem. El 1965 va ser la primera dona amb permís oficial per observar des de Mont Palomar, on ni tan sols hi havia lavabo de dones.'),
  },
  {
    id: 'goodall', nombre: 'Jane Goodall', color: '#3f6212',
    ano: 1934, pais: 'uk', campos: ['bio'], sigue: '/estudiar/biologia/evolucion',
    tema: T('chimpancés', 'chimpanzees', 'ximpanzés'),
    pista: T('Vivió entre chimpancés y vio que ellos también fabrican herramientas.', 'She lived among chimpanzees and saw that they make tools too.', 'Va viure entre ximpanzés i va veure que ells també fabriquen eines.'),
    bio: T('En Tanzania observó cómo pelaban ramitas para pescar termitas: hasta entonces se creía que solo las personas hacían herramientas. A cada animal le ponía un nombre en vez de un número.',
      'In Tanzania she watched them strip twigs to fish for termites: until then people thought only humans made tools. She gave each animal a name instead of a number.',
      'A Tanzània va observar com pelaven branquetes per pescar tèrmits: fins aleshores es creia que només les persones feien eines. A cada animal li posava un nom en lloc d’un número.'),
  },
  {
    id: 'margarita_salas', nombre: 'Margarita Salas', color: '#9d174d',
    ano: 1938, pais: 'espana', campos: ['bio', 'quimica'], sigue: '/estudiar/biologia/genetica',
    tema: T('copiar el ADN', 'copying DNA', 'copiar l’ADN'),
    pista: T('Descubrió en un virus una proteína que sirve para copiar el ADN millones de veces.', 'In a virus, she discovered a protein that can copy DNA millions of times.', 'Va descobrir en un virus una proteïna que serveix per copiar l’ADN milions de vegades.'),
    bio: T('Gracias a ella, una muestra diminuta ya sirve para analizar un ADN: se usa en hospitales, en la policía científica y en arqueología. Nació en Asturias, trabajó en Nueva York con Severo Ochoa y volvió a España para investigar y enseñar.',
      'Thanks to it, a tiny sample is enough to analyse DNA: it is used in hospitals, in forensic science and in archaeology. She was born in Asturias, worked in New York with Severo Ochoa and came back to Spain to do research and teach.',
      'Gràcies a ella, una mostra minúscula ja serveix per analitzar un ADN: es fa servir en hospitals, a la policia científica i en arqueologia. Va néixer a Astúries, va treballar a Nova York amb Severo Ochoa i va tornar a Espanya per investigar i ensenyar.'),
  },
  {
    id: 'maathai', nombre: 'Wangari Maathai', color: '#15803d', nobel: true,
    ano: 1940, pais: 'kenia', campos: ['bio'], sigue: '/estudiar/biologia/ecosistemas',
    tema: T('bosques', 'forests', 'boscos'),
    pista: T('Puso en marcha la plantación de decenas de millones de árboles en su país.', 'She started a movement that planted tens of millions of trees in her country.', 'Va posar en marxa la plantació de desenes de milions d’arbres al seu país.'),
    bio: T('Los plantaban mujeres de los pueblos, que así tenían leña, sombra y un pequeño sueldo. Era bióloga y en 2004 ganó el Nobel de la Paz: fue la primera mujer africana en conseguirlo.',
      'They were planted by village women, who got firewood, shade and a small wage in return. She was a biologist and in 2004 won the Nobel Peace Prize: the first African woman to do so.',
      'Els plantaven dones dels pobles, que així tenien llenya, ombra i un petit sou. Era biòloga i el 2004 va guanyar el Nobel de la Pau: va ser la primera dona africana a aconseguir-lo.'),
  },
].map(c => ({ ...c, atributos: { genero: 'mujer' } })) // lo mira Retrato

export const nombreDe = (c, lang) => (typeof c.nombre === 'string' ? c.nombre : c.nombre[lang] ?? c.nombre.es)
