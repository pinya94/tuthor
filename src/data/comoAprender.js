// «Cómo aprender…»: los pasos para dominar un tema. Cada paso dice QUÉ hay que
// entender, y el juego o el examen sale solo como la forma de practicarlo.
// Sustituye en esas páginas a «Juegos para practicar este tema», que describía
// los juegos y no respondía a lo que busca la gente (dic-2026).
// Clave = id en CONTENIDO_TEMA. En `practica`, uno de estos:
//   juego: slug de /juegos · examen: ruta de /examen (state, si lo necesita)
//   ancla: id de un apartado de la misma página (titulo obligatorio)
// `captura: true` enseña la captura del juego. `idiomas`: solo en esos.
const T = (es, en, ca) => ({ es, en, ca })

export const COMO_APRENDER = {
  funciones: {
    titulo: T('Cómo aprender las funciones', 'How to learn functions', 'Com aprendre les funcions'),
    intro: T(
      'Lo difícil de las funciones no son las cuentas, sino ver que la fórmula y la gráfica dicen lo mismo. Ve en este orden.',
      'The hard part of functions is not the arithmetic: it is seeing that the formula and the graph say the same thing. Go in this order.',
      'El més difícil de les funcions no són els comptes, sinó veure que la fórmula i la gràfica diuen el mateix. Segueix aquest ordre.'),
    pasos: [
      { titulo: T('Entiende qué hace cada número', 'Understand what each number does', 'Entén què fa cada nombre'),
        texto: T(
          'En y = mx + n, la m es la pendiente: cuánto sube o baja la recta cada vez que avanzas 1. La n es la altura a la que corta el eje Y. Si cambias la m, la recta se inclina; si cambias la n, sube o baja entera.',
          'In y = mx + n, m is the slope: how much the line goes up or down each time you move 1 to the right. n is the height where it crosses the Y axis. Change m and the line tilts; change n and the whole line moves up or down.',
          'A y = mx + n, la m és el pendent: quant puja o baixa la recta cada vegada que avances 1. La n és l’altura on talla l’eix Y. Si canvies la m, la recta s’inclina; si canvies la n, puja o baixa sencera.'),
        practica: { juego: 'funciones-grafica', captura: true, hace: T(
          'cambias los dos números y ves moverse la recta hasta que encaja con la dibujada (la n se llama ahí b).',
          'you change both numbers and watch the line move until it matches the one drawn (n is called b there).',
          'canvies els dos nombres i veus moure’s la recta fins que encaixa amb la dibuixada (la n s’hi diu b).') } },
      { titulo: T('Pasa de la fórmula al dibujo', 'Go from the formula to the graph', 'Passa de la fórmula al dibuix'),
        texto: T(
          'Para dibujar una recta bastan dos puntos: elige un valor de x, calcula la y y repite. Donde se cruzan dos rectas, la x y la y cumplen las dos fórmulas a la vez: esa es la solución de un sistema.',
          'Two points are enough to draw a line: choose a value of x, work out y and do it again. Where two lines cross, x and y satisfy both formulas at once: that is the solution of a system.',
          'Per dibuixar una recta n’hi ha prou amb dos punts: tria un valor de x, calcula la y i repeteix-ho. On es creuen dues rectes, la x i la y compleixen les dues fórmules alhora: aquesta és la solució d’un sistema.'),
        practica: { juego: 'cruce-rectas', hace: T(
          'dibujas cada recta tocando dos puntos que la cumplan y, si uno no vale, te enseña la cuenta que falla.',
          'you draw each line by tapping two points that satisfy it and, if one is wrong, it shows you the calculation that fails.',
          'dibuixes cada recta tocant dos punts que la compleixin i, si un no val, t’ensenya el compte que falla.') } },
      { titulo: T('Distingue rectas y parábolas', 'Tell lines and parabolas apart', 'Distingeix rectes i paràboles'),
        texto: T(
          'Mira el exponente de la x. Con x a secas sale una recta. Con x² sale una parábola: abierta hacia arriba si el número que lleva delante es positivo, y hacia abajo si es negativo.',
          'Look at the exponent of x. With plain x you get a line. With x² you get a parabola: it opens upwards if the number in front is positive, and downwards if it is negative.',
          'Mira l’exponent de la x. Amb x sola surt una recta. Amb x² surt una paràbola: oberta cap amunt si el nombre que porta davant és positiu, i cap avall si és negatiu.'),
        practica: { juego: 'trayectoria', hace: T(
          'eliges la función cuya gráfica lleva el balón a la portería sin chocar con los defensores.',
          'you choose the function whose graph takes the ball into the goal without hitting the defenders.',
          'tries la funció la gràfica de la qual porta la pilota a la porteria sense xocar amb els defensors.') } },
      { titulo: T('Compruébalo antes del examen', 'Check yourself before the exam', 'Comprova-ho abans de l’examen'),
        texto: T(
          'Si aciertas de qué tipo es una función, su pendiente y dónde corta el eje Y sin mirar los apuntes, ya lo tienes.',
          'If you can tell the type of a function, its slope and where it crosses the Y axis without looking at your notes, you have got it.',
          'Si encertes de quin tipus és una funció, el pendent i on talla l’eix Y sense mirar els apunts, ja ho tens.'),
        practica: { examen: '/examen/funciones', titulo: T('Examen de funciones', 'Functions quiz', 'Examen de funcions'), hace: T(
          'te explica cada respuesta y al final te pone nota.', 'it explains every answer and gives you a grade at the end.', 't’explica cada resposta i al final et posa nota.') } },
    ],
  },

  europa: {
    titulo: T('Cómo aprender los países y capitales de Europa', 'How to learn the countries and capitals of Europe', 'Com aprendre els països i les capitals d’Europa'),
    intro: T(
      'Una lista en orden alfabético se olvida enseguida. Se recuerda mejor si primero sabes dónde está cada país y luego le cuelgas la capital.',
      'A list in alphabetical order is soon forgotten. It sticks better if you first know where each country is and then attach the capital to it.',
      'Una llista en ordre alfabètic s’oblida de seguida. Es recorda millor si primer saps on és cada país i després hi penges la capital.'),
    pasos: [
      { titulo: T('Sitúa los países por zonas', 'Place the countries by area', 'Situa els països per zones'),
        texto: T(
          'Empieza por el sur, que tienes más cerca, y sigue por el oeste, el norte y el este. Fíjate en los vecinos: si sabes dónde está Hungría, Rumanía y Eslovaquia salen solas.',
          'Take one area at a time: west, south, north and east. Look at the neighbours: once you know where Hungary is, Romania and Slovakia are easy to find.',
          'Comença pel sud, que és el que tens més a prop, i segueix per l’oest, el nord i l’est. Fixa’t en els veïns: si saps on és Hongria, Romania i Eslovàquia surten soles.'),
        practica: { juego: 'geomapa', captura: true, hace: T(
          'se ilumina un país en el mapa y escribes cuál es. Si fallas, te ayudan la bandera y la capital. Salen países de todo el mundo.',
          'a country lights up on the map and you type which one it is. If you get it wrong, the flag and the capital help you. It uses countries from all over the world.',
          's’il·lumina un país al mapa i escrius quin és. Si falles, t’ajuden la bandera i la capital. Hi surten països de tot el món.') } },
      { titulo: T('Une cada país con algo más que su capital', 'Link each country to more than its capital', 'Uneix cada país amb alguna cosa més que la capital'),
        texto: T(
          'Un dato suelto se pierde; varios juntos se ayudan. Atenas, el griego y las islas llevan los tres a Grecia.',
          'A fact on its own gets lost; several together help each other. Athens, the Greek language and the islands all lead to Greece.',
          'Una dada sola es perd; unes quantes juntes s’ajuden. Atenes, el grec i les illes porten totes tres a Grècia.'),
        practica: { juego: 'georush', hace: T(
          'adivinas un país a partir de pistas como el idioma, la moneda o la superficie.',
          'you guess a country from clues such as its language, currency or size.',
          'endevines un país a partir de pistes com l’idioma, la moneda o la superfície.') } },
      { titulo: T('No confundas Europa con la Unión Europea', 'Do not confuse Europe with the European Union', 'No confonguis Europa amb la Unió Europea'),
        texto: T(
          'Noruega y Suiza están en Europa, pero no en la Unión Europea. Y estar en la Unión no obliga a usar el euro: Dinamarca y Suecia tienen su propia moneda.',
          'Norway and Switzerland are in Europe but not in the European Union. And not every member uses the euro: Denmark and Sweden have their own currency.',
          'Noruega i Suïssa són a Europa, però no a la Unió Europea. I no tots els membres fan servir l’euro: Dinamarca i Suècia tenen moneda pròpia.'),
        practica: { juego: 'europa-27', hace: T(
          'marcas en el mapa los países de la Unión, los que usan el euro y los del espacio Schengen.',
          'you mark on the map the countries in the Union, those that use the euro and those in the Schengen area.',
          'marques al mapa els països de la Unió, els que fan servir l’euro i els de l’espai Schengen.') } },
      { titulo: T('Añade los ríos y las montañas', 'Add the rivers and mountains', 'Afegeix-hi els rius i les muntanyes'),
        texto: T(
          'Las montañas ayudan a recordar las fronteras: los Pirineos separan España y Francia, y los Urales, Europa y Asia.',
          'Mountains help you remember the borders: the Pyrenees separate Spain and France, and the Urals, Europe and Asia.',
          'Les muntanyes ajuden a recordar les fronteres: els Pirineus separen Espanya i França, i els Urals, Europa i Àsia.'),
        practica: { juego: 'rios-montanas', hace: T(
          'los tocas en el mapa. Empieza por España y después pasa a Europa y al mundo.',
          'you tap them on the map. It starts with the United States, then moves on to Europe and the world.',
          'els toques al mapa. Comença per Espanya i després passa a Europa i al món.') } },
      { titulo: T('Compruébalo solo con Europa', 'Check yourself on Europe only', 'Comprova-ho només amb Europa'),
        texto: T(
          'Cuando te salgan casi todos en el mapa, ponte a prueba con diez países seguidos.',
          'Once you know nearly all of them on the map, test yourself with ten countries in a row.',
          'Quan et surtin gairebé tots al mapa, posa’t a prova amb deu països seguits.'),
        practica: { examen: '/examen/geomapa', state: { region: 'europa', backPath: '/estudiar/geografia/europa' }, titulo: T('Examen de mapa de Europa', 'Europe map quiz', 'Examen de mapa d’Europa'), hace: T(
          'diez países, todos europeos, y nota al final.', 'ten countries, all of them European, and a grade at the end.', 'deu països, tots europeus, i nota al final.') } },
    ],
  },

  pronombres: {
    titulo: T('Cómo aprender los pronombres', 'How to learn Spanish pronouns', 'Com aprendre els pronoms en castellà'),
    intro: T(
      'No hace falta memorizar la lista entera. Con una pregunta los reconoces casi todos, y después solo queda saber cuál usar.',
      'You do not need to memorise the whole list. One question helps you spot nearly all of them; after that you only need to know which one to use.',
      'No cal memoritzar tota la llista. Amb una pregunta els reconeixes gairebé tots, i després només queda saber quin fer servir.'),
    pasos: [
      { titulo: T('Pregúntate si sustituye o acompaña', 'Ask whether it replaces or accompanies', 'Pregunta’t si substitueix o acompanya'),
        texto: T(
          'En «Quiero ese pastel», ese acompaña a pastel: es un determinante. En «Quiero ese», va solo y ocupa el lugar del nombre: es un pronombre.',
          'In «Quiero ese pastel» (I want that cake), ese goes with pastel: it is a determiner. In «Quiero ese» (I want that one), it stands alone in place of the noun: it is a pronoun.',
          'A «Quiero ese pastel», ese acompanya pastel: és un determinant. A «Quiero ese», va sol i ocupa el lloc del nom: és un pronom.'),
        practica: { ancla: 'practica', titulo: T('Pruébalo en esta misma página', 'Try it on this page', 'Prova-ho en aquesta mateixa pàgina'), hace: T(
          'tocas los pronombres de una frase y te corrige al momento.',
          'tap the pronouns in a sentence and get it checked straight away.',
          'toques els pronoms d’una frase i et corregeix a l’instant.') } },
      { titulo: T('Separa quién hace la acción y quién la recibe', 'Separate who does the action from who receives it', 'Separa qui fa l’acció i qui la rep'),
        texto: T(
          'Yo, tú o ella hacen la acción. Me, te, lo o le la reciben: en «Ella me lo contó», ella cuenta, me es a quién y lo es el qué.',
          'Yo, tú or ella do the action. Me, te, lo or le receive it: in «Ella me lo contó» (She told me about it), ella does the telling, me is who was told and lo is what was told.',
          'Yo, tú o ella fan l’acció. Me, te, lo o le la reben: a «Ella me lo contó», ella explica, me és a qui i lo és el què.'),
        practica: { examen: '/examen/frases-pronombres-test', idiomas: ['es'], titulo: T('Examen: señala los pronombres'), hace: T(
          'diez frases sin reloj, con la explicación de cada una.') } },
      { titulo: T('Acierta con lo, la y le', 'Get lo, la and le right', 'Encerta amb lo, la i le'),
        texto: T(
          'Lo y la sustituyen al complemento directo: «Compré las entradas» → «Las compré». Le sustituye al indirecto, también en femenino: «Le dije a mi hermana que viniera», no «La dije».',
          'Lo and la replace the direct object: «Compré las entradas» → «Las compré». Le replaces the indirect object, for women too: «Le dije a mi hermana que viniera», not «La dije».',
          'Lo i la substitueixen el complement directe: «Compré las entradas» → «Las compré». Le substitueix l’indirecte, també en femení: «Le dije a mi hermana que viniera», no «La dije».'),
        practica: { ancla: 'ejercicios', titulo: T('Ejercicios resueltos', 'Practice questions with answers', 'Exercicis resolts'), hace: T(
          'más abajo tienes frases para sustituir y corregir, con la solución explicada.',
          'further down there are sentences to rewrite and correct, with the answers explained.',
          'més avall tens frases per substituir i corregir, amb la solució explicada.') } },
      { titulo: T('Compruébalo', 'Check yourself', 'Comprova-ho'), idiomas: ['es'],
        texto: T('Cuando los reconozcas sin dudar, repasa también los tipos: demostrativos, posesivos, relativos, indefinidos…'),
        practica: { examen: '/examen/espanol-gramatica-pronombres-test', titulo: T('Examen de pronombres'), hace: T(
          'te explica cada respuesta y al final te pone nota.') } },
    ],
  },

  adverbios: {
    titulo: T('Cómo aprender los adverbios', 'How to learn Spanish adverbs', 'Com aprendre els adverbis en castellà'),
    intro: T(
      'Un adverbio se reconoce con dos comprobaciones: responde a una pregunta y nunca cambia de forma.',
      'You can recognise an adverb with two checks: it answers a question and it never changes form.',
      'Un adverbi es reconeix amb dues comprovacions: respon a una pregunta i no canvia mai de forma.'),
    pasos: [
      { titulo: T('Hazle preguntas al verbo', 'Ask the verb questions', 'Fes preguntes al verb'),
        texto: T(
          'Pregunta cómo, cuándo, dónde o cuánto. En «Ana llegó tarde», ¿cuándo llegó? Tarde. Si responde una sola palabra, puede ser un adverbio: confírmalo con el paso 2.',
          'Ask how, when, where or how much. In «Ana llegó tarde» (Ana arrived late), when did she arrive? Tarde. If a single word answers, it may be an adverb: confirm it with step 2.',
          'Pregunta com, quan, on o quant. A «Ana llegó tarde», quan va arribar? Tarde. Si respon una sola paraula, pot ser un adverbi: confirma-ho amb el pas 2.'),
        practica: { ancla: 'practica', titulo: T('Pruébalo en esta misma página', 'Try it on this page', 'Prova-ho en aquesta mateixa pàgina'), hace: T(
          'tocas los adverbios de una frase y te corrige al momento.',
          'tap the adverbs in a sentence and get it checked straight away.',
          'toques els adverbis d’una frase i et corregeix a l’instant.') } },
      { titulo: T('Comprueba que no cambia', 'Check that it does not change', 'Comprova que no canvia'),
        texto: T(
          'Pasa la frase al plural. En «Ellas corren rápido», rápido sigue igual: es un adverbio. En «coches rápidos» cambia con el nombre: es un adjetivo.',
          'Put the sentence in the plural. In «Ellas corren rápido» (They run fast), rápido stays the same: it is an adverb. In «coches rápidos» (fast cars) it changes with the noun: it is an adjective.',
          'Passa la frase al plural. A «Ellas corren rápido», rápido es queda igual: és un adverbi. A «coches rápidos» canvia amb el nom: és un adjectiu.'),
        practica: { examen: '/examen/frases-adverbios-test', idiomas: ['es'], titulo: T('Examen: señala los adverbios'), hace: T(
          'diez frases sin reloj, con la explicación de cada una.') } },
      { titulo: T('Ponle nombre según lo que dice', 'Name it by what it tells you', 'Posa-li nom segons el que diu'),
        texto: T(
          'La pregunta ya te da el tipo: dónde es de lugar (aquí), cuándo es de tiempo (ayer), cómo es de modo (bien) y cuánto es de cantidad (mucho). Aparte quedan los de afirmación, negación y duda: sí, no, quizás.',
          'The question already gives you the type: where is place (aquí), when is time (ayer), how is manner (bien) and how much is quantity (mucho). The rest are affirmation, negation and doubt: sí, no, quizás.',
          'La pregunta ja et dona el tipus: on és de lloc (aquí), quan és de temps (ayer), com és de manera (bien) i quant és de quantitat (mucho). A part queden els d’afirmació, negació i dubte: sí, no, quizás.'),
        practica: { examen: '/examen/espanol-gramatica-adverbios-test', idiomas: ['es'], titulo: T('Examen de adverbios'), hace: T(
          'te explica cada respuesta y al final te pone nota.') } },
    ],
  },

  disoluciones: {
    titulo: T('Cómo aprender las disoluciones', 'How to learn about solutions', 'Com aprendre les dissolucions'),
    intro: T(
      'Primero hay que saber qué es una disolución y qué lleva dentro. Con eso claro, todas las cuentas son la misma idea: repartir el soluto.',
      'First you need to know what a solution is and what is in it. Once that is clear, every calculation is the same idea: sharing out the solute.',
      'Primer cal saber què és una dissolució i què porta dins. Amb això clar, tots els comptes són la mateixa idea: repartir el solut.'),
    pasos: [
      { titulo: T('Reconoce una disolución', 'Recognise a solution', 'Reconeix una dissolució'),
        texto: T(
          'Si no se distinguen las partes, es una mezcla homogénea, como el agua con sal. Por eso la sal no se queda en un filtro: para recuperarla hay que evaporar el agua.',
          'If you cannot make out the parts, it is a homogeneous mixture, such as salt water. That is why the salt is not caught by a filter: to get it back you have to evaporate the water.',
          'Si no se’n distingeixen les parts, és una mescla homogènia, com l’aigua amb sal. Per això la sal no es queda en un filtre: per recuperar-la cal evaporar l’aigua.'),
        practica: { juego: 'el-laboratorio', hace: T(
          'llevas cada mezcla al instrumento que la separa: filtro, imán, evaporación…',
          'you take each mixture to the tool that separates it: filter, magnet, evaporation…',
          'portes cada mescla a l’instrument que la separa: filtre, imant, evaporació…') } },
      { titulo: T('Calcula la concentración, con ojo a los litros', 'Work out the concentration and watch the litres', 'Calcula la concentració i vigila els litres'),
        texto: T(
          'La concentración dice cuántos gramos de soluto hay en cada litro. El fallo típico es dividir entre mililitros: con 20 g en 250 mL se divide entre 0,25 L, y salen 80 g/L. Más gramos no siempre es más concentrado; depende de en cuánto líquido estén.',
          'Concentration tells you how many grams of solute there are in each litre. The classic mistake is dividing by millilitres: with 20 g in 250 mL you divide by 0.25 L, which gives 80 g/L. More grams does not always mean more concentrated: it depends on how much liquid they are in.',
          'La concentració diu quants grams de solut hi ha a cada litre. L’error típic és dividir entre mil·lilitres: amb 20 g en 250 mL es divideix entre 0,25 L, i surten 80 g/L. Més grams no sempre vol dir més concentrat: depèn de en quant líquid siguin.'),
        practica: { juego: 'prepara-disolucion', captura: true, hace: T(
          'escribes el resultado tú y, si fallas, te enseña la cuenta paso a paso.',
          'you type the result yourself and, if you get it wrong, it shows you the working step by step.',
          'escrius el resultat tu i, si falles, t’ensenya el compte pas a pas.') } },
      { titulo: T('Sigue con el porcentaje y las diluciones', 'Move on to percentages and dilutions', 'Continua amb el percentatge i les dilucions'),
        texto: T(
          'El porcentaje en masa se calcula sobre el total, no solo sobre el agua: 10 g de sal en 90 g de agua es un 10 %. Y al añadir agua, el soluto no cambia; solo se reparte en más volumen.',
          'Percentage by mass is worked out on the total, not just the water: 10 g of salt in 90 g of water is 10%. And when you add water the solute does not change; it is just spread over a larger volume.',
          'El percentatge en massa es calcula sobre el total, no només sobre l’aigua: 10 g de sal en 90 g d’aigua és un 10 %. I en afegir aigua, el solut no canvia; només es reparteix en més volum.'),
        practica: { examen: '/examen/prepara-disolucion-test', titulo: T('Examen de cálculo', 'Calculation quiz', 'Examen de càlcul'), hace: T(
          'diez problemas sin reloj, con la explicación de cada uno.', 'ten problems with no timer, each one explained.', 'deu problemes sense rellotge, amb l’explicació de cadascun.') } },
      { titulo: T('Compruébalo', 'Check yourself', 'Comprova-ho'),
        texto: T(
          'Repasa también las palabras: soluto, disolvente, saturada y solubilidad.',
          'Go over the vocabulary too: solute, solvent, saturated and solubility.',
          'Repassa també les paraules: solut, dissolvent, saturada i solubilitat.'),
        practica: { examen: '/examen/disoluciones', titulo: T('Examen de disoluciones', 'Solutions quiz', 'Examen de dissolucions'), hace: T(
          'te explica cada respuesta y al final te pone nota.', 'it explains every answer and gives you a grade at the end.', 't’explica cada resposta i al final et posa nota.') } },
    ],
  },
}
