// Los niveles de cada examen que se puede mandar a la clase (retosExamenes.js), con
// el nombre y en el orden que tienen en su página: el profe elige entre ellos y el
// reto guarda el puesto. Antes elegía «Fácil / Medio / Difícil», y en un test de ESO
// y Bachillerato «Medio» mandaba Bachillerato.
//
// Va aparte porque retosExamenes.js se carga en toda la web y esto solo hace falta
// en la zona del profe. retos.test.js lo compara con lo que enseña cada página; no
// están los que tienen un solo nivel que no es un curso.
const N = {
  primaria: { es: 'Primaria', en: 'Primary', ca: 'Primària' },
  eso: { es: 'ESO', en: 'Secondary', ca: 'ESO' },
  secundaria: { es: 'Secundaria (ESO)', en: 'Secondary (ESO)', ca: 'Secundària (ESO)' },
  bachillerato: { es: 'Bachillerato', en: 'Sixth form', ca: 'Batxillerat' },
  pau: { es: 'PAU', en: 'University entrance', ca: 'PAU' },
  iniciacion: { es: 'Iniciación', en: 'Beginner', ca: 'Iniciació' },
  basico: { es: 'Básico', en: 'Basic', ca: 'Bàsic' },
  intermedio: { es: 'Intermedio', en: 'Intermediate', ca: 'Intermedi' },
  avanzado: { es: 'Avanzado', en: 'Advanced', ca: 'Avançat' },
  experto: { es: 'Experto', en: 'Expert', ca: 'Expert' },
  facil: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
  medio: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
  dificil: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
  // Los exámenes de inglés están en inglés en los tres idiomas
  primary: { es: 'Primary', en: 'Primary', ca: 'Primary' },
  secondary: { es: 'Secondary', en: 'Secondary', ca: 'Secondary' },
  sixthForm: { es: 'Sixth Form', en: 'Sixth Form', ca: 'Sixth Form' },
}

// [niveles, exámenes que los tienen]
const GRUPOS = [
  [[N.primaria, N.eso], [
    'antigua', 'atomos-moleculas', 'calor-temperatura', 'cuerpo-humano', 'divisibilidad', 'numeros-decimales-test', 'ecosistemas', 'edad-media',
    'edad-moderna', 'electricidad', 'energia', 'espanol-gramatica-adjetivos-test', 'espanol-gramatica-adverbios-test',
    'espanol-gramatica-determinantes-test', 'espanol-gramatica-morfologia-test', 'espanol-gramatica-nexos-test', 'espanol-gramatica-pronombres-test',
    'espanol-gramatica-sintaxis-test', 'espanol-gramatica-sustantivos-test', 'espanol-gramatica-verbos-test', 'espanol-literatura-test',
    'espanol-ortografia-acentuacion-test', 'espanol-ortografia-bv-test', 'espanol-ortografia-gj-test', 'espanol-ortografia-letras-test',
    'espanol-ortografia-puntuacion-test', 'espanol-textos-test', 'estadistica', 'estados-materia', 'fracciones', 'fuerzas', 'geografia-fisica-test',
    'geografia-humana-test', 'geografia-representacion-test', 'geometria', 'internet-seguro', 'maquinas', 'mezclas-separacion',
    'musica-instrumentos-test', 'musica-ritmo-test', 'nutricion', 'ondas-luz', 'placas-tectonicas', 'porcentajes', 'potencias', 'prehistoria',
    'presion-fluidos', 'rocas-minerales', 'seguridad-vial', 'seres-vivos', 'sistema-solar',
  ]],
  [[N.eso, N.bachillerato], [
    'arte-arquitectura', 'arte-pintura', 'atmosfera-clima', 'dinamica', 'enlace-quimico', 'entreguerras', 'espana-xix', 'espanol-figuras-test',
    'estequiometria', 'evolucion', 'filosofia-antigua', 'filosofia-moderna', 'franquismo', 'gce', 'geografia-constitucion-test', 'geografia-ue-test',
    'guerra-fria', 'historia-ciencia', 'mercado', 'movimiento', 'primera-guerra-mundial', 'quimica-organica', 'revolucion-francesa',
    'revolucion-industrial', 'roma', 'salud-enfermedad', 'sucesiones', 'trigonometria', 'wwii',
  ]],
  [[N.primaria, N.secundaria, N.avanzado], [
    'piramide-poblacion-test', 'senal-a-senal-test', 'ojo-al-mensaje-test', 'la-orquesta-test', 'compas-completo-test', 'rebajas-test',
    'bloques-primos-test', 'ciclo-rocas-test', 'el-tiempo-test', 'cadena-energia-test', 'engranajes-test', 'flota-o-se-hunde-test',
    'clave-dicotomica-test', 'lee-la-etiqueta-test', 'el-laboratorio-test', 'medidor-ph-test', 'detective-textos-test', 'coma-a-coma-test',
    'que-letra-test',
  ]],
  [[N.facil, N.medio, N.dificil], [
    'lee-grafico-tendencia', 'lee-grafico-variacion', 'lee-grafico-relacion', 'lee-grafico-medida', 'lee-grafico-tabla', 'salta-recta-test',
    'estadistico-media-test', 'estadistico-mediana-test', 'estadistico-moda-test', 'estadistico-rango-test', 'reparte-pastel-test', 'figuras-compuestas',
    'cruce-rectas-test', 'la-fiesta-test', 'que-hora-es-test', 'continentes-oceanos-test', 'maquina-loca-test',
  ]],
  [[N.primary, N.secondary], [
    'ingles-grammar-adjectives-test', 'ingles-grammar-adverbs-test', 'ingles-grammar-present-continuous-test', 'ingles-grammar-have-got-test',
    'ingles-grammar-there-is-there-are-test', 'ingles-grammar-possessives-test', 'ingles-grammar-can-test', 'ingles-grammar-articles-test',
    'ingles-grammar-connectors-test', 'ingles-grammar-modals-test', 'ingles-grammar-nouns-test', 'ingles-grammar-passive-test',
    'ingles-grammar-past-simple-test', 'ingles-grammar-present-perfect-test', 'ingles-grammar-present-simple-test', 'ingles-grammar-pronouns-test',
    'ingles-grammar-verbs-test',
  ]],
  [[N.basico, N.secundaria, N.bachillerato], [
    'quien-decide-test', 'europa-27-test', 'oferta-demanda-test', 'sigue-serie-test', 'angulo-recto-test', 'brote-test', 'arbol-vida-test',
    'newton-accion-test', 'cadena-carbono-test', 'receta-quimica-test', 'que-enlace-test', 'la-biblioteca-test', 'cazafiguras-test', 'la-galeria-test',
  ]],
  [[N.iniciacion, N.secundaria, N.bachillerato], [
    'climograma-test', 'coordenadas-test', 'funciones-grafica-test', 'balanza-algebraica-test', 'balanza-ecuaciones-test', 'genetica-test',
    'lee-el-movimiento-test', 'mide-el-verso-test', 'que-estilo-test', 'ordena-frase-test',
  ]],
  [[N.eso], ['acidos-bases', 'algebra', 'celula', 'disoluciones', 'enteros-racionales', 'formulacion', 'funciones', 'genetica']],
  [[N.primaria, N.secundaria, N.bachillerato], [
    'fuerza-neta-test', 'balanza-test', 'rayos-x-test', 'cadena-alimentaria-test', 'circuito-cerrado-test', 'rayo-de-luz-test',
    'encuentra-elemento-test',
  ]],
  [[N.primaria, N.secundaria, N.experto], ['rios-montanas-test', 'rios-montanas-mundo-test', 'rios-montanas-eeuu-test', 'rios-montanas-europa-test', 'rios-montanas-reino-unido-test']],
  [[N.basico, N.secundaria, N.avanzado], ['escala-universo-test', 'placas-movimiento-test', 'termometro-test', 'prepara-disolucion-test', 'verbos-irregulares-test']],
  [[N.eso, N.bachillerato, N.pau], ['quien-lo-penso-antigua-test', 'quien-lo-penso-moderna-test']],
  [[N.iniciacion, N.intermedio, N.bachillerato], ['punto-muerto-test']],
  [[{ es: 'En punto y media', en: 'O’clock and half past', ca: 'En punt i mitja' }, { es: 'Los cuartos', en: 'Quarters', ca: 'Els quarts' }, { es: 'Cualquier minuto', en: 'Any minute', ca: 'Qualsevol minut' }], ['reloj-horas-test']],
  [[{ es: 'Formar hasta 2 €', en: 'Make up to €2', ca: 'Formar fins a 2 €' }, { es: 'Formar hasta 10 €', en: 'Make up to €10', ca: 'Formar fins a 10 €' }, { es: 'Dar el cambio', en: 'Give change', ca: 'Donar el canvi' }], ['el-cambio-test']],
  [[{ es: 'Hasta 39', en: 'Up to 39', ca: 'Fins a 39' }, { es: 'Hasta 399', en: 'Up to 399', ca: 'Fins a 399' }, { es: 'Hasta 3999', en: 'Up to 3999', ca: 'Fins a 3999' }], ['numeros-romanos-test']],
  [[{ es: 'Longitud', en: 'Length', ca: 'Longitud' }, { es: 'Tres magnitudes', en: 'Three quantities', ca: 'Tres magnituds' }, { es: 'Con decimales', en: 'With decimals', ca: 'Amb decimals' }], ['escalera-unidades-test']],
  [[{ es: 'A la decena', en: 'Nearest ten', ca: 'A la desena' }, { es: 'Decena y centena', en: 'Ten and hundred', ca: 'Desena i centena' }, { es: 'Millares y decimales', en: 'Thousands and decimals', ca: 'Milers i decimals' }], ['redondeo-test']],
  [[{ es: 'Tablas fáciles', en: 'Easy tables', ca: 'Taules fàcils' }, { es: 'Todas las tablas', en: 'All tables', ca: 'Totes les taules' }, { es: 'Tablas y divisiones', en: 'Tables and divisions', ca: 'Taules i divisions' }], ['tablas-multiplicar-test']],
  [[{ es: 'Por su nombre', en: 'By name', ca: 'Pel seu nom' }, { es: 'Por su función', en: 'By function', ca: 'Per la seva funció' }, { es: 'Mezclado', en: 'Mixed', ca: 'Barrejat' }], ['microscopio-test']],
  [[{ es: 'Iniciación (3.º ESO)', en: 'Beginner', ca: 'Iniciació (3r ESO)' }, N.secundaria, N.avanzado], ['nombra-compuesto-test']],
  [[{ es: '3.º de ESO', en: 'Year 9', ca: '3r d’ESO' }, { es: '4.º de ESO', en: 'Year 10', ca: '4t d’ESO' }, N.bachillerato], ['bajo-presion-test']],
  [[{ es: '3.º de ESO', en: 'Year 9', ca: '3r d’ESO' }, { es: 'Iones e isótopos', en: 'Ions and isotopes', ca: 'Ions i isòtops' }, { es: 'Configuración electrónica', en: 'Electron configuration', ca: 'Configuració electrònica' }], ['construye-atomo-test']],
  [[N.primaria, { es: '5.º-6.º y 1.º ESO', en: 'Years 6-8', ca: '5è-6è i 1r ESO' }, N.eso], ['fabrica-palabras-test']],
  [[N.iniciacion, { es: '1.º de Bachillerato', en: 'Sixth Form', ca: '1r de Batxillerat' }, N.avanzado], ['tabla-verdad-test']],
  [[N.basico, N.intermedio, N.avanzado], ['cuentas-claras-test']],
  [[N.iniciacion, N.secundaria, N.avanzado], ['escalas-acordes-test']],
  [[N.facil, N.medio, { es: 'Oído fino', en: 'Fine ear', ca: 'Orella fina' }], ['quien-desafina-test']],
  [[{ es: 'Con los datos', en: 'With the data', ca: 'Amb les dades' }, { es: 'Sin los datos', en: 'Without the data', ca: 'Sense les dades' }], ['cambio-estado-test']],
  [[N.secondary, N.sixthForm], ['ingles-grammar-conditionals-test']],
  [[N.primaria], ['primaria']],
  [[N.bachillerato], ['usa']],
]

export const NIVELES_RETO = Object.fromEntries(GRUPOS.flatMap(([niveles, ids]) => ids.map(id => [id, niveles])))
