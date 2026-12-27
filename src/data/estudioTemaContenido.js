// Contenido propio (resumen + puntos clave) de las páginas de estudio por tema
// de ciencias. Existe para que esas páginas NO sean una plantilla vacía
// (descripción de una línea + tarjetas de examen), sino una landing con
// contenido único que merece indexarse. La misma fuente la usan:
//   · QuimicaTema.jsx  → pinta el bloque de contenido
//   · scripts/seoMeta.mjs → resuelve title/description para el prerender
//
// La disciplina de cada tema (y por tanto su URL /estudiar/<disc>/<tema>) sale
// de src/data/ciencias.js (disciplinaDeTema). Ampliar = añadir aquí un tema
// más y su URL ×3 idiomas al sitemap; el test de invariantes obliga a ambas.

import { AMPLIACION } from './temaAmpliado.js'
import { estadistica } from './temaEstadistica.js'
import { AMPLIACION_DIC } from './temaSeoDic.js'
import { DE_GUIAS } from './temaGuias.js'
import { TEMAS_BASICOS } from './temaBasicos.js'
import { ORTOGRAFIA_TEMA } from './temaOrtografia.js'
import { INGLES_TEMA } from './temaIngles.js'
import { MATEMATICAS_TEMA } from './temaMatematicas.js'
import { VOCABULARIO_TEMA } from './temaVocabulario.js'
import { ESTUDIO_EXTRA } from './temaEstudioExtra.js'
import { MATEMATICAS_AMPLIADO } from './temaMatematicasAmpliado.js'
import { INGLES_BASICO } from './temaInglesBasico.js'

export const CONTENIDO_TEMA = {
  'celula': {
    metaTitle: {
      es: 'La Célula: partes, tipos y funciones — resumen y ejercicios',
      en: 'The Cell: parts, types and functions — summary and practice questions',
      ca: 'La Cèl·lula: parts, tipus i funcions — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la célula, sus partes (núcleo, membrana, mitocondrias), la diferencia entre procariotas y eucariotas y entre célula animal y vegetal. Resumen y test.',
      en: 'What the cell is, its parts (nucleus, membrane, mitochondria), the difference between prokaryotes and eukaryotes and between animal and plant cells. Summary and test.',
      ca: 'Què és la cèl·lula, les seves parts (nucli, membrana, mitocondris), la diferència entre procariotes i eucariotes i entre cèl·lula animal i vegetal. Resum i test.',
    },
    resumen: {
      es: [
        'La célula es la unidad más pequeña que tiene vida: todos los seres vivos estamos formados por células, desde una bacteria de una sola célula hasta un ser humano, que tiene billones. Cada célula nace de otra célula, se alimenta, crece y se reproduce.',
        'Hay dos grandes tipos. Las células procariotas, como las de las bacterias, no tienen núcleo y son muy sencillas. Las eucariotas, como las de plantas y animales, guardan su ADN dentro de un núcleo y tienen orgánulos: pequeñas estructuras con una función cada una. Las mitocondrias obtienen energía, los cloroplastos (solo en las plantas) hacen la fotosíntesis y la membrana controla qué entra y qué sale.',
      ],
      en: [
        'The cell is the smallest unit that is alive: every living thing is made of cells, from a single-celled bacterium to a human being, which has trillions. Each cell comes from another cell, feeds, grows and reproduces.',
        'There are two main types. Prokaryotic cells, like those of bacteria, have no nucleus and are very simple. Eukaryotic cells, like those of plants and animals, keep their DNA inside a nucleus and have organelles: small structures each with a job. Mitochondria release energy, chloroplasts (only in plants) carry out photosynthesis, and the membrane controls what goes in and out.',
      ],
      ca: [
        'La cèl·lula és la unitat més petita que té vida: tots els éssers vius estem formats per cèl·lules, des d\'un bacteri d\'una sola cèl·lula fins a un ésser humà, que en té bilions. Cada cèl·lula neix d\'una altra cèl·lula, s\'alimenta, creix i es reprodueix.',
        'Hi ha dos grans tipus. Les cèl·lules procariotes, com les dels bacteris, no tenen nucli i són molt senzilles. Les eucariotes, com les de plantes i animals, guarden el seu ADN dins d\'un nucli i tenen orgànuls: petites estructures amb una funció cadascuna. Els mitocondris obtenen energia, els cloroplasts (només a les plantes) fan la fotosíntesi i la membrana controla què entra i què surt.',
      ],
    },
    puntosClave: {
      es: [
        'La célula es la unidad básica de la vida: todo ser vivo está hecho de células.',
        'Procariotas (sin núcleo, las bacterias) frente a eucariotas (con núcleo, plantas y animales).',
        'El núcleo guarda el ADN, que contiene las instrucciones de la célula.',
        'Las mitocondrias producen la energía; los cloroplastos hacen la fotosíntesis en las plantas.',
        'La membrana rodea la célula y decide qué sustancias entran y salen.',
        'La célula vegetal tiene pared celular y una vacuola grande; la animal, no.',
        'Las células se multiplican dividiéndose en dos (mitosis).',
      ],
      en: [
        'The cell is the basic unit of life: every living thing is made of cells.',
        'Prokaryotes (no nucleus, bacteria) versus eukaryotes (with a nucleus, plants and animals).',
        'The nucleus stores the DNA, which holds the cell\'s instructions.',
        'Mitochondria produce energy; chloroplasts carry out photosynthesis in plants.',
        'The membrane surrounds the cell and decides which substances enter and leave.',
        'The plant cell has a cell wall and a large vacuole; the animal cell does not.',
        'Cells multiply by dividing in two (mitosis).',
      ],
      ca: [
        'La cèl·lula és la unitat bàsica de la vida: tot ésser viu està fet de cèl·lules.',
        'Procariotes (sense nucli, els bacteris) davant d\'eucariotes (amb nucli, plantes i animals).',
        'El nucli guarda l\'ADN, que conté les instruccions de la cèl·lula.',
        'Els mitocondris produeixen l\'energia; els cloroplasts fan la fotosíntesi a les plantes.',
        'La membrana envolta la cèl·lula i decideix quines substàncies entren i surten.',
        'La cèl·lula vegetal té paret cel·lular i un vacúol gran; l\'animal, no.',
        'Les cèl·lules es multipliquen dividint-se en dues (mitosi).',
      ],
    },
  },

  'tabla-periodica': {
    metaTitle: {
      es: 'La Tabla Periódica: grupos, periodos y cómo se lee — resumen y ejercicios',
      en: 'The Periodic Table: groups, periods and how to read it — summary and practice questions',
      ca: 'La Taula Periòdica: grups, períodes i com es llegeix — resum i exercicis',
    },
    metaDesc: {
      es: 'Cómo se ordena la tabla periódica por número atómico, qué son los grupos y los periodos, y por qué los elementos de un mismo grupo se parecen. Resumen y test.',
      en: 'How the periodic table is ordered by atomic number, what groups and periods are, and why elements in the same group behave alike. Summary and test.',
      ca: 'Com s\'ordena la taula periòdica per nombre atòmic, què són els grups i els períodes, i per què els elements d\'un mateix grup s\'assemblen. Resum i test.',
    },
    resumen: {
      es: [
        'La tabla periódica es la manera de ordenar todos los elementos químicos que existen —el oxígeno, el hierro, el oro…— según su número atómico, es decir, el número de protones de su átomo. La ideó Dmitri Mendeléyev en 1869 al darse cuenta de que, colocados en orden, los elementos repetían sus propiedades cada cierto número: de ahí lo de "periódica".',
        'Se lee en filas y columnas. Las filas horizontales se llaman periodos y hay 7. Las columnas verticales se llaman grupos, hay 18, y los elementos de un mismo grupo se comportan de forma parecida: por ejemplo, los del grupo 1 son metales muy reactivos y los del 18 son gases nobles que casi no reaccionan. A grandes rasgos, a la izquierda están los metales y a la derecha, los no metales.',
      ],
      en: [
        'The periodic table is the way of ordering all the chemical elements that exist —oxygen, iron, gold…— by their atomic number, that is, the number of protons in their atom. Dmitri Mendeleev devised it in 1869 when he realised that, placed in order, the elements repeated their properties at regular intervals: hence "periodic".',
        'It is read in rows and columns. The horizontal rows are called periods and there are 7. The vertical columns are called groups, there are 18, and elements in the same group behave alike: for example, those in group 1 are very reactive metals and those in group 18 are noble gases that barely react. Broadly, metals are on the left and non-metals on the right.',
      ],
      ca: [
        'La taula periòdica és la manera d\'ordenar tots els elements químics que existeixen —l\'oxigen, el ferro, l\'or…— segons el seu nombre atòmic, és a dir, el nombre de protons del seu àtom. La va idear Dmitri Mendeléiev el 1869 en adonar-se que, col·locats en ordre, els elements repetien les seves propietats cada cert nombre: d\'aquí el nom de "periòdica".',
        'Es llegeix en files i columnes. Les files horitzontals s\'anomenen períodes i n\'hi ha 7. Les columnes verticals s\'anomenen grups, n\'hi ha 18, i els elements d\'un mateix grup es comporten de manera semblant: per exemple, els del grup 1 són metalls molt reactius i els del 18 són gasos nobles que gairebé no reaccionen. A grans trets, a l\'esquerra hi ha els metalls i a la dreta, els no metalls.',
      ],
    },
    puntosClave: {
      es: [
        'Ordena los elementos por número atómico (el número de protones).',
        'La ideó Mendeléyev en 1869; hoy la tabla tiene 118 elementos.',
        'Periodos = filas horizontales (7); grupos = columnas verticales (18).',
        'Los elementos de un mismo grupo tienen propiedades químicas parecidas.',
        'Metales (izquierda), no metales (derecha) y metaloides (en la frontera).',
        'Cada casilla indica el símbolo, el nombre, el número atómico y la masa atómica.',
        'Grupo 1: alcalinos, muy reactivos; grupo 18: gases nobles, casi inertes.',
      ],
      en: [
        'It orders the elements by atomic number (the number of protons).',
        'Mendeleev devised it in 1869; today the table has 118 elements.',
        'Periods = horizontal rows (7); groups = vertical columns (18).',
        'Elements in the same group have similar chemical properties.',
        'Metals (left), non-metals (right) and metalloids (on the border).',
        'Each box shows the symbol, the name, the atomic number and the atomic mass.',
        'Group 1: alkali metals, very reactive; group 18: noble gases, almost inert.',
      ],
      ca: [
        'Ordena els elements per nombre atòmic (el nombre de protons).',
        'La va idear Mendeléiev el 1869; avui la taula té 118 elements.',
        'Períodes = files horitzontals (7); grups = columnes verticals (18).',
        'Els elements d\'un mateix grup tenen propietats químiques semblants.',
        'Metalls (esquerra), no metalls (dreta) i metal·loides (a la frontera).',
        'Cada casella indica el símbol, el nom, el nombre atòmic i la massa atòmica.',
        'Grup 1: alcalins, molt reactius; grup 18: gasos nobles, gairebé inerts.',
      ],
    },
  },

  'sistema-solar': {
    metaTitle: {
      es: 'El sistema solar: los planetas en orden y sus características',
      en: 'The Solar System: the planets in order and their features',
      ca: 'El sistema solar: els planetes en ordre i les seves característiques',
    },
    metaDesc: {
      es: 'Los 8 planetas del sistema solar en orden, rocosos y gaseosos, con tabla y datos de cada uno. Los planetas enanos, por qué Plutón ya no es planeta, y test.',
      en: 'The 8 planets of the Solar System in order, rocky and gas giants, with a table and facts about each. Dwarf planets, why Pluto is no longer a planet, and a test.',
      ca: 'Els 8 planetes del sistema solar en ordre, rocosos i gasosos, amb taula i dades de cadascun. Els planetes nans, per què Plutó ja no és planeta, i test.',
    },
    resumen: {
      es: [
        'El Sistema Solar es el conjunto formado por el Sol y todo lo que gira a su alrededor: ocho planetas, sus lunas, planetas enanos como Plutón, asteroides y cometas. El Sol es una estrella y concentra casi toda la masa; su gravedad es la que mantiene a todos los cuerpos girando en sus órbitas.',
        'Los planetas se ordenan por su distancia al Sol. Mercurio, Venus, la Tierra y Marte son los planetas rocosos: pequeños y cercanos. Júpiter, Saturno, Urano y Neptuno son los gigantes gaseosos: enormes y lejanos. La Tierra tarda un año en dar una vuelta al Sol (traslación) y un día en girar sobre sí misma (rotación); esa rotación es la que provoca el día y la noche, y la inclinación de su eje, las estaciones.',
      ],
      en: [
        'The Solar System is the Sun together with everything that orbits it: eight planets, their moons, dwarf planets like Pluto, asteroids and comets. The Sun is a star and holds almost all the mass; its gravity is what keeps every body turning in its orbit.',
        'The planets are ordered by their distance from the Sun. Mercury, Venus, Earth and Mars are the rocky planets: small and close. Jupiter, Saturn, Uranus and Neptune are the gas giants: huge and far away. Earth takes a year to go once around the Sun (its orbit) and a day to spin on itself (its rotation); that rotation causes day and night, and the tilt of its axis causes the seasons.',
      ],
      ca: [
        'El Sistema Solar és el conjunt format pel Sol i tot el que gira al seu voltant: vuit planetes, les seves llunes, planetes nans com Plutó, asteroides i cometes. El Sol és una estrella i concentra gairebé tota la massa; la seva gravetat és la que manté tots els cossos girant en les seves òrbites.',
        'Els planetes s\'ordenen per la distància al Sol. Mercuri, Venus, la Terra i Mart són els planetes rocosos: petits i propers. Júpiter, Saturn, Urà i Neptú són els gegants gasosos: enormes i llunyans. La Terra triga un any a fer una volta al Sol (translació) i un dia a girar sobre si mateixa (rotació); aquesta rotació és la que provoca el dia i la nit, i la inclinació del seu eix, les estacions.',
      ],
    },
    puntosClave: {
      es: [
        'El Sol es una estrella y contiene el 99 % de la masa del Sistema Solar.',
        'Ocho planetas: 4 rocosos (Mercurio, Venus, Tierra, Marte) y 4 gaseosos (Júpiter, Saturno, Urano, Neptuno).',
        'La rotación de la Tierra (24 horas) produce el día y la noche.',
        'La traslación (365 días) y la inclinación del eje producen el año y las estaciones.',
        'La Luna es el satélite de la Tierra y gira a su alrededor.',
        'Entre Marte y Júpiter está el cinturón de asteroides.',
        'Plutón se considera un planeta enano desde 2006.',
      ],
      en: [
        'The Sun is a star and holds 99% of the Solar System\'s mass.',
        'Eight planets: 4 rocky (Mercury, Venus, Earth, Mars) and 4 gas (Jupiter, Saturn, Uranus, Neptune).',
        'Earth\'s rotation (24 hours) produces day and night.',
        'The orbit (365 days) and the tilt of the axis produce the year and the seasons.',
        'The Moon is Earth\'s satellite and orbits around it.',
        'Between Mars and Jupiter lies the asteroid belt.',
        'Pluto has been considered a dwarf planet since 2006.',
      ],
      ca: [
        'El Sol és una estrella i conté el 99 % de la massa del Sistema Solar.',
        'Vuit planetes: 4 rocosos (Mercuri, Venus, Terra, Mart) i 4 gasosos (Júpiter, Saturn, Urà, Neptú).',
        'La rotació de la Terra (24 hores) produeix el dia i la nit.',
        'La translació (365 dies) i la inclinació de l\'eix produeixen l\'any i les estacions.',
        'La Lluna és el satèl·lit de la Terra i gira al seu voltant.',
        'Entre Mart i Júpiter hi ha el cinturó d\'asteroides.',
        'Plutó es considera un planeta nan des del 2006.',
      ],
    },
    secciones: [
      {
        titulo: { es: 'Los planetas en orden', en: 'The planets in order', ca: 'Els planetes en ordre' },
        tabla: {
          columnas: {
            es: ['Planeta', 'Tipo', 'Distancia media al Sol', 'Lo que lo distingue'],
            en: ['Planet', 'Type', 'Mean distance from the Sun', 'What makes it stand out'],
            ca: ['Planeta', 'Tipus', 'Distància mitjana al Sol', 'El que el distingeix'],
          },
          filas: [
            [
              { es: '1. Mercurio', en: '1. Mercury', ca: '1. Mercuri' },
              { es: 'rocoso', en: 'rocky', ca: 'rocós' },
              { es: '58 millones de km', en: '58 million km', ca: '58 milions de km' },
              {
                es: 'El más pequeño y el más cercano al Sol',
                en: 'The smallest and the closest to the Sun',
                ca: 'El més petit i el més proper al Sol',
              },
            ],
            [
              { es: '2. Venus', en: '2. Venus', ca: '2. Venus' },
              { es: 'rocoso', en: 'rocky', ca: 'rocós' },
              { es: '108 millones de km', en: '108 million km', ca: '108 milions de km' },
              {
                es: 'El más caliente: su atmósfera atrapa el calor',
                en: 'The hottest: its atmosphere traps the heat',
                ca: 'El més calent: la seva atmosfera atrapa la calor',
              },
            ],
            [
              { es: '3. Tierra', en: '3. Earth', ca: '3. Terra' },
              { es: 'rocoso', en: 'rocky', ca: 'rocós' },
              { es: '150 millones de km', en: '150 million km', ca: '150 milions de km' },
              {
                es: 'Agua líquida en la superficie y vida',
                en: 'Liquid water on the surface, and life',
                ca: 'Aigua líquida a la superfície i vida',
              },
            ],
            [
              { es: '4. Marte', en: '4. Mars', ca: '4. Mart' },
              { es: 'rocoso', en: 'rocky', ca: 'rocós' },
              { es: '228 millones de km', en: '228 million km', ca: '228 milions de km' },
              {
                es: 'El planeta rojo, por el óxido de hierro',
                en: 'The red planet, because of iron oxide',
                ca: 'El planeta vermell, per l’òxid de ferro',
              },
            ],
            [
              { es: '5. Júpiter', en: '5. Jupiter', ca: '5. Júpiter' },
              { es: 'gigante gaseoso', en: 'gas giant', ca: 'gegant gasós' },
              { es: '778 millones de km', en: '778 million km', ca: '778 milions de km' },
              {
                es: 'El más grande; la Gran Mancha Roja es una tormenta',
                en: 'The largest; the Great Red Spot is a storm',
                ca: 'El més gran; la Gran Taca Vermella és una tempesta',
              },
            ],
            [
              { es: '6. Saturno', en: '6. Saturn', ca: '6. Saturn' },
              { es: 'gigante gaseoso', en: 'gas giant', ca: 'gegant gasós' },
              { es: '1.430 millones de km', en: '1,430 million km', ca: '1.430 milions de km' },
              {
                es: 'Los anillos más grandes y visibles',
                en: 'The biggest, most visible rings',
                ca: 'Els anells més grans i visibles',
              },
            ],
            [
              { es: '7. Urano', en: '7. Uranus', ca: '7. Urà' },
              { es: 'gigante helado', en: 'ice giant', ca: 'gegant gelat' },
              { es: '2.870 millones de km', en: '2,870 million km', ca: '2.870 milions de km' },
              {
                es: 'Gira tumbado, con el eje casi horizontal',
                en: 'It spins on its side, with its axis almost horizontal',
                ca: 'Gira ajagut, amb l’eix gairebé horitzontal',
              },
            ],
            [
              { es: '8. Neptuno', en: '8. Neptune', ca: '8. Neptú' },
              { es: 'gigante helado', en: 'ice giant', ca: 'gegant gelat' },
              { es: '4.500 millones de km', en: '4,500 million km', ca: '4.500 milions de km' },
              {
                es: 'El más lejano, con los vientos más fuertes',
                en: 'The farthest, with the strongest winds',
                ca: 'El més llunyà, amb els vents més forts',
              },
            ],
          ],
        },
        lista: {
          es: [
            'Mercurio, Venus, la Tierra y Marte son los planetas interiores o rocosos; Júpiter, Saturno, Urano y Neptuno, los exteriores o gigantes. Entre los dos grupos está el cinturón de asteroides.',
          ],
          en: [
            'Mercury, Venus, Earth and Mars are the inner or rocky planets; Jupiter, Saturn, Uranus and Neptune, the outer or giant planets. Between the two groups lies the asteroid belt.',
          ],
          ca: [
            'Mercuri, Venus, la Terra i Mart són els planetes interiors o rocosos; Júpiter, Saturn, Urà i Neptú, els exteriors o gegants. Entre els dos grups hi ha el cinturó d’asteroides.',
          ],
        },
      },
      {
        titulo: { es: 'Los planetas enanos', en: 'Dwarf planets', ca: 'Els planetes nans' },
        texto: {
          es: [
            'Son cuerpos redondos que giran alrededor del Sol pero no han «limpiado» su órbita de otros objetos. La Unión Astronómica Internacional reconoce cinco: Ceres (en el cinturón de asteroides), Plutón, Haumea, Makemake y Eris (más allá de Neptuno).',
          ],
          en: [
            'They are round bodies that orbit the Sun but have not «cleared» their orbit of other objects. The International Astronomical Union recognises five: Ceres (in the asteroid belt), Pluto, Haumea, Makemake and Eris (beyond Neptune).',
          ],
          ca: [
            'Són cossos rodons que giren al voltant del Sol però no han «netejat» la seva òrbita d’altres objectes. La Unió Astronòmica Internacional en reconeix cinc: Ceres (al cinturó d’asteroides), Plutó, Haumea, Makemake i Eris (més enllà de Neptú).',
          ],
        },
      },
    ],
    preguntas: [
      {
        p: {
          es: '¿Cuántos planetas tiene el sistema solar?',
          en: 'How many planets are in the Solar System?',
          ca: 'Quants planetes té el sistema solar?',
        },
        r: {
          es: 'Ocho: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno, en ese orden desde el Sol.',
          en: 'Eight: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune, in that order from the Sun.',
          ca: 'Vuit: Mercuri, Venus, Terra, Mart, Júpiter, Saturn, Urà i Neptú, en aquest ordre des del Sol.',
        },
      },
      {
        p: {
          es: '¿Por qué Plutón ya no es un planeta?',
          en: 'Why is Pluto no longer a planet?',
          ca: 'Per què Plutó ja no és un planeta?',
        },
        r: {
          es: 'En 2006 la Unión Astronómica Internacional definió qué es un planeta, y una de las condiciones es haber limpiado su órbita. Plutón comparte la suya con muchos otros cuerpos, así que pasó a ser un planeta enano.',
          en: 'In 2006 the International Astronomical Union defined what a planet is, and one of the conditions is having cleared its orbit. Pluto shares its orbit with many other bodies, so it became a dwarf planet.',
          ca: 'El 2006 la Unió Astronòmica Internacional va definir què és un planeta, i una de les condicions és haver netejat la seva òrbita. Plutó comparteix la seva amb molts altres cossos, així que va passar a ser un planeta nan.',
        },
      },
      {
        p: {
          es: '¿Cuál es el planeta más caliente?',
          en: 'Which is the hottest planet?',
          ca: 'Quin és el planeta més calent?',
        },
        r: {
          es: 'Venus, aunque Mercurio esté más cerca del Sol: su atmósfera espesa de dióxido de carbono atrapa el calor (efecto invernadero) y supera los 400 °C.',
          en: 'Venus, even though Mercury is closer to the Sun: its thick carbon dioxide atmosphere traps the heat (greenhouse effect) and goes above 400 °C.',
          ca: 'Venus, encara que Mercuri sigui més a prop del Sol: la seva atmosfera espessa de diòxid de carboni atrapa la calor (efecte hivernacle) i supera els 400 °C.',
        },
      },
    ],
  },

  'cuerpo-humano': {
    metaTitle: {
      es: 'El Cuerpo Humano: aparatos y sistemas — resumen y ejercicios',
      en: 'The Human Body: systems and how they work — summary and practice questions',
      ca: 'El Cos Humà: aparells i sistemes — resum i exercicis',
    },
    metaDesc: {
      es: 'Los sistemas del cuerpo humano —digestivo, respiratorio, circulatorio, nervioso, excretor y locomotor— y qué hace cada uno. Resumen claro y test con explicación.',
      en: 'The systems of the human body —digestive, respiratory, circulatory, nervous, excretory and locomotor— and what each one does. Clear summary and explained test.',
      ca: 'Els sistemes del cos humà —digestiu, respiratori, circulatori, nerviós, excretor i locomotor— i què fa cadascun. Resum clar i test amb explicació.',
    },
    resumen: {
      es: [
        'El cuerpo humano funciona gracias a varios sistemas que trabajan coordinados. El sistema digestivo transforma la comida en nutrientes; el respiratorio toma oxígeno del aire y expulsa dióxido de carbono; y el circulatorio, con el corazón y la sangre, reparte esos nutrientes y ese oxígeno a todas las células.',
        'Otros sistemas completan el trabajo. El sistema nervioso, con el cerebro a la cabeza, recibe información de los sentidos y da órdenes; el excretor elimina los desechos a través de los riñones; y el aparato locomotor, formado por huesos y músculos, sostiene el cuerpo y permite el movimiento. Todos están hechos de órganos, y cada órgano, de tejidos y células.',
      ],
      en: [
        'The human body works thanks to several systems acting together. The digestive system turns food into nutrients; the respiratory system takes oxygen from the air and expels carbon dioxide; and the circulatory system, with the heart and blood, delivers those nutrients and that oxygen to every cell.',
        'Other systems complete the job. The nervous system, led by the brain, receives information from the senses and gives orders; the excretory system removes waste through the kidneys; and the locomotor system, made of bones and muscles, holds the body up and allows movement. All of them are made of organs, and each organ of tissues and cells.',
      ],
      ca: [
        'El cos humà funciona gràcies a diversos sistemes que treballen coordinats. El sistema digestiu transforma el menjar en nutrients; el respiratori pren oxigen de l\'aire i expulsa diòxid de carboni; i el circulatori, amb el cor i la sang, reparteix aquests nutrients i aquest oxigen a totes les cèl·lules.',
        'Altres sistemes completen la feina. El sistema nerviós, amb el cervell al capdavant, rep informació dels sentits i dona ordres; l\'excretor elimina els residus a través dels ronyons; i l\'aparell locomotor, format per ossos i músculs, sosté el cos i permet el moviment. Tots estan fets d\'òrgans, i cada òrgan, de teixits i cèl·lules.',
      ],
    },
    puntosClave: {
      es: [
        'El cuerpo se organiza en aparatos o sistemas, cada uno con una función.',
        'Digestivo: convierte los alimentos en nutrientes (boca, estómago, intestinos).',
        'Respiratorio: intercambia oxígeno y dióxido de carbono en los pulmones.',
        'Circulatorio: el corazón bombea la sangre, que reparte oxígeno y nutrientes.',
        'Nervioso: el cerebro coordina el cuerpo y procesa lo que captan los sentidos.',
        'Excretor: los riñones filtran la sangre y forman la orina.',
        'Locomotor: los huesos sostienen el cuerpo y los músculos lo mueven.',
      ],
      en: [
        'The body is organised into systems, each with a function.',
        'Digestive: turns food into nutrients (mouth, stomach, intestines).',
        'Respiratory: exchanges oxygen and carbon dioxide in the lungs.',
        'Circulatory: the heart pumps the blood, which delivers oxygen and nutrients.',
        'Nervous: the brain coordinates the body and processes what the senses pick up.',
        'Excretory: the kidneys filter the blood and form urine.',
        'Locomotor: bones hold the body up and muscles move it.',
      ],
      ca: [
        'El cos s\'organitza en aparells o sistemes, cadascun amb una funció.',
        'Digestiu: converteix els aliments en nutrients (boca, estómac, intestins).',
        'Respiratori: intercanvia oxigen i diòxid de carboni als pulmons.',
        'Circulatori: el cor bomba la sang, que reparteix oxigen i nutrients.',
        'Nerviós: el cervell coordina el cos i processa el que capten els sentits.',
        'Excretor: els ronyons filtren la sang i formen l\'orina.',
        'Locomotor: els ossos sostenen el cos i els músculs el mouen.',
      ],
    },
  },

  'estados-materia': {
    metaTitle: {
      es: 'Los Estados de la Materia: sólido, líquido y gas — resumen y ejercicios',
      en: 'States of Matter: solid, liquid and gas — summary and practice questions',
      ca: 'Els Estats de la Matèria: sòlid, líquid i gas — resum i exercicis',
    },
    metaDesc: {
      es: 'Sólido, líquido y gas, en qué se diferencian sus partículas y los cambios de estado (fusión, evaporación, condensación). Resumen para estudiar y test.',
      en: 'Solid, liquid and gas, how their particles differ and the changes of state (melting, evaporation, condensation). Study summary and test.',
      ca: 'Sòlid, líquid i gas, en què es diferencien les seves partícules i els canvis d\'estat (fusió, evaporació, condensació). Resum per estudiar i test.',
    },
    resumen: {
      es: [
        'La materia se presenta en tres estados principales: sólido, líquido y gas. Lo que los distingue es cómo están unidas sus partículas. En el sólido están muy juntas y ordenadas, así que tiene forma y volumen fijos. En el líquido están juntas pero pueden moverse: mantiene el volumen, pero adopta la forma del recipiente. En el gas están muy separadas y se mueven libres: ni forma ni volumen fijos, ocupa todo el espacio disponible.',
        'Un mismo material puede cambiar de estado si le damos o le quitamos calor. Al calentar, un sólido se funde y un líquido se evapora; al enfriar, un gas se condensa y un líquido se solidifica. Estos cambios ocurren a temperaturas concretas —la de fusión y la de ebullición— y, mientras dura el cambio, la temperatura no sube: todo el calor se emplea en separar las partículas. Existe un cuarto estado, el plasma, que forma las estrellas.',
        'Los gases se explican con la teoría cinética: sus partículas se mueven sin parar y chocan contra las paredes, y esos choques son la presión. Si se aprieta un gas sin cambiar su temperatura, su volumen baja y su presión sube (ley de Boyle: P·V no cambia). Si se calienta sin cambiar la presión, se expande (ley de Charles: V/T no cambia), y si se calienta en un recipiente cerrado, su presión sube (ley de Gay-Lussac: P/T no cambia). En todas estas fórmulas la temperatura va en kelvin, que se obtiene sumando 273 a los grados Celsius.',
      ],
      en: [
        'Matter comes in three main states: solid, liquid and gas. What tells them apart is how their particles are joined. In a solid they are close together and ordered, so it has a fixed shape and volume. In a liquid they are close but can move: it keeps its volume but takes the shape of its container. In a gas they are far apart and move freely: no fixed shape or volume, filling all the space available.',
        'The same material can change state if we add or remove heat. On heating, a solid melts and a liquid evaporates; on cooling, a gas condenses and a liquid solidifies. These changes happen at set temperatures —the melting point and the boiling point— and, while the change lasts, the temperature does not rise: all the heat goes into separating the particles. There is a fourth state, plasma, which makes up the stars.',
        'Gases are explained by kinetic theory: their particles never stop moving and they hit the walls of the container, and those collisions are the pressure. Squeeze a gas without changing its temperature and its volume goes down while its pressure goes up (Boyle’s law: P·V stays the same). Heat it without changing the pressure and it expands (Charles’s law: V/T stays the same), and heat it in a sealed container and its pressure rises (Gay-Lussac’s law: P/T stays the same). In all these formulas temperature goes in kelvin, which you get by adding 273 to the degrees Celsius.',
      ],
      ca: [
        'La matèria es presenta en tres estats principals: sòlid, líquid i gas. El que els distingeix és com estan unides les seves partícules. En el sòlid estan molt juntes i ordenades, així que té forma i volum fixos. En el líquid estan juntes però es poden moure: manté el volum, però adopta la forma del recipient. En el gas estan molt separades i es mouen lliures: ni forma ni volum fixos, ocupa tot l\'espai disponible.',
        'Un mateix material pot canviar d\'estat si li donem o li traiem calor. En escalfar, un sòlid es fon i un líquid s\'evapora; en refredar, un gas es condensa i un líquid es solidifica. Aquests canvis passen a temperatures concretes —la de fusió i la d\'ebullició— i, mentre dura el canvi, la temperatura no puja: tota la calor s\'empra a separar les partícules. Hi ha un quart estat, el plasma, que forma les estrelles.',
        'Els gasos s’expliquen amb la teoria cinètica: les seves partícules es mouen sense parar i xoquen contra les parets, i aquests xocs són la pressió. Si es prem un gas sense canviar-ne la temperatura, el volum baixa i la pressió puja (llei de Boyle: P·V no canvia). Si s’escalfa sense canviar la pressió, s’expandeix (llei de Charles: V/T no canvia), i si s’escalfa en un recipient tancat, la pressió puja (llei de Gay-Lussac: P/T no canvia). En totes aquestes fórmules la temperatura va en kelvin, que s’obté sumant 273 als graus Celsius.',
      ],
    },
    puntosClave: {
      es: [
        'Tres estados principales: sólido, líquido y gas (y el plasma, poco común).',
        'Lo que cambia es la unión y el movimiento de las partículas, no las partículas.',
        'Sólido: forma y volumen fijos. Líquido: volumen fijo, forma del recipiente. Gas: ninguno fijo.',
        'Fusión (sólido→líquido), evaporación (líquido→gas), condensación (gas→líquido), solidificación (líquido→sólido).',
        'La sublimación pasa directamente de sólido a gas (el hielo seco).',
        'Los cambios ocurren a temperaturas fijas: la de fusión y la de ebullición.',
        'Durante el cambio de estado, la temperatura se mantiene constante.',
        'Teoría cinética: las partículas de un gas se mueven sin parar y sus choques contra las paredes son la presión.',
        'Leyes de los gases: Boyle (P·V constante), Charles (V/T constante) y Gay-Lussac (P/T constante), con T en kelvin (K = °C + 273).',
      ],
      en: [
        'Three main states: solid, liquid and gas (plus plasma, uncommon).',
        'What changes is how the particles are joined and moving, not the particles.',
        'Solid: fixed shape and volume. Liquid: fixed volume, container\'s shape. Gas: neither fixed.',
        'Melting (solid→liquid), evaporation (liquid→gas), condensation (gas→liquid), freezing (liquid→solid).',
        'Sublimation goes straight from solid to gas (dry ice).',
        'The changes happen at set temperatures: the melting and boiling points.',
        'During a change of state, the temperature stays constant.',
        'Kinetic theory: gas particles never stop moving and their collisions with the walls are the pressure.',
        'Gas laws: Boyle (P·V constant), Charles (V/T constant) and Gay-Lussac (P/T constant), with T in kelvin (K = °C + 273).',
      ],
      ca: [
        'Tres estats principals: sòlid, líquid i gas (i el plasma, poc comú).',
        'El que canvia és la unió i el moviment de les partícules, no les partícules.',
        'Sòlid: forma i volum fixos. Líquid: volum fix, forma del recipient. Gas: cap fix.',
        'Fusió (sòlid→líquid), evaporació (líquid→gas), condensació (gas→líquid), solidificació (líquid→sòlid).',
        'La sublimació passa directament de sòlid a gas (el gel sec).',
        'Els canvis passen a temperatures fixes: la de fusió i la d\'ebullició.',
        'Durant el canvi d\'estat, la temperatura es manté constant.',
        'Teoria cinètica: les partícules d’un gas es mouen sense parar i els seus xocs contra les parets són la pressió.',
        'Lleis dels gasos: Boyle (P·V constant), Charles (V/T constant) i Gay-Lussac (P/T constant), amb T en kelvin (K = °C + 273).',
      ],
    },
  },

  'fuerzas': {
    metaTitle: {
      es: 'Las Fuerzas y las Leyes de Newton — resumen y ejercicios',
      en: 'Forces and Newton\'s Laws — summary and practice questions',
      ca: 'Les Forces i les Lleis de Newton — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es una fuerza, cómo se mide (newtons), la fuerza neta y las tres leyes de Newton, el peso y el rozamiento. Resumen claro y test con explicación.',
      en: 'What a force is, how it is measured (newtons), net force and Newton\'s three laws, weight and friction. Clear summary and explained test.',
      ca: 'Què és una força, com es mesura (newtons), la força neta i les tres lleis de Newton, el pes i la fricció. Resum clar i test amb explicació.',
    },
    resumen: {
      es: [
        'Una fuerza es todo lo que puede cambiar el movimiento de un objeto o deformarlo: empujar, tirar, la gravedad, el rozamiento. Las fuerzas se miden en newtons (N) y tienen dirección y sentido, por eso se representan con flechas. Cuando sobre un cuerpo actúan varias fuerzas, lo que importa es su suma: la fuerza neta o resultante.',
        'Isaac Newton resumió cómo funcionan en tres leyes. La primera, la inercia: un cuerpo sigue quieto o a velocidad constante mientras no actúe una fuerza neta. La segunda: cuanta más fuerza, más aceleración, y cuanta más masa, menos (F = m · a). La tercera, acción y reacción: si un cuerpo empuja a otro, el otro le empuja con la misma fuerza en sentido contrario. Dos fuerzas muy cotidianas son la gravedad, que nos atrae hacia la Tierra (el peso), y el rozamiento, que se opone al movimiento.',
      ],
      en: [
        'A force is anything that can change an object\'s motion or deform it: pushing, pulling, gravity, friction. Forces are measured in newtons (N) and have direction, which is why they are drawn as arrows. When several forces act on a body, what matters is their sum: the net or resultant force.',
        'Isaac Newton summed up how they work in three laws. The first, inertia: a body stays still or moves at a constant speed as long as no net force acts. The second: the more force, the more acceleration, and the more mass, the less (F = m · a). The third, action and reaction: if one body pushes another, the other pushes back with an equal and opposite force. Two everyday forces are gravity, which pulls us towards the Earth (weight), and friction, which opposes motion.',
      ],
      ca: [
        'Una força és tot allò que pot canviar el moviment d\'un objecte o deformar-lo: empènyer, estirar, la gravetat, la fricció. Les forces es mesuren en newtons (N) i tenen direcció i sentit, per això es representen amb fletxes. Quan sobre un cos actuen diverses forces, el que importa és la seva suma: la força neta o resultant.',
        'Isaac Newton va resumir com funcionen en tres lleis. La primera, la inèrcia: un cos segueix quiet o a velocitat constant mentre no actuï una força neta. La segona: com més força, més acceleració, i com més massa, menys (F = m · a). La tercera, acció i reacció: si un cos empeny un altre, l\'altre l\'empeny amb la mateixa força en sentit contrari. Dues forces molt quotidianes són la gravetat, que ens atrau cap a la Terra (el pes), i la fricció, que s\'oposa al moviment.',
      ],
    },
    puntosClave: {
      es: [
        'Una fuerza cambia el movimiento de un objeto o lo deforma.',
        'Se mide en newtons (N) y tiene dirección y sentido (se dibuja con flechas).',
        'La fuerza neta es la suma de todas las fuerzas que actúan sobre un cuerpo.',
        '1ª ley (inercia): sin fuerza neta, el movimiento no cambia.',
        '2ª ley: fuerza = masa × aceleración (F = m · a).',
        '3ª ley: a toda acción le corresponde una reacción igual y contraria.',
        'El peso es la fuerza de la gravedad; el rozamiento se opone al movimiento.',
      ],
      en: [
        'A force changes an object\'s motion or deforms it.',
        'It is measured in newtons (N) and has direction (drawn as arrows).',
        'The net force is the sum of all the forces acting on a body.',
        '1st law (inertia): with no net force, motion does not change.',
        '2nd law: force = mass × acceleration (F = m · a).',
        '3rd law: every action has an equal and opposite reaction.',
        'Weight is the force of gravity; friction opposes motion.',
      ],
      ca: [
        'Una força canvia el moviment d\'un objecte o el deforma.',
        'Es mesura en newtons (N) i té direcció i sentit (es dibuixa amb fletxes).',
        'La força neta és la suma de totes les forces que actuen sobre un cos.',
        '1a llei (inèrcia): sense força neta, el moviment no canvia.',
        '2a llei: força = massa × acceleració (F = m · a).',
        '3a llei: a tota acció li correspon una reacció igual i contrària.',
        'El pes és la força de la gravetat; la fricció s\'oposa al moviment.',
      ],
    },
  },

  'electricidad': {
    metaTitle: {
      es: 'La Electricidad y los Circuitos — resumen y ejercicios',
      en: 'Electricity and Circuits — summary and practice questions',
      ca: 'L\'Electricitat i els Circuits — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la corriente eléctrica, las partes de un circuito, tensión, intensidad y resistencia, la ley de Ohm y los circuitos en serie y en paralelo. Resumen y test.',
      en: 'What electric current is, the parts of a circuit, voltage, current and resistance, Ohm\'s law and series and parallel circuits. Summary and test.',
      ca: 'Què és el corrent elèctric, les parts d\'un circuit, tensió, intensitat i resistència, la llei d\'Ohm i els circuits en sèrie i en paral·lel. Resum i test.',
    },
    resumen: {
      es: [
        'La electricidad es el movimiento de cargas, normalmente electrones, a través de un material. Para que circule una corriente hacen falta tres cosas: una fuente que la impulse (una pila), un camino cerrado por donde ir (los cables) y algún aparato que la aproveche (una bombilla). Si el circuito se abre, por ejemplo con un interruptor, la corriente se detiene.',
        'En un circuito, la tensión (voltios) es el empuje que da la pila, la intensidad (amperios) es la cantidad de corriente que pasa, y la resistencia (ohmios) es lo que dificulta el paso. La ley de Ohm los relaciona: V = I · R. Los componentes se pueden conectar en serie, uno detrás de otro en un solo camino, o en paralelo, cada uno en su propio camino. En serie, si uno falla se apagan todos; en paralelo, no.',
      ],
      en: [
        'Electricity is the movement of charges, usually electrons, through a material. For a current to flow you need three things: a source to push it (a battery), a closed path to travel along (the wires) and a device that uses it (a bulb). If the circuit opens, for example with a switch, the current stops.',
        'In a circuit, voltage (volts) is the push the battery gives, current (amperes) is how much charge flows, and resistance (ohms) is what hinders it. Ohm\'s law links them: V = I · R. Components can be connected in series, one after another on a single path, or in parallel, each on its own path. In series, if one fails they all go out; in parallel, they do not.',
      ],
      ca: [
        'L\'electricitat és el moviment de càrregues, normalment electrons, a través d\'un material. Perquè circuli un corrent calen tres coses: una font que l\'impulsi (una pila), un camí tancat per on anar (els cables) i algun aparell que l\'aprofiti (una bombeta). Si el circuit s\'obre, per exemple amb un interruptor, el corrent s\'atura.',
        'En un circuit, la tensió (volts) és l\'empenta que dona la pila, la intensitat (amperes) és la quantitat de corrent que passa, i la resistència (ohms) és el que dificulta el pas. La llei d\'Ohm els relaciona: V = I · R. Els components es poden connectar en sèrie, un darrere l\'altre en un sol camí, o en paral·lel, cadascun en el seu propi camí. En sèrie, si un falla s\'apaguen tots; en paral·lel, no.',
      ],
    },
    puntosClave: {
      es: [
        'La corriente eléctrica es el movimiento de cargas (electrones).',
        'Un circuito necesita fuente (pila), camino cerrado (cables) y receptor (bombilla).',
        'Tensión (V, voltios), intensidad (I, amperios) y resistencia (R, ohmios).',
        'Ley de Ohm: V = I × R.',
        'Los materiales pueden ser conductores (metales) o aislantes (plástico).',
        'En serie, todo va en un camino: si uno falla, se apagan todos.',
        'En paralelo, cada uno tiene su camino: el resto sigue si uno falla.',
      ],
      en: [
        'Electric current is the movement of charges (electrons).',
        'A circuit needs a source (battery), a closed path (wires) and a device (bulb).',
        'Voltage (V, volts), current (I, amperes) and resistance (R, ohms).',
        'Ohm\'s law: V = I × R.',
        'Materials can be conductors (metals) or insulators (plastic).',
        'In series, everything is on one path: if one fails, all go out.',
        'In parallel, each has its own path: the rest keep working if one fails.',
      ],
      ca: [
        'El corrent elèctric és el moviment de càrregues (electrons).',
        'Un circuit necessita font (pila), camí tancat (cables) i receptor (bombeta).',
        'Tensió (V, volts), intensitat (I, amperes) i resistència (R, ohms).',
        'Llei d\'Ohm: V = I × R.',
        'Els materials poden ser conductors (metalls) o aïllants (plàstic).',
        'En sèrie, tot va en un camí: si un falla, s\'apaguen tots.',
        'En paral·lel, cadascun té el seu camí: la resta segueix si un falla.',
      ],
    },
  },

  'seres-vivos': {
    metaTitle: {
      es: 'Los Seres Vivos: funciones vitales y los cinco reinos — resumen y ejercicios',
      en: 'Living Things: life processes and the five kingdoms — summary and practice questions',
      ca: 'Els Éssers Vius: funcions vitals i els cinc regnes — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es un ser vivo, las funciones vitales (nutrición, relación y reproducción) y la clasificación en cinco reinos y en vertebrados e invertebrados. Resumen y test.',
      en: 'What a living thing is, the life processes (nutrition, interaction and reproduction) and the classification into five kingdoms and vertebrates and invertebrates. Summary and test.',
      ca: 'Què és un ésser viu, les funcions vitals (nutrició, relació i reproducció) i la classificació en cinc regnes i en vertebrats i invertebrats. Resum i test.',
    },
    resumen: {
      es: [
        'Un ser vivo es todo aquello que nace, se alimenta, crece, se relaciona con el entorno, se reproduce y muere. Cumple las tres funciones vitales —nutrición, relación y reproducción— y está formado por células, y esa es la gran diferencia con la materia inerte, como una piedra o el agua.',
        'Para ordenar la enorme variedad de seres vivos se clasifican en cinco reinos: animales, plantas, hongos, protoctistas y moneras (las bacterias). Los animales, a su vez, se dividen en vertebrados —con columna: mamíferos, aves, reptiles, anfibios y peces— e invertebrados —sin columna: insectos, moluscos…—. Según cómo se alimentan, unos fabrican su propio alimento, como las plantas mediante la fotosíntesis, y otros lo toman del exterior, como los animales.',
      ],
      en: [
        'A living thing is anything that is born, feeds, grows, interacts with its surroundings, reproduces and dies. It carries out the three life processes —nutrition, interaction and reproduction— and is made of cells, which is the big difference from non-living matter, like a stone or water.',
        'To organise the huge variety of living things, they are classified into five kingdoms: animals, plants, fungi, protists and monerans (the bacteria). Animals in turn split into vertebrates —with a backbone: mammals, birds, reptiles, amphibians and fish— and invertebrates —without one: insects, molluscs…—. By how they feed, some make their own food, like plants through photosynthesis, and others take it from outside, like animals.',
      ],
      ca: [
        'Un ésser viu és tot allò que neix, s\'alimenta, creix, es relaciona amb l\'entorn, es reprodueix i mor. Compleix les tres funcions vitals —nutrició, relació i reproducció— i està format per cèl·lules, i aquesta és la gran diferència amb la matèria inerta, com una pedra o l\'aigua.',
        'Per ordenar l\'enorme varietat d\'éssers vius es classifiquen en cinc regnes: animals, plantes, fongs, protoctists i mònera (els bacteris). Els animals, al seu torn, es divideixen en vertebrats —amb columna: mamífers, aus, rèptils, amfibis i peixos— i invertebrats —sense columna: insectes, mol·luscos…—. Segons com s\'alimenten, uns fabriquen el seu propi aliment, com les plantes mitjançant la fotosíntesi, i altres el prenen de fora, com els animals.',
      ],
    },
    puntosClave: {
      es: [
        'Un ser vivo nace, se nutre, se relaciona, se reproduce y muere.',
        'Tres funciones vitales: nutrición, relación y reproducción.',
        'Todos están formados por células (a diferencia de la materia inerte).',
        'Cinco reinos: animales, plantas, hongos, protoctistas y moneras (bacterias).',
        'Vertebrados (mamíferos, aves, reptiles, anfibios, peces) e invertebrados.',
        'Las plantas fabrican su alimento (fotosíntesis); los animales lo toman de fuera.',
        'La reproducción puede ser sexual (dos progenitores) o asexual (uno).',
      ],
      en: [
        'A living thing is born, feeds, interacts, reproduces and dies.',
        'Three life processes: nutrition, interaction and reproduction.',
        'They are all made of cells (unlike non-living matter).',
        'Five kingdoms: animals, plants, fungi, protists and monerans (bacteria).',
        'Vertebrates (mammals, birds, reptiles, amphibians, fish) and invertebrates.',
        'Plants make their own food (photosynthesis); animals take it from outside.',
        'Reproduction can be sexual (two parents) or asexual (one).',
      ],
      ca: [
        'Un ésser viu neix, es nodreix, es relaciona, es reprodueix i mor.',
        'Tres funcions vitals: nutrició, relació i reproducció.',
        'Tots estan formats per cèl·lules (a diferència de la matèria inerta).',
        'Cinc regnes: animals, plantes, fongs, protoctists i mònera (bacteris).',
        'Vertebrats (mamífers, aus, rèptils, amfibis, peixos) i invertebrats.',
        'Les plantes fabriquen el seu aliment (fotosíntesi); els animals el prenen de fora.',
        'La reproducció pot ser sexual (dos progenitors) o asexual (un).',
      ],
    },
  },

  'ecosistemas': {
    metaTitle: {
      es: 'Los Ecosistemas: cadena alimentaria y relaciones — resumen y ejercicios',
      en: 'Ecosystems: food chain and relationships — summary and practice questions',
      ca: 'Els Ecosistemes: cadena alimentària i relacions — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es un ecosistema (biocenosis y biotopo), la cadena alimentaria con productores, consumidores y descomponedores, y las relaciones entre especies. Resumen y test.',
      en: 'What an ecosystem is (biocenosis and biotope), the food chain with producers, consumers and decomposers, and the relationships between species. Summary and test.',
      ca: 'Què és un ecosistema (biocenosi i biòtop), la cadena alimentària amb productors, consumidors i descomponedors, i les relacions entre espècies. Resum i test.',
    },
    resumen: {
      es: [
        'Un ecosistema es el conjunto formado por los seres vivos de un lugar (la biocenosis) y el medio físico en el que viven (el biotopo: el suelo, el agua, el aire, la temperatura), junto con todas las relaciones entre ellos. Un bosque, una charca o un arrecife de coral son ecosistemas.',
        'La energía entra por las plantas, que captan la luz del Sol, y pasa de unos seres a otros formando cadenas alimentarias. En ellas hay productores (las plantas), consumidores (los animales: herbívoros y carnívoros) y descomponedores (hongos y bacterias, que reciclan la materia). Cuando varias cadenas se cruzan forman una red trófica. Los seres vivos, además, se relacionan entre sí: compiten por los recursos, unos son presa de otros o se ayudan (simbiosis).',
      ],
      en: [
        'An ecosystem is the set made up of the living things of a place (the biocenosis) and the physical environment they live in (the biotope: the soil, the water, the air, the temperature), together with all the relationships between them. A forest, a pond or a coral reef are ecosystems.',
        'Energy enters through plants, which capture the Sun\'s light, and passes from one organism to another forming food chains. In them there are producers (plants), consumers (animals: herbivores and carnivores) and decomposers (fungi and bacteria, which recycle matter). When several chains cross they form a food web. Living things also relate to each other: they compete for resources, some prey on others, or they help each other (symbiosis).',
      ],
      ca: [
        'Un ecosistema és el conjunt format pels éssers vius d\'un lloc (la biocenosi) i el medi físic on viuen (el biòtop: el sòl, l\'aigua, l\'aire, la temperatura), juntament amb totes les relacions entre ells. Un bosc, un bassal o un escull de corall són ecosistemes.',
        'L\'energia entra per les plantes, que capten la llum del Sol, i passa d\'uns éssers a altres formant cadenes alimentàries. Hi ha productors (les plantes), consumidors (els animals: herbívors i carnívors) i descomponedors (fongs i bacteris, que reciclen la matèria). Quan diverses cadenes es creuen formen una xarxa tròfica. Els éssers vius, a més, es relacionen entre si: competeixen pels recursos, uns són presa d\'altres o s\'ajuden (simbiosi).',
      ],
    },
    puntosClave: {
      es: [
        'Ecosistema = seres vivos (biocenosis) + medio físico (biotopo) + sus relaciones.',
        'La energía entra por las plantas, que captan la luz del Sol.',
        'Cadena alimentaria: productores → consumidores → descomponedores.',
        'Productores (plantas), consumidores (herbívoros y carnívoros), descomponedores (hongos, bacterias).',
        'Varias cadenas cruzadas forman una red trófica.',
        'Relaciones entre especies: competencia, depredación y simbiosis.',
        'Los descomponedores reciclan la materia y cierran el ciclo.',
      ],
      en: [
        'Ecosystem = living things (biocenosis) + physical environment (biotope) + their relationships.',
        'Energy enters through plants, which capture the Sun\'s light.',
        'Food chain: producers → consumers → decomposers.',
        'Producers (plants), consumers (herbivores and carnivores), decomposers (fungi, bacteria).',
        'Several crossing chains form a food web.',
        'Relationships between species: competition, predation and symbiosis.',
        'Decomposers recycle matter and close the cycle.',
      ],
      ca: [
        'Ecosistema = éssers vius (biocenosi) + medi físic (biòtop) + les seves relacions.',
        'L\'energia entra per les plantes, que capten la llum del Sol.',
        'Cadena alimentària: productors → consumidors → descomponedors.',
        'Productors (plantes), consumidors (herbívors i carnívors), descomponedors (fongs, bacteris).',
        'Diverses cadenes creuades formen una xarxa tròfica.',
        'Relacions entre espècies: competència, depredació i simbiosi.',
        'Els descomponedors reciclen la matèria i tanquen el cicle.',
      ],
    },
  },

  'genetica': {
    metaTitle: {
      es: 'La Genética: ADN, genes y las leyes de Mendel — resumen y ejercicios',
      en: 'Genetics: DNA, genes and Mendel\'s laws — summary and practice questions',
      ca: 'La Genètica: ADN, gens i les lleis de Mendel — resum i exercicis',
    },
    metaDesc: {
      es: 'Cómo se heredan los caracteres: el ADN, los genes y los cromosomas, los alelos dominantes y recesivos, las leyes de Mendel y el cuadro de Punnett. Resumen y test.',
      en: 'How traits are inherited: DNA, genes and chromosomes, dominant and recessive alleles, Mendel\'s laws and the Punnett square. Summary and test.',
      ca: 'Com s\'hereten els caràcters: l\'ADN, els gens i els cromosomes, els al·lels dominants i recessius, les lleis de Mendel i el quadre de Punnett. Resum i test.',
    },
    resumen: {
      es: [
        'La genética estudia cómo se transmiten los caracteres de padres a hijos: el color de los ojos, la forma de una semilla… La información está en el ADN, una molécula que se encuentra en el núcleo de las células y que se organiza en cromosomas. Cada trozo de ADN que lleva la instrucción de un carácter es un gen.',
        'Cada carácter viene de dos versiones del gen, los alelos: una del padre y otra de la madre. Un alelo puede ser dominante, que se manifiesta aunque haya solo uno, o recesivo, que solo se ve si están los dos. Gregor Mendel descubrió estas reglas en el siglo XIX cruzando guisantes, y hoy se predicen los resultados con el cuadro de Punnett. Un cambio en el ADN se llama mutación, y algunas se heredan.',
      ],
      en: [
        'Genetics studies how traits pass from parents to children: eye colour, the shape of a seed… The information is in DNA, a molecule found in the nucleus of cells and organised into chromosomes. Each piece of DNA that carries the instruction for a trait is a gene.',
        'Each trait comes from two versions of the gene, the alleles: one from the father and one from the mother. An allele can be dominant, showing up even with just one copy, or recessive, seen only when both are present. Gregor Mendel discovered these rules in the 19th century by crossing pea plants, and today results are predicted with the Punnett square. A change in the DNA is called a mutation, and some are inherited.',
      ],
      ca: [
        'La genètica estudia com es transmeten els caràcters de pares a fills: el color dels ulls, la forma d\'una llavor… La informació és a l\'ADN, una molècula que es troba al nucli de les cèl·lules i que s\'organitza en cromosomes. Cada tros d\'ADN que porta la instrucció d\'un caràcter és un gen.',
        'Cada caràcter ve de dues versions del gen, els al·lels: una del pare i una altra de la mare. Un al·lel pot ser dominant, que es manifesta encara que n\'hi hagi només un, o recessiu, que només es veu si hi són tots dos. Gregor Mendel va descobrir aquestes regles al segle XIX creuant pèsols, i avui es prediuen els resultats amb el quadre de Punnett. Un canvi a l\'ADN s\'anomena mutació, i algunes s\'hereten.',
      ],
    },
    puntosClave: {
      es: [
        'La genética estudia cómo se heredan los caracteres de padres a hijos.',
        'La información está en el ADN, dentro del núcleo, organizado en cromosomas.',
        'Un gen es el trozo de ADN con la instrucción de un carácter.',
        'Cada carácter tiene dos alelos, uno de cada progenitor.',
        'Alelo dominante (se manifiesta con uno) frente a recesivo (necesita los dos).',
        'Mendel formuló las leyes de la herencia cruzando guisantes.',
        'El cuadro de Punnett predice las proporciones de la descendencia.',
      ],
      en: [
        'Genetics studies how traits are inherited from parents to children.',
        'The information is in DNA, inside the nucleus, organised into chromosomes.',
        'A gene is the piece of DNA with the instruction for a trait.',
        'Each trait has two alleles, one from each parent.',
        'Dominant allele (shows with one) versus recessive (needs both).',
        'Mendel set out the laws of inheritance by crossing pea plants.',
        'The Punnett square predicts the ratios of the offspring.',
      ],
      ca: [
        'La genètica estudia com s\'hereten els caràcters de pares a fills.',
        'La informació és a l\'ADN, dins el nucli, organitzat en cromosomes.',
        'Un gen és el tros d\'ADN amb la instrucció d\'un caràcter.',
        'Cada caràcter té dos al·lels, un de cada progenitor.',
        'Al·lel dominant (es manifesta amb un) davant de recessiu (necessita tots dos).',
        'Mendel va formular les lleis de l\'herència creuant pèsols.',
        'El quadre de Punnett prediu les proporcions de la descendència.',
      ],
    },
  },

  'atomos-moleculas': {
    metaTitle: {
      es: 'Átomos y Moléculas: protones, electrones y enlaces — resumen y ejercicios',
      en: 'Atoms and Molecules: protons, electrons and bonds — summary and practice questions',
      ca: 'Àtoms i Molècules: protons, electrons i enllaços — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es un átomo, sus partículas (protones, neutrones y electrones), el número atómico y cómo se unen los átomos para formar moléculas. Resumen y test.',
      en: 'What an atom is, its particles (protons, neutrons and electrons), the atomic number and how atoms join to form molecules. Study summary and test.',
      ca: 'Què és un àtom, les seves partícules (protons, neutrons i electrons), el nombre atòmic i com s\'uneixen els àtoms per formar molècules. Resum i test.',
    },
    resumen: {
      es: [
        'Toda la materia está hecha de átomos, las piezas más pequeñas de cada elemento químico. Un átomo tiene un núcleo, con protones (carga positiva) y neutrones (sin carga), y a su alrededor giran los electrones (carga negativa). El número de protones, llamado número atómico, es lo que decide de qué elemento se trata: 1 protón es hidrógeno, 6 es carbono y 8 es oxígeno.',
        'Los átomos casi nunca están solos: se unen entre sí formando moléculas. Una molécula puede ser de un solo elemento, como el oxígeno que respiramos (O₂, dos átomos de oxígeno), o de varios, como el agua (H₂O, dos de hidrógeno y uno de oxígeno). Cuando muchos átomos o moléculas iguales se juntan forman una sustancia pura; si se mezclan de distintos tipos, una mezcla.',
      ],
      en: [
        'All matter is made of atoms, the smallest pieces of each chemical element. An atom has a nucleus, with protons (positive charge) and neutrons (no charge), and electrons (negative charge) around it. The number of protons, called the atomic number, is what decides which element it is: 1 proton is hydrogen, 6 is carbon and 8 is oxygen.',
        'Atoms are almost never alone: they join together forming molecules. A molecule can be of a single element, like the oxygen we breathe (O₂, two oxygen atoms), or of several, like water (H₂O, two hydrogen and one oxygen). When many identical atoms or molecules gather they form a pure substance; if different types mix, a mixture.',
      ],
      ca: [
        'Tota la matèria està feta d\'àtoms, les peces més petites de cada element químic. Un àtom té un nucli, amb protons (càrrega positiva) i neutrons (sense càrrega), i al seu voltant giren els electrons (càrrega negativa). El nombre de protons, anomenat nombre atòmic, és el que decideix de quin element es tracta: 1 protó és hidrogen, 6 és carboni i 8 és oxigen.',
        'Els àtoms gairebé mai no estan sols: s\'uneixen entre si formant molècules. Una molècula pot ser d\'un sol element, com l\'oxigen que respirem (O₂, dos àtoms d\'oxigen), o de diversos, com l\'aigua (H₂O, dos d\'hidrogen i un d\'oxigen). Quan molts àtoms o molècules iguals s\'ajunten formen una substància pura; si es barregen de tipus diferents, una mescla.',
      ],
    },
    puntosClave: {
      es: [
        'Los átomos son las piezas más pequeñas de cada elemento.',
        'El átomo tiene núcleo (protones + neutrones) y electrones girando alrededor.',
        'Protones (+), electrones (−) y neutrones (sin carga).',
        'El número atómico (número de protones) determina el elemento.',
        'Los átomos se unen formando moléculas.',
        'Ejemplos: O₂ (oxígeno), H₂O (agua), CO₂ (dióxido de carbono).',
        'Un elemento tiene un solo tipo de átomo; un compuesto, varios unidos.',
      ],
      en: [
        'Atoms are the smallest pieces of each element.',
        'The atom has a nucleus (protons + neutrons) and electrons orbiting around it.',
        'Protons (+), electrons (−) and neutrons (no charge).',
        'The atomic number (number of protons) determines the element.',
        'Atoms join together forming molecules.',
        'Examples: O₂ (oxygen), H₂O (water), CO₂ (carbon dioxide).',
        'An element has one kind of atom; a compound, several joined.',
      ],
      ca: [
        'Els àtoms són les peces més petites de cada element.',
        'L\'àtom té nucli (protons + neutrons) i electrons girant al voltant.',
        'Protons (+), electrons (−) i neutrons (sense càrrega).',
        'El nombre atòmic (nombre de protons) determina l\'element.',
        'Els àtoms s\'uneixen formant molècules.',
        'Exemples: O₂ (oxigen), H₂O (aigua), CO₂ (diòxid de carboni).',
        'Un element té un sol tipus d\'àtom; un compost, diversos units.',
      ],
    },
  },

  'acidos-bases': {
    metaTitle: {
      es: 'Ácidos y Bases: la escala de pH y la neutralización — resumen y ejercicios',
      en: 'Acids and Bases: the pH scale and neutralisation — summary and practice questions',
      ca: 'Àcids i Bases: l\'escala de pH i la neutralització — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué son los ácidos y las bases, la escala de pH del 0 al 14, los indicadores como el papel de tornasol y la neutralización. Resumen para estudiar y test.',
      en: 'What acids and bases are, the pH scale from 0 to 14, indicators like litmus paper and neutralisation. Study summary and test.',
      ca: 'Què són els àcids i les bases, l\'escala de pH del 0 al 14, els indicadors com el paper de tornassol i la neutralització. Resum per estudiar i test.',
    },
    resumen: {
      es: [
        'Muchas sustancias que usamos a diario son ácidos o bases. Los ácidos, como el zumo de limón o el vinagre, tienen sabor agrio. Las bases, como el jabón o el bicarbonato, son resbaladizas y de sabor amargo. Para saber cómo de ácida o básica es una sustancia se usa la escala de pH, que va del 0 al 14.',
        'En la escala de pH, el 7 es neutro (el agua pura). Por debajo de 7 la sustancia es ácida, y cuanto más baja, más fuerte; por encima de 7 es básica. Para medir el pH se usan indicadores, que cambian de color, como el papel de tornasol. Cuando se mezcla un ácido con una base en la cantidad justa, se neutralizan: el resultado es agua y una sal, y deja de ser corrosivo.',
      ],
      en: [
        'Many substances we use every day are acids or bases. Acids, like lemon juice or vinegar, taste sour. Bases, like soap or baking soda, feel slippery and taste bitter. To tell how acidic or basic a substance is, we use the pH scale, which runs from 0 to 14.',
        'On the pH scale, 7 is neutral (pure water). Below 7 the substance is acidic, and the lower it is, the stronger; above 7 it is basic. To measure pH we use indicators, which change colour, like litmus paper. When an acid is mixed with a base in the right amount, they neutralise: the result is water and a salt, and it stops being corrosive.',
      ],
      ca: [
        'Moltes substàncies que fem servir cada dia són àcids o bases. Els àcids, com el suc de llimona o el vinagre, tenen gust agre. Les bases, com el sabó o el bicarbonat, són relliscoses i de gust amarg. Per saber com d\'àcida o bàsica és una substància es fa servir l\'escala de pH, que va del 0 al 14.',
        'A l\'escala de pH, el 7 és neutre (l\'aigua pura). Per sota de 7 la substància és àcida, i com més baixa, més forta; per sobre de 7 és bàsica. Per mesurar el pH es fan servir indicadors, que canvien de color, com el paper de tornassol. Quan es barreja un àcid amb una base en la quantitat justa, es neutralitzen: el resultat és aigua i una sal, i deixa de ser corrosiu.',
      ],
    },
    puntosClave: {
      es: [
        'Los ácidos tienen sabor agrio (limón, vinagre); las bases, amargo y son resbaladizas (jabón).',
        'La escala de pH mide la acidez, del 0 al 14.',
        'pH 7 = neutro (agua); menos de 7 = ácido; más de 7 = básico.',
        'Cuanto más lejos del 7, más fuerte es el ácido o la base.',
        'Los indicadores (papel de tornasol) cambian de color según el pH.',
        'Un ácido y una base se neutralizan y forman agua y una sal.',
        'Ácidos y bases fuertes son corrosivos: hay que manejarlos con cuidado.',
      ],
      en: [
        'Acids taste sour (lemon, vinegar); bases taste bitter and feel slippery (soap).',
        'The pH scale measures acidity, from 0 to 14.',
        'pH 7 = neutral (water); below 7 = acid; above 7 = base.',
        'The further from 7, the stronger the acid or base.',
        'Indicators (litmus paper) change colour depending on the pH.',
        'An acid and a base neutralise and form water and a salt.',
        'Strong acids and bases are corrosive: handle them with care.',
      ],
      ca: [
        'Els àcids tenen gust agre (llimona, vinagre); les bases, amarg i són relliscoses (sabó).',
        'L\'escala de pH mesura l\'acidesa, del 0 al 14.',
        'pH 7 = neutre (aigua); menys de 7 = àcid; més de 7 = bàsic.',
        'Com més lluny del 7, més forta és l\'àcid o la base.',
        'Els indicadors (paper de tornassol) canvien de color segons el pH.',
        'Un àcid i una base es neutralitzen i formen aigua i una sal.',
        'Àcids i bases forts són corrosius: cal manejar-los amb cura.',
      ],
    },
  },

  'nutricion': {
    metaTitle: {
      es: 'La Nutrición: nutrientes y aparatos que intervienen — resumen y ejercicios',
      en: 'Nutrition: nutrients and the systems involved — a summary',
      ca: 'La Nutrició: nutrients i aparells que hi intervenen — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la nutrición, los nutrientes (hidratos, grasas, proteínas, vitaminas), los aparatos que intervienen y qué es una dieta sana. Resumen y test.',
      en: 'What nutrition is, the nutrients (carbohydrates, fats, proteins, vitamins), the systems involved and what a healthy diet is. Summary and test.',
      ca: 'Què és la nutrició, els nutrients (hidrats, greixos, proteïnes, vitamines), els aparells que hi intervenen i què és una dieta sana. Resum i test.',
    },
    resumen: {
      es: [
        'La nutrición es el conjunto de procesos por los que el cuerpo obtiene de los alimentos la energía y los materiales que necesita para vivir. Los alimentos aportan nutrientes: los hidratos de carbono y las grasas dan energía; las proteínas construyen y reparan el cuerpo; y las vitaminas y los minerales, en pequeñas cantidades, hacen que todo funcione. El agua y la fibra también son imprescindibles.',
        'En la nutrición humana trabajan juntos varios aparatos. El digestivo transforma la comida en nutrientes y los absorbe; el respiratorio aporta el oxígeno; el circulatorio los reparte por la sangre a todas las células; y el excretor elimina los desechos. Una dieta sana es variada y equilibrada, como la dieta mediterránea, con más fruta, verdura y legumbres que dulces y grasas.',
      ],
      en: [
        'Nutrition is the set of processes by which the body gets from food the energy and materials it needs to live. Food provides nutrients: carbohydrates and fats give energy; proteins build and repair the body; and vitamins and minerals, in small amounts, keep everything working. Water and fibre are essential too.',
        'In human nutrition several systems work together. The digestive system turns food into nutrients and absorbs them; the respiratory system supplies oxygen; the circulatory system delivers them through the blood to every cell; and the excretory system removes waste. A healthy diet is varied and balanced, like the Mediterranean diet, with more fruit, vegetables and pulses than sweets and fats.',
      ],
      ca: [
        'La nutrició és el conjunt de processos pels quals el cos obté dels aliments l\'energia i els materials que necessita per viure. Els aliments aporten nutrients: els hidrats de carboni i els greixos donen energia; les proteïnes construeixen i reparen el cos; i les vitamines i els minerals, en petites quantitats, fan que tot funcioni. L\'aigua i la fibra també són imprescindibles.',
        'En la nutrició humana treballen junts diversos aparells. El digestiu transforma el menjar en nutrients i els absorbeix; el respiratori aporta l\'oxigen; el circulatori els reparteix per la sang a totes les cèl·lules; i l\'excretor elimina els residus. Una dieta sana és variada i equilibrada, com la dieta mediterrània, amb més fruita, verdura i llegums que dolços i greixos.',
      ],
    },
    puntosClave: {
      es: [
        'La nutrición aporta energía y materiales a partir de los alimentos.',
        'Hidratos de carbono y grasas: energía. Proteínas: construir y reparar.',
        'Vitaminas y minerales: en poca cantidad, pero imprescindibles.',
        'El agua y la fibra también son necesarias.',
        'Colaboran los aparatos digestivo, respiratorio, circulatorio y excretor.',
        'El digestivo transforma y absorbe; el circulatorio reparte.',
        'Una dieta sana es variada y equilibrada (dieta mediterránea).',
      ],
      en: [
        'Nutrition provides energy and materials from food.',
        'Carbohydrates and fats: energy. Proteins: build and repair.',
        'Vitamins and minerals: in small amounts, but essential.',
        'Water and fibre are needed too.',
        'The digestive, respiratory, circulatory and excretory systems work together.',
        'The digestive system transforms and absorbs; the circulatory delivers.',
        'A healthy diet is varied and balanced (the Mediterranean diet).',
      ],
      ca: [
        'La nutrició aporta energia i materials a partir dels aliments.',
        'Hidrats de carboni i greixos: energia. Proteïnes: construir i reparar.',
        'Vitamines i minerals: en poca quantitat, però imprescindibles.',
        'L\'aigua i la fibra també són necessàries.',
        'Col·laboren els aparells digestiu, respiratori, circulatori i excretor.',
        'El digestiu transforma i absorbeix; el circulatori reparteix.',
        'Una dieta sana és variada i equilibrada (dieta mediterrània).',
      ],
    },
  },

  'evolucion': {
    metaTitle: {
      es: 'La Evolución: Darwin y la selección natural — resumen y ejercicios',
      en: 'Evolution: Darwin and natural selection — summary and practice questions',
      ca: 'L\'Evolució: Darwin i la selecció natural — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la evolución, los antepasados comunes, la selección natural de Darwin, los pinzones de Galápagos, Lamarck y las pruebas fósiles. Resumen y test.',
      en: 'What evolution is, common ancestors, Darwin\'s natural selection, the Galápagos finches, Lamarck and fossil evidence. Study summary and test.',
      ca: 'Què és l\'evolució, els avantpassats comuns, la selecció natural de Darwin, els pinsans de Galápagos, Lamarck i les proves fòssils. Resum i test.',
    },
    resumen: {
      es: [
        'La evolución explica cómo los seres vivos han ido cambiando a lo largo de millones de años y por qué hay tanta variedad de especies. Todas descienden de antepasados comunes: los seres vivos de hoy no aparecieron tal cual, sino que proceden de otros más antiguos que se fueron transformando poco a poco.',
        'Charles Darwin propuso el mecanismo: la selección natural. Dentro de una especie los individuos son algo distintos entre sí; los que tienen características que les ayudan a sobrevivir en su ambiente viven más y dejan más descendencia, y esas características se van haciendo comunes. El ejemplo clásico son los pinzones de las Galápagos, con picos distintos según lo que comen. Antes, Lamarck había dado una explicación diferente que resultó incorrecta. Las pruebas de la evolución son los fósiles y los parecidos entre especies.',
      ],
      en: [
        'Evolution explains how living things have changed over millions of years and why there is such a variety of species. They all descend from common ancestors: today\'s living things did not appear as they are now, but come from older ones that gradually transformed.',
        'Charles Darwin proposed the mechanism: natural selection. Within a species individuals are slightly different from each other; those with features that help them survive in their environment live longer and leave more offspring, and those features become common. The classic example is the Galápagos finches, with different beaks depending on what they eat. Earlier, Lamarck had given a different explanation that turned out to be wrong. The evidence for evolution is fossils and the similarities between species.',
      ],
      ca: [
        'L\'evolució explica com els éssers vius han anat canviant al llarg de milions d\'anys i per què hi ha tanta varietat d\'espècies. Totes descendeixen d\'avantpassats comuns: els éssers vius d\'avui no van aparèixer tal com són, sinó que procedeixen d\'altres més antics que es van anar transformant a poc a poc.',
        'Charles Darwin va proposar el mecanisme: la selecció natural. Dins d\'una espècie els individus són una mica diferents entre si; els que tenen característiques que els ajuden a sobreviure en el seu ambient viuen més i deixen més descendència, i aquestes característiques es van fent comunes. L\'exemple clàssic són els pinsans de les Galápagos, amb becs diferents segons el que mengen. Abans, Lamarck havia donat una explicació diferent que va resultar incorrecta. Les proves de l\'evolució són els fòssils i les semblances entre espècies.',
      ],
    },
    puntosClave: {
      es: [
        'La evolución es el cambio de los seres vivos a lo largo de millones de años.',
        'Todas las especies descienden de antepasados comunes.',
        'Darwin propuso la selección natural como mecanismo.',
        'Sobreviven y se reproducen más los mejor adaptados a su ambiente.',
        'Los pinzones de las Galápagos son el ejemplo clásico.',
        'Lamarck dio antes una explicación distinta, que resultó incorrecta.',
        'Los fósiles son una de las pruebas de la evolución.',
      ],
      en: [
        'Evolution is the change in living things over millions of years.',
        'All species descend from common ancestors.',
        'Darwin proposed natural selection as the mechanism.',
        'Those best adapted to their environment survive and reproduce more.',
        'The Galápagos finches are the classic example.',
        'Lamarck earlier gave a different explanation, which proved wrong.',
        'Fossils are one of the pieces of evidence for evolution.',
      ],
      ca: [
        'L\'evolució és el canvi dels éssers vius al llarg de milions d\'anys.',
        'Totes les espècies descendeixen d\'avantpassats comuns.',
        'Darwin va proposar la selecció natural com a mecanisme.',
        'Sobreviuen i es reprodueixen més els més ben adaptats al seu ambient.',
        'Els pinsans de les Galápagos són l\'exemple clàssic.',
        'Lamarck va donar abans una explicació diferent, que va resultar incorrecta.',
        'Els fòssils són una de les proves de l\'evolució.',
      ],
    },
  },

  'rocas-minerales': {
    metaTitle: {
      es: 'Rocas y Minerales: los tres tipos de rocas — resumen y ejercicios',
      en: 'Rocks and Minerals: the three types of rock — a summary',
      ca: 'Roques i Minerals: els tres tipus de roques — resum i exercicis',
    },
    metaDesc: {
      es: 'La diferencia entre roca y mineral y los tres tipos de rocas —ígneas, sedimentarias y metamórficas— y cómo se forman. Resumen para estudiar y test.',
      en: 'The difference between a rock and a mineral and the three types of rock —igneous, sedimentary and metamorphic— and how they form. Summary and test.',
      ca: 'La diferència entre roca i mineral i els tres tipus de roques —ígnies, sedimentàries i metamòrfiques— i com es formen. Resum per estudiar i test.',
    },
    resumen: {
      es: [
        'La parte sólida de la Tierra está hecha de rocas, y las rocas están formadas por minerales. Un mineral es una sustancia natural, sólida y con una composición fija, como el cuarzo, el yeso o la sal; una roca es una mezcla de uno o varios minerales, como el granito o la caliza.',
        'Según cómo se han formado, hay tres grandes tipos de rocas. Las magmáticas o ígneas se forman al enfriarse el magma (el granito, el basalto). Las sedimentarias se forman por acumulación de restos que se compactan a lo largo del tiempo (la arenisca, la caliza). Y las metamórficas se forman cuando otra roca cambia por el calor y la presión en el interior de la Tierra (el mármol, la pizarra). Con el tiempo, unas rocas se transforman en otras: es el ciclo de las rocas.',
      ],
      en: [
        'The solid part of the Earth is made of rocks, and rocks are made of minerals. A mineral is a natural, solid substance with a fixed composition, like quartz, gypsum or salt; a rock is a mixture of one or several minerals, like granite or limestone.',
        'By how they form, there are three main types of rock. Igneous rocks form when magma cools (granite, basalt). Sedimentary rocks form by the build-up of debris that compacts over time (sandstone, limestone). And metamorphic rocks form when another rock changes through heat and pressure inside the Earth (marble, slate). Over time, some rocks turn into others: this is the rock cycle.',
      ],
      ca: [
        'La part sòlida de la Terra està feta de roques, i les roques estan formades per minerals. Un mineral és una substància natural, sòlida i amb una composició fixa, com el quars, el guix o la sal; una roca és una mescla d\'un o diversos minerals, com el granit o la calcària.',
        'Segons com s\'han format, hi ha tres grans tipus de roques. Les magmàtiques o ígnies es formen en refredar-se el magma (el granit, el basalt). Les sedimentàries es formen per acumulació de restes que es compacten al llarg del temps (el gres, la calcària). I les metamòrfiques es formen quan una altra roca canvia pel calor i la pressió a l\'interior de la Terra (el marbre, la pissarra). Amb el temps, unes roques es transformen en altres: és el cicle de les roques.',
      ],
    },
    puntosClave: {
      es: [
        'Las rocas forman la parte sólida de la Tierra; están hechas de minerales.',
        'Un mineral es natural, sólido y de composición fija (cuarzo, sal, yeso).',
        'Una roca es una mezcla de uno o varios minerales (granito, caliza).',
        'Ígneas o magmáticas: al enfriarse el magma (granito, basalto).',
        'Sedimentarias: por acumulación y compactación de restos (arenisca, caliza).',
        'Metamórficas: por calor y presión (mármol, pizarra).',
        'Las rocas se transforman unas en otras: el ciclo de las rocas.',
      ],
      en: [
        'Rocks form the solid part of the Earth; they are made of minerals.',
        'A mineral is natural, solid and of fixed composition (quartz, salt, gypsum).',
        'A rock is a mixture of one or several minerals (granite, limestone).',
        'Igneous: form when magma cools (granite, basalt).',
        'Sedimentary: by build-up and compaction of debris (sandstone, limestone).',
        'Metamorphic: through heat and pressure (marble, slate).',
        'Rocks turn into one another: the rock cycle.',
      ],
      ca: [
        'Les roques formen la part sòlida de la Terra; estan fetes de minerals.',
        'Un mineral és natural, sòlid i de composició fixa (quars, sal, guix).',
        'Una roca és una mescla d\'un o diversos minerals (granit, calcària).',
        'Ígnies o magmàtiques: en refredar-se el magma (granit, basalt).',
        'Sedimentàries: per acumulació i compactació de restes (gres, calcària).',
        'Metamòrfiques: per calor i pressió (marbre, pissarra).',
        'Les roques es transformen unes en altres: el cicle de les roques.',
      ],
    },
  },

  'placas-tectonicas': {
    metaTitle: {
      es: 'Las Placas Tectónicas: capas de la Tierra y terremotos — resumen y ejercicios',
      en: 'Plate Tectonics: Earth\'s layers and earthquakes — a summary',
      ca: 'Les Plaques Tectòniques: capes de la Terra i terratrèmols — resum i exercicis',
    },
    metaDesc: {
      es: 'Las capas de la Tierra, las placas tectónicas y su movimiento, y por qué en sus bordes hay montañas, volcanes y terremotos. Resumen y test.',
      en: 'The layers of the Earth, the tectonic plates and their movement, and why their edges have mountains, volcanoes and earthquakes. Summary and test.',
      ca: 'Les capes de la Terra, les plaques tectòniques i el seu moviment, i per què als seus límits hi ha muntanyes, volcans i terratrèmols. Resum i test.',
    },
    resumen: {
      es: [
        'La Tierra tiene tres capas principales: la corteza, la fina capa sólida de fuera; el manto, mucho más grueso y en parte fundido; y el núcleo, en el centro, muy caliente y de metal. La corteza no es una pieza entera: está partida en grandes trozos llamados placas tectónicas, que encajan como un puzle.',
        'Esas placas se mueven muy despacio, unos centímetros al año, sobre el manto. En sus bordes es donde pasa casi todo: cuando dos placas chocan se levantan montañas, cuando se separan sale magma y se crea suelo nuevo, y cuando rozan se producen terremotos. Los volcanes y los terremotos se concentran, por eso, en los bordes de las placas. Hace millones de años los continentes estaban unidos en uno solo, Pangea, y se han ido separando: es la deriva continental.',
      ],
      en: [
        'The Earth has three main layers: the crust, the thin solid layer on the outside; the mantle, much thicker and partly molten; and the core, at the centre, very hot and metallic. The crust is not a single piece: it is broken into large pieces called tectonic plates, which fit together like a jigsaw.',
        'These plates move very slowly, a few centimetres a year, over the mantle. Their edges are where almost everything happens: when two plates collide, mountains rise; when they pull apart, magma comes out and new ground is created; and when they rub past each other, earthquakes occur. Volcanoes and earthquakes therefore cluster at plate edges. Millions of years ago the continents were joined in a single one, Pangaea, and have been drifting apart: this is continental drift.',
      ],
      ca: [
        'La Terra té tres capes principals: l\'escorça, la fina capa sòlida de fora; el mantell, molt més gruixut i en part fos; i el nucli, al centre, molt calent i de metall. L\'escorça no és una peça sencera: està partida en grans trossos anomenats plaques tectòniques, que encaixen com un trencaclosques.',
        'Aquestes plaques es mouen molt a poc a poc, uns centímetres l\'any, sobre el mantell. Als seus límits és on passa gairebé tot: quan dues plaques xoquen s\'aixequen muntanyes, quan se separen surt magma i es crea sòl nou, i quan freguen es produeixen terratrèmols. Els volcans i els terratrèmols es concentren, per això, als límits de les plaques. Fa milions d\'anys els continents estaven units en un de sol, Pangea, i s\'han anat separant: és la deriva continental.',
      ],
    },
    puntosClave: {
      es: [
        'La Tierra tiene tres capas: corteza, manto y núcleo.',
        'La corteza está partida en placas tectónicas que encajan como un puzle.',
        'Las placas se mueven unos centímetros al año sobre el manto.',
        'Al chocar dos placas se forman montañas.',
        'Al separarse sale magma y se crea corteza nueva.',
        'Los terremotos y volcanes se concentran en los bordes de las placas.',
        'Los continentes estuvieron unidos (Pangea): deriva continental.',
      ],
      en: [
        'The Earth has three layers: crust, mantle and core.',
        'The crust is broken into tectonic plates that fit like a jigsaw.',
        'The plates move a few centimetres a year over the mantle.',
        'When two plates collide, mountains form.',
        'When they pull apart, magma comes out and new crust is created.',
        'Earthquakes and volcanoes cluster at the edges of the plates.',
        'The continents were once joined (Pangaea): continental drift.',
      ],
      ca: [
        'La Terra té tres capes: escorça, mantell i nucli.',
        'L\'escorça està partida en plaques tectòniques que encaixen com un trencaclosques.',
        'Les plaques es mouen uns centímetres l\'any sobre el mantell.',
        'En xocar dues plaques es formen muntanyes.',
        'En separar-se surt magma i es crea escorça nova.',
        'Els terratrèmols i volcans es concentren als límits de les plaques.',
        'Els continents van estar units (Pangea): deriva continental.',
      ],
    },
  },

  'mezclas-separacion': {
    metaTitle: {
      es: 'Mezclas y Métodos de Separación — resumen y ejercicios',
      en: 'Mixtures and Separation Methods — summary and practice questions',
      ca: 'Mescles i Mètodes de Separació — resum i exercicis',
    },
    metaDesc: {
      es: 'Mezclas homogéneas y heterogéneas y cómo separarlas: filtración, decantación, evaporación y destilación. Resumen para estudiar y test con explicación.',
      en: 'Homogeneous and heterogeneous mixtures and how to separate them: filtration, decanting, evaporation and distillation. Study summary and explained test.',
      ca: 'Mescles homogènies i heterogènies i com separar-les: filtració, decantació, evaporació i destil·lació. Resum per estudiar i test amb explicació.',
    },
    resumen: {
      es: [
        'No toda la materia es pura. Muchas cosas son mezclas: dos o más sustancias juntas que no reaccionan y que conservan sus propiedades, como el agua con sal o el aire. En una mezcla homogénea no se distinguen los componentes a simple vista (el agua con azúcar, el acero); en una heterogénea sí se ven (el agua con aceite, una ensalada).',
        'Como los componentes de una mezcla no están unidos químicamente, se pueden separar por métodos físicos, eligiendo el que aproveche una diferencia entre ellos. La filtración separa un sólido de un líquido (colar el café); la decantación separa dos líquidos que no se mezclan o un sólido que se posa; la evaporación deja el sólido disuelto cuando se va el líquido (la sal del agua de mar); y la destilación separa líquidos según su temperatura de ebullición.',
      ],
      en: [
        'Not all matter is pure. Many things are mixtures: two or more substances together that do not react and keep their properties, like salt water or air. In a homogeneous mixture the components cannot be told apart by eye (sugar water, steel); in a heterogeneous one they can (oil and water, a salad).',
        'Because the components of a mixture are not chemically joined, they can be separated by physical methods, choosing the one that uses a difference between them. Filtration separates a solid from a liquid (straining coffee); decanting separates two liquids that do not mix or a solid that settles; evaporation leaves the dissolved solid behind when the liquid goes (salt from seawater); and distillation separates liquids by their boiling point.',
      ],
      ca: [
        'No tota la matèria és pura. Moltes coses són mescles: dues o més substàncies juntes que no reaccionen i que conserven les seves propietats, com l\'aigua amb sal o l\'aire. En una mescla homogènia no es distingeixen els components a simple vista (l\'aigua amb sucre, l\'acer); en una heterogènia sí que es veuen (l\'aigua amb oli, una amanida).',
        'Com que els components d\'una mescla no estan units químicament, es poden separar per mètodes físics, triant el que aprofiti una diferència entre ells. La filtració separa un sòlid d\'un líquid (colar el cafè); la decantació separa dos líquids que no es mesclen o un sòlid que es diposita; l\'evaporació deixa el sòlid dissolt quan se\'n va el líquid (la sal de l\'aigua de mar); i la destil·lació separa líquids segons la seva temperatura d\'ebullició.',
      ],
    },
    puntosClave: {
      es: [
        'Una mezcla son dos o más sustancias juntas que conservan sus propiedades.',
        'Homogénea: no se ven los componentes (agua con azúcar). Heterogénea: sí (agua con aceite).',
        'Los componentes de una mezcla se separan por métodos físicos.',
        'Filtración: separa un sólido de un líquido (colar).',
        'Decantación: separa líquidos que no se mezclan o un sólido que se posa.',
        'Evaporación: el líquido se va y queda el sólido disuelto (la sal).',
        'Destilación: separa líquidos por su temperatura de ebullición.',
      ],
      en: [
        'A mixture is two or more substances together that keep their properties.',
        'Homogeneous: components not visible (sugar water). Heterogeneous: visible (oil and water).',
        'The components of a mixture are separated by physical methods.',
        'Filtration: separates a solid from a liquid (straining).',
        'Decanting: separates liquids that do not mix or a solid that settles.',
        'Evaporation: the liquid leaves and the dissolved solid remains (salt).',
        'Distillation: separates liquids by their boiling point.',
      ],
      ca: [
        'Una mescla són dues o més substàncies juntes que conserven les seves propietats.',
        'Homogènia: no es veuen els components (aigua amb sucre). Heterogènia: sí (aigua amb oli).',
        'Els components d\'una mescla es separen per mètodes físics.',
        'Filtració: separa un sòlid d\'un líquid (colar).',
        'Decantació: separa líquids que no es mesclen o un sòlid que es diposita.',
        'Evaporació: el líquid se\'n va i queda el sòlid dissolt (la sal).',
        'Destil·lació: separa líquids per la seva temperatura d\'ebullició.',
      ],
    },
  },

  'formulacion': {
    metaTitle: {
      es: 'Formulación Química: valencias y nomenclatura — resumen y ejercicios',
      en: 'Chemical Formulas: valencies and naming — summary and practice questions',
      ca: 'Formulació Química: valències i nomenclatura — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es formular y nombrar compuestos, las valencias, los subíndices y las familias (óxidos, hidruros, hidróxidos y sales) con la nomenclatura IUPAC. Resumen y test.',
      en: 'What formulating and naming compounds means, valencies, subscripts and the families (oxides, hydrides, hydroxides and salts) with IUPAC naming. Summary and test.',
      ca: 'Què és formular i anomenar compostos, les valències, els subíndexs i les famílies (òxids, hidrurs, hidròxids i sals) amb la nomenclatura IUPAC. Resum i test.',
    },
    resumen: {
      es: [
        'Formular es escribir con símbolos y números la composición de un compuesto químico, y nombrarlo es ponerle su nombre. Cada elemento aporta su valencia, el número de enlaces que puede hacer; combinando las valencias de los elementos se obtiene la fórmula, con subíndices que indican cuántos átomos de cada uno hay.',
        'Los compuestos se agrupan por familias. Los óxidos son un elemento con oxígeno (como el óxido de hierro); los hidruros, un elemento con hidrógeno; los hidróxidos llevan el grupo OH y son las bases; y las sales se forman al combinar un metal con un no metal. Hay unas reglas de nomenclatura, las de la IUPAC, que dicen cómo nombrar cada compuesto para que todo el mundo lo entienda igual.',
      ],
      en: [
        'Formulating is writing the composition of a chemical compound with symbols and numbers, and naming it is giving it its name. Each element brings its valency, the number of bonds it can make; by combining the elements\' valencies you get the formula, with subscripts showing how many atoms of each there are.',
        'Compounds are grouped into families. Oxides are an element with oxygen (like iron oxide); hydrides, an element with hydrogen; hydroxides carry the OH group and are the bases; and salts form when a metal combines with a non-metal. There are naming rules, the IUPAC ones, that state how to name each compound so everyone understands it the same way.',
      ],
      ca: [
        'Formular és escriure amb símbols i nombres la composició d\'un compost químic, i anomenar-lo és posar-li el nom. Cada element aporta la seva valència, el nombre d\'enllaços que pot fer; combinant les valències dels elements s\'obté la fórmula, amb subíndexs que indiquen quants àtoms de cadascun hi ha.',
        'Els compostos s\'agrupen per famílies. Els òxids són un element amb oxigen (com l\'òxid de ferro); els hidrurs, un element amb hidrogen; els hidròxids porten el grup OH i són les bases; i les sals es formen en combinar un metall amb un no metall. Hi ha unes regles de nomenclatura, les de la IUPAC, que diuen com anomenar cada compost perquè tothom l\'entengui igual.',
      ],
    },
    puntosClave: {
      es: [
        'Formular es escribir la fórmula de un compuesto; nombrarlo, darle nombre.',
        'La valencia es el número de enlaces que puede hacer un elemento.',
        'Los subíndices indican cuántos átomos de cada elemento hay (H₂O).',
        'Óxidos: elemento + oxígeno. Hidruros: elemento + hidrógeno.',
        'Hidróxidos: llevan el grupo OH; son las bases.',
        'Las sales se forman al combinar un metal con un no metal.',
        'La nomenclatura IUPAC fija cómo nombrar cada compuesto.',
      ],
      en: [
        'Formulating is writing a compound\'s formula; naming is giving it a name.',
        'Valency is the number of bonds an element can make.',
        'Subscripts show how many atoms of each element there are (H₂O).',
        'Oxides: element + oxygen. Hydrides: element + hydrogen.',
        'Hydroxides: carry the OH group; they are the bases.',
        'Salts form when a metal combines with a non-metal.',
        'IUPAC naming sets how to name each compound.',
      ],
      ca: [
        'Formular és escriure la fórmula d\'un compost; anomenar-lo, donar-li nom.',
        'La valència és el nombre d\'enllaços que pot fer un element.',
        'Els subíndexs indiquen quants àtoms de cada element hi ha (H₂O).',
        'Òxids: element + oxigen. Hidrurs: element + hidrogen.',
        'Hidròxids: porten el grup OH; són les bases.',
        'Les sals es formen en combinar un metall amb un no metall.',
        'La nomenclatura IUPAC fixa com anomenar cada compost.',
      ],
    },
  },

  'enlace-quimico': {
    metaTitle: {
      es: 'El enlace químico: iónico, covalente, metálico y fuerzas intermoleculares — resumen y ejercicios',
      en: 'Chemical bonding: ionic, covalent, metallic and intermolecular forces — a summary',
      ca: 'L’enllaç químic: iònic, covalent, metàl·lic i forces intermoleculars — resum i exercicis',
    },
    metaDesc: {
      es: 'Regla del octeto, enlaces iónico, covalente y metálico, propiedades de cada sustancia, electronegatividad, polaridad, geometría y puentes de hidrógeno. Resumen y test.',
      en: 'The octet rule, ionic, covalent and metallic bonds, properties of each substance, electronegativity, polarity, molecular shape and hydrogen bonds. Summary and test.',
      ca: 'Regla de l’octet, enllaços iònic, covalent i metàl·lic, propietats de cada substància, electronegativitat, polaritat, geometria i ponts d’hidrogen. Resum i test.',
    },
    resumen: {
      es: [
        'Los átomos se unen para ser más estables, en general completando ocho electrones en su última capa (regla del octeto). Entre un metal y un no metal, el metal cede electrones y se forman iones que se atraen: enlace iónico, con redes cristalinas duras, de alto punto de fusión, que conducen la electricidad fundidas o disueltas. Entre no metales se comparten pares de electrones: enlace covalente, que forma moléculas (agua, CO₂) o redes como el diamante. En los metales, los cationes están rodeados por una nube de electrones libres que explica que conduzcan y sean dúctiles.',
        'Cuando dos átomos con distinta electronegatividad comparten electrones, el enlace es polar. La forma de la molécula, que se predice con la teoría RPECV, decide si los polos se anulan (CO₂, lineal y apolar) o no (agua, angular y polar). Entre moléculas actúan fuerzas más débiles —puentes de hidrógeno y fuerzas de Van der Waals— que explican los puntos de ebullición y la solubilidad.',
      ],
      en: [
        'Atoms bond to become more stable, usually by completing eight electrons in their outer shell (the octet rule). Between a metal and a non-metal, the metal gives up electrons and ions form that attract each other: an ionic bond, with hard crystal lattices of high melting point that conduct electricity when molten or dissolved. Between non-metals, pairs of electrons are shared: a covalent bond, forming molecules (water, CO₂) or networks like diamond. In metals, the cations are surrounded by a sea of free electrons, which explains why they conduct and are ductile.',
        'When two atoms with different electronegativities share electrons, the bond is polar. The shape of the molecule, predicted by VSEPR theory, decides whether the poles cancel (CO₂, linear and non-polar) or not (water, bent and polar). Between molecules, weaker forces act — hydrogen bonds and van der Waals forces — which explain boiling points and solubility.',
      ],
      ca: [
        'Els àtoms s’uneixen per ser més estables, en general completant vuit electrons a l’última capa (regla de l’octet). Entre un metall i un no-metall, el metall cedeix electrons i es formen ions que s’atrauen: enllaç iònic, amb xarxes cristal·lines dures, d’alt punt de fusió, que condueixen l’electricitat foses o dissoltes. Entre no-metalls es comparteixen parells d’electrons: enllaç covalent, que forma molècules (aigua, CO₂) o xarxes com el diamant. En els metalls, els cations estan envoltats per un núvol d’electrons lliures que explica que condueixin i siguin dúctils.',
        'Quan dos àtoms amb diferent electronegativitat comparteixen electrons, l’enllaç és polar. La forma de la molècula, que es prediu amb la teoria RPECV, decideix si els pols s’anul·len (CO₂, lineal i apolar) o no (aigua, angular i polar). Entre molècules actuen forces més febles —ponts d’hidrogen i forces de Van der Waals— que expliquen els punts d’ebullició i la solubilitat.',
      ],
    },
    puntosClave: {
      es: ['Regla del octeto: 8 electrones en la última capa.', 'Iónico: metal + no metal, cesión de electrones.', 'Covalente: no metales, electrones compartidos.', 'Metálico: cationes y nube de electrones libres.', 'Los iónicos conducen fundidos o disueltos, no sólidos.', 'Electronegatividad: máxima en el flúor.', 'La geometría (RPECV) decide si una molécula es polar.', 'Puentes de hidrógeno: el agua hierve a 100 °C.'],
      en: ['Octet rule: 8 electrons in the outer shell.', 'Ionic: metal + non-metal, electron transfer.', 'Covalent: non-metals, shared electrons.', 'Metallic: cations and a sea of free electrons.', 'Ionic compounds conduct molten or dissolved, not solid.', 'Electronegativity: highest in fluorine.', 'Shape (VSEPR) decides whether a molecule is polar.', 'Hydrogen bonds: water boils at 100 °C.'],
      ca: ['Regla de l’octet: 8 electrons a l’última capa.', 'Iònic: metall + no-metall, cessió d’electrons.', 'Covalent: no-metalls, electrons compartits.', 'Metàl·lic: cations i núvol d’electrons lliures.', 'Els iònics condueixen fosos o dissolts, no sòlids.', 'Electronegativitat: màxima en el fluor.', 'La geometria (RPECV) decideix si una molècula és polar.', 'Ponts d’hidrogen: l’aigua bull a 100 °C.'],
    },
  },
  'quimica-organica': {
    metaTitle: {
      es: 'Química orgánica: hidrocarburos, grupos funcionales y nomenclatura — resumen y ejercicios',
      en: 'Organic chemistry: hydrocarbons, functional groups and naming — a summary',
      ca: 'Química orgànica: hidrocarburs, grups funcionals i nomenclatura — resum i exercicis',
    },
    metaDesc: {
      es: 'El carbono y sus cadenas: alcanos, alquenos, alquinos y benceno, alcoholes, aldehídos, cetonas, ácidos, ésteres y aminas, isomería y reacciones. Resumen y test.',
      en: 'Carbon and its chains: alkanes, alkenes, alkynes and benzene, alcohols, aldehydes, ketones, acids, esters and amines, isomerism and reactions. Summary and test.',
      ca: 'El carboni i les seves cadenes: alcans, alquens, alquins i benzè, alcohols, aldehids, cetones, àcids, èsters i amines, isomeria i reaccions. Resum i test.',
    },
    resumen: {
      es: [
        'La química orgánica estudia los compuestos del carbono. El carbono forma cuatro enlaces y puede unirse consigo mismo en cadenas largas, ramificadas o en anillos, con enlaces simples, dobles o triples. Los hidrocarburos solo tienen C e H: alcanos (-ano, enlaces simples, CₙH₂ₙ₊₂), alquenos (-eno, un doble enlace), alquinos (-ino, triple) y aromáticos como el benceno. Los nombres se forman con un prefijo según el número de carbonos (met-, et-, prop-, but-, pent-…) y una terminación según la familia.',
        'Los grupos funcionales dan a cada familia sus propiedades: alcoholes (–OH, -ol), aldehídos (–CHO, -al), cetonas (C=O en medio, -ona), ácidos carboxílicos (–COOH), ésteres (que huelen a fruta) y aminas (–NH₂). Compuestos con la misma fórmula y distinta estructura son isómeros. Las reacciones típicas son la combustión (CO₂ + H₂O), la adición a los dobles enlaces, la esterificación y la polimerización, que da plásticos como el polietileno.',
      ],
      en: [
        'Organic chemistry studies carbon compounds. Carbon forms four bonds and can join to itself in long chains, branches or rings, with single, double or triple bonds. Hydrocarbons contain only C and H: alkanes (-ane, single bonds, CₙH₂ₙ₊₂), alkenes (-ene, one double bond), alkynes (-yne, triple) and aromatics such as benzene. Names are built from a prefix for the number of carbons (meth-, eth-, prop-, but-, pent-…) and an ending for the family.',
        'Functional groups give each family its properties: alcohols (–OH, -ol), aldehydes (–CHO, -al), ketones (C=O in the middle, -one), carboxylic acids (–COOH), esters (which smell fruity) and amines (–NH₂). Compounds with the same formula and different structure are isomers. The typical reactions are combustion (CO₂ + H₂O), addition to double bonds, esterification and polymerisation, which gives plastics such as polythene.',
      ],
      ca: [
        'La química orgànica estudia els compostos del carboni. El carboni forma quatre enllaços i pot unir-se amb si mateix en cadenes llargues, ramificades o en anells, amb enllaços simples, dobles o triples. Els hidrocarburs només tenen C i H: alcans (-à, enllaços simples, CₙH₂ₙ₊₂), alquens (-è, un doble enllaç), alquins (-í, triple) i aromàtics com el benzè. Els noms es formen amb un prefix segons el nombre de carbonis (met-, et-, prop-, but-, pent-…) i una terminació segons la família.',
        'Els grups funcionals donen a cada família les seves propietats: alcohols (–OH, -ol), aldehids (–CHO, -al), cetones (C=O al mig, -ona), àcids carboxílics (–COOH), èsters (que fan olor de fruita) i amines (–NH₂). Compostos amb la mateixa fórmula i estructura diferent són isòmers. Les reaccions típiques són la combustió (CO₂ + H₂O), l’addició als dobles enllaços, l’esterificació i la polimerització, que dona plàstics com el polietilè.',
      ],
    },
    puntosClave: {
      es: ['El carbono forma 4 enlaces y cadenas.', 'Hidrocarburos: solo C e H.', 'Alcanos -ano, alquenos -eno, alquinos -ino.', 'Prefijos: met-, et-, prop-, but-, pent-…', 'Alcohol –OH, aldehído –CHO, cetona C=O, ácido –COOH.', 'Ácido + alcohol → éster + agua.', 'Isómeros: misma fórmula, distinta estructura.', 'Combustión: CO₂ + H₂O; adición en los dobles enlaces.'],
      en: ['Carbon forms 4 bonds and chains.', 'Hydrocarbons: only C and H.', 'Alkanes -ane, alkenes -ene, alkynes -yne.', 'Prefixes: meth-, eth-, prop-, but-, pent-…', 'Alcohol –OH, aldehyde –CHO, ketone C=O, acid –COOH.', 'Acid + alcohol → ester + water.', 'Isomers: same formula, different structure.', 'Combustion: CO₂ + H₂O; addition at double bonds.'],
      ca: ['El carboni forma 4 enllaços i cadenes.', 'Hidrocarburs: només C i H.', 'Alcans -à, alquens -è, alquins -í.', 'Prefixos: met-, et-, prop-, but-, pent-…', 'Alcohol –OH, aldehid –CHO, cetona C=O, àcid –COOH.', 'Àcid + alcohol → èster + aigua.', 'Isòmers: mateixa fórmula, estructura diferent.', 'Combustió: CO₂ + H₂O; addició als dobles enllaços.'],
    },
  },
  estequiometria: {
    metaTitle: {
      es: 'El mol y la estequiometría: masa molar, gases y reactivo limitante — resumen y ejercicios',
      en: 'The mole and stoichiometry: molar mass, gases and limiting reactant — a summary',
      ca: 'El mol i l’estequiometria: massa molar, gasos i reactiu limitant — resum i exercicis',
    },
    metaDesc: {
      es: 'El mol y el número de Avogadro, la masa molar, las leyes ponderales, los gases ideales y los cálculos con reacciones: reactivo limitante, pureza y rendimiento. Resumen y test.',
      en: 'The mole and Avogadro’s number, molar mass, the mass laws, ideal gases and reaction calculations: limiting reactant, purity and yield. Summary and test.',
      ca: 'El mol i el nombre d’Avogadro, la massa molar, les lleis ponderals, els gasos ideals i els càlculs amb reaccions: reactiu limitant, puresa i rendiment. Resum i test.',
    },
    resumen: {
      es: [
        'Los átomos son demasiado pequeños para contarlos uno a uno, así que la química los cuenta por moles: un mol son 6,022 · 10²³ partículas (el número de Avogadro). La masa molar dice cuánto pesa un mol y se obtiene sumando las masas atómicas de la fórmula: el agua, H₂O, tiene 2 · 1 + 16 = 18 g/mol. Con ella se pasa de gramos a moles (n = m ÷ M) y de moles a gramos.',
        'Una ecuación ajustada se lee en moles: 2 H₂ + O₂ → 2 H₂O significa que 2 mol de hidrógeno reaccionan con 1 de oxígeno. Para calcular, se pasa el dato a moles, se aplica la proporción de los coeficientes y se vuelve a la unidad pedida. El reactivo que se acaba antes es el limitante y decide cuánto producto sale; en la práctica sale menos (rendimiento) y las muestras no son puras (riqueza). En los gases, PV = nRT con la temperatura siempre en kelvin, y 1 mol ocupa 22,4 L a 0 °C y 1 atm.',
      ],
      en: [
        'Atoms are far too small to count one by one, so chemistry counts them in moles: one mole is 6.022 · 10²³ particles (Avogadro’s number). The molar mass says how much a mole weighs and is found by adding the atomic masses in the formula: water, H₂O, has 2 · 1 + 16 = 18 g/mol. With it you convert grams to moles (n = m ÷ M) and moles to grams.',
        'A balanced equation is read in moles: 2 H₂ + O₂ → 2 H₂O means 2 mol of hydrogen react with 1 of oxygen. To calculate, convert the data to moles, apply the ratio of the coefficients and convert back to the unit asked for. The reactant that runs out first is the limiting one and decides how much product forms; in practice less forms (yield) and samples are not pure (purity). For gases, PV = nRT with temperature always in kelvin, and 1 mol takes up 22.4 L at 0 °C and 1 atm.',
      ],
      ca: [
        'Els àtoms són massa petits per comptar-los un per un, així que la química els compta per mols: un mol són 6,022 · 10²³ partícules (el nombre d’Avogadro). La massa molar diu quant pesa un mol i s’obté sumant les masses atòmiques de la fórmula: l’aigua, H₂O, té 2 · 1 + 16 = 18 g/mol. Amb ella es passa de grams a mols (n = m ÷ M) i de mols a grams.',
        'Una equació ajustada es llegeix en mols: 2 H₂ + O₂ → 2 H₂O vol dir que 2 mol d’hidrogen reaccionen amb 1 d’oxigen. Per calcular, es passa la dada a mols, s’aplica la proporció dels coeficients i es torna a la unitat demanada. El reactiu que s’acaba abans és el limitant i decideix quant producte surt; a la pràctica en surt menys (rendiment) i les mostres no són pures (riquesa). En els gasos, PV = nRT amb la temperatura sempre en kelvin, i 1 mol ocupa 22,4 L a 0 °C i 1 atm.',
      ],
    },
    puntosClave: {
      es: [
        '1 mol = 6,022 · 10²³ partículas (número de Avogadro).',
        'Masa molar: suma de las masas atómicas de la fórmula, en g/mol.',
        'n = m ÷ M: de gramos a moles; m = n · M: de moles a gramos.',
        'Lavoisier: la masa se conserva. Proust: cada compuesto tiene una proporción fija en masa.',
        'Los coeficientes de una ecuación ajustada son proporciones en moles, no en gramos.',
        'El reactivo limitante es el que se acaba antes, no el que tiene menos moles.',
        'Rendimiento = obtenido ÷ teórico · 100; nunca pasa del 100 %.',
        'Gases: PV = nRT, con T en kelvin; 1 mol ocupa 22,4 L a 0 °C y 1 atm.',
      ],
      en: [
        '1 mol = 6.022 · 10²³ particles (Avogadro’s number).',
        'Molar mass: the sum of the atomic masses in the formula, in g/mol.',
        'n = m ÷ M: grams to moles; m = n · M: moles to grams.',
        'Lavoisier: mass is conserved. Proust: each compound has a fixed mass ratio.',
        'The coefficients of a balanced equation are mole ratios, not gram ratios.',
        'The limiting reactant is the one that runs out first, not the one with fewer moles.',
        'Yield = obtained ÷ theoretical · 100; it never exceeds 100 %.',
        'Gases: PV = nRT, with T in kelvin; 1 mol takes up 22.4 L at 0 °C and 1 atm.',
      ],
      ca: [
        '1 mol = 6,022 · 10²³ partícules (nombre d’Avogadro).',
        'Massa molar: suma de les masses atòmiques de la fórmula, en g/mol.',
        'n = m ÷ M: de grams a mols; m = n · M: de mols a grams.',
        'Lavoisier: la massa es conserva. Proust: cada compost té una proporció fixa en massa.',
        'Els coeficients d’una equació ajustada són proporcions en mols, no en grams.',
        'El reactiu limitant és el que s’acaba abans, no el que té menys mols.',
        'Rendiment = obtingut ÷ teòric · 100; mai no passa del 100 %.',
        'Gasos: PV = nRT, amb T en kelvin; 1 mol ocupa 22,4 L a 0 °C i 1 atm.',
      ],
    },
  },
  dinamica: {
    metaTitle: {
      es: 'Dinámica: leyes de Newton, rozamiento, plano inclinado y gravitación — resumen y ejercicios',
      en: 'Dynamics: Newton’s laws, friction, inclined planes and gravitation — a summary',
      ca: 'Dinàmica: lleis de Newton, fregament, pla inclinat i gravitació — resum i exercicis',
    },
    metaDesc: {
      es: 'Las tres leyes de Newton, peso y masa, rozamiento, plano inclinado, tensiones, momento lineal e impulso, fuerza centrípeta y gravitación universal. Resumen y test.',
      en: 'Newton’s three laws, weight and mass, friction, inclined planes, tension, momentum and impulse, centripetal force and universal gravitation. Summary and test.',
      ca: 'Les tres lleis de Newton, pes i massa, fregament, pla inclinat, tensions, moment lineal i impuls, força centrípeta i gravitació universal. Resum i test.',
    },
    resumen: {
      es: [
        'La dinámica estudia por qué se mueven los cuerpos. Las tres leyes de Newton lo resumen: sin fuerza neta, un cuerpo sigue en reposo o en línea recta a velocidad constante (inercia); la fuerza neta produce una aceleración, F = m · a; y si A empuja a B, B empuja a A con la misma fuerza en sentido contrario. El peso es una fuerza, P = m · g, mientras que la masa no cambia de un planeta a otro.',
        'Para resolver un problema se dibujan todas las fuerzas sobre el cuerpo y se suman como vectores: el peso, la normal, el rozamiento (F = μ · N) y las tensiones. En un plano inclinado el peso se descompone en m · g · sen α, que lo hace bajar, y m · g · cos α, que equilibra la normal. El momento lineal, p = m · v, se conserva cuando no hay fuerzas externas; para girar hace falta una fuerza centrípeta, m · v² ÷ r; y dos masas se atraen con F = G · m₁ · m₂ ÷ d².',
      ],
      en: [
        'Dynamics studies why bodies move. Newton’s three laws sum it up: with no net force a body stays at rest or moves in a straight line at constant speed (inertia); a net force produces an acceleration, F = m · a; and if A pushes B, B pushes A with the same force in the opposite direction. Weight is a force, W = m · g, while mass does not change from one planet to another.',
        'To solve a problem, draw every force on the body and add them as vectors: weight, the normal force, friction (F = μ · N) and tension. On an incline, weight splits into m · g · sin α, which pulls it down, and m · g · cos α, which the normal force balances. Momentum, p = m · v, is conserved when there are no external forces; turning needs a centripetal force, m · v² ÷ r; and two masses attract with F = G · m₁ · m₂ ÷ d².',
      ],
      ca: [
        'La dinàmica estudia per què es mouen els cossos. Les tres lleis de Newton ho resumeixen: sense força neta, un cos continua en repòs o en línia recta a velocitat constant (inèrcia); la força neta produeix una acceleració, F = m · a; i si A empeny B, B empeny A amb la mateixa força en sentit contrari. El pes és una força, P = m · g, mentre que la massa no canvia d’un planeta a un altre.',
        'Per resoldre un problema es dibuixen totes les forces sobre el cos i se sumen com a vectors: el pes, la normal, el fregament (F = μ · N) i les tensions. En un pla inclinat el pes es descompon en m · g · sin α, que el fa baixar, i m · g · cos α, que equilibra la normal. El moment lineal, p = m · v, es conserva quan no hi ha forces externes; per girar cal una força centrípeta, m · v² ÷ r; i dues masses s’atrauen amb F = G · m₁ · m₂ ÷ d².',
      ],
    },
    puntosClave: {
      es: [
        '1.ª ley: sin fuerza neta, reposo o velocidad constante.',
        '2.ª ley: F = m · a (1 N = 1 kg · 1 m/s²).',
        '3.ª ley: acción y reacción, iguales y sobre cuerpos distintos.',
        'Peso P = m · g (newtons); la masa (kg) no cambia de un lugar a otro.',
        'Rozamiento: F = μ · N, siempre en contra del movimiento.',
        'Plano inclinado: m · g · sen α hacia abajo; N = m · g · cos α.',
        'Momento lineal p = m · v; se conserva sin fuerzas externas.',
        'Fuerza centrípeta m · v² ÷ r; gravitación F = G · m₁ · m₂ ÷ d².',
      ],
      en: [
        '1st law: no net force, rest or constant velocity.',
        '2nd law: F = m · a (1 N = 1 kg · 1 m/s²).',
        '3rd law: action and reaction, equal and on different bodies.',
        'Weight W = m · g (newtons); mass (kg) does not change from place to place.',
        'Friction: F = μ · N, always opposing motion.',
        'Incline: m · g · sin α down the slope; N = m · g · cos α.',
        'Momentum p = m · v; conserved without external forces.',
        'Centripetal force m · v² ÷ r; gravitation F = G · m₁ · m₂ ÷ d².',
      ],
      ca: [
        '1a llei: sense força neta, repòs o velocitat constant.',
        '2a llei: F = m · a (1 N = 1 kg · 1 m/s²).',
        '3a llei: acció i reacció, iguals i sobre cossos diferents.',
        'Pes P = m · g (newtons); la massa (kg) no canvia d’un lloc a un altre.',
        'Fregament: F = μ · N, sempre en contra del moviment.',
        'Pla inclinat: m · g · sin α cap avall; N = m · g · cos α.',
        'Moment lineal p = m · v; es conserva sense forces externes.',
        'Força centrípeta m · v² ÷ r; gravitació F = G · m₁ · m₂ ÷ d².',
      ],
    },
  },
  'disoluciones': {
    metaTitle: {
      es: 'Las Disoluciones: soluto, disolvente y concentración — resumen y ejercicios',
      en: 'Solutions: solute, solvent and concentration — a summary',
      ca: 'Les Dissolucions: solut, dissolvent i concentració — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es una disolución, la diferencia entre soluto y disolvente, las disoluciones saturadas y la concentración (g/L, % y molaridad). Resumen y test.',
      en: 'What a solution is, the difference between solute and solvent, saturated solutions and concentration (g/L, % and molarity). Summary and test.',
      ca: 'Què és una dissolució, la diferència entre solut i dissolvent, les dissolucions saturades i la concentració (g/L, % i molaritat). Resum i test.',
    },
    resumen: {
      es: [
        'Una disolución es una mezcla homogénea de dos sustancias: el soluto, que está en menor cantidad y se disuelve, y el disolvente, que está en mayor cantidad y lo disuelve. El agua con sal es una disolución: la sal es el soluto y el agua, el disolvente. El disolvente más habitual es el agua.',
        'Hay un límite para lo que se puede disolver: cuando el disolvente ya no admite más soluto, la disolución está saturada. La cantidad de soluto que hay en una disolución es la concentración, y se puede expresar de varias formas: en gramos por litro (g/L), en porcentaje o con la molaridad. La temperatura influye: en caliente, casi siempre se disuelve más soluto.',
      ],
      en: [
        'A solution is a homogeneous mixture of two substances: the solute, which is in the smaller amount and dissolves, and the solvent, which is in the larger amount and dissolves it. Salt water is a solution: salt is the solute and water the solvent. The most common solvent is water.',
        'There is a limit to what can be dissolved: when the solvent takes no more solute, the solution is saturated. The amount of solute in a solution is the concentration, and it can be expressed in several ways: in grams per litre (g/L), as a percentage or with molarity. Temperature matters: when hot, more solute usually dissolves.',
      ],
      ca: [
        'Una dissolució és una mescla homogènia de dues substàncies: el solut, que està en menor quantitat i es dissol, i el dissolvent, que està en major quantitat i el dissol. L\'aigua amb sal és una dissolució: la sal és el solut i l\'aigua, el dissolvent. El dissolvent més habitual és l\'aigua.',
        'Hi ha un límit per al que es pot dissoldre: quan el dissolvent ja no admet més solut, la dissolució està saturada. La quantitat de solut que hi ha en una dissolució és la concentració, i es pot expressar de diverses maneres: en grams per litre (g/L), en percentatge o amb la molaritat. La temperatura influeix: en calent, gairebé sempre es dissol més solut.',
      ],
    },
    puntosClave: {
      es: [
        'Una disolución es una mezcla homogénea de soluto y disolvente.',
        'Soluto: el que se disuelve (menor cantidad). Disolvente: el que disuelve (mayor).',
        'El disolvente más común es el agua.',
        'Una disolución saturada no admite más soluto.',
        'La concentración mide cuánto soluto hay: g/L, % o molaridad.',
        'La temperatura influye: en caliente suele disolverse más.',
        'Una disolución no se separa filtrando (el soluto está disuelto); hay que evaporar.',
      ],
      en: [
        'A solution is a homogeneous mixture of solute and solvent.',
        'Solute: what dissolves (smaller amount). Solvent: what dissolves it (larger).',
        'The most common solvent is water.',
        'A saturated solution takes no more solute.',
        'Concentration measures how much solute there is: g/L, % or molarity.',
        'Temperature matters: when hot, more usually dissolves.',
        'A solution is not separated by filtering (the solute is dissolved); you must evaporate.',
      ],
      ca: [
        'Una dissolució és una mescla homogènia de solut i dissolvent.',
        'Solut: el que es dissol (menor quantitat). Dissolvent: el que dissol (major).',
        'El dissolvent més comú és l\'aigua.',
        'Una dissolució saturada no admet més solut.',
        'La concentració mesura quant solut hi ha: g/L, % o molaritat.',
        'La temperatura influeix: en calent sol dissoldre\'s més.',
        'Una dissolució no se separa filtrant (el solut està dissolt); cal evaporar.',
      ],
    },
  },

  'energia': {
    metaTitle: {
      es: 'La Energía: formas, transformaciones y fuentes — resumen y ejercicios',
      en: 'Energy: forms, transformations and sources — summary and practice questions',
      ca: 'L\'Energia: formes, transformacions i fonts — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la energía, sus formas (cinética, potencial, térmica…), la conservación de la energía y las fuentes renovables y no renovables. Resumen y test.',
      en: 'What energy is, its forms (kinetic, potential, thermal…), the conservation of energy and renewable and non-renewable sources. Summary and test.',
      ca: 'Què és l\'energia, les seves formes (cinètica, potencial, tèrmica…), la conservació de l\'energia i les fonts renovables i no renovables. Resum i test.',
    },
    resumen: {
      es: [
        'La energía es la capacidad de producir cambios: mover algo, calentarlo, encender una luz. Hay muchas formas de energía —cinética (la del movimiento), potencial (la almacenada por la posición o la altura), térmica, eléctrica, química, luminosa— y todas se miden en julios (J).',
        'La energía ni se crea ni se destruye, solo se transforma de una forma en otra: es el principio de conservación de la energía. Una bombilla convierte energía eléctrica en luz (y algo de calor); una persona, la energía química de los alimentos en movimiento. Las fuentes de energía pueden ser renovables, que no se agotan (el Sol, el viento, el agua), o no renovables, que sí (el petróleo, el carbón, el gas).',
      ],
      en: [
        'Energy is the ability to produce changes: to move something, heat it, light a lamp. There are many forms of energy —kinetic (that of motion), potential (stored by position or height), thermal, electrical, chemical, light— and all are measured in joules (J).',
        'Energy is neither created nor destroyed, it only changes from one form into another: this is the principle of conservation of energy. A bulb turns electrical energy into light (and some heat); a person turns the chemical energy of food into movement. Energy sources can be renewable, which do not run out (the Sun, wind, water), or non-renewable, which do (oil, coal, gas).',
      ],
      ca: [
        'L\'energia és la capacitat de produir canvis: moure alguna cosa, escalfar-la, encendre un llum. Hi ha moltes formes d\'energia —cinètica (la del moviment), potencial (l\'emmagatzemada per la posició o l\'alçada), tèrmica, elèctrica, química, lluminosa— i totes es mesuren en joules (J).',
        'L\'energia ni es crea ni es destrueix, només es transforma d\'una forma en una altra: és el principi de conservació de l\'energia. Una bombeta converteix energia elèctrica en llum (i una mica de calor); una persona, l\'energia química dels aliments en moviment. Les fonts d\'energia poden ser renovables, que no s\'esgoten (el Sol, el vent, l\'aigua), o no renovables, que sí (el petroli, el carbó, el gas).',
      ],
    },
    puntosClave: {
      es: [
        'La energía es la capacidad de producir cambios; se mide en julios (J).',
        'Formas: cinética, potencial, térmica, eléctrica, química, luminosa…',
        'Energía cinética: la del movimiento. Potencial: la almacenada (altura, posición).',
        'La energía ni se crea ni se destruye: se transforma (conservación).',
        'Los aparatos transforman una forma de energía en otra.',
        'Fuentes renovables (Sol, viento, agua) frente a no renovables (petróleo, carbón).',
        'El rendimiento mide cuánta energía se aprovecha y cuánta se pierde (calor).',
      ],
      en: [
        'Energy is the ability to produce changes; it is measured in joules (J).',
        'Forms: kinetic, potential, thermal, electrical, chemical, light…',
        'Kinetic energy: that of motion. Potential: stored (height, position).',
        'Energy is neither created nor destroyed: it transforms (conservation).',
        'Devices transform one form of energy into another.',
        'Renewable sources (Sun, wind, water) versus non-renewable (oil, coal).',
        'Efficiency measures how much energy is used and how much is lost (heat).',
      ],
      ca: [
        'L\'energia és la capacitat de produir canvis; es mesura en joules (J).',
        'Formes: cinètica, potencial, tèrmica, elèctrica, química, lluminosa…',
        'Energia cinètica: la del moviment. Potencial: l\'emmagatzemada (alçada, posició).',
        'L\'energia ni es crea ni es destrueix: es transforma (conservació).',
        'Els aparells transformen una forma d\'energia en una altra.',
        'Fonts renovables (Sol, vent, aigua) davant de no renovables (petroli, carbó).',
        'El rendiment mesura quanta energia s\'aprofita i quanta es perd (calor).',
      ],
    },
  },

  'ondas-luz': {
    metaTitle: {
      es: 'Ondas, Sonido y Luz: reflexión y refracción — resumen y ejercicios',
      en: 'Waves, Sound and Light: reflection and refraction — a summary',
      ca: 'Ones, So i Llum: reflexió i refracció — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es una onda, la diferencia entre el sonido (onda mecánica) y la luz (onda electromagnética), y la reflexión y la refracción de la luz. Resumen y test.',
      en: 'What a wave is, the difference between sound (a mechanical wave) and light (an electromagnetic wave), and the reflection and refraction of light. Summary and test.',
      ca: 'Què és una ona, la diferència entre el so (ona mecànica) i la llum (ona electromagnètica), i la reflexió i la refracció de la llum. Resum i test.',
    },
    resumen: {
      es: [
        'Una onda es una perturbación que se propaga y transporta energía, pero no materia, de un sitio a otro. El sonido y la luz son ondas. Las ondas tienen amplitud, relacionada con la intensidad, y frecuencia, relacionada con el tono en el sonido y con el color en la luz.',
        'El sonido es una onda mecánica: necesita un medio (aire, agua) para viajar, por eso en el vacío no se oye nada. La luz es una onda electromagnética y sí viaja por el vacío, por eso nos llega la del Sol. La luz puede reflejarse, rebotar como en un espejo, o refractarse, cambiar de dirección al pasar de un medio a otro, como el lápiz que parece roto dentro del agua. La luz blanca está formada por todos los colores, como se ve en el arcoíris.',
      ],
      en: [
        'A wave is a disturbance that spreads and carries energy, but not matter, from one place to another. Sound and light are waves. Waves have amplitude, related to intensity, and frequency, related to pitch in sound and to colour in light.',
        'Sound is a mechanical wave: it needs a medium (air, water) to travel, which is why nothing is heard in a vacuum. Light is an electromagnetic wave and does travel through a vacuum, which is why the Sun\'s light reaches us. Light can be reflected, bouncing like in a mirror, or refracted, changing direction when passing from one medium to another, like the pencil that looks broken in water. White light is made of all the colours, as seen in the rainbow.',
      ],
      ca: [
        'Una ona és una pertorbació que es propaga i transporta energia, però no matèria, d\'un lloc a un altre. El so i la llum són ones. Les ones tenen amplitud, relacionada amb la intensitat, i freqüència, relacionada amb el to en el so i amb el color en la llum.',
        'El so és una ona mecànica: necessita un medi (aire, aigua) per viatjar, per això en el buit no se sent res. La llum és una ona electromagnètica i sí que viatja pel buit, per això ens arriba la del Sol. La llum es pot reflectir, rebotar com en un mirall, o refractar, canviar de direcció en passar d\'un medi a un altre, com el llapis que sembla trencat dins l\'aigua. La llum blanca està formada per tots els colors, com es veu a l\'arc de Sant Martí.',
      ],
    },
    puntosClave: {
      es: [
        'Una onda transporta energía, no materia.',
        'El sonido y la luz son ondas.',
        'Amplitud (intensidad) y frecuencia (tono en el sonido, color en la luz).',
        'El sonido es una onda mecánica: necesita un medio (no viaja en el vacío).',
        'La luz es una onda electromagnética: sí viaja en el vacío.',
        'La luz se refleja (rebota) y se refracta (se desvía al cambiar de medio).',
        'La luz blanca contiene todos los colores (el arcoíris).',
      ],
      en: [
        'A wave carries energy, not matter.',
        'Sound and light are waves.',
        'Amplitude (intensity) and frequency (pitch in sound, colour in light).',
        'Sound is a mechanical wave: it needs a medium (it does not travel in a vacuum).',
        'Light is an electromagnetic wave: it does travel in a vacuum.',
        'Light reflects (bounces) and refracts (bends when changing medium).',
        'White light contains all the colours (the rainbow).',
      ],
      ca: [
        'Una ona transporta energia, no matèria.',
        'El so i la llum són ones.',
        'Amplitud (intensitat) i freqüència (to en el so, color en la llum).',
        'El so és una ona mecànica: necessita un medi (no viatja en el buit).',
        'La llum és una ona electromagnètica: sí que viatja en el buit.',
        'La llum es reflecteix (rebota) i es refracta (es desvia en canviar de medi).',
        'La llum blanca conté tots els colors (l\'arc de Sant Martí).',
      ],
    },
  },

  'presion-fluidos': {
    metaTitle: {
      es: 'La Presión y los Fluidos: Pascal y Arquímedes — resumen y ejercicios',
      en: 'Pressure and Fluids: Pascal and Archimedes — a summary',
      ca: 'La Pressió i els Fluids: Pascal i Arquimedes — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la presión, cómo depende de la superficie, la presión en líquidos y la atmosférica, y los principios de Pascal y de Arquímedes. Resumen y test.',
      en: 'What pressure is, how it depends on area, pressure in liquids and atmospheric pressure, and the principles of Pascal and Archimedes. Summary and test.',
      ca: 'Què és la pressió, com depèn de la superfície, la pressió en líquids i l\'atmosfèrica, i els principis de Pascal i d\'Arquimedes. Resum i test.',
    },
    resumen: {
      es: [
        'La presión es la fuerza que se reparte sobre una superficie: la misma fuerza hace más presión cuanto menor es la superficie, por eso un cuchillo afilado corta mejor. Se mide en pascales (Pa). Los líquidos y los gases, es decir, los fluidos, ejercen presión sobre todo lo que tocan.',
        'Dentro de un líquido, la presión aumenta con la profundidad: por eso duelen los oídos al bucear. El aire también pesa y ejerce la presión atmosférica sobre nosotros. Hay dos principios importantes: el de Pascal, que explica cómo se transmite la presión dentro de un líquido (los frenos del coche), y el de Arquímedes, que explica por qué flotan los objetos: un cuerpo sumergido recibe un empuje hacia arriba igual al peso del líquido que desaloja.',
      ],
      en: [
        'Pressure is the force spread over an area: the same force makes more pressure the smaller the area, which is why a sharp knife cuts better. It is measured in pascals (Pa). Liquids and gases, that is, fluids, exert pressure on everything they touch.',
        'Inside a liquid, pressure increases with depth: that is why your ears hurt when diving. Air also has weight and exerts atmospheric pressure on us. There are two important principles: Pascal\'s, which explains how pressure is transmitted inside a liquid (a car\'s brakes), and Archimedes\', which explains why objects float: a submerged body receives an upward push equal to the weight of the liquid it displaces.',
      ],
      ca: [
        'La pressió és la força que es reparteix sobre una superfície: la mateixa força fa més pressió com més petita és la superfície, per això un ganivet esmolat talla millor. Es mesura en pascals (Pa). Els líquids i els gasos, és a dir, els fluids, exerceixen pressió sobre tot el que toquen.',
        'Dins d\'un líquid, la pressió augmenta amb la profunditat: per això fan mal les orelles en bussejar. L\'aire també pesa i exerceix la pressió atmosfèrica sobre nosaltres. Hi ha dos principis importants: el de Pascal, que explica com es transmet la pressió dins d\'un líquid (els frens del cotxe), i el d\'Arquimedes, que explica per què suren els objectes: un cos submergit rep una empenta cap amunt igual al pes del líquid que desallotja.',
      ],
    },
    puntosClave: {
      es: [
        'La presión es la fuerza repartida sobre una superficie; se mide en pascales (Pa).',
        'A menor superficie, más presión con la misma fuerza.',
        'Los fluidos (líquidos y gases) ejercen presión sobre lo que tocan.',
        'En un líquido, la presión aumenta con la profundidad.',
        'La presión atmosférica es la que ejerce el aire sobre nosotros.',
        'Principio de Pascal: la presión se transmite en un líquido (frenos hidráulicos).',
        'Principio de Arquímedes: un cuerpo sumergido recibe un empuje hacia arriba (flotación).',
      ],
      en: [
        'Pressure is force spread over an area; it is measured in pascals (Pa).',
        'The smaller the area, the more pressure with the same force.',
        'Fluids (liquids and gases) exert pressure on what they touch.',
        'In a liquid, pressure increases with depth.',
        'Atmospheric pressure is the pressure the air exerts on us.',
        'Pascal\'s principle: pressure is transmitted in a liquid (hydraulic brakes).',
        'Archimedes\' principle: a submerged body gets an upward push (floating).',
      ],
      ca: [
        'La pressió és la força repartida sobre una superfície; es mesura en pascals (Pa).',
        'A menor superfície, més pressió amb la mateixa força.',
        'Els fluids (líquids i gasos) exerceixen pressió sobre el que toquen.',
        'En un líquid, la pressió augmenta amb la profunditat.',
        'La pressió atmosfèrica és la que exerceix l\'aire sobre nosaltres.',
        'Principi de Pascal: la pressió es transmet en un líquid (frens hidràulics).',
        'Principi d\'Arquimedes: un cos submergit rep una empenta cap amunt (flotació).',
      ],
    },
  },

  movimiento: {
    metaTitle: {
      es: 'El movimiento: MRU, MRUA, caída libre y gráficas x-t y v-t — resumen y ejercicios',
      en: 'Motion: uniform and accelerated motion, free fall and x-t and v-t graphs — a summary',
      ca: 'El moviment: MRU, MRUA, caiguda lliure i gràfiques x-t i v-t — resum i exercicis',
    },
    metaDesc: {
      es: 'Trayectoria, distancia y desplazamiento, velocidad y aceleración, el MRU y el MRUA con sus ecuaciones, la caída libre y cómo leer las gráficas. Resumen y test.',
      en: 'Path, distance and displacement, velocity and acceleration, uniform and accelerated motion with their equations, free fall and reading graphs. Summary and test.',
      ca: 'Trajectòria, distància i desplaçament, velocitat i acceleració, el MRU i el MRUA amb les seves equacions, la caiguda lliure i com llegir les gràfiques. Resum i test.',
    },
    resumen: {
      es: [
        'Un cuerpo se mueve cuando cambia su posición respecto a un sistema de referencia, así que el movimiento es relativo: vas en reposo respecto al tren y en movimiento respecto a la vía. La trayectoria es la línea que dibuja; la distancia recorrida suma todo el camino, y el desplazamiento solo mira de dónde salió y dónde acaba. La velocidad media es la distancia entre el tiempo, y la aceleración, lo que cambia la velocidad cada segundo (m/s²).',
        'En el movimiento rectilíneo uniforme (MRU) la velocidad no cambia: x = x₀ + v · t. En el uniformemente acelerado (MRUA) la velocidad cambia siempre lo mismo: v = v₀ + a · t y x = x₀ + v₀ · t + ½ · a · t². La caída libre es un MRUA con a = g ≈ 9,8 m/s², igual para todos los cuerpos si no hay aire. En las gráficas, la pendiente de la x-t es la velocidad y la de la v-t es la aceleración; el área bajo la v-t es la distancia recorrida.',
      ],
      en: [
        'A body moves when its position changes relative to a frame of reference, so motion is relative: you are at rest relative to the train and moving relative to the track. The path is the line it traces; the distance travelled adds up the whole route, and the displacement only looks at where it started and where it ends. Average speed is distance over time, and acceleration is how much the velocity changes each second (m/s²).',
        'In uniform linear motion the velocity does not change: x = x₀ + v · t. In uniformly accelerated motion the velocity always changes by the same amount: v = v₀ + a · t and x = x₀ + v₀ · t + ½ · a · t². Free fall is uniformly accelerated motion with a = g ≈ 9.8 m/s², the same for every body if there is no air. On graphs, the slope of the x-t graph is the velocity and the slope of the v-t graph is the acceleration; the area under the v-t graph is the distance travelled.',
      ],
      ca: [
        'Un cos es mou quan canvia la seva posició respecte d’un sistema de referència, així que el moviment és relatiu: vas en repòs respecte del tren i en moviment respecte de la via. La trajectòria és la línia que dibuixa; la distància recorreguda suma tot el camí, i el desplaçament només mira d’on va sortir i on acaba. La velocitat mitjana és la distància entre el temps, i l’acceleració, el que canvia la velocitat cada segon (m/s²).',
        'En el moviment rectilini uniforme (MRU) la velocitat no canvia: x = x₀ + v · t. En l’uniformement accelerat (MRUA) la velocitat canvia sempre el mateix: v = v₀ + a · t i x = x₀ + v₀ · t + ½ · a · t². La caiguda lliure és un MRUA amb a = g ≈ 9,8 m/s², igual per a tots els cossos si no hi ha aire. A les gràfiques, el pendent de la x-t és la velocitat i el de la v-t és l’acceleració; l’àrea sota la v-t és la distància recorreguda.',
      ],
    },
    puntosClave: {
      es: [
        'El movimiento es relativo: depende del sistema de referencia.',
        'Distancia recorrida ≠ desplazamiento si el móvil vuelve atrás.',
        'Velocidad media = distancia ÷ tiempo; de km/h a m/s se divide entre 3,6.',
        'MRU: velocidad constante, x = x₀ + v · t.',
        'MRUA: v = v₀ + a · t y x = x₀ + v₀ · t + ½ · a · t².',
        'Caída libre: a = g ≈ 9,8 m/s², igual para todos sin aire.',
        'Pendiente de la x-t = velocidad; pendiente de la v-t = aceleración.',
        'Área bajo la v-t = distancia recorrida.',
      ],
      en: [
        'Motion is relative: it depends on the frame of reference.',
        'Distance travelled ≠ displacement if the object comes back.',
        'Average speed = distance ÷ time; from km/h to m/s divide by 3.6.',
        'Uniform motion: constant velocity, x = x₀ + v · t.',
        'Uniform acceleration: v = v₀ + a · t and x = x₀ + v₀ · t + ½ · a · t².',
        'Free fall: a = g ≈ 9.8 m/s², the same for all without air.',
        'Slope of x-t = velocity; slope of v-t = acceleration.',
        'Area under v-t = distance travelled.',
      ],
      ca: [
        'El moviment és relatiu: depèn del sistema de referència.',
        'Distància recorreguda ≠ desplaçament si el mòbil torna enrere.',
        'Velocitat mitjana = distància ÷ temps; de km/h a m/s es divideix entre 3,6.',
        'MRU: velocitat constant, x = x₀ + v · t.',
        'MRUA: v = v₀ + a · t i x = x₀ + v₀ · t + ½ · a · t².',
        'Caiguda lliure: a = g ≈ 9,8 m/s², igual per a tots sense aire.',
        'Pendent de la x-t = velocitat; pendent de la v-t = acceleració.',
        'Àrea sota la v-t = distància recorreguda.',
      ],
    },
  },
  maquinas: {
    metaTitle: {
      es: "Máquinas simples y mecanismos: palanca, poleas y engranajes — resumen",
      en: "Simple machines and mechanisms: levers, pulleys and gears — a summary",
      ca: "Màquines simples i mecanismes: palanca, politges i engranatges — resum",
    },
    metaDesc: {
      es: "Los tres grados de palanca y su ley, el plano inclinado, poleas y polipastos, engranajes y correas, y los mecanismos que transforman el movimiento. Resumen y test.",
      en: "The three classes of lever and their law, the inclined plane, pulleys, gears and belts, and the mechanisms that transform motion. Summary and test.",
      ca: "Els tres graus de palanca i la seva llei, el pla inclinat, politges i polispastos, engranatges i corretges, i els mecanismes que transformen el moviment. Resum i test.",
    },
    resumen: {
      es: [
        "Una máquina simple cambia el tamaño o la dirección de una fuerza: la palanca, el plano inclinado (y sus variantes, la cuña y el tornillo), la rueda con eje y la polea. Ninguna ahorra trabajo: lo que se gana en fuerza se paga en distancia. La palanca cumple F · dF = R · dR, y según lo que quede en medio es de primer grado (el apoyo, como el balancín), de segundo (la resistencia, como la carretilla) o de tercero (la potencia, como las pinzas).",
        "Los mecanismos transmiten o transforman el movimiento. Los engranajes y las poleas con correa lo transmiten entre ejes y cambian la velocidad: una rueda pequeña que mueve una grande hace un reductor, más lento y con más fuerza. La biela-manivela, el piñón-cremallera y la leva convierten un giro en un movimiento en línea recta o de vaivén.",
      ],
      en: [
        "A simple machine changes the size or direction of a force: the lever, the inclined plane (and its variants, the wedge and the screw), the wheel and axle and the pulley. None of them saves work: what is gained in force is paid for in distance. A lever obeys F · dF = R · dR, and depending on what sits in the middle it is first class (the fulcrum, like a seesaw), second class (the load, like a wheelbarrow) or third class (the effort, like tongs).",
        "Mechanisms transmit or transform motion. Gears and belt-driven pulleys pass it between shafts and change the speed: a small wheel driving a big one is a reduction system, slower and stronger. The crank and connecting rod, the rack and pinion and the cam turn rotation into straight-line or back-and-forth motion.",
      ],
      ca: [
        "Una màquina simple canvia la mida o la direcció d’una força: la palanca, el pla inclinat (i les seves variants, la falca i el cargol), la roda amb eix i la politja. Cap no estalvia treball: el que es guanya en força es paga en distància. La palanca compleix F · dF = R · dR, i segons el que quedi al mig és de primer grau (el suport, com el balancí), de segon (la resistència, com la carretilla) o de tercer (la potència, com les pinces).",
        "Els mecanismes transmeten o transformen el moviment. Els engranatges i les politges amb corretja el transmeten entre eixos i en canvien la velocitat: una roda petita que en mou una de gran fa un reductor, més lent i amb més força. La biela-manovella, el pinyó-cremallera i la lleva converteixen un gir en un moviment en línia recta o de vaivé.",
      ],
    },
    puntosClave: {
      es: [
        "Las máquinas simples son la palanca, el plano inclinado, la cuña, el tornillo, la rueda y la polea.",
        "Una máquina no ahorra trabajo: menos fuerza, más distancia.",
        "Ley de la palanca: F · dF = R · dR.",
        "El grado de la palanca lo decide lo que queda en medio.",
        "La polea fija cambia la dirección; la móvil divide la fuerza entre dos.",
        "Rueda pequeña que mueve una grande: reductor (más lento, más fuerza).",
        "Engranajes: n1 · z1 = n2 · z2; poleas con correa: n1 · d1 = n2 · d2.",
        "Biela-manivela, piñón-cremallera y leva transforman el giro en línea recta.",
      ],
      en: [
        "The simple machines are the lever, inclined plane, wedge, screw, wheel and pulley.",
        "A machine does not save work: less force, more distance.",
        "Law of the lever: F · dF = R · dR.",
        "The class of lever depends on what sits in the middle.",
        "A fixed pulley changes direction; a movable one halves the force.",
        "A small wheel driving a big one: reduction (slower, stronger).",
        "Gears: n1 · z1 = n2 · z2; belt pulleys: n1 · d1 = n2 · d2.",
        "Crank and rod, rack and pinion and cams turn rotation into straight-line motion.",
      ],
      ca: [
        "Les màquines simples són la palanca, el pla inclinat, la falca, el cargol, la roda i la politja.",
        "Una màquina no estalvia treball: menys força, més distància.",
        "Llei de la palanca: F · dF = R · dR.",
        "El grau de la palanca el decideix el que queda al mig.",
        "La politja fixa canvia la direcció; la mòbil divideix la força entre dos.",
        "Roda petita que en mou una de gran: reductor (més lent, més força).",
        "Engranatges: n1 · z1 = n2 · z2; politges amb corretja: n1 · d1 = n2 · d2.",
        "Biela-manovella, pinyó-cremallera i lleva transformen el gir en línia recta.",
      ],
    },
  },
  'calor-temperatura': {
    metaTitle: {
      es: 'Calor y Temperatura: en qué se diferencian — resumen y ejercicios',
      en: 'Heat and Temperature: how they differ — summary and practice questions',
      ca: 'Calor i Temperatura: en què es diferencien — resum i exercicis',
    },
    metaDesc: {
      es: 'La diferencia entre calor y temperatura, las escalas Celsius y Kelvin, el equilibrio térmico y las tres formas de transmitir el calor. Resumen y test.',
      en: 'The difference between heat and temperature, the Celsius and Kelvin scales, thermal equilibrium and the three ways heat travels. Summary and test.',
      ca: 'La diferència entre calor i temperatura, les escales Celsius i Kelvin, l\'equilibri tèrmic i les tres formes de transmetre la calor. Resum i test.',
    },
    resumen: {
      es: [
        'El calor y la temperatura no son lo mismo. La temperatura mide lo caliente o frío que está un cuerpo, es decir, cómo de rápido se mueven sus partículas; se mide con el termómetro, en grados Celsius (°C) o en kelvin (K). El calor es la energía que pasa de un cuerpo más caliente a otro más frío.',
        'Cuando dos cuerpos a distinta temperatura se ponen en contacto, el calor pasa del caliente al frío hasta que los dos igualan su temperatura: es el equilibrio térmico. El calor se transmite de tres formas: por conducción (a través de un sólido, como la cuchara en la sopa), por convección (en líquidos y gases, que suben al calentarse) y por radiación (sin contacto, como el calor del Sol). Al calentarse, casi todos los cuerpos se dilatan.',
      ],
      en: [
        'Heat and temperature are not the same. Temperature measures how hot or cold a body is, that is, how fast its particles move; it is measured with a thermometer, in degrees Celsius (°C) or in kelvin (K). Heat is the energy that passes from a hotter body to a colder one.',
        'When two bodies at different temperatures come into contact, heat passes from the hot one to the cold one until both reach the same temperature: this is thermal equilibrium. Heat travels in three ways: by conduction (through a solid, like the spoon in the soup), by convection (in liquids and gases, which rise when heated) and by radiation (without contact, like the Sun\'s heat). When heated, almost all bodies expand.',
      ],
      ca: [
        'La calor i la temperatura no són el mateix. La temperatura mesura com de calent o fred està un cos, és a dir, com de ràpid es mouen les seves partícules; es mesura amb el termòmetre, en graus Celsius (°C) o en kelvin (K). La calor és l\'energia que passa d\'un cos més calent a un altre més fred.',
        'Quan dos cossos a diferent temperatura es posen en contacte, la calor passa del calent al fred fins que tots dos igualen la seva temperatura: és l\'equilibri tèrmic. La calor es transmet de tres formes: per conducció (a través d\'un sòlid, com la cullera a la sopa), per convecció (en líquids i gasos, que pugen en escalfar-se) i per radiació (sense contacte, com la calor del Sol). En escalfar-se, gairebé tots els cossos es dilaten.',
      ],
    },
    puntosClave: {
      es: [
        'La temperatura mide lo caliente o frío que está un cuerpo (termómetro).',
        'El calor es la energía que pasa de un cuerpo caliente a otro más frío.',
        'La temperatura se mide en grados Celsius (°C) o en kelvin (K).',
        'En contacto, el calor pasa del caliente al frío hasta el equilibrio térmico.',
        'Conducción (por un sólido), convección (líquidos y gases) y radiación (sin contacto).',
        'El calor del Sol nos llega por radiación, a través del vacío.',
        'Al calentarse, los cuerpos se dilatan (aumentan de tamaño).',
      ],
      en: [
        'Temperature measures how hot or cold a body is (thermometer).',
        'Heat is the energy that passes from a hot body to a colder one.',
        'Temperature is measured in degrees Celsius (°C) or in kelvin (K).',
        'In contact, heat passes from hot to cold until thermal equilibrium.',
        'Conduction (through a solid), convection (liquids and gases) and radiation (no contact).',
        'The Sun\'s heat reaches us by radiation, through the vacuum.',
        'When heated, bodies expand (grow in size).',
      ],
      ca: [
        'La temperatura mesura com de calent o fred està un cos (termòmetre).',
        'La calor és l\'energia que passa d\'un cos calent a un altre més fred.',
        'La temperatura es mesura en graus Celsius (°C) o en kelvin (K).',
        'En contacte, la calor passa del calent al fred fins a l\'equilibri tèrmic.',
        'Conducció (per un sòlid), convecció (líquids i gasos) i radiació (sense contacte).',
        'La calor del Sol ens arriba per radiació, a través del buit.',
        'En escalfar-se, els cossos es dilaten (augmenten de mida).',
      ],
    },
  },

  "salud-enfermedad": {
    metaTitle: {
      es: "Salud y enfermedad: microbios, defensas y vacunas — resumen",
      en: "Health and disease: germs, defences and vaccines — a summary",
      ca: "Salut i malaltia: microbis, defenses i vacunes — resum",
    },
    metaDesc: {
      es: "Qué causa las enfermedades infecciosas, cómo se contagian, cómo nos defiende el sistema inmunitario y para qué sirven las vacunas y los antibióticos. Resumen y test.",
      en: "What causes infectious diseases, how they spread, how the immune system defends us and what vaccines and antibiotics are for. Summary and test.",
      ca: "Què causa les malalties infeccioses, com es contagien, com ens defensa el sistema immunitari i per a què serveixen les vacunes i els antibiòtics. Resum i test.",
    },
    resumen: {
      es: [
        "Las enfermedades infecciosas las causan microorganismos (bacterias, hongos, protozoos) o virus que entran en el cuerpo. Se contagian por el aire al toser, por contacto, por agua o alimentos contaminados o a través de animales como los mosquitos. Otras enfermedades, como la diabetes de tipo 2 o las del corazón, no son infecciosas: no se contagian y dependen de la herencia y del estilo de vida.",
        "El cuerpo se defiende en varias líneas. La piel y las mucosas frenan la entrada de microbios; si pasan, los glóbulos blancos los atacan: unos se los comen y otros fabrican anticuerpos que reconocen a cada microbio y dejan memoria. Las vacunas aprovechan esa memoria para prepararnos antes de la infección, y los antibióticos matan bacterias, pero no sirven contra los virus.",
      ],
      en: [
        "Infectious diseases are caused by microorganisms (bacteria, fungi, protozoa) or viruses that get into the body. They spread through the air when people cough, by contact, through contaminated water or food, or via animals such as mosquitoes. Other diseases, such as type 2 diabetes or heart disease, are not infectious: they are not catching and depend on genes and lifestyle.",
        "The body defends itself in several lines. Skin and mucous membranes keep germs out; if they get through, white blood cells attack them: some eat them and others make antibodies that recognise each germ and leave a memory. Vaccines use that memory to prepare us before infection, and antibiotics kill bacteria but are useless against viruses.",
      ],
      ca: [
        "Les malalties infeccioses les causen microorganismes (bacteris, fongs, protozous) o virus que entren al cos. Es contagien per l'aire en tossir, per contacte, per aigua o aliments contaminats o a través d'animals com els mosquits. Altres malalties, com la diabetis de tipus 2 o les del cor, no són infeccioses: no es contagien i depenen de l'herència i de l'estil de vida.",
        "El cos es defensa en diverses línies. La pell i les mucoses frenen l'entrada de microbis; si passen, els glòbuls blancs els ataquen: uns se'ls mengen i d'altres fabriquen anticossos que reconeixen cada microbi i deixen memòria. Les vacunes aprofiten aquesta memòria per preparar-nos abans de la infecció, i els antibiòtics maten bacteris, però no serveixen contra els virus.",
      ],
    },
    puntosClave: {
      es: [
        "Las enfermedades infecciosas las causan bacterias, virus, hongos o protozoos.",
        "Un virus no es una célula: solo se multiplica dentro de otras células.",
        "La piel y las mucosas son la primera barrera.",
        "Los glóbulos blancos atacan a los microbios; los linfocitos fabrican anticuerpos.",
        "Las vacunas enseñan al cuerpo a reconocer un microbio y dejan memoria.",
        "Los antibióticos sirven contra bacterias, no contra virus.",
        "Usarlos mal crea bacterias resistentes.",
        "Las enfermedades no infecciosas dependen de la herencia y del estilo de vida.",
      ],
      en: [
        "Infectious diseases are caused by bacteria, viruses, fungi or protozoa.",
        "A virus is not a cell: it can only multiply inside other cells.",
        "Skin and mucous membranes are the first barrier.",
        "White blood cells attack germs; lymphocytes make antibodies.",
        "Vaccines teach the body to recognise a germ and leave a memory.",
        "Antibiotics work against bacteria, not viruses.",
        "Misusing them creates resistant bacteria.",
        "Non-infectious diseases depend on genes and lifestyle.",
      ],
      ca: [
        "Les malalties infeccioses les causen bacteris, virus, fongs o protozous.",
        "Un virus no és una cèl·lula: només es multiplica dins d'altres cèl·lules.",
        "La pell i les mucoses són la primera barrera.",
        "Els glòbuls blancs ataquen els microbis; els limfòcits fabriquen anticossos.",
        "Les vacunes ensenyen el cos a reconèixer un microbi i deixen memòria.",
        "Els antibiòtics serveixen contra bacteris, no contra virus.",
        "Fer-ne mal ús crea bacteris resistents.",
        "Les malalties no infeccioses depenen de l'herència i de l'estil de vida.",
      ],
    },
  },

  "atmosfera-clima": {
    metaTitle: {
      es: "La atmósfera y el cambio climático — resumen",
      en: "The atmosphere and climate change — a summary",
      ca: "L'atmosfera i el canvi climàtic — resum",
    },
    metaDesc: {
      es: "De qué está hecho el aire y sus capas, la diferencia entre tiempo y clima, el efecto invernadero y por qué el planeta se está calentando. Resumen y test.",
      en: "What air is made of and its layers, the difference between weather and climate, the greenhouse effect and why the planet is warming. Summary and test.",
      ca: "De què està fet l'aire i les seves capes, la diferència entre temps i clima, l'efecte hivernacle i per què el planeta s'està escalfant. Resum i test.",
    },
    resumen: {
      es: [
        "La atmósfera es la capa de gases que rodea la Tierra: sobre todo nitrógeno (78 %) y oxígeno (21 %). En la capa más baja, la troposfera, se forman las nubes, la lluvia y el viento; más arriba, en la estratosfera, la capa de ozono filtra los rayos ultravioleta. El tiempo es el estado de la atmósfera en un momento; el clima, lo habitual en un lugar durante unos treinta años.",
        "Algunos gases, como el dióxido de carbono, el metano y el vapor de agua, retienen parte del calor que emite la Tierra: es el efecto invernadero, sin el que el planeta estaría helado. Al quemar carbón, petróleo y gas y al talar bosques hemos aumentado mucho esos gases, y el planeta se calienta más deprisa que nunca: sube el nivel del mar, hay más olas de calor y sequías. Para frenarlo hay que reducir emisiones (mitigar) y prepararse para lo que ya no se puede evitar (adaptarse).",
      ],
      en: [
        "The atmosphere is the layer of gases around the Earth: mostly nitrogen (78%) and oxygen (21%). In the lowest layer, the troposphere, clouds, rain and wind form; higher up, in the stratosphere, the ozone layer filters out ultraviolet rays. Weather is the state of the atmosphere at one moment; climate is what is usual in a place over about thirty years.",
        "Some gases, such as carbon dioxide, methane and water vapour, hold back part of the heat the Earth gives off: this is the greenhouse effect, without which the planet would be frozen. By burning coal, oil and gas and cutting down forests we have greatly increased those gases, and the planet is warming faster than ever: sea level is rising and there are more heatwaves and droughts. Curbing it means cutting emissions (mitigation) and preparing for what can no longer be avoided (adaptation).",
      ],
      ca: [
        "L'atmosfera és la capa de gasos que envolta la Terra: sobretot nitrogen (78 %) i oxigen (21 %). A la capa més baixa, la troposfera, es formen els núvols, la pluja i el vent; més amunt, a l'estratosfera, la capa d'ozó filtra els raigs ultraviolats. El temps és l'estat de l'atmosfera en un moment; el clima, el que és habitual en un lloc durant uns trenta anys.",
        "Alguns gasos, com el diòxid de carboni, el metà i el vapor d'aigua, retenen part de la calor que emet la Terra: és l'efecte hivernacle, sense el qual el planeta estaria glaçat. En cremar carbó, petroli i gas i talar boscos hem augmentat molt aquests gasos, i el planeta s'escalfa més de pressa que mai: puja el nivell del mar i hi ha més onades de calor i sequeres. Per frenar-ho cal reduir emissions (mitigar) i preparar-se per al que ja no es pot evitar (adaptar-se).",
      ],
    },
    puntosClave: {
      es: [
        "El aire es sobre todo nitrógeno (78 %) y oxígeno (21 %).",
        "En la troposfera ocurre el tiempo atmosférico.",
        "La capa de ozono filtra los rayos ultravioleta.",
        "Tiempo: un momento. Clima: la media de muchos años.",
        "El efecto invernadero natural mantiene la Tierra templada.",
        "Quemar combustibles fósiles aumenta el CO2 y calienta el planeta.",
        "Consecuencias: sube el mar, más olas de calor y sequías.",
        "Mitigar es reducir emisiones; adaptarse, prepararse para los efectos.",
      ],
      en: [
        "Air is mostly nitrogen (78%) and oxygen (21%).",
        "Weather happens in the troposphere.",
        "The ozone layer filters out ultraviolet rays.",
        "Weather: one moment. Climate: the average over many years.",
        "The natural greenhouse effect keeps the Earth mild.",
        "Burning fossil fuels increases CO2 and warms the planet.",
        "Consequences: rising seas, more heatwaves and droughts.",
        "Mitigation is cutting emissions; adaptation is preparing for the effects.",
      ],
      ca: [
        "L'aire és sobretot nitrogen (78 %) i oxigen (21 %).",
        "A la troposfera hi ha el temps atmosfèric.",
        "La capa d'ozó filtra els raigs ultraviolats.",
        "Temps: un moment. Clima: la mitjana de molts anys.",
        "L'efecte hivernacle natural manté la Terra temperada.",
        "Cremar combustibles fòssils augmenta el CO2 i escalfa el planeta.",
        "Conseqüències: puja el mar, més onades de calor i sequeres.",
        "Mitigar és reduir emissions; adaptar-se, preparar-se per als efectes.",
      ],
    },
  },

  "espana-xix": {
    metaTitle: {
      es: "España en el siglo XIX (1808-1898): de Cádiz a la Restauración — resumen",
      en: "Spain in the 19th century (1808-1898): from Cádiz to the Restoration — a summary",
      ca: "Espanya al segle XIX (1808-1898): de Cadis a la Restauració — resum",
    },
    metaDesc: {
      es: "Guerra de la Independencia, Cortes de Cádiz, Fernando VII, carlismo, Isabel II, desamortizaciones, Sexenio, Primera República, Restauración y el 98. Resumen y test.",
      en: "Peninsular War, Cortes of Cádiz, Ferdinand VII, Carlism, Isabella II, disentailment, the Sexennium, First Republic, Restoration and 1898. Summary and test.",
      ca: "Guerra del Francès, Corts de Cadis, Ferran VII, carlisme, Isabel II, desamortitzacions, Sexenni, Primera República, Restauració i el 98. Resum i test.",
    },
    resumen: {
      es: [
        "El siglo XIX español es la larga lucha entre el absolutismo y el liberalismo. Empieza con la invasión napoleónica (1808): mientras se combatía a los franceses, las Cortes de Cádiz aprobaron la Constitución de 1812, la primera liberal. Fernando VII la anuló dos veces (1814 y 1823) y, a su muerte (1833), la disputa sucesoria entre su hija Isabel y su hermano Carlos desató las guerras carlistas. Mientras, América continental se independizó.",
        "Con Isabel II se construyó el Estado liberal: desamortizaciones de Mendizábal y Madoz, constituciones de 1837 y 1845, ferrocarril y una industria concentrada en Cataluña. La Gloriosa (1868) abrió el Sexenio Democrático: Constitución de 1869 con sufragio universal masculino, el rey Amadeo I y la Primera República (1873). La Restauración (1874) devolvió a los Borbones con Alfonso XII; el sistema de Cánovas, con turno pacífico y caciquismo, dio estabilidad hasta que el Desastre del 98 hizo perder las últimas colonias y abrió el regeneracionismo.",
      ],
      en: [
        "Spain’s 19th century was a long struggle between absolutism and liberalism. It began with Napoleon’s invasion (1808): while the French were being fought, the Cortes of Cádiz approved the 1812 Constitution, the first liberal one. Ferdinand VII annulled it twice (1814 and 1823) and, on his death (1833), the succession dispute between his daughter Isabella and his brother Carlos sparked the Carlist Wars. Meanwhile, mainland America became independent.",
        "Under Isabella II the liberal State was built: the disentailments of Mendizábal and Madoz, the constitutions of 1837 and 1845, the railway and an industry concentrated in Catalonia. The Glorious Revolution (1868) opened the Democratic Sexennium: the 1869 Constitution with universal male suffrage, King Amadeo I and the First Republic (1873). The Restoration (1874) brought back the Bourbons with Alfonso XII; Cánovas’ system, with its turno pacífico and caciquismo, gave stability until the Disaster of 1898 lost the last colonies and opened the way to regenerationism.",
      ],
      ca: [
        "El segle XIX espanyol és la llarga lluita entre l’absolutisme i el liberalisme. Comença amb la invasió napoleònica (1808): mentre es combatia els francesos, les Corts de Cadis van aprovar la Constitució de 1812, la primera liberal. Ferran VII la va anul·lar dues vegades (1814 i 1823) i, a la seva mort (1833), la disputa successòria entre la seva filla Isabel i el seu germà Carles va desfermar les guerres carlines. Mentrestant, l’Amèrica continental es va independitzar.",
        "Amb Isabel II es va construir l’Estat liberal: desamortitzacions de Mendizábal i Madoz, constitucions de 1837 i 1845, ferrocarril i una indústria concentrada a Catalunya. La Gloriosa (1868) va obrir el Sexenni Democràtic: Constitució de 1869 amb sufragi universal masculí, el rei Amadeu I i la Primera República (1873). La Restauració (1874) va retornar els Borbons amb Alfons XII; el sistema de Cánovas, amb torn pacífic i caciquisme, va donar estabilitat fins que el Desastre del 98 va fer perdre les últimes colònies i va obrir el regeneracionisme.",
      ],
    },
    puntosClave: {
      es: [
        "1808: 2 de mayo y Guerra de la Independencia contra Napoleón.",
        "1812: Constitución de Cádiz, soberanía nacional y división de poderes.",
        "Fernando VII: absolutismo (1814), Trienio Liberal (1820-1823) y Década Ominosa.",
        "1833: guerras carlistas entre isabelinos (liberales) y carlistas (absolutistas).",
        "1836: desamortización de Mendizábal; 1855, la de Madoz.",
        "1868: la Gloriosa; 1869: sufragio universal masculino; 1873: Primera República.",
        "1874: Restauración con Alfonso XII; Constitución de 1876 y turno pacífico.",
        "1898: pérdida de Cuba, Puerto Rico y Filipinas; regeneracionismo.",
      ],
      en: [
        "1808: 2 May uprising and the Peninsular War against Napoleon.",
        "1812: Constitution of Cádiz, national sovereignty and separation of powers.",
        "Ferdinand VII: absolutism (1814), the Liberal Triennium (1820-1823) and the Ominous Decade.",
        "1833: Carlist Wars between Isabelline liberals and absolutist Carlists.",
        "1836: Mendizábal’s disentailment; 1855, Madoz’s.",
        "1868: the Glorious Revolution; 1869: universal male suffrage; 1873: First Republic.",
        "1874: Restoration with Alfonso XII; the 1876 Constitution and the turno pacífico.",
        "1898: loss of Cuba, Puerto Rico and the Philippines; regenerationism.",
      ],
      ca: [
        "1808: 2 de maig i Guerra del Francès contra Napoleó.",
        "1812: Constitució de Cadis, sobirania nacional i divisió de poders.",
        "Ferran VII: absolutisme (1814), Trienni Liberal (1820-1823) i Dècada Ominosa.",
        "1833: guerres carlines entre isabelins (liberals) i carlins (absolutistes).",
        "1836: desamortització de Mendizábal; 1855, la de Madoz.",
        "1868: la Gloriosa; 1869: sufragi universal masculí; 1873: Primera República.",
        "1874: Restauració amb Alfons XII; Constitució de 1876 i torn pacífic.",
        "1898: pèrdua de Cuba, Puerto Rico i les Filipines; regeneracionisme.",
      ],
    },
  },
  "entreguerras": {
    metaTitle: {
      es: "El periodo de entreguerras (1919-1939): crac del 29 y totalitarismos — resumen",
      en: "Between the wars (1919-1939): the 1929 crash and totalitarianism — a summary",
      ca: "El període d'entreguerres (1919-1939): crac del 29 i totalitarismes — resum",
    },
    metaDesc: {
      es: "De Versalles a la invasión de Polonia: los felices años veinte, el crac del 29, la Gran Depresión, fascismo, nazismo, estalinismo y el camino a la guerra. Resumen y test.",
      en: "From Versailles to the invasion of Poland: the Roaring Twenties, the 1929 crash, the Great Depression, fascism, Nazism, Stalinism and the road to war. Summary and test.",
      ca: "Del Tractat de Versalles a la invasió de Polònia: els feliços anys vint, el crac del 29, la Gran Depressió, el feixisme, el nazisme, l'estalinisme i el camí a la guerra. Resum i test.",
    },
    resumen: {
      es: [
        "Tras la Primera Guerra Mundial, el Tratado de Versalles (1919) culpó a Alemania, le quitó territorios y le impuso enormes reparaciones. Los años veinte fueron de prosperidad en Estados Unidos, pero apoyada en créditos y especulación: en octubre de 1929 la Bolsa de Nueva York se hundió y comenzó la Gran Depresión, con bancos quebrados y millones de parados en todo el mundo. Roosevelt respondió con el New Deal, que puso al Estado a crear empleo.",
        "La crisis y el miedo a la revolución ayudaron a que en varios países cayera la democracia. Mussolini instauró el fascismo en Italia (1922), Hitler llegó al poder en Alemania (1933) y en la URSS Stalin impuso su dictadura. Estos regímenes totalitarios tenían partido único, culto al líder, propaganda y represión. Hitler rompió Versalles paso a paso —Renania, Austria, los Sudetes— ante la pasividad de Reino Unido y Francia, y la invasión de Polonia en septiembre de 1939 abrió la Segunda Guerra Mundial.",
      ],
      en: [
        "After the First World War, the Treaty of Versailles (1919) blamed Germany, took away territory and imposed huge reparations. The 1920s were prosperous in the United States, but that rested on credit and speculation: in October 1929 the New York Stock Exchange crashed and the Great Depression began, with failed banks and millions unemployed around the world. Roosevelt responded with the New Deal, which set the state to creating jobs.",
        "The crisis and fear of revolution helped democracy fall in several countries. Mussolini set up fascism in Italy (1922), Hitler came to power in Germany (1933) and in the USSR Stalin imposed his dictatorship. These totalitarian regimes had a single party, a cult of the leader, propaganda and repression. Hitler broke Versailles step by step — the Rhineland, Austria, the Sudetenland — while Britain and France stood by, and the invasion of Poland in September 1939 started the Second World War.",
      ],
      ca: [
        "Després de la Primera Guerra Mundial, el Tractat de Versalles (1919) va culpar Alemanya, li va treure territoris i li va imposar reparacions enormes. Els anys vint van ser de prosperitat als Estats Units, però recolzada en crèdits i especulació: l'octubre del 1929 la Borsa de Nova York es va enfonsar i va començar la Gran Depressió, amb bancs en fallida i milions d'aturats a tot el món. Roosevelt va respondre amb el New Deal, que va posar l'Estat a crear ocupació.",
        "La crisi i la por a la revolució van ajudar que en diversos països caigués la democràcia. Mussolini va instaurar el feixisme a Itàlia (1922), Hitler va arribar al poder a Alemanya (1933) i a la URSS Stalin va imposar la seva dictadura. Aquests règims totalitaris tenien partit únic, culte al líder, propaganda i repressió. Hitler va trencar Versalles pas a pas —Renània, Àustria, els Sudets— davant la passivitat del Regne Unit i França, i la invasió de Polònia el setembre del 1939 va obrir la Segona Guerra Mundial.",
      ],
    },
    puntosClave: {
      es: [
        "1919: el Tratado de Versalles castiga duramente a Alemania.",
        "Años veinte: prosperidad en EE. UU. basada en créditos y especulación.",
        "1929: el crac de la Bolsa de Nueva York abre la Gran Depresión.",
        "El New Deal de Roosevelt pone al Estado a crear empleo.",
        "1922: Mussolini lleva el fascismo al poder en Italia.",
        "1933: Hitler, canciller de Alemania; poco después, dictadura nazi.",
        "Totalitarismo: partido único, culto al líder, propaganda y represión.",
        "1939: la invasión de Polonia inicia la Segunda Guerra Mundial.",
      ],
      en: [
        "1919: the Treaty of Versailles punishes Germany harshly.",
        "1920s: US prosperity built on credit and speculation.",
        "1929: the Wall Street Crash opens the Great Depression.",
        "Roosevelt's New Deal sets the state to creating jobs.",
        "1922: Mussolini brings fascism to power in Italy.",
        "1933: Hitler becomes Chancellor; a Nazi dictatorship soon follows.",
        "Totalitarianism: one party, a cult of the leader, propaganda and repression.",
        "1939: the invasion of Poland starts the Second World War.",
      ],
      ca: [
        "1919: el Tractat de Versalles castiga durament Alemanya.",
        "Anys vint: prosperitat als EUA basada en crèdits i especulació.",
        "1929: el crac de la Borsa de Nova York obre la Gran Depressió.",
        "El New Deal de Roosevelt posa l'Estat a crear ocupació.",
        "1922: Mussolini porta el feixisme al poder a Itàlia.",
        "1933: Hitler, canceller d'Alemanya; poc després, dictadura nazi.",
        "Totalitarisme: partit únic, culte al líder, propaganda i repressió.",
        "1939: la invasió de Polònia inicia la Segona Guerra Mundial.",
      ],
    },
  },

  "ciencia": {
    metaTitle: {
      es: "Historia de la ciencia: grandes científicos y descubrimientos — resumen",
      en: "History of science: great scientists and discoveries — a summary",
      ca: "Història de la ciència: grans científics i descobriments — resum",
    },
    metaDesc: {
      es: "De Arquímedes al ADN: Copérnico, Galileo, Newton, Lavoisier, Darwin, Mendel, Marie Curie, Einstein, Ramón y Cajal y la penicilina. Resumen, test y juegos.",
      en: "From Archimedes to DNA: Copernicus, Galileo, Newton, Lavoisier, Darwin, Mendel, Marie Curie, Einstein, Ramón y Cajal and penicillin. Summary, quiz and games.",
      ca: "D'Arquimedes a l'ADN: Copèrnic, Galileu, Newton, Lavoisier, Darwin, Mendel, Marie Curie, Einstein, Ramón y Cajal i la penicil·lina. Resum, test i jocs.",
    },
    resumen: {
      es: [
        "En la Antigüedad, sabios como Arquímedes o Hipatia de Alejandría estudiaron las matemáticas, la física y el cielo, aunque la idea de que la Tierra estaba quieta en el centro del universo (el modelo de Ptolomeo) duró casi 1.400 años. En 1543 Copérnico propuso que la Tierra gira alrededor del Sol; Galileo lo apoyó con su telescopio y la Inquisición lo juzgó en 1633. Newton cerró esta Revolución científica en 1687 con la gravitación universal: la misma fuerza hace caer una manzana y mantiene a la Luna en su órbita.",
        "Desde entonces la ciencia se basa en observar, experimentar y medir. Lavoisier fundó la química moderna al demostrar que la masa se conserva; Darwin explicó la evolución por selección natural (1859); Mendel, las leyes de la herencia; Mendeléiev ordenó los elementos en la tabla periódica, y Pasteur probó que muchas enfermedades las causan microbios. En el siglo XX, Marie Curie estudió la radiactividad, Einstein cambió la idea del espacio y el tiempo, Fleming descubrió la penicilina y Rosalind Franklin fotografió el ADN. En España destacan Ramón y Cajal, Severo Ochoa y Margarita Salas.",
      ],
      en: [
        "In Antiquity, scholars such as Archimedes and Hypatia of Alexandria studied mathematics, physics and the sky, although the idea that the Earth stood still at the centre of the universe (Ptolemy's model) lasted almost 1,400 years. In 1543 Copernicus proposed that the Earth goes round the Sun; Galileo backed him with his telescope and the Inquisition put him on trial in 1633. Newton completed this Scientific Revolution in 1687 with universal gravitation: the same force makes an apple fall and keeps the Moon in its orbit.",
        "Since then science has relied on observing, experimenting and measuring. Lavoisier founded modern chemistry by showing that mass is conserved; Darwin explained evolution by natural selection (1859); Mendel, the laws of inheritance; Mendeleev arranged the elements in the periodic table, and Pasteur proved that many diseases are caused by microbes. In the 20th century, Marie Curie studied radioactivity, Einstein changed our idea of space and time, Fleming discovered penicillin and Rosalind Franklin photographed DNA. In Spain, Ramón y Cajal, Severo Ochoa and Margarita Salas stand out.",
      ],
      ca: [
        "A l'Antiguitat, savis com Arquimedes o Hipàtia d'Alexandria van estudiar les matemàtiques, la física i el cel, tot i que la idea que la Terra estava quieta al centre de l'univers (el model de Ptolemeu) va durar gairebé 1.400 anys. El 1543 Copèrnic va proposar que la Terra gira al voltant del Sol; Galileu el va recolzar amb el telescopi i la Inquisició el va jutjar el 1633. Newton va tancar aquesta Revolució científica el 1687 amb la gravitació universal: la mateixa força fa caure una poma i manté la Lluna a la seva òrbita.",
        "Des d'aleshores la ciència es basa a observar, experimentar i mesurar. Lavoisier va fundar la química moderna en demostrar que la massa es conserva; Darwin va explicar l'evolució per selecció natural (1859); Mendel, les lleis de l'herència; Mendeléiev va ordenar els elements a la taula periòdica, i Pasteur va provar que moltes malalties les causen microbis. Al segle XX, Marie Curie va estudiar la radioactivitat, Einstein va canviar la idea de l'espai i el temps, Fleming va descobrir la penicil·lina i Rosalind Franklin va fotografiar l'ADN. A Espanya destaquen Ramón y Cajal, Severo Ochoa i Margarita Salas.",
      ],
    },
    puntosClave: {
      es: [
        "Arquímedes: el principio del empuje («¡Eureka!»).",
        "1543: Copérnico pone el Sol en el centro (heliocentrismo).",
        "1633: la Inquisición juzga a Galileo.",
        "1687: Newton, gravitación universal y leyes del movimiento.",
        "Lavoisier: la masa se conserva; nace la química moderna.",
        "1859: Darwin, la evolución por selección natural.",
        "1869: Mendeléiev ordena la tabla periódica.",
        "Marie Curie, la primera persona con dos Nobel.",
        "1928: Fleming descubre la penicilina.",
        "1953: la doble hélice del ADN, gracias a la foto de Rosalind Franklin.",
      ],
      en: [
        "Archimedes: the principle of buoyancy (\"Eureka!\").",
        "1543: Copernicus puts the Sun at the centre (heliocentrism).",
        "1633: the Inquisition tries Galileo.",
        "1687: Newton, universal gravitation and the laws of motion.",
        "Lavoisier: mass is conserved; modern chemistry is born.",
        "1859: Darwin, evolution by natural selection.",
        "1869: Mendeleev arranges the periodic table.",
        "Marie Curie, the first person to win two Nobel Prizes.",
        "1928: Fleming discovers penicillin.",
        "1953: the DNA double helix, thanks to Rosalind Franklin's photo.",
      ],
      ca: [
        "Arquimedes: el principi de l'empenta («Eureka!»).",
        "1543: Copèrnic posa el Sol al centre (heliocentrisme).",
        "1633: la Inquisició jutja Galileu.",
        "1687: Newton, gravitació universal i lleis del moviment.",
        "Lavoisier: la massa es conserva; neix la química moderna.",
        "1859: Darwin, l'evolució per selecció natural.",
        "1869: Mendeléiev ordena la taula periòdica.",
        "Marie Curie, la primera persona amb dos Nobel.",
        "1928: Fleming descobreix la penicil·lina.",
        "1953: la doble hèlix de l'ADN, gràcies a la foto de Rosalind Franklin.",
      ],
    },
  },

  'europa': {
    metaTitle: {
      es: 'Europa: países, relieve y ríos — resumen y ejercicios',
      en: 'Europe: countries, relief and rivers — summary and practice questions',
      ca: 'Europa: països, relleu i rius — resum i exercicis',
    },
    metaDesc: {
      es: 'Dónde está Europa, sus casi 50 países, la Unión Europea, sus penínsulas, montañas (Alpes, Pirineos) y ríos (Volga, Danubio). Resumen y test de mapa.',
      en: 'Where Europe is, its almost 50 countries, the European Union, its peninsulas, mountains (Alps, Pyrenees) and rivers (Volga, Danube). Summary and map test.',
      ca: 'On és Europa, els seus gairebé 50 països, la Unió Europea, les seves penínsules, muntanyes (Alps, Pirineus) i rius (Volga, Danubi). Resum i test de mapa.',
    },
    resumen: {
      es: [
        'Europa es un continente pequeño en superficie pero muy poblado y con muchos países: unos 50. Se sitúa en el hemisferio norte y limita con el océano Atlántico al oeste, el Ártico al norte y Asia al este, de la que la separan los montes Urales. Está muy fragmentada en penínsulas —la ibérica, la itálica, la balcánica, la escandinava— y en islas.',
        'Políticamente, muchos de sus países forman la Unión Europea, y bastantes comparten una moneda, el euro. Entre sus accidentes destacan los Alpes y los Pirineos, y ríos como el Volga (el más largo), el Danubio y el Rin. Grandes ciudades europeas son París, Londres, Roma, Berlín y Madrid.',
      ],
      en: [
        'Europe is a continent small in area but densely populated and with many countries: around 50. It lies in the northern hemisphere and borders the Atlantic Ocean to the west, the Arctic to the north and Asia to the east, from which the Ural Mountains separate it. It is very fragmented into peninsulas —the Iberian, the Italian, the Balkan, the Scandinavian— and islands.',
        'Politically, many of its countries form the European Union, and several share a currency, the euro. Notable features include the Alps and the Pyrenees, and rivers such as the Volga (the longest), the Danube and the Rhine. Major European cities are Paris, London, Rome, Berlin and Madrid.',
      ],
      ca: [
        'Europa és un continent petit en superfície però molt poblat i amb molts països: uns 50. Se situa a l\'hemisferi nord i limita amb l\'oceà Atlàntic a l\'oest, l\'Àrtic al nord i Àsia a l\'est, de la qual la separen els monts Urals. Està molt fragmentada en penínsules —la ibèrica, la itàlica, la balcànica, l\'escandinava— i en illes.',
        'Políticament, molts dels seus països formen la Unió Europea, i uns quants comparteixen una moneda, l\'euro. Entre els seus accidents destaquen els Alps i els Pirineus, i rius com el Volga (el més llarg), el Danubi i el Rin. Grans ciutats europees són París, Londres, Roma, Berlín i Madrid.',
      ],
    },
    puntosClave: {
      es: [
        'Europa está en el hemisferio norte; limita con Asia por los montes Urales.',
        'Es pequeña en superficie pero tiene unos 50 países.',
        'Muy fragmentada: penínsulas (ibérica, itálica, balcánica, escandinava) e islas.',
        'Muchos países forman la Unión Europea; varios usan el euro.',
        'Montañas destacadas: los Alpes y los Pirineos.',
        'Ríos importantes: el Volga (el más largo), el Danubio y el Rin.',
        'Grandes ciudades: París, Londres, Roma, Berlín y Madrid.',
      ],
      en: [
        'Europe is in the northern hemisphere; it borders Asia at the Ural Mountains.',
        'It is small in area but has around 50 countries.',
        'Very fragmented: peninsulas (Iberian, Italian, Balkan, Scandinavian) and islands.',
        'Many countries form the European Union; several use the euro.',
        'Notable mountains: the Alps and the Pyrenees.',
        'Important rivers: the Volga (the longest), the Danube and the Rhine.',
        'Major cities: Paris, London, Rome, Berlin and Madrid.',
      ],
      ca: [
        'Europa és a l\'hemisferi nord; limita amb Àsia pels monts Urals.',
        'És petita en superfície però té uns 50 països.',
        'Molt fragmentada: penínsules (ibèrica, itàlica, balcànica, escandinava) i illes.',
        'Molts països formen la Unió Europea; uns quants fan servir l\'euro.',
        'Muntanyes destacades: els Alps i els Pirineus.',
        'Rius importants: el Volga (el més llarg), el Danubi i el Rin.',
        'Grans ciutats: París, Londres, Roma, Berlín i Madrid.',
      ],
    },
  },

  'america': {
    metaTitle: {
      es: 'América: países y capitales por regiones (con tabla)',
      en: 'The Americas: countries and capitals by region (with table)',
      ca: 'Amèrica: països i capitals per regions (amb taula)',
    },
    metaDesc: {
      es: 'Los países de América del Norte, Central y del Sur con sus capitales, los récords del continente (Aconcagua, Amazonas, Atacama) y las lenguas que se hablan. Y test de mapa.',
      en: 'The countries of North, Central and South America with their capitals, the continent’s records (Aconcagua, Amazon, Atacama) and the languages spoken. Plus a map test.',
      ca: 'Els països d’Amèrica del Nord, Central i del Sud amb les capitals, els rècords del continent (Aconcagua, Amazones, Atacama) i les llengües que s’hi parlen. I test de mapa.',
    },
    resumen: {
      es: [
        'América es el segundo continente más grande y se extiende de norte a sur por todo un hemisferio, desde el Ártico hasta cerca de la Antártida. Se divide en tres partes: América del Norte (Canadá, Estados Unidos y México), América Central (el istmo y las islas del Caribe) y América del Sur.',
        'Es un continente de contrastes enormes: la cordillera de los Andes recorre todo el oeste de Sudamérica, y en ese continente está el río Amazonas, el más caudaloso del mundo, con su gran selva. Se hablan sobre todo español, inglés y portugués (en Brasil). Entre sus países más extensos están Canadá, Estados Unidos y Brasil.',
      ],
      en: [
        'The Americas make up the second-largest continent and stretch from north to south across a whole hemisphere, from the Arctic to near Antarctica. They divide into three parts: North America (Canada, the United States and Mexico), Central America (the isthmus and the Caribbean islands) and South America.',
        'It is a continent of huge contrasts: the Andes run all along the west of South America, and there flows the Amazon, the world\'s largest river by volume, with its vast rainforest. The main languages are Spanish, English and Portuguese (in Brazil). Among its largest countries are Canada, the United States and Brazil.',
      ],
      ca: [
        'Amèrica és el segon continent més gran i s\'estén de nord a sud per tot un hemisferi, des de l\'Àrtic fins a prop de l\'Antàrtida. Es divideix en tres parts: Amèrica del Nord (Canadà, Estats Units i Mèxic), Amèrica Central (l\'istme i les illes del Carib) i Amèrica del Sud.',
        'És un continent de contrastos enormes: la serralada dels Andes recorre tot l\'oest de Sud-amèrica, i en aquest continent hi ha el riu Amazones, el més cabalós del món, amb la seva gran selva. S\'hi parlen sobretot espanyol, anglès i portuguès (al Brasil). Entre els seus països més extensos hi ha el Canadà, els Estats Units i el Brasil.',
      ],
    },
    puntosClave: {
      es: [
        'América se divide en América del Norte, Central y del Sur.',
        'América del Norte: Canadá, Estados Unidos y México.',
        'Es el segundo continente más grande; va del Ártico al extremo sur.',
        'La cordillera de los Andes recorre todo el oeste de Sudamérica.',
        'El Amazonas es el río más caudaloso del mundo.',
        'Se hablan sobre todo español, inglés y portugués (Brasil).',
        'Países muy extensos: Canadá, Estados Unidos y Brasil.',
      ],
      en: [
        'The Americas divide into North, Central and South America.',
        'North America: Canada, the United States and Mexico.',
        'It is the second-largest continent; it goes from the Arctic to the far south.',
        'The Andes run all along the west of South America.',
        'The Amazon is the world\'s largest river by volume.',
        'The main languages are Spanish, English and Portuguese (Brazil).',
        'Very large countries: Canada, the United States and Brazil.',
      ],
      ca: [
        'Amèrica es divideix en Amèrica del Nord, Central i del Sud.',
        'Amèrica del Nord: Canadà, Estats Units i Mèxic.',
        'És el segon continent més gran; va de l\'Àrtic a l\'extrem sud.',
        'La serralada dels Andes recorre tot l\'oest de Sud-amèrica.',
        'L\'Amazones és el riu més cabalós del món.',
        'S\'hi parlen sobretot espanyol, anglès i portuguès (Brasil).',
        'Països molt extensos: Canadà, Estats Units i Brasil.',
      ],
    },
    secciones: [
      {
        titulo: {
          es: 'Países y capitales de América del Norte y Central',
          en: 'Countries and capitals of North and Central America',
          ca: 'Països i capitals d’Amèrica del Nord i Central',
        },
        tabla: {
          columnas: {
            es: ['País', 'Capital', 'Región'],
            en: ['Country', 'Capital', 'Region'],
            ca: ['País', 'Capital', 'Regió'],
          },
          filas: [
            [{ es: 'Canadá', en: 'Canada', ca: 'Canadà' }, 'Ottawa', { es: 'Norte', en: 'North', ca: 'Nord' }],
            [
              { es: 'Estados Unidos', en: 'United States', ca: 'Estats Units' },
              'Washington D. C.',
              { es: 'Norte', en: 'North', ca: 'Nord' },
            ],
            [
              { es: 'México', en: 'Mexico', ca: 'Mèxic' },
              { es: 'Ciudad de México', en: 'Mexico City', ca: 'Ciutat de Mèxic' },
              { es: 'Norte', en: 'North', ca: 'Nord' },
            ],
            [
              { es: 'Guatemala', en: 'Guatemala', ca: 'Guatemala' },
              { es: 'Ciudad de Guatemala', en: 'Guatemala City', ca: 'Ciutat de Guatemala' },
              { es: 'Central', en: 'Central', ca: 'Central' },
            ],
            [{ es: 'Belice', en: 'Belize', ca: 'Belize' }, 'Belmopán', { es: 'Central', en: 'Central', ca: 'Central' }],
            [
              { es: 'Honduras', en: 'Honduras', ca: 'Hondures' },
              'Tegucigalpa',
              { es: 'Central', en: 'Central', ca: 'Central' },
            ],
            [
              { es: 'El Salvador', en: 'El Salvador', ca: 'El Salvador' },
              'San Salvador',
              { es: 'Central', en: 'Central', ca: 'Central' },
            ],
            [
              { es: 'Nicaragua', en: 'Nicaragua', ca: 'Nicaragua' },
              'Managua',
              { es: 'Central', en: 'Central', ca: 'Central' },
            ],
            [
              { es: 'Costa Rica', en: 'Costa Rica', ca: 'Costa Rica' },
              'San José',
              { es: 'Central', en: 'Central', ca: 'Central' },
            ],
            [
              { es: 'Panamá', en: 'Panama', ca: 'Panamà' },
              { es: 'Ciudad de Panamá', en: 'Panama City', ca: 'Ciutat de Panamà' },
              { es: 'Central', en: 'Central', ca: 'Central' },
            ],
          ],
        },
      },
      {
        titulo: {
          es: 'Países y capitales de América del Sur',
          en: 'Countries and capitals of South America',
          ca: 'Països i capitals d’Amèrica del Sud',
        },
        tabla: {
          columnas: {
            es: ['País', 'Capital'],
            en: ['Country', 'Capital'],
            ca: ['País', 'Capital'],
          },
          filas: [
            [{ es: 'Argentina', en: 'Argentina', ca: 'Argentina' }, 'Buenos Aires'],
            [
              { es: 'Bolivia', en: 'Bolivia', ca: 'Bolívia' },
              {
                es: 'Sucre (sede del Gobierno: La Paz)',
                en: 'Sucre (seat of government: La Paz)',
                ca: 'Sucre (seu del Govern: La Paz)',
              },
            ],
            [{ es: 'Brasil', en: 'Brazil', ca: 'Brasil' }, 'Brasilia'],
            [{ es: 'Chile', en: 'Chile', ca: 'Xile' }, 'Santiago'],
            [{ es: 'Colombia', en: 'Colombia', ca: 'Colòmbia' }, 'Bogotá'],
            [{ es: 'Ecuador', en: 'Ecuador', ca: 'Equador' }, 'Quito'],
            [{ es: 'Guyana', en: 'Guyana', ca: 'Guyana' }, 'Georgetown'],
            [{ es: 'Paraguay', en: 'Paraguay', ca: 'Paraguai' }, 'Asunción'],
            [{ es: 'Perú', en: 'Peru', ca: 'Perú' }, 'Lima'],
            [{ es: 'Surinam', en: 'Suriname', ca: 'Surinam' }, 'Paramaribo'],
            [{ es: 'Uruguay', en: 'Uruguay', ca: 'Uruguai' }, 'Montevideo'],
            [{ es: 'Venezuela', en: 'Venezuela', ca: 'Veneçuela' }, 'Caracas'],
          ],
        },
        lista: {
          es: ['La Guayana Francesa no es un país: es un territorio de Francia en Sudamérica.'],
          en: ['French Guiana is not a country: it is a French territory in South America.'],
          ca: ['La Guaiana Francesa no és un país: és un territori de França a Sud-amèrica.'],
        },
      },
      {
        titulo: { es: 'Los récords del continente', en: 'The continent’s records', ca: 'Els rècords del continent' },
        lista: {
          es: [
            'El Aconcagua (Argentina, 6.961 m) es la montaña más alta de América.',
            'El Amazonas es el río más caudaloso del mundo y atraviesa la mayor selva tropical.',
            'El desierto de Atacama (Chile) es uno de los lugares más secos del planeta.',
            'El lago Titicaca, entre Perú y Bolivia, es el lago navegable más alto del mundo.',
            'Canadá es el país más extenso de América, y Estados Unidos, el más poblado.',
          ],
          en: [
            'Aconcagua (Argentina, 6,961 m) is the highest mountain in the Americas.',
            'The Amazon is the world’s largest river by volume and crosses the biggest tropical rainforest.',
            'The Atacama Desert (Chile) is one of the driest places on the planet.',
            'Lake Titicaca, between Peru and Bolivia, is the highest navigable lake in the world.',
            'Canada is the largest country in the Americas, and the United States the most populous.',
          ],
          ca: [
            'L’Aconcagua (Argentina, 6.961 m) és la muntanya més alta d’Amèrica.',
            'L’Amazones és el riu més cabalós del món i travessa la selva tropical més gran.',
            'El desert d’Atacama (Xile) és un dels llocs més secs del planeta.',
            'El llac Titicaca, entre el Perú i Bolívia, és el llac navegable més alt del món.',
            'El Canadà és el país més extens d’Amèrica, i els Estats Units, el més poblat.',
          ],
        },
      },
    ],
    preguntas: [
      {
        p: {
          es: '¿Cuántos países hay en América del Sur?',
          en: 'How many countries are there in South America?',
          ca: 'Quants països hi ha a Amèrica del Sud?',
        },
        r: {
          es: 'Doce: Argentina, Bolivia, Brasil, Chile, Colombia, Ecuador, Guyana, Paraguay, Perú, Surinam, Uruguay y Venezuela.',
          en: 'Twelve: Argentina, Bolivia, Brazil, Chile, Colombia, Ecuador, Guyana, Paraguay, Peru, Suriname, Uruguay and Venezuela.',
          ca: 'Dotze: Argentina, Bolívia, Brasil, Xile, Colòmbia, Equador, Guyana, Paraguai, Perú, Surinam, Uruguai i Veneçuela.',
        },
      },
      {
        p: {
          es: '¿Qué países forman América Central?',
          en: 'Which countries make up Central America?',
          ca: 'Quins països formen Amèrica Central?',
        },
        r: {
          es: 'En el istmo, siete: Guatemala, Belice, Honduras, El Salvador, Nicaragua, Costa Rica y Panamá. Muchos libros incluyen también las islas del Caribe, como Cuba, la República Dominicana o Jamaica.',
          en: 'On the isthmus, seven: Guatemala, Belize, Honduras, El Salvador, Nicaragua, Costa Rica and Panama. Many textbooks also include the Caribbean islands, such as Cuba, the Dominican Republic or Jamaica.',
          ca: 'A l’istme, set: Guatemala, Belize, Hondures, El Salvador, Nicaragua, Costa Rica i Panamà. Molts llibres hi inclouen també les illes del Carib, com Cuba, la República Dominicana o Jamaica.',
        },
      },
      {
        p: {
          es: '¿Qué idiomas se hablan en América?',
          en: 'What languages are spoken in the Americas?',
          ca: 'Quines llengües es parlen a Amèrica?',
        },
        r: {
          es: 'Sobre todo español, inglés y portugués (en Brasil), además de francés (en Canadá y Haití) y muchas lenguas indígenas, como el quechua, el guaraní o el náhuatl.',
          en: 'Mainly Spanish, English and Portuguese (in Brazil), plus French (in Canada and Haiti) and many indigenous languages, such as Quechua, Guarani or Nahuatl.',
          ca: 'Sobretot espanyol, anglès i portuguès (al Brasil), a més de francès (al Canadà i Haití) i moltes llengües indígenes, com el quítxua, el guaraní o el nàhuatl.',
        },
      },
    ],
  },

  'asia': {
    metaTitle: {
      es: 'Asia: el continente más grande y poblado — resumen y ejercicios',
      en: 'Asia: the largest and most populated continent — summary and practice questions',
      ca: 'Àsia: el continent més gran i poblat — resum i exercicis',
    },
    metaDesc: {
      es: 'Dónde está Asia, por qué es el continente más grande y poblado, el Himalaya y el Everest, sus grandes ríos y su diversidad. Resumen y test de mapa.',
      en: 'Where Asia is, why it is the largest and most populated continent, the Himalayas and Everest, its great rivers and its diversity. Summary and map test.',
      ca: 'On és Àsia, per què és el continent més gran i poblat, l\'Himàlaia i l\'Everest, els seus grans rius i la seva diversitat. Resum i test de mapa.',
    },
    resumen: {
      es: [
        'Asia es el continente más grande y más poblado del planeta: en él vive más de la mitad de la humanidad, con países como China y la India, los más poblados del mundo. Ocupa gran parte del hemisferio norte y limita con Europa (de la que la separan los montes Urales), con África por el istmo de Suez y con los océanos Pacífico, Índico y Ártico.',
        'Tiene los mayores relieves de la Tierra: la cordillera del Himalaya, con el Everest, la montaña más alta del mundo. También están el desierto de Arabia, la enorme llanura de Siberia y ríos como el Yangtsé y el Ganges. Es una región de gran diversidad de culturas, religiones e idiomas.',
      ],
      en: [
        'Asia is the largest and most populated continent on the planet: more than half of humanity lives there, with countries like China and India, the most populous in the world. It occupies much of the northern hemisphere and borders Europe (from which the Urals separate it), Africa at the Isthmus of Suez, and the Pacific, Indian and Arctic oceans.',
        'It has the greatest reliefs on Earth: the Himalayas, with Everest, the highest mountain in the world. There are also the Arabian Desert, the huge Siberian plain and rivers such as the Yangtze and the Ganges. It is a region of great diversity of cultures, religions and languages.',
      ],
      ca: [
        'Àsia és el continent més gran i més poblat del planeta: hi viu més de la meitat de la humanitat, amb països com la Xina i l\'Índia, els més poblats del món. Ocupa gran part de l\'hemisferi nord i limita amb Europa (de la qual la separen els monts Urals), amb Àfrica per l\'istme de Suez i amb els oceans Pacífic, Índic i Àrtic.',
        'Té els majors relleus de la Terra: la serralada de l\'Himàlaia, amb l\'Everest, la muntanya més alta del món. També hi ha el desert d\'Aràbia, l\'enorme plana de Sibèria i rius com el Iangtsé i el Ganges. És una regió de gran diversitat de cultures, religions i idiomes.',
      ],
    },
    puntosClave: {
      es: [
        'Asia es el continente más grande y el más poblado.',
        'En él están China y la India, los países más poblados del mundo.',
        'Limita con Europa por los montes Urales y con África por el istmo de Suez.',
        'El Himalaya es la cordillera más alta; el Everest, la mayor montaña del mundo.',
        'Grandes ríos: el Yangtsé y el Ganges.',
        'Enorme diversidad de culturas, religiones e idiomas.',
        'Incluye regiones muy distintas: Siberia, Arabia, el Sudeste asiático…',
      ],
      en: [
        'Asia is the largest continent and the most populated.',
        'It contains China and India, the most populous countries in the world.',
        'It borders Europe at the Urals and Africa at the Isthmus of Suez.',
        'The Himalayas are the highest range; Everest, the world\'s tallest mountain.',
        'Great rivers: the Yangtze and the Ganges.',
        'Huge diversity of cultures, religions and languages.',
        'It includes very different regions: Siberia, Arabia, Southeast Asia…',
      ],
      ca: [
        'Àsia és el continent més gran i el més poblat.',
        'Hi ha la Xina i l\'Índia, els països més poblats del món.',
        'Limita amb Europa pels monts Urals i amb Àfrica per l\'istme de Suez.',
        'L\'Himàlaia és la serralada més alta; l\'Everest, la muntanya més gran del món.',
        'Grans rius: el Iangtsé i el Ganges.',
        'Enorme diversitat de cultures, religions i idiomes.',
        'Inclou regions molt diferents: Sibèria, Aràbia, el Sud-est asiàtic…',
      ],
    },
  },

  'africa': {
    metaTitle: {
      es: 'África: el Sáhara, el Nilo y sus países — resumen y ejercicios',
      en: 'Africa: the Sahara, the Nile and its countries — summary and practice questions',
      ca: 'Àfrica: el Sàhara, el Nil i els seus països — resum i exercicis',
    },
    metaDesc: {
      es: 'Dónde está África, el Sáhara, las sabanas y selvas, el Nilo, el Kilimanjaro y por qué se la llama la cuna de la humanidad. Resumen y test de mapa.',
      en: 'Where Africa is, the Sahara, the savannahs and rainforests, the Nile, Kilimanjaro and why it is called the cradle of humanity. Summary and map test.',
      ca: 'On és Àfrica, el Sàhara, les sabanes i selves, el Nil, el Kilimanjaro i per què se l\'anomena el bressol de la humanitat. Resum i test de mapa.',
    },
    resumen: {
      es: [
        'África es el segundo continente más grande y está atravesado por el ecuador, así que tiene un clima mayoritariamente cálido. En el norte se extiende el Sáhara, el mayor desierto cálido del mundo; hacia el centro y el sur hay sabanas y selvas tropicales. Lo separan de Europa el mar Mediterráneo y el estrecho de Gibraltar.',
        'Es un continente de más de 50 países y una enorme variedad de pueblos e idiomas. Por él discurre el Nilo, uno de los ríos más largos del mundo, y en él está el Kilimanjaro, su montaña más alta. Se considera la cuna de la humanidad, porque allí aparecieron los primeros seres humanos.',
      ],
      en: [
        'Africa is the second-largest continent and is crossed by the equator, so its climate is mostly warm. In the north lies the Sahara, the largest hot desert in the world; towards the centre and south there are savannahs and tropical rainforests. The Mediterranean Sea and the Strait of Gibraltar separate it from Europe.',
        'It is a continent of more than 50 countries and a huge variety of peoples and languages. The Nile, one of the longest rivers in the world, runs through it, and there stands Kilimanjaro, its highest mountain. It is regarded as the cradle of humanity, because the first human beings appeared there.',
      ],
      ca: [
        'Àfrica és el segon continent més gran i està travessat per l\'equador, així que té un clima majoritàriament càlid. Al nord s\'estén el Sàhara, el desert càlid més gran del món; cap al centre i el sud hi ha sabanes i selves tropicals. El separen d\'Europa el mar Mediterrani i l\'estret de Gibraltar.',
        'És un continent de més de 50 països i una enorme varietat de pobles i idiomes. Hi discorre el Nil, un dels rius més llargs del món, i hi ha el Kilimanjaro, la seva muntanya més alta. Es considera el bressol de la humanitat, perquè allà van aparèixer els primers éssers humans.',
      ],
    },
    puntosClave: {
      es: [
        'África es el segundo continente más grande; el ecuador lo atraviesa.',
        'El Sáhara, en el norte, es el mayor desierto cálido del mundo.',
        'Hacia el centro y el sur: sabanas y selvas tropicales.',
        'El Nilo es uno de los ríos más largos del mundo.',
        'El Kilimanjaro es su montaña más alta.',
        'Tiene más de 50 países y muchísimos pueblos e idiomas.',
        'Se considera la cuna de la humanidad.',
      ],
      en: [
        'Africa is the second-largest continent; the equator crosses it.',
        'The Sahara, in the north, is the largest hot desert in the world.',
        'Towards the centre and south: savannahs and tropical rainforests.',
        'The Nile is one of the longest rivers in the world.',
        'Kilimanjaro is its highest mountain.',
        'It has more than 50 countries and a great many peoples and languages.',
        'It is regarded as the cradle of humanity.',
      ],
      ca: [
        'Àfrica és el segon continent més gran; l\'equador el travessa.',
        'El Sàhara, al nord, és el desert càlid més gran del món.',
        'Cap al centre i el sud: sabanes i selves tropicals.',
        'El Nil és un dels rius més llargs del món.',
        'El Kilimanjaro és la seva muntanya més alta.',
        'Té més de 50 països i moltíssims pobles i idiomes.',
        'Es considera el bressol de la humanitat.',
      ],
    },
  },

  'oceania': {
    metaTitle: {
      es: 'Oceanía: Australia y las islas del Pacífico — resumen y ejercicios',
      en: 'Oceania: Australia and the Pacific islands — a summary',
      ca: 'Oceania: Austràlia i les illes del Pacífic — resum i exercicis',
    },
    metaDesc: {
      es: 'El continente más pequeño: Australia, Nueva Zelanda y las islas del Pacífico (Melanesia, Micronesia, Polinesia), sus animales y la Gran Barrera de Coral. Resumen y test.',
      en: 'The smallest continent: Australia, New Zealand and the Pacific islands (Melanesia, Micronesia, Polynesia), its animals and the Great Barrier Reef. Summary and test.',
      ca: 'El continent més petit: Austràlia, Nova Zelanda i les illes del Pacífic (Melanèsia, Micronèsia, Polinèsia), els seus animals i la Gran Barrera de Corall. Resum i test.',
    },
    resumen: {
      es: [
        'Oceanía es el continente más pequeño y el que menos población tiene. Está formado por Australia —que ocupa casi todo el territorio—, Nueva Zelanda y miles de islas repartidas por el océano Pacífico, agrupadas en tres regiones: Melanesia, Micronesia y Polinesia.',
        'Está casi entero en el hemisferio sur, muy alejado del resto de continentes. Australia es en gran parte un desierto, el llamado outback, y alberga animales únicos como el canguro y el koala. En su costa está la Gran Barrera de Coral, el mayor arrecife del mundo. Su ciudad más grande es Sídney, aunque la capital es Canberra.',
      ],
      en: [
        'Oceania is the smallest continent and the least populated. It is made up of Australia —which takes up almost all the land—, New Zealand and thousands of islands scattered across the Pacific Ocean, grouped into three regions: Melanesia, Micronesia and Polynesia.',
        'It is almost entirely in the southern hemisphere, far from the other continents. Australia is largely a desert, the so-called outback, and is home to unique animals like the kangaroo and the koala. Off its coast lies the Great Barrier Reef, the largest reef in the world. Its biggest city is Sydney, although the capital is Canberra.',
      ],
      ca: [
        'Oceania és el continent més petit i el que menys població té. Està format per Austràlia —que ocupa gairebé tot el territori—, Nova Zelanda i milers d\'illes repartides per l\'oceà Pacífic, agrupades en tres regions: Melanèsia, Micronèsia i Polinèsia.',
        'Està gairebé sencer a l\'hemisferi sud, molt allunyat de la resta de continents. Austràlia és en gran part un desert, l\'anomenat outback, i acull animals únics com el cangur i el coala. A la seva costa hi ha la Gran Barrera de Corall, l\'escull més gran del món. La seva ciutat més gran és Sydney, encara que la capital és Canberra.',
      ],
    },
    puntosClave: {
      es: [
        'Oceanía es el continente más pequeño y menos poblado.',
        'Lo forman Australia, Nueva Zelanda y miles de islas del Pacífico.',
        'Las islas se agrupan en Melanesia, Micronesia y Polinesia.',
        'Está casi entero en el hemisferio sur.',
        'Australia tiene un gran desierto interior, el outback.',
        'Alberga animales únicos: el canguro y el koala.',
        'La Gran Barrera de Coral es el mayor arrecife del mundo.',
      ],
      en: [
        'Oceania is the smallest continent and the least populated.',
        'It is made up of Australia, New Zealand and thousands of Pacific islands.',
        'The islands are grouped into Melanesia, Micronesia and Polynesia.',
        'It is almost entirely in the southern hemisphere.',
        'Australia has a large inland desert, the outback.',
        'It is home to unique animals: the kangaroo and the koala.',
        'The Great Barrier Reef is the largest reef in the world.',
      ],
      ca: [
        'Oceania és el continent més petit i menys poblat.',
        'El formen Austràlia, Nova Zelanda i milers d\'illes del Pacífic.',
        'Les illes s\'agrupen en Melanèsia, Micronèsia i Polinèsia.',
        'Està gairebé sencer a l\'hemisferi sud.',
        'Austràlia té un gran desert interior, l\'outback.',
        'Acull animals únics: el cangur i el coala.',
        'La Gran Barrera de Corall és l\'escull més gran del món.',
      ],
    },
  },

  'espana': {
    metaTitle: {
      es: 'España: las 17 comunidades autónomas — resumen y ejercicios',
      en: 'Spain: the 17 autonomous communities — summary and practice questions',
      ca: 'Espanya: les 17 comunitats autònomes — resum i exercicis',
    },
    metaDesc: {
      es: 'La organización de España en 17 comunidades autónomas, su situación en la península ibérica, las islas, la capital y su relieve. Resumen y test de mapa.',
      en: 'How Spain is organised into 17 autonomous communities, its place on the Iberian Peninsula, the islands, the capital and its relief. Summary and map test.',
      ca: 'L\'organització d\'Espanya en 17 comunitats autònomes, la seva situació a la península ibèrica, les illes, la capital i el relleu. Resum i test de mapa.',
    },
    resumen: {
      es: [
        'España se organiza en 17 comunidades autónomas y 2 ciudades autónomas, Ceuta y Melilla. Se sitúa en el suroeste de Europa, en la península ibérica, que comparte con Portugal, e incluye además las islas Baleares (en el Mediterráneo), las islas Canarias (en el Atlántico, frente a África) y las dos ciudades del norte de África.',
        'Su capital es Madrid, en el centro del país. El relieve es muy montañoso, con una gran meseta central rodeada de cordilleras, como los Pirineos, que la separan de Francia. Cada comunidad autónoma tiene su propio gobierno y sus competencias, y algunas tienen lengua propia, como el catalán, el gallego o el euskera.',
      ],
      en: [
        'Spain is organised into 17 autonomous communities and 2 autonomous cities, Ceuta and Melilla. It lies in south-western Europe, on the Iberian Peninsula, which it shares with Portugal, and it also includes the Balearic Islands (in the Mediterranean), the Canary Islands (in the Atlantic, off Africa) and the two cities in North Africa.',
        'Its capital is Madrid, in the centre of the country. The relief is very mountainous, with a large central plateau surrounded by mountain ranges, such as the Pyrenees, which separate it from France. Each autonomous community has its own government and powers, and some have their own language, such as Catalan, Galician or Basque.',
      ],
      ca: [
        'Espanya s\'organitza en 17 comunitats autònomes i 2 ciutats autònomes, Ceuta i Melilla. Se situa al sud-oest d\'Europa, a la península ibèrica, que comparteix amb Portugal, i inclou a més les illes Balears (al Mediterrani), les illes Canàries (a l\'Atlàntic, davant d\'Àfrica) i les dues ciutats del nord d\'Àfrica.',
        'La seva capital és Madrid, al centre del país. El relleu és molt muntanyós, amb una gran meseta central envoltada de serralades, com els Pirineus, que la separen de França. Cada comunitat autònoma té el seu propi govern i les seves competències, i algunes tenen llengua pròpia, com el català, el gallec o l\'èuscar.',
      ],
    },
    puntosClave: {
      es: [
        'España tiene 17 comunidades autónomas y 2 ciudades autónomas (Ceuta y Melilla).',
        'Está en la península ibérica, que comparte con Portugal.',
        'Incluye Baleares, Canarias y las ciudades del norte de África.',
        'Su capital es Madrid, en el centro.',
        'Los Pirineos la separan de Francia.',
        'El interior es una gran meseta rodeada de montañas.',
        'Hay lenguas propias: el catalán, el gallego y el euskera.',
      ],
      en: [
        'Spain has 17 autonomous communities and 2 autonomous cities (Ceuta and Melilla).',
        'It is on the Iberian Peninsula, which it shares with Portugal.',
        'It includes the Balearics, the Canaries and the cities in North Africa.',
        'Its capital is Madrid, in the centre.',
        'The Pyrenees separate it from France.',
        'The interior is a large plateau surrounded by mountains.',
        'It has its own languages: Catalan, Galician and Basque.',
      ],
      ca: [
        'Espanya té 17 comunitats autònomes i 2 ciutats autònomes (Ceuta i Melilla).',
        'És a la península ibèrica, que comparteix amb Portugal.',
        'Inclou les Balears, les Canàries i les ciutats del nord d\'Àfrica.',
        'La seva capital és Madrid, al centre.',
        'Els Pirineus la separen de França.',
        'L\'interior és una gran meseta envoltada de muntanyes.',
        'Hi ha llengües pròpies: el català, el gallec i l\'èuscar.',
      ],
    },
  },

  'eeuu': {
    metaTitle: {
      es: 'Estados Unidos: los 50 estados — resumen y ejercicios',
      en: 'The United States: the 50 states — summary and practice questions',
      ca: 'Estats Units: els 50 estats — resum i exercicis',
    },
    metaDesc: {
      es: 'Cómo se organiza Estados Unidos en 50 estados, su capital, Alaska y Hawái, su relieve y su sistema federal. Resumen para estudiar y test de mapa.',
      en: 'How the United States is organised into 50 states, its capital, Alaska and Hawaii, its relief and its federal system. Study summary and map test.',
      ca: 'Com s\'organitzen els Estats Units en 50 estats, la seva capital, Alaska i Hawaii, el relleu i el sistema federal. Resum per estudiar i test de mapa.',
    },
    resumen: {
      es: [
        'Estados Unidos es un país de América del Norte formado por 50 estados, además de la capital federal, Washington D. C. Cuarenta y ocho estados están juntos entre Canadá y México; los otros dos están aparte: Alaska, al noroeste, y Hawái, un archipiélago en el océano Pacífico.',
        'Es uno de los países más grandes y poblados del mundo. Su territorio es muy variado: la cadena de las Montañas Rocosas al oeste, las grandes llanuras en el centro, los Grandes Lagos al norte y ríos como el Misisipi. Cada estado tiene su propio gobierno y sus leyes, dentro de un sistema federal.',
      ],
      en: [
        'The United States is a country in North America made up of 50 states, plus the federal capital, Washington D.C. Forty-eight states are together between Canada and Mexico; the other two are apart: Alaska, in the north-west, and Hawaii, an archipelago in the Pacific Ocean.',
        'It is one of the largest and most populated countries in the world. Its territory is very varied: the Rocky Mountains to the west, the great plains in the centre, the Great Lakes to the north and rivers such as the Mississippi. Each state has its own government and laws, within a federal system.',
      ],
      ca: [
        'Els Estats Units són un país d\'Amèrica del Nord format per 50 estats, a més de la capital federal, Washington D. C. Quaranta-vuit estats estan junts entre el Canadà i Mèxic; els altres dos estan a part: Alaska, al nord-oest, i Hawaii, un arxipèlag a l\'oceà Pacífic.',
        'És un dels països més grans i poblats del món. El seu territori és molt variat: la serralada de les Muntanyes Rocoses a l\'oest, les grans planes al centre, els Grans Llacs al nord i rius com el Mississipí. Cada estat té el seu propi govern i les seves lleis, dins d\'un sistema federal.',
      ],
    },
    puntosClave: {
      es: [
        'Estados Unidos tiene 50 estados; su capital es Washington D. C.',
        '48 estados están juntos, entre Canadá y México.',
        'Alaska (noroeste) y Hawái (Pacífico) están separados del resto.',
        'Es uno de los países más grandes y poblados del mundo.',
        'Relieve variado: Montañas Rocosas, grandes llanuras y Grandes Lagos.',
        'El Misisipi es uno de sus grandes ríos.',
        'Es un país federal: cada estado tiene su gobierno y sus leyes.',
      ],
      en: [
        'The United States has 50 states; its capital is Washington D.C.',
        '48 states are together, between Canada and Mexico.',
        'Alaska (north-west) and Hawaii (Pacific) are separate from the rest.',
        'It is one of the largest and most populated countries in the world.',
        'Varied relief: the Rocky Mountains, the great plains and the Great Lakes.',
        'The Mississippi is one of its great rivers.',
        'It is a federal country: each state has its own government and laws.',
      ],
      ca: [
        'Els Estats Units tenen 50 estats; la seva capital és Washington D. C.',
        '48 estats estan junts, entre el Canadà i Mèxic.',
        'Alaska (nord-oest) i Hawaii (Pacífic) estan separats de la resta.',
        'És un dels països més grans i poblats del món.',
        'Relleu variat: Muntanyes Rocoses, grans planes i Grans Llacs.',
        'El Mississipí és un dels seus grans rius.',
        'És un país federal: cada estat té el seu govern i les seves lleis.',
      ],
    },
  },

  'prehistoria': {
    metaTitle: {
      es: 'La Prehistoria: Paleolítico y Neolítico — resumen y ejercicios',
      en: 'Prehistory: Palaeolithic and Neolithic — summary and practice questions',
      ca: 'La Prehistòria: Paleolític i Neolític — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la Prehistoria, sus dos etapas (Paleolítico y Neolítico), el paso de nómada a sedentario y el descubrimiento de la agricultura. Resumen y test.',
      en: 'What Prehistory is, its two stages (Palaeolithic and Neolithic), the shift from nomadic to settled life and the discovery of farming. Summary and test.',
      ca: 'Què és la Prehistòria, les seves dues etapes (Paleolític i Neolític), el pas de nòmada a sedentari i el descobriment de l\'agricultura. Resum i test.',
    },
    resumen: {
      es: [
        'La Prehistoria es el largo periodo que va desde la aparición de los primeros seres humanos hasta la invención de la escritura, hace unos 5000 años. Se llama así, "antes de la historia", precisamente porque no hay documentos escritos: lo que sabemos viene de los restos que dejaron, como huesos, herramientas y pinturas.',
        'Se divide en dos grandes etapas. En el Paleolítico, la "edad de la piedra antigua", los humanos eran nómadas: se movían siguiendo la caza y la recolección, vivían en cuevas y dominaron el fuego. En el Neolítico, la "edad de la piedra nueva", descubrieron la agricultura y la ganadería, y eso lo cambió todo: se volvieron sedentarios, formaron los primeros poblados y aprendieron a fabricar cerámica y tejidos.',
      ],
      en: [
        'Prehistory is the long period from the appearance of the first human beings to the invention of writing, about 5,000 years ago. It is called so, "before history", precisely because there are no written documents: what we know comes from the remains they left, such as bones, tools and paintings.',
        'It is divided into two great stages. In the Palaeolithic, the "old stone age", humans were nomads: they moved following hunting and gathering, lived in caves and mastered fire. In the Neolithic, the "new stone age", they discovered farming and herding, and that changed everything: they became settled, formed the first villages and learned to make pottery and textiles.',
      ],
      ca: [
        'La Prehistòria és el llarg període que va des de l\'aparició dels primers éssers humans fins a la invenció de l\'escriptura, fa uns 5000 anys. S\'anomena així, "abans de la història", precisament perquè no hi ha documents escrits: el que sabem ve de les restes que van deixar, com ossos, eines i pintures.',
        'Es divideix en dues grans etapes. En el Paleolític, l\'"edat de la pedra antiga", els humans eren nòmades: es movien seguint la caça i la recol·lecció, vivien en coves i van dominar el foc. En el Neolític, l\'"edat de la pedra nova", van descobrir l\'agricultura i la ramaderia, i això ho va canviar tot: es van tornar sedentaris, van formar els primers poblats i van aprendre a fabricar ceràmica i teixits.',
      ],
    },
    puntosClave: {
      es: [
        'La Prehistoria va desde los primeros humanos hasta la invención de la escritura.',
        'Se llama así porque no hay documentos escritos; se estudia por los restos.',
        'Se divide en Paleolítico y Neolítico.',
        'Paleolítico: nómadas, caza y recolección, cuevas y dominio del fuego.',
        'Neolítico: agricultura y ganadería, vida sedentaria y primeros poblados.',
        'En el Neolítico aparecen la cerámica y los tejidos.',
        'La escritura marca el final de la Prehistoria y el inicio de la Historia.',
      ],
      en: [
        'Prehistory runs from the first humans to the invention of writing.',
        'It is called so because there are no written documents; it is studied from remains.',
        'It is divided into the Palaeolithic and the Neolithic.',
        'Palaeolithic: nomads, hunting and gathering, caves and mastery of fire.',
        'Neolithic: farming and herding, settled life and the first villages.',
        'In the Neolithic, pottery and textiles appear.',
        'Writing marks the end of Prehistory and the start of History.',
      ],
      ca: [
        'La Prehistòria va des dels primers humans fins a la invenció de l\'escriptura.',
        'S\'anomena així perquè no hi ha documents escrits; s\'estudia per les restes.',
        'Es divideix en Paleolític i Neolític.',
        'Paleolític: nòmades, caça i recol·lecció, coves i domini del foc.',
        'Neolític: agricultura i ramaderia, vida sedentària i primers poblats.',
        'En el Neolític apareixen la ceràmica i els teixits.',
        'L\'escriptura marca el final de la Prehistòria i l\'inici de la Història.',
      ],
    },
  },

  'antigua': {
    metaTitle: {
      es: 'La Edad Antigua: primeras civilizaciones — resumen y ejercicios',
      en: 'The Ancient Age: the first civilisations — summary and practice questions',
      ca: 'L\'Edat Antiga: primeres civilitzacions — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la Edad Antigua, las primeras civilizaciones junto a los ríos (Mesopotamia, Egipto), y Grecia y Roma. De la escritura al año 476. Resumen y test.',
      en: 'What the Ancient Age is, the first civilisations by the rivers (Mesopotamia, Egypt), and Greece and Rome. From writing to the year 476. Summary and test.',
      ca: 'Què és l\'Edat Antiga, les primeres civilitzacions vora els rius (Mesopotàmia, Egipte), i Grècia i Roma. De l\'escriptura a l\'any 476. Resum i test.',
    },
    resumen: {
      es: [
        'La Edad Antigua empieza con la invención de la escritura, hace unos 5000 años, y termina con la caída del Imperio romano de Occidente, en el año 476. Es la época de las primeras civilizaciones, que surgieron junto a grandes ríos: Mesopotamia, entre el Tigris y el Éufrates, y Egipto, junto al Nilo.',
        'En estas sociedades aparecieron las ciudades, los reyes, los ejércitos, la religión organizada y la escritura. Más tarde destacaron dos grandes civilizaciones del Mediterráneo: Grecia, cuna de la democracia, la filosofía y los Juegos Olímpicos, y Roma, que llegó a dominar un imperio inmenso alrededor de todo el Mediterráneo.',
      ],
      en: [
        'The Ancient Age begins with the invention of writing, about 5,000 years ago, and ends with the fall of the Western Roman Empire in the year 476. It is the age of the first civilisations, which arose by great rivers: Mesopotamia, between the Tigris and the Euphrates, and Egypt, by the Nile.',
        'In these societies cities, kings, armies, organised religion and writing appeared. Later, two great Mediterranean civilisations stood out: Greece, the cradle of democracy, philosophy and the Olympic Games, and Rome, which came to rule a vast empire around the whole Mediterranean.',
      ],
      ca: [
        'L\'Edat Antiga comença amb la invenció de l\'escriptura, fa uns 5000 anys, i acaba amb la caiguda de l\'Imperi romà d\'Occident, l\'any 476. És l\'època de les primeres civilitzacions, que van sorgir vora grans rius: Mesopotàmia, entre el Tigris i l\'Eufrates, i Egipte, vora el Nil.',
        'En aquestes societats van aparèixer les ciutats, els reis, els exèrcits, la religió organitzada i l\'escriptura. Més tard van destacar dues grans civilitzacions del Mediterrani: Grècia, bressol de la democràcia, la filosofia i els Jocs Olímpics, i Roma, que va arribar a dominar un imperi immens al voltant de tot el Mediterrani.',
      ],
    },
    puntosClave: {
      es: [
        'La Edad Antigua va de la invención de la escritura (~3000 a. C.) al año 476.',
        'Termina con la caída del Imperio romano de Occidente.',
        'Las primeras civilizaciones surgieron junto a ríos: Mesopotamia y Egipto.',
        'Aparecen las ciudades, los reyes, los ejércitos y la escritura.',
        'Grecia: cuna de la democracia, la filosofía y los Juegos Olímpicos.',
        'Roma dominó un imperio alrededor de todo el Mediterráneo.',
        'La escritura permite, por fin, tener documentos escritos.',
      ],
      en: [
        'The Ancient Age runs from the invention of writing (~3000 BC) to the year 476.',
        'It ends with the fall of the Western Roman Empire.',
        'The first civilisations arose by rivers: Mesopotamia and Egypt.',
        'Cities, kings, armies and writing appear.',
        'Greece: cradle of democracy, philosophy and the Olympic Games.',
        'Rome ruled an empire around the whole Mediterranean.',
        'Writing finally allows for written documents.',
      ],
      ca: [
        'L\'Edat Antiga va de la invenció de l\'escriptura (~3000 aC) a l\'any 476.',
        'Acaba amb la caiguda de l\'Imperi romà d\'Occident.',
        'Les primeres civilitzacions van sorgir vora rius: Mesopotàmia i Egipte.',
        'Apareixen les ciutats, els reis, els exèrcits i l\'escriptura.',
        'Grècia: bressol de la democràcia, la filosofia i els Jocs Olímpics.',
        'Roma va dominar un imperi al voltant de tot el Mediterrani.',
        'L\'escriptura permet, per fi, tenir documents escrits.',
      ],
    },
  },

  'roma': {
    metaTitle: {
      es: 'La Antigua Roma: de la República al Imperio — resumen y ejercicios',
      en: 'Ancient Rome: from the Republic to the Empire — a summary',
      ca: 'L\'Antiga Roma: de la República a l\'Imperi — resum i exercicis',
    },
    metaDesc: {
      es: 'Las etapas de Roma (Monarquía, República e Imperio), sus obras de ingeniería, el latín y su derecho, y la caída del Imperio en el 476. Resumen y test.',
      en: 'The stages of Rome (Monarchy, Republic and Empire), its engineering, Latin and its law, and the fall of the Empire in 476. Summary and test.',
      ca: 'Les etapes de Roma (Monarquia, República i Imperi), les seves obres d\'enginyeria, el llatí i el seu dret, i la caiguda de l\'Imperi el 476. Resum i test.',
    },
    resumen: {
      es: [
        'Roma nació como una pequeña ciudad en Italia y llegó a construir uno de los mayores imperios de la historia, que rodeaba todo el Mediterráneo. Pasó por tres etapas de gobierno: primero fue una Monarquía, luego una República —gobernada por el Senado y unos cónsules elegidos— y por último un Imperio, con un emperador al frente, desde Augusto.',
        'Los romanos fueron grandes ingenieros: construyeron calzadas, acueductos, puentes, teatros y anfiteatros como el Coliseo, muchos aún en pie. Nos dejaron su lengua, el latín, del que derivan el español, el catalán, el francés o el italiano, y su derecho, base de muchas leyes actuales. El Imperio de Occidente cayó en el año 476, y con él terminó la Edad Antigua.',
      ],
      en: [
        'Rome began as a small city in Italy and came to build one of the greatest empires in history, surrounding the whole Mediterranean. It went through three forms of government: first a Monarchy, then a Republic —governed by the Senate and elected consuls— and finally an Empire, led by an emperor, from Augustus onwards.',
        'The Romans were great engineers: they built roads, aqueducts, bridges, theatres and amphitheatres like the Colosseum, many still standing. They left us their language, Latin, from which Spanish, Catalan, French and Italian derive, and their law, the basis of many present-day laws. The Western Empire fell in the year 476, and with it the Ancient Age ended.',
      ],
      ca: [
        'Roma va néixer com una petita ciutat a Itàlia i va arribar a construir un dels majors imperis de la història, que envoltava tot el Mediterrani. Va passar per tres etapes de govern: primer va ser una Monarquia, després una República —governada pel Senat i uns cònsols elegits— i finalment un Imperi, amb un emperador al capdavant, des d\'August.',
        'Els romans van ser grans enginyers: van construir calçades, aqüeductes, ponts, teatres i amfiteatres com el Colosseu, molts encara drets. Ens van deixar la seva llengua, el llatí, del qual deriven l\'espanyol, el català, el francès o l\'italià, i el seu dret, base de moltes lleis actuals. L\'Imperi d\'Occident va caure l\'any 476, i amb ell va acabar l\'Edat Antiga.',
      ],
    },
    puntosClave: {
      es: [
        'Roma pasó de ser una ciudad a dominar todo el Mediterráneo.',
        'Tres etapas: Monarquía, República e Imperio.',
        'En la República gobernaban el Senado y los cónsules.',
        'El Imperio empezó con Augusto, el primer emperador.',
        'Grandes ingenieros: calzadas, acueductos y el Coliseo.',
        'El latín es el origen del español, el catalán, el francés y el italiano.',
        'El Imperio de Occidente cayó en el 476 (fin de la Edad Antigua).',
      ],
      en: [
        'Rome went from being a city to ruling the whole Mediterranean.',
        'Three stages: Monarchy, Republic and Empire.',
        'In the Republic the Senate and the consuls governed.',
        'The Empire began with Augustus, the first emperor.',
        'Great engineers: roads, aqueducts and the Colosseum.',
        'Latin is the origin of Spanish, Catalan, French and Italian.',
        'The Western Empire fell in 476 (the end of the Ancient Age).',
      ],
      ca: [
        'Roma va passar de ser una ciutat a dominar tot el Mediterrani.',
        'Tres etapes: Monarquia, República i Imperi.',
        'A la República governaven el Senat i els cònsols.',
        'L\'Imperi va començar amb August, el primer emperador.',
        'Grans enginyers: calçades, aqüeductes i el Colosseu.',
        'El llatí és l\'origen de l\'espanyol, el català, el francès i l\'italià.',
        'L\'Imperi d\'Occident va caure el 476 (fi de l\'Edat Antiga).',
      ],
    },
  },

  'gce': {
    metaTitle: {
      es: 'La Guerra Civil Española (1936–1939) — resumen y ejercicios',
      en: 'The Spanish Civil War (1936–1939) — summary and practice questions',
      ca: 'La Guerra Civil Espanyola (1936–1939) — resum i exercicis',
    },
    metaDesc: {
      es: 'Por qué empezó la Guerra Civil Española, los dos bandos, la intervención extranjera y el resultado: la dictadura de Franco. Resumen y test con explicación.',
      en: 'Why the Spanish Civil War began, the two sides, foreign intervention and the outcome: Franco\'s dictatorship. Summary and explained test.',
      ca: 'Per què va començar la Guerra Civil Espanyola, els dos bàndols, la intervenció estrangera i el resultat: la dictadura de Franco. Resum i test amb explicació.',
    },
    resumen: {
      es: [
        'La Guerra Civil Española (1936–1939) fue el conflicto que enfrentó a dos bandos de españoles. Empezó con un golpe de Estado militar contra el gobierno de la Segunda República. El país quedó partido en dos: el bando republicano, fiel al gobierno, y el bando sublevado o nacional, liderado por el general Francisco Franco.',
        'Fue una guerra muy dura, con episodios como el bombardeo de Guernica, y en ella intervinieron potencias extranjeras: la Alemania nazi y la Italia fascista ayudaron a los sublevados. Terminó en 1939 con la victoria de Franco, que impuso una dictadura que duró casi 40 años, hasta su muerte en 1975.',
      ],
      en: [
        'The Spanish Civil War (1936–1939) was the conflict that pitted two sides of Spaniards against each other. It began with a military coup against the government of the Second Republic. The country was split in two: the Republican side, loyal to the government, and the rebel or Nationalist side, led by General Francisco Franco.',
        'It was a very harsh war, with episodes like the bombing of Guernica, and foreign powers intervened: Nazi Germany and Fascist Italy helped the rebels. It ended in 1939 with Franco\'s victory, who imposed a dictatorship that lasted almost 40 years, until his death in 1975.',
      ],
      ca: [
        'La Guerra Civil Espanyola (1936–1939) va ser el conflicte que va enfrontar dos bàndols d\'espanyols. Va començar amb un cop d\'Estat militar contra el govern de la Segona República. El país va quedar partit en dos: el bàndol republicà, fidel al govern, i el bàndol revoltat o nacional, liderat pel general Francisco Franco.',
        'Va ser una guerra molt dura, amb episodis com el bombardeig de Guernica, i hi van intervenir potències estrangeres: l\'Alemanya nazi i la Itàlia feixista van ajudar els revoltats. Va acabar el 1939 amb la victòria de Franco, que va imposar una dictadura que va durar gairebé 40 anys, fins a la seva mort el 1975.',
      ],
    },
    puntosClave: {
      es: [
        'La Guerra Civil Española duró de 1936 a 1939.',
        'Empezó con un golpe de Estado contra la Segunda República.',
        'Dos bandos: el republicano y el sublevado (nacional), de Franco.',
        'El bombardeo de Guernica es uno de sus episodios más conocidos.',
        'Intervinieron la Alemania nazi y la Italia fascista.',
        'Terminó en 1939 con la victoria de Franco.',
        'Dio paso a una dictadura de casi 40 años.',
      ],
      en: [
        'The Spanish Civil War lasted from 1936 to 1939.',
        'It began with a coup against the Second Republic.',
        'Two sides: the Republican and the rebel (Nationalist), Franco\'s.',
        'The bombing of Guernica is one of its best-known episodes.',
        'Nazi Germany and Fascist Italy intervened.',
        'It ended in 1939 with Franco\'s victory.',
        'It gave way to a dictatorship of almost 40 years.',
      ],
      ca: [
        'La Guerra Civil Espanyola va durar de 1936 a 1939.',
        'Va començar amb un cop d\'Estat contra la Segona República.',
        'Dos bàndols: el republicà i el revoltat (nacional), de Franco.',
        'El bombardeig de Guernica és un dels seus episodis més coneguts.',
        'Hi van intervenir l\'Alemanya nazi i la Itàlia feixista.',
        'Va acabar el 1939 amb la victòria de Franco.',
        'Va donar pas a una dictadura de gairebé 40 anys.',
      ],
    },
  },

  'edad-media': {
    metaTitle: {
      es: 'La Edad Media — resumen y ejercicios (476–1492)',
      en: 'The Middle Ages — summary and practice questions (476–1492)',
      ca: 'L\'Edat Mitjana — resum i exercicis (476–1492)',
    },
    metaDesc: {
      es: 'La Edad Media en un resumen claro: feudalismo, la Iglesia, Al-Ándalus, la Reconquista y los reinos cristianos, de la caída de Roma a 1492. Con test explicado.',
      en: 'The Middle Ages, clearly summarised: feudalism, the Church, Al-Andalus, the Reconquista and the Christian kingdoms, from the fall of Rome to 1492. With an explained test.',
      ca: 'L\'Edat Mitjana en un resum clar: feudalisme, l\'Església, Al-Àndalus, la Reconquesta i els regnes cristians, de la caiguda de Roma al 1492. Amb test explicat.',
    },
    resumen: {
      es: [
        'La Edad Media es el periodo que va desde la caída del Imperio romano de Occidente, en el año 476, hasta 1492, cuando los Reyes Católicos conquistan Granada y Colón llega a América. Dura casi mil años y se suele dividir en Alta Edad Media (hasta el siglo X) y Baja Edad Media (siglos XI a XV).',
        'La sociedad era feudal: el rey cedía tierras (feudos) a los nobles a cambio de fidelidad y ayuda militar, y los campesinos trabajaban esas tierras a cambio de protección. Era una sociedad estamental, dividida en nobleza, clero y campesinado, en la que casi nadie cambiaba de grupo. La Iglesia tenía un enorme poder: guardaba la cultura en los monasterios y marcaba la vida diaria.',
        'En la península ibérica, en el año 711 los musulmanes cruzaron el estrecho y fundaron Al-Ándalus, que llegó a ser el territorio más rico y culto de Europa occidental, con Córdoba como gran capital. Desde el norte, los reinos cristianos (Asturias, León, Castilla, Navarra, Aragón, Portugal) fueron avanzando hacia el sur durante siglos: es la Reconquista, que termina con la toma de Granada en 1492. En la Baja Edad Media crecieron las ciudades, el comercio y aparecieron las primeras universidades.',
      ],
      en: [
        'The Middle Ages is the period from the fall of the Western Roman Empire, in 476, to 1492, when the Catholic Monarchs conquered Granada and Columbus reached America. It lasted almost a thousand years and is usually split into the Early Middle Ages (up to the 10th century) and the Late Middle Ages (11th to 15th centuries).',
        'Society was feudal: the king granted land (fiefs) to nobles in exchange for loyalty and military help, and peasants worked that land in exchange for protection. It was a society of estates, divided into nobility, clergy and peasantry, and almost nobody moved from one to another. The Church was extremely powerful: it kept learning alive in monasteries and shaped everyday life.',
        'In the Iberian Peninsula, in 711 Muslims crossed the strait and founded Al-Andalus, which became the richest and most learned territory in Western Europe, with Córdoba as its great capital. From the north, the Christian kingdoms (Asturias, León, Castile, Navarre, Aragon, Portugal) pushed south for centuries: this is the Reconquista, which ended with the taking of Granada in 1492. In the Late Middle Ages towns and trade grew and the first universities appeared.',
      ],
      ca: [
        'L\'Edat Mitjana és el període que va des de la caiguda de l\'Imperi romà d\'Occident, l\'any 476, fins al 1492, quan els Reis Catòlics conquereixen Granada i Colom arriba a Amèrica. Dura gairebé mil anys i se sol dividir en Alta Edat Mitjana (fins al segle X) i Baixa Edat Mitjana (segles XI a XV).',
        'La societat era feudal: el rei cedia terres (feus) als nobles a canvi de fidelitat i ajuda militar, i els camperols treballaven aquestes terres a canvi de protecció. Era una societat estamental, dividida en noblesa, clergat i pagesia, en què gairebé ningú canviava de grup. L\'Església tenia un poder enorme: guardava la cultura als monestirs i marcava la vida diària.',
        'A la península Ibèrica, l\'any 711 els musulmans van creuar l\'estret i van fundar Al-Àndalus, que va arribar a ser el territori més ric i culte de l\'Europa occidental, amb Còrdova com a gran capital. Des del nord, els regnes cristians (Astúries, Lleó, Castella, Navarra, Aragó, Portugal) van anar avançant cap al sud durant segles: és la Reconquesta, que acaba amb la presa de Granada el 1492. A la Baixa Edat Mitjana van créixer les ciutats i el comerç i van aparèixer les primeres universitats.',
      ],
    },
    puntosClave: {
      es: [
        'La Edad Media va del año 476 (caída de Roma) a 1492.',
        'Se divide en Alta Edad Media y Baja Edad Media.',
        'Feudalismo: el rey cede feudos a los nobles a cambio de fidelidad.',
        'Sociedad estamental: nobleza, clero y campesinado.',
        'La Iglesia conservaba la cultura en los monasterios.',
        'En 711 los musulmanes fundan Al-Ándalus; Córdoba es su gran capital.',
        'La Reconquista termina con la toma de Granada en 1492.',
        'En la Baja Edad Media crecen las ciudades y nacen las universidades.',
      ],
      en: [
        'The Middle Ages run from 476 (fall of Rome) to 1492.',
        'They are split into the Early and the Late Middle Ages.',
        'Feudalism: the king grants fiefs to nobles in exchange for loyalty.',
        'A society of estates: nobility, clergy and peasantry.',
        'The Church kept learning alive in monasteries.',
        'In 711 Muslims found Al-Andalus; Córdoba is its great capital.',
        'The Reconquista ends with the taking of Granada in 1492.',
        'In the Late Middle Ages towns grow and universities are born.',
      ],
      ca: [
        'L\'Edat Mitjana va de l\'any 476 (caiguda de Roma) al 1492.',
        'Es divideix en Alta Edat Mitjana i Baixa Edat Mitjana.',
        'Feudalisme: el rei cedeix feus als nobles a canvi de fidelitat.',
        'Societat estamental: noblesa, clergat i pagesia.',
        'L\'Església conservava la cultura als monestirs.',
        'El 711 els musulmans funden Al-Àndalus; Còrdova és la gran capital.',
        'La Reconquesta acaba amb la presa de Granada el 1492.',
        'A la Baixa Edat Mitjana creixen les ciutats i neixen les universitats.',
      ],
    },
  },
  'edad-moderna': {
    metaTitle: {
      es: 'La Edad Moderna — resumen y ejercicios (1492–1789)',
      en: 'The Early Modern Age — summary and practice questions (1492–1789)',
      ca: 'L\'Edat Moderna — resum i exercicis (1492–1789)',
    },
    metaDesc: {
      es: 'La Edad Moderna resumida: Reyes Católicos, descubrimiento de América, los Austrias, Renacimiento, Reforma protestante, absolutismo e Ilustración. Con test explicado.',
      en: 'The Early Modern Age summarised: the Catholic Monarchs, the discovery of America, the Habsburgs, the Renaissance, the Reformation, absolutism and the Enlightenment.',
      ca: 'L\'Edat Moderna resumida: Reis Catòlics, descobriment d\'Amèrica, els Àustries, Renaixement, Reforma protestant, absolutisme i Il·lustració. Amb test explicat.',
    },
    resumen: {
      es: [
        'La Edad Moderna empieza en 1492 y termina en 1789, con la Revolución Francesa. En 1492 los Reyes Católicos, Isabel de Castilla y Fernando de Aragón, conquistan Granada y financian el viaje de Cristóbal Colón, que llega a América. Empieza así una época de grandes descubrimientos geográficos y de imperios que se extienden por varios continentes.',
        'En el siglo XVI la monarquía hispánica de los Austrias, con Carlos I y Felipe II, gobierna un imperio enorme en Europa y América. Al mismo tiempo, el Renacimiento recupera el interés por la cultura grecolatina y pone al ser humano en el centro (humanismo), y la imprenta de Gutenberg permite difundir libros como nunca. En 1517 Lutero inicia la Reforma protestante, que divide a los cristianos de Europa; la Iglesia católica responde con la Contrarreforma.',
        'Los siglos XVII y XVIII son los del absolutismo: el rey concentra todo el poder y dice gobernar por voluntad de Dios, como Luis XIV de Francia. En España, en 1700 los Borbones sustituyen a los Austrias tras la Guerra de Sucesión. En el siglo XVIII aparece la Ilustración, un movimiento que defiende la razón, la ciencia y la crítica al poder absoluto, y cuyas ideas preparan la Revolución Francesa.',
      ],
      en: [
        'The Early Modern Age begins in 1492 and ends in 1789, with the French Revolution. In 1492 the Catholic Monarchs, Isabella of Castile and Ferdinand of Aragon, conquer Granada and fund the voyage of Christopher Columbus, who reaches America. This opens an age of great geographical discoveries and of empires spanning several continents.',
        'In the 16th century the Spanish Habsburg monarchy, under Charles I and Philip II, rules a huge empire in Europe and America. At the same time, the Renaissance revives interest in Greek and Roman culture and puts human beings at the centre (humanism), and Gutenberg\'s printing press spreads books as never before. In 1517 Luther starts the Protestant Reformation, which splits Europe\'s Christians; the Catholic Church responds with the Counter-Reformation.',
        'The 17th and 18th centuries are the age of absolutism: the king holds all power and claims to rule by the will of God, like Louis XIV of France. In Spain, in 1700 the Bourbons replace the Habsburgs after the War of the Spanish Succession. In the 18th century the Enlightenment appears, a movement that defends reason, science and criticism of absolute power, and whose ideas pave the way for the French Revolution.',
      ],
      ca: [
        'L\'Edat Moderna comença el 1492 i acaba el 1789, amb la Revolució Francesa. El 1492 els Reis Catòlics, Isabel de Castella i Ferran d\'Aragó, conquereixen Granada i financen el viatge de Cristòfor Colom, que arriba a Amèrica. Comença així una època de grans descobriments geogràfics i d\'imperis que s\'estenen per diversos continents.',
        'Al segle XVI la monarquia hispànica dels Àustries, amb Carles I i Felip II, governa un imperi enorme a Europa i Amèrica. Alhora, el Renaixement recupera l\'interès per la cultura grecollatina i posa l\'ésser humà al centre (humanisme), i la impremta de Gutenberg permet difondre llibres com mai. El 1517 Luter inicia la Reforma protestant, que divideix els cristians d\'Europa; l\'Església catòlica respon amb la Contrareforma.',
        'Els segles XVII i XVIII són els de l\'absolutisme: el rei concentra tot el poder i diu governar per voluntat de Déu, com Lluís XIV de França. A Espanya, el 1700 els Borbons substitueixen els Àustries després de la Guerra de Successió. Al segle XVIII apareix la Il·lustració, un moviment que defensa la raó, la ciència i la crítica al poder absolut, i les idees del qual preparen la Revolució Francesa.',
      ],
    },
    puntosClave: {
      es: [
        'La Edad Moderna va de 1492 a 1789.',
        '1492: toma de Granada y llegada de Colón a América.',
        'Los Austrias (Carlos I, Felipe II) gobiernan un gran imperio.',
        'El Renacimiento y el humanismo ponen al ser humano en el centro.',
        'La imprenta de Gutenberg difunde los libros.',
        '1517: Lutero inicia la Reforma protestante; llega la Contrarreforma.',
        'Absolutismo: el rey concentra todo el poder.',
        'La Ilustración defiende la razón y prepara la Revolución Francesa.',
      ],
      en: [
        'The Early Modern Age runs from 1492 to 1789.',
        '1492: Granada is taken and Columbus reaches America.',
        'The Habsburgs (Charles I, Philip II) rule a huge empire.',
        'The Renaissance and humanism put human beings at the centre.',
        'Gutenberg\'s printing press spreads books.',
        '1517: Luther starts the Reformation; the Counter-Reformation follows.',
        'Absolutism: the king holds all power.',
        'The Enlightenment defends reason and paves the way for the French Revolution.',
      ],
      ca: [
        'L\'Edat Moderna va del 1492 al 1789.',
        '1492: presa de Granada i arribada de Colom a Amèrica.',
        'Els Àustries (Carles I, Felip II) governen un gran imperi.',
        'El Renaixement i l\'humanisme posen l\'ésser humà al centre.',
        'La impremta de Gutenberg difon els llibres.',
        '1517: Luter inicia la Reforma protestant; arriba la Contrareforma.',
        'Absolutisme: el rei concentra tot el poder.',
        'La Il·lustració defensa la raó i prepara la Revolució Francesa.',
      ],
    },
  },
  'revolucion-francesa': {
    metaTitle: {
      es: 'La Revolución Francesa y Napoleón — resumen y ejercicios',
      en: 'The French Revolution and Napoleon — summary and practice questions',
      ca: 'La Revolució Francesa i Napoleó — resum i exercicis',
    },
    metaDesc: {
      es: 'La Revolución Francesa (1789–1799) y Napoleón (hasta 1815): causas, toma de la Bastilla, Derechos del Hombre, el Terror y el Imperio. Resumen y test con explicación.',
      en: 'The French Revolution (1789–1799) and Napoleon (to 1815): causes, the storming of the Bastille, the Rights of Man, the Terror and the Empire. Summary and explained test.',
      ca: 'La Revolució Francesa (1789–1799) i Napoleó (fins al 1815): causes, presa de la Bastilla, Drets de l\'Home, el Terror i l\'Imperi. Resum i test amb explicació.',
    },
    resumen: {
      es: [
        'A finales del siglo XVIII Francia era una monarquía absoluta con una sociedad estamental: la nobleza y el clero tenían privilegios y casi no pagaban impuestos, mientras el tercer estado (burguesía y campesinos) cargaba con todo. Con el Estado en bancarrota y el pan muy caro, Luis XVI convocó los Estados Generales en 1789. El tercer estado se proclamó Asamblea Nacional y el 14 de julio de 1789 el pueblo de París tomó la Bastilla, una prisión símbolo del poder del rey.',
        'La Asamblea abolió los privilegios feudales y aprobó la Declaración de los Derechos del Hombre y del Ciudadano: todos nacen libres e iguales en derechos. En 1791 se aprobó una Constitución que limitaba el poder del rey. Pero la revolución se radicalizó: en 1792 se proclamó la República, en 1793 Luis XVI fue guillotinado y los jacobinos de Robespierre impusieron el Terror, con miles de ejecuciones, hasta su caída en 1794.',
        'En 1799 el general Napoleón Bonaparte dio un golpe de Estado y en 1804 se coronó emperador. Conquistó buena parte de Europa y extendió por ella ideas de la revolución, como el Código Civil, pero también provocó guerras como la Guerra de la Independencia española (1808–1814). Fue derrotado definitivamente en Waterloo en 1815. La Revolución Francesa marca el inicio de la Edad Contemporánea.',
      ],
      en: [
        'At the end of the 18th century France was an absolute monarchy with a society of estates: the nobility and the clergy had privileges and paid almost no taxes, while the third estate (bourgeoisie and peasants) bore the whole burden. With the state bankrupt and bread very expensive, Louis XVI summoned the Estates-General in 1789. The third estate declared itself the National Assembly and on 14 July 1789 the people of Paris stormed the Bastille, a prison that symbolised royal power.',
        'The Assembly abolished feudal privileges and passed the Declaration of the Rights of Man and of the Citizen: all are born free and equal in rights. In 1791 a Constitution limiting the king\'s power was passed. But the revolution became more radical: in 1792 the Republic was proclaimed, in 1793 Louis XVI was guillotined and Robespierre\'s Jacobins imposed the Terror, with thousands of executions, until their fall in 1794.',
        'In 1799 General Napoleon Bonaparte staged a coup and in 1804 crowned himself emperor. He conquered much of Europe and spread ideas from the revolution across it, such as the Civil Code, but he also caused wars like the Spanish War of Independence (1808–1814). He was finally defeated at Waterloo in 1815. The French Revolution marks the start of the Contemporary Age.',
      ],
      ca: [
        'A finals del segle XVIII França era una monarquia absoluta amb una societat estamental: la noblesa i el clergat tenien privilegis i gairebé no pagaven impostos, mentre que el tercer estat (burgesia i pagesos) ho carregava tot. Amb l\'Estat en fallida i el pa molt car, Lluís XVI va convocar els Estats Generals el 1789. El tercer estat es va proclamar Assemblea Nacional i el 14 de juliol de 1789 el poble de París va prendre la Bastilla, una presó símbol del poder del rei.',
        'L\'Assemblea va abolir els privilegis feudals i va aprovar la Declaració dels Drets de l\'Home i del Ciutadà: tothom neix lliure i igual en drets. El 1791 es va aprovar una Constitució que limitava el poder del rei. Però la revolució es va radicalitzar: el 1792 es va proclamar la República, el 1793 Lluís XVI va ser guillotinat i els jacobins de Robespierre van imposar el Terror, amb milers d\'execucions, fins a la seva caiguda el 1794.',
        'El 1799 el general Napoleó Bonaparte va fer un cop d\'Estat i el 1804 es va coronar emperador. Va conquerir bona part d\'Europa i hi va estendre idees de la revolució, com el Codi Civil, però també va provocar guerres com la Guerra del Francès (1808–1814). Va ser derrotat definitivament a Waterloo el 1815. La Revolució Francesa marca l\'inici de l\'Edat Contemporània.',
      ],
    },
    puntosClave: {
      es: [
        'Causas: privilegios de nobleza y clero, bancarrota y hambre.',
        '1789: Estados Generales y Asamblea Nacional.',
        '14 de julio de 1789: toma de la Bastilla.',
        'Declaración de los Derechos del Hombre y del Ciudadano.',
        '1792: República; 1793: Luis XVI es guillotinado.',
        'El Terror de Robespierre termina en 1794.',
        'Napoleón: golpe de Estado en 1799, emperador en 1804.',
        'Waterloo (1815); empieza la Edad Contemporánea.',
      ],
      en: [
        'Causes: privileges of nobility and clergy, bankruptcy and hunger.',
        '1789: Estates-General and National Assembly.',
        '14 July 1789: the storming of the Bastille.',
        'The Declaration of the Rights of Man and of the Citizen.',
        '1792: Republic; 1793: Louis XVI is guillotined.',
        'Robespierre\'s Terror ends in 1794.',
        'Napoleon: coup in 1799, emperor in 1804.',
        'Waterloo (1815); the Contemporary Age begins.',
      ],
      ca: [
        'Causes: privilegis de noblesa i clergat, fallida i fam.',
        '1789: Estats Generals i Assemblea Nacional.',
        '14 de juliol de 1789: presa de la Bastilla.',
        'Declaració dels Drets de l\'Home i del Ciutadà.',
        '1792: República; 1793: Lluís XVI és guillotinat.',
        'El Terror de Robespierre acaba el 1794.',
        'Napoleó: cop d\'Estat el 1799, emperador el 1804.',
        'Waterloo (1815); comença l\'Edat Contemporània.',
      ],
    },
  },
  'revolucion-industrial': {
    metaTitle: {
      es: 'La Revolución Industrial — resumen y ejercicios',
      en: 'The Industrial Revolution — summary and practice questions',
      ca: 'La Revolució Industrial — resum i exercicis',
    },
    metaDesc: {
      es: 'La Revolución Industrial resumida: máquina de vapor, fábricas, ferrocarril, éxodo rural, burguesía y proletariado y el movimiento obrero. Con test explicado.',
      en: 'The Industrial Revolution summarised: the steam engine, factories, railways, rural exodus, bourgeoisie and working class, and the labour movement. With an explained test.',
      ca: 'La Revolució Industrial resumida: màquina de vapor, fàbriques, ferrocarril, èxode rural, burgesia i proletariat i el moviment obrer. Amb test explicat.',
    },
    resumen: {
      es: [
        'La Revolución Industrial fue el gran cambio en la forma de producir que empezó en Gran Bretaña a mediados del siglo XVIII y se extendió por Europa y Estados Unidos en el siglo XIX. Se pasó del trabajo manual en talleres y en el campo a la producción en fábricas con máquinas. La invención clave fue la máquina de vapor, perfeccionada por James Watt, que funcionaba con carbón.',
        'Los primeros sectores en transformarse fueron el textil (el algodón) y la siderurgia (el hierro). El ferrocarril y el barco de vapor abarataron el transporte y unieron mercados lejanos. Al mismo tiempo, una revolución agrícola produjo más alimentos con menos trabajadores, y mucha gente emigró del campo a las ciudades para trabajar en las fábricas: es el éxodo rural. Las ciudades crecieron muy deprisa y sin planificación.',
        'Nació una nueva sociedad de clases: la burguesía, dueña de las fábricas y del capital, y el proletariado, los obreros que solo tenían su trabajo. Las condiciones eran durísimas: jornadas de 12 a 16 horas, trabajo infantil, salarios bajos y viviendas insalubres. Como respuesta surgió el movimiento obrero: primero el ludismo (romper máquinas), luego los sindicatos y las ideologías como el socialismo de Marx y el anarquismo, que lucharon por mejores condiciones.',
      ],
      en: [
        'The Industrial Revolution was the great change in the way things were produced that began in Great Britain in the mid-18th century and spread across Europe and the United States in the 19th. Work moved from hand labour in workshops and fields to production in factories with machines. The key invention was the steam engine, perfected by James Watt, which ran on coal.',
        'The first sectors to change were textiles (cotton) and iron-making. Railways and steamships made transport cheaper and linked distant markets. At the same time, an agricultural revolution produced more food with fewer workers, and many people moved from the countryside to the cities to work in factories: the rural exodus. Cities grew very fast and without planning.',
        'A new class society was born: the bourgeoisie, who owned the factories and the capital, and the proletariat, the workers who had only their labour. Conditions were very harsh: 12- to 16-hour days, child labour, low wages and unhealthy housing. In response the labour movement arose: first Luddism (smashing machines), then trade unions and ideologies such as Marx\'s socialism and anarchism, which fought for better conditions.',
      ],
      ca: [
        'La Revolució Industrial va ser el gran canvi en la manera de produir que va començar a la Gran Bretanya a mitjan segle XVIII i es va estendre per Europa i els Estats Units al segle XIX. Es va passar del treball manual en tallers i al camp a la producció en fàbriques amb màquines. L\'invent clau va ser la màquina de vapor, perfeccionada per James Watt, que funcionava amb carbó.',
        'Els primers sectors a transformar-se van ser el tèxtil (el cotó) i la siderúrgia (el ferro). El ferrocarril i el vaixell de vapor van abaratir el transport i van unir mercats llunyans. Alhora, una revolució agrícola va produir més aliments amb menys treballadors, i molta gent va emigrar del camp a les ciutats per treballar a les fàbriques: és l\'èxode rural. Les ciutats van créixer molt de pressa i sense planificació.',
        'Va néixer una nova societat de classes: la burgesia, propietària de les fàbriques i del capital, i el proletariat, els obrers que només tenien el seu treball. Les condicions eren duríssimes: jornades de 12 a 16 hores, treball infantil, salaris baixos i habitatges insalubres. Com a resposta va sorgir el moviment obrer: primer el luddisme (trencar màquines), després els sindicats i ideologies com el socialisme de Marx i l\'anarquisme, que van lluitar per millors condicions.',
      ],
    },
    puntosClave: {
      es: [
        'Empieza en Gran Bretaña a mediados del siglo XVIII.',
        'Se pasa del taller y el campo a la fábrica con máquinas.',
        'Invento clave: la máquina de vapor (James Watt), movida con carbón.',
        'Primeros sectores: textil (algodón) y siderurgia (hierro).',
        'El ferrocarril y el barco de vapor abaratan el transporte.',
        'Éxodo rural: del campo a ciudades que crecen sin planificación.',
        'Nueva sociedad de clases: burguesía y proletariado.',
        'Movimiento obrero: ludismo, sindicatos, socialismo y anarquismo.',
      ],
      en: [
        'It begins in Great Britain in the mid-18th century.',
        'Work moves from workshops and fields to factories with machines.',
        'Key invention: the coal-powered steam engine (James Watt).',
        'First sectors: textiles (cotton) and iron-making.',
        'Railways and steamships make transport cheaper.',
        'Rural exodus: from the countryside to fast-growing, unplanned cities.',
        'A new class society: bourgeoisie and proletariat.',
        'Labour movement: Luddism, trade unions, socialism and anarchism.',
      ],
      ca: [
        'Comença a la Gran Bretanya a mitjan segle XVIII.',
        'Es passa del taller i el camp a la fàbrica amb màquines.',
        'Invent clau: la màquina de vapor (James Watt), moguda amb carbó.',
        'Primers sectors: tèxtil (cotó) i siderúrgia (ferro).',
        'El ferrocarril i el vaixell de vapor abarateixen el transport.',
        'Èxode rural: del camp a ciutats que creixen sense planificació.',
        'Nova societat de classes: burgesia i proletariat.',
        'Moviment obrer: luddisme, sindicats, socialisme i anarquisme.',
      ],
    },
  },
  'primera-guerra-mundial': {
    metaTitle: {
      es: 'La Primera Guerra Mundial — resumen y ejercicios (1914–1918)',
      en: 'The First World War — summary and practice questions (1914–1918)',
      ca: 'La Primera Guerra Mundial — resum i exercicis (1914–1918)',
    },
    metaDesc: {
      es: 'La Primera Guerra Mundial resumida: causas, el atentado de Sarajevo, los dos bandos, la guerra de trincheras y el Tratado de Versalles. Con test explicado.',
      en: 'The First World War summarised: causes, the Sarajevo assassination, the two sides, trench warfare and the Treaty of Versailles. With an explained test.',
      ca: 'La Primera Guerra Mundial resumida: causes, l\'atemptat de Sarajevo, els dos bàndols, la guerra de trinxeres i el Tractat de Versalles. Amb test explicat.',
    },
    resumen: {
      es: [
        'La Primera Guerra Mundial, o Gran Guerra, enfrentó a las grandes potencias de 1914 a 1918. Sus causas venían de lejos: la rivalidad entre imperios por las colonias y el comercio, el nacionalismo, la carrera de armamentos y un sistema de alianzas que dividía Europa en dos bloques. La chispa fue el asesinato del archiduque Francisco Fernando, heredero de Austria-Hungría, en Sarajevo, el 28 de junio de 1914.',
        'Lucharon dos bandos: la Triple Entente (Francia, Reino Unido y Rusia, a la que se unieron Italia en 1915 y Estados Unidos en 1917) y los Imperios Centrales (Alemania, Austria-Hungría y el Imperio otomano). Se esperaba una guerra corta, pero en el frente occidental se convirtió en una guerra de trincheras, casi inmóvil, con batallas enormes como Verdún. Se usaron armas nuevas: ametralladoras, gases tóxicos, tanques, aviones y submarinos.',
        'En 1917 Rusia abandonó la guerra tras su revolución, y la entrada de Estados Unidos inclinó la balanza. Alemania firmó el armisticio el 11 de noviembre de 1918. Murieron unos diez millones de soldados. El Tratado de Versalles (1919) culpó a Alemania, le quitó territorios y la obligó a pagar enormes reparaciones; desaparecieron los imperios austrohúngaro, otomano y ruso, y se creó la Sociedad de Naciones. Las duras condiciones de la paz sembraron el descontento que llevaría a la Segunda Guerra Mundial.',
      ],
      en: [
        'The First World War, or Great War, pitted the great powers against each other from 1914 to 1918. Its causes ran deep: rivalry between empires over colonies and trade, nationalism, the arms race and a system of alliances that split Europe into two blocs. The spark was the assassination of Archduke Franz Ferdinand, heir to Austria-Hungary, in Sarajevo on 28 June 1914.',
        'Two sides fought: the Triple Entente (France, the United Kingdom and Russia, joined by Italy in 1915 and the United States in 1917) and the Central Powers (Germany, Austria-Hungary and the Ottoman Empire). A short war was expected, but on the Western Front it turned into an almost static trench war, with huge battles such as Verdun. New weapons were used: machine guns, poison gas, tanks, aircraft and submarines.',
        'In 1917 Russia left the war after its revolution, and the entry of the United States tipped the balance. Germany signed the armistice on 11 November 1918. Around ten million soldiers died. The Treaty of Versailles (1919) blamed Germany, took territory from it and forced it to pay huge reparations; the Austro-Hungarian, Ottoman and Russian empires disappeared, and the League of Nations was created. The harsh peace terms sowed the resentment that would lead to the Second World War.',
      ],
      ca: [
        'La Primera Guerra Mundial, o Gran Guerra, va enfrontar les grans potències del 1914 al 1918. Les causes venien de lluny: la rivalitat entre imperis per les colònies i el comerç, el nacionalisme, la cursa d\'armaments i un sistema d\'aliances que dividia Europa en dos blocs. L\'espurna va ser l\'assassinat de l\'arxiduc Francesc Ferran, hereu d\'Àustria-Hongria, a Sarajevo, el 28 de juny de 1914.',
        'Hi van lluitar dos bàndols: la Triple Entesa (França, el Regne Unit i Rússia, a la qual es van unir Itàlia el 1915 i els Estats Units el 1917) i els Imperis Centrals (Alemanya, Àustria-Hongria i l\'Imperi otomà). S\'esperava una guerra curta, però al front occidental es va convertir en una guerra de trinxeres, gairebé immòbil, amb batalles enormes com Verdun. Es van fer servir armes noves: metralladores, gasos tòxics, tancs, avions i submarins.',
        'El 1917 Rússia va abandonar la guerra després de la seva revolució, i l\'entrada dels Estats Units va decantar la balança. Alemanya va signar l\'armistici l\'11 de novembre de 1918. Van morir uns deu milions de soldats. El Tractat de Versalles (1919) va culpar Alemanya, li va treure territoris i la va obligar a pagar reparacions enormes; van desaparèixer els imperis austrohongarès, otomà i rus, i es va crear la Societat de Nacions. Les dures condicions de la pau van sembrar el descontentament que portaria a la Segona Guerra Mundial.',
      ],
    },
    puntosClave: {
      es: [
        'Duró de 1914 a 1918; también se llama la Gran Guerra.',
        'Causas: imperialismo, nacionalismo, carrera de armamentos y alianzas.',
        'Chispa: asesinato de Francisco Fernando en Sarajevo (1914).',
        'Triple Entente contra Imperios Centrales.',
        'Guerra de trincheras en el frente occidental (Verdún).',
        'Armas nuevas: ametralladoras, gases, tanques, aviones y submarinos.',
        '1917: sale Rusia y entra Estados Unidos.',
        'Tratado de Versalles (1919): Alemania culpable y obligada a pagar.',
      ],
      en: [
        'It lasted from 1914 to 1918; it is also called the Great War.',
        'Causes: imperialism, nationalism, the arms race and alliances.',
        'Spark: the assassination of Franz Ferdinand in Sarajevo (1914).',
        'The Triple Entente against the Central Powers.',
        'Trench warfare on the Western Front (Verdun).',
        'New weapons: machine guns, gas, tanks, aircraft and submarines.',
        '1917: Russia leaves and the United States joins.',
        'Treaty of Versailles (1919): Germany blamed and made to pay.',
      ],
      ca: [
        'Va durar del 1914 al 1918; també es diu la Gran Guerra.',
        'Causes: imperialisme, nacionalisme, cursa d\'armaments i aliances.',
        'Espurna: assassinat de Francesc Ferran a Sarajevo (1914).',
        'Triple Entesa contra Imperis Centrals.',
        'Guerra de trinxeres al front occidental (Verdun).',
        'Armes noves: metralladores, gasos, tancs, avions i submarins.',
        '1917: surt Rússia i entren els Estats Units.',
        'Tractat de Versalles (1919): Alemanya culpable i obligada a pagar.',
      ],
    },
  },
  'guerra-fria': {
    metaTitle: {
      es: 'La Guerra Fría — resumen y ejercicios (1947–1991)',
      en: 'The Cold War — summary and practice questions (1947–1991)',
      ca: 'La Guerra Freda — resum i exercicis (1947–1991)',
    },
    metaDesc: {
      es: 'La Guerra Fría resumida: Estados Unidos contra la URSS, el telón de acero, la OTAN y el Pacto de Varsovia, el Muro de Berlín, Cuba y el fin de la URSS. Con test explicado.',
      en: 'The Cold War summarised: the United States versus the USSR, the Iron Curtain, NATO and the Warsaw Pact, the Berlin Wall, Cuba and the end of the USSR. With an explained test.',
      ca: 'La Guerra Freda resumida: els Estats Units contra l\'URSS, el teló d\'acer, l\'OTAN i el Pacte de Varsòvia, el Mur de Berlín, Cuba i la fi de l\'URSS. Amb test explicat.',
    },
    resumen: {
      es: [
        'La Guerra Fría fue el enfrentamiento entre Estados Unidos y la Unión Soviética (URSS) tras la Segunda Guerra Mundial, desde 1947 hasta 1991. Se llama «fría» porque las dos superpotencias nunca lucharon directamente entre sí: tenían armas nucleares y una guerra abierta habría sido una catástrofe. Se enfrentaron por la economía, la propaganda, la carrera espacial y en guerras de otros países.',
        'Eran dos modelos opuestos: el bloque occidental, capitalista y con democracias liberales, liderado por Estados Unidos, y el bloque oriental, comunista y con partido único, liderado por la URSS. Europa quedó partida por el «telón de acero». Cada bloque formó su alianza militar: la OTAN (1949) y el Pacto de Varsovia (1955). Alemania quedó dividida en dos, y en 1961 se levantó el Muro de Berlín para impedir que los berlineses del Este huyeran al Oeste.',
        'Hubo momentos de máxima tensión, como la crisis de los misiles de Cuba (1962), cuando el mundo estuvo al borde de la guerra nuclear, y conflictos indirectos como las guerras de Corea y Vietnam. En la carrera espacial, la URSS lanzó el primer satélite (Sputnik, 1957) y Estados Unidos llevó al primer hombre a la Luna (1969). En los años ochenta, las reformas de Gorbachov abrieron la URSS; en 1989 cayó el Muro de Berlín y en 1991 la Unión Soviética se disolvió, poniendo fin a la Guerra Fría.',
      ],
      en: [
        'The Cold War was the confrontation between the United States and the Soviet Union (USSR) after the Second World War, from 1947 to 1991. It is called "cold" because the two superpowers never fought each other directly: both had nuclear weapons and an open war would have been a catastrophe. They clashed through the economy, propaganda, the space race and wars in other countries.',
        'They were two opposing models: the Western bloc, capitalist and with liberal democracies, led by the United States, and the Eastern bloc, communist and one-party, led by the USSR. Europe was split by the "Iron Curtain". Each bloc formed its military alliance: NATO (1949) and the Warsaw Pact (1955). Germany was divided in two, and in 1961 the Berlin Wall was built to stop East Berliners fleeing to the West.',
        'There were moments of extreme tension, such as the Cuban Missile Crisis (1962), when the world was on the brink of nuclear war, and indirect conflicts such as the Korean and Vietnam wars. In the space race, the USSR launched the first satellite (Sputnik, 1957) and the United States put the first man on the Moon (1969). In the 1980s Gorbachev\'s reforms opened up the USSR; in 1989 the Berlin Wall fell and in 1991 the Soviet Union was dissolved, ending the Cold War.',
      ],
      ca: [
        'La Guerra Freda va ser l\'enfrontament entre els Estats Units i la Unió Soviètica (URSS) després de la Segona Guerra Mundial, del 1947 al 1991. Es diu «freda» perquè les dues superpotències mai no van lluitar directament entre si: tenien armes nuclears i una guerra oberta hauria estat una catàstrofe. Es van enfrontar per l\'economia, la propaganda, la cursa espacial i en guerres d\'altres països.',
        'Eren dos models oposats: el bloc occidental, capitalista i amb democràcies liberals, liderat pels Estats Units, i el bloc oriental, comunista i de partit únic, liderat per l\'URSS. Europa va quedar partida pel «teló d\'acer». Cada bloc va formar la seva aliança militar: l\'OTAN (1949) i el Pacte de Varsòvia (1955). Alemanya va quedar dividida en dues, i el 1961 es va aixecar el Mur de Berlín per impedir que els berlinesos de l\'Est fugissin a l\'Oest.',
        'Hi va haver moments de màxima tensió, com la crisi dels míssils de Cuba (1962), quan el món va estar a punt de la guerra nuclear, i conflictes indirectes com les guerres de Corea i el Vietnam. A la cursa espacial, l\'URSS va llançar el primer satèl·lit (Sputnik, 1957) i els Estats Units van portar el primer home a la Lluna (1969). Als anys vuitanta, les reformes de Gorbatxov van obrir l\'URSS; el 1989 va caure el Mur de Berlín i el 1991 la Unió Soviètica es va dissoldre, posant fi a la Guerra Freda.',
      ],
    },
    puntosClave: {
      es: [
        'Enfrentamiento entre EE. UU. y la URSS, de 1947 a 1991.',
        '«Fría»: las superpotencias nunca lucharon directamente.',
        'Capitalismo y democracia liberal frente a comunismo de partido único.',
        'El «telón de acero» dividió Europa en dos bloques.',
        'Alianzas militares: OTAN (1949) y Pacto de Varsovia (1955).',
        'Muro de Berlín: construido en 1961, cae en 1989.',
        'Crisis de los misiles de Cuba (1962): al borde de la guerra nuclear.',
        'Carrera espacial: Sputnik (1957) y la llegada a la Luna (1969).',
        'La URSS se disuelve en 1991 y termina la Guerra Fría.',
      ],
      en: [
        'A confrontation between the USA and the USSR, from 1947 to 1991.',
        '"Cold": the superpowers never fought each other directly.',
        'Capitalism and liberal democracy versus one-party communism.',
        'The "Iron Curtain" split Europe into two blocs.',
        'Military alliances: NATO (1949) and the Warsaw Pact (1955).',
        'The Berlin Wall: built in 1961, falls in 1989.',
        'Cuban Missile Crisis (1962): on the brink of nuclear war.',
        'Space race: Sputnik (1957) and the Moon landing (1969).',
        'The USSR dissolves in 1991 and the Cold War ends.',
      ],
      ca: [
        'Enfrontament entre els EUA i l\'URSS, del 1947 al 1991.',
        '«Freda»: les superpotències mai no van lluitar directament.',
        'Capitalisme i democràcia liberal davant comunisme de partit únic.',
        'El «teló d\'acer» va dividir Europa en dos blocs.',
        'Aliances militars: OTAN (1949) i Pacte de Varsòvia (1955).',
        'Mur de Berlín: construït el 1961, cau el 1989.',
        'Crisi dels míssils de Cuba (1962): a punt de la guerra nuclear.',
        'Cursa espacial: Sputnik (1957) i l\'arribada a la Lluna (1969).',
        'L\'URSS es dissol el 1991 i s\'acaba la Guerra Freda.',
      ],
    },
  },
  'franquismo': {
    metaTitle: {
      es: 'El Franquismo y la Transición — resumen y ejercicios',
      en: 'The Franco Era and the Transition — summary and practice questions',
      ca: 'El Franquisme i la Transició — resum i exercicis',
    },
    metaDesc: {
      es: 'La dictadura de Franco (1939–1975) y la Transición a la democracia: elecciones libres, partidos y la Constitución de 1978. Resumen y test con explicación.',
      en: 'Franco\'s dictatorship (1939–1975) and the Transition to democracy: free elections, parties and the 1978 Constitution. Summary and explained test.',
      ca: 'La dictadura de Franco (1939–1975) i la Transició a la democràcia: eleccions lliures, partits i la Constitució de 1978. Resum i test amb explicació.',
    },
    resumen: {
      es: [
        'El franquismo fue la dictadura que gobernó España desde el final de la Guerra Civil, en 1939, hasta la muerte de Francisco Franco, en 1975. Fue un régimen sin democracia: no había elecciones libres ni partidos políticos, y se perseguía a la oposición y a las lenguas y culturas distintas de la castellana.',
        'Tras la muerte de Franco llegó la Transición, el proceso por el que España pasó de la dictadura a la democracia de forma pacífica. Se legalizaron los partidos, se convocaron elecciones libres y, en 1978, se aprobó la Constitución, que sigue vigente y que organiza España como una monarquía parlamentaria.',
      ],
      en: [
        'The Franco era was the dictatorship that ruled Spain from the end of the Civil War, in 1939, until the death of Francisco Franco, in 1975. It was a regime without democracy: there were no free elections or political parties, and the opposition and any languages and cultures other than Castilian were persecuted.',
        'After Franco\'s death came the Transition, the process by which Spain moved from dictatorship to democracy peacefully. Parties were legalised, free elections were called and, in 1978, the Constitution was passed, which is still in force and organises Spain as a parliamentary monarchy.',
      ],
      ca: [
        'El franquisme va ser la dictadura que va governar Espanya des del final de la Guerra Civil, el 1939, fins a la mort de Francisco Franco, el 1975. Va ser un règim sense democràcia: no hi havia eleccions lliures ni partits polítics, i es perseguia l\'oposició i les llengües i cultures diferents de la castellana.',
        'Després de la mort de Franco va arribar la Transició, el procés pel qual Espanya va passar de la dictadura a la democràcia de manera pacífica. Es van legalitzar els partits, es van convocar eleccions lliures i, el 1978, es va aprovar la Constitució, que segueix vigent i que organitza Espanya com una monarquia parlamentària.',
      ],
    },
    puntosClave: {
      es: [
        'El franquismo fue la dictadura de Franco, de 1939 a 1975.',
        'No había elecciones libres ni partidos políticos.',
        'Se perseguía a la oposición y a las lenguas y culturas no castellanas.',
        'La Transición llevó de la dictadura a la democracia de forma pacífica.',
        'Se legalizaron los partidos y se convocaron elecciones libres.',
        'En 1978 se aprobó la Constitución, que sigue vigente.',
        'España quedó organizada como una monarquía parlamentaria.',
      ],
      en: [
        'The Franco era was Franco\'s dictatorship, from 1939 to 1975.',
        'There were no free elections or political parties.',
        'The opposition and non-Castilian languages and cultures were persecuted.',
        'The Transition led from dictatorship to democracy peacefully.',
        'Parties were legalised and free elections were called.',
        'In 1978 the Constitution was passed, still in force today.',
        'Spain was organised as a parliamentary monarchy.',
      ],
      ca: [
        'El franquisme va ser la dictadura de Franco, de 1939 a 1975.',
        'No hi havia eleccions lliures ni partits polítics.',
        'Es perseguia l\'oposició i les llengües i cultures no castellanes.',
        'La Transició va portar de la dictadura a la democràcia de manera pacífica.',
        'Es van legalitzar els partits i es van convocar eleccions lliures.',
        'El 1978 es va aprovar la Constitució, que segueix vigent.',
        'Espanya va quedar organitzada com una monarquia parlamentària.',
      ],
    },
  },

  'wwii': {
    metaTitle: {
      es: 'La Segunda Guerra Mundial (1939–1945) — resumen y ejercicios',
      en: 'World War II (1939–1945) — summary and practice questions',
      ca: 'La Segona Guerra Mundial (1939–1945) — resum i exercicis',
    },
    metaDesc: {
      es: 'Los bandos de la Segunda Guerra Mundial (Eje y Aliados), cómo empezó, el Holocausto, las bombas atómicas y la creación de la ONU. Resumen y test.',
      en: 'The sides of World War II (Axis and Allies), how it began, the Holocaust, the atomic bombs and the creation of the UN. Summary and test.',
      ca: 'Els bàndols de la Segona Guerra Mundial (Eix i Aliats), com va començar, l\'Holocaust, les bombes atòmiques i la creació de l\'ONU. Resum i test.',
    },
    resumen: {
      es: [
        'La Segunda Guerra Mundial (1939–1945) fue el conflicto más grande y mortífero de la historia. Enfrentó a dos bloques: las potencias del Eje —la Alemania nazi de Hitler, Italia y Japón— y los Aliados —Reino Unido, Francia, la Unión Soviética y Estados Unidos—. Empezó cuando Alemania invadió Polonia.',
        'Fue una guerra global, con frentes en Europa, África, Asia y el Pacífico. Dejó episodios terribles como el Holocausto, el asesinato de millones de judíos por los nazis, y terminó en 1945: primero con la rendición de Alemania y después con la de Japón, tras el lanzamiento de dos bombas atómicas sobre Hiroshima y Nagasaki. De ella nació la ONU, para intentar evitar otra guerra así.',
      ],
      en: [
        'World War II (1939–1945) was the largest and deadliest conflict in history. It pitted two blocs against each other: the Axis powers —Hitler\'s Nazi Germany, Italy and Japan— and the Allies —the United Kingdom, France, the Soviet Union and the United States—. It began when Germany invaded Poland.',
        'It was a global war, with fronts in Europe, Africa, Asia and the Pacific. It left terrible episodes such as the Holocaust, the murder of millions of Jews by the Nazis, and ended in 1945: first with Germany\'s surrender and then Japan\'s, after two atomic bombs were dropped on Hiroshima and Nagasaki. Out of it the UN was born, to try to prevent another war like it.',
      ],
      ca: [
        'La Segona Guerra Mundial (1939–1945) va ser el conflicte més gran i mortífer de la història. Va enfrontar dos blocs: les potències de l\'Eix —l\'Alemanya nazi de Hitler, Itàlia i el Japó— i els Aliats —el Regne Unit, França, la Unió Soviètica i els Estats Units—. Va començar quan Alemanya va envair Polònia.',
        'Va ser una guerra global, amb fronts a Europa, Àfrica, Àsia i el Pacífic. Va deixar episodis terribles com l\'Holocaust, l\'assassinat de milions de jueus pels nazis, i va acabar el 1945: primer amb la rendició d\'Alemanya i després la del Japó, després del llançament de dues bombes atòmiques sobre Hiroshima i Nagasaki. D\'ella va néixer l\'ONU, per intentar evitar una altra guerra així.',
      ],
    },
    puntosClave: {
      es: [
        'La Segunda Guerra Mundial duró de 1939 a 1945.',
        'Dos bloques: el Eje (Alemania, Italia, Japón) y los Aliados.',
        'Empezó con la invasión alemana de Polonia.',
        'El Holocausto: el asesinato de millones de judíos por los nazis.',
        'Fue una guerra global, con frentes en varios continentes.',
        'Terminó con las bombas atómicas sobre Hiroshima y Nagasaki (1945).',
        'Tras la guerra se creó la ONU.',
      ],
      en: [
        'World War II lasted from 1939 to 1945.',
        'Two blocs: the Axis (Germany, Italy, Japan) and the Allies.',
        'It began with the German invasion of Poland.',
        'The Holocaust: the murder of millions of Jews by the Nazis.',
        'It was a global war, with fronts on several continents.',
        'It ended with the atomic bombs on Hiroshima and Nagasaki (1945).',
        'After the war the UN was created.',
      ],
      ca: [
        'La Segona Guerra Mundial va durar de 1939 a 1945.',
        'Dos blocs: l\'Eix (Alemanya, Itàlia, Japó) i els Aliats.',
        'Va començar amb la invasió alemanya de Polònia.',
        'L\'Holocaust: l\'assassinat de milions de jueus pels nazis.',
        'Va ser una guerra global, amb fronts a diversos continents.',
        'Va acabar amb les bombes atòmiques sobre Hiroshima i Nagasaki (1945).',
        'Després de la guerra es va crear l\'ONU.',
      ],
    },
  },

  'usa': {
    metaTitle: {
      es: 'La Independencia de Estados Unidos (1776) — resumen y ejercicios',
      en: 'The Independence of the United States (1776) — a summary',
      ca: 'La Independència dels Estats Units (1776) — resum i exercicis',
    },
    metaDesc: {
      es: 'Por qué las trece colonias se independizaron de Gran Bretaña, la Declaración de 1776, la guerra y la primera constitución moderna. Resumen y test.',
      en: 'Why the thirteen colonies became independent from Great Britain, the 1776 Declaration, the war and the first modern constitution. Summary and test.',
      ca: 'Per què les tretze colònies es van independitzar de Gran Bretanya, la Declaració de 1776, la guerra i la primera constitució moderna. Resum i test.',
    },
    resumen: {
      es: [
        'La Independencia de los Estados Unidos fue el proceso por el que trece colonias británicas de Norteamérica se separaron de Gran Bretaña y formaron un país nuevo. Los colonos estaban descontentos porque debían pagar impuestos a Gran Bretaña sin tener representación en su Parlamento: "no hay impuestos sin representación".',
        'En 1776 firmaron la Declaración de Independencia, que proclamaba que todos los hombres nacen iguales y con derechos. Siguió una guerra contra Gran Bretaña, que ganaron con ayuda de Francia. En 1787 aprobaron su Constitución, la primera constitución escrita moderna, con la separación de poderes. George Washington fue su primer presidente.',
      ],
      en: [
        'The Independence of the United States was the process by which thirteen British colonies in North America broke away from Great Britain and formed a new country. The colonists were unhappy because they had to pay taxes to Great Britain without having representation in its Parliament: "no taxation without representation".',
        'In 1776 they signed the Declaration of Independence, which proclaimed that all men are born equal and with rights. A war against Great Britain followed, which they won with France\'s help. In 1787 they passed their Constitution, the first modern written constitution, with the separation of powers. George Washington was their first president.',
      ],
      ca: [
        'La Independència dels Estats Units va ser el procés pel qual tretze colònies britàniques de Nord-amèrica es van separar de Gran Bretanya i van formar un país nou. Els colons estaven descontents perquè havien de pagar impostos a Gran Bretanya sense tenir representació al seu Parlament: "no hi ha impostos sense representació".',
        'El 1776 van signar la Declaració d\'Independència, que proclamava que tots els homes neixen iguals i amb drets. Va seguir una guerra contra Gran Bretanya, que van guanyar amb l\'ajuda de França. El 1787 van aprovar la seva Constitució, la primera constitució escrita moderna, amb la separació de poders. George Washington va ser el seu primer president.',
      ],
    },
    puntosClave: {
      es: [
        'Trece colonias británicas se independizaron de Gran Bretaña.',
        'El motivo: pagar impuestos sin tener representación en el Parlamento.',
        'En 1776 firmaron la Declaración de Independencia.',
        'Ganaron la guerra contra Gran Bretaña con ayuda de Francia.',
        'En 1787 aprobaron su Constitución, con separación de poderes.',
        'George Washington fue el primer presidente.',
        'Fue un modelo para otras revoluciones posteriores.',
      ],
      en: [
        'Thirteen British colonies became independent from Great Britain.',
        'The reason: paying taxes without representation in Parliament.',
        'In 1776 they signed the Declaration of Independence.',
        'They won the war against Great Britain with France\'s help.',
        'In 1787 they passed their Constitution, with the separation of powers.',
        'George Washington was the first president.',
        'It was a model for later revolutions.',
      ],
      ca: [
        'Tretze colònies britàniques es van independitzar de Gran Bretanya.',
        'El motiu: pagar impostos sense tenir representació al Parlament.',
        'El 1776 van signar la Declaració d\'Independència.',
        'Van guanyar la guerra contra Gran Bretanya amb l\'ajuda de França.',
        'El 1787 van aprovar la seva Constitució, amb separació de poders.',
        'George Washington va ser el primer president.',
        'Va ser un model per a altres revolucions posteriors.',
      ],
    },
  },

  'primaria': {
    metaTitle: {
      es: 'Grandes Hitos de la Historia: las edades — resumen y ejercicios',
      en: 'Great Milestones of History: the ages — summary and practice questions',
      ca: 'Grans Fites de la Història: les edats — resum i exercicis',
    },
    metaDesc: {
      es: 'Las grandes edades de la historia (Prehistoria, Antigua, Media, Moderna y Contemporánea) y los hitos que las separan. Resumen para estudiar y test.',
      en: 'The great ages of history (Prehistory, Ancient, Medieval, Modern and Contemporary) and the milestones that separate them. Study summary and test.',
      ca: 'Les grans edats de la història (Prehistòria, Antiga, Mitjana, Moderna i Contemporània) i les fites que les separen. Resum per estudiar i test.',
    },
    resumen: {
      es: [
        'A lo largo de la historia ha habido momentos que lo cambiaron todo: los grandes hitos. Para ordenarlos, los historiadores dividen el tiempo en grandes edades: la Prehistoria, la Edad Antigua, la Edad Media, la Edad Moderna y la Edad Contemporánea, en la que vivimos.',
        'Cada edad empieza o termina con un acontecimiento importante: la invención de la escritura, la caída del Imperio romano en el 476, el descubrimiento de América en 1492, la Revolución Francesa en 1789… Conocer estos hitos y en qué orden ocurrieron ayuda a entender cómo hemos llegado hasta hoy.',
      ],
      en: [
        'Throughout history there have been moments that changed everything: the great milestones. To order them, historians divide time into great ages: Prehistory, the Ancient Age, the Middle Ages, the Modern Age and the Contemporary Age, in which we live.',
        'Each age begins or ends with an important event: the invention of writing, the fall of the Roman Empire in 476, the discovery of America in 1492, the French Revolution in 1789… Knowing these milestones and the order in which they happened helps to understand how we got to today.',
      ],
      ca: [
        'Al llarg de la història hi ha hagut moments que ho van canviar tot: les grans fites. Per ordenar-les, els historiadors divideixen el temps en grans edats: la Prehistòria, l\'Edat Antiga, l\'Edat Mitjana, l\'Edat Moderna i l\'Edat Contemporània, en la qual vivim.',
        'Cada edat comença o acaba amb un esdeveniment important: la invenció de l\'escriptura, la caiguda de l\'Imperi romà el 476, el descobriment d\'Amèrica el 1492, la Revolució Francesa el 1789… Conèixer aquestes fites i en quin ordre van passar ajuda a entendre com hem arribat fins avui.',
      ],
    },
    puntosClave: {
      es: [
        'La historia se divide en grandes edades para ordenar el tiempo.',
        'Las edades: Prehistoria, Antigua, Media, Moderna y Contemporánea.',
        'La escritura marca el paso de la Prehistoria a la Historia.',
        'La caída de Roma (476) separa la Edad Antigua de la Media.',
        'El descubrimiento de América (1492) abre la Edad Moderna.',
        'La Revolución Francesa (1789) abre la Edad Contemporánea.',
        'Ordenar los hitos ayuda a entender cómo hemos llegado a hoy.',
      ],
      en: [
        'History is divided into great ages to order time.',
        'The ages: Prehistory, Ancient, Medieval, Modern and Contemporary.',
        'Writing marks the shift from Prehistory to History.',
        'The fall of Rome (476) separates the Ancient Age from the Medieval.',
        'The discovery of America (1492) opens the Modern Age.',
        'The French Revolution (1789) opens the Contemporary Age.',
        'Ordering the milestones helps to understand how we got to today.',
      ],
      ca: [
        'La història es divideix en grans edats per ordenar el temps.',
        'Les edats: Prehistòria, Antiga, Mitjana, Moderna i Contemporània.',
        'L\'escriptura marca el pas de la Prehistòria a la Història.',
        'La caiguda de Roma (476) separa l\'Edat Antiga de la Mitjana.',
        'El descobriment d\'Amèrica (1492) obre l\'Edat Moderna.',
        'La Revolució Francesa (1789) obre l\'Edat Contemporània.',
        'Ordenar les fites ajuda a entendre com hem arribat a avui.',
      ],
    },
  },

  'sustantivos': {
    metaTitle: {
      es: 'Los sustantivos: qué son, tipos y ejemplos (con tabla)',
      en: 'Spanish nouns: what they are, types and examples (with table)',
      ca: 'Els substantius: què són, tipus i exemples (amb taula)',
    },
    metaDesc: {
      es: 'Qué es un sustantivo y sus tipos con ejemplos: comunes y propios, concretos y abstractos, individuales y colectivos, contables e incontables. Género, número y test.',
      en: 'What a noun is and its types with examples: common and proper, concrete and abstract, individual and collective, countable and uncountable. Gender, number and a test.',
      ca: 'Què és un substantiu i els seus tipus amb exemples: comuns i propis, concrets i abstractes, individuals i col·lectius, comptables i incomptables. Gènere, nombre i test.',
    },
    resumen: {
      es: [
        'Los sustantivos, también llamados nombres, son las palabras que usamos para nombrar personas, animales, cosas, lugares, sentimientos o ideas: niño, perro, mesa, Madrid, alegría. Son una de las clases de palabras más importantes, porque casi siempre son el núcleo del sujeto de la oración.',
        'Los sustantivos tienen género (masculino o femenino) y número (singular o plural), y suelen ir acompañados de determinantes y adjetivos. Se clasifican de varias formas: comunes (perro) o propios (Madrid, que se escriben con mayúscula); concretos (silla) o abstractos (amor); individuales (abeja) o colectivos (enjambre); y contables (libro) o incontables (agua).',
      ],
      en: [
        'Nouns, in Spanish "sustantivos" or "nombres", are the words we use to name people, animals, things, places, feelings or ideas: niño, perro, mesa, Madrid, alegría. They are one of the most important word classes, because they are almost always the core of the sentence\'s subject.',
        'Spanish nouns have gender (masculine or feminine) and number (singular or plural), and usually come with determiners and adjectives. They are classified in several ways: common (perro) or proper (Madrid, written with a capital); concrete (silla) or abstract (amor); individual (abeja) or collective (enjambre); and countable (libro) or uncountable (agua).',
      ],
      ca: [
        'Els substantius, també anomenats noms, són les paraules que fem servir per anomenar persones, animals, coses, llocs, sentiments o idees: niño, perro, mesa, Madrid, alegría. Són una de les classes de paraules més importants, perquè gairebé sempre són el nucli del subjecte de l\'oració.',
        'Els substantius tenen gènere (masculí o femení) i nombre (singular o plural), i solen anar acompanyats de determinants i adjectius. Es classifiquen de diverses maneres: comuns (perro) o propis (Madrid, que s\'escriuen amb majúscula); concrets (silla) o abstractes (amor); individuals (abeja) o col·lectius (enjambre); i comptables (libro) o incomptables (agua).',
      ],
    },
    puntosClave: {
      es: [
        'El sustantivo nombra personas, animales, cosas, lugares, ideas o sentimientos.',
        'Suele ser el núcleo del sujeto de la oración.',
        'Tiene género (masculino/femenino) y número (singular/plural).',
        'Comunes (perro) frente a propios (Madrid, con mayúscula).',
        'Concretos (mesa) frente a abstractos (libertad).',
        'Individuales (oveja) frente a colectivos (rebaño).',
        'Contables (manzana) frente a incontables (arroz).',
      ],
      en: [
        'The noun names people, animals, things, places, ideas or feelings.',
        'It is usually the core of the sentence\'s subject.',
        'It has gender (masculine/feminine) and number (singular/plural).',
        'Common (perro) versus proper (Madrid, capitalised).',
        'Concrete (mesa) versus abstract (libertad).',
        'Individual (oveja) versus collective (rebaño).',
        'Countable (manzana) versus uncountable (arroz).',
      ],
      ca: [
        'El substantiu anomena persones, animals, coses, llocs, idees o sentiments.',
        'Sol ser el nucli del subjecte de l\'oració.',
        'Té gènere (masculí/femení) i nombre (singular/plural).',
        'Comuns (perro) davant de propis (Madrid, amb majúscula).',
        'Concrets (mesa) davant d\'abstractes (libertad).',
        'Individuals (oveja) davant de col·lectius (rebaño).',
        'Comptables (manzana) davant d\'incomptables (arroz).',
      ],
    },
    secciones: [
      {
        titulo: {
          es: 'Tipos de sustantivos con ejemplos',
          en: 'Types of noun with examples',
          ca: 'Tipus de substantius amb exemples',
        },
        tabla: {
          columnas: {
            es: ['Tipo', 'Qué nombran', 'Ejemplos'],
            en: ['Type', 'What they name', 'Examples'],
            ca: ['Tipus', 'Què anomenen', 'Exemples'],
          },
          filas: [
            [
              { es: 'Común', en: 'Common', ca: 'Comú' },
              {
                es: 'Cualquier ser u objeto de una clase',
                en: 'Any being or object of a kind',
                ca: 'Qualsevol ésser o objecte d’una classe',
              },
              'perro, ciudad, río',
            ],
            [
              { es: 'Propio', en: 'Proper', ca: 'Propi' },
              {
                es: 'Uno en concreto, con mayúscula',
                en: 'One in particular, with a capital',
                ca: 'Un de concret, amb majúscula',
              },
              'Toby, Sevilla, Ebro',
            ],
            [
              { es: 'Concreto', en: 'Concrete', ca: 'Concret' },
              {
                es: 'Lo que se percibe con los sentidos',
                en: 'What can be perceived by the senses',
                ca: 'El que es percep amb els sentits',
              },
              'mesa, música, olor',
            ],
            [
              { es: 'Abstracto', en: 'Abstract', ca: 'Abstracte' },
              {
                es: 'Ideas, sentimientos, cualidades',
                en: 'Ideas, feelings, qualities',
                ca: 'Idees, sentiments, qualitats',
              },
              'libertad, miedo, belleza',
            ],
            [
              { es: 'Individual', en: 'Individual', ca: 'Individual' },
              { es: 'Un solo ser en singular', en: 'A single being in the singular', ca: 'Un sol ésser en singular' },
              'abeja, árbol, soldado',
            ],
            [
              { es: 'Colectivo', en: 'Collective', ca: 'Col·lectiu' },
              {
                es: 'Un grupo, aunque vaya en singular',
                en: 'A group, even in the singular',
                ca: 'Un grup, encara que vagi en singular',
              },
              'enjambre, bosque, ejército',
            ],
            [
              { es: 'Contable', en: 'Countable', ca: 'Comptable' },
              { es: 'Se puede contar', en: 'Can be counted', ca: 'Es pot comptar' },
              'dos libros, tres sillas',
            ],
            [
              { es: 'Incontable', en: 'Uncountable', ca: 'Incomptable' },
              { es: 'Se mide, no se cuenta', en: 'Is measured, not counted', ca: 'Es mesura, no es compta' },
              'agua, arena, aire',
            ],
          ],
        },
      },
      {
        titulo: { es: 'El género del sustantivo', en: 'Noun gender', ca: 'El gènere del substantiu' },
        lista: {
          es: [
            'Lo más habitual es -o / -a: niño, niña; gato, gata.',
            'Algunos cambian de palabra (heterónimos): padre / madre, hombre / mujer, toro / vaca, yerno / nuera.',
            'Otros solo cambian el determinante (comunes en cuanto al género): el / la estudiante, el / la artista, el / la testigo.',
            'Los epicenos tienen un solo género para los dos sexos: la jirafa, el búho, la persona (la jirafa macho).',
            'Y unos pocos admiten los dos géneros sin cambiar de significado (ambiguos): el / la mar, el / la azúcar.',
          ],
          en: [
            'The usual pattern is -o / -a: niño, niña; gato, gata.',
            'Some change word entirely (heteronyms): padre / madre, hombre / mujer, toro / vaca, yerno / nuera.',
            'Others only change the determiner (common gender): el / la estudiante, el / la artista, el / la testigo.',
            'Epicene nouns have one gender for both sexes: la jirafa, el búho, la persona (la jirafa macho).',
            'And a few accept both genders without changing meaning (ambiguous): el / la mar, el / la azúcar.',
          ],
          ca: [
            'El més habitual és -o / -a: niño, niña; gato, gata.',
            'Alguns canvien de paraula (heterònims): padre / madre, hombre / mujer, toro / vaca, yerno / nuera.',
            'D’altres només canvien el determinant (comuns quant al gènere): el / la estudiante, el / la artista, el / la testigo.',
            'Els epicens tenen un sol gènere per als dos sexes: la jirafa, el búho, la persona (la jirafa macho).',
            'I uns quants admeten els dos gèneres sense canviar de significat (ambigus): el / la mar, el / la azúcar.',
          ],
        },
      },
      {
        titulo: { es: 'El número: singular y plural', en: 'Number: singular and plural', ca: 'El nombre: singular i plural' },
        lista: {
          es: [
            'Tras vocal sin tilde se añade -s: casa → casas, libro → libros.',
            'Tras consonante se añade -es: árbol → árboles, papel → papeles; y la z pasa a c: luz → luces.',
            'Algunos no cambian: la crisis / las crisis, el lunes / los lunes.',
            'Otros solo se usan en plural: gafas, tijeras, víveres.',
          ],
          en: [
            'After an unaccented vowel, add -s: casa → casas, libro → libros.',
            'After a consonant, add -es: árbol → árboles, papel → papeles; and z becomes c: luz → luces.',
            'Some do not change: la crisis / las crisis, el lunes / los lunes.',
            'Others are only used in the plural: gafas, tijeras, víveres.',
          ],
          ca: [
            'Després de vocal sense accent s’afegeix -s: casa → casas, libro → libros.',
            'Després de consonant s’afegeix -es: árbol → árboles, papel → papeles; i la z passa a c: luz → luces.',
            'Alguns no canvien: la crisis / las crisis, el lunes / los lunes.',
            'D’altres només s’usen en plural: gafas, tijeras, víveres.',
          ],
        },
      },
    ],
    preguntas: [
      {
        p: { es: '¿Qué es un sustantivo?', en: 'What is a noun?', ca: 'Què és un substantiu?' },
        r: {
          es: 'Es la palabra que nombra personas, animales, cosas, lugares, sentimientos o ideas. Una prueba fácil: si se le puede poner delante el o un («la alegría», «un viaje»), es un sustantivo.',
          en: 'It is the word that names people, animals, things, places, feelings or ideas. An easy test: if el or un can go in front of it («la alegría», «un viaje»), it is a noun.',
          ca: 'És la paraula que anomena persones, animals, coses, llocs, sentiments o idees. Una prova fàcil: si s’hi pot posar davant el o un («la alegría», «un viaje»), és un substantiu.',
        },
      },
      {
        p: {
          es: '¿Sustantivo y nombre es lo mismo?',
          en: 'Are «sustantivo» and «nombre» the same?',
          ca: 'Substantiu i nom és el mateix?',
        },
        r: {
          es: 'Sí. Los libros usan las dos palabras para la misma clase de palabra.',
          en: 'Yes. Textbooks use both words for the same word class.',
          ca: 'Sí. Els llibres fan servir totes dues paraules per a la mateixa classe de paraula.',
        },
      },
      {
        p: {
          es: '¿En qué se diferencian concretos y abstractos?',
          en: 'How do concrete and abstract nouns differ?',
          ca: 'En què es diferencien concrets i abstractes?',
        },
        r: {
          es: 'Los concretos nombran algo que se puede ver, oír, tocar u oler (mesa, música). Los abstractos nombran ideas, sentimientos o cualidades que no se perciben con los sentidos (libertad, miedo).',
          en: 'Concrete nouns name something you can see, hear, touch or smell (mesa, música). Abstract nouns name ideas, feelings or qualities that cannot be perceived by the senses (libertad, miedo).',
          ca: 'Els concrets anomenen una cosa que es pot veure, sentir, tocar o olorar (mesa, música). Els abstractes anomenen idees, sentiments o qualitats que no es perceben amb els sentits (libertad, miedo).',
        },
      },
    ],
  },

  'verbos': {
    metaTitle: {
      es: 'Los Verbos: la conjugación en español — resumen y ejercicios',
      en: 'Spanish Verbs: conjugation explained — summary and practice questions',
      ca: 'Els Verbs: la conjugació en espanyol — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es el verbo, la conjugación (persona, número, tiempo, modo), las tres conjugaciones (-ar, -er, -ir) y las formas no personales. Resumen y test.',
      en: 'What the Spanish verb is, conjugation (person, number, tense, mood), the three conjugations (-ar, -er, -ir) and non-finite forms. Summary and test.',
      ca: 'Què és el verb, la conjugació (persona, nombre, temps, mode), les tres conjugacions (-ar, -er, -ir) i les formes no personals. Resum i test.',
    },
    resumen: {
      es: [
        'El verbo es la palabra que expresa una acción (correr), un estado (ser) o un proceso (crecer). Es el núcleo del predicado y la pieza clave de la oración: casi ninguna oración funciona sin un verbo. Es también la palabra que más cambia de forma, porque se conjuga.',
        'Al conjugarse, el verbo indica la persona y el número (quién realiza la acción), el tiempo (pasado, presente o futuro) y el modo (indicativo, subjuntivo o imperativo). Los verbos se agrupan en tres conjugaciones según su terminación: -ar (amar), -er (temer) e -ir (partir). Sus formas no personales son el infinitivo, el gerundio y el participio.',
      ],
      en: [
        'The verb is the word that expresses an action (correr), a state (ser) or a process (crecer). It is the core of the predicate and the key piece of the sentence: almost no sentence works without a verb. It is also the word that changes form the most, because it is conjugated.',
        'When conjugated, the verb shows person and number (who performs the action), tense (past, present or future) and mood (indicative, subjunctive or imperative). Spanish verbs fall into three conjugations by their ending: -ar (amar), -er (temer) and -ir (partir). Its non-finite forms are the infinitive, the gerund and the participle.',
      ],
      ca: [
        'El verb és la paraula que expressa una acció (correr), un estat (ser) o un procés (crecer). És el nucli del predicat i la peça clau de l\'oració: gairebé cap oració funciona sense un verb. És també la paraula que més canvia de forma, perquè es conjuga.',
        'En conjugar-se, el verb indica la persona i el nombre (qui fa l\'acció), el temps (passat, present o futur) i el mode (indicatiu, subjuntiu o imperatiu). Els verbs s\'agrupen en tres conjugacions segons la terminació: -ar (amar), -er (temer) i -ir (partir). Les seves formes no personals són l\'infinitiu, el gerundi i el participi.',
      ],
    },
    puntosClave: {
      es: [
        'El verbo expresa acción, estado o proceso.',
        'Es el núcleo del predicado; casi ninguna oración funciona sin él.',
        'Se conjuga: cambia según persona, número, tiempo y modo.',
        'Tres conjugaciones: -ar, -er e -ir.',
        'Tiempos: pasado, presente y futuro.',
        'Modos: indicativo, subjuntivo e imperativo.',
        'Formas no personales: infinitivo, gerundio y participio.',
      ],
      en: [
        'The verb expresses action, state or process.',
        'It is the core of the predicate; almost no sentence works without it.',
        'It is conjugated: it changes by person, number, tense and mood.',
        'Three conjugations: -ar, -er and -ir.',
        'Tenses: past, present and future.',
        'Moods: indicative, subjunctive and imperative.',
        'Non-finite forms: infinitive, gerund and participle.',
      ],
      ca: [
        'El verb expressa acció, estat o procés.',
        'És el nucli del predicat; gairebé cap oració funciona sense ell.',
        'Es conjuga: canvia segons persona, nombre, temps i mode.',
        'Tres conjugacions: -ar, -er i -ir.',
        'Temps: passat, present i futur.',
        'Modes: indicatiu, subjuntiu i imperatiu.',
        'Formes no personals: infinitiu, gerundi i participi.',
      ],
    },
  },

  'adjetivos': {
    metaTitle: {
      es: 'Los Adjetivos: cualidades y grados — resumen y ejercicios',
      en: 'Spanish Adjectives: qualities and degrees — summary and practice questions',
      ca: 'Els Adjectius: qualitats i graus — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es un adjetivo, la concordancia con el sustantivo y los grados (positivo, comparativo y superlativo). Sin confundirlo con el determinante. Resumen y test.',
      en: 'What a Spanish adjective is, agreement with the noun and the degrees (positive, comparative and superlative), without confusing it with the determiner. Summary and test.',
      ca: 'Què és un adjectiu, la concordança amb el substantiu i els graus (positiu, comparatiu i superlatiu), sense confondre\'l amb el determinant. Resum i test.',
    },
    resumen: {
      es: [
        'El adjetivo es la palabra que acompaña al sustantivo para decir cómo es o cómo está: casa grande, cielo azul, niño cansado. Los adjetivos calificativos expresan una cualidad y concuerdan en género y número con el sustantivo al que acompañan: niña alta, niños altos.',
        'Los adjetivos pueden expresar distintos grados: el positivo (alto), el comparativo (más alto que, tan alto como) y el superlativo (altísimo, el más alto). No hay que confundir los adjetivos calificativos con los determinantes (mi, este, dos), que también acompañan al sustantivo pero no expresan cualidades.',
      ],
      en: [
        'The adjective is the word that goes with the noun to say what it is like or how it is: casa grande, cielo azul, niño cansado. Descriptive adjectives express a quality and agree in gender and number with the noun they accompany: niña alta, niños altos.',
        'Adjectives can express different degrees: the positive (alto), the comparative (más alto que, tan alto como) and the superlative (altísimo, el más alto). Descriptive adjectives should not be confused with determiners (mi, este, dos), which also go with the noun but do not express qualities.',
      ],
      ca: [
        'L\'adjectiu és la paraula que acompanya el substantiu per dir com és o com està: casa grande, cielo azul, niño cansado. Els adjectius qualificatius expressen una qualitat i concorden en gènere i nombre amb el substantiu que acompanyen: niña alta, niños altos.',
        'Els adjectius poden expressar diferents graus: el positiu (alto), el comparatiu (más alto que, tan alto como) i el superlatiu (altísimo, el más alto). No s\'han de confondre els adjectius qualificatius amb els determinants (mi, este, dos), que també acompanyen el substantiu però no expressen qualitats.',
      ],
    },
    puntosClave: {
      es: [
        'El adjetivo dice cómo es o cómo está el sustantivo.',
        'Concuerda en género y número con el sustantivo (mesa blanca, mesas blancas).',
        'Los calificativos expresan una cualidad (rápido, feliz).',
        'Grado positivo (alto), comparativo (más alto) y superlativo (altísimo).',
        'Va antes o después del sustantivo (un gran día, un día soleado).',
        'No confundir con los determinantes (mi, este, dos).',
        'Enriquecen la descripción y precisan el significado.',
      ],
      en: [
        'The adjective says what the noun is like or how it is.',
        'It agrees in gender and number with the noun (mesa blanca, mesas blancas).',
        'Descriptive ones express a quality (rápido, feliz).',
        'Positive (alto), comparative (más alto) and superlative (altísimo) degrees.',
        'It goes before or after the noun (un gran día, un día soleado).',
        'Do not confuse it with determiners (mi, este, dos).',
        'They enrich description and refine meaning.',
      ],
      ca: [
        'L\'adjectiu diu com és o com està el substantiu.',
        'Concorda en gènere i nombre amb el substantiu (mesa blanca, mesas blancas).',
        'Els qualificatius expressen una qualitat (rápido, feliz).',
        'Grau positiu (alto), comparatiu (más alto) i superlatiu (altísimo).',
        'Va abans o després del substantiu (un gran día, un día soleado).',
        'No confondre amb els determinants (mi, este, dos).',
        'Enriqueixen la descripció i precisen el significat.',
      ],
    },
  },

  'determinantes': {
    metaTitle: {
      es: 'Los determinantes: qué son, tipos y ejemplos (con tabla)',
      en: 'Spanish determiners: what they are, types and examples (with table)',
      ca: 'Els determinants en castellà: què són, tipus i exemples (amb taula)',
    },
    metaDesc: {
      es: 'Qué es un determinante y sus tipos con ejemplos: artículos, demostrativos, posesivos, numerales, indefinidos e interrogativos. Por qué se dice «el agua», y test.',
      en: 'What a Spanish determiner is and its types with examples: articles, demonstratives, possessives, numerals, indefinites and interrogatives. Why «el agua», and a test.',
      ca: 'Què és un determinant i els seus tipus amb exemples: articles, demostratius, possessius, numerals, indefinits i interrogatius. Per què es diu «el agua», i test.',
    },
    resumen: {
      es: [
        'Los determinantes son las palabras que acompañan al sustantivo para presentarlo o concretarlo: el, un, este, mi, dos. Van delante del sustantivo y concuerdan con él en género y número (el niño, las niñas). Sin ellos, muchas veces la oración suena incompleta.',
        'Hay varias clases. Los artículos (el, la, un, una) presentan al sustantivo. Los demostrativos (este, ese, aquel) indican distancia. Los posesivos (mi, tu, su) indican de quién es algo. Los numerales (dos, primero) indican cantidad u orden. Y los indefinidos (algún, varios, muchos) lo indican de forma imprecisa.',
      ],
      en: [
        'Determiners are the words that go with the noun to present or specify it: el, un, este, mi, dos. They come before the noun and agree with it in gender and number (el niño, las niñas). Without them, the sentence often sounds incomplete.',
        'There are several types. Articles (el, la, un, una) present the noun. Demonstratives (este, ese, aquel) indicate distance. Possessives (mi, tu, su) show whose something is. Numerals (dos, primero) show quantity or order. And indefinites (algún, varios, muchos) show it vaguely.',
      ],
      ca: [
        'Els determinants són les paraules que acompanyen el substantiu per presentar-lo o concretar-lo: el, un, este, mi, dos. Van davant del substantiu i hi concorden en gènere i nombre (el niño, las niñas). Sense ells, sovint l\'oració sona incompleta.',
        'Hi ha diverses classes. Els articles (el, la, un, una) presenten el substantiu. Els demostratius (este, ese, aquel) indiquen distància. Els possessius (mi, tu, su) indiquen de qui és una cosa. Els numerals (dos, primero) indiquen quantitat o ordre. I els indefinits (algún, varios, muchos) ho indiquen de manera imprecisa.',
      ],
    },
    puntosClave: {
      es: [
        'El determinante acompaña al sustantivo para presentarlo o concretarlo.',
        'Va delante del sustantivo y concuerda en género y número.',
        'Artículos: el, la, los, un, una…',
        'Demostrativos: este, ese, aquel (indican distancia).',
        'Posesivos: mi, tu, su (indican posesión).',
        'Numerales: dos, primero (cantidad u orden).',
        'Indefinidos: algún, varios, muchos (cantidad imprecisa).',
      ],
      en: [
        'The determiner goes with the noun to present or specify it.',
        'It comes before the noun and agrees in gender and number.',
        'Articles: el, la, los, un, una…',
        'Demonstratives: este, ese, aquel (they indicate distance).',
        'Possessives: mi, tu, su (they show possession).',
        'Numerals: dos, primero (quantity or order).',
        'Indefinites: algún, varios, muchos (vague quantity).',
      ],
      ca: [
        'El determinant acompanya el substantiu per presentar-lo o concretar-lo.',
        'Va davant del substantiu i concorda en gènere i nombre.',
        'Articles: el, la, los, un, una…',
        'Demostratius: este, ese, aquel (indiquen distància).',
        'Possessius: mi, tu, su (indiquen possessió).',
        'Numerals: dos, primero (quantitat o ordre).',
        'Indefinits: algún, varios, muchos (quantitat imprecisa).',
      ],
    },
    secciones: [
      {
        titulo: {
          es: 'Tipos de determinantes con ejemplos',
          en: 'Types of determiner with examples',
          ca: 'Tipus de determinants amb exemples',
        },
        tabla: {
          columnas: {
            es: ['Tipo', 'Formas', 'Ejemplo'],
            en: ['Type', 'Forms', 'Example'],
            ca: ['Tipus', 'Formes', 'Exemple'],
          },
          filas: [
            [
              { es: 'Artículo determinado', en: 'Definite article', ca: 'Article determinat' },
              'el, la, los, las',
              '«el perro»',
            ],
            [
              { es: 'Artículo indeterminado', en: 'Indefinite article', ca: 'Article indeterminat' },
              'un, una, unos, unas',
              '«un perro»',
            ],
            [
              { es: 'Demostrativos', en: 'Demonstratives', ca: 'Demostratius' },
              'este, ese, aquel (y sus femeninos y plurales)',
              '«aquella casa»',
            ],
            [
              { es: 'Posesivos', en: 'Possessives', ca: 'Possessius' },
              'mi, tu, su, nuestro, vuestro (y sus plurales)',
              '«nuestra clase»',
            ],
            [
              { es: 'Numerales', en: 'Numerals', ca: 'Numerals' },
              {
                es: 'cardinales (dos, tres) y ordinales (primero, segundo)',
                en: 'cardinal (dos, tres) and ordinal (primero, segundo)',
                ca: 'cardinals (dos, tres) i ordinals (primero, segundo)',
              },
              '«el segundo piso»',
            ],
            [
              { es: 'Indefinidos', en: 'Indefinites', ca: 'Indefinits' },
              'algún, ningún, varios, muchos, pocos, bastantes, otro, cada',
              '«varios amigos»',
            ],
            [
              {
                es: 'Interrogativos y exclamativos',
                en: 'Interrogative and exclamative',
                ca: 'Interrogatius i exclamatius',
              },
              'qué, cuánto, cuántos',
              '«¿Qué libro lees?»',
            ],
          ],
        },
      },
      {
        titulo: { es: '«El agua», «al» y «del»', en: '«El agua», «al» and «del»', ca: '«El agua», «al» i «del»' },
        lista: {
          es: [
            'Delante de un sustantivo femenino que empieza por a- o ha- tónica se usa el, no la: el agua, el águila, el hacha. Sigue siendo femenino: el agua fría, las aguas, esta agua (no «este agua»).',
            'Con a y de, el artículo el se contrae: a + el = al, de + el = del («Voy al cine», «Vengo del colegio»).',
            'No se contrae cuando el forma parte de un nombre propio: «Viajé a El Salvador».',
          ],
          en: [
            'Before a feminine noun starting with a stressed a- or ha-, el is used instead of la: el agua, el águila, el hacha. It is still feminine: el agua fría, las aguas, esta agua (not «este agua»).',
            'With a and de, the article el contracts: a + el = al, de + el = del («Voy al cine», «Vengo del colegio»).',
            'It does not contract when el is part of a proper name: «Viajé a El Salvador».',
          ],
          ca: [
            'Davant d’un substantiu femení que comença per a- o ha- tònica es fa servir el, no la: el agua, el águila, el hacha. Continua sent femení: el agua fría, las aguas, esta agua (no «este agua»).',
            'Amb a i de, l’article el es contrau: a + el = al, de + el = del («Voy al cine», «Vengo del colegio»).',
            'No es contrau quan el forma part d’un nom propi: «Viajé a El Salvador».',
          ],
        },
      },
      {
        titulo: { es: '¿Determinante o pronombre?', en: 'Determiner or pronoun?', ca: 'Determinant o pronom?' },
        texto: {
          es: [
            'El determinante siempre va con un sustantivo; si la misma palabra aparece sola, ocupando su lugar, es un pronombre: «Este libro es mío» (determinante) frente a «Quiero este» (pronombre).',
          ],
          en: [
            'The determiner always comes with a noun; if the same word appears alone, taking its place, it is a pronoun: «Este libro es mío» (determiner) versus «Quiero este» (pronoun).',
          ],
          ca: [
            'El determinant sempre va amb un substantiu; si la mateixa paraula apareix sola, ocupant-ne el lloc, és un pronom: «Este libro es mío» (determinant) davant de «Quiero este» (pronom).',
          ],
        },
      },
    ],
    preguntas: [
      {
        p: { es: '¿Qué es un determinante?', en: 'What is a determiner?', ca: 'Què és un determinant?' },
        r: {
          es: 'Es la palabra que va delante del sustantivo para presentarlo o concretarlo, y concuerda con él en género y número: el niño, esas niñas, mis libros.',
          en: 'It is the word that goes before the noun to present or specify it, and agrees with it in gender and number: el niño, esas niñas, mis libros.',
          ca: 'És la paraula que va davant del substantiu per presentar-lo o concretar-lo, i hi concorda en gènere i nombre: el niño, esas niñas, mis libros.',
        },
      },
      {
        p: {
          es: '¿El artículo es un determinante?',
          en: 'Is the article a determiner?',
          ca: 'L’article és un determinant?',
        },
        r: {
          es: 'Sí: el artículo (el, un…) es la clase de determinante más frecuente.',
          en: 'Yes: the article (el, un…) is the most common type of determiner.',
          ca: 'Sí: l’article (el, un…) és la classe de determinant més freqüent.',
        },
      },
      {
        p: {
          es: '¿Por qué se dice «el agua» si agua es femenino?',
          en: 'Why «el agua» if agua is feminine?',
          ca: 'Per què es diu «el agua» si agua és femení?',
        },
        r: {
          es: 'Para no juntar dos aes tónicas («la agua»). Es solo un cambio de forma del artículo en singular: el resto sigue en femenino (el agua clara, las aguas).',
          en: 'To avoid two stressed a sounds together («la agua»). It is only a change of article form in the singular: everything else stays feminine (el agua clara, las aguas).',
          ca: 'Per no ajuntar dues as tòniques («la agua»). És només un canvi de forma de l’article en singular: la resta continua en femení (el agua clara, las aguas).',
        },
      },
    ],
  },

  'pronombres': {
    metaTitle: {
      es: 'Los pronombres: qué son, tipos y ejemplos (con tabla)',
      en: 'Spanish pronouns: what they are, types and examples (with table)',
      ca: 'Els pronoms en castellà: què són, tipus i exemples (amb taula)',
    },
    metaDesc: {
      es: 'Qué es un pronombre y sus 7 tipos con ejemplos: personales (con tabla), demostrativos, posesivos, numerales, indefinidos, relativos e interrogativos. Y un test.',
      en: 'What a Spanish pronoun is and its 7 types with examples: personal (with table), demonstrative, possessive, numeral, indefinite, relative and interrogative. Plus a test.',
      ca: 'Què és un pronom i els seus 7 tipus amb exemples: personals (amb taula), demostratius, possessius, numerals, indefinits, relatius i interrogatius. I un test.',
    },
    resumen: {
      es: [
        'El pronombre es la palabra que sustituye a un sustantivo para no repetirlo: en "Ana vino y ella trajo el pan", ella es un pronombre que se refiere a Ana. Gracias a los pronombres, el texto no repite todo el rato las mismas palabras.',
        'Hay varias clases de pronombres. Los personales (yo, tú, él, nosotros, me, te, se) señalan a las personas del discurso. Los demostrativos (este, ese), los posesivos (mío, tuyo), los numerales (dos) y los indefinidos (alguien, nada) funcionan como los determinantes, pero sin acompañar a un sustantivo, porque lo sustituyen. También están los relativos (que, quien) y los interrogativos (qué, quién).',
      ],
      en: [
        'The pronoun is the word that replaces a noun so as not to repeat it: in "Ana vino y ella trajo el pan", ella is a pronoun referring to Ana. Thanks to pronouns, a text does not keep repeating the same words.',
        'There are several types of pronoun. Personal ones (yo, tú, él, nosotros, me, te, se) point to the people of the discourse. Demonstratives (este, ese), possessives (mío, tuyo), numerals (dos) and indefinites (alguien, nada) work like determiners, but without accompanying a noun, because they replace it. There are also relatives (que, quien) and interrogatives (qué, quién).',
      ],
      ca: [
        'El pronom és la paraula que substitueix un substantiu per no repetir-lo: a "Ana vino y ella trajo el pan", ella és un pronom que es refereix a Ana. Gràcies als pronoms, el text no repeteix tota l\'estona les mateixes paraules.',
        'Hi ha diverses classes de pronoms. Els personals (yo, tú, él, nosotros, me, te, se) assenyalen les persones del discurs. Els demostratius (este, ese), els possessius (mío, tuyo), els numerals (dos) i els indefinits (alguien, nada) funcionen com els determinants, però sense acompanyar un substantiu, perquè el substitueixen. També hi ha els relatius (que, quien) i els interrogatius (qué, quién).',
      ],
    },
    puntosClave: {
      es: [
        'El pronombre sustituye a un sustantivo para no repetirlo.',
        'Personales: yo, tú, él, nosotros, me, te, se…',
        'Demostrativos (este), posesivos (mío), numerales (dos), indefinidos (alguien).',
        'A diferencia del determinante, no acompaña al sustantivo: lo sustituye.',
        'Relativos: que, quien, cual (unen oraciones).',
        'Interrogativos y exclamativos: qué, quién, cuánto.',
        'Evitan repeticiones y dan cohesión al texto.',
      ],
      en: [
        'The pronoun replaces a noun so as not to repeat it.',
        'Personal: yo, tú, él, nosotros, me, te, se…',
        'Demonstrative (este), possessive (mío), numeral (dos), indefinite (alguien).',
        'Unlike the determiner, it does not accompany the noun: it replaces it.',
        'Relative: que, quien, cual (they join clauses).',
        'Interrogative and exclamative: qué, quién, cuánto.',
        'They avoid repetition and give the text cohesion.',
      ],
      ca: [
        'El pronom substitueix un substantiu per no repetir-lo.',
        'Personals: yo, tú, él, nosotros, me, te, se…',
        'Demostratius (este), possessius (mío), numerals (dos), indefinits (alguien).',
        'A diferència del determinant, no acompanya el substantiu: el substitueix.',
        'Relatius: que, quien, cual (uneixen oracions).',
        'Interrogatius i exclamatius: qué, quién, cuánto.',
        'Eviten repeticions i donen cohesió al text.',
      ],
    },
    secciones: [
      {
        titulo: { es: 'Los pronombres personales: tabla', en: 'Personal pronouns: table', ca: 'Els pronoms personals: taula' },
        texto: {
          es: ['Los personales cambian de forma según la persona (1.ª, 2.ª, 3.ª), el número y la función: una forma para el sujeto, otra átona que va pegada al verbo (me, te, lo…) y otra que va detrás de una preposición (para mí, contigo).'],
          en: ['Personal pronouns change form with person (1st, 2nd, 3rd), number and function: one form for the subject, an unstressed one attached to the verb (me, te, lo…) and another used after a preposition (para mí, contigo).'],
          ca: ['Els personals canvien de forma segons la persona (1a, 2a, 3a), el nombre i la funció: una forma per al subjecte, una d’àtona que va enganxada al verb (me, te, lo…) i una altra que va darrere d’una preposició (para mí, contigo).'],
        },
        tabla: {
          columnas: {
            es: ['Persona', 'Sujeto', 'Átono (con el verbo)', 'Con preposición'],
            en: ['Person', 'Subject', 'Unstressed (with the verb)', 'After a preposition'],
            ca: ['Persona', 'Subjecte', 'Àton (amb el verb)', 'Amb preposició'],
          },
          filas: [
            [{ es: '1.ª singular', en: '1st singular', ca: '1a singular' }, 'yo', 'me', 'mí, conmigo'],
            [{ es: '2.ª singular', en: '2nd singular', ca: '2a singular' }, 'tú', 'te', 'ti, contigo'],
            [{ es: '3.ª singular', en: '3rd singular', ca: '3a singular' }, 'él, ella, ello', 'lo, la, le, se', 'él, ella, ello, sí, consigo'],
            [{ es: '1.ª plural', en: '1st plural', ca: '1a plural' }, 'nosotros, nosotras', 'nos', 'nosotros, nosotras'],
            [{ es: '2.ª plural', en: '2nd plural', ca: '2a plural' }, 'vosotros, vosotras', 'os', 'vosotros, vosotras'],
            [{ es: '3.ª plural', en: '3rd plural', ca: '3a plural' }, 'ellos, ellas', 'los, las, les, se', 'ellos, ellas, sí, consigo'],
          ],
        },
        lista: {
          es: ['Usted y ustedes se usan para hablar a alguien con respeto: se refieren a quien escucha, pero el verbo va en 3.ª persona (usted sabe, ustedes saben).'],
          en: ['Usted and ustedes are used to address someone politely: they refer to the listener, but the verb goes in the 3rd person (usted sabe, ustedes saben).'],
          ca: ['Usted i ustedes s’usen per parlar a algú amb respecte: es refereixen a qui escolta, però el verb va en 3a persona (usted sabe, ustedes saben).'],
        },
      },
      {
        titulo: { es: 'Tipos de pronombres con ejemplos', en: 'Types of pronoun with examples', ca: 'Tipus de pronoms amb exemples' },
        tabla: {
          columnas: {
            es: ['Tipo', 'Ejemplos', 'En una frase'],
            en: ['Type', 'Examples', 'In a sentence'],
            ca: ['Tipus', 'Exemples', 'En una frase'],
          },
          filas: [
            [{ es: 'Personales', en: 'Personal', ca: 'Personals' }, 'yo, tú, me, lo, nos, ellos', '«Lo vi ayer en el parque.»'],
            [{ es: 'Demostrativos', en: 'Demonstrative', ca: 'Demostratius' }, 'este, ese, aquel, esto, eso, aquello', '«Prefiero ese.»'],
            [{ es: 'Posesivos', en: 'Possessive', ca: 'Possessius' }, 'el mío, el tuyo, el suyo, el nuestro', '«Tu bici es roja; la mía, azul.»'],
            [{ es: 'Numerales', en: 'Numeral', ca: 'Numerals' }, 'uno, dos, tres, el primero', '«Compré tres y regalé dos.»'],
            [{ es: 'Indefinidos', en: 'Indefinite', ca: 'Indefinits' }, 'alguien, nadie, algo, nada, alguno, ninguno, varios', '«Alguien ha llamado.»'],
            [{ es: 'Relativos', en: 'Relative', ca: 'Relatius' }, 'que, quien, quienes, el cual, la cual', '«El chico que vino es mi primo.»'],
            [{ es: 'Interrogativos y exclamativos', en: 'Interrogative and exclamative', ca: 'Interrogatius i exclamatius' }, 'qué, quién, cuál, cuánto', '«¿Quién ha llamado?»'],
          ],
        },
      },
      {
        titulo: { es: '¿Pronombre o determinante?', en: 'Pronoun or determiner?', ca: 'Pronom o determinant?' },
        texto: {
          es: ['Muchas palabras pueden ser las dos cosas, y lo que decide es si acompañan a un sustantivo o lo sustituyen. Si van delante de un sustantivo, son determinantes; si van solas, en su lugar, son pronombres.'],
          en: ['Many words can be either, and what decides is whether they accompany a noun or replace it. If they come before a noun, they are determiners; if they stand alone, in its place, they are pronouns.'],
          ca: ['Moltes paraules poden ser totes dues coses, i el que decideix és si acompanyen un substantiu o el substitueixen. Si van davant d’un substantiu, són determinants; si van soles, en el seu lloc, són pronoms.'],
        },
        tabla: {
          columnas: {
            es: ['Determinante (acompaña)', 'Pronombre (sustituye)'],
            en: ['Determiner (accompanies)', 'Pronoun (replaces)'],
            ca: ['Determinant (acompanya)', 'Pronom (substitueix)'],
          },
          filas: [
            ['«Este libro es nuevo.»', '«Quiero este.»'],
            ['«Algunos alumnos llegaron tarde.»', '«Algunos llegaron tarde.»'],
            ['«Tengo dos hermanos.»', '«Tengo dos.»'],
            ['«¿Qué libro lees?»', '«¿Qué lees?»'],
          ],
        },
      },
      {
        titulo: { es: 'Dónde se colocan me, te, lo, se…', en: 'Where me, te, lo, se… go', ca: 'On es col·loquen me, te, lo, se…' },
        lista: {
          es: [
            'Delante del verbo conjugado, separados: «Me lo dio», «Se lo he contado».',
            'Detrás del imperativo, del infinitivo y del gerundio, unidos en una sola palabra: «Dámelo», «Voy a decírtelo», «Estoy haciéndolo».',
            'Con un verbo conjugado más un infinitivo o un gerundio valen las dos posiciones: «Te lo voy a decir» o «Voy a decírtelo».',
            'Si van dos juntos, el de persona va primero: «me lo», «te la», «se lo» (nunca «lo me»).',
          ],
          en: [
            'Before a conjugated verb, as separate words: «Me lo dio», «Se lo he contado».',
            'After the imperative, the infinitive and the gerund, joined into one word: «Dámelo», «Voy a decírtelo», «Estoy haciéndolo».',
            'With a conjugated verb plus an infinitive or a gerund, both positions work: «Te lo voy a decir» or «Voy a decírtelo».',
            'When two go together, the one for the person comes first: «me lo», «te la», «se lo» (never «lo me»).',
          ],
          ca: [
            'Davant del verb conjugat, separats: «Me lo dio», «Se lo he contado».',
            'Darrere de l’imperatiu, l’infinitiu i el gerundi, units en una sola paraula: «Dámelo», «Voy a decírtelo», «Estoy haciéndolo».',
            'Amb un verb conjugat més un infinitiu o un gerundi valen totes dues posicions: «Te lo voy a decir» o «Voy a decírtelo».',
            'Si en van dos de junts, el de persona va primer: «me lo», «te la», «se lo» (mai «lo me»).',
          ],
        },
      },
      {
        titulo: { es: 'Errores frecuentes: leísmo, laísmo y loísmo', en: 'Common mistakes: leísmo, laísmo and loísmo', ca: 'Errors freqüents: leísmo, laísmo i loísmo' },
        texto: {
          es: ['Lo, la, los, las son complemento directo; le, les, complemento indirecto. Cambiarlos da tres errores con nombre propio. La RAE solo admite uno: usar le por lo cuando el complemento directo es un hombre («A Juan le vi»).'],
          en: ['Lo, la, los, las are direct objects; le, les, indirect objects. Swapping them gives three named mistakes. The RAE only accepts one: le instead of lo when the direct object is a man («A Juan le vi»).'],
          ca: ['Lo, la, los, las són complement directe; le, les, complement indirecte. Canviar-los dona tres errors amb nom propi. La RAE només n’admet un: fer servir le per lo quan el complement directe és un home («A Juan le vi»).'],
        },
        tabla: {
          columnas: {
            es: ['Error', 'Mal', 'Bien'],
            en: ['Mistake', 'Wrong', 'Right'],
            ca: ['Error', 'Malament', 'Bé'],
          },
          filas: [
            [{ es: 'Leísmo (con mujer o cosa)', en: 'Leísmo (woman or thing)', ca: 'Leísmo (dona o cosa)' }, '«A María le vi.» «El libro le tengo.»', '«A María la vi.» «El libro lo tengo.»'],
            [{ es: 'Laísmo', en: 'Laísmo', ca: 'Laísmo' }, '«La dije que viniera.»', '«Le dije que viniera.»'],
            [{ es: 'Loísmo', en: 'Loísmo', ca: 'Loísmo' }, '«Lo di un regalo.»', '«Le di un regalo.»'],
          ],
        },
      },
    ],
    preguntas: [
      {
        p: { es: '¿Qué es un pronombre?', en: 'What is a pronoun?', ca: 'Què és un pronom?' },
        r: {
          es: 'Es una palabra que ocupa el lugar de un sustantivo para no repetirlo o para señalar a alguien sin nombrarlo: en «Ana llegó y ella abrió», ella sustituye a Ana.',
          en: 'It is a word that takes the place of a noun so as not to repeat it, or to point to someone without naming them: in «Ana llegó y ella abrió», ella replaces Ana.',
          ca: 'És una paraula que ocupa el lloc d’un substantiu per no repetir-lo o per assenyalar algú sense anomenar-lo: a «Ana llegó y ella abrió», ella substitueix Ana.',
        },
      },
      {
        p: { es: '¿Cuántos tipos de pronombres hay?', en: 'How many types of pronoun are there?', ca: 'Quants tipus de pronoms hi ha?' },
        r: {
          es: 'En la ESO se estudian siete: personales, demostrativos, posesivos, numerales, indefinidos, relativos e interrogativos o exclamativos.',
          en: 'Secondary school studies seven: personal, demonstrative, possessive, numeral, indefinite, relative and interrogative or exclamative.',
          ca: 'A l’ESO se n’estudien set: personals, demostratius, possessius, numerals, indefinits, relatius i interrogatius o exclamatius.',
        },
      },
      {
        p: { es: '¿«Esto», «eso» y «aquello» son pronombres?', en: 'Are «esto», «eso» and «aquello» pronouns?', ca: '«Esto», «eso» i «aquello» són pronoms?' },
        r: {
          es: 'Sí, siempre: son demostrativos neutros y nunca acompañan a un sustantivo («Esto es mío»). Por eso tampoco llevan tilde.',
          en: 'Yes, always: they are neuter demonstratives and never accompany a noun («Esto es mío»). That is also why they never take an accent.',
          ca: 'Sí, sempre: són demostratius neutres i mai no acompanyen un substantiu («Esto es mío»). Per això tampoc no porten accent.',
        },
      },
      {
        p: { es: '¿Cuándo lleva tilde un pronombre?', en: 'When does a pronoun take an accent?', ca: 'Quan porta accent un pronom?' },
        r: {
          es: 'Los interrogativos y exclamativos la llevan siempre (qué, quién, cuál, cuánto), también en preguntas indirectas: «No sé quién vino». Los personales tónicos la llevan para distinguirse de otras palabras: tú (tu casa), él (el coche), mí (mi libro).',
          en: 'Interrogatives and exclamatives always do (qué, quién, cuál, cuánto), also in indirect questions: «No sé quién vino». Stressed personal pronouns take one to tell them apart from other words: tú (tu casa), él (el coche), mí (mi libro).',
          ca: 'Els interrogatius i exclamatius el porten sempre (qué, quién, cuál, cuánto), també en preguntes indirectes: «No sé quién vino». Els personals tònics el porten per distingir-se d’altres paraules: tú (tu casa), él (el coche), mí (mi libro).',
        },
      },
    ],
  },

  'adverbios': {
    metaTitle: {
      es: 'Los adverbios: qué son, tipos y ejemplos (con tabla)',
      en: 'Spanish adverbs: what they are, types and examples (with table)',
      ca: 'Els adverbis en castellà: què són, tipus i exemples (amb taula)',
    },
    metaDesc: {
      es: 'Qué es un adverbio y sus tipos con ejemplos: lugar, tiempo, modo, cantidad, afirmación, negación y duda. Adverbios en -mente, adverbio o adjetivo, y test.',
      en: 'What a Spanish adverb is and its types with examples: place, time, manner, quantity, affirmation, negation and doubt. -mente adverbs, adverb or adjective, and a test.',
      ca: 'Què és un adverbi i els seus tipus amb exemples: lloc, temps, manera, quantitat, afirmació, negació i dubte. Adverbis en -mente, adverbi o adjectiu, i test.',
    },
    resumen: {
      es: [
        'El adverbio es una palabra invariable (no cambia de género ni de número) que modifica a un verbo, a un adjetivo o a otro adverbio, para expresar circunstancias: llegó tarde, muy alto, bastante bien. Responde a preguntas como cómo, cuándo, dónde o cuánto.',
        'Se clasifican según lo que expresan: de lugar (aquí, cerca), de tiempo (ayer, siempre), de modo (bien, deprisa), de cantidad (mucho, poco), de afirmación (sí, también), de negación (no, nunca) y de duda (quizás). Muchos adverbios de modo se forman añadiendo -mente a un adjetivo: rápida → rápidamente.',
      ],
      en: [
        'The adverb is an invariable word (it does not change gender or number) that modifies a verb, an adjective or another adverb, to express circumstances: llegó tarde, muy alto, bastante bien. It answers questions like how, when, where or how much.',
        'They are classified by what they express: place (aquí, cerca), time (ayer, siempre), manner (bien, deprisa), quantity (mucho, poco), affirmation (sí, también), negation (no, nunca) and doubt (quizás). Many manner adverbs are formed by adding -mente to an adjective: rápida → rápidamente.',
      ],
      ca: [
        'L\'adverbi és una paraula invariable (no canvia de gènere ni de nombre) que modifica un verb, un adjectiu o un altre adverbi, per expressar circumstàncies: llegó tarde, muy alto, bastante bien. Respon a preguntes com ara com, quan, on o quant.',
        'Es classifiquen segons el que expressen: de lloc (aquí, cerca), de temps (ayer, siempre), de manera (bien, deprisa), de quantitat (mucho, poco), d\'afirmació (sí, también), de negació (no, nunca) i de dubte (quizás). Molts adverbis de manera es formen afegint -mente a un adjectiu: rápida → rápidamente.',
      ],
    },
    puntosClave: {
      es: [
        'El adverbio es invariable: no tiene género ni número.',
        'Modifica a un verbo, un adjetivo u otro adverbio.',
        'Responde a cómo, cuándo, dónde y cuánto.',
        'De lugar (aquí), de tiempo (ayer), de modo (bien).',
        'De cantidad (mucho), de afirmación (sí), de negación (no), de duda (quizás).',
        'Muchos de modo se forman con -mente (lentamente).',
        'Aportan circunstancias a la acción.',
      ],
      en: [
        'The adverb is invariable: it has no gender or number.',
        'It modifies a verb, an adjective or another adverb.',
        'It answers how, when, where and how much.',
        'Place (aquí), time (ayer), manner (bien).',
        'Quantity (mucho), affirmation (sí), negation (no), doubt (quizás).',
        'Many manner ones are formed with -mente (lentamente).',
        'They add circumstances to the action.',
      ],
      ca: [
        'L\'adverbi és invariable: no té gènere ni nombre.',
        'Modifica un verb, un adjectiu o un altre adverbi.',
        'Respon a com, quan, on i quant.',
        'De lloc (aquí), de temps (ayer), de manera (bien).',
        'De quantitat (mucho), d\'afirmació (sí), de negació (no), de dubte (quizás).',
        'Molts de manera es formen amb -mente (lentamente).',
        'Aporten circumstàncies a l\'acció.',
      ],
    },
    secciones: [
      {
        titulo: {
          es: 'Tipos de adverbios con ejemplos',
          en: 'Types of adverb with examples',
          ca: 'Tipus d’adverbis amb exemples',
        },
        tabla: {
          columnas: {
            es: ['Tipo', 'Ejemplos', 'En una frase'],
            en: ['Type', 'Examples', 'In a sentence'],
            ca: ['Tipus', 'Exemples', 'En una frase'],
          },
          filas: [
            [
              { es: 'De lugar', en: 'Place', ca: 'De lloc' },
              'aquí, ahí, allí, cerca, lejos, arriba, abajo, dentro, fuera, delante, detrás',
              '«Vivo cerca.»',
            ],
            [
              { es: 'De tiempo', en: 'Time', ca: 'De temps' },
              'hoy, ayer, mañana, ahora, luego, antes, después, pronto, tarde, todavía, ya, siempre',
              '«Siempre llega tarde.»',
            ],
            [
              { es: 'De modo', en: 'Manner', ca: 'De manera' },
              'bien, mal, así, deprisa, despacio, regular, rápidamente',
              '«Canta muy bien.»',
            ],
            [
              { es: 'De cantidad', en: 'Quantity', ca: 'De quantitat' },
              'mucho, poco, muy, bastante, demasiado, más, menos, casi, tan',
              '«Come demasiado.»',
            ],
            [
              { es: 'De afirmación', en: 'Affirmation', ca: 'D’afirmació' },
              'sí, también, ciertamente, efectivamente',
              '«Yo también voy.»',
            ],
            [{ es: 'De negación', en: 'Negation', ca: 'De negació' }, 'no, nunca, jamás, tampoco', '«No lo sé.»'],
            [
              { es: 'De duda', en: 'Doubt', ca: 'De dubte' },
              'quizá, quizás, acaso, posiblemente, probablemente',
              '«Quizá llueva.»',
            ],
            [
              {
                es: 'Interrogativos y exclamativos',
                en: 'Interrogative and exclamative',
                ca: 'Interrogatius i exclamatius',
              },
              'dónde, cuándo, cómo, cuánto',
              '«¿Dónde vives?»',
            ],
          ],
        },
      },
      {
        titulo: {
          es: 'Los adverbios terminados en -mente',
          en: 'Adverbs ending in -mente',
          ca: 'Els adverbis acabats en -mente',
        },
        lista: {
          es: [
            'Se forman añadiendo -mente a la forma femenina del adjetivo: rápida → rápidamente, lenta → lentamente.',
            'Si el adjetivo no cambia en femenino, se añade tal cual: fácil → fácilmente, feliz → felizmente.',
            'Conservan la tilde del adjetivo, si la tiene: rápido → rápidamente, cortés → cortésmente; útil → útilmente.',
            'Si van varios seguidos, solo el último lleva -mente: «Habló clara y tranquilamente».',
          ],
          en: [
            'They are formed by adding -mente to the feminine form of the adjective: rápida → rápidamente, lenta → lentamente.',
            'If the adjective has no separate feminine, it is added as it is: fácil → fácilmente, feliz → felizmente.',
            'They keep the adjective’s written accent, if it has one: rápido → rápidamente, cortés → cortésmente; útil → útilmente.',
            'If several come in a row, only the last one takes -mente: «Habló clara y tranquilamente».',
          ],
          ca: [
            'Es formen afegint -mente a la forma femenina de l’adjectiu: rápida → rápidamente, lenta → lentamente.',
            'Si l’adjectiu no canvia en femení, s’hi afegeix tal qual: fácil → fácilmente, feliz → felizmente.',
            'Conserven l’accent de l’adjectiu, si en té: rápido → rápidamente, cortés → cortésmente; útil → útilmente.',
            'Si en van uns quants seguits, només l’últim porta -mente: «Habló clara y tranquilamente».',
          ],
        },
      },
      {
        titulo: { es: '¿Adverbio o adjetivo?', en: 'Adverb or adjective?', ca: 'Adverbi o adjectiu?' },
        texto: {
          es: [
            'Algunas palabras pueden ser las dos cosas. La pista es la concordancia: el adjetivo acompaña a un sustantivo y cambia con él; el adverbio modifica al verbo y no cambia nunca.',
          ],
          en: [
            'Some words can be either. The clue is agreement: the adjective goes with a noun and changes with it; the adverb modifies the verb and never changes.',
          ],
          ca: [
            'Algunes paraules poden ser totes dues coses. La pista és la concordança: l’adjectiu acompanya un substantiu i canvia amb ell; l’adverbi modifica el verb i no canvia mai.',
          ],
        },
        tabla: {
          columnas: {
            es: ['Adjetivo (concuerda)', 'Adverbio (invariable)'],
            en: ['Adjective (agrees)', 'Adverb (invariable)'],
            ca: ['Adjectiu (concorda)', 'Adverbi (invariable)'],
          },
          filas: [
            ['«Unos coches rápidos.»', '«Ellas corren rápido.»'],
            ['«Hay mucha gente.»', '«Come mucho.»'],
            ['«Media naranja.»', '«Está medio dormida.» (no «media dormida»)'],
            ['«Un examen claro.»', '«Habla claro.»'],
          ],
        },
      },
      {
        titulo: { es: 'Locuciones adverbiales', en: 'Adverbial phrases', ca: 'Locucions adverbials' },
        texto: {
          es: [
            'Son grupos de palabras que funcionan juntos como un solo adverbio: a menudo, de repente, de vez en cuando, sin duda, tal vez, a lo mejor, a ciegas, en seguida. En el análisis de la oración se marcan como una sola pieza.',
          ],
          en: [
            'They are groups of words that work together as a single adverb: a menudo, de repente, de vez en cuando, sin duda, tal vez, a lo mejor, a ciegas, en seguida. In sentence analysis they are marked as one unit.',
          ],
          ca: [
            'Són grups de paraules que funcionen junts com un sol adverbi: a menudo, de repente, de vez en cuando, sin duda, tal vez, a lo mejor, a ciegas, en seguida. En l’anàlisi de l’oració es marquen com una sola peça.',
          ],
        },
      },
    ],
    preguntas: [
      {
        p: { es: '¿Qué es un adverbio?', en: 'What is an adverb?', ca: 'Què és un adverbi?' },
        r: {
          es: 'Es una palabra invariable que acompaña a un verbo, a un adjetivo o a otro adverbio para añadir una circunstancia: cómo, cuándo, dónde o cuánto. En «Llegó muy tarde», tarde dice cuándo y muy, cuánto.',
          en: 'It is an invariable word that goes with a verb, an adjective or another adverb to add a circumstance: how, when, where or how much. In «Llegó muy tarde», tarde says when and muy, how much.',
          ca: 'És una paraula invariable que acompanya un verb, un adjectiu o un altre adverbi per afegir una circumstància: com, quan, on o quant. A «Llegó muy tarde», tarde diu quan i muy, quant.',
        },
      },
      {
        p: {
          es: '¿Qué tipo de adverbio es «siempre»?',
          en: 'What type of adverb is «siempre»?',
          ca: 'Quin tipus d’adverbi és «siempre»?',
        },
        r: {
          es: 'De tiempo: dice cuándo o con qué frecuencia pasa algo («Siempre desayuno tostadas»). Nunca y jamás también hablan del tiempo, pero se clasifican como de negación.',
          en: 'Time: it says when or how often something happens («Siempre desayuno tostadas»). Nunca and jamás also refer to time, but are classed as negation.',
          ca: 'De temps: diu quan o amb quina freqüència passa una cosa («Siempre desayuno tostadas»). Nunca i jamás també parlen del temps, però es classifiquen com de negació.',
        },
      },
      {
        p: {
          es: '¿«Muy» y «mucho» son lo mismo?',
          en: 'Are «muy» and «mucho» the same?',
          ca: '«Muy» i «mucho» són el mateix?',
        },
        r: {
          es: 'Los dos son de cantidad, pero muy va delante de adjetivos y adverbios («muy alto», «muy bien») y mucho acompaña al verbo («Estudia mucho»). Por eso no se dice «muy estudia».',
          en: 'Both express quantity, but muy goes before adjectives and adverbs («muy alto», «muy bien») and mucho goes with the verb («Estudia mucho»). That is why «muy estudia» is wrong.',
          ca: 'Tots dos són de quantitat, però muy va davant d’adjectius i adverbis («muy alto», «muy bien») i mucho acompanya el verb («Estudia mucho»). Per això no es diu «muy estudia».',
        },
      },
      {
        p: {
          es: '¿Qué función hace el adverbio en la oración?',
          en: 'What role does the adverb play in the sentence?',
          ca: 'Quina funció fa l’adverbi a l’oració?',
        },
        r: {
          es: 'Normalmente es complemento circunstancial: en «Mañana iré al cine», mañana es complemento circunstancial de tiempo.',
          en: 'Usually it is an adverbial complement: in «Mañana iré al cine», mañana is an adverbial complement of time.',
          ca: 'Normalment és complement circumstancial: a «Mañana iré al cine», mañana és complement circumstancial de temps.',
        },
      },
    ],
  },

  'nexos': {
    metaTitle: {
      es: 'Los Nexos: conjunciones y preposiciones — resumen y ejercicios',
      en: 'Spanish Connectors: conjunctions and prepositions — a summary',
      ca: 'Els Nexos: conjuncions i preposicions — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué son los nexos, las conjunciones (coordinantes y subordinantes) y las preposiciones, y cómo enlazan las palabras y las oraciones. Resumen y test.',
      en: 'What Spanish connectors are, conjunctions (coordinating and subordinating) and prepositions, and how they link words and clauses. Summary and test.',
      ca: 'Què són els nexos, les conjuncions (coordinants i subordinants) i les preposicions, i com enllacen les paraules i les oracions. Resum i test.',
    },
    resumen: {
      es: [
        'Los nexos son las palabras que sirven para unir: enlazan palabras dentro de una oración u oraciones entre sí. Los principales son las conjunciones (y, o, pero, porque) y las preposiciones (a, de, con, para), que también son palabras invariables.',
        'Las conjunciones pueden ser coordinantes, que unen elementos del mismo nivel (pan y queso; corre pero se cansa), o subordinantes, que hacen depender una oración de otra (vino porque llovía). Las preposiciones introducen complementos (el libro de Ana). Elegir bien los nexos es lo que hace que un texto quede bien enlazado y se entienda.',
      ],
      en: [
        'Connectors ("nexos") are the words used to join: they link words within a sentence or clauses to each other. The main ones are conjunctions (y, o, pero, porque) and prepositions (a, de, con, para), which are also invariable words.',
        'Conjunctions can be coordinating, joining elements of the same level (pan y queso; corre pero se cansa), or subordinating, making one clause depend on another (vino porque llovía). Prepositions introduce complements (el libro de Ana). Choosing connectors well is what makes a text well linked and understandable.',
      ],
      ca: [
        'Els nexos són les paraules que serveixen per unir: enllacen paraules dins d\'una oració o oracions entre si. Els principals són les conjuncions (y, o, pero, porque) i les preposicions (a, de, con, para), que també són paraules invariables.',
        'Les conjuncions poden ser coordinants, que uneixen elements del mateix nivell (pan y queso; corre pero se cansa), o subordinants, que fan dependre una oració d\'una altra (vino porque llovía). Les preposicions introdueixen complements (el libro de Ana). Triar bé els nexos és el que fa que un text quedi ben enllaçat i s\'entengui.',
      ],
    },
    puntosClave: {
      es: [
        'Los nexos unen palabras u oraciones.',
        'Son palabras invariables.',
        'Conjunciones: y, o, pero, porque, aunque…',
        'Preposiciones: a, de, con, en, por, para…',
        'Coordinantes unen elementos del mismo nivel (y, o, pero).',
        'Subordinantes hacen que una oración dependa de otra (porque, que).',
        'Bien usados, dan cohesión y claridad al texto.',
      ],
      en: [
        'Connectors join words or clauses.',
        'They are invariable words.',
        'Conjunctions: y, o, pero, porque, aunque…',
        'Prepositions: a, de, con, en, por, para…',
        'Coordinating ones join elements of the same level (y, o, pero).',
        'Subordinating ones make one clause depend on another (porque, que).',
        'Well used, they give the text cohesion and clarity.',
      ],
      ca: [
        'Els nexos uneixen paraules o oracions.',
        'Són paraules invariables.',
        'Conjuncions: y, o, pero, porque, aunque…',
        'Preposicions: a, de, con, en, por, para…',
        'Coordinants uneixen elements del mateix nivell (y, o, pero).',
        'Subordinants fan que una oració depengui d\'una altra (porque, que).',
        'Ben usats, donen cohesió i claredat al text.',
      ],
    },
  },

  'sintaxis': {
    metaTitle: {
      es: 'La Sintaxis: sujeto, predicado y complementos — resumen y ejercicios',
      en: 'Spanish Syntax: subject, predicate and complements — a summary',
      ca: 'La Sintaxi: subjecte, predicat i complements — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la sintaxis y cómo analizar una oración: el sujeto, el predicado y los complementos (directo, indirecto, circunstanciales, atributo). Resumen y test.',
      en: 'What Spanish syntax is and how to analyse a sentence: the subject, the predicate and the complements (direct, indirect, adverbial, attribute). Summary and test.',
      ca: 'Què és la sintaxi i com analitzar una oració: el subjecte, el predicat i els complements (directe, indirecte, circumstancials, atribut). Resum i test.',
    },
    resumen: {
      es: [
        'La sintaxis es la parte de la gramática que estudia cómo se combinan las palabras para formar oraciones y qué función cumple cada una. Analizar sintácticamente una oración es identificar sus partes: sobre todo el sujeto (de quién se dice algo) y el predicado (lo que se dice de él).',
        'El núcleo del sujeto suele ser un sustantivo o un pronombre, y el del predicado es siempre el verbo. Dentro del predicado hay complementos que completan el significado del verbo: el complemento directo (compró pan), el indirecto (a su hermano), los circunstanciales (por la mañana) y el atributo (con los verbos ser, estar y parecer).',
      ],
      en: [
        'Syntax is the part of grammar that studies how words combine to form sentences and what function each one has. To analyse a sentence syntactically is to identify its parts: above all the subject (whom something is said about) and the predicate (what is said about it).',
        'The core of the subject is usually a noun or a pronoun, and the core of the predicate is always the verb. Within the predicate there are complements that complete the verb\'s meaning: the direct object (compró pan), the indirect object (a su hermano), the adverbials (por la mañana) and the attribute (with the verbs ser, estar and parecer).',
      ],
      ca: [
        'La sintaxi és la part de la gramàtica que estudia com es combinen les paraules per formar oracions i quina funció fa cadascuna. Analitzar sintàcticament una oració és identificar-ne les parts: sobretot el subjecte (de qui es diu una cosa) i el predicat (el que se\'n diu).',
        'El nucli del subjecte sol ser un substantiu o un pronom, i el del predicat és sempre el verb. Dins del predicat hi ha complements que completen el significat del verb: el complement directe (compró pan), l\'indirecte (a su hermano), els circumstancials (por la mañana) i l\'atribut (amb els verbs ser, estar i parecer).',
      ],
    },
    puntosClave: {
      es: [
        'La sintaxis estudia cómo se combinan las palabras en la oración.',
        'Analizar es identificar la función de cada parte.',
        'Sujeto: de quién se dice algo (núcleo: sustantivo o pronombre).',
        'Predicado: lo que se dice del sujeto (núcleo: el verbo).',
        'Complemento directo (compró pan) e indirecto (a su hermano).',
        'Complementos circunstanciales: de tiempo, lugar, modo…',
        'El atributo aparece con ser, estar y parecer.',
      ],
      en: [
        'Syntax studies how words combine in the sentence.',
        'To analyse is to identify the function of each part.',
        'Subject: whom something is said about (core: noun or pronoun).',
        'Predicate: what is said about the subject (core: the verb).',
        'Direct object (compró pan) and indirect object (a su hermano).',
        'Adverbial complements: of time, place, manner…',
        'The attribute appears with ser, estar and parecer.',
      ],
      ca: [
        'La sintaxi estudia com es combinen les paraules a l\'oració.',
        'Analitzar és identificar la funció de cada part.',
        'Subjecte: de qui es diu una cosa (nucli: substantiu o pronom).',
        'Predicat: el que es diu del subjecte (nucli: el verb).',
        'Complement directe (compró pan) i indirecte (a su hermano).',
        'Complements circumstancials: de temps, lloc, manera…',
        'L\'atribut apareix amb ser, estar i parecer.',
      ],
    },
  },

  'morfologia': {
    metaTitle: {
      es: 'La Morfología: clases de palabras y sus partes — resumen y ejercicios',
      en: 'Spanish Morphology: word classes and their parts — a summary',
      ca: 'La Morfologia: classes de paraules i les seves parts — resum i exercicis',
    },
    metaDesc: {
      es: 'Qué es la morfología y cómo analizar una palabra: su clase, sus rasgos y sus partes (raíz o lexema, morfemas, prefijos y sufijos). Resumen y test.',
      en: 'What Spanish morphology is and how to analyse a word: its class, its features and its parts (root or lexeme, morphemes, prefixes and suffixes). Summary and test.',
      ca: 'Què és la morfologia i com analitzar una paraula: la seva classe, els seus trets i les seves parts (arrel o lexema, morfemes, prefixos i sufixos). Resum i test.',
    },
    resumen: {
      es: [
        'La morfología es la parte de la gramática que estudia la forma de las palabras: de qué partes están hechas y a qué clase pertenecen. Analizar morfológicamente una palabra es decir qué clase es (sustantivo, verbo, adjetivo…) y sus rasgos: género, número, tiempo, persona…',
        'Las palabras se forman con distintas piezas: la raíz o lexema, que lleva el significado principal (niñ- en niño, niña, niñez), y los morfemas, que añaden información o forman palabras nuevas. Los prefijos van delante (des-hacer) y los sufijos detrás (niñ-ez). Distinguir las clases de palabras y sus partes es la base para entender la gramática.',
      ],
      en: [
        'Morphology is the part of grammar that studies the form of words: what parts they are made of and which class they belong to. To analyse a word morphologically is to state its class (noun, verb, adjective…) and its features: gender, number, tense, person…',
        'Words are made of different pieces: the root or lexeme, which carries the main meaning (niñ- in niño, niña, niñez), and the morphemes, which add information or form new words. Prefixes go in front (des-hacer) and suffixes behind (niñ-ez). Telling apart the word classes and their parts is the basis for understanding grammar.',
      ],
      ca: [
        'La morfologia és la part de la gramàtica que estudia la forma de les paraules: de quines parts estan fetes i a quina classe pertanyen. Analitzar morfològicament una paraula és dir quina classe és (substantiu, verb, adjectiu…) i els seus trets: gènere, nombre, temps, persona…',
        'Les paraules es formen amb diferents peces: l\'arrel o lexema, que porta el significat principal (niñ- a niño, niña, niñez), i els morfemes, que afegeixen informació o formen paraules noves. Els prefixos van davant (des-hacer) i els sufixos darrere (niñ-ez). Distingir les classes de paraules i les seves parts és la base per entendre la gramàtica.',
      ],
    },
    puntosClave: {
      es: [
        'La morfología estudia la forma y las partes de las palabras.',
        'Analizar es decir la clase de palabra y sus rasgos.',
        'Clases: sustantivo, verbo, adjetivo, determinante, pronombre, adverbio…',
        'La raíz o lexema lleva el significado principal (sol- en soleado).',
        'Los morfemas añaden información (género, número…) o crean palabras.',
        'Prefijos delante (des-hacer) y sufijos detrás (cas-ita).',
        'Es la base para el análisis gramatical.',
      ],
      en: [
        'Morphology studies the form and the parts of words.',
        'To analyse is to state the word class and its features.',
        'Classes: noun, verb, adjective, determiner, pronoun, adverb…',
        'The root or lexeme carries the main meaning (sol- in soleado).',
        'Morphemes add information (gender, number…) or create words.',
        'Prefixes in front (des-hacer) and suffixes behind (cas-ita).',
        'It is the basis for grammatical analysis.',
      ],
      ca: [
        'La morfologia estudia la forma i les parts de les paraules.',
        'Analitzar és dir la classe de paraula i els seus trets.',
        'Classes: substantiu, verb, adjectiu, determinant, pronom, adverbi…',
        'L\'arrel o lexema porta el significat principal (sol- a soleado).',
        'Els morfemes afegeixen informació (gènere, nombre…) o creen paraules.',
        'Prefixos davant (des-hacer) i sufixos darrere (cas-ita).',
        'És la base per a l\'anàlisi gramatical.',
      ],
    },
  },
}

// Ampliaciones (tablas, dudas y ejercicios resueltos) de los temas que Google
// ya enseña: ver temaAmpliado.js. Se suman a lo que ya hay; metaTitle, si
// viene, sustituye al de aquí.
// Temas de ortografía (página propia desde nov-2026): ver temaOrtografia.js
for (const [slug, c] of Object.entries({ ...ORTOGRAFIA_TEMA, ...INGLES_TEMA, ...INGLES_BASICO, ...MATEMATICAS_TEMA, ...VOCABULARIO_TEMA, ...ESTUDIO_EXTRA, ...MATEMATICAS_AMPLIADO, ...TEMAS_BASICOS, estadistica })) {
  if (CONTENIDO_TEMA[slug]) throw new Error(`temaOrtografia: «${slug}» ya existe en CONTENIDO_TEMA`)
  CONTENIDO_TEMA[slug] = c
}

for (const [tema, extra] of Object.entries(AMPLIACION)) {
  const c = CONTENIDO_TEMA[tema]
  if (!c) throw new Error(`temaAmpliado: el tema «${tema}» no existe en CONTENIDO_TEMA`)
  if (extra.metaTitle) c.metaTitle = extra.metaTitle
  if (extra.secciones) c.secciones = [...(c.secciones ?? []), ...extra.secciones]
  if (extra.preguntas) c.preguntas = [...(c.preguntas ?? []), ...extra.preguntas]
  if (extra.ejercicios) c.ejercicios = [...(c.ejercicios ?? []), ...extra.ejercicios]
}

// Diciembre de 2026: segunda ampliación de páginas que Google enseña muy abajo
// (temaSeoDic.js) y lo que tenían de más las guías de estudio (temaGuias.js).
// Va aparte porque algunas ya estaban en AMPLIACION.
for (const [tema, extra] of [...Object.entries(AMPLIACION_DIC), ...Object.entries(DE_GUIAS)]) {
  const c = CONTENIDO_TEMA[tema]
  if (!c) throw new Error(`temaSeoDic: el tema «${tema}» no existe en CONTENIDO_TEMA`)
  // alPrincipio: la respuesta a lo que se busca va antes que el resto
  if (extra.secciones) c.secciones = extra.alPrincipio ? [...extra.secciones, ...(c.secciones ?? [])] : [...(c.secciones ?? []), ...extra.secciones]
  if (extra.preguntas) c.preguntas = [...(c.preguntas ?? []), ...extra.preguntas]
  if (extra.ejercicios) c.ejercicios = [...(c.ejercicios ?? []), ...extra.ejercicios]
}
