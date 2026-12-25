// Qué juegos sirven para practicar cada página de estudio, del más al menos
// pegado al tema: el primero es el que se ofrece arriba con su captura. La clave
// es la ruta sin «/estudiar/»; el valor, los slugs de /juegos/<slug>.
//
// Solo hace falta apuntar aquí lo que el catálogo de temas no sabe: el orden y
// los juegos de OTRO tema que también lo trabajan. Los del catálogo se añaden
// solos detrás (lib/juegosDelTema.js). Regla: si el juego no enseña algo de esta
// página, no va; una lista larga de juegos sin relación no le sirve a nadie.
const CONTINENTE = ['geomapa', 'georush', 'mas-o-menos', 'mas-lejos', 'continentes-oceanos', 'coordenadas']
const PIEZA = ['pieza-que-falta']
const QUE_VES = ['que-ves']

// La línea del juego cuando la suya habla de otra cosa: Ríos y Montañas empieza
// por España, pero sigue por Europa y el mundo.
export const LINEA_EN_TEMA = {
  'geografia/europa|rios-montanas': { es: 'Juego de mapas: ríos y montañas de España, Europa y el mundo', en: 'Map game: rivers and mountains of the United States, Europe and the world', ca: 'Joc de mapes: rius i muntanyes d’Espanya, Europa i el món' },
}

export const JUEGOS_DE_TEMA = {
  // Geografía: primero situar en el mapa, luego lo demás
  'geografia/europa': ['geomapa', 'georush', 'europa-27', 'rios-montanas', 'mas-lejos', 'mas-o-menos', 'coordenadas'],
  'geografia/america': CONTINENTE, 'geografia/asia': CONTINENTE, 'geografia/africa': CONTINENTE, 'geografia/oceania': CONTINENTE,
  'geografia/espana': ['puzle-mapa', 'rios-montanas', 'quien-decide'],
  'geografia/eeuu': ['puzle-mapa'],
  'geografia/provincias-de-espana': ['puzle-mapa'],
  'geografia/continentes-y-oceanos': ['continentes-oceanos', 'geomapa', 'georush', 'coordenadas', 'mas-lejos'],
  'geografia/relieve-de-espana': ['rios-montanas', 'mas-o-menos'],
  'geografia/clima-de-espana': ['climograma', 'el-tiempo'],
  'geografia/ciclo-del-agua': ['el-tiempo', 'cambio-estado'],

  'historia/primaria': ['quien-es-quien', 'linea-temporal', 'portadas', 'tuthor-time', 'epocas-historicas'],
  'historia/antigua': ['linea-temporal', 'tuthor-time', 'epocas-historicas'],
  'historia/roma': ['por-que-paso', 'linea-temporal', 'epocas-historicas'],
  'historia/prehistoria': ['por-que-paso', 'linea-temporal', 'epocas-historicas'],
  'historia/edad-media': ['por-que-paso', 'linea-temporal', 'quien-es-quien', 'epocas-historicas'],
  'historia/edad-moderna': ['por-que-paso', 'linea-temporal', 'quien-es-quien', 'portadas', 'epocas-historicas'],

  'matematicas/sumas-restas': ['el-cambio', 'numpath', 'acercate'],
  'matematicas/multiplicaciones': ['tablas-multiplicar', 'numpath', 'acercate'],
  'matematicas/divisiones': ['tablas-multiplicar', 'numpath', 'acercate'],
  'matematicas/funciones': ['funciones-grafica', 'cruce-rectas', 'portero', 'trayectoria', 'caza-la-raiz'],
  'matematicas/algebra': ['balanza-algebraica', 'caza-la-raiz', 'cruce-rectas'],
  'matematicas/ecuaciones-de-segundo-grado': ['caza-la-raiz', 'balanza-algebraica', 'funciones-grafica'],
  'matematicas/sistemas-de-ecuaciones': ['cruce-rectas', 'balanza-algebraica'],
  'matematicas/geometria': ['construye-figura', 'cuanto-cabe', 'angulo-recto'],
  'matematicas/cuerpos-geometricos': ['cuanto-cabe', 'construye-figura'],
  'matematicas/teorema-de-pitagoras': ['angulo-recto'],
  'matematicas/fracciones': ['reparte-pastel', 'menor-a-mayor'],
  'matematicas/porcentajes': ['rebajas', 'menor-a-mayor', 'la-fiesta'],
  'matematicas/proporcionalidad': ['la-fiesta', 'rebajas'],
  'matematicas/numeros-decimales': ['menor-a-mayor', 'el-cambio'],
  'matematicas/enteros-racionales': ['salta-recta', 'menor-a-mayor'],
  'matematicas/divisibilidad': ['bloques-primos', 'tablas-multiplicar'],
  'matematicas/estadistica': ['estadistico-expres', 'lee-el-grafico'],

  'idiomas/espanol/gramatica/verbos': ['monta-el-verbo', 'analiza-frases'],
  'idiomas/espanol/gramatica/complemento-directo-indirecto': ['analiza-frases'],
  'idiomas/espanol/gramatica/sinonimos-antonimos': ['fabrica-palabras'],
  'idiomas/espanol/gramatica/prefijos-sufijos': ['fabrica-palabras'],
  'idiomas/espanol/gramatica/sustantivos': ['analiza-frases', 'intruso'],
  'idiomas/espanol/gramatica/adjetivos': ['analiza-frases', 'intruso'],
  'idiomas/espanol/ortografia/acentuacion': ['pon-la-tilde', 'corrige-el-texto'],
  'idiomas/espanol/ortografia/b-y-v': ['que-letra', 'corrige-el-texto'],
  'idiomas/espanol/ortografia/g-y-j': ['que-letra', 'corrige-el-texto'],
  'idiomas/espanol/ortografia/h-ll-y-c-z': ['que-letra', 'corrige-el-texto'],
  'idiomas/espanol/literatura/generos-literarios': ['la-biblioteca', 'mide-el-verso', 'cazafiguras'],
  'idiomas/espanol/literatura/figuras-literarias': ['cazafiguras', 'mide-el-verso'],
  'idiomas/espanol/literatura/la-descripcion': ['detective-textos', 'cazafiguras'],
  'idiomas/espanol/literatura/texto-argumentativo': ['detective-textos'],

  'idiomas/ingles/grammar/past-simple': ['pieza-que-falta', 'verbos-irregulares'],
  'idiomas/ingles/grammar/present-perfect': ['pieza-que-falta', 'verbos-irregulares'],
  'idiomas/ingles/grammar/passive': ['pieza-que-falta', 'verbos-irregulares'],
  'idiomas/ingles/grammar/irregular-verbs': ['verbos-irregulares', 'pieza-que-falta'],
  'idiomas/ingles/grammar/articles': PIEZA, 'idiomas/ingles/grammar/present-simple': PIEZA, 'idiomas/ingles/grammar/modals': PIEZA, 'idiomas/ingles/grammar/conditionals': PIEZA,
  'idiomas/ingles/grammar/can': ['que-ves', 'pieza-que-falta'],
  'idiomas/ingles/grammar/present-continuous': QUE_VES, 'idiomas/ingles/grammar/have-got': QUE_VES,
  'idiomas/ingles/grammar/there-is-there-are': QUE_VES, 'idiomas/ingles/grammar/possessives': QUE_VES,

  'economia/finanzas-personales': ['cuentas-claras', 'spicy'],

  'fisica/fuerzas': ['fuerza-neta', 'balanza', 'newton-accion'],
  'fisica/dinamica': ['newton-accion', 'fuerza-neta'],
  'fisica/maquinas': ['engranajes', 'balanza'],
  'fisica/presion-fluidos': ['flota-o-se-hunde', 'bajo-presion'],
  'fisica/calor-temperatura': ['termometro', 'cambio-estado'],
  'fisica/ondas-luz': ['rayo-de-luz', 'ojo-y-oido'],
  'quimica/atomos-moleculas': ['construye-atomo', 'que-enlace', 'balanza-ecuaciones', 'encuentra-elemento'],
  'quimica/tabla-periodica': ['encuentra-elemento', 'construye-atomo'],
  'quimica/estados-materia': ['cambio-estado', 'bajo-presion', 'termometro'],
  'quimica/mezclas-separacion': ['el-laboratorio', 'prepara-disolucion'],
  'quimica/disoluciones': ['prepara-disolucion', 'el-laboratorio'],
  'quimica/formulacion': ['nombra-compuesto', 'cadena-carbono'],
  'quimica/estequiometria': ['receta-quimica', 'balanza-ecuaciones'],
  'quimica/reacciones-quimicas': ['balanza-ecuaciones', 'receta-quimica'],
  'quimica/enlace-quimico': ['que-enlace', 'construye-atomo'],
  'biologia/celula': ['microscopio'],
  'biologia/cuerpo-humano': ['rayos-x', 'ojo-y-oido', 'brote'],
  'biologia/los-sentidos': ['ojo-y-oido', 'rayos-x'],
  'biologia/seres-vivos': ['clave-dicotomica', 'arbol-vida', 'cadena-alimentaria'],
  'biologia/ecosistemas': ['cadena-alimentaria', 'clave-dicotomica'],
  'biologia/evolucion': ['arbol-vida', 'clave-dicotomica'],
  'biologia/genetica': ['genetica'],
  'biologia/fotosintesis': ['cadena-alimentaria', 'microscopio'],
  'geologia/rocas-minerales': ['ciclo-rocas', 'placas-movimiento'],
  'geologia/placas-tectonicas': ['placas-movimiento', 'ciclo-rocas'],
  'geologia/atmosfera-clima': ['el-tiempo', 'climograma'],
}
