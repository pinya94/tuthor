// Para comparar lo que se escribe con el teclado: sin tildes, mayúsculas,
// apóstrofos, puntos ni guiones. «sud africa» vale por «Sud-àfrica»
export const llano = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[’'`´.]/g, '').replace(/[-\s]+/g, ' ').trim()
