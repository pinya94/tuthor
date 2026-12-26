// El tema y el nivel de los exámenes que sirven para varios temas (línea del
// tiempo, fechas, portadas, países…) van en la dirección de la página:
//
//   /examen/linea-temporal?tema=roma&nivel=eso
//
// Hasta dic-2026 viajaban en location.state, que no se copia con la dirección:
// «Enviar a mi clase», el QR y la barra del navegador mandaban a los alumnos el
// examen general (pasaba en 31 de los 33 de Historia).
//
// Cada página los lee con temaPedido(), de topicCatalog.js.

// La ruta con su tema y su nivel detrás, si los hay
export function conTema(ruta, tema, nivel) {
  const q = new URLSearchParams()
  if (tema) q.set('tema', tema)
  if (nivel) q.set('nivel', nivel)
  const texto = q.toString()
  return texto ? `${ruta}?${texto}` : ruta
}

// De la dirección abierta, solo lo que dice qué examen es: a la clase no se le
// manda el código de un reto ni de dónde venía la visita
export function soloTema(search) {
  const p = new URLSearchParams(search)
  return conTema('', p.get('tema'), p.get('nivel'))
}
