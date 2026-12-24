// Teoría de /estudiar/matematicas/estadistica: hasta dic-2026 la página solo
// tenía las tarjetas de práctica. El título y la descripción son los que ya
// estaban en Google: no cambiarlos.
const T = (es, en, ca) => ({ es, en, ca })

export const estadistica = {
  metaTitle: T('Estadística y Probabilidad', 'Statistics and Probability', 'Estadística i Probabilitat'),
  metaDesc: T(
    'Estudia Estadística en Tuthor: media, mediana, moda, probabilidad y gráficas. Práctica interactiva para Primaria y ESO.',
    'Study Statistics on Tuthor: mean, median, mode, probability and charts. Interactive practice for Primary and Secondary.',
    'Estudia Estadística a Tuthor: mitjana, mediana, moda, probabilitat i gràfiques. Pràctica interactiva per a Primària i ESO.'),
  resumen: T(
    ['La estadística recoge datos, los ordena y los resume en unos pocos números que se entienden de un vistazo. Los más usados son la media, la mediana y la moda, que dicen cuál es el valor central, y el rango, que dice cuánto se separan los datos.',
      'La probabilidad mide lo fácil que es que ocurra algo, con un número entre 0 (imposible) y 1 (seguro). Si todos los resultados son igual de posibles, se calcula dividiendo los casos favorables entre los casos posibles.'],
    ['Statistics collects data, puts it in order and sums it up in a few numbers you can understand at a glance. The most common are the mean, the median and the mode, which tell you the central value, and the range, which tells you how spread out the data is.',
      'Probability measures how likely something is, with a number from 0 (impossible) to 1 (certain). If all outcomes are equally likely, divide the favourable outcomes by the possible outcomes.'],
    ['L’estadística recull dades, les ordena i les resumeix en uns quants nombres que s’entenen d’un cop d’ull. Els més usats són la mitjana, la mediana i la moda, que diuen quin és el valor central, i el rang, que diu com de separades estan les dades.',
      'La probabilitat mesura com de fàcil és que passi una cosa, amb un nombre entre 0 (impossible) i 1 (segur). Si tots els resultats són igual de possibles, es calcula dividint els casos favorables entre els casos possibles.']),
  puntosClave: T(
    ['Media: se suman todos los datos y se divide entre cuántos hay.', 'Mediana: el dato del centro cuando están ordenados.', 'Moda: el dato que más se repite.', 'Rango: el mayor menos el menor.', 'Frecuencia absoluta: cuántas veces sale un dato. Relativa: esas veces entre el total.', 'Probabilidad = casos favorables / casos posibles.'],
    ['Mean: add up all the data and divide by how many there are.', 'Median: the middle value once they are in order.', 'Mode: the value that appears most often.', 'Range: the largest minus the smallest.', 'Frequency: how many times a value appears. Relative frequency: that number divided by the total.', 'Probability = favourable outcomes / possible outcomes.'],
    ['Mitjana: se sumen totes les dades i es divideix entre quantes n’hi ha.', 'Mediana: la dada del centre quan estan ordenades.', 'Moda: la dada que més es repeteix.', 'Rang: la més gran menys la més petita.', 'Freqüència absoluta: quantes vegades surt una dada. Relativa: aquestes vegades entre el total.', 'Probabilitat = casos favorables / casos possibles.']),
  secciones: [
    {
      titulo: T('Media, mediana, moda y rango con un ejemplo', 'Mean, median, mode and range with an example', 'Mitjana, mediana, moda i rang amb un exemple'),
      texto: T(['Las notas de cinco exámenes son 5, 7, 7, 8 y 3. Ordenadas: 3, 5, 7, 7, 8.'], ['Five exam marks are 5, 7, 7, 8 and 3. In order: 3, 5, 7, 7, 8.'], ['Les notes de cinc exàmens són 5, 7, 7, 8 i 3. Ordenades: 3, 5, 7, 7, 8.']),
      tabla: {
        columnas: T(['Medida', 'Cómo se hace', 'Resultado'], ['Measure', 'How to do it', 'Result'], ['Mesura', 'Com es fa', 'Resultat']),
        filas: [
          [T('Media', 'Mean', 'Mitjana'), '(3 + 5 + 7 + 7 + 8) / 5 = 30 / 5', '6'],
          [T('Mediana', 'Median', 'Mediana'), T('el tercero de los cinco', 'the third of the five', 'el tercer dels cinc'), '7'],
          [T('Moda', 'Mode', 'Moda'), T('el que más se repite', 'the most repeated', 'el que més es repeteix'), '7'],
          [T('Rango', 'Range', 'Rang'), '8 − 3', '5'],
        ],
      },
    },
    {
      titulo: T('Tabla de frecuencias', 'Frequency table', 'Taula de freqüències'),
      texto: T(
        ['Se pregunta a 20 alumnos cuántos hermanos tienen. La media sale de multiplicar cada valor por su frecuencia: (0 · 4 + 1 · 10 + 2 · 4 + 3 · 2) / 20 = 24 / 20 = 1,2 hermanos. La moda es 1, el valor con más frecuencia.'],
        ['20 pupils are asked how many siblings they have. For the mean, multiply each value by its frequency: (0 × 4 + 1 × 10 + 2 × 4 + 3 × 2) / 20 = 24 / 20 = 1.2 siblings. The mode is 1, the value with the highest frequency.'],
        ['Es pregunta a 20 alumnes quants germans tenen. La mitjana surt de multiplicar cada valor per la seva freqüència: (0 · 4 + 1 · 10 + 2 · 4 + 3 · 2) / 20 = 24 / 20 = 1,2 germans. La moda és 1, el valor amb més freqüència.']),
      tabla: {
        columnas: T(['Hermanos', 'Frecuencia absoluta', 'Acumulada', 'Relativa'], ['Siblings', 'Frequency', 'Cumulative', 'Relative'], ['Germans', 'Freqüència absoluta', 'Acumulada', 'Relativa']),
        filas: [['0', '4', '4', '20 %'], ['1', '10', '14', '50 %'], ['2', '4', '18', '20 %'], ['3', '2', '20', '10 %']],
      },
    },
    {
      titulo: T('Cómo calcular una probabilidad', 'How to work out a probability', 'Com calcular una probabilitat'),
      lista: T(
        ['Cuenta los casos posibles: un dado tiene 6.', 'Cuenta los favorables: números pares hay 3 (2, 4 y 6).', 'Divide: 3/6 = 1/2, es decir, 0,5 o el 50 %.', 'Que NO ocurra es lo que falta hasta 1: si llueve con probabilidad 0,3, no llueve con 0,7.'],
        ['Count the possible outcomes: a dice has 6.', 'Count the favourable ones: there are 3 even numbers (2, 4 and 6).', 'Divide: 3/6 = 1/2, that is, 0.5 or 50%.', 'The chance of it NOT happening is what is left up to 1: if the chance of rain is 0.3, the chance of no rain is 0.7.'],
        ['Compta els casos possibles: un dau en té 6.', 'Compta els favorables: de nombres parells n’hi ha 3 (2, 4 i 6).', 'Divideix: 3/6 = 1/2, és a dir, 0,5 o el 50 %.', 'Que NO passi és el que falta fins a 1: si plou amb probabilitat 0,3, no plou amb 0,7.']),
    },
  ],
  preguntas: [
    { p: T('¿Cómo se calcula la mediana si hay un número par de datos?', 'How do you find the median with an even number of values?', 'Com es calcula la mediana si hi ha un nombre parell de dades?'),
      r: T('Se ordenan y se hace la media de los dos del centro. Con 3, 5, 8 y 10, la mediana es (5 + 8) / 2 = 6,5.', 'Put them in order and take the mean of the two middle ones. With 3, 5, 8 and 10, the median is (5 + 8) / 2 = 6.5.', 'S’ordenen i es fa la mitjana de les dues del centre. Amb 3, 5, 8 i 10, la mediana és (5 + 8) / 2 = 6,5.') },
    { p: T('¿Cuándo es mejor la mediana que la media?', 'When is the median better than the mean?', 'Quan és millor la mediana que la mitjana?'),
      r: T('Cuando hay un dato muy distinto de los demás, porque tira de la media y casi no mueve la mediana. Pasa, por ejemplo, con los sueldos.', 'When one value is very different from the rest, because it pulls the mean and hardly moves the median. It happens with salaries, for example.', 'Quan hi ha una dada molt diferent de les altres, perquè estira la mitjana i gairebé no mou la mediana. Passa, per exemple, amb els sous.') },
    { p: T('¿Puede haber más de una moda?', 'Can there be more than one mode?', 'Hi pot haver més d’una moda?'),
      r: T('Sí. Si dos valores empatan como los más repetidos, los dos son moda (en 2, 2, 5, 5, 9 son el 2 y el 5). Si todos salen las mismas veces, no hay moda.', 'Yes. If two values tie as the most repeated, both are modes (in 2, 2, 5, 5, 9 they are 2 and 5). If all appear equally often, there is no mode.', 'Sí. Si dos valors empaten com els més repetits, tots dos són moda (a 2, 2, 5, 5, 9 són el 2 i el 5). Si tots surten les mateixes vegades, no hi ha moda.') },
  ],
  ejercicios: [
    { e: T('Calcula la media, la mediana, la moda y el rango de 9, 4, 2, 6, 4.', 'Work out the mean, median, mode and range of 9, 4, 2, 6, 4.', 'Calcula la mitjana, la mediana, la moda i el rang de 9, 4, 2, 6, 4.'),
      s: T('Ordenados: 2, 4, 4, 6, 9. Media: 25 / 5 = 5. Mediana: 4. Moda: 4. Rango: 9 − 2 = 7.', 'In order: 2, 4, 4, 6, 9. Mean: 25 / 5 = 5. Median: 4. Mode: 4. Range: 9 − 2 = 7.', 'Ordenats: 2, 4, 4, 6, 9. Mitjana: 25 / 5 = 5. Mediana: 4. Moda: 4. Rang: 9 − 2 = 7.') },
    { e: T('En tres exámenes tienes un 5, un 7 y un 4. ¿Qué nota necesitas en el cuarto para que la media sea 6?', 'You have a 5, a 7 and a 4 in three exams. What mark do you need in the fourth for a mean of 6?', 'En tres exàmens tens un 5, un 7 i un 4. Quina nota necessites al quart perquè la mitjana sigui 6?'),
      s: T('Las cuatro notas deben sumar 6 · 4 = 24. Ya tienes 16: necesitas un 8.', 'The four marks must add up to 6 × 4 = 24. You already have 16, so you need an 8.', 'Les quatre notes han de sumar 6 · 4 = 24. Ja tens 16: necessites un 8.') },
    { e: T('Cinco amigos tienen 10, 12, 11, 10 y 57 euros. ¿Qué los representa mejor, la media o la mediana?', 'Five friends have 10, 12, 11, 10 and 57 euros. Which represents them better, the mean or the median?', 'Cinc amics tenen 10, 12, 11, 10 i 57 euros. Què els representa millor, la mitjana o la mediana?'),
      s: T('La media es 100 / 5 = 20 €, y cuatro de los cinco tienen mucho menos. La mediana, 11 €, los representa mejor.', 'The mean is 100 / 5 = €20, and four of the five have much less. The median, €11, represents them better.', 'La mitjana és 100 / 5 = 20 €, i quatre dels cinc tenen molt menys. La mediana, 11 €, els representa millor.') },
    { e: T('Tiras un dado. ¿Qué probabilidad hay de sacar más de 4?', 'You roll a dice. What is the probability of getting more than 4?', 'Tires un dau. Quina probabilitat hi ha de treure més de 4?'),
      s: T('Sirven el 5 y el 6: 2/6 = 1/3.', '5 and 6 count: 2/6 = 1/3.', 'Serveixen el 5 i el 6: 2/6 = 1/3.') },
    { e: T('En una bolsa hay 3 bolas rojas, 5 azules y 2 verdes. ¿Qué probabilidad hay de que NO salga verde?', 'A bag has 3 red, 5 blue and 2 green balls. What is the probability of NOT getting green?', 'En una bossa hi ha 3 boles vermelles, 5 blaves i 2 verdes. Quina probabilitat hi ha que NO surti verda?'),
      s: T('Hay 10 bolas y 8 no son verdes: 8/10 = 4/5.', 'There are 10 balls and 8 are not green: 8/10 = 4/5.', 'Hi ha 10 boles i 8 no són verdes: 8/10 = 4/5.') },
  ],
}
