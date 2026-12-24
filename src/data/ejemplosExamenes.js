// Preguntas para probar en los exámenes con pantalla propia, que no tienen un
// banco tipo test del que sacarlas. Mismo formato que los bancos de ExamenMC.
const T = (es, en, ca) => ({ es, en, ca })
const igual = (...o) => T(o, o, o)

export const EJEMPLOS_EXAMENES = {
  'tabla-periodica': [
    { id: 'tp-na', pregunta: T('¿Qué elemento tiene el símbolo Na?', 'Which element has the symbol Na?', 'Quin element té el símbol Na?'),
      opciones: T(['Sodio', 'Nitrógeno', 'Níquel', 'Neón'], ['Sodium', 'Nitrogen', 'Nickel', 'Neon'], ['Sodi', 'Nitrogen', 'Níquel', 'Neó']), correcta: 0,
      explicacion: T('Na viene de natrium, su nombre en latín. El nitrógeno es N, el níquel Ni y el neón Ne.', 'Na comes from natrium, its Latin name. Nitrogen is N, nickel is Ni and neon is Ne.', 'Na ve de natrium, el seu nom en llatí. El nitrogen és N, el níquel Ni i el neó Ne.') },
    { id: 'tp-cl', pregunta: T('¿Qué tipo de elemento es el cloro (Cl)?', 'What type of element is chlorine (Cl)?', 'Quin tipus d’element és el clor (Cl)?'),
      opciones: T(['Halógeno', 'Gas noble', 'Metal', 'Semimetal'], ['Halogen', 'Noble gas', 'Metal', 'Metalloid'], ['Halogen', 'Gas noble', 'Metall', 'Semimetall']), correcta: 0,
      explicacion: T('Está en el grupo 17, el de los halógenos, junto al flúor, el bromo y el yodo.', 'It is in group 17, the halogens, with fluorine, bromine and iodine.', 'És al grup 17, el dels halògens, amb el fluor, el brom i el iode.') },
  ],
  'punto-equilibrio': [
    { id: 'pe-q', pregunta: T('Costes fijos: 1.000 €. Precio: 10 €. Coste variable por unidad: 6 €. ¿Cuántas unidades hay que vender para no ganar ni perder?', 'Fixed costs: €1,000. Price: €10. Variable cost per unit: €6. How many units must be sold to break even?', 'Costos fixos: 1.000 €. Preu: 10 €. Cost variable per unitat: 6 €. Quantes unitats cal vendre per no guanyar ni perdre?'),
      opciones: igual('100', '167', '250', '400'), correcta: 2,
      explicacion: T('Cada unidad deja 10 − 6 = 4 €. Para cubrir 1.000 € hacen falta 1.000 / 4 = 250 unidades.', 'Each unit leaves 10 − 6 = €4. Covering €1,000 takes 1,000 / 4 = 250 units.', 'Cada unitat deixa 10 − 6 = 4 €. Per cobrir 1.000 € calen 1.000 / 4 = 250 unitats.') },
    { id: 'pe-sube', pregunta: T('Si suben los costes fijos y nada más cambia, ¿qué pasa con el punto de equilibrio?', 'If fixed costs go up and nothing else changes, what happens to the break-even point?', 'Si pugen els costos fixos i no canvia res més, què passa amb el punt d’equilibri?'),
      opciones: T(['Sube', 'Baja', 'No cambia'], ['It goes up', 'It goes down', 'It stays the same'], ['Puja', 'Baixa', 'No canvia']), correcta: 0,
      explicacion: T('Hay más costes que cubrir con el mismo margen por unidad: hay que vender más.', 'There are more costs to cover with the same margin per unit, so more must be sold.', 'Hi ha més costos per cobrir amb el mateix marge per unitat: cal vendre més.') },
  ],
  'portero-examen': [
    { id: 'po-lineal', pregunta: T('El balón sigue la función f(x) = 2x − 1. ¿A qué altura llega cuando x = 3?', 'The ball follows the function f(x) = 2x − 1. How high is it when x = 3?', 'La pilota segueix la funció f(x) = 2x − 1. A quina altura arriba quan x = 3?'),
      opciones: igual('4', '5', '6', '7'), correcta: 1,
      explicacion: T('Se cambia la x por 3: 2 · 3 − 1 = 5.', 'Replace x with 3: 2 · 3 − 1 = 5.', 'Es canvia la x per 3: 2 · 3 − 1 = 5.') },
  ],
  'trayectoria-examen': [
    { id: 'tr-recta', pregunta: T('El balón sale del punto (0, 1) y tiene que pasar por (2, 5). ¿Qué función lo consigue?', 'The ball starts at (0, 1) and must pass through (2, 5). Which function does it?', 'La pilota surt del punt (0, 1) i ha de passar per (2, 5). Quina funció ho aconsegueix?'),
      opciones: igual('y = 2x + 1', 'y = x + 1', 'y = 5x', 'y = 2x − 1'), correcta: 0,
      explicacion: T('Con x = 0 da 1 y con x = 2 da 2 · 2 + 1 = 5: pasa por los dos puntos.', 'With x = 0 it gives 1 and with x = 2 it gives 2 · 2 + 1 = 5: it goes through both points.', 'Amb x = 0 dona 1 i amb x = 2 dona 2 · 2 + 1 = 5: passa pels dos punts.') },
  ],
  'menor-a-mayor-test': [
    { id: 'mm-orden', pregunta: T('¿Cuál de estos números es el mayor?', 'Which of these numbers is the greatest?', 'Quin d’aquests nombres és el més gran?'),
      opciones: T(['3/5', '0,5', '45 %', '1/4'], ['3/5', '0.5', '45%', '1/4'], ['3/5', '0,5', '45 %', '1/4']), correcta: 0,
      explicacion: T('En decimal: 3/5 = 0,6; 45 % = 0,45 y 1/4 = 0,25. El mayor es 0,6.', 'As decimals: 3/5 = 0.6; 45% = 0.45 and 1/4 = 0.25. The greatest is 0.6.', 'En decimal: 3/5 = 0,6; 45 % = 0,45 i 1/4 = 0,25. El més gran és 0,6.') },
  ],
  // El material no se traduce: es la lengua que se examina.
  'corrige-el-texto-test': [
    { id: 'ct-es', pregunta: T('¿Qué frase está bien escrita?', 'Which Spanish sentence is spelled correctly?', 'Quina frase en castellà està ben escrita?'),
      opciones: igual('El tren llegó tarde.', 'El tren llego tarde.', 'El tren yegó tarde.'), correcta: 0,
      explicacion: T('«Llegó» se escribe con ll y lleva tilde: es aguda y acaba en vocal.', '«Llegó» is spelled with ll and takes an accent: the stress falls on its last syllable and it ends in a vowel.', '«Llegó» s’escriu amb ll i porta accent: és aguda i acaba en vocal.') },
  ],
  'corrige-el-texto-en-test': [
    { id: 'ct-en', pregunta: T('¿Qué frase está bien escrita?', 'Which sentence is spelled correctly?', 'Quina frase està ben escrita?'),
      opciones: igual('Their house is over there.', 'There house is over their.', 'They’re house is over there.'), correcta: 0,
      explicacion: T('Their = su (de ellos); there = allí; they’re = they are.', 'Their shows possession; there is a place; they’re means they are.', 'Their = seu (d’ells); there = allà; they’re = they are.') },
  ],
}
