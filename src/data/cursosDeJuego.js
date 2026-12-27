// En qué cursos está cada juego. Es lo que dicen las páginas por curso
// (landingsCurso.js), pero sin sus textos, que son 95 KB: esto se baja con
// cada juego. Que coincidan lo comprueba landingsCurso.test.js.
const LISTAS = {
  primaria: `tablas-multiplicar reloj-horas el-cambio rebajas bloques-primos reparte-pastel construye-figura redondeo numeros-romanos
    escalera-unidades cuanto-cabe menor-a-mayor salta-recta acercate numpath lee-el-grafico estadistico-expres taller-congelado
    pon-la-tilde que-letra fabrica-palabras monta-el-verbo coma-a-coma detective-textos corrige-el-texto analiza-frases mide-el-verso
    intruso que-ves ordena-frase maquina-loca verbos-irregulares pieza-que-falta dilo-en-ingles rayos-x ojo-y-oido clave-dicotomica
    ciclo-rocas cadena-energia termometro lee-la-etiqueta cadena-alimentaria flota-o-se-hunde el-laboratorio cambio-estado
    circuito-cerrado rayo-de-luz balanza fuerza-neta orbita el-tiempo climograma linea-temporal epocas-historicas geomapa georush
    mas-lejos coordenadas piramide-poblacion mas-o-menos europa-27 quien-decide rios-montanas que-hora-es continentes-oceanos
    puzle-mapa senal-a-senal pentagrama-path compas-completo la-orquesta toca-con-la-orquesta escalas-acordes quien-desafina`,
  eso: `balanza-algebraica cruce-rectas caza-la-raiz funciones-grafica rebajas la-fiesta bloques-primos angulo-recto cuanto-cabe
    construye-figura escala-universo sigue-serie trayectoria portero salta-recta reparte-pastel estadistico-expres lee-el-grafico
    acercate numpath taller-congelado analiza-frases mide-el-verso cazafiguras la-biblioteca pon-la-tilde que-letra fabrica-palabras
    monta-el-verbo coma-a-coma detective-textos corrige-el-texto intruso pieza-que-falta verbos-irregulares el-mensajero ordena-frase
    dilo-en-ingles maquina-loca fuerza-neta balanza newton-accion lee-el-movimiento flota-o-se-hunde cadena-energia termometro
    engranajes circuito-cerrado rayo-de-luz cambio-estado el-laboratorio nombra-compuesto medidor-ph prepara-disolucion que-enlace
    bajo-presion construye-atomo encuentra-elemento balanza-ecuaciones receta-quimica cadena-carbono microscopio genetica arbol-vida
    brote clave-dicotomica ciclo-rocas placas-movimiento rayos-x ojo-y-oido lee-la-etiqueta cadena-alimentaria el-tiempo orbita
    reaccion linea-temporal tuthor-time quien-es-quien por-que-paso codice-robado epocas-historicas portadas que-estilo la-galeria
    geomapa georush mas-lejos rios-montanas coordenadas climograma piramide-poblacion mas-o-menos europa-27 quien-decide que-hora-es
    continentes-oceanos puzle-mapa pentagrama-path compas-completo la-orquesta toca-con-la-orquesta escalas-acordes quien-desafina
    oferta-demanda punto-muerto cuentas-claras spicy ojo-al-mensaje`,
  bachillerato: `funciones-grafica trayectoria portero balanza-algebraica cruce-rectas caza-la-raiz lee-el-grafico estadistico-expres tabla-verdad
    analiza-frases mide-el-verso cazafiguras la-biblioteca corrige-el-texto linea-temporal epocas-historicas por-que-paso tuthor-time
    portadas quien-es-quien que-estilo la-galeria quien-lo-penso lee-el-movimiento fuerza-neta newton-accion nombra-compuesto
    balanza-ecuaciones bajo-presion construye-atomo encuentra-elemento medidor-ph prepara-disolucion que-enlace receta-quimica
    cadena-carbono pieza-que-falta verbos-irregulares el-mensajero ordena-frase microscopio genetica brote cadena-alimentaria
    el-tiempo climograma oferta-demanda punto-muerto cuentas-claras spicy`,
}
const DE = Object.fromEntries(Object.entries(LISTAS).map(([c, l]) => [c, new Set(l.split(/\s+/))]))

export const cursosDe = slug => Object.keys(DE).filter(c => DE[c].has(slug))
