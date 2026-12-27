// Cómo se llaman los botones que solo llevan un signo, para quien navega con un
// lector de pantalla: <button aria-label={tr(BOTON.menos)}>−</button>
// Si junto a otros iguales no se sabe de qué es, se dice: `Protones: Menos`.
// Lo vigila botonesConNombre.test.js.
export const BOTON = {
  menos: { es: 'Menos', en: 'Less', ca: 'Menys' },
  mas: { es: 'Más', en: 'More', ca: 'Més' },
  borrar: { es: 'Borrar', en: 'Delete', ca: 'Esborrar' },
  cerrar: { es: 'Cerrar', en: 'Close', ca: 'Tancar' },
  quitar: { es: 'Quitar', en: 'Remove', ca: 'Treure' },
  anterior: { es: 'Anterior', en: 'Previous', ca: 'Anterior' },
  siguiente: { es: 'Siguiente', en: 'Next', ca: 'Següent' },
  comprobar: { es: 'Comprobar', en: 'Check', ca: 'Comprovar' },
}
