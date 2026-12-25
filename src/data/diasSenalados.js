// Días señalados con una clase preparada: una página con el juego, lo que se
// imprime y la sesión organizada. De esta lista salen la tarjeta de /recursos, la
// del tema de estudio y la de la ficha del juego (todo el año), el buscador de la
// portada y el aviso del panel del profesor, que se enseña solo de `desde` a `dia`.
//
// Día nuevo = entrada aquí + su página (App.jsx, STATIC_META y sitemap) + su
// dibujo en scripts/gen-og.mjs, que hace public/dias/<id>.webp (las tarjetas) y
// public/og/<id>.jpg (al compartir). Lo comprueba cientificas.test.js.
const T = (es, en, ca) => ({ es, en, ca })

export const DIAS_SENALADOS = [
  {
    id: 'cientificas',
    path: '/recursos/cientificas',
    juego: '/juegos/quien-es-quien/cientificas',
    tema: 'historia/ciencia', // la página de estudio donde se ofrece
    desde: '01-20', dia: '02-11', // mes-día, cada año
    emoji: '🔬',
    fecha: T('11 de febrero', '11 February', '11 de febrer'),
    titulo: T('Mujeres científicas', 'Women in science', 'Dones científiques'),
    texto: T(
      'Un juego de 24 científicas para la pizarra, con cartas para recortar, dibujos para colorear, una ficha y la clase de 50 minutos organizada.',
      'A game with 24 women scientists for the board, plus cards to cut out, colouring pages, a worksheet and a 50-minute lesson plan.',
      'Un joc de 24 científiques per a la pissarra, amb cartes per retallar, dibuixos per pintar, una fitxa i la classe de 50 minuts organitzada.'),
    // Con qué otras palabras se busca
    buscar: 'mujer niña ciencia día women girls scientist dona nena dia 11f stem marie curie ada lovelace hipatia hypatia rosalind franklin jane goodall margarita salas katherine johnson hedy lamarr',
  },
]

// El día que toca avisar hoy, o null
export function diaQueSeAcerca(hoy = new Date()) {
  const dos = n => String(n).padStart(2, '0')
  const h = `${dos(hoy.getMonth() + 1)}-${dos(hoy.getDate())}`
  return DIAS_SENALADOS.find(d => h >= d.desde && h <= d.dia) ?? null
}
