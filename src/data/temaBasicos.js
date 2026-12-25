// Seis temas muy buscados («divisiones de dos cifras», «complemento directo e
// indirecto», «a an the», «interés compuesto»…) que hasta dic-2026 solo tenían
// una guía antigua en /info/estudiar. Se fusionan en CONTENIDO_TEMA con la
// clave = slug de su página (ver guiasUnidas.js).
//
// Las cuentas se comprueban solas en temaBasicos.test.js: todo «a × b = c» que
// aparezca en estos textos tiene que ser verdad.
const T = (es, en, ca) => ({ es, en, ca })
const ej = (e, s) => ({ e, s })
const duda = (p, r) => ({ p, r })

const articles = {
  metaTitle: T(
    'A, an, the en inglés: cuándo se usa cada artículo y cuándo ninguno — resumen y ejercicios',
    'A, an, the or no article: when to use each one — summary and practice questions',
    'A, an, the en anglès: quan s’usa cada article i quan cap — resum i exercicis'),
  metaDesc: T(
    'Cuándo se usa a, an o the en inglés y cuándo no va artículo (I like music): reglas con ejemplos, países y lugares, errores típicos y ejercicios resueltos.',
    'When to use a, an or the in English and when there is no article (I like music): rules with examples, countries and places, common mistakes and solved exercises.',
    'Quan s’usa a, an o the en anglès i quan no va article (I like music): regles amb exemples, països i llocs, errors típics i exercicis resolts.'),
  resumen: T(
    ['«A» y «an» significan «un, una»; «the», «el, la, los, las». Se usa «a» o «an» la primera vez que sale algo o cuando es uno cualquiera (I saw a dog), y «the» cuando ya se sabe de cuál se habla (The dog was big).',
      'Entre «a» y «an» decide el sonido, no la letra: «an» delante de sonido de vocal (an apple, an hour) y «a» delante de sonido de consonante (a car, a university). Y muchas veces no va ninguno, al revés que en español: al hablar en general, en plural o con lo que no se cuenta, se dice Dogs are friendly o I like music.'],
    ['«A» and «an» mean «one, any»; «the» means «this one, the one we both know». Use «a» or «an» the first time something appears or when any one will do (I saw a dog), and «the» when it is clear which one you mean (The dog was big).',
      'The sound decides between «a» and «an», not the letter: «an» before a vowel sound (an apple, an hour) and «a» before a consonant sound (a car, a university). And often there is no article at all: to talk about things in general, with plurals or with things you cannot count, you say Dogs are friendly or I like music.'],
    ['«A» i «an» volen dir «un, una»; «the», «el, la, els, les». S’usa «a» o «an» la primera vegada que surt una cosa o quan n’és una qualsevol (I saw a dog), i «the» quan ja se sap de quina es parla (The dog was big).',
      'Entre «a» i «an» decideix el so, no la lletra: «an» davant de so de vocal (an apple, an hour) i «a» davant de so de consonant (a car, a university). I moltes vegades no en va cap, al revés que en català: en parlar en general, en plural o amb el que no es compta, es diu Dogs are friendly o I like music.']),
  puntosClave: T(
    ['«A» y «an» = un, una. «The» = el, la, los, las.', '«An» delante de sonido de vocal: an egg, an hour. «A» delante de sonido de consonante: a dog, a university.', 'La primera vez, «a» o «an»; cuando ya se ha nombrado, «the».', '«The» con lo que es único: the sun, the best, the first.', 'Sin artículo al hablar en general: I like music. Dogs are friendly.', 'Las profesiones sí lo llevan: She is a doctor.'],
    ['«A» and «an» = one, any. «The» = the one we both know.', '«An» before a vowel sound: an egg, an hour. «A» before a consonant sound: a dog, a university.', 'The first time, «a» or «an»; once it has been mentioned, «the».', '«The» with things that are unique: the sun, the best, the first.', 'No article when speaking in general: I like music. Dogs are friendly.', 'Jobs do take one: She is a doctor.'],
    ['«A» i «an» = un, una. «The» = el, la, els, les.', '«An» davant de so de vocal: an egg, an hour. «A» davant de so de consonant: a dog, a university.', 'La primera vegada, «a» o «an»; quan ja s’ha anomenat, «the».', '«The» amb el que és únic: the sun, the best, the first.', 'Sense article en parlar en general: I like music. Dogs are friendly.', 'Les professions sí que en porten: She is a doctor.']),
  secciones: [
    {
      titulo: T('¿«A» o «an»? Manda el sonido', '«A» or «an»? The sound decides', '«A» o «an»? Mana el so'),
      tabla: {
        columnas: T(['Palabra', 'Cómo empieza al decirla', 'Artículo'], ['Word', 'How it starts when you say it', 'Article'], ['Paraula', 'Com comença en dir-la', 'Article']),
        filas: [
          ['umbrella', T('con vocal', 'with a vowel sound', 'amb vocal'), 'an umbrella'],
          ['university', T('suena «yu»', 'sounds like «you»', 'sona «iu»'), 'a university'],
          ['hour', T('la h no suena', 'the h is silent', 'la h no sona'), 'an hour'],
          ['house', T('la h sí suena', 'the h is pronounced', 'la h sí que sona'), 'a house'],
          ['European', T('suena «yu»', 'sounds like «you»', 'sona «iu»'), 'a European country'],
          ['X-ray', T('suena «eks»', 'sounds like «eks»', 'sona «eks»'), 'an X-ray'],
        ],
      },
      lista: T(
        ['Cuenta la palabra que va justo detrás del artículo, no el nombre: an old car, a new umbrella.'],
        ['What counts is the word right after the article, not the noun: an old car, a new umbrella.'],
        ['Compta la paraula que va just darrere de l’article, no el nom: an old car, a new umbrella.']),
    },
    {
      titulo: T('Cuándo se usa «a», «an», «the» o nada', 'When to use «a», «an», «the» or nothing', 'Quan s’usa «a», «an», «the» o res'),
      tabla: {
        columnas: T(['Caso', 'Artículo', 'Ejemplo'], ['Case', 'Article', 'Example'], ['Cas', 'Article', 'Exemple']),
        filas: [
          [T('Sale por primera vez, o es uno cualquiera', 'It appears for the first time, or any one will do', 'Surt per primera vegada, o n’és un de qualsevol'), 'a / an', 'I bought a book.'],
          [T('Profesiones', 'Jobs', 'Professions'), 'a / an', 'My mother is an engineer.'],
          [T('Cuántas veces o cuánto cuesta', 'How often or how much', 'Quantes vegades o quant costa'), 'a / an', 'twice a week, £2 a kilo'],
          [T('Ya ha salido, o los dos sabéis cuál es', 'It has been mentioned, or you both know which one', 'Ja ha sortit, o tots dos sabeu quin és'), 'the', 'The book is about cats. Close the door, please.'],
          [T('Solo hay uno', 'There is only one', 'Només n’hi ha un'), 'the', 'the sun, the Earth'],
          [T('Superlativos y ordinales', 'Superlatives and ordinals', 'Superlatius i ordinals'), 'the', 'the tallest boy, the first day'],
          [T('Tocar un instrumento', 'Playing an instrument', 'Tocar un instrument'), 'the', 'She plays the piano.'],
          [T('Hablar en general', 'Speaking in general', 'Parlar en general'), '—', 'Cats sleep a lot. I love chocolate.'],
          [T('Comidas, deportes, asignaturas e idiomas', 'Meals, sports, school subjects and languages', 'Àpats, esports, assignatures i idiomes'), '—', 'We have lunch at two. I play football. I study history.'],
        ],
      },
    },
    {
      titulo: T('«The» con países y lugares', '«The» with countries and places', '«The» amb països i llocs'),
      tabla: {
        columnas: T(['Lugar', 'Artículo', 'Ejemplo'], ['Place', 'Article', 'Example'], ['Lloc', 'Article', 'Exemple']),
        filas: [
          [T('Casi todos los países, ciudades y calles', 'Most countries, cities and streets', 'Gairebé tots els països, ciutats i carrers'), '—', 'Spain, London, Oxford Street'],
          [T('Países en plural o con Kingdom, States o Republic', 'Plural countries or with Kingdom, States or Republic', 'Països en plural o amb Kingdom, States o Republic'), 'the', 'the Netherlands, the United Kingdom, the United States'],
          [T('Ríos, mares y océanos', 'Rivers, seas and oceans', 'Rius, mars i oceans'), 'the', 'the Thames, the Mediterranean, the Atlantic'],
          [T('Cordilleras y grupos de islas', 'Mountain ranges and groups of islands', 'Serralades i grups d’illes'), 'the', 'the Alps, the Canary Islands'],
          [T('Una montaña, una isla o un lago', 'One mountain, one island or one lake', 'Una muntanya, una illa o un llac'), '—', 'Mount Teide, Ibiza, Lake Ontario'],
          [T('Hoteles, museos y cines', 'Hotels, museums and cinemas', 'Hotels, museus i cinemes'), 'the', 'the British Museum'],
        ],
      },
      lista: T(
        ['Go to school, go to bed, go to church y go to hospital van sin artículo cuando vas a lo que se va a ese sitio: a estudiar, a dormir… Con «the» hablas del edificio: She went to the school to talk to the teacher.'],
        ['Go to school, go to bed, go to church and go to hospital take no article when you go there for its main purpose: to study, to sleep… With «the» you mean the building: She went to the school to talk to the teacher.'],
        ['Go to school, go to bed, go to church i go to hospital van sense article quan hi vas a fer el que s’hi fa: estudiar, dormir… Amb «the» parles de l’edifici: She went to the school to talk to the teacher.']),
    },
  ],
  preguntas: [
    duda(T('¿Cuál es el error más común con los artículos?', 'What is the most common mistake with articles?', 'Quin és l’error més habitual amb els articles?'),
      T('Poner «the» al hablar en general: «I like the music» quiere decir que te gusta esa música en concreto; para la música en general es «I like music». El segundo es olvidar «a» con las profesiones: no es «I am student», sino «I am a student».', 'Using «the» when speaking in general: «I like the music» means you like that particular music; for music in general it is «I like music». The second is leaving out «a» with jobs: it is not «I am student» but «I am a student».', 'Posar «the» en parlar en general: «I like the music» vol dir que t’agrada aquella música en concret; per a la música en general és «I like music». El segon és oblidar «a» amb les professions: no és «I am student», sinó «I am a student».')),
    duda(T('¿Por qué se dice «an hour» pero «a house»?', 'Why do we say «an hour» but «a house»?', 'Per què es diu «an hour» però «a house»?'),
      T('Porque en hour la h no se pronuncia y la palabra empieza sonando a vocal. Pasa lo mismo con honest y honour: an honest man, an honour. En house, en cambio, la h suena.', 'Because the h in hour is silent, so the word starts with a vowel sound. The same happens with honest and honour: an honest man, an honour. In house, however, the h is pronounced.', 'Perquè a hour la h no es pronuncia i la paraula comença sonant a vocal. Passa el mateix amb honest i honour: an honest man, an honour. A house, en canvi, la h sona.')),
    duda(T('¿Se puede poner «the» delante de un nombre de persona?', 'Can you use «the» before a person’s name?', 'Es pot posar «the» davant d’un nom de persona?'),
      T('No: se dice Ana is here. Solo se usa con el apellido en plural para hablar de toda la familia: the Smiths.', 'No: you say Ana is here. It is only used with a surname in the plural to mean the whole family: the Smiths.', 'No: es diu Ana is here. Només s’usa amb el cognom en plural per parlar de tota la família: the Smiths.')),
  ],
  ejercicios: [
    ej(T('Completa con «a» o «an»: ___ orange, ___ uniform, ___ hour, ___ yellow umbrella.', 'Fill in «a» or «an»: ___ orange, ___ uniform, ___ hour, ___ yellow umbrella.', 'Completa amb «a» o «an»: ___ orange, ___ uniform, ___ hour, ___ yellow umbrella.'), 'an orange, a uniform, an hour, a yellow umbrella'),
    ej(T('Completa con «a», «an», «the» o nada (–): I saw ___ film yesterday. ___ film was about ___ sharks.', 'Fill in «a», «an», «the» or nothing (–): I saw ___ film yesterday. ___ film was about ___ sharks.', 'Completa amb «a», «an», «the» o res (–): I saw ___ film yesterday. ___ film was about ___ sharks.'), 'I saw a film yesterday. The film was about sharks.'),
    ej(T('Corrige: «My sister is nurse».', 'Correct: «My sister is nurse».', 'Corregeix: «My sister is nurse».'), 'My sister is a nurse.'),
    ej(T('¿Con «the» o sin nada? «I like ___ dogs» (todos) y «I like ___ dogs in the photo».', 'With «the» or nothing? «I like ___ dogs» (all of them) and «I like ___ dogs in the photo».', 'Amb «the» o sense res? «I like ___ dogs» (tots) i «I like ___ dogs in the photo».'), 'I like dogs. / I like the dogs in the photo.'),
    ej(T('¿Con «the» o sin nada? ___ Spain, ___ United States, ___ Amazon, ___ Mount Everest, ___ Canary Islands.', 'With «the» or nothing? ___ Spain, ___ United States, ___ Amazon, ___ Mount Everest, ___ Canary Islands.', 'Amb «the» o sense res? ___ Spain, ___ United States, ___ Amazon, ___ Mount Everest, ___ Canary Islands.'), 'Spain, the United States, the Amazon, Mount Everest, the Canary Islands'),
    ej(T('Corrige: «We have the breakfast at eight and then I play the football».', 'Correct: «We have the breakfast at eight and then I play the football».', 'Corregeix: «We have the breakfast at eight and then I play the football».'), 'We have breakfast at eight and then I play football.'),
    ej(T('Completa: Mount Teide is ___ highest mountain in ___ Spain.', 'Fill in: Mount Teide is ___ highest mountain in ___ Spain.', 'Completa: Mount Teide is ___ highest mountain in ___ Spain.'), 'Mount Teide is the highest mountain in Spain.'),
  ],
}

const complementos = {
  metaTitle: T(
    'Complemento directo e indirecto: cómo distinguirlos, con ejemplos — resumen y ejercicios',
    'Direct and indirect objects in Spanish: how to tell them apart — summary and practice questions',
    'Complement directe i indirecte en castellà: com distingir-los, amb exemples — resum i exercicis'),
  metaDesc: T(
    'Qué son el complemento directo (CD) y el indirecto (CI), cómo encontrarlos cambiándolos por lo, la, le o se, las frases que más confunden y ejercicios resueltos.',
    'What direct (CD) and indirect (CI) objects are in Spanish, how to find them by replacing them with lo, la, le or se, the trickiest sentences and solved exercises.',
    'Què són el complement directe (CD) i l’indirecte (CI) en castellà, com trobar-los canviant-los per lo, la, le o se, les frases que més confonen i exercicis resolts.'),
  resumen: T(
    ['El complemento directo (CD) es aquello sobre lo que recae la acción del verbo: en «Ana compra pan», el pan. El complemento indirecto (CI) es quien recibe el resultado, el provecho o el daño: en «Ana compra pan a su abuela», la abuela.',
      'La forma más segura de distinguirlos es cambiarlos por un pronombre. El CD se cambia por lo, la, los o las («Ana lo compra») y el CI, por le o les («Ana le compra pan»). Si van los dos juntos, el CI pasa a ser se: «Ana se lo compra».'],
    ['The direct object (complemento directo, CD) is what the action of the verb falls on: in «Ana compra pan», the bread. The indirect object (complemento indirecto, CI) is whoever gets the result, the benefit or the harm: in «Ana compra pan a su abuela», the grandmother.',
      'The safest way to tell them apart is to replace them with a pronoun. The CD becomes lo, la, los or las («Ana lo compra») and the CI becomes le or les («Ana le compra pan»). If both appear together, the CI turns into se: «Ana se lo compra».'],
    ['El complement directe (CD) és allò sobre el que recau l’acció del verb: a «Ana compra pan», el pa. El complement indirecte (CI) és qui rep el resultat, el profit o el dany: a «Ana compra pan a su abuela», l’àvia.',
      'La manera més segura de distingir-los és canviar-los per un pronom. El CD es canvia per lo, la, los o las («Ana lo compra») i el CI, per le o les («Ana le compra pan»). Si van tots dos junts, el CI passa a ser se: «Ana se lo compra».']),
  puntosClave: T(
    ['CD → lo, la, los, las: «Leo el libro» → «Lo leo».', 'CI → le, les: «Escribo a mi tía» → «Le escribo».', 'Los dos juntos → se lo, se la…: «Doy el libro a Eva» → «Se lo doy».', 'El CD de cosa va sin preposición; el de persona lleva «a»: «Veo a Eva».', 'El CI lleva siempre «a» (si no es ya un pronombre).', 'En la pasiva, el CD se convierte en sujeto; el CI, no.'],
    ['CD → lo, la, los, las: «Leo el libro» → «Lo leo».', 'CI → le, les: «Escribo a mi tía» → «Le escribo».', 'Both together → se lo, se la…: «Doy el libro a Eva» → «Se lo doy».', 'A CD that is a thing has no preposition; a person takes «a»: «Veo a Eva».', 'The CI always takes «a» (unless it is already a pronoun).', 'In the passive, the CD becomes the subject; the CI does not.'],
    ['CD → lo, la, los, las: «Leo el libro» → «Lo leo».', 'CI → le, les: «Escribo a mi tía» → «Le escribo».', 'Tots dos junts → se lo, se la…: «Doy el libro a Eva» → «Se lo doy».', 'El CD de cosa va sense preposició; el de persona porta «a»: «Veo a Eva».', 'El CI porta sempre «a» (si no és ja un pronom).', 'A la passiva, el CD es converteix en subjecte; el CI, no.']),
  secciones: [
    {
      titulo: T('Cómo encontrarlos en cuatro pasos', 'How to find them in four steps', 'Com trobar-los en quatre passos'),
      lista: T(
        ['Quita de en medio el sujeto: pon el verbo en plural y mira qué palabra tiene que cambiar con él. Esa no puede ser ni CD ni CI.', 'Prueba con lo, la, los o las. Si la frase sigue bien, es el CD: «María envió una carta» → «María la envió».', 'Prueba con le o les. Si funciona, es el CI: «María envió una carta a su primo» → «María le envió una carta».', '¿Aún dudas? Pásala a pasiva: lo que se convierte en sujeto era el CD («La carta fue enviada por María»). Con algunos verbos, como tener, la pasiva suena rara: fíate del pronombre.'],
        ['First rule out the subject: put the verb in the plural and see which word has to change with it. That one cannot be the CD or the CI.', 'Try lo, la, los or las. If the sentence still works, it is the CD: «María envió una carta» → «María la envió».', 'Try le or les. If it works, it is the CI: «María envió una carta a su primo» → «María le envió una carta».', 'Still not sure? Turn it into the passive: whatever becomes the subject was the CD («La carta fue enviada por María»). With some verbs, such as tener, the passive sounds odd: trust the pronoun.'],
        ['Treu del mig el subjecte: posa el verb en plural i mira quina paraula ha de canviar amb ell. Aquesta no pot ser ni CD ni CI.', 'Prova amb lo, la, los o las. Si la frase continua bé, és el CD: «María envió una carta» → «María la envió».', 'Prova amb le o les. Si funciona, és el CI: «María envió una carta a su primo» → «María le envió una carta».', 'Encara dubtes? Passa-la a passiva: el que es converteix en subjecte era el CD («La carta fue enviada por María»). Amb alguns verbs, com tener, la passiva sona estranya: refia’t del pronom.']),
    },
    {
      titulo: T('Qué pronombre le toca a cada uno', 'Which pronoun goes with each one', 'Quin pronom toca a cadascun'),
      tabla: {
        columnas: T(['Complemento', 'Singular', 'Plural', 'Ejemplo'], ['Object', 'Singular', 'Plural', 'Example'], ['Complement', 'Singular', 'Plural', 'Exemple']),
        filas: [
          [T('CD masculino', 'CD, masculine', 'CD masculí'), 'lo', 'los', 'Compré los billetes → Los compré'],
          [T('CD femenino', 'CD, feminine', 'CD femení'), 'la', 'las', 'Vi a Marta → La vi'],
          ['CI', 'le', 'les', 'Di las gracias a mis padres → Les di las gracias'],
          [T('CI delante de lo, la, los, las', 'CI before lo, la, los, las', 'CI davant de lo, la, los, las'), 'se', 'se', 'Les di las gracias → Se las di'],
        ],
      },
      lista: T(
        ['Me, te, nos y os sirven para los dos. Para saber cuál es, cambia la persona por él: «Me vio» → «Lo vio», es CD; «Me dio un regalo» → «Le dio un regalo», es CI.'],
        ['Me, te, nos and os work for both. To find out which one it is, change the person to él: «Me vio» → «Lo vio», it is a CD; «Me dio un regalo» → «Le dio un regalo», it is a CI.'],
        ['Me, te, nos i os serveixen per a tots dos. Per saber quin és, canvia la persona per él: «Me vio» → «Lo vio», és CD; «Me dio un regalo» → «Le dio un regalo», és CI.']),
    },
    {
      titulo: T('Las frases que más confunden', 'The trickiest sentences', 'Les frases que més confonen'),
      tabla: {
        columnas: T(['Frase', 'Qué es', 'La prueba'], ['Sentence', 'What it is', 'The test'], ['Frase', 'Què és', 'La prova']),
        filas: [
          ['Vi a tu hermano', T('«a tu hermano» es CD, aunque lleve «a»', '«a tu hermano» is a CD, even with «a»', '«a tu hermano» és CD, encara que porti «a»'), 'Lo vi'],
          ['Me duele la cabeza', T('«la cabeza» es el sujeto; «me», el CI', '«la cabeza» is the subject; «me», the CI', '«la cabeza» és el subjecte; «me», el CI'), 'Me duelen las piernas'],
          ['Hay tres libros', T('«tres libros» es CD: haber no tiene sujeto', '«tres libros» is a CD: haber has no subject', '«tres libros» és CD: haber no té subjecte'), 'Los hay'],
          ['Ana está cansada', T('«cansada» es atributo: ese «lo» no cambia nunca', '«cansada» is an attribute: that «lo» never changes', '«cansada» és atribut: aquest «lo» no canvia mai'), 'Ana lo está / Ellas lo están'],
          ['Confío en Ana', T('«en Ana» es complemento de régimen: lo pide el verbo', '«en Ana» is a prepositional object: the verb asks for it', '«en Ana» és complement de règim: el demana el verb'), 'Confío en ella'],
          ['Compré flores para mi madre', T('«para mi madre» no es CI según la RAE: el CI lleva «a». Algunos libros sí lo dan por bueno: sigue el tuyo', '«para mi madre» is not a CI for the Spanish Academy: a CI takes «a». Some textbooks do accept it: follow yours', '«para mi madre» no és CI segons la RAE: el CI porta «a». Alguns llibres sí que ho donen per bo: segueix el teu'), T('Con «a» sí: Le compré flores a mi madre', 'With «a» it is: Le compré flores a mi madre', 'Amb «a» sí: Le compré flores a mi madre')],
        ],
      },
      texto: T(
        ['No te fíes de preguntar «¿qué?» al verbo. En «Me gusta el cine» responde «el cine», y no es el CD: es el sujeto («Me gustan las películas»). La prueba buena es la del pronombre.'],
        ['Do not rely on asking «what?» after the verb. In «Me gusta el cine» the answer is «el cine», and it is not the CD: it is the subject («Me gustan las películas»). The pronoun test is the good one.'],
        ['No et refiïs de preguntar «què?» al verb. A «Me gusta el cine» respon «el cine», i no és el CD: és el subjecte («Me gustan las películas»). La prova bona és la del pronom.']),
    },
  ],
  preguntas: [
    duda(T('¿Se puede decir «le vi»?', 'Can you say «le vi»?', 'Es pot dir «le vi»?'),
      T('Si hablas de un hombre, sí: la RAE lo admite en singular («A Luis le vi ayer»), aunque recomienda «lo vi». Con mujeres y con cosas no vale: «A Marta la vi», «El pan lo compré».', 'If you mean a man, yes: the Spanish Academy accepts it in the singular («A Luis le vi ayer»), although it recommends «lo vi». It does not work with women or things: «A Marta la vi», «El pan lo compré».', 'Si parles d’un home, sí: la RAE ho admet en singular («A Luis le vi ayer»), tot i que recomana «lo vi». Amb dones i amb coses no val: «A Marta la vi», «El pan lo compré».')),
    duda(T('¿Por qué se dice «se lo doy» y no «le lo doy»?', 'Why is it «se lo doy» and not «le lo doy»?', 'Per què es diu «se lo doy» i no «le lo doy»?'),
      T('Porque le y les se convierten en se cuando van delante de lo, la, los o las. Ese se es el CI de siempre, con otra forma.', 'Because le and les turn into se before lo, la, los or las. That se is the usual CI in a different form.', 'Perquè le i les es converteixen en se quan van davant de lo, la, los o las. Aquest se és el CI de sempre, amb una altra forma.')),
    duda(T('¿Todas las oraciones tienen complemento directo?', 'Does every sentence have a direct object?', 'Totes les oracions tenen complement directe?'),
      T('No. Lo llevan los verbos transitivos, como comprar, leer o ver. Los intransitivos, como nacer, llegar o ir, no lo admiten, y con ser, estar y parecer lo que hay es un atributo.', 'No. Transitive verbs have one, such as comprar, leer or ver. Intransitive verbs, such as nacer, llegar or ir, do not take one, and with ser, estar and parecer what you have is an attribute.', 'No. En porten els verbs transitius, com comprar, leer o ver. Els intransitius, com nacer, llegar o ir, no n’admeten, i amb ser, estar i parecer el que hi ha és un atribut.')),
  ],
  ejercicios: [
    ej(T('Señala el CD y el CI: «El profesor explicó la lección a los alumnos».', 'Find the CD and the CI: «El profesor explicó la lección a los alumnos».', 'Assenyala el CD i el CI: «El profesor explicó la lección a los alumnos».'),
      T('CD: la lección («la explicó»). CI: a los alumnos («les explicó la lección»).', 'CD: la lección («la explicó»). CI: a los alumnos («les explicó la lección»).', 'CD: la lección («la explicó»). CI: a los alumnos («les explicó la lección»).')),
    ej(T('Cambia los dos complementos por pronombres: «Llevé los apuntes a Marta».', 'Replace both objects with pronouns: «Llevé los apuntes a Marta».', 'Canvia els dos complements per pronoms: «Llevé los apuntes a Marta».'),
      T('«Se los llevé»: se = a Marta (CI) y los = los apuntes (CD).', '«Se los llevé»: se = a Marta (CI) and los = los apuntes (CD).', '«Se los llevé»: se = a Marta (CI) i los = los apuntes (CD).')),
    ej(T('¿CD o CI? «Acompañé a mi madre».', 'CD or CI? «Acompañé a mi madre».', 'CD o CI? «Acompañé a mi madre».'),
      T('CD: «La acompañé». Lleva «a» porque es una persona.', 'CD: «La acompañé». It takes «a» because it is a person.', 'CD: «La acompañé». Porta «a» perquè és una persona.')),
    ej(T('¿Qué es «me» en cada frase? a) «Me vio en el parque». b) «Me prestó su bici».', 'What is «me» in each sentence? a) «Me vio en el parque». b) «Me prestó su bici».', 'Què és «me» a cada frase? a) «Me vio en el parque». b) «Me prestó su bici».'),
      T('a) CD: «Lo vio en el parque». b) CI: «Le prestó su bici».', 'a) CD: «Lo vio en el parque». b) CI: «Le prestó su bici».', 'a) CD: «Lo vio en el parque». b) CI: «Le prestó su bici».')),
    ej(T('¿Qué función tiene «la música» en «Nos gusta la música»?', 'What is «la música» in «Nos gusta la música»?', 'Quina funció té «la música» a «Nos gusta la música»?'),
      T('Es el sujeto: «Nos gustan las canciones» (el verbo cambia con él). El CI es nos.', 'It is the subject: «Nos gustan las canciones» (the verb changes with it). The CI is nos.', 'És el subjecte: «Nos gustan las canciones» (el verb canvia amb ell). El CI és nos.')),
    ej(T('Pasa a pasiva y di cuál era el CD: «Los bomberos apagaron el fuego».', 'Turn it into the passive and say which was the CD: «Los bomberos apagaron el fuego».', 'Passa-la a passiva i digues quin era el CD: «Los bomberos apagaron el fuego».'),
      T('«El fuego fue apagado por los bomberos». El CD era el fuego: ahora es el sujeto.', '«El fuego fue apagado por los bomberos». The CD was el fuego: now it is the subject.', '«El fuego fue apagado por los bomberos». El CD era el fuego: ara és el subjecte.')),
    ej(T('Corrige: «A Lucía le vi ayer» y «La dije que viniera».', 'Correct: «A Lucía le vi ayer» and «La dije que viniera».', 'Corregeix: «A Lucía le vi ayer» i «La dije que viniera».'),
      T('«A Lucía la vi ayer» (es CD) y «Le dije que viniera» (es CI). El primer error se llama leísmo y el segundo, laísmo.', '«A Lucía la vi ayer» (it is a CD) and «Le dije que viniera» (it is a CI). The first mistake is called leísmo and the second, laísmo.', '«A Lucía la vi ayer» (és CD) i «Le dije que viniera» (és CI). El primer error es diu leísmo i el segon, laísmo.')),
  ],
}

const sumasRestas = {
  metaTitle: T(
    'Sumas y restas llevando: cómo se hacen, trucos y ejemplos — resumen y ejercicios resueltos',
    'Column addition and subtraction with carrying and exchanging — summary and practice questions',
    'Sumes i restes portant-ne: com es fan, trucs i exemples — resum i exercicis resolts'),
  metaDesc: T(
    'Cómo hacer sumas y restas llevando de dos y tres cifras paso a paso, trucos para calcular de cabeza, la prueba de la resta y problemas resueltos de Primaria.',
    'How to add and subtract two- and three-digit numbers in columns step by step, mental maths tricks, how to check a subtraction and solved problems.',
    'Com es fan les sumes i restes portant-ne de dues i tres xifres pas a pas, trucs per calcular de cap, la prova de la resta i problemes resolts de Primària.'),
  resumen: T(
    ['Sumar es juntar cantidades y restar es quitar, o averiguar cuánto falta de una a otra. Con números grandes se colocan en columna, unidades debajo de unidades y decenas debajo de decenas, y se empieza siempre por la derecha.',
      'Si una columna suma 10 o más, se escribe la cifra de las unidades y la decena pasa a la columna siguiente: «me llevo una». En una resta, si la cifra de arriba es más pequeña que la de abajo, se le suman 10 y también se lleva una.'],
    ['Adding is putting amounts together; subtracting is taking away, or finding how much is missing from one number to another. With big numbers you line them up in columns, ones under ones and tens under tens, and always start on the right.',
      'If a column adds up to 10 or more, you write the ones digit and carry the ten to the next column. In a subtraction, if the top digit is smaller than the bottom one, you exchange: you take one ten from the next column and turn it into ten ones.'],
    ['Sumar és ajuntar quantitats i restar és treure, o esbrinar quant falta d’una a l’altra. Amb nombres grans es col·loquen en columna, unitats sota unitats i desenes sota desenes, i es comença sempre per la dreta.',
      'Si una columna suma 10 o més, s’escriu la xifra de les unitats i la desena passa a la columna següent: «en porto una». En una resta, si la xifra de dalt és més petita que la de baix, s’hi sumen 10 i també se’n porta una.']),
  puntosClave: T(
    ['Unidades con unidades, decenas con decenas, y se empieza por la derecha.', 'Suma: 47 + 38 → 7 + 8 = 15, pones 5 y te llevas 1 → 85.', 'Resta: 52 − 27 → a 2 no le puedes quitar 7, así que 12 − 7 = 5 y te llevas 1 → 25.', 'Prueba de la resta: el resultado más lo que has quitado da el primer número (25 + 27 = 52).', 'En la suma se puede cambiar el orden (3 + 8 = 8 + 3); en la resta, no.', 'Los números que se suman son los sumandos; en la resta, minuendo − sustraendo = diferencia.'],
    ['Ones under ones, tens under tens, and start on the right.', 'Adding: 47 + 38 → 7 + 8 = 15, write 5 and carry 1 → 85.', 'Subtracting: 52 − 27 → you cannot take 7 from 2, so exchange a ten: 12 − 7 = 5 → 25.', 'To check a subtraction, add the answer to what you took away: you get the first number (25 + 27 = 52).', 'You can add in any order (3 + 8 = 8 + 3); you cannot do that when subtracting.', 'The answer to an addition is the sum; the answer to a subtraction is the difference.'],
    ['Unitats amb unitats, desenes amb desenes, i es comença per la dreta.', 'Suma: 47 + 38 → 7 + 8 = 15, poses 5 i en portes 1 → 85.', 'Resta: 52 − 27 → a 2 no li pots treure 7, així que 12 − 7 = 5 i en portes 1 → 25.', 'Prova de la resta: el resultat més el que has tret dona el primer nombre (25 + 27 = 52).', 'En la suma es pot canviar l’ordre (3 + 8 = 8 + 3); en la resta, no.', 'Els nombres que se sumen són els sumands; en la resta, minuend − subtrahend = diferència.']),
  secciones: [
    {
      titulo: T('Suma llevando, paso a paso: 478 + 256', 'Adding with carrying, step by step: 478 + 256', 'Suma portant-ne, pas a pas: 478 + 256'),
      tabla: {
        columnas: T(['Columna', 'Cuenta', 'Se escribe'], ['Column', 'Sum', 'You write'], ['Columna', 'Compte', 'S’escriu']),
        filas: [
          [T('Unidades', 'Ones', 'Unitats'), '8 + 6 = 14', T('4, y me llevo 1', '4, and carry 1', '4, i en porto 1')],
          [T('Decenas', 'Tens', 'Desenes'), '7 + 5 + 1 = 13', T('3, y me llevo 1', '3, and carry 1', '3, i en porto 1')],
          [T('Centenas', 'Hundreds', 'Centenes'), '4 + 2 + 1 = 7', '7'],
        ],
      },
      lista: T(['El resultado es 734.'], ['The answer is 734.'], ['El resultat és 734.']),
    },
    {
      titulo: T('Resta llevando, paso a paso: 503 − 278', 'Subtracting with exchange, step by step: 503 − 278', 'Resta portant-ne, pas a pas: 503 − 278'),
      tabla: {
        columnas: T(['Columna', 'Cuenta', 'Se escribe'], ['Column', 'Sum', 'You write'], ['Columna', 'Compte', 'S’escriu']),
        filas: [
          [T('Unidades', 'Ones', 'Unitats'), T('a 3 no le puedo quitar 8: 13 − 8 = 5', '3 is not enough to take away 8: 13 − 8 = 5', 'a 3 no li puc treure 8: 13 − 8 = 5'), T('5, y me llevo 1', '5', '5, i en porto 1')],
          [T('Decenas', 'Tens', 'Desenes'), T('7 y 1 son 8; a 0 no le puedo quitar 8: 10 − 8 = 2', 'after the exchange there are 9 tens left: 9 − 7 = 2', '7 i 1 són 8; a 0 no li puc treure 8: 10 − 8 = 2'), T('2, y me llevo 1', '2', '2, i en porto 1')],
          [T('Centenas', 'Hundreds', 'Centenes'), T('2 y 1 son 3: 5 − 3 = 2', 'and 4 hundreds: 4 − 2 = 2', '2 i 1 són 3: 5 − 3 = 2'), '2'],
        ],
      },
      lista: T(
        ['El resultado es 225. Prueba: 225 + 278 = 503.', 'En algunos colegios se hace «pidiendo prestado»: 503 se ve como 400 + 90 + 13 y se resta 13 − 8 = 5, 9 − 7 = 2 y 4 − 2 = 2. Sale lo mismo: usa el método de tu clase.'],
        ['The answer is 225. Check: 225 + 278 = 503.', 'The exchange means looking at 503 as 400 + 90 + 13. The total is the same, but now you can subtract in every column.'],
        ['El resultat és 225. Prova: 225 + 278 = 503.', 'En algunes escoles es fa «demanant-ne prestat»: 503 es veu com 400 + 90 + 13 i es resta 13 − 8 = 5, 9 − 7 = 2 i 4 − 2 = 2. Surt el mateix: fes servir el mètode de la teva classe.']),
    },
    {
      titulo: T('Trucos para sumar y restar de cabeza', 'Tricks for adding and subtracting in your head', 'Trucs per sumar i restar de cap'),
      lista: T(
        ['Busca parejas que sumen 10: 7 + 4 + 3 + 6 = 20, porque 7 + 3 = 10 y 4 + 6 = 10.', 'Para sumar 9, suma 10 y quita 1: 46 + 9 = 55.', 'Para restar 9, quita 10 y suma 1: 46 − 9 = 37.', 'Separa decenas y unidades: en 67 + 38, 60 + 30 = 90 y 7 + 8 = 15; total, 90 + 15 = 105.', 'Para restar, cuenta lo que falta: de 68 a 70 van 2 y de 70 a 100 van 30, así que 100 − 68 = 32.'],
        ['Look for pairs that make 10: 7 + 4 + 3 + 6 = 20, because 7 + 3 = 10 and 4 + 6 = 10.', 'To add 9, add 10 and take away 1: 46 + 9 = 55.', 'To subtract 9, take away 10 and add 1: 46 − 9 = 37.', 'Split tens and ones: in 67 + 38, 60 + 30 = 90 and 7 + 8 = 15; in total, 90 + 15 = 105.', 'To subtract, count up what is missing: from 68 to 70 is 2 and from 70 to 100 is 30, so 100 − 68 = 32.'],
        ['Busca parelles que sumin 10: 7 + 4 + 3 + 6 = 20, perquè 7 + 3 = 10 i 4 + 6 = 10.', 'Per sumar 9, suma 10 i treu 1: 46 + 9 = 55.', 'Per restar 9, treu 10 i suma 1: 46 − 9 = 37.', 'Separa desenes i unitats: a 67 + 38, 60 + 30 = 90 i 7 + 8 = 15; total, 90 + 15 = 105.', 'Per restar, compta el que falta: de 68 a 70 en van 2 i de 70 a 100 en van 30, així que 100 − 68 = 32.']),
    },
  ],
  preguntas: [
    duda(T('¿Qué quiere decir «me llevo una»?', 'What does «carry one» mean?', 'Què vol dir «en porto una»?'),
      T('Que la columna ha llegado a 10 o más. Diez unidades son una decena, así que esa decena se cuenta con las demás decenas, en la columna siguiente.', 'That the column has reached 10 or more. Ten ones make one ten, so that ten is counted with the other tens, in the next column.', 'Que la columna ha arribat a 10 o més. Deu unitats són una desena, així que aquesta desena es compta amb les altres desenes, a la columna següent.')),
    duda(T('¿Cómo compruebo que una resta está bien?', 'How do I check a subtraction?', 'Com comprovo que una resta està bé?'),
      T('Suma el resultado y el número que has quitado: tiene que salir el primero. Si 52 − 27 = 25, entonces 25 + 27 = 52.', 'Add the answer to the number you took away: you should get the first number. If 52 − 27 = 25, then 25 + 27 = 52.', 'Suma el resultat i el nombre que has tret: ha de sortir el primer. Si 52 − 27 = 25, llavors 25 + 27 = 52.')),
    duda(T('¿Se puede restar un número mayor de uno menor?', 'Can you subtract a bigger number from a smaller one?', 'Es pot restar un nombre més gran d’un de més petit?'),
      T('Sí, pero el resultado es negativo: 3 − 8 = −5. Es lo que pasa con la temperatura cuando baja de cero.', 'Yes, but the answer is negative: 3 − 8 = −5. It is what happens to the temperature when it drops below zero.', 'Sí, però el resultat és negatiu: 3 − 8 = −5. És el que passa amb la temperatura quan baixa de zero.')),
  ],
  ejercicios: [
    ej(T('Calcula 365 + 487.', 'Work out 365 + 487.', 'Calcula 365 + 487.'), T('852. Unidades: 5 + 7 = 12; decenas: 6 + 8 + 1 = 15; centenas: 3 + 4 + 1 = 8.', '852. Ones: 5 + 7 = 12; tens: 6 + 8 + 1 = 15; hundreds: 3 + 4 + 1 = 8.', '852. Unitats: 5 + 7 = 12; desenes: 6 + 8 + 1 = 15; centenes: 3 + 4 + 1 = 8.')),
    ej(T('Calcula 640 − 275 y haz la prueba.', 'Work out 640 − 275 and check it.', 'Calcula 640 − 275 i fes la prova.'), T('365. Prueba: 365 + 275 = 640.', '365. Check: 365 + 275 = 640.', '365. Prova: 365 + 275 = 640.')),
    ej(T('Calcula de cabeza 58 + 29.', 'Work out 58 + 29 in your head.', 'Calcula de cap 58 + 29.'), T('58 + 30 = 88, y quitas 1: 87.', '58 + 30 = 88, take away 1: 87.', '58 + 30 = 88, i en treus 1: 87.')),
    ej(T('Completa: 45 + ___ = 72.', 'Fill in the gap: 45 + ___ = 72.', 'Completa: 45 + ___ = 72.'), T('27, porque 72 − 45 = 27.', '27, because 72 − 45 = 27.', '27, perquè 72 − 45 = 27.')),
    ej(T('En un autobús van 38 personas. Bajan 15 y suben 9. ¿Cuántas quedan?', 'There are 38 people on a bus. 15 get off and 9 get on. How many are there now?', 'En un autobús hi van 38 persones. En baixen 15 i en pugen 9. Quantes n’hi queden?'), T('38 − 15 = 23, y 23 + 9 = 32 personas.', '38 − 15 = 23, and 23 + 9 = 32 people.', '38 − 15 = 23, i 23 + 9 = 32 persones.')),
    ej(T('Compras algo de 13,40 € y pagas con 20 €. ¿Cuánto te devuelven?', 'You buy something for £13.40 and pay with £20. How much change do you get?', 'Compres una cosa de 13,40 € i pagues amb 20 €. Quant et tornen?'), T('20,00 − 13,40 = 6,60 €.', '20.00 − 13.40 = £6.60.', '20,00 − 13,40 = 6,60 €.')),
    ej(T('Calcula 1000 − 364.', 'Work out 1000 − 364.', 'Calcula 1000 − 364.'), T('636. Truco: quita 1 a los dos números y ya no hay que llevar: 999 − 363 = 636.', '636. Trick: take 1 from both numbers and there is nothing to exchange: 999 − 363 = 636.', '636. Truc: treu 1 als dos nombres i ja no cal portar-ne: 999 − 363 = 636.')),
  ],
}

const multiplicaciones = {
  metaTitle: T(
    'Multiplicaciones por una, dos y tres cifras: cómo se hacen y trucos — resumen y ejercicios',
    'Multiplying by one, two and three digits: how to do it and tricks — summary and practice questions',
    'Multiplicacions per una, dues i tres xifres: com es fan i trucs — resum i exercicis'),
  metaDesc: T(
    'Cómo multiplicar por una, dos y tres cifras paso a paso, cómo aprender las tablas de multiplicar con trucos y en qué orden, y problemas resueltos de Primaria.',
    'How to multiply by one, two and three digits step by step, how to learn the times tables with tricks and in which order, and solved problems for primary school.',
    'Com multiplicar per una, dues i tres xifres pas a pas, com aprendre les taules de multiplicar amb trucs i en quin ordre, i problemes resolts de Primària.'),
  resumen: T(
    ['Multiplicar es sumar un número varias veces: 4 × 6 es lo mismo que 6 + 6 + 6 + 6 = 24. Los números que se multiplican se llaman factores y el resultado, producto.',
      'Para multiplicar números grandes hacen falta dos cosas: saberse las tablas del 1 al 10 y colocar bien las filas. Al multiplicar por dos cifras se hace una fila por cada una, la segunda se corre un lugar a la izquierda y al final se suman.'],
    ['Multiplying is adding the same number several times: 4 × 6 is the same as 6 + 6 + 6 + 6 = 24. The numbers you multiply are called factors and the answer is the product.',
      'To multiply big numbers you need two things: knowing the times tables from 1 to 10 and setting out the rows properly. When you multiply by two digits you write one row for each digit, the second one moved one place to the left, and then you add them up.'],
    ['Multiplicar és sumar un nombre unes quantes vegades: 4 × 6 és el mateix que 6 + 6 + 6 + 6 = 24. Els nombres que es multipliquen s’anomenen factors i el resultat, producte.',
      'Per multiplicar nombres grans calen dues coses: saber-se les taules de l’1 al 10 i col·locar bé les files. En multiplicar per dues xifres es fa una fila per cada una, la segona es corre un lloc a l’esquerra i al final se sumen.']),
  puntosClave: T(
    ['El orden no cambia el resultado: 7 × 8 = 8 × 7. Así solo tienes que aprenderte media tabla.', 'Por 0 siempre da 0; por 1, el mismo número.', 'Por 10, 100 o 1000 se añaden uno, dos o tres ceros: 35 × 100 = 3500.', 'Por dos cifras: una fila por cada cifra, la segunda corrida un lugar, y se suman.', 'Por tres cifras, una fila más, corrida dos lugares.', 'Comprueba a ojo: 48 × 21 tiene que dar cerca de 50 × 20 = 1000 (da 1008).'],
    ['The order does not change the answer: 7 × 8 = 8 × 7. That way you only have to learn half the table.', 'Times 0 is always 0; times 1, the same number.', 'Times 10, 100 or 1000 you add one, two or three zeros: 35 × 100 = 3500.', 'By two digits: one row for each digit, the second moved one place, then add them up.', 'By three digits, one more row, moved two places.', 'Check roughly: 48 × 21 should be close to 50 × 20 = 1000 (it is 1008).'],
    ['L’ordre no canvia el resultat: 7 × 8 = 8 × 7. Així només t’has d’aprendre mitja taula.', 'Per 0 sempre dona 0; per 1, el mateix nombre.', 'Per 10, 100 o 1000 s’afegeixen un, dos o tres zeros: 35 × 100 = 3500.', 'Per dues xifres: una fila per cada xifra, la segona correguda un lloc, i se sumen.', 'Per tres xifres, una fila més, correguda dos llocs.', 'Comprova a ull: 48 × 21 ha de donar prop de 50 × 20 = 1000 (dona 1008).']),
  secciones: [
    {
      titulo: T('Multiplicar por dos cifras, paso a paso: 47 × 36', 'Multiplying by two digits, step by step: 47 × 36', 'Multiplicar per dues xifres, pas a pas: 47 × 36'),
      tabla: {
        columnas: T(['Fila', 'Cuenta', 'Resultado'], ['Row', 'Sum', 'Answer'], ['Fila', 'Compte', 'Resultat']),
        filas: [
          [T('Por las unidades (6)', 'By the ones (6)', 'Per les unitats (6)'), '47 × 6', '282'],
          [T('Por las decenas (30)', 'By the tens (30)', 'Per les desenes (30)'), '47 × 30', '1410'],
          [T('Se suman las dos', 'Add them up', 'Se sumen totes dues'), '282 + 1410', '1692'],
        ],
      },
      lista: T(
        ['Primera fila: 6 × 7 = 42, pongo 2 y me llevo 4; 6 × 4 = 24, y 24 + 4 = 28. Sale 282.', 'Segunda fila: 3 × 7 = 21, pongo 1 y me llevo 2; 3 × 4 = 12, y 12 + 2 = 14. Sale 141, que se escribe corrido un lugar porque ese 3 vale 30.', 'Por tres cifras es igual, con una fila más: 214 × 132 son 428 + 6420 + 21400 = 28248.'],
        ['First row: 6 × 7 = 42, write 2 and carry 4; 6 × 4 = 24, and 24 + 4 = 28. That gives 282.', 'Second row: 3 × 7 = 21, write 1 and carry 2; 3 × 4 = 12, and 12 + 2 = 14. That gives 141, written one place to the left because that 3 is worth 30.', 'By three digits it is the same with one more row: 214 × 132 is 428 + 6420 + 21400 = 28248.'],
        ['Primera fila: 6 × 7 = 42, poso 2 i en porto 4; 6 × 4 = 24, i 24 + 4 = 28. Surt 282.', 'Segona fila: 3 × 7 = 21, poso 1 i en porto 2; 3 × 4 = 12, i 12 + 2 = 14. Surt 141, que s’escriu corregut un lloc perquè aquest 3 val 30.', 'Per tres xifres és igual, amb una fila més: 214 × 132 són 428 + 6420 + 21400 = 28248.']),
    },
    {
      titulo: T('Trucos para las tablas de multiplicar', 'Tricks for the times tables', 'Trucs per a les taules de multiplicar'),
      tabla: {
        columnas: T(['Tabla', 'Truco', 'Ejemplo'], ['Table', 'Trick', 'Example'], ['Taula', 'Truc', 'Exemple']),
        filas: [
          [T('Del 4', '4 times', 'Del 4'), T('el doble de la del 2', 'double the 2 times table', 'el doble de la del 2'), T('2 × 7 = 14 → 4 × 7 = 28', '2 × 7 = 14 → 4 × 7 = 28', '2 × 7 = 14 → 4 × 7 = 28')],
          [T('Del 5', '5 times', 'Del 5'), T('la mitad de la del 10', 'half the 10 times table', 'la meitat de la del 10'), '10 × 8 = 80 → 5 × 8 = 40'],
          [T('Del 6', '6 times', 'Del 6'), T('la del 5 y una vez más', 'the 5 times table and one more', 'la del 5 i una vegada més'), '5 × 7 = 35 → 6 × 7 = 42'],
          [T('Del 8', '8 times', 'Del 8'), T('el doble de la del 4', 'double the 4 times table', 'el doble de la del 4'), '4 × 7 = 28 → 8 × 7 = 56'],
          [T('Del 9', '9 times', 'Del 9'), T('la del 10 menos una vez', 'the 10 times table minus one', 'la del 10 menys una vegada'), '10 × 7 = 70 → 9 × 7 = 63'],
          [T('Del 11', '11 times', 'De l’11'), T('se separan las cifras y en medio va su suma', 'split the digits and put their sum in the middle', 'se separen les xifres i al mig va la suma'), '11 × 43 = 473'],
        ],
      },
      lista: T(
        ['En la del 9, las dos cifras del resultado suman 9: 63 → 6 + 3 = 9. Sirve para comprobar.', 'En la del 11, si la suma pasa de 9 te llevas 1: 11 × 85 = 935.', 'Las que más cuestan son pocas: 6 × 7 = 42, 6 × 8 = 48, 7 × 8 = 56 y 8 × 9 = 72. Apréndelas aparte.'],
        ['In the 9 times table, the two digits of the answer add up to 9: 63 → 6 + 3 = 9. Use it to check.', 'In the 11 times table, if the sum is more than 9 you carry 1: 11 × 85 = 935.', 'Only a few are really hard: 6 × 7 = 42, 6 × 8 = 48, 7 × 8 = 56 and 8 × 9 = 72. Learn those separately.'],
        ['A la del 9, les dues xifres del resultat sumen 9: 63 → 6 + 3 = 9. Serveix per comprovar.', 'A la de l’11, si la suma passa de 9 en portes 1: 11 × 85 = 935.', 'Les que més costen són poques: 6 × 7 = 42, 6 × 8 = 48, 7 × 8 = 56 i 8 × 9 = 72. Aprèn-les a part.']),
    },
  ],
  preguntas: [
    duda(T('¿Por qué la segunda fila se corre un lugar?', 'Why is the second row moved one place?', 'Per què la segona fila es corre un lloc?'),
      T('Porque esa cifra es una decena y vale diez veces más. En 47 × 36, el 3 son 30, y 47 × 30 = 1410: el 0 final se puede escribir o dejar el hueco.', 'Because that digit is a ten and is worth ten times more. In 47 × 36, the 3 is 30, and 47 × 30 = 1410: you can write the final 0 or leave the gap.', 'Perquè aquesta xifra és una desena i val deu vegades més. A 47 × 36, el 3 són 30, i 47 × 30 = 1410: el 0 final es pot escriure o deixar el buit.')),
    duda(T('¿En qué orden conviene aprender las tablas?', 'In which order should you learn the tables?', 'En quin ordre convé aprendre les taules?'),
      T('Primero las del 1, 2, 5 y 10. Después la del 4 (el doble de la del 2), la del 3 y la del 9 con su truco. Al final, la del 6, la del 7 y la del 8, de las que ya sabrás casi todo por las anteriores.', 'First the 1, 2, 5 and 10 times tables. Then the 4 (double the 2), the 3 and the 9 with its trick. Finally the 6, 7 and 8, and by then you will already know most of them from the others.', 'Primer les de l’1, 2, 5 i 10. Després la del 4 (el doble de la del 2), la del 3 i la del 9 amb el seu truc. Al final, la del 6, la del 7 i la del 8, de les quals ja sabràs gairebé tot per les anteriors.')),
    duda(T('¿Cómo se multiplica con decimales?', 'How do you multiply decimals?', 'Com es multiplica amb decimals?'),
      T('Se multiplica como si no hubiera comas y al final se separan tantos decimales como tengan entre los dos números: 1,2 × 0,3 = 0,36.', 'Multiply as if there were no decimal points, then give the answer as many decimal places as the two numbers have in total: 1.2 × 0.3 = 0.36.', 'Es multiplica com si no hi hagués comes i al final se separen tants decimals com tinguin entre els dos nombres: 1,2 × 0,3 = 0,36.')),
  ],
  ejercicios: [
    ej(T('Calcula 63 × 7.', 'Work out 63 × 7.', 'Calcula 63 × 7.'), T('441. 7 × 3 = 21, pones 1 y te llevas 2; 7 × 6 = 42, y 42 + 2 = 44.', '441. 7 × 3 = 21, write 1 and carry 2; 7 × 6 = 42, and 42 + 2 = 44.', '441. 7 × 3 = 21, poses 1 i en portes 2; 7 × 6 = 42, i 42 + 2 = 44.')),
    ej(T('Calcula 58 × 24.', 'Work out 58 × 24.', 'Calcula 58 × 24.'), T('58 × 4 = 232 y 58 × 20 = 1160; en total, 232 + 1160 = 1392.', '58 × 4 = 232 and 58 × 20 = 1160; in total, 232 + 1160 = 1392.', '58 × 4 = 232 i 58 × 20 = 1160; en total, 232 + 1160 = 1392.')),
    ej(T('Calcula 305 × 12.', 'Work out 305 × 12.', 'Calcula 305 × 12.'), T('305 × 2 = 610 y 305 × 10 = 3050; en total, 610 + 3050 = 3660.', '305 × 2 = 610 and 305 × 10 = 3050; in total, 610 + 3050 = 3660.', '305 × 2 = 610 i 305 × 10 = 3050; en total, 610 + 3050 = 3660.')),
    ej(T('Una caja tiene 24 botellas. ¿Cuántas hay en 15 cajas?', 'A box holds 24 bottles. How many are there in 15 boxes?', 'Una caixa té 24 ampolles. Quantes n’hi ha en 15 caixes?'), T('24 × 10 = 240 y 24 × 5 = 120: en total, 240 + 120 = 360 botellas.', '24 × 10 = 240 and 24 × 5 = 120: in total, 240 + 120 = 360 bottles.', '24 × 10 = 240 i 24 × 5 = 120: en total, 240 + 120 = 360 ampolles.')),
    ej(T('Calcula de cabeza: a) 9 × 8; b) 25 × 4; c) 11 × 36.', 'Work out in your head: a) 9 × 8; b) 25 × 4; c) 11 × 36.', 'Calcula de cap: a) 9 × 8; b) 25 × 4; c) 11 × 36.'), T('a) 80 − 8 = 72. b) 100. c) 11 × 36 = 396: el 3, el 6 y en medio 3 + 6 = 9.', 'a) 80 − 8 = 72. b) 100. c) 11 × 36 = 396: the 3, the 6 and in between 3 + 6 = 9.', 'a) 80 − 8 = 72. b) 100. c) 11 × 36 = 396: el 3, el 6 i al mig 3 + 6 = 9.')),
    ej(T('¿Está bien 52 × 19 = 9880? Compruébalo sin hacer la cuenta entera.', 'Can 52 × 19 be 9880? Check it without doing the whole sum.', 'Pot ser que 52 × 19 sigui 9880? Comprova-ho sense fer tot el compte.'), T('No: tiene que dar cerca de 50 × 20 = 1000. El resultado es 52 × 19 = 988; sobra un 0.', 'No: it should be close to 50 × 20 = 1000. The answer is 52 × 19 = 988; there is one 0 too many.', 'No: ha de donar prop de 50 × 20 = 1000. El resultat és 52 × 19 = 988; hi sobra un 0.')),
  ],
}

const divisiones = {
  metaTitle: T(
    'Divisiones de una y dos cifras: cómo se hacen paso a paso — resumen y ejercicios resueltos',
    'Long division by one and two digits, step by step — summary and practice questions',
    'Divisions d’una i dues xifres: com es fan pas a pas — resum i exercicis resolts'),
  metaDesc: T(
    'Cómo dividir por una y por dos cifras paso a paso, cuándo se pone un 0 en el cociente, qué hacer con el resto, la prueba de la división y ejercicios resueltos.',
    'How to divide by one and two digits step by step, when to write a 0 in the quotient, what to do with the remainder, how to check a division and solved exercises.',
    'Com dividir per una i per dues xifres pas a pas, quan es posa un 0 al quocient, què fer amb el residu, la prova de la divisió i exercicis resolts.'),
  resumen: T(
    ['Dividir es repartir en partes iguales, o ver cuántas veces cabe un número en otro: 20 ÷ 4 = 5, porque 4 × 5 = 20. Lo que se reparte es el dividendo; entre cuántos, el divisor; el resultado, el cociente, y lo que sobra, el resto.',
      'Se empieza por la izquierda y se repiten siempre los mismos cuatro pasos: ver cuántas veces cabe, multiplicar, restar y bajar la cifra siguiente. El resto tiene que ser más pequeño que el divisor: si no, es que cabía una vez más.'],
    ['Dividing is sharing into equal parts, or finding how many times one number fits into another: 20 ÷ 4 = 5, because 4 × 5 = 20. The amount you share is the dividend; the number you share it by, the divisor; the answer, the quotient, and what is left over, the remainder.',
      'You start on the left and repeat the same four steps: see how many times it goes in, multiply, subtract and bring down the next digit. The remainder has to be smaller than the divisor: if not, it went in one more time.'],
    ['Dividir és repartir en parts iguals, o veure quantes vegades cap un nombre en un altre: 20 ÷ 4 = 5, perquè 4 × 5 = 20. El que es reparteix és el dividend; entre quants, el divisor; el resultat, el quocient, i el que sobra, el residu.',
      'Es comença per l’esquerra i es repeteixen sempre els mateixos quatre passos: veure quantes vegades hi cap, multiplicar, restar i baixar la xifra següent. El residu ha de ser més petit que el divisor: si no, és que hi cabia una vegada més.']),
  puntosClave: T(
    ['Dividendo ÷ divisor = cociente, y lo que sobra es el resto.', 'Los cuatro pasos: cuántas veces cabe, multiplicar, restar y bajar la siguiente.', 'Si al bajar una cifra no cabe ninguna vez, se pone un 0 en el cociente.', 'La prueba: divisor × cociente + resto = dividendo.', 'Exacta si el resto es 0; entera si sobra algo.', 'Entre 0 no se puede dividir.'],
    ['Dividend ÷ divisor = quotient, and what is left over is the remainder.', 'The four steps: how many times it goes in, multiply, subtract and bring down the next digit.', 'If it does not go in after bringing down a digit, write a 0 in the quotient.', 'To check: divisor × quotient + remainder = dividend.', 'If the remainder is 0, it divides exactly.', 'You cannot divide by 0.'],
    ['Dividend ÷ divisor = quocient, i el que sobra és el residu.', 'Els quatre passos: quantes vegades hi cap, multiplicar, restar i baixar la següent.', 'Si en baixar una xifra no hi cap cap vegada, es posa un 0 al quocient.', 'La prova: divisor × quocient + residu = dividend.', 'Exacta si el residu és 0; entera si sobra alguna cosa.', 'Entre 0 no es pot dividir.']),
  secciones: [
    {
      titulo: T('Dividir por una cifra, paso a paso: 745 ÷ 3', 'Dividing by one digit, step by step: 745 ÷ 3', 'Dividir per una xifra, pas a pas: 745 ÷ 3'),
      tabla: {
        columnas: T(['Paso', 'Cuenta', 'Cociente'], ['Step', 'Sum', 'Quotient'], ['Pas', 'Compte', 'Quocient']),
        filas: [
          [T('Coge el 7', 'Take the 7', 'Agafa el 7'), T('3 cabe 2 veces (6) y sobra 1', '3 goes in twice (6), 1 left over', '3 hi cap 2 vegades (6) i en sobra 1'), '2'],
          [T('Baja el 4: 14', 'Bring down the 4: 14', 'Baixa el 4: 14'), T('cabe 4 veces (12) y sobran 2', 'goes in 4 times (12), 2 left over', 'hi cap 4 vegades (12) i en sobren 2'), '24'],
          [T('Baja el 5: 25', 'Bring down the 5: 25', 'Baixa el 5: 25'), T('cabe 8 veces (24) y sobra 1', 'goes in 8 times (24), 1 left over', 'hi cap 8 vegades (24) i en sobra 1'), '248'],
        ],
      },
      lista: T(['El cociente es 248 y el resto, 1. Prueba: 3 × 248 + 1 = 745.'], ['The quotient is 248 and the remainder is 1. Check: 3 × 248 + 1 = 745.'], ['El quocient és 248 i el residu, 1. Prova: 3 × 248 + 1 = 745.']),
    },
    {
      titulo: T('Dividir por dos cifras, paso a paso: 936 ÷ 24', 'Dividing by two digits, step by step: 936 ÷ 24', 'Dividir per dues xifres, pas a pas: 936 ÷ 24'),
      tabla: {
        columnas: T(['Paso', 'Cuenta', 'Cociente'], ['Step', 'Sum', 'Quotient'], ['Pas', 'Compte', 'Quocient']),
        filas: [
          [T('Coge dos cifras: 93', 'Take two digits: 93', 'Agafa dues xifres: 93'), T('¿4 veces? 24 × 4 = 96, se pasa. Con 3: 24 × 3 = 72, y sobran 21', '4 times? 24 × 4 = 96, too much. Try 3: 24 × 3 = 72, 21 left over', '4 vegades? 24 × 4 = 96, es passa. Amb 3: 24 × 3 = 72, i en sobren 21'), '3'],
          [T('Baja el 6: 216', 'Bring down the 6: 216', 'Baixa el 6: 216'), T('24 × 9 = 216, y no sobra nada', '24 × 9 = 216, nothing left over', '24 × 9 = 216, i no sobra res'), '39'],
        ],
      },
      lista: T(
        ['Para tantear, tapa la última cifra de los dos números: 93 entre 24 se parece a 9 entre 2, que son 4. Si te pasas, baja uno.', 'Otro truco: redondea el divisor. Con 24, piensa en 25, 50, 75, 100: en 93 cabe 3 veces.', 'Si las dos primeras cifras son menos que el divisor, coge tres: en 150 ÷ 25 = 6 se empieza por 150.', 'Si bajas una cifra y no cabe ninguna vez, pon un 0 en el cociente y baja la siguiente: 624 ÷ 6 = 104.'],
        ['To estimate, cover the last digit of both numbers: 93 divided by 24 is like 9 divided by 2, which is 4. If it is too much, go down one.', 'Another trick: round the divisor. For 24, think of 25, 50, 75, 100: it goes into 93 three times.', 'If the first two digits are smaller than the divisor, take three: in 150 ÷ 25 = 6 you start with 150.', 'If you bring down a digit and it does not go in, write a 0 in the quotient and bring down the next one: 624 ÷ 6 = 104.'],
        ['Per temptejar, tapa l’última xifra dels dos nombres: 93 entre 24 s’assembla a 9 entre 2, que són 4. Si et passes, baixa’n un.', 'Un altre truc: arrodoneix el divisor. Amb 24, pensa en 25, 50, 75, 100: en 93 hi cap 3 vegades.', 'Si les dues primeres xifres són menys que el divisor, agafa’n tres: a 150 ÷ 25 = 6 es comença per 150.', 'Si baixes una xifra i no hi cap cap vegada, posa un 0 al quocient i baixa la següent: 624 ÷ 6 = 104.']),
    },
    {
      titulo: T('¿Y si sobra algo?', 'What if there is something left over?', 'I si sobra alguna cosa?'),
      texto: T(
        ['Puedes seguir con decimales: pones la coma en el cociente, añades un 0 al resto y continúas. En 7 ÷ 2 cabe 3 veces y sobra 1; con la coma, 10 ÷ 2 = 5, así que 7 ÷ 2 = 3,5.', 'En un problema, piensa antes qué significa el resto. Si en cada coche caben 4 personas y sois 14, 14 ÷ 4 da 3 y sobran 2: hacen falta 4 coches, no 3,5.'],
        ['You can go on with decimals: write the point in the quotient, add a 0 to the remainder and continue. In 7 ÷ 2 it goes in 3 times with 1 left over; after the point, 10 ÷ 2 = 5, so 7 ÷ 2 = 3.5.', 'In a word problem, first think about what the remainder means. If each car takes 4 people and there are 14 of you, 14 ÷ 4 gives 3 with 2 left over: you need 4 cars, not 3.5.'],
        ['Pots continuar amb decimals: poses la coma al quocient, afegeixes un 0 al residu i continues. A 7 ÷ 2 hi cap 3 vegades i en sobra 1; amb la coma, 10 ÷ 2 = 5, així que 7 ÷ 2 = 3,5.', 'En un problema, pensa abans què vol dir el residu. Si a cada cotxe hi caben 4 persones i sou 14, 14 ÷ 4 dona 3 i en sobren 2: calen 4 cotxes, no 3,5.']),
    },
  ],
  preguntas: [
    duda(T('¿Cuántas cifras tendrá el cociente?', 'How many digits will the quotient have?', 'Quantes xifres tindrà el quocient?'),
      T('Una por lo primero que coges y otra por cada cifra que bajas. En 936 ÷ 24 coges 93 y bajas una, así que son dos. Si lo cuentas antes de empezar, no te olvidarás de ningún 0.', 'One for the first part you take and one more for each digit you bring down. In 936 ÷ 24 you take 93 and bring down one, so there are two. If you count them before you start, you will not forget a 0.', 'Una pel primer que agafes i una altra per cada xifra que baixes. A 936 ÷ 24 agafes 93 i en baixes una, així que són dues. Si ho comptes abans de començar, no t’oblidaràs de cap 0.')),
    duda(T('¿Por qué no se puede dividir entre 0?', 'Why can you not divide by 0?', 'Per què no es pot dividir entre 0?'),
      T('Porque ningún número multiplicado por 0 da, por ejemplo, 5. Al revés sí se puede: 0 ÷ 5 = 0.', 'Because no number times 0 gives, say, 5. The other way round is fine: 0 ÷ 5 = 0.', 'Perquè cap nombre multiplicat per 0 dona, per exemple, 5. Al revés sí que es pot: 0 ÷ 5 = 0.')),
    duda(T('¿Cómo se divide entre 10, 100 o 1000?', 'How do you divide by 10, 100 or 1000?', 'Com es divideix entre 10, 100 o 1000?'),
      T('Moviendo la coma a la izquierda uno, dos o tres lugares: 450 ÷ 10 = 45 y 450 ÷ 100 = 4,5.', 'By moving the decimal point one, two or three places to the left: 450 ÷ 10 = 45 and 450 ÷ 100 = 4.5.', 'Movent la coma a l’esquerra un, dos o tres llocs: 450 ÷ 10 = 45 i 450 ÷ 100 = 4,5.')),
  ],
  ejercicios: [
    ej(T('Calcula 96 ÷ 4.', 'Work out 96 ÷ 4.', 'Calcula 96 ÷ 4.'), T('24. En 9 cabe 2 veces (8) y sobra 1; bajas el 6: 16 ÷ 4 = 4.', '24. It goes into 9 twice (8) with 1 left over; bring down the 6: 16 ÷ 4 = 4.', '24. En 9 hi cap 2 vegades (8) i en sobra 1; baixes el 6: 16 ÷ 4 = 4.')),
    ej(T('Calcula 530 ÷ 6 y haz la prueba.', 'Work out 530 ÷ 6 and check it.', 'Calcula 530 ÷ 6 i fes la prova.'), T('88 y sobran 2. Prueba: 6 × 88 + 2 = 530.', '88 with 2 left over. Check: 6 × 88 + 2 = 530.', '88 i en sobren 2. Prova: 6 × 88 + 2 = 530.')),
    ej(T('Calcula 812 ÷ 4. Ojo con el 0.', 'Work out 812 ÷ 4. Watch out for the 0.', 'Calcula 812 ÷ 4. Compte amb el 0.'), T('203. Al bajar el 1 no cabe ninguna vez: pones 0 y bajas el 2; 12 ÷ 4 = 3.', '203. When you bring down the 1 it does not go in: write 0 and bring down the 2; 12 ÷ 4 = 3.', '203. En baixar l’1 no hi cap cap vegada: poses 0 i baixes el 2; 12 ÷ 4 = 3.')),
    ej(T('Calcula 744 ÷ 31.', 'Work out 744 ÷ 31.', 'Calcula 744 ÷ 31.'), T('24. En 74 cabe 2 veces: 31 × 2 = 62, y sobran 12. Bajas el 4: 124 ÷ 31 = 4.', '24. It goes into 74 twice: 31 × 2 = 62, 12 left over. Bring down the 4: 124 ÷ 31 = 4.', '24. En 74 hi cap 2 vegades: 31 × 2 = 62, i en sobren 12. Baixes el 4: 124 ÷ 31 = 4.')),
    ej(T('Calcula 1575 ÷ 45.', 'Work out 1575 ÷ 45.', 'Calcula 1575 ÷ 45.'), T('35. En 15 no cabe, así que coges 157: 45 × 3 = 135, y sobran 22. Bajas el 5: 225 ÷ 45 = 5.', '35. It does not go into 15, so take 157: 45 × 3 = 135, 22 left over. Bring down the 5: 225 ÷ 45 = 5.', '35. En 15 no hi cap, així que agafes 157: 45 × 3 = 135, i en sobren 22. Baixes el 5: 225 ÷ 45 = 5.')),
    ej(T('260 alumnos van de excursión en autobuses de 55 plazas. ¿Cuántos hacen falta?', '260 pupils are going on a trip in coaches with 55 seats. How many coaches are needed?', '260 alumnes van d’excursió en autocars de 55 places. Quants en calen?'), T('55 × 4 = 220, así que con 4 quedarían 40 sin plaza: hacen falta 5.', '55 × 4 = 220, so with 4 coaches 40 pupils would have no seat: 5 are needed.', '55 × 4 = 220, així que amb 4 en quedarien 40 sense plaça: en calen 5.')),
    ej(T('Calcula 9 ÷ 4 con decimales.', 'Work out 9 ÷ 4 with decimals.', 'Calcula 9 ÷ 4 amb decimals.'), T('9 ÷ 4 = 2,25. Cabe 2 veces y sobra 1; con la coma, en 10 cabe 2 y sobran 2; 20 ÷ 4 = 5.', '9 ÷ 4 = 2.25. It goes in twice with 1 left over; after the point, it goes into 10 twice with 2 left over; 20 ÷ 4 = 5.', '9 ÷ 4 = 2,25. Hi cap 2 vegades i en sobra 1; amb la coma, en 10 hi cap 2 i en sobren 2; 20 ÷ 4 = 5.')),
  ],
}

const finanzas = {
  metaTitle: T(
    'Finanzas personales: presupuesto, ahorro, interés simple y compuesto — resumen y ejercicios',
    'Personal finance: budgeting, saving, simple and compound interest — summary and practice questions',
    'Finances personals: pressupost, estalvi, interès simple i compost — resum i exercicis'),
  metaDesc: T(
    'Cómo hacer un presupuesto, qué es la inflación, el interés simple y el compuesto con ejercicios resueltos, la TAE, cuándo conviene una deuda y cómo reconocer una estafa.',
    'How to make a budget, what inflation is, simple and compound interest with solved exercises, the APR, when a debt makes sense and how to spot a scam.',
    'Com fer un pressupost, què és la inflació, l’interès simple i el compost amb exercicis resolts, la TAE, quan convé un deute i com reconèixer una estafa.'),
  resumen: T(
    ['Las finanzas personales son las decisiones que tomas con tu dinero: cuánto entra, en qué se gasta, cuánto se guarda y si conviene pedir prestado. Todo empieza por un presupuesto: apuntar los ingresos y los gastos para ver si sobra o falta.',
      'Tres ideas pesan mucho con los años. La inflación hace que el dinero parado compre cada vez menos. El interés compuesto hace que los ahorros crezcan cada vez más deprisa. Y quien promete ganar mucho sin riesgo casi siempre está intentando estafarte.'],
    ['Personal finance is about the decisions you make with your money: how much comes in, what it is spent on, how much you save and whether borrowing makes sense. It all starts with a budget: writing down what you earn and what you spend to see whether you have money left.',
      'Three ideas matter a lot over the years. Inflation means money that sits still buys less and less. Compound interest means savings grow faster and faster. And anyone who promises big gains with no risk is almost always trying to scam you.'],
    ['Les finances personals són les decisions que prens amb els teus diners: quant entra, en què es gasta, quant es guarda i si convé demanar prestat. Tot comença per un pressupost: apuntar els ingressos i les despeses per veure si en sobren o en falten.',
      'Tres idees pesen molt amb els anys. La inflació fa que els diners aturats comprin cada vegada menys. L’interès compost fa que els estalvis creixin cada vegada més de pressa. I qui promet guanyar molt sense risc gairebé sempre intenta estafar-te.']),
  puntosClave: T(
    ['Presupuesto: ingresos − gastos. Si sale positivo, ahorras; si sale negativo, te endeudas.', 'Inflación: los precios suben y con el mismo dinero compras menos.', 'Interés simple: siempre se calcula sobre la cantidad del principio.', 'Interés compuesto: también se cobra por los intereses ya ganados.', 'TAE: junta el interés y las comisiones; es la cifra que sirve para comparar préstamos.', 'Diversificar es repartir el dinero para no depender de una sola cosa.'],
    ['Budget: income − expenses. If it is positive, you save; if it is negative, you go into debt.', 'Inflation: prices go up and the same money buys less.', 'Simple interest: always worked out on the starting amount.', 'Compound interest: you also earn interest on the interest already gained.', 'APR: it includes interest and fees; it is the figure to use when comparing loans.', 'Diversifying is spreading your money so you do not depend on a single thing.'],
    ['Pressupost: ingressos − despeses. Si surt positiu, estalvies; si surt negatiu, t’endeutes.', 'Inflació: els preus pugen i amb els mateixos diners compres menys.', 'Interès simple: sempre es calcula sobre la quantitat del principi.', 'Interès compost: també es cobra pels interessos ja guanyats.', 'TAE: ajunta l’interès i les comissions; és la xifra que serveix per comparar préstecs.', 'Diversificar és repartir els diners per no dependre d’una sola cosa.']),
  secciones: [
    {
      titulo: T('Un presupuesto de ejemplo: 60 € al mes', 'A sample budget: £60 a month', 'Un pressupost d’exemple: 60 € al mes'),
      tabla: {
        columnas: T(['En qué', 'Cuánto', 'Tipo'], ['What for', 'How much', 'Type'], ['En què', 'Quant', 'Tipus']),
        filas: [
          [T('Móvil', 'Phone', 'Mòbil'), T('10 €', '£10', '10 €'), T('gasto fijo: igual todos los meses', 'fixed expense: the same every month', 'despesa fixa: igual cada mes')],
          [T('Transporte', 'Transport', 'Transport'), T('12 €', '£12', '12 €'), T('gasto fijo', 'fixed expense', 'despesa fixa')],
          [T('Salir y caprichos', 'Going out and treats', 'Sortir i capritxos'), T('20 €', '£20', '20 €'), T('gasto variable: aquí se puede recortar', 'variable expense: you can cut back here', 'despesa variable: aquí es pot retallar')],
          [T('Ahorro', 'Savings', 'Estalvi'), T('18 €', '£18', '18 €'), T('se aparta al principio, no lo que sobre', 'set aside first, not whatever is left', 's’aparta al principi, no el que sobri')],
        ],
      },
      lista: T(
        ['Una guía muy usada es la regla 50/30/20: la mitad para lo necesario, un 30 % para lo que te apetece y un 20 % para ahorrar. Orienta, pero no es una ley.'],
        ['A popular guide is the 50/30/20 rule: half for what you need, 30% for what you want and 20% for saving. It helps, but it is not a law.'],
        ['Una guia molt usada és la regla 50/30/20: la meitat per al necessari, un 30 % per al que et ve de gust i un 20 % per estalviar. Orienta, però no és una llei.']),
    },
    {
      titulo: T('Interés simple y compuesto: 1000 € al 5 %', 'Simple and compound interest: £1000 at 5%', 'Interès simple i compost: 1000 € al 5 %'),
      texto: T(
        ['Simple: capital × interés × años. Compuesto: capital × (1 + interés) elevado al número de años. Al principio casi no se nota la diferencia; a los veinte años, sí.'],
        ['Simple: amount × rate × years. Compound: amount × (1 + rate) to the power of the number of years. At first you hardly notice the difference; after twenty years, you do.'],
        ['Simple: capital × interès × anys. Compost: capital × (1 + interès) elevat al nombre d’anys. Al principi gairebé no es nota la diferència; al cap de vint anys, sí.']),
      tabla: {
        columnas: T(['Años', 'Con interés simple', 'Con interés compuesto'], ['Years', 'With simple interest', 'With compound interest'], ['Anys', 'Amb interès simple', 'Amb interès compost']),
        filas: [
          ['1', T('1050 €', '£1050', '1050 €'), T('1050 €', '£1050', '1050 €')],
          ['2', T('1100 €', '£1100', '1100 €'), T('1102,50 €', '£1102.50', '1102,50 €')],
          ['3', T('1150 €', '£1150', '1150 €'), T('1157,63 €', '£1157.63', '1157,63 €')],
          ['20', T('2000 €', '£2000', '2000 €'), T('2653,30 €', '£2653.30', '2653,30 €')],
        ],
      },
    },
    {
      titulo: T('Cómo reconocer una estafa', 'How to spot a scam', 'Com reconèixer una estafa'),
      lista: T(
        ['Promete mucha ganancia «garantizada» o sin riesgo. Eso no existe.', 'Mete prisa: «solo hoy», «quedan dos plazas».', 'Pide contraseñas, códigos que te llegan al móvil o pagar antes para cobrar un premio.', 'No aparece en los registros oficiales. En España se mira en las webs de la CNMV y del Banco de España.', 'Si ves dos de estas señales juntas, no contestes y cuéntaselo a alguien de confianza.'],
        ['It promises big «guaranteed» gains or no risk. That does not exist.', 'It rushes you: «today only», «two places left».', 'It asks for passwords, codes sent to your phone or a payment before you can collect a prize.', 'It is not in the official registers. In the United Kingdom you can check the Financial Conduct Authority’s website.', 'If you see two of these signs together, do not reply and tell someone you trust.'],
        ['Promet molt de guany «garantit» o sense risc. Això no existeix.', 'Fica pressa: «només avui», «queden dues places».', 'Demana contrasenyes, codis que t’arriben al mòbil o pagar abans per cobrar un premi.', 'No surt als registres oficials. A Espanya es mira als webs de la CNMV i del Banc d’Espanya.', 'Si veus dues d’aquestes senyals juntes, no contestis i explica-ho a algú de confiança.']),
    },
  ],
  preguntas: [
    duda(T('¿Por qué el dinero guardado pierde valor?', 'Why does money you keep at home lose value?', 'Per què els diners guardats perden valor?'),
      T('Por la inflación. Si los precios suben un 3 % en un año, con los 100 € que guardaste compras lo que un año antes costaba unos 97 €.', 'Because of inflation. If prices go up 3% in a year, the £100 you put away buys what cost about £97 a year earlier.', 'Per la inflació. Si els preus pugen un 3 % en un any, amb els 100 € que vas guardar compres el que un any abans costava uns 97 €.')),
    duda(T('¿Qué diferencia hay entre una tarjeta de débito y una de crédito?', 'What is the difference between a debit and a credit card?', 'Quina diferència hi ha entre una targeta de dèbit i una de crèdit?'),
      T('Con la de débito pagas con el dinero que ya tienes en la cuenta. Con la de crédito te lo adelanta el banco y lo devuelves después; si lo aplazas, pagas intereses, que suelen ser altos.', 'With a debit card you pay with money you already have in your account. With a credit card the bank lends it to you and you pay it back later; if you spread the payments you pay interest, which is usually high.', 'Amb la de dèbit pagues amb els diners que ja tens al compte. Amb la de crèdit te’ls avança el banc i els tornes després; si ho ajornes, pagues interessos, que solen ser alts.')),
    duda(T('¿Todas las deudas son malas?', 'Are all debts bad?', 'Tots els deutes són dolents?'),
      T('No. Una deuda para algo que dura o que ayuda a ganar dinero, como una casa o unos estudios, puede tener sentido si la cuota cabe en el presupuesto. Endeudarse por un capricho sale más caro que ahorrar antes.', 'No. A debt for something that lasts or helps you earn money, such as a home or a course, can make sense if the payment fits in your budget. Borrowing for a treat costs more than saving first.', 'No. Un deute per a una cosa que dura o que ajuda a guanyar diners, com una casa o uns estudis, pot tenir sentit si la quota cap al pressupost. Endeutar-se per un capritx surt més car que estalviar abans.')),
  ],
  ejercicios: [
    ej(T('Ganas 80 € al mes y gastas 65 €. ¿Cuánto ahorras en un año?', 'You earn £80 a month and spend £65. How much do you save in a year?', 'Guanyes 80 € al mes i en gastes 65. Quant estalvies en un any?'), T('80 − 65 = 15 € al mes; 15 × 12 = 180 € al año.', '80 − 65 = £15 a month; 15 × 12 = £180 a year.', '80 − 65 = 15 € al mes; 15 × 12 = 180 € l’any.')),
    ej(T('Metes 500 € al 4 % de interés simple durante 3 años. ¿Cuánto tendrás?', 'You put £500 at 4% simple interest for 3 years. How much will you have?', 'Poses 500 € al 4 % d’interès simple durant 3 anys. Quant tindràs?'), T('500 × 0,04 × 3 = 60 € de intereses: en total, 560 €.', '500 × 0.04 × 3 = £60 in interest: £560 in total.', '500 × 0,04 × 3 = 60 € d’interessos: en total, 560 €.')),
    ej(T('¿Y si esos 500 € están al 4 % de interés compuesto?', 'And if those £500 earn 4% compound interest?', 'I si aquests 500 € estan al 4 % d’interès compost?'), T('500 × 1,04³ ≈ 562,43 €. Son 2,43 € más que con el simple.', '500 × 1.04³ ≈ £562.43. That is £2.43 more than with simple interest.', '500 × 1,04³ ≈ 562,43 €. Són 2,43 € més que amb el simple.')),
    ej(T('Un móvil cuesta 300 €. A plazos son 12 cuotas de 29 €. ¿Cuánto más pagas?', 'A phone costs £300. In instalments it is 12 payments of £29. How much more do you pay?', 'Un mòbil costa 300 €. A terminis són 12 quotes de 29 €. Quant pagues de més?'), T('12 × 29 = 348 €: pagas 48 € más, un 16 % del precio.', '12 × 29 = £348: you pay £48 more, 16% of the price.', '12 × 29 = 348 €: pagues 48 € més, un 16 % del preu.')),
    ej(T('Tu sueldo sube un 2 % y los precios, un 4 %. ¿Puedes comprar más o menos que antes?', 'Your pay goes up 2% and prices go up 4%. Can you buy more or less than before?', 'El teu sou puja un 2 % i els preus, un 4 %. Pots comprar més o menys que abans?'), T('Menos: los precios suben más deprisa que tu sueldo. Has perdido casi un 2 % de poder de compra.', 'Less: prices are rising faster than your pay. You have lost almost 2% of your purchasing power.', 'Menys: els preus pugen més de pressa que el teu sou. Has perdut gairebé un 2 % de poder de compra.')),
    ej(T('Te escriben: «Invierte 50 € hoy y mañana tienes 500 €, garantizado». ¿Qué señales ves?', 'You get a message: «Invest £50 today and have £500 tomorrow, guaranteed». What warning signs do you see?', 'T’escriuen: «Inverteix 50 € avui i demà en tens 500, garantit». Quins senyals hi veus?'), T('Ganancia enorme y garantizada, y prisa. Son dos señales claras de estafa: no se contesta.', 'A huge, guaranteed gain and a rush. Those are two clear signs of a scam: do not reply.', 'Guany enorme i garantit, i pressa. Són dos senyals clars d’estafa: no es contesta.')),
  ],
}

export const TEMAS_BASICOS = {
  articles,
  'complemento-directo-indirecto': complementos,
  'sumas-restas': sumasRestas,
  multiplicaciones,
  divisiones,
  'finanzas-personales': finanzas,
}
