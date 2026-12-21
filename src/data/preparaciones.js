// Preparaciones reales del microscopio: una FOTO con zonas señaladas.
//
// Por qué esto no reabre el infierno de calibración de Rayos X (ver
// rayos-x): allí había que ACERTAR el clic sobre una foto, así que cada
// órgano necesitaba su radio de tolerancia ajustado a ojo. Aquí la zona
// viene ya marcada con un círculo y lo que se pide es IDENTIFICARLA entre
// varias opciones. El círculo es un señalador, no una diana: que esté un 5%
// desplazado no rompe nada, mientras rodee lo que tiene que rodear.
//
// Los ficheros NO se modifican nunca (ver public/microscopio/PROCEDENCIA.md):
// la marca, el recorte y el ajuste de luz se aplican al pintar la foto
// (components/FotoPreparacion.jsx).
//   medidas   ancho y alto del fichero, en píxeles
//   recorte   el trozo que se enseña, en % de la foto; una zona pequeña
//             puede llevar el suyo (el estoma, ampliado)
//   filtro    luz y contraste, en CSS
//   otras     respuestas falsas del mismo tipo de cosa, escritas a mano:
//             ninguna puede valer para ninguna zona de la foto
//
// `marca` va en porcentaje del ancho/alto de la foto (0-100), no en píxeles,
// para que no dependa del tamaño al que se sirva la imagen.

export const GRUPOS = {
  bichos:    { emoji: '🐛', label: { es: 'Bichos', en: 'Critters', ca: 'Bestioles' } },
  cuerpo:    { emoji: '👤', label: { es: 'Cuerpo', en: 'Body', ca: 'Cos' } },
  vegetal:   { emoji: '🌿', label: { es: 'Plantas', en: 'Plants', ca: 'Plantes' } },
  cristales: { emoji: '💎', label: { es: 'Cristales', en: 'Crystals', ca: 'Cristalls' } },
  celula:    { emoji: '🧫', label: { es: 'Células', en: 'Cells', ca: 'Cèl·lules' } },
}

export const PREPARACIONES = [
  // Las dos células REALES, que son las dos prácticas clásicas de clase: la
  // de tu propia mejilla (animal) y la piel de una cebolla (vegetal). No
  // salen todos los orgánulos —en un microscopio de instituto se ven el
  // núcleo, el citoplasma y, en la vegetal, la pared; las mitocondrias o el
  // Golgi necesitan microscopio electrónico— así que solo se pregunta por lo
  // que de verdad está en la foto. Cuesta más que sobre un esquema, y esa es
  // justo la gracia: esto es lo que se ve al mirar por el ocular.
  {
    id: 'mejilla',
    grupo: 'celula',
    foto: '/microscopio/mejilla.jpg',
    medidas: [960, 720],
    recorte: { x: 30, y: 22, w: 40, h: 50 },
    filtro: 'contrast(1.25) saturate(1.3)',
    otras: [
      { es: "Pared celular", en: "Cell wall", ca: "Paret cel·lular" },
      { es: "Cloroplasto", en: "Chloroplast", ca: "Cloroplast" },
      { es: "Glóbulo rojo", en: "Red blood cell", ca: "Glòbul vermell" },
      { es: "Grano de almidón", en: "Starch grain", ca: "Gra de midó" },
    ],
    titulo: { es: 'Célula de tu mejilla', en: 'Cell from your cheek', ca: 'Cèl·lula de la teva galta' },
    credito: 'Kyreb · CC0',
    zonas: [
      {
        id: 'nucleo-mejilla',
        marca: { cx: 50, cy: 44.3, r: 3.4 },
        nombre: { es: 'Núcleo de la célula animal', en: 'Animal cell nucleus', ca: 'Nucli de la cèl·lula animal' },
        dato: {
          es: 'El punto oscuro del centro. Se tiñe más que el resto porque dentro está el ADN, y por eso es lo primero que se distingue al microscopio.',
          en: 'The dark dot in the middle. It stains more than the rest because the DNA is inside, which is why it is the first thing you make out.',
          ca: 'El punt fosc del centre. Es tenyeix més que la resta perquè a dins hi ha l\'ADN, i per això és el primer que es distingeix.',
        },
      },
      {
        id: 'citoplasma-mejilla',
        marca: { cx: 56, cy: 38.5, r: 3.4 },
        nombre: { es: 'Citoplasma de la célula animal', en: 'Animal cell cytoplasm', ca: 'Citoplasma de la cèl·lula animal' },
        dato: {
          es: 'Todo el interior azulado que rodea al núcleo. No está vacío: ahí flotan los orgánulos, demasiado pequeños para verse con este microscopio.',
          en: 'The bluish interior around the nucleus. It is not empty: the organelles float there, too small to see with this microscope.',
          ca: 'Tot l\'interior blavós que envolta el nucli. No és buit: allà suren els orgànuls, massa petits per veure\'s amb aquest microscopi.',
        },
      },
    ],
  },

  {
    id: 'cebolla',
    grupo: 'celula',
    foto: '/microscopio/cebolla.jpg',
    medidas: [960, 541],
    recorte: { x: 32, y: 14, w: 66, h: 82 },
    filtro: 'brightness(1.55) contrast(1.2)',
    otras: [
      { es: "Cloroplasto", en: "Chloroplast", ca: "Cloroplast" },
      { es: "Estoma", en: "Stoma", ca: "Estoma" },
      { es: "Grano de polen", en: "Pollen grain", ca: "Gra de pol·len" },
      { es: "Pelo de la raíz", en: "Root hair", ca: "Pèl de l’arrel" },
    ],
    titulo: { es: 'Células de una cebolla', en: 'Onion cells', ca: 'Cèl·lules d\'una ceba' },
    credito: 'Berkshire Community College · CC0',
    zonas: [
      {
        id: 'nucleo-cebolla',
        marca: { cx: 60.5, cy: 54, r: 7 },
        nombre: { es: 'Núcleo de la célula vegetal', en: 'Plant cell nucleus', ca: 'Nucli de la cèl·lula vegetal' },
        dato: {
          es: 'En la cebolla el núcleo suele quedar pegado a la pared: la vacuola es tan grande que empuja todo lo demás hacia el borde.',
          en: 'In onion the nucleus is usually pressed against the wall: the vacuole is so big it pushes everything else to the edge.',
          ca: 'A la ceba el nucli sol quedar enganxat a la paret: el vacúol és tan gran que empeny tota la resta cap a la vora.',
        },
      },
      {
        id: 'pared-cebolla',
        marca: { cx: 82, cy: 54, r: 6 },
        nombre: { es: 'Pared celular', en: 'Cell wall', ca: 'Paret cel·lular' },
        dato: {
          es: 'La línea recta que separa una célula de la siguiente. Es rígida, y por eso las células vegetales tienen esquinas en vez de ser redondeadas.',
          en: 'The straight line separating one cell from the next. It is rigid, which is why plant cells have corners instead of being rounded.',
          ca: 'La línia recta que separa una cèl·lula de la següent. És rígida, i per això les cèl·lules vegetals tenen cantonades.',
        },
      },
    ],
  },

  {
    id: 'piojo',
    grupo: 'bichos',
    foto: '/microscopio/piojo.jpg',
    medidas: [960, 1321],
    recorte: { x: 3, y: 7, w: 94, h: 85 },
    otras: [
      { es: "Ala", en: "Wing", ca: "Ala" },
      { es: "Aguijón", en: "Sting", ca: "Fibló" },
      { es: "Huevo (liendre)", en: "Egg (nit)", ca: "Ou (llémena)" },
    ],
    titulo: { es: 'Piojo humano', en: 'Human louse', ca: 'Poll humà' },
    credito: 'CDC / Janice Harney Carr · dominio público',
    zonas: [
      {
        id: 'pata',
        marca: { cx: 22, cy: 37.5, r: 11 },
        nombre: { es: 'Pata del piojo', en: 'Louse leg', ca: 'Pota del poll' },
        dato: {
          es: 'Cada pata acaba en una garra curva del grosor justo de un pelo. Por eso no se cae aunque te muevas.',
          en: 'Each leg ends in a curved claw exactly as wide as a hair. That is why it does not fall off when you move.',
          ca: 'Cada pota acaba en una urpa corba del gruix just d\'un cabell. Per això no cau encara que et moguis.',
        },
      },
      {
        id: 'abdomen',
        marca: { cx: 50, cy: 68, r: 16 },
        nombre: { es: 'Abdomen del piojo', en: 'Louse abdomen', ca: 'Abdomen del poll' },
        dato: {
          es: 'Se ve rojo porque está lleno de sangre recién chupada: es lo único de lo que se alimenta.',
          en: 'It looks red because it is full of freshly sucked blood: that is all it feeds on.',
          ca: 'Es veu vermell perquè és ple de sang acabada de xuclar: és l\'únic de què s\'alimenta.',
        },
      },
      {
        id: 'cabeza',
        marca: { cx: 51, cy: 21, r: 8 },
        nombre: { es: 'Cabeza del piojo', en: 'Louse head', ca: 'Cap del poll' },
        dato: {
          es: 'Más estrecha que el tórax y con el aparato picador escondido dentro hasta que pica.',
          en: 'Narrower than the thorax, with the piercing mouthparts tucked inside until it bites.',
          ca: 'Més estreta que el tòrax i amb l\'aparell picador amagat dins fins que pica.',
        },
      },
    ],
  },

  {
    id: 'pulga',
    grupo: 'bichos',
    foto: '/microscopio/pulga.jpg',
    medidas: [960, 1238],
    recorte: { x: 3, y: 5, w: 94, h: 93 },
    otras: [
      { es: "Ala", en: "Wing", ca: "Ala" },
      { es: "Pinza", en: "Pincer", ca: "Pinça" },
      { es: "Huevo", en: "Egg", ca: "Ou" },
    ],
    titulo: { es: 'Pulga', en: 'Flea', ca: 'Puça' },
    credito: 'CDC / Janice Haney Carr · dominio público',
    zonas: [
      {
        id: 'pata-salto',
        marca: { cx: 26, cy: 72, r: 15 },
        nombre: { es: 'Pata de la pulga', en: 'Flea leg', ca: 'Pota de la puça' },
        dato: {
          es: 'La pata trasera es enorme comparada con el cuerpo: le deja saltar más de cien veces su tamaño.',
          en: 'The hind leg is huge next to the body: it lets the flea jump over a hundred times its own size.',
          ca: 'La pota del darrere és enorme comparada amb el cos: la deixa saltar més de cent vegades la seva mida.',
        },
      },
      {
        id: 'cuerpo-aplanado',
        marca: { cx: 57, cy: 25, r: 15 },
        nombre: { es: 'Cuerpo de la pulga', en: 'Flea body', ca: 'Cos de la puça' },
        dato: {
          es: 'Está aplastado de lado, no de arriba abajo: así se cuela entre los pelos como una carta entre páginas.',
          en: 'It is flattened side to side, not top to bottom: it slips between hairs like a card between pages.',
          ca: 'És aplatat de costat, no de dalt a baix: així s\'esmuny entre els pèls com una carta entre pàgines.',
        },
      },
      {
        id: 'espinas',
        marca: { cx: 26, cy: 17.5, r: 9 },
        nombre: { es: 'Espinas de la pulga', en: 'Flea spines', ca: 'Espines de la puça' },
        dato: {
          es: 'Todas apuntan hacia atrás. Dejan avanzar entre el pelo pero hacen dificilísimo sacarla tirando.',
          en: 'They all point backwards. They let it move forward through hair but make pulling it out very hard.',
          ca: 'Totes apunten cap enrere. Deixen avançar entre el pèl però fan dificilíssim treure-la estirant.',
        },
      },
    ],
  },

  {
    id: 'hoja',
    grupo: 'vegetal',
    foto: '/microscopio/hoja.jpg',
    medidas: [960, 972],
    recorte: { x: 0, y: 0, w: 100, h: 98 },
    otras: [
      { es: "Nervio de la hoja", en: "Leaf vein", ca: "Nervi de la fulla" },
      { es: "Grano de polen", en: "Pollen grain", ca: "Gra de pol·len" },
      { es: "Semilla", en: "Seed", ca: "Llavor" },
      { es: "Espora", en: "Spore", ca: "Espora" },
    ],
    titulo: { es: 'Epidermis de una hoja', en: 'Leaf epidermis', ca: 'Epidermis d\'una fulla' },
    credito: 'Louisa Howard, Dartmouth · dominio público',
    zonas: [
      {
        id: 'estoma',
        marca: { cx: 55, cy: 91.5, r: 2.6 },
        recorte: { x: 40, y: 72, w: 30, h: 26 },
        nombre: { es: 'Estoma de la hoja', en: 'Leaf stoma', ca: 'Estoma de la fulla' },
        dato: {
          es: 'Es la boca por la que la hoja respira: dos células la abren y la cierran para dejar entrar CO₂ sin perder agua.',
          en: 'The mouth the leaf breathes through: two cells open and close it to let CO₂ in without losing water.',
          ca: 'És la boca per la qual la fulla respira: dues cèl·lules l\'obren i la tanquen per deixar entrar CO₂ sense perdre aigua.',
        },
      },
      {
        id: 'tricoma',
        marca: { cx: 55, cy: 45.5, r: 13 },
        nombre: { es: 'Pelo de la hoja', en: 'Leaf hair', ca: 'Pèl de la fulla' },
        dato: {
          es: 'Los pelos de la hoja. En la ortiga son agujas huecas que se rompen al tocarlas y sueltan el líquido que escuece.',
          en: 'The leaf hairs. In a nettle they are hollow needles that snap when touched and release the stinging fluid.',
          ca: 'Els pèls de la fulla. A l\'ortiga són agulles buides que es trenquen en tocar-les i deixen anar el líquid que cou.',
        },
      },
    ],
  },

  {
    id: 'sangre',
    grupo: 'cuerpo',
    foto: '/microscopio/sangre.jpg',
    medidas: [960, 960],
    recorte: { x: 14, y: 28, w: 56, h: 48 },
    filtro: 'contrast(1.35) saturate(1.5)',
    otras: [
      { es: "Glóbulo blanco", en: "White blood cell", ca: "Glòbul blanc" },
      { es: "Plaqueta", en: "Platelet", ca: "Plaqueta" },
      { es: "Bacteria", en: "Bacterium", ca: "Bacteri" },
      { es: "Burbuja de aire", en: "Air bubble", ca: "Bombolla d’aire" },
    ],
    titulo: { es: 'Gota de sangre', en: 'Drop of blood', ca: 'Gota de sang' },
    credito: 'MichaelZahniser · dominio público',
    zonas: [
      {
        id: 'globulo-rojo',
        marca: { cx: 32.5, cy: 51.6, r: 5 },
        nombre: { es: 'Glóbulo rojo', en: 'Red blood cell', ca: 'Glòbul vermell' },
        dato: {
          es: 'Se ve más claro en el centro porque tiene forma de donut sin agujero: hundido por las dos caras para llevar más oxígeno.',
          en: 'It looks paler in the middle because it is shaped like a doughnut with no hole: dented on both sides to carry more oxygen.',
          ca: 'Es veu més clar al centre perquè té forma de dònut sense forat: enfonsat per les dues cares per portar més oxigen.',
        },
      },
      {
        id: 'parasito',
        marca: { cx: 34.6, cy: 42.2, r: 4.8 },
        nombre: { es: 'Parásito en la sangre', en: 'Parasite in the blood', ca: 'Paràsit a la sang' },
        dato: {
          es: 'Los puntos morados son parásitos metidos DENTRO de los glóbulos rojos. Así se ve la malaria al microscopio.',
          en: 'The purple dots are parasites living INSIDE the red blood cells. This is what malaria looks like under the microscope.',
          ca: 'Els punts morats són paràsits ficats DINS dels glòbuls vermells. Així es veu la malària al microscopi.',
        },
      },
    ],
  },

  {
    id: 'sal',
    grupo: 'cristales',
    foto: '/microscopio/sal.jpg',
    medidas: [960, 1280],
    recorte: { x: 18, y: 26, w: 62, h: 44 },
    filtro: 'brightness(1.3) contrast(1.1)',
    otras: [
      { es: "Copo de nieve", en: "Snowflake", ca: "Floc de neu" },
      { es: "Grano de arena", en: "Grain of sand", ca: "Gra de sorra" },
      { es: "Grano de polen", en: "Pollen grain", ca: "Gra de pol·len" },
      { es: "Grano de almidón", en: "Starch grain", ca: "Gra de midó" },
      { es: "Escama de pez", en: "Fish scale", ca: "Escata de peix" },
    ],
    titulo: { es: 'Cristales de sal', en: 'Salt crystals', ca: 'Cristalls de sal' },
    credito: 'McSquare1337 · CC0',
    zonas: [
      {
        id: 'cubo',
        marca: { cx: 51, cy: 59, r: 12 },
        nombre: { es: 'Cristal de sal', en: 'Salt crystal', ca: 'Cristall de sal' },
        dato: {
          es: 'La sal siempre forma cubos, no por casualidad: sus átomos de sodio y cloro se colocan en una rejilla cúbica.',
          en: 'Salt always forms cubes, and not by chance: its sodium and chlorine atoms sit in a cubic grid.',
          ca: 'La sal sempre forma cubs, i no per casualitat: els seus àtoms de sodi i clor es col·loquen en una reixa cúbica.',
        },
      },
    ],
  },

  // ── Añadidas 2026-09-10 ────────────────────────────────────────────────────
  // Había siete preparaciones y cuatro de los cinco grupos se quedaban en una
  // sola foto: elegir "Plantas" o "Cristales" daba siempre la misma imagen.
  // Estas cinco reparten el reparto y, sobre todo, meten cosas que un alumno
  // no ha visto nunca: polen de verdad, diatomeas, el ojo de una mosca por
  // dentro, un pelo suyo de cerca y un copo de nieve fotografiado en 1902.
  {
    id: 'polen',
    grupo: 'vegetal',
    foto: '/microscopio/polen.jpg',
    medidas: [960, 731],
    recorte: { x: 0, y: 0, w: 100, h: 100 },
    otras: [
      { es: "Semilla", en: "Seed", ca: "Llavor" },
      { es: "Huevo de insecto", en: "Insect egg", ca: "Ou d’insecte" },
      { es: "Diatomea", en: "Diatom", ca: "Diatomea" },
    ],
    titulo: { es: 'Granos de polen', en: 'Pollen grains', ca: 'Grans de pol·len' },
    credito: 'Dartmouth Electron Microscope Facility · dominio público',
    zonas: [
      {
        id: 'polen-espinoso',
        marca: { cx: 82, cy: 69, r: 11.5 },
        nombre: { es: 'Grano de polen con espinas', en: 'Spiky pollen grain', ca: 'Gra de pol·len amb espines' },
        dato: {
          es: 'Las espinas se enganchan al pelo de los insectos. La planta no puede moverse, así que su polen viaja pegado a quien la visita.',
          en: 'The spikes hook onto insect hairs. The plant cannot move, so its pollen travels stuck to whoever visits it.',
          ca: "Les espines s'enganxen al pèl dels insectes. La planta no es pot moure, així que el seu pol·len viatja enganxat a qui la visita.",
        },
      },
      {
        id: 'polen-surco',
        marca: { cx: 19, cy: 28, r: 8 },
        nombre: { es: "Grano de polen con surco", en: "Pollen grain with a furrow", ca: "Gra de pol·len amb solc" },
        dato: {
          es: "Es de azucena: ovalado, con una red en relieve y un surco a lo largo. Cada planta tiene su propio grano, y por eso el polen que queda en un sitio dice qué plantas había.",
          en: "It is from a lily: oval, with a raised net and a furrow along it. Every plant has its own grain, which is why the pollen left somewhere tells you which plants grew there.",
          ca: "És d’assutzena: ovalat, amb una xarxa en relleu i un solc al llarg. Cada planta té el seu gra, i per això el pol·len que queda en un lloc diu quines plantes hi havia.",
        },
      },
      {
        id: 'polen-triangular',
        marca: { cx: 83, cy: 35, r: 12 },
        nombre: { es: "Grano de polen triangular", en: "Triangular pollen grain", ca: "Gra de pol·len triangular" },
        dato: {
          es: "Es de onagra. Los hilos que le cuelgan son pegajosos: se enredan en las patas de los insectos y arrastran varios granos a la vez.",
          en: "It is from evening primrose. The threads hanging off it are sticky: they tangle around insects’ legs and drag several grains along at once.",
          ca: "És d’onagra. Els fils que li pengen són enganxosos: s’enreden a les potes dels insectes i arrosseguen uns quants grans alhora.",
        },
      },
    ],
  },

  {
    id: 'diatomeas',
    grupo: 'celula',
    foto: '/microscopio/diatomeas.jpg',
    medidas: [960, 631],
    recorte: { x: 0, y: 0, w: 100, h: 100 },
    filtro: 'contrast(1.1)',
    otras: [
      { es: "Bacteria", en: "Bacterium", ca: "Bacteri" },
      { es: "Grano de arena", en: "Grain of sand", ca: "Gra de sorra" },
      { es: "Glóbulo rojo", en: "Red blood cell", ca: "Glòbul vermell" },
    ],
    titulo: { es: 'Diatomeas del mar', en: 'Sea diatoms', ca: 'Diatomees del mar' },
    credito: 'Gordon T. Taylor, Stony Brook University · dominio público',
    zonas: [
      {
        id: 'diatomea-redonda',
        marca: { cx: 60.5, cy: 32, r: 12.5 },
        nombre: { es: 'Diatomea redonda', en: 'Round diatom', ca: 'Diatomea rodona' },
        dato: {
          es: 'Cada diatomea es UN solo ser vivo de una sola célula, metido en una caja de sílice: el mismo material del cristal de una ventana.',
          en: 'Each diatom is ONE living thing made of a single cell, inside a silica box: the same material as window glass.',
          ca: 'Cada diatomea és UN sol ésser viu d\'una sola cèl·lula, dins d\'una caixa de sílice: el mateix material del vidre.',
        },
      },
      {
        id: 'diatomea-cadena',
        marca: { cx: 49, cy: 81, r: 12 },
        nombre: { es: "Diatomeas en cadena", en: "Diatoms in a chain", ca: "Diatomees en cadena" },
        dato: {
          es: "No es un solo ser vivo: cada franja es una diatomea distinta, una célula entera. Viven pegadas unas a otras formando una cinta.",
          en: "This is not a single living thing: each band is a different diatom, a whole cell. They live stuck together in a ribbon.",
          ca: "No és un sol ésser viu: cada franja és una diatomea diferent, una cèl·lula sencera. Viuen enganxades les unes a les altres formant una cinta.",
        },
      },
      {
        id: 'diatomea-alargada',
        marca: { cx: 19, cy: 51, r: 12 },
        nombre: { es: "Diatomea alargada", en: "Long, thin diatom", ca: "Diatomea allargada" },
        dato: {
          es: "Tiene forma de barca, muy distinta de las redondas. Las diatomeas del mar producen una parte enorme del oxígeno que respiras.",
          en: "It is boat-shaped, very different from the round ones. Sea diatoms make a huge share of the oxygen you breathe.",
          ca: "Té forma de barca, molt diferent de les rodones. Les diatomees del mar produeixen una part enorme de l’oxigen que respires.",
        },
      },
    ],
  },

  {
    id: 'ojo-mosca',
    grupo: 'bichos',
    foto: '/microscopio/ojo-mosca.jpg',
    medidas: [960, 767],
    recorte: { x: 0, y: 6, w: 100, h: 91 },
    otras: [
      { es: "Ala de la mosca", en: "The fly’s wing", ca: "Ala de la mosca" },
      { es: "Pata de la mosca", en: "The fly’s leg", ca: "Pota de la mosca" },
      { es: "Antena de la mosca", en: "The fly’s antenna", ca: "Antena de la mosca" },
      { es: "Boca de la mosca", en: "The fly’s mouth", ca: "Boca de la mosca" },
    ],
    titulo: { es: 'Ojo de una mosca', en: "A fly's eye", ca: "Ull d'una mosca" },
    credito: 'Dominio público (Wikimedia Commons)',
    zonas: [
      {
        id: 'faceta-ojo-mosca',
        marca: { cx: 24.5, cy: 88, r: 5.5 },
        nombre: { es: 'Faceta del ojo de la mosca', en: "Facet of the fly's eye", ca: "Faceta de l'ull de la mosca" },
        dato: {
          es: 'Cada cúpula es un ojo diminuto con su propia lente, y hay cientos o miles en cada ojo. La mosca no ve una imagen nítida, pero detecta el movimiento antes que tú.',
          en: 'Each dome is a tiny eye with its own lens, and there are hundreds or thousands per eye. The fly does not see a sharp image, but it spots movement before you do.',
          ca: "Cada cúpula és un ull diminut amb la seva lent, i n'hi ha centenars o milers a cada ull. La mosca no veu una imatge nítida, però detecta el moviment abans que tu.",
        },
      },
      {
        id: 'pelos-ojo-mosca',
        marca: { cx: 52, cy: 20, r: 8 },
        nombre: { es: 'Pelos del ojo de la mosca', en: "Hairs on the fly's eye", ca: "Pèls de l'ull de la mosca" },
        dato: {
          es: 'Entre faceta y faceta salen pelos. Notan el aire y el polvo, así que el ojo de la mosca también toca, no solo mira.',
          en: 'Hairs grow between the facets. They sense air and dust, so the fly\'s eye touches as well as looks.',
          ca: "Entre faceta i faceta surten pèls. Noten l'aire i la pols, així que l'ull de la mosca també toca, no només mira.",
        },
      },
    ],
  },

  {
    id: 'cabello',
    grupo: 'cuerpo',
    foto: '/microscopio/cabello.jpg',
    medidas: [640, 550],
    recorte: { x: 0, y: 0, w: 100, h: 87 },
    filtro: 'brightness(1.15) contrast(1.3)',
    otras: [
      { es: "Superficie de una uña", en: "Surface of a fingernail", ca: "Superfície d’una ungla" },
      { es: "Hilo de algodón", en: "Cotton thread", ca: "Fil de cotó" },
      { es: "Piel de la mano", en: "Skin of the hand", ca: "Pell de la mà" },
      { es: "Corteza de un árbol", en: "Tree bark", ca: "Escorça d’un arbre" },
      { es: "Ala de una mariposa", en: "Butterfly wing", ca: "Ala d’una papallona" },
    ],
    titulo: { es: 'Un pelo tuyo de cerca', en: 'One of your hairs, close up', ca: 'Un pèl teu de prop' },
    credito: 'Arlo James Barnes · CC0',
    zonas: [
      {
        id: 'escamas-cabello',
        marca: { cx: 62, cy: 58, r: 13 },
        nombre: { es: 'Escamas del cabello', en: 'Hair scales', ca: 'Escates del cabell' },
        dato: {
          es: 'El pelo está cubierto de escamas montadas como las tejas de un tejado, todas apuntando hacia la punta. Por eso se nota liso hacia abajo y áspero hacia arriba.',
          en: 'Hair is covered in scales overlapping like roof tiles, all pointing towards the tip. That is why it feels smooth one way and rough the other.',
          ca: 'El pèl està cobert d\'escates muntades com les teules d\'una teulada, totes apuntant cap a la punta. Per això es nota llis cap avall i aspre cap amunt.',
        },
      },
    ],
  },

  {
    id: 'nieve',
    grupo: 'cristales',
    foto: '/microscopio/nieve.jpg',
    medidas: [960, 758],
    recorte: { x: 14, y: 4, w: 72, h: 81 },
    otras: [
      { es: "Cristal de sal", en: "Salt crystal", ca: "Cristall de sal" },
      { es: "Cristal de cuarzo", en: "Quartz crystal", ca: "Cristall de quars" },
      { es: "Grano de polen", en: "Pollen grain", ca: "Gra de pol·len" },
      { es: "Diatomea", en: "Diatom", ca: "Diatomea" },
    ],
    titulo: { es: 'Un copo de nieve', en: 'A snowflake', ca: 'Un floc de neu' },
    credito: 'Wilson Bentley, 1902 · dominio público',
    zonas: [
      {
        id: 'brazo-copo',
        marca: { cx: 75, cy: 45, r: 9.5 },
        nombre: { es: 'Brazo del copo de nieve', en: 'Arm of the snowflake', ca: 'Braç del floc de neu' },
        dato: {
          es: 'Los seis brazos crecen a la vez y atraviesan el mismo aire, por eso salen casi idénticos. La forma exacta la deciden la temperatura y la humedad de la nube.',
          en: 'The six arms grow at the same time through the same air, which is why they come out nearly identical. The exact shape is decided by the cloud\'s temperature and humidity.',
          ca: 'Els sis braços creixen alhora i travessen el mateix aire, per això surten gairebé idèntics. La forma exacta la decideixen la temperatura i la humitat del núvol.',
        },
      },
      {
        id: 'centro-copo',
        marca: { cx: 50, cy: 45, r: 9 },
        nombre: { es: 'Centro del copo de nieve', en: 'Centre of the snowflake', ca: 'Centre del floc de neu' },
        dato: {
          es: 'Todo copo empieza aquí, en un cristal minúsculo de seis lados: el agua al congelarse siempre forma hexágonos, y de ahí salen los seis brazos.',
          en: 'Every flake starts here, in a tiny six-sided crystal: freezing water always forms hexagons, and the six arms grow out of it.',
          ca: 'Tot floc comença aquí, en un cristall minúscul de sis costats: l\'aigua en congelar-se sempre forma hexàgons, i d\'allà surten els sis braços.',
        },
      },
    ],
  },
]
