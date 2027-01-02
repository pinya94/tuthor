// La vuelta de las vacaciones de Navidad: unos días en los que lo que más pega
// en clase es repasar el primer trimestre. Del 2 al 24 de enero, cada año.
export const esVueltaDeNavidad = (d = new Date()) => d.getMonth() === 0 && d.getDate() >= 2 && d.getDate() <= 24

// Juegos de temporada (`temporada` en data/constants.js): en sus fechas compiten
// con los demás; el resto del año siguen en el catálogo, pero al final, y no
// salen como juego del día. Navidad: de diciembre a Reyes.
const TEMPORADAS = { navidad: d => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6) }
export const fueraDeTemporada = (juego, d = new Date()) => !!juego.temporada && !TEMPORADAS[juego.temporada](d)
// La misma lista, con lo que ahora no toca al final
export const porTemporada = (lista, d) => [...lista].sort((a, b) => fueraDeTemporada(a, d) - fueraDeTemporada(b, d))
