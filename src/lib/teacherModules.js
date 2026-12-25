// Los módulos del aula del profesor.
//
// La idea: un profesor usa dos o tres cosas de estas, no las seis. Un panel
// que se lo enseña todo a la vez es un panel que no se usa. Así que cada clase
// guarda qué módulos quiere ver (classes/{id}.modules) y el resto ni aparece
// en la barra de pestañas.
//
// Este fichero es la fuente única: de aquí salen las pestañas, la pantalla de
// ajustes y los valores por defecto de una clase recién creada. Añadir un
// módulo = una entrada aquí + su caso en ProfesorClase.jsx. Si falta el caso,
// el test de invariantes lo dice.
//
// `nucleo: true` marca lo que no se puede apagar: sin alumnos ni tareas la
// clase no es nada, y esconderlos solo serviría para que alguien se quedara
// sin saber dónde estaba su propio trabajo.

export const TEACHER_MODULES = {
  aula: {
    emoji: '💺', nucleo: false, porDefecto: true,
    label: { es: 'Aula', en: 'Classroom', ca: 'Aula' },
    desc: {
      es: 'El plano de la clase con los pupitres: colocas a cada alumno en su sitio, sacas a uno al azar y abres sus resultados tocando su mesa.',
      en: 'The classroom floor plan: seat each student, pick one at random and open their results by tapping their desk.',
      ca: "El plànol de la classe amb els pupitres: col·loques cada alumne al seu lloc, en treus un a l'atzar i obres els seus resultats tocant la seva taula.",
    },
  },
  agenda: {
    emoji: '📅', nucleo: false, porDefecto: false,
    label: { es: 'Agenda', en: 'Calendar', ca: 'Agenda' },
    desc: {
      es: 'El mes de un vistazo: apuntas lo tuyo (un examen, una excursión, una reunión) y salen solas las tareas con fecha de entrega y los días con faltas.',
      en: 'The month at a glance: jot down your own (a test, a trip, a meeting) and the tasks with a due date and the days with absences show up on their own.',
      ca: "El mes d'un cop d'ull: hi apuntes el teu (un examen, una excursió, una reunió) i hi surten soles les tasques amb data de lliurament i els dies amb faltes.",
    },
  },
  notas: {
    emoji: '📝', nucleo: false, porDefecto: false,
    label: { es: 'Notas', en: 'Grades', ca: 'Notes' },
    desc: {
      es: 'Un cuaderno de notas por columnas: cada columna es una evaluación, con la nota de cada alumno del 0 al 10 y las medias calculadas solas.',
      en: 'A gradebook by columns: each column is an assessment, with each student’s 0-10 grade and the averages worked out for you.',
      ca: 'Un quadern de notes per columnes: cada columna és una avaluació, amb la nota de cada alumne i les mitjanes calculades soles.',
    },
  },
  asistencia: {
    emoji: '✅', nucleo: false, porDefecto: false,
    label: { es: 'Asistencia', en: 'Attendance', ca: 'Assistència' },
    desc: {
      es: 'Pasar lista de un toque por alumno, con el recuento de faltas y retrasos del mes. Solo se guardan las faltas, no las asistencias.',
      en: 'Take the register with one tap per student, with the month’s absences and lates. Only absences are stored, not attendances.',
      ca: "Passar llista amb un toc per alumne, amb el recompte de faltes i retards del mes. Només es desen les faltes.",
    },
  },
  observaciones: {
    emoji: '📓', nucleo: false, porDefecto: false,
    label: { es: 'Observaciones', en: 'Notes', ca: 'Observacions' },
    desc: {
      es: 'El cuaderno del profesor: anotaciones fechadas por alumno, marcadas como positivas, neutras o negativas. Solo las ves tú, salvo las que decidas compartir.',
      en: 'The teacher’s notebook: dated notes per student, tagged positive, neutral or negative. Only you see them, except the ones you choose to share.',
      ca: 'El quadern del professor: anotacions datades per alumne, marcades com a positives, neutres o negatives. Només les veus tu, tret de les que decideixis compartir.',
    },
  },
  boletin: {
    emoji: '📄', nucleo: false, porDefecto: false,
    label: { es: 'Boletín', en: 'Report', ca: 'Butlletí' },
    desc: {
      es: 'Un informe por alumno y trimestre listo para imprimir o guardar en PDF: junta las notas, la asistencia y las observaciones que hayas compartido en una sola página para la familia.',
      en: 'A per-student, per-term report ready to print or save as a PDF: grades, attendance and the notes you have shared, together on one page for the family.',
      ca: 'Un informe per alumne i trimestre llest per imprimir o desar en PDF: notes, assistència i les observacions que hagis compartit en una sola pàgina per a la família.',
    },
  },
  deberes: {
    emoji: '📚', nucleo: true, porDefecto: true,
    // «Actividades»: todo lo que se manda a la clase en un solo sitio (el id
    // sigue siendo 'deberes' para no tocar las clases ya guardadas)
    label: { es: 'Actividades', en: 'Activities', ca: 'Activitats' },
    desc: {
      es: 'Todo lo que mandas a la clase en un solo sitio: jugar en directo en la pizarra, juegos y tests para casa (con o sin cuenta), exámenes tuyos y tareas de fuera.',
      en: 'Everything you send to the class in one place: live games on the board, games and quizzes for home (with or without accounts), your own exams and outside tasks.',
      ca: 'Tot el que envies a la classe en un sol lloc: jugar en directe a la pissarra, jocs i tests per a casa (amb compte o sense), exàmens teus i tasques de fora.',
    },
  },
  alumnos: {
    emoji: '📊', nucleo: true, porDefecto: true,
    label: { es: 'Alumnos', en: 'Students', ca: 'Alumnes' },
    desc: {
      es: 'La lista con monedas, racha, tiempo y exámenes de cada uno, y el desglose materia a materia al abrir a un alumno.',
      en: 'The list with each student\u2019s coins, streak, time and exams, plus a subject-by-subject breakdown when you open one.',
      ca: 'La llista amb monedes, ratxa, temps i exàmens de cadascú, i el desglossament matèria a matèria en obrir un alumne.',
    },
  },
}

export const MODULE_IDS = Object.keys(TEACHER_MODULES)

// Los módulos por defecto de una clase que todavía no ha tocado los ajustes.
// Nunca se escriben al crearla: una clase sin `modules` se lee así, y solo
// pasa a tener el campo cuando el profesor cambia algo. Así una clase antigua
// se comporta como una nueva sin migrar nada.
export const MODULOS_POR_DEFECTO = Object.fromEntries(
  MODULE_IDS.map(id => [id, TEACHER_MODULES[id].porDefecto]),
)

export function moduleEnabled(clase, id) {
  if (!TEACHER_MODULES[id]) return false
  if (TEACHER_MODULES[id].nucleo) return true
  return clase?.modules?.[id] ?? TEACHER_MODULES[id].porDefecto
}

// Los ids activos, SIEMPRE en el orden de TEACHER_MODULES: el orden de las
// pestañas no puede depender de en qué orden los fue activando el profesor.
export function enabledModuleIds(clase) {
  return MODULE_IDS.filter(id => moduleEnabled(clase, id))
}
