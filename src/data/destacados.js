// Portada tipo plataforma de juegos (nov-2026): lo primero que se ve son
// los juegos. El destacado del mes y el orden de «los más jugados» salen de
// DATOS, no de gustos: GA4 → Páginas y pantallas, últimos 28 días, juegos
// ordenados por usuarios × tiempo de interacción (el tiempo topado a 10 min
// para que una sola clase muy larga no lo decida todo).
//
// EL DESTACADO TIENE QUE PODER JUGARLO CUALQUIERA (decisión del usuario,
// 20-nov-2026): es lo primero que ve alguien que no sabe nada de Tuthor, así
// que no vale un juego de nivel avanzado (formulación química, dinámica…)
// aunque sea el más jugado. Se elige el más jugado de PARA_TODOS: juegos que
// se entienden sin saber del tema, con reglas que caben en una frase.
//
// CÓMO ACTUALIZARLO (una vez al mes): mirar ese informe, poner como DESTACADO
// el primero que esté en PARA_TODOS (si repite del mes anterior, mejor el
// siguiente) y reordenar MAS_JUGADOS. Son slugs de ruta (/juegos/<slug>); un
// test comprueba que existen y que el destacado está en PARA_TODOS.

export const PARA_TODOS = [
  'portadas', // titular de periódico: ¿pasó de verdad o es falso?
  'clave-dicotomica', // miras el ser vivo y contestas sí/no hasta su grupo
  'escalera-unidades', // km, m, cm: subir o bajar escalones
  'corrige-el-texto', // caza las faltas
  'senal-a-senal', // señales de tráfico
  'europa-27', 'coordenadas', 'geomapa', 'numpath', 'que-estilo', 'epocas-historicas',
  'taller-congelado', // escape room de Navidad con nivel de Primaria
  'maquina-loca', // lees la orden en inglés y la haces en la máquina; empieza por «press the red button»
]

// Foto del 22-oct al 18-nov 2026: Nombra el Compuesto 29 jugadores y 6 min
// de media, Fuerza Neta 18 y 8,4 min, Clave Dicotómica 11 y 7,3 min… El
// primero de PARA_TODOS es Clave Dicotómica.
// 20-nov: el usuario eligió Portadas («me parece un super juego»), por encima
// de los datos: es para todos y se entiende al momento.
// 9-dic: para diciembre, el escape room de Navidad (decisión del usuario).
// 2-ene-2027: el último juego nuevo, La Máquina Loca (decisión del usuario).
// `texto` (opcional) sustituye al subtítulo del catálogo en la tarjeta. Si el
// destacado no existe en un idioma, la tarjeta cae al más jugado (JuegoDestacado).
export const DESTACADO = {
  mes: '2027-01',
  slug: 'maquina-loca',
  motivo: { es: 'Nuevo', en: 'New', ca: 'Nou' },
  texto: {
    es: 'Lee la orden en inglés y cúmplela: pulsa, gira, sube la palanca… Empieza muy fácil. Se juega solo, en pareja o con toda la clase.',
    en: 'Read the order and carry it out: press, turn, pull the lever… It starts very easy. Play solo, in pairs or with the whole class.',
    ca: 'Llegeix l’ordre en anglès i compleix-la: prem, gira, puja la palanca… Comença molt fàcil. S’hi juga sol, en parella o amb tota la classe.',
  },
}

// 10-dic-2026: «Los más jugados» ya sale de los datos (lib/masJugados.js,
// últimos 14 días). Esta lista es solo el RESPALDO: HTML prerenderizado, sin
// red y juegos sin partidas en esos días. No hace falta mantenerla al día.
export const MAS_JUGADOS = [
  'nombra-compuesto', 'fuerza-neta', 'clave-dicotomica', 'corrige-el-texto', 'escalera-unidades',
  'bajo-presion', 'placas-movimiento', 'el-laboratorio', 'spicy', 'climograma', 'mide-el-verso',
  'verbos-irregulares', 'numpath', 'coordenadas', 'europa-27', 'cambio-estado', 'senal-a-senal',
  'geomapa', 'balanza-algebraica', 'que-estilo', 'analiza-frases', 'portero', 'medidor-ph',
  'compas-completo', 'rios-montanas', 'lee-la-etiqueta', 'detective-textos', 'epocas-historicas',
]
