// Lo que tenían las guías de estudio y no la página de su tema, al juntarlas en
// dic-2026 (guiasUnidas.js): dudas de clase y las fechas de Roma. Reescrito y
// repasado: la guía de energía daba un 90 % de rendimiento a una bombilla LED y
// la de fuerzas confundía velocidad e impulso. Se suma en estudioTemaContenido.js.
const T = (es, en, ca) => ({ es, en, ca })
const duda = (p, r) => ({ p, r })

export const DE_GUIAS = {
  ecosistemas: {
    preguntas: [
      duda(T('¿Qué papel tiene el conejo en la cadena hierba → conejo → zorro?', 'What is the rabbit’s role in the chain grass → rabbit → fox?', 'Quin paper té el conill a la cadena herba → conill → guineu?'),
        T('Es un consumidor primario, porque come plantas. La hierba es el productor y el zorro, que se come al conejo, es un consumidor secundario.', 'It is a primary consumer, because it eats plants. The grass is the producer and the fox, which eats the rabbit, is a secondary consumer.', 'És un consumidor primari, perquè menja plantes. L’herba és el productor i la guineu, que es menja el conill, és un consumidor secundari.')),
      duda(T('¿Qué bioma tiene más especies?', 'Which biome has the most species?', 'Quin bioma té més espècies?'),
        T('La selva tropical. Ocupa una parte pequeña de los continentes y en ella vive más de la mitad de las especies de plantas y animales que se conocen.', 'The tropical rainforest. It covers a small part of the continents and is home to more than half of all known plant and animal species.', 'La selva tropical. Ocupa una part petita dels continents i hi viu més de la meitat de les espècies de plantes i animals que es coneixen.')),
      duda(T('¿Por qué el oso polar es blanco?', 'Why is the polar bear white?', 'Per què l’os polar és blanc?'),
        T('Es una adaptación al medio: en la nieve y el hielo pasa inadvertido, y eso le ayuda a acercarse a las focas que caza.', 'It is an adaptation to its environment: it goes unnoticed on snow and ice, which helps it get close to the seals it hunts.', 'És una adaptació al medi: a la neu i al gel passa desapercebut, i això l’ajuda a acostar-se a les foques que caça.')),
    ],
  },
  electricidad: {
    preguntas: [
      duda(T('¿Cuánta energía gasta una bombilla de 60 W encendida 10 horas?', 'How much energy does a 60 W bulb use in 10 hours?', 'Quanta energia gasta una bombeta de 60 W encesa 10 hores?'),
        T('Se multiplica la potencia por el tiempo: 60 W × 10 h = 600 Wh, que son 0,6 kWh. El kilovatio hora es la unidad que sale en la factura de la luz.', 'Multiply the power by the time: 60 W × 10 h = 600 Wh, which is 0.6 kWh. The kilowatt-hour is the unit you see on the electricity bill.', 'Es multiplica la potència pel temps: 60 W × 10 h = 600 Wh, que són 0,6 kWh. El quilowatt hora és la unitat que surt a la factura de la llum.')),
      duda(T('¿Qué pasa si se funde una bombilla?', 'What happens if one bulb blows?', 'Què passa si es fon una bombeta?'),
        T('En un circuito en serie se corta el camino y se apagan todas. En paralelo las demás siguen encendidas, y por eso los enchufes y las luces de casa van en paralelo.', 'In a series circuit the path is broken and they all go out. In parallel the others stay on, which is why the sockets and lights at home are wired in parallel.', 'En un circuit en sèrie es talla el camí i s’apaguen totes. En paral·lel les altres continuen enceses, i per això els endolls i els llums de casa van en paral·lel.')),
      duda(T('¿Por qué a casa llega corriente alterna?', 'Why do homes get alternating current?', 'Per què a casa arriba corrent altern?'),
        T('Porque su tensión se sube y se baja fácilmente con un transformador. Viaja a alta tensión, para perder menos energía por el camino, y se baja a 230 V antes de llegar a casa.', 'Because its voltage is easy to raise and lower with a transformer. It travels at high voltage, to lose less energy on the way, and is brought down to 230 V before it reaches your home.', 'Perquè la tensió es puja i es baixa fàcilment amb un transformador. Viatja a alta tensió, per perdre menys energia pel camí, i es baixa a 230 V abans d’arribar a casa.')),
    ],
  },
  fuerzas: {
    preguntas: [
      duda(T('¿Cuánto pesa 1 kg en la Luna?', 'How much does 1 kg weigh on the Moon?', 'Quant pesa 1 kg a la Lluna?'),
        T('Unos 1,6 N, seis veces menos que en la Tierra, donde pesa 9,8 N. La masa es la misma en los dos sitios, 1 kg: lo que cambia es la gravedad.', 'About 1.6 N, six times less than on Earth, where it weighs 9.8 N. The mass is the same in both places, 1 kg: what changes is gravity.', 'Uns 1,6 N, sis vegades menys que a la Terra, on pesa 9,8 N. La massa és la mateixa als dos llocs, 1 kg: el que canvia és la gravetat.')),
      duda(T('¿Por qué flota un barco de acero?', 'Why does a steel ship float?', 'Per què sura un vaixell d’acer?'),
        T('Porque está hueco. Al hundirse un poco aparta mucha agua, y el agua lo empuja hacia arriba con una fuerza igual al peso del agua apartada (principio de Arquímedes). Flota cuando ese empuje iguala su peso.', 'Because it is hollow. As it sinks a little it pushes aside a lot of water, and the water pushes it up with a force equal to the weight of the water moved (Archimedes’ principle). It floats when that upthrust equals its weight.', 'Perquè és buit. En enfonsar-se una mica aparta molta aigua, i l’aigua l’empeny cap amunt amb una força igual al pes de l’aigua apartada (principi d’Arquimedes). Sura quan aquesta empenta iguala el seu pes.')),
      duda(T('Si no hay fuerza neta, ¿el cuerpo está quieto?', 'If there is no net force, is the body still?', 'Si no hi ha força neta, el cos està quiet?'),
        T('No siempre: puede estar quieto o moverse en línea recta a velocidad constante. La fuerza neta hace falta para cambiar el movimiento, no para mantenerlo.', 'Not always: it can be still or moving in a straight line at a constant speed. A net force is needed to change the motion, not to keep it going.', 'No sempre: pot estar quiet o moure’s en línia recta a velocitat constant. La força neta cal per canviar el moviment, no per mantenir-lo.')),
    ],
  },
  genetica: {
    preguntas: [
      duda(T('¿Cuántos cromosomas tiene una célula humana?', 'How many chromosomes does a human cell have?', 'Quants cromosomes té una cèl·lula humana?'),
        T('46, en 23 parejas. El óvulo y el espermatozoide tienen la mitad, 23, y al unirse vuelven a sumar 46.', '46, in 23 pairs. The egg and the sperm have half, 23, and when they join they add up to 46 again.', '46, en 23 parelles. L’òvul i l’espermatozoide en tenen la meitat, 23, i en unir-se tornen a sumar 46.')),
      duda(T('¿Cuándo se nota un alelo recesivo?', 'When does a recessive allele show?', 'Quan es nota un al·lel recessiu?'),
        T('Solo si los dos alelos son recesivos (aa). Con uno dominante (Aa) se ve el rasgo dominante, pero el recesivo sigue ahí y puede pasar a los hijos.', 'Only if both alleles are recessive (aa). With one dominant allele (Aa) the dominant trait shows, but the recessive one is still there and can be passed on.', 'Només si els dos al·lels són recessius (aa). Amb un de dominant (Aa) es veu el tret dominant, però el recessiu continua allà i pot passar als fills.')),
      duda(T('¿De quién depende que sea XX o XY?', 'What decides whether it is XX or XY?', 'De qui depèn que sigui XX o XY?'),
        T('Del espermatozoide. El óvulo siempre lleva un cromosoma X y el espermatozoide puede llevar una X o una Y: por eso la probabilidad es, más o menos, la mitad.', 'The sperm. The egg always carries an X chromosome and the sperm can carry an X or a Y, so the chance is roughly half and half.', 'De l’espermatozoide. L’òvul sempre porta un cromosoma X i l’espermatozoide pot portar una X o una Y: per això la probabilitat és, més o menys, la meitat.')),
    ],
  },
  nutricion: {
    preguntas: [
      duda(T('¿Qué vitamina se fabrica con el sol?', 'Which vitamin does the body make from sunlight?', 'Quina vitamina es fabrica amb el sol?'),
        T('La vitamina D, que se forma en la piel. Hace falta para absorber el calcio que necesitan los huesos.', 'Vitamin D, which forms in the skin. The body needs it to absorb the calcium that bones need.', 'La vitamina D, que es forma a la pell. Cal per absorbir el calci que necessiten els ossos.')),
      duda(T('¿Cuánta fruta y verdura hay que comer al día?', 'How much fruit and veg should you eat a day?', 'Quanta fruita i verdura cal menjar al dia?'),
        T('La Organización Mundial de la Salud recomienda al menos 400 gramos, que son unas cinco raciones.', 'The World Health Organization recommends at least 400 grams, which is about five portions.', 'L’Organització Mundial de la Salut recomana almenys 400 grams, que són unes cinc racions.')),
      duda(T('¿El agua es un nutriente?', 'Is water a nutrient?', 'L’aigua és un nutrient?'),
        T('Sí, aunque no da energía. Es más de la mitad de nuestro cuerpo y hace falta para transportar sustancias, regular la temperatura y eliminar residuos.', 'Yes, although it gives no energy. It makes up more than half of our body and is needed to carry substances, control temperature and remove waste.', 'Sí, encara que no dona energia. És més de la meitat del nostre cos i cal per transportar substàncies, regular la temperatura i eliminar residus.')),
    ],
  },
  'ondas-luz': {
    preguntas: [
      duda(T('¿Por qué el cielo es azul?', 'Why is the sky blue?', 'Per què el cel és blau?'),
        T('Porque el aire desvía mucho más la luz azul que la roja, y nos llega azul desde todas partes. Al atardecer la luz cruza más aire, el azul se pierde por el camino y quedan los rojos y naranjas.', 'Because the air scatters blue light much more than red, so blue reaches us from every direction. At sunset the light crosses more air, the blue is lost on the way and the reds and oranges are left.', 'Perquè l’aire desvia molt més la llum blava que la vermella, i ens arriba blau de tot arreu. Al capvespre la llum travessa més aire, el blau es perd pel camí i queden els vermells i taronges.')),
      duda(T('¿Qué son los ultrasonidos?', 'What are ultrasounds?', 'Què són els ultrasons?'),
        T('Sonidos de más de 20 000 Hz, demasiado agudos para nuestro oído. En una ecografía rebotan en los órganos y, con los ecos, se dibuja la imagen.', 'Sounds above 20,000 Hz, too high for our ears. In an ultrasound scan they bounce off the organs and the echoes are used to draw the picture.', 'Sons de més de 20 000 Hz, massa aguts per a la nostra oïda. En una ecografia reboten als òrgans i, amb els ecos, es dibuixa la imatge.')),
      duda(T('¿Cómo viaja la luz por la fibra óptica?', 'How does light travel along an optical fibre?', 'Com viatja la llum per la fibra òptica?'),
        T('Rebotando por dentro de un hilo de vidrio muy fino. Llega a las paredes tan inclinada que se refleja entera y no se sale: es la reflexión total interna.', 'By bouncing along the inside of a very thin glass thread. It hits the walls at such a slant that all of it is reflected and none gets out: this is total internal reflection.', 'Rebotant per dins d’un fil de vidre molt prim. Arriba a les parets tan inclinada que es reflecteix tota i no en surt: és la reflexió total interna.')),
    ],
  },
  'cuerpo-humano': {
    preguntas: [
      duda(T('¿Qué hace el diafragma?', 'What does the diaphragm do?', 'Què fa el diafragma?'),
        T('Es el músculo principal de la respiración. Al contraerse baja y los pulmones se llenan de aire; al relajarse sube y el aire sale.', 'It is the main breathing muscle. When it contracts it moves down and the lungs fill with air; when it relaxes it moves up and the air goes out.', 'És el múscul principal de la respiració. En contraure’s baixa i els pulmons s’omplen d’aire; en relaxar-se puja i l’aire surt.')),
    ],
  },
  energia: {
    preguntas: [
      duda(T('¿Qué diferencia hay entre energía y potencia?', 'What is the difference between energy and power?', 'Quina diferència hi ha entre energia i potència?'),
        T('La energía es la cantidad total y se mide en julios. La potencia es lo rápido que se usa y se mide en vatios: 1 W es 1 J cada segundo.', 'Energy is the total amount and is measured in joules. Power is how fast it is used and is measured in watts: 1 W is 1 J every second.', 'L’energia és la quantitat total i es mesura en joules. La potència és la rapidesa amb què es fa servir i es mesura en watts: 1 W és 1 J cada segon.')),
      duda(T('¿Qué es el rendimiento de un aparato?', 'What is the efficiency of a device?', 'Què és el rendiment d’un aparell?'),
        T('La parte de la energía que se aprovecha. Si una lámpara gasta 100 J y da 40 J de luz, su rendimiento es del 40 %: el resto se va en calor.', 'The share of the energy that is put to use. If a lamp uses 100 J and gives 40 J of light, its efficiency is 40%: the rest is lost as heat.', 'La part de l’energia que s’aprofita. Si un llum gasta 100 J i dona 40 J de llum, el rendiment és del 40 %: la resta se’n va en calor.')),
    ],
  },
  'seres-vivos': {
    preguntas: [
      duda(T('¿En qué se diferencian los anfibios de los reptiles?', 'How are amphibians different from reptiles?', 'En què es diferencien els amfibis dels rèptils?'),
        T('Los anfibios, como la rana, tienen la piel húmeda y sin escamas y de pequeños viven en el agua. Los reptiles, como el lagarto, tienen escamas y ponen los huevos en tierra, con cáscara.', 'Amphibians, such as frogs, have moist skin without scales and live in water when they are young. Reptiles, such as lizards, have scales and lay eggs with a shell on land.', 'Els amfibis, com la granota, tenen la pell humida i sense escates i de petits viuen a l’aigua. Els rèptils, com el llangardaix, tenen escates i ponen els ous a terra, amb closca.')),
    ],
  },
  roma: {
    secciones: [
      {
        titulo: T('Fechas clave de Roma', 'Key dates in Roman history', 'Dates clau de Roma'),
        tabla: {
          columnas: T(['Fecha', 'Qué pasó'], ['Date', 'What happened'], ['Data', 'Què va passar']),
          filas: [
            [T('753 a. C.', '753 BC', '753 aC'), T('Fundación de Roma, según la leyenda de Rómulo y Remo.', 'Founding of Rome, according to the legend of Romulus and Remus.', 'Fundació de Roma, segons la llegenda de Ròmul i Rem.')],
            [T('509 a. C.', '509 BC', '509 aC'), T('Se acaba la Monarquía y empieza la República.', 'The Monarchy ends and the Republic begins.', 'S’acaba la Monarquia i comença la República.')],
            [T('264-146 a. C.', '264-146 BC', '264-146 aC'), T('Guerras púnicas contra Cartago: Roma vence a Aníbal.', 'Punic Wars against Carthage: Rome defeats Hannibal.', 'Guerres púniques contra Cartago: Roma venç Anníbal.')],
            [T('44 a. C.', '44 BC', '44 aC'), T('Asesinato de Julio César en los idus de marzo.', 'Julius Caesar is murdered on the Ides of March.', 'Assassinat de Juli Cèsar als idus de març.')],
            [T('27 a. C.', '27 BC', '27 aC'), T('Augusto, primer emperador: empieza el Imperio.', 'Augustus, the first emperor: the Empire begins.', 'August, primer emperador: comença l’Imperi.')],
            [T('117 d. C.', 'AD 117', '117 dC'), T('Con Trajano, el Imperio llega a su mayor extensión.', 'Under Trajan, the Empire reaches its largest size.', 'Amb Trajà, l’Imperi arriba a la màxima extensió.')],
            [T('476 d. C.', 'AD 476', '476 dC'), T('Cae el Imperio romano de Occidente.', 'The Western Roman Empire falls.', 'Cau l’Imperi romà d’Occident.')],
          ],
        },
      },
    ],
  },
}
