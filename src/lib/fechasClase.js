// La vuelta de las vacaciones de Navidad: unos días en los que lo que más pega
// en clase es repasar el primer trimestre. Del 2 al 24 de enero, cada año.
export const esVueltaDeNavidad = (d = new Date()) => d.getMonth() === 0 && d.getDate() >= 2 && d.getDate() <= 24
