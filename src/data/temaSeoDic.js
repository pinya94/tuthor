// Ampliación de diciembre de 2026 para páginas que Google enseña pero muy
// abajo (Search Console, 28 días al 29-nov): sustantivos (posición 25),
// calor y temperatura (24), los condicionales (24) y los verbos irregulares
// (47). Se responde arriba a lo que se busca literalmente («tipos de
// sustantivos», «calor y temperatura», «zero first second third
// conditional») y se añaden ejercicios. Se suma en AMPLIACION (temaAmpliado.js).
//
// Gramática española: el material (palabras y frases) va en castellano en
// los tres idiomas; en inglés, las frases de ejemplo van en inglés.

const T = (es, en, ca) => ({ es, en, ca })

const sustantivos = {
  secciones: [
    {
      titulo: T('Cómo reconocer un sustantivo', 'How to spot a noun', 'Com reconèixer un substantiu'),
      lista: T(
        ['Admite un determinante delante: el perro, una idea, esta alegría.', 'Puede ser el núcleo del sujeto: «El perro ladra».', 'Tiene género y número: niño, niña, niños (aunque algunos no cambian: la crisis, las crisis).', 'Lo puede acompañar un adjetivo: perro grande, idea brillante.'],
        ['It can take a determiner in front: el perro, una idea, esta alegría.', 'It can be the core of the subject: «El perro ladra».', 'It has gender and number: niño, niña, niños (though some do not change: la crisis, las crisis).', 'An adjective can go with it: perro grande, idea brillante.'],
        ['Admet un determinant al davant: el perro, una idea, esta alegría.', 'Pot ser el nucli del subjecte: «El perro ladra».', 'Té gènere i nombre: niño, niña, niños (tot i que alguns no canvien: la crisis, las crisis).', 'El pot acompanyar un adjectiu: perro grande, idea brillante.'],
      ),
    },
  ],
  preguntas: [
    { p: T('¿Cuántos tipos de sustantivos hay?', 'How many types of noun are there?', 'Quants tipus de substantius hi ha?'),
      r: T('Se clasifican según cuatro criterios, en parejas: comunes y propios, concretos y abstractos, individuales y colectivos, y contables e incontables. Cada sustantivo lleva una etiqueta de cada pareja: «rebaño» es común, concreto, colectivo y contable.',
        'They are classified by four criteria, in pairs: common and proper, concrete and abstract, individual and collective, and countable and uncountable. Each noun takes one label from each pair: «rebaño» is common, concrete, collective and countable.',
        'Es classifiquen segons quatre criteris, en parelles: comuns i propis, concrets i abstractes, individuals i col·lectius, i comptables i incomptables. Cada substantiu porta una etiqueta de cada parella: «rebaño» és comú, concret, col·lectiu i comptable.') },
    { p: T('¿Qué es un sustantivo colectivo?', 'What is a collective noun?', 'Què és un substantiu col·lectiu?'),
      r: T('El que en singular nombra un conjunto de seres o cosas: rebaño (de ovejas), enjambre (de abejas), orquesta (de músicos), alumnado (de alumnos).',
        'One that names a group in the singular: rebaño (of sheep), enjambre (of bees), orquesta (of musicians), alumnado (of students).',
        'El que en singular anomena un conjunt d’éssers o coses: rebaño (d’ovelles), enjambre (d’abelles), orquesta (de músics), alumnado (d’alumnes).') },
  ],
  ejercicios: [
    { e: T('Clasifica «arroz» según los cuatro criterios.', 'Classify «arroz» by the four criteria.', 'Classifica «arroz» segons els quatre criteris.'),
      s: T('Común, concreto, individual e incontable (no se dice «tres arroces» para contar granos).', 'Common, concrete, individual and uncountable (you do not say «tres arroces» to count grains).', 'Comú, concret, individual i incomptable (no es diu «tres arroces» per comptar grans).') },
    { e: T('Clasifica «enjambre» según los cuatro criterios.', 'Classify «enjambre» by the four criteria.', 'Classifica «enjambre» segons els quatre criteris.'),
      s: T('Común, concreto, colectivo (un grupo de abejas) y contable (dos enjambres).', 'Common, concrete, collective (a group of bees) and countable (dos enjambres).', 'Comú, concret, col·lectiu (un grup d’abelles) i comptable (dos enjambres).') },
    { e: T('¿Cuál es el sustantivo núcleo del sujeto? «La vieja casa del pueblo se vendió ayer».', 'Which noun is the core of the subject? «La vieja casa del pueblo se vendió ayer».', 'Quin és el substantiu nucli del subjecte? «La vieja casa del pueblo se vendió ayer».'),
      s: T('Casa. «Pueblo» también es sustantivo, pero va dentro del complemento «del pueblo».', 'Casa. «Pueblo» is also a noun, but it sits inside the phrase «del pueblo».', 'Casa. «Pueblo» també és substantiu, però va dins del complement «del pueblo».') },
  ],
}

const calorTemperatura = {
  alPrincipio: true,
  secciones: [
    {
      titulo: T('Diferencia entre calor y temperatura', 'The difference between heat and temperature', 'Diferència entre calor i temperatura'),
      tabla: {
        columnas: T(['', 'Calor', 'Temperatura'], ['', 'Heat', 'Temperature'], ['', 'Calor', 'Temperatura']),
        filas: [
          [T('Qué es', 'What it is', 'Què és'), T('Energía que pasa de un cuerpo a otro porque están a distinta temperatura', 'Energy that flows from one body to another because they are at different temperatures', 'Energia que passa d’un cos a un altre perquè són a temperatura diferent'), T('Medida de lo rápido que se mueven, de media, las partículas', 'A measure of how fast the particles move on average', 'Mesura de com de ràpid es mouen, de mitjana, les partícules')],
          [T('Unidad (SI)', 'SI unit', 'Unitat (SI)'), T('Julio (J); también la caloría', 'Joule (J); also the calorie', 'Joule (J); també la caloria'), T('Kelvin (K); en la vida diaria, °C', 'Kelvin (K); in daily life, °C', 'Kelvin (K); a la vida diària, °C')],
          [T('Se mide con', 'Measured with', 'Es mesura amb'), T('Un calorímetro', 'A calorimeter', 'Un calorímetre'), T('Un termómetro', 'A thermometer', 'Un termòmetre')],
          [T('Depende de la cantidad', 'Depends on the amount', 'Depèn de la quantitat'), T('Sí: más masa, más calor', 'Yes: more mass, more heat', 'Sí: més massa, més calor'), T('No: un vaso y una bañera a 40 °C están igual de calientes', 'No: a glass and a bath at 40 °C are equally hot', 'No: un got i una banyera a 40 °C estan igual de calents')],
        ],
      },
    },
  ],
  preguntas: [
    { p: T('¿Cuál es la diferencia entre calor y temperatura?', 'What is the difference between heat and temperature?', 'Quina és la diferència entre calor i temperatura?'),
      r: T('La temperatura dice lo caliente que está algo (la agitación de sus partículas); el calor es la energía que pasa del cuerpo más caliente al más frío. Una bañera y un vaso de agua a 40 °C tienen la misma temperatura, pero la bañera puede dar mucho más calor.',
        'Temperature tells you how hot something is (how much its particles move); heat is the energy that flows from the hotter body to the colder one. A bath and a glass of water at 40 °C have the same temperature, but the bath can give out much more heat.',
        'La temperatura diu com de calent és una cosa (l’agitació de les partícules); la calor és l’energia que passa del cos més calent al més fred. Una banyera i un got d’aigua a 40 °C tenen la mateixa temperatura, però la banyera pot donar molta més calor.') },
    { p: T('¿Por qué el metal parece más frío que la madera si están a la misma temperatura?', 'Why does metal feel colder than wood at the same temperature?', 'Per què el metall sembla més fred que la fusta si són a la mateixa temperatura?'),
      r: T('Porque el metal conduce muy bien el calor y se lo lleva de la mano más deprisa; la madera es aislante. Los dos están a la misma temperatura: lo que notamos es el calor que perdemos.',
        'Because metal conducts heat very well and draws it out of your hand faster; wood is an insulator. Both are at the same temperature: what we feel is the heat we lose.',
        'Perquè el metall condueix molt bé la calor i se l’emporta de la mà més de pressa; la fusta és aïllant. Tots dos són a la mateixa temperatura: el que notem és la calor que perdem.') },
  ],
}

const conditionals = {
  secciones: [
    {
      titulo: T('¿Cuál uso? Zero, first, second, third y mixed', 'Which one? Zero, first, second, third and mixed', 'Quin faig servir? Zero, first, second, third i mixed'),
      lista: T(
        ['Zero: lo que pasa siempre. If you heat ice, it melts.', 'First: algo posible en el futuro. If it rains tomorrow, we’ll stay in.', 'Second: algo imaginario o poco probable ahora. If I won the lottery, I’d travel the world.', 'Third: el pasado que ya no se puede cambiar. If I had studied, I would have passed.', 'Mixed: condición pasada con resultado presente. If I had taken the map, I wouldn’t be lost now.'],
        ['Zero: what always happens. If you heat ice, it melts.', 'First: something possible in the future. If it rains tomorrow, we’ll stay in.', 'Second: something imaginary or unlikely now. If I won the lottery, I’d travel the world.', 'Third: the past, which can no longer change. If I had studied, I would have passed.', 'Mixed: a past condition with a present result. If I had taken the map, I wouldn’t be lost now.'],
        ['Zero: el que passa sempre. If you heat ice, it melts.', 'First: una cosa possible en el futur. If it rains tomorrow, we’ll stay in.', 'Second: una cosa imaginària o poc probable ara. If I won the lottery, I’d travel the world.', 'Third: el passat que ja no es pot canviar. If I had studied, I would have passed.', 'Mixed: condició passada amb resultat present. If I had taken the map, I wouldn’t be lost now.'],
      ),
    },
  ],
  preguntas: [
    { p: T('¿Por qué se dice «If I were you» y no «If I was you»?', 'Why «If I were you» and not «If I was you»?', 'Per què es diu «If I were you» i no «If I was you»?'),
      r: T('En el second conditional se usa were con todas las personas en el inglés cuidado y en los exámenes. «If I was» se oye en la conversación, pero «If I were you» es una expresión fija para dar consejos.',
        'In the second conditional, were is used with every person in careful English and in exams. «If I was» is heard in conversation, but «If I were you» is a set phrase for giving advice.',
        'Al second conditional es fa servir were amb totes les persones en l’anglès acurat i als exàmens. «If I was» se sent en la conversa, però «If I were you» és una expressió fixa per donar consells.') },
    { p: T('¿Qué significa unless?', 'What does unless mean?', 'Què vol dir unless?'),
      r: T('«A menos que»: equivale a if not. Unless you hurry, you’ll miss the bus = If you don’t hurry, you’ll miss the bus.',
        'It means if not. Unless you hurry, you’ll miss the bus = If you don’t hurry, you’ll miss the bus.',
        '«Tret que»: equival a if not. Unless you hurry, you’ll miss the bus = If you don’t hurry, you’ll miss the bus.') },
  ],
  ejercicios: [
    { e: 'If I ___ (take) the map, I ___ (not be) lost now.', s: T('had taken / wouldn’t be (mixed: la condición es pasada y el resultado, presente).', 'had taken / wouldn’t be (mixed: the condition is past and the result present).', 'had taken / wouldn’t be (mixed: la condició és passada i el resultat, present).') },
    { e: T('Reescribe con unless: «If you don’t study, you won’t pass».', 'Rewrite with unless: «If you don’t study, you won’t pass».', 'Reescriu amb unless: «If you don’t study, you won’t pass».'), s: 'Unless you study, you won’t pass.' },
    { e: T('¿Zero o first? «If you mix blue and yellow, you ___ (get) green».', 'Zero or first? «If you mix blue and yellow, you ___ (get) green».', 'Zero o first? «If you mix blue and yellow, you ___ (get) green».'), s: T('get: es zero conditional, porque siempre pasa.', 'get: it is the zero conditional, because it always happens.', 'get: és zero conditional, perquè sempre passa.') },
  ],
}

const irregularVerbs = {
  alPrincipio: true,
  secciones: [
    {
      titulo: T('Los 15 verbos irregulares más usados', 'The 15 most common irregular verbs', 'Els 15 verbs irregulars més usats'),
      tabla: {
        columnas: T(['Infinitivo', 'Pasado', 'Participio', 'Significado'], ['Infinitive', 'Past simple', 'Past participle', 'Meaning (Spanish)'], ['Infinitiu', 'Passat', 'Participi', 'Significat']),
        filas: [
          ['be', 'was / were', 'been', T('ser, estar', 'ser, estar', 'ser, estar')],
          ['have', 'had', 'had', T('tener', 'tener', 'tenir')],
          ['do', 'did', 'done', T('hacer', 'hacer', 'fer')],
          ['say', 'said', 'said', T('decir', 'decir', 'dir')],
          ['go', 'went', 'gone', T('ir', 'ir', 'anar')],
          ['get', 'got', 'got', T('conseguir, llegar', 'conseguir, llegar', 'aconseguir, arribar')],
          ['make', 'made', 'made', T('hacer, fabricar', 'hacer, fabricar', 'fer, fabricar')],
          ['know', 'knew', 'known', T('saber, conocer', 'saber, conocer', 'saber, conèixer')],
          ['think', 'thought', 'thought', T('pensar', 'pensar', 'pensar')],
          ['take', 'took', 'taken', T('tomar, coger', 'tomar, coger', 'prendre, agafar')],
          ['see', 'saw', 'seen', T('ver', 'ver', 'veure')],
          ['come', 'came', 'come', T('venir', 'venir', 'venir')],
          ['give', 'gave', 'given', T('dar', 'dar', 'donar')],
          ['find', 'found', 'found', T('encontrar', 'encontrar', 'trobar')],
          ['tell', 'told', 'told', T('contar, decir', 'contar, decir', 'explicar, dir')],
        ],
      },
    },
  ],
  preguntas: [
    { p: T('¿Cuántos verbos irregulares hay en inglés?', 'How many irregular verbs are there in English?', 'Quants verbs irregulars hi ha en anglès?'),
      r: T('Unos 200, pero los que se usan de verdad son poco más de un centenar. Esta página recoge los 105 más frecuentes, ordenados por grupos.',
        'Around 200, but the ones actually in everyday use are just over a hundred. This page lists the 105 most common, sorted into groups.',
        'Uns 200, però els que es fan servir de veritat són poc més d’un centenar. Aquesta pàgina recull els 105 més freqüents, ordenats per grups.') },
    { p: T('¿Cuál es la mejor forma de aprenderlos?', 'What is the best way to learn them?', 'Quina és la millor manera d’aprendre’ls?'),
      r: T('Por grupos que siguen el mismo patrón (las tres formas iguales, pasado igual al participio…), como en las tablas de esta página, y usándolos en frases en vez de recitar la lista.',
        'In groups that follow the same pattern (all three forms the same, past equal to the participle…), as in the tables on this page, and by using them in sentences rather than reciting the list.',
        'Per grups que segueixen el mateix patró (les tres formes iguals, passat igual al participi…), com a les taules d’aquesta pàgina, i fent-los servir en frases en lloc de recitar la llista.') },
  ],
}

export const AMPLIACION_DIC = { sustantivos, 'calor-temperatura': calorTemperatura, conditionals, 'irregular-verbs': irregularVerbs }
