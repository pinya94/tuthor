// Grandes Hitos de la Historia — banco de preguntas del examen de teoría (Primaria).
// Mismos hechos que la página de estudio del tema (estudioTemaContenido.js).
function q(id, nivel, pregunta, opciones, correcta, emoji, explicacion) {
  return { id, nivel, pregunta, opciones, correcta, emoji, explicacion }
}

export const PREGUNTAS = [
  q('hitos-01', 'primaria',
    { es: '¿Qué antigua civilización construyó las pirámides?', en: 'Which ancient civilisation built the pyramids?', ca: 'Quina civilització antiga va construir les piràmides?' },
    { es: ['El Antiguo Egipto', 'La Antigua Grecia', 'El Imperio Romano', 'Mesopotamia'], en: ['Ancient Egypt', 'Ancient Greece', 'The Roman Empire', 'Mesopotamia'], ca: ['L\'Antic Egipte', 'L\'Antiga Grècia', 'L\'Imperi Romà', 'Mesopotàmia'] },
    { es: 'El Antiguo Egipto', en: 'Ancient Egypt', ca: 'L\'Antic Egipte' },
    '🔺',
    { es: 'Los antiguos egipcios construyeron las grandes pirámides y también inventaron los jeroglíficos, un sistema de escritura con dibujos.', en: 'The ancient Egyptians built the great pyramids and also invented hieroglyphics, a writing system made of pictures.', ca: 'Els antics egipcis van construir les grans piràmides i també van inventar els jeroglífics, un sistema d\'escriptura amb dibuixos.' }),

  q('hitos-02', 'primaria',
    { es: '¿En qué antigua civilización se inventó la escritura cuneiforme?', en: 'In which ancient civilisation was cuneiform writing invented?', ca: 'En quina antiga civilització es va inventar l\'escriptura cuneïforme?' },
    { es: ['Mesopotamia', 'Egipto', 'Grecia', 'Roma'], en: ['Mesopotamia', 'Egypt', 'Greece', 'Rome'], ca: ['Mesopotàmia', 'Egipte', 'Grècia', 'Roma'] },
    { es: 'Mesopotamia', en: 'Mesopotamia', ca: 'Mesopotàmia' },
    '📜',
    { es: 'En Mesopotamia se inventó la escritura cuneiforme, una de las formas de escritura más antiguas del mundo, hecha con marcas en tablillas de barro.', en: 'Cuneiform writing was invented in Mesopotamia, one of the oldest writing systems in the world, made with marks on clay tablets.', ca: 'A Mesopotàmia es va inventar l\'escriptura cuneïforme, una de les formes d\'escriptura més antigues del món, feta amb marques en tauletes de fang.' }),

  q('hitos-03', 'primaria',
    { es: '¿Qué antigua civilización inventó la democracia?', en: 'Which ancient civilisation invented democracy?', ca: 'Quina antiga civilització va inventar la democràcia?' },
    { es: ['La Antigua Grecia', 'El Antiguo Egipto', 'Mesopotamia', 'El Imperio Romano'], en: ['Ancient Greece', 'Ancient Egypt', 'Mesopotamia', 'The Roman Empire'], ca: ['L\'Antiga Grècia', 'L\'Antic Egipte', 'Mesopotàmia', 'L\'Imperi Romà'] },
    { es: 'La Antigua Grecia', en: 'Ancient Greece', ca: 'L\'Antiga Grècia' },
    '🏛️',
    { es: 'La Antigua Grecia nos dio la democracia (que los ciudadanos voten las decisiones) y también fue cuna de grandes filósofos.', en: 'Ancient Greece gave us democracy (citizens voting on decisions) and was also the birthplace of great philosophers.', ca: 'L\'Antiga Grècia ens va donar la democràcia (que els ciutadans votin les decisions) i també va ser bressol de grans filòsofs.' }),

  q('hitos-04', 'primaria',
    { es: '¿En qué año llegó Cristóbal Colón a América?', en: 'In what year did Christopher Columbus reach America?', ca: 'En quin any va arribar Cristòfor Colom a Amèrica?' },
    { es: ['1492', '1450', '1519', '1969'], en: ['1492', '1450', '1519', '1969'], ca: ['1492', '1450', '1519', '1969'] },
    { es: '1492', en: '1492', ca: '1492' },
    '⛵',
    {
      es: 'Cristóbal Colón llegó a América en 1492. No lo confundas con Magallanes y Elcano: su expedición dio la primera vuelta al mundo entre 1519 y 1522.',
      en: 'Christopher Columbus reached America in 1492. Do not confuse him with Magellan and Elcano: their expedition made the first voyage around the world between 1519 and 1522.',
      ca: 'Cristòfor Colom va arribar a Amèrica el 1492. No el confonguis amb Magallanes i Elcano: la seva expedició va fer la primera volta al món entre el 1519 i el 1522.',
    }),

  q('hitos-05', 'primaria',
    { es: '¿Quién inventó en Europa la imprenta de tipos móviles, hacia 1450?', en: 'Who invented the movable-type printing press in Europe, around 1450?', ca: 'Qui va inventar a Europa la impremta de tipus mòbils, cap al 1450?' },
    { es: ['Gutenberg', 'Colón', 'Galileo', 'Newton'], en: ['Gutenberg', 'Columbus', 'Galileo', 'Newton'], ca: ['Gutenberg', 'Colom', 'Galileu', 'Newton'] },
    { es: 'Gutenberg', en: 'Gutenberg', ca: 'Gutenberg' },
    '📚',
    {
      es: 'Con los tipos móviles de Gutenberg se pudieron hacer libros mucho más rápido y barato: un cambio enorme para la historia del conocimiento. En China y en Corea ya se imprimía desde siglos antes.',
      en: 'With Gutenberg\'s movable type, books could be made much faster and cheaper: a huge change for the history of knowledge. In China and Korea people had already been printing for centuries.',
      ca: 'Amb els tipus mòbils de Gutenberg es van poder fer llibres molt més de pressa i més barats: un canvi enorme per a la història del coneixement. A la Xina i a Corea ja s\'imprimia des de feia segles.',
    }),

  q('hitos-06', 'primaria',
    { es: '¿Qué expedición dio la primera vuelta al mundo (1519-1522)?', en: 'Which expedition made the first voyage around the world (1519-1522)?', ca: 'Quina expedició va fer la primera volta al món (1519-1522)?' },
    {
      es: ['La de Magallanes y Elcano', 'La de Cristóbal Colón', 'La de Vasco da Gama', 'La de Marco Polo'],
      en: ['Magellan and Elcano\'s', 'Christopher Columbus\'s', 'Vasco da Gama\'s', 'Marco Polo\'s'],
      ca: ['La de Magallanes i Elcano', 'La de Cristòfor Colom', 'La de Vasco da Gama', 'La de Marco Polo'],
    },
    { es: 'La de Magallanes y Elcano', en: 'Magellan and Elcano\'s', ca: 'La de Magallanes i Elcano' },
    '🌍',
    {
      es: 'Magallanes salió de España en 1519 con cinco barcos. Murió en Filipinas en 1521, y Juan Sebastián Elcano terminó el viaje en 1522 con una sola nave, la Victoria. Fue la prueba práctica de que la Tierra es redonda.',
      en: 'Magellan set sail from Spain in 1519 with five ships. He died in the Philippines in 1521, and Juan Sebastián Elcano finished the voyage in 1522 with a single ship, the Victoria. It was practical proof that the Earth is round.',
      ca: 'Magallanes va sortir d\'Espanya el 1519 amb cinc vaixells. Va morir a les Filipines el 1521, i Juan Sebastián Elcano va acabar el viatge el 1522 amb una sola nau, la Victoria. Va ser la prova pràctica que la Terra és rodona.',
    }),

  q('hitos-07', 'primaria',
    { es: '¿Qué científico empezó a observar el cielo con un telescopio en 1609?', en: 'Which scientist began observing the sky with a telescope in 1609?', ca: 'Quin científic va començar a observar el cel amb un telescopi el 1609?' },
    { es: ['Galileo', 'Newton', 'Colón', 'Gutenberg'], en: ['Galileo', 'Newton', 'Columbus', 'Gutenberg'], ca: ['Galileu', 'Newton', 'Colom', 'Gutenberg'] },
    { es: 'Galileo', en: 'Galileo', ca: 'Galileu' },
    '🔭',
    {
      es: 'El telescopio se había inventado un año antes en los Países Bajos. Galileo lo mejoró y lo apuntó al cielo: vio montañas en la Luna y cuatro lunas alrededor de Júpiter, y dio un gran impulso a la revolución científica.',
      en: 'The telescope had been invented a year earlier in the Netherlands. Galileo improved it and pointed it at the sky: he saw mountains on the Moon and four moons around Jupiter, and gave a great boost to the scientific revolution.',
      ca: 'El telescopi s\'havia inventat un any abans als Països Baixos. Galileu el va millorar i el va apuntar cap al cel: va veure muntanyes a la Lluna i quatre llunes al voltant de Júpiter, i va donar un gran impuls a la revolució científica.',
    }),

  q('hitos-08', 'primaria',
    { es: '¿Cuándo tuvo lugar la Primera Guerra Mundial?', en: 'When did the First World War take place?', ca: 'Quan va tenir lloc la Primera Guerra Mundial?' },
    { es: ['1914-1918', '1939-1945', '1969-1975', '1989-1991'], en: ['1914-1918', '1939-1945', '1969-1975', '1989-1991'], ca: ['1914-1918', '1939-1945', '1969-1975', '1989-1991'] },
    { es: '1914-1918', en: '1914-1918', ca: '1914-1918' },
    '⚔️',
    {
      es: 'La Primera Guerra Mundial duró de 1914 a 1918. Unos veinte años después estallaría la Segunda Guerra Mundial (1939-1945).',
      en: 'The First World War lasted from 1914 to 1918. About twenty years later the Second World War would break out (1939-1945).',
      ca: 'La Primera Guerra Mundial va durar del 1914 al 1918. Uns vint anys després esclataria la Segona Guerra Mundial (1939-1945).',
    }),

  q('hitos-09', 'primaria',
    { es: '¿En qué año llegó el ser humano a la Luna por primera vez?', en: 'In what year did humans first land on the Moon?', ca: 'En quin any va arribar l\'ésser humà a la Lluna per primera vegada?' },
    { es: ['1969', '1945', '1989', '1492'], en: ['1969', '1945', '1989', '1492'], ca: ['1969', '1945', '1989', '1492'] },
    { es: '1969', en: '1969', ca: '1969' },
    '🌕',
    { es: 'En 1969, los astronautas del Apolo 11 pisaron la Luna por primera vez en la historia — uno de los hitos más recordados del siglo XX.', en: 'In 1969, the Apollo 11 astronauts walked on the Moon for the first time in history — one of the most remembered milestones of the 20th century.', ca: 'El 1969, els astronautes de l\'Apollo 11 van trepitjar la Lluna per primera vegada en la història — una de les fites més recordades del segle XX.' }),

  q('hitos-10', 'primaria',
    { es: '¿Qué famoso muro cayó en 1989?', en: 'Which famous wall fell in 1989?', ca: 'Quin famós mur va caure el 1989?' },
    { es: ['El Muro de Berlín', 'La Gran Muralla China', 'El Muro de Adriano', 'La Muralla de Ávila'], en: ['The Berlin Wall', 'The Great Wall of China', 'Hadrian\'s Wall', 'The walls of Ávila'], ca: ['El Mur de Berlín', 'La Gran Muralla Xinesa', 'El Mur d\'Adrià', 'La Muralla d\'Àvila'] },
    { es: 'El Muro de Berlín', en: 'The Berlin Wall', ca: 'El Mur de Berlín' },
    '🧱',
    { es: 'El Muro de Berlín, que dividía la ciudad en dos desde 1961, cayó en 1989 — un símbolo del final de la Guerra Fría y de la división de Europa.', en: 'The Berlin Wall, which had divided the city in two since 1961, fell in 1989 — a symbol of the end of the Cold War and the division of Europe.', ca: 'El Mur de Berlín, que dividia la ciutat en dos des del 1961, va caure el 1989 — un símbol del final de la Guerra Freda i de la divisió d\'Europa.' }),

  q('hitos-11', 'primaria',
    { es: '¿Qué construyeron los antiguos romanos que todavía se usa como modelo en ingeniería?', en: 'What did the ancient Romans build that is still used as an engineering model today?', ca: 'Què van construir els antics romans que encara es fa servir com a model en enginyeria?' },
    { es: ['Carreteras, acueductos y puentes', 'Pirámides', 'Templos con jeroglíficos', 'Rascacielos'], en: ['Roads, aqueducts and bridges', 'Pyramids', 'Temples with hieroglyphics', 'Skyscrapers'], ca: ['Carreteres, aqüeductes i ponts', 'Piràmides', 'Temples amb jeroglífics', 'Gratacels'] },
    { es: 'Carreteras, acueductos y puentes', en: 'Roads, aqueducts and bridges', ca: 'Carreteres, aqüeductes i ponts' },
    '🌉',
    { es: 'Los romanos fueron grandes ingenieros: construyeron carreteras, acueductos y puentes tan sólidos que muchos siguen en pie hoy, dos mil años después.', en: 'The Romans were great engineers: they built roads, aqueducts and bridges so solid that many are still standing today, two thousand years later.', ca: 'Els romans van ser grans enginyers: van construir carreteres, aqüeductes i ponts tan sòlids que molts encara estan dempeus avui, dos mil anys després.' }),


  q('hitos-30', 'primaria',
    { es: '¿Qué invento de la Prehistoria permitió transportar cargas pesadas y hacer vasijas?', en: 'Which prehistoric invention allowed heavy loads to be moved and pots to be made?', ca: 'Quin invent de la Prehistòria va permetre transportar càrregues pesants i fer atuells?' },
    { es: ['La rueda', 'El motor', 'La brújula', 'El telescopio'], en: ['The wheel', 'The engine', 'The compass', 'The telescope'], ca: ['La roda', 'El motor', 'La brúixola', 'El telescopi'] },
    { es: 'La rueda', en: 'The wheel', ca: 'La roda' },
    '⚙️',
    { es: 'Aparece al final del Neolítico, hace unos 5.500 años. Es de esos inventos que parecen obvios y no lo son: civilizaciones enormes de América levantaron ciudades y calendarios sin usarla nunca para transportar.', en: 'It appears at the end of the Neolithic, some 5,500 years ago. It is one of those inventions that look obvious and are not: huge American civilisations built cities and calendars without ever using it for transport.', ca: 'Apareix al final del Neolític, fa uns 5.500 anys. Grans civilitzacions d\'Amèrica van fer ciutats sense fer-la servir mai per transportar.' }),

  q('hitos-31', 'primaria',
    { es: '¿Qué ocurrió en el año 476 d.C.?', en: 'What happened in the year 476 AD?', ca: 'Què va passar l\'any 476 dC?' },
    { es: ['Cayó el Imperio romano de Occidente', 'Se descubrió América', 'Se inventó la imprenta', 'Empezó la Prehistoria'], en: ['The Western Roman Empire fell', 'America was discovered', 'The printing press was invented', 'Prehistory began'], ca: ['Va caure l\'Imperi romà d\'Occident', 'Es va descobrir Amèrica', 'Es va inventar la impremta', 'Va començar la Prehistòria'] },
    { es: 'Cayó el Imperio romano de Occidente', en: 'The Western Roman Empire fell', ca: 'Va caure l\'Imperi romà d\'Occident' },
    '🏛️',
    { es: 'Con esa fecha se cierra la Edad Antigua y empieza la Edad Media. No fue un derrumbe de un día: el imperio llevaba más de un siglo debilitándose, y los historiadores eligen ese año como marca de referencia.', en: 'That date closes Antiquity and opens the Middle Ages. It was not a one-day collapse: the empire had been weakening for over a century, and historians pick that year as a marker.', ca: 'Amb aquesta data es tanca l\'Edat Antiga i comença l\'Edat Mitjana. No va ser un enfonsament d\'un dia.' }),

  q('hitos-32', 'primaria',
    { es: '¿Qué invento chino, llegado a Europa en la Edad Media, hizo posibles los grandes viajes por mar?', en: 'Which Chinese invention, arriving in Europe in the Middle Ages, made the great sea voyages possible?', ca: 'Quin invent xinès, arribat a Europa a l\'Edat Mitjana, va fer possibles els grans viatges per mar?' },
    { es: ['La brújula', 'El termómetro', 'La bombilla', 'El microscopio'], en: ['The compass', 'The thermometer', 'The light bulb', 'The microscope'], ca: ['La brúixola', 'El termòmetre', 'La bombeta', 'El microscopi'] },
    { es: 'La brújula', en: 'The compass', ca: 'La brúixola' },
    '🧭',
    { es: 'Una aguja imantada que siempre señala al norte. Antes había que navegar sin perder de vista la costa o guiándose por las estrellas, lo que dejaba fuera los días nublados y el océano abierto.', en: 'A magnetised needle always pointing north. Before it you had to sail within sight of the coast or by the stars, which ruled out cloudy days and the open ocean.', ca: 'Una agulla imantada que sempre assenyala el nord. Abans calia navegar sense perdre de vista la costa o guiant-se pels estels.' }),

  q('hitos-33', 'primaria',
    { es: '¿Qué máquina puso en marcha la Revolución Industrial en el siglo XVIII?', en: 'Which machine set off the Industrial Revolution in the 18th century?', ca: 'Quina màquina va posar en marxa la Revolució Industrial al segle XVIII?' },
    { es: ['La máquina de vapor', 'El ordenador', 'La imprenta', 'El molino de viento'], en: ['The steam engine', 'The computer', 'The printing press', 'The windmill'], ca: ['La màquina de vapor', 'L\'ordinador', 'La impremta', 'El molí de vent'] },
    { es: 'La máquina de vapor', en: 'The steam engine', ca: 'La màquina de vapor' },
    '🏭',
    { es: 'Quemando carbón se hervía agua, y el vapor movía la máquina. Por primera vez una fábrica no dependía de un río ni del viento: podía ponerse donde hiciera falta y trabajar de noche y en invierno.', en: 'Burning coal boiled water, and the steam drove the machine. For the first time a factory did not depend on a river or the wind: it could be built anywhere and run at night and in winter.', ca: 'Cremant carbó es bullia aigua, i el vapor movia la màquina. Per primera vegada una fàbrica no depenia d\'un riu ni del vent.' }),

  q('hitos-34', 'primaria',
    { es: '¿Qué medio de transporte del siglo XIX permitió cruzar países enteros por tierra a gran velocidad?', en: 'Which 19th-century form of transport allowed whole countries to be crossed quickly by land?', ca: 'Quin mitjà de transport del segle XIX va permetre travessar països sencers per terra a gran velocitat?' },
    { es: ['El ferrocarril', 'El avión', 'El globo aerostático', 'El metro'], en: ['The railway', 'The aeroplane', 'The hot-air balloon', 'The underground'], ca: ['El ferrocarril', 'L\'avió', 'El globus aerostàtic', 'El metro'] },
    { es: 'El ferrocarril', en: 'The railway', ca: 'El ferrocarril' },
    '🚂',
    { es: 'Un viaje que llevaba semanas en carro pasó a durar horas. Cambió hasta la forma de medir el tiempo: para que los trenes no chocasen hubo que ponerse de acuerdo en una hora común, y así nacieron los husos horarios.', en: 'A journey that took weeks by cart now took hours. It even changed how time was measured: to stop trains crashing, a common time had to be agreed, and time zones were born.', ca: 'Un viatge que durava setmanes en carro va passar a durar hores. Per evitar xocs de trens van néixer els fusos horaris.' }),

  q('hitos-35', 'primaria',
    { es: '¿Qué descubrimiento médico de Edward Jenner en 1796 salva millones de vidas cada año?', en: 'Which medical discovery by Edward Jenner in 1796 saves millions of lives each year?', ca: 'Quin descobriment mèdic d\'Edward Jenner el 1796 salva milions de vides cada any?' },
    { es: ['La vacuna', 'La radiografía', 'La anestesia', 'El estetoscopio'], en: ['The vaccine', 'The X-ray', 'Anaesthesia', 'The stethoscope'], ca: ['La vacuna', 'La radiografia', 'L\'anestèsia', 'L\'estetoscopi'] },
    { es: 'La vacuna', en: 'The vaccine', ca: 'La vacuna' },
    '💉',
    { es: 'Se dio cuenta de que las ordeñadoras que habían pasado la viruela de las vacas no cogían la viruela humana. De ahí viene la palabra: vacuna, de vaca. Gracias a ella la viruela es la única enfermedad humana erradicada del planeta.', en: 'He noticed that milkmaids who had had cowpox did not catch smallpox. Hence the Spanish word vacuna, from vaca, cow. Thanks to it smallpox is the only human disease wiped off the planet.', ca: 'Es va adonar que les munyidores que havien passat la verola de les vaques no agafaven la verola humana. D\'aquí ve la paraula vacuna.' }),

  q('hitos-36', 'primaria',
    { es: '¿Qué inventó Alexander Graham Bell en 1876?', en: 'What did Alexander Graham Bell invent in 1876?', ca: 'Què va inventar Alexander Graham Bell el 1876?' },
    { es: ['El teléfono', 'La radio', 'La televisión', 'El telégrafo'], en: ['The telephone', 'The radio', 'Television', 'The telegraph'], ca: ['El telèfon', 'La ràdio', 'La televisió', 'El telègraf'] },
    { es: 'El teléfono', en: 'The telephone', ca: 'El telèfon' },
    '☎️',
    { es: 'Por primera vez se pudo oír la voz de alguien que estaba a kilómetros. Hasta entonces lo más rápido era el telégrafo, que solo mandaba puntos y rayas y necesitaba a alguien que supiera traducirlos.', en: 'For the first time you could hear the voice of someone kilometres away. Until then the fastest thing was the telegraph, which only sent dots and dashes and needed someone to translate them.', ca: 'Per primera vegada es va poder sentir la veu d\'algú que era a quilòmetres. Fins llavors el més ràpid era el telègraf.' }),

  q('hitos-37', 'primaria',
    { es: '¿Quiénes hicieron el primer vuelo con un avión de motor, en 1903?', en: 'Who made the first powered aeroplane flight, in 1903?', ca: 'Qui van fer el primer vol amb un avió de motor, el 1903?' },
    { es: ['Los hermanos Wright', 'Los hermanos Lumière', 'Los hermanos Montgolfier', 'Los hermanos Grimm'], en: ['The Wright brothers', 'The Lumière brothers', 'The Montgolfier brothers', 'The Brothers Grimm'], ca: ['Els germans Wright', 'Els germans Lumière', 'Els germans Montgolfier', 'Els germans Grimm'] },
    { es: 'Los hermanos Wright', en: 'The Wright brothers', ca: 'Els germans Wright' },
    '✈️',
    { es: 'Aquel primer vuelo duró doce segundos y recorrió unos 37 metros: menos que un avión de hoy dentro de su propia cabina. Sesenta y seis años después, gente nacida en ese mundo vio a un ser humano pisar la Luna.', en: 'That first flight lasted twelve seconds and covered about 37 metres: less than the length of a modern airliner. Sixty-six years later, people born into that world watched a human walk on the Moon.', ca: 'Aquell primer vol va durar dotze segons i va recórrer uns 37 metres. Seixanta-sis anys després, un ésser humà trepitjava la Lluna.' }),

  q('hitos-38', 'primaria',
    { es: '¿Qué descubrió Alexander Fleming en 1928 que cambió la lucha contra las infecciones?', en: 'What did Alexander Fleming discover in 1928 that changed the fight against infections?', ca: 'Què va descobrir Alexander Fleming el 1928 que va canviar la lluita contra les infeccions?' },
    { es: ['La penicilina', 'La aspirina', 'El ADN', 'La insulina'], en: ['Penicillin', 'Aspirin', 'DNA', 'Insulin'], ca: ['La penicil·lina', 'L\'aspirina', 'L\'ADN', 'La insulina'] },
    { es: 'La penicilina', en: 'Penicillin', ca: 'La penicil·lina' },
    '💊',
    { es: 'Fue casi por casualidad: se le contaminó una placa con un moho y vio que alrededor no crecían las bacterias. Fue el primer antibiótico, y con él una herida infectada dejó de ser una posible sentencia de muerte.', en: 'It was almost by chance: a dish got contaminated with a mould and he saw that bacteria would not grow around it. It was the first antibiotic, and with it an infected wound stopped being a possible death sentence.', ca: 'Va ser gairebé per casualitat: se li va contaminar una placa amb un fong i va veure que al voltant no hi creixien els bacteris.' }),

  q('hitos-39', 'primaria',
    { es: '¿Cuándo tuvo lugar la Segunda Guerra Mundial?', en: 'When did the Second World War take place?', ca: 'Quan va tenir lloc la Segona Guerra Mundial?' },
    { es: ['Entre 1939 y 1945', 'Entre 1914 y 1918', 'Entre 1900 y 1910', 'Entre 1960 y 1970'], en: ['Between 1939 and 1945', 'Between 1914 and 1918', 'Between 1900 and 1910', 'Between 1960 and 1970'], ca: ['Entre 1939 i 1945', 'Entre 1914 i 1918', 'Entre 1900 i 1910', 'Entre 1960 i 1970'] },
    { es: 'Entre 1939 y 1945', en: 'Between 1939 and 1945', ca: 'Entre 1939 i 1945' },
    '🕊️',
    { es: 'Fue el conflicto más mortífero de la historia y afectó a casi todo el planeta. De su final salieron la ONU y la idea de que hacía falta algo que obligara a los países a sentarse a hablar antes de disparar.', en: 'It was the deadliest conflict in history and touched almost the whole planet. Out of its end came the UN and the idea that something was needed to make countries talk before shooting.', ca: 'Va ser el conflicte més mortífer de la història. Del seu final en van sortir l\'ONU i la idea de fer parlar els països abans de disparar.' }),

  q('hitos-40', 'primaria',
    { es: '¿Qué revolución empezó en 1789 y acabó con la monarquía absoluta en Francia?', en: 'Which revolution began in 1789 and ended absolute monarchy in France?', ca: 'Quina revolució va començar el 1789 i va acabar amb la monarquia absoluta a França?' },
    { es: ['La Revolución Francesa', 'La Revolución Industrial', 'La Revolución Rusa', 'La Revolución Americana'], en: ['The French Revolution', 'The Industrial Revolution', 'The Russian Revolution', 'The American Revolution'], ca: ['La Revolució Francesa', 'La Revolució Industrial', 'La Revolució Russa', 'La Revolució Americana'] },
    { es: 'La Revolución Francesa', en: 'The French Revolution', ca: 'La Revolució Francesa' },
    '📜',
    { es: 'Su lema era libertad, igualdad y fraternidad, y con ella los súbditos pasan a ser ciudadanos con derechos. Se toma como el final de la Edad Moderna y el comienzo de la Edad Contemporánea, la nuestra.', en: 'Its motto was liberty, equality, fraternity, and with it subjects became citizens with rights. It is taken as the end of the Early Modern period and the start of our own Contemporary age.', ca: 'El seu lema era llibertat, igualtat i fraternitat. Es pren com el final de l\'Edat Moderna i el començament de l\'Edat Contemporània.' }),

  q('hitos-41', 'primaria',
    { es: '¿Qué documento aprobó la ONU en 1948 para proteger a todas las personas?', en: 'Which document did the UN approve in 1948 to protect all people?', ca: 'Quin document va aprovar l\'ONU el 1948 per protegir totes les persones?' },
    { es: ['La Declaración Universal de los Derechos Humanos', 'La Constitución española', 'El Tratado de Roma', 'La Carta Magna'], en: ['The Universal Declaration of Human Rights', 'The Spanish Constitution', 'The Treaty of Rome', 'The Magna Carta'], ca: ['La Declaració Universal dels Drets Humans', 'La Constitució espanyola', 'El Tractat de Roma', 'La Carta Magna'] },
    { es: 'La Declaración Universal de los Derechos Humanos', en: 'The Universal Declaration of Human Rights', ca: 'La Declaració Universal dels Drets Humans' },
    '🕊️',
    { es: 'Son 30 artículos que valen para cualquier persona del mundo, sin importar de dónde venga. Se escribió justo después de la Segunda Guerra Mundial, con lo que acababa de pasar muy presente.', en: 'It is 30 articles that apply to anyone in the world, wherever they are from. It was written right after the Second World War, with what had just happened very much in mind.', ca: 'Són 30 articles que valen per a qualsevol persona del món. Es va escriure just després de la Segona Guerra Mundial.' }),

  q('hitos-42', 'primaria',
    { es: '¿En qué año se aprobó la Constitución española que sigue vigente?', en: 'In what year was the Spanish Constitution still in force approved?', ca: 'En quin any es va aprovar la Constitució espanyola que continua vigent?' },
    { es: ['En 1978', 'En 1931', 'En 1812', 'En 1992'], en: ['In 1978', 'In 1931', 'In 1812', 'In 1992'], ca: ['El 1978', 'El 1931', 'El 1812', 'El 1992'] },
    { es: 'En 1978', en: 'In 1978', ca: 'El 1978' },
    '🗳️',
    { es: 'Se votó en referéndum tres años después de la muerte de Franco y abre la etapa democrática actual. Es la norma más importante del país: todas las demás leyes tienen que respetarla.', en: 'It was put to a referendum three years after Franco\'s death and opens the current democratic period. It is the country\'s highest rule: every other law must respect it.', ca: 'Es va votar en referèndum tres anys després de la mort de Franco i obre l\'etapa democràtica actual.' }),

  q('hitos-43', 'primaria',
    { es: '¿Qué inventó Tim Berners-Lee en 1989 y usamos hoy a diario?', en: 'What did Tim Berners-Lee invent in 1989 that we use every day?', ca: 'Què va inventar Tim Berners-Lee el 1989 i fem servir avui cada dia?' },
    { es: ['La World Wide Web', 'El teléfono móvil', 'El ordenador', 'El satélite'], en: ['The World Wide Web', 'The mobile phone', 'The computer', 'The satellite'], ca: ['La World Wide Web', 'El telèfon mòbil', 'L\'ordinador', 'El satèl·lit'] },
    { es: 'La World Wide Web', en: 'The World Wide Web', ca: 'La World Wide Web' },
    '🌐',
    { es: 'Es lo que hace que las páginas se enlacen entre ellas: la web, que no es lo mismo que internet. Internet ya existía como red de ordenadores; la web es la forma de consultarla que la puso al alcance de cualquiera, y se publicó gratis y sin patentar.', en: 'It is what links pages to each other: the web, which is not the same as the internet. The internet already existed as a network of computers; the web is the way of browsing it that put it within everyone\'s reach, released free and unpatented.', ca: 'És el que fa que les pàgines s\'enllacin entre elles: la web, que no és el mateix que internet. Es va publicar gratis i sense patentar.' }),

]

export const PREGUNTAS_PRIMARIA = PREGUNTAS
