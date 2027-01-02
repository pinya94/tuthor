// Registro de cambios hechos a un juego porque se abandonaba a medias: qué
// pasaba, qué se cambió y qué cifras tenía antes. /admin lo compara con lo que
// pasa desde entonces (components/admin/CambiosJuegos.jsx), para decidir con
// datos si el cambio sirvió o si hay que replantear el juego o quitarlo.
//
// Al tocar un juego por este motivo, añadir aquí su entrada en el mismo cambio:
//   slug     la ruta del juego (/juegos/{slug}), como en `entradas` de las estadísticas
//   fecha    día de publicación (AAAA-MM-DD); se compara desde el día SIGUIENTE
//   antes    partidas empezadas y terminadas en `periodo`
//   sinBoton antes no existía «Terminar partida»: las que se cortan con él no
//            cuentan como mejora, porque antes habrían sido abandonos
//   siFalla  qué hacer si no mejora
export const CAMBIOS = [
  {
    slug: 'cambio-estado', fecha: '2026-12-19', periodo: '10–17 dic 2026', sinBoton: true,
    antes: { empezadas: 27, terminadas: 7 },
    problema: 'Cada acierto daba +3 s sin tope: quien acertaba siempre no terminaba nunca. No había botón para terminar.',
    cambio: '60 s con 30 s extra como máximo, botón «Terminar partida» y reloj parado al corregir un fallo.',
    siFalla: 'La causa no era el reloj: mirar si cansa repetir la misma pregunta de tres botones.',
  },
  {
    slug: 'corrige-el-texto', fecha: '2026-12-19', periodo: '10–17 dic 2026',
    antes: { empezadas: 19, terminadas: 5 },
    problema: 'Tres textos (unas 500 palabras) por partida y empezaba en nivel medio. Además, en móviles pequeños el aviso de cookies tapaba «Comprobar».',
    cambio: 'Dos textos, empieza en fácil y el aviso de cookies ya no tapa el botón. Los puntos se ajustan para que los récords sigan valiendo.',
    siFalla: 'Leer tanto no es de juego rápido: dejarlo solo como examen y ejercicio de clase.',
  },
  {
    slug: 'prepara-disolucion', fecha: '2026-12-19', periodo: '10–17 dic 2026',
    antes: { empezadas: 13, terminadas: 3 },
    problema: 'En fácil podía empezar por un cálculo que hay que teclear, sin ninguna ayuda.',
    cambio: 'En fácil: soluto o disolvente, ordenar vasos, otra de soluto o disolvente y el primer cálculo con la fórmula a la vista.',
    siFalla: 'Es el más parecido a un ejercicio: cambiar el cálculo por preparar el vaso a mano, o dejarlo solo como examen.',
  },
  {
    slug: 'tabla-verdad', fecha: '2026-12-19', periodo: '10–17 dic 2026',
    antes: { empezadas: 22, terminadas: 8 },
    problema: 'Podía empezar pidiendo pasar una frase a símbolos (¬, ∧, →) que nadie había explicado.',
    cambio: 'En fácil empieza con tablas sencillas, con una línea que dice qué significa cada símbolo; las frases llegan después.',
    siFalla: 'Tema de Bachillerato muy concreto: valorar dejarlo como examen y practicar desde su tema.',
  },
  {
    slug: 'europa-27', fecha: '2026-12-19', periodo: '10–17 dic 2026',
    antes: { empezadas: 19, terminadas: 7 },
    problema: 'En fácil salían 24 países al azar: podía tocar Eslovenia o Letonia de primeras en un mapa pequeño.',
    cambio: 'En fácil empieza por los grandes y conocidos; con tres aciertos entran los medianos y con seis, todos.',
    siFalla: 'Probar el mapa ampliado por zonas; si tampoco, juntarlo con los otros juegos de mapas.',
  },
  {
    slug: 'rios-montanas', fecha: '2027-01-02', periodo: '10 dic 2026 – 2 ene 2027',
    antes: { empezadas: 11, terminadas: 1 },
    problema: 'Tres mapas seguidos (unas 30 preguntas en fácil y 50 en difícil) y 3,5 s de espera obligada tras cada una: no se acababa nunca.',
    cambio: 'Parada al acabar cada mapa, para seguir o terminar ahí: cuenta como terminada quien recorre al menos uno. El acierto pasa solo y el fallo espera a que lo leas, con el reloj parado.',
    siFalla: 'Diez preguntas por mapa ya es lo que dura cualquier otro: juntarlo con los otros juegos de mapas.',
  },
]

// Con menos partidas, el porcentaje baila demasiado para decidir nada.
export const MINIMO = 40

// Lo que ha pasado desde el cambio. porDia: [{ dia, datos }] de _estadisticas;
// idsDe(slug): los gameId de esa página.
export function desdeElCambio(c, porDia, idsDe) {
  const t = { empezadas: 0, terminadas: 0, salidas: 0 }
  for (const { dia, datos } of porDia) {
    if (dia <= c.fecha || !datos?.entradas) continue
    t.empezadas += datos.entradas[c.slug]?.empezadas ?? 0
    for (const id of idsDe(c.slug)) {
      t.terminadas += datos.juegos?.[id]?.partidas ?? 0
      t.salidas += datos.juegos?.[id]?.salidas ?? 0
    }
  }
  return t
}

export const porcentaje = (n, total) => (total ? Math.min(100, Math.round((n / total) * 100)) : 0)

// 'esperando' | 'funciona' | 'mejora' | 'replantear'
export function veredicto(c, ahora) {
  if (ahora.empezadas < MINIMO) return 'esperando'
  const pct = porcentaje(ahora.terminadas - (c.sinBoton ? ahora.salidas : 0), ahora.empezadas)
  if (pct >= 50) return 'funciona'
  return pct >= porcentaje(c.antes.terminadas, c.antes.empezadas) + 15 ? 'mejora' : 'replantear'
}
