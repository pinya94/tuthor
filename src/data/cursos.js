// Los tres cursos de las páginas de entrada (/juegos/<curso>): nombre, edades y
// título. Van aparte de sus textos (landingsCurso.js, 95 KB) porque los usan
// App, el menú y las portadas, y eso se baja en todas las visitas.
export const CURSOS = {
  primaria: {
    nombre: { es: 'Primaria', en: 'Primary school', ca: 'Primària' },
    edades: '6-12',
    titulo: { es: 'Juegos educativos para Primaria', en: 'Educational games for primary school', ca: 'Jocs educatius per a Primària' },
  },
  eso: {
    nombre: { es: 'ESO', en: 'Secondary school', ca: 'ESO' },
    edades: '12-16',
    titulo: { es: 'Juegos educativos para la ESO', en: 'Educational games for secondary school', ca: "Jocs educatius per a l'ESO" },
  },
  bachillerato: {
    nombre: { es: 'Bachillerato', en: 'Sixth form', ca: 'Batxillerat' },
    edades: '16-18',
    titulo: { es: 'Juegos y exámenes para Bachillerato', en: 'Games and quizzes for sixth form', ca: 'Jocs i exàmens per a Batxillerat' },
  },
}
