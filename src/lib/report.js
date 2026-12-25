import { promedioAlumno, hayNota } from './grades'
import { diaISO } from './attendance'

// El boletín para familias: junta Notas + Asistencia + Observaciones de UN
// alumno en UN periodo, en un solo objeto listo para pintar. No toca
// Firestore —recibe los datos ya leídos por las pantallas que los gestionan
// (Notas, Asistencia, Observaciones) y solo los combina— para no triplicar
// aquí las reglas de qué cuenta como "sin nota" o "sin pasar" que ya viven en
// grades.js y attendance.js.

const millisDe = fecha => fecha?.toMillis?.() ?? fecha?.getTime?.() ?? 0

// El curso empieza en septiembre. Antes de agosto, el curso "actual" es el
// que empezó el año pasado — es la única regla que hace falta para saber en
// qué mitad del calendario está cualquier fecha del curso.
function anoInicioCurso(fecha = new Date()) {
  return fecha.getMonth() >= 7 ? fecha.getFullYear() : fecha.getFullYear() - 1
}

// Fechas APROXIMADAS a propósito: la Semana Santa mueve el corte entre el 2º
// y el 3er trimestre unas semanas cada año, y varía por comunidad. Un día de
// más o de menos en el borde no reclasifica nada real: en esos días no hay
// clase, así que no hay notas ni asistencia que filtrar mal. El selector de
// fechas manual (en BoletinFamilias.jsx) es la vía para un rango exacto.
export function trimestresDelCurso(fecha = new Date()) {
  const a = anoInicioCurso(fecha)
  return [
    { id: '1', label: { es: '1er trimestre', en: 'Term 1', ca: '1r trimestre' }, desde: `${a}-09-01`, hasta: `${a}-12-22` },
    { id: '2', label: { es: '2º trimestre', en: 'Term 2', ca: '2n trimestre' }, desde: `${a + 1}-01-08`, hasta: `${a + 1}-03-31` },
    { id: '3', label: { es: '3er trimestre', en: 'Term 3', ca: '3r trimestre' }, desde: `${a + 1}-04-01`, hasta: `${a + 1}-06-22` },
    { id: 'curso', label: { es: 'Curso completo', en: 'Full year', ca: 'Curs complet' }, desde: `${a}-09-01`, hasta: `${a + 1}-07-31` },
  ]
}

// A qué trimestre pertenece una fecha: para preseleccionar un valor razonable
// al crear una columna de notas (ver Notas.jsx, el profesor puede cambiarlo) y
// para el boletín, con lo que no lleva trimestre puesto. Las vacaciones son del
// trimestre que acaba de terminar: quien apunta algo el 27 de diciembre está
// cerrando el primero, no empezando el segundo.
export function trimestreDe(fecha = new Date()) {
  const [, t2, t3] = trimestresDelCurso(fecha)
  const iso = diaISO(fecha)
  return iso < t2.desde ? '1' : iso < t3.desde ? '2' : '3'
}

// Asistencia de UN alumno dentro de un mapa de días ya filtrado por rango
// (getAttendanceRange). "Presente" no está en el mapa —ver attendance.js—,
// así que se deriva: los días registrados que no son ninguna falta.
function resumenAsistenciaAlumno(dias, uid) {
  const diasIds = Object.keys(dias)
  let ausente = 0, retraso = 0, justificada = 0
  for (const id of diasIds) {
    const estado = dias[id]?.[uid]
    if (estado === 'ausente') ausente++
    else if (estado === 'retraso') retraso++
    else if (estado === 'justificada') justificada++
  }
  const total = diasIds.length
  const presente = total - ausente - retraso - justificada
  return {
    total, presente, ausente, retraso, justificada,
    // % de asistencia: los retrasos y las justificadas cuentan como que SÍ
    // vino, que es lo que le importa a una familia leyendo el boletín.
    porcentaje: total === 0 ? null : Math.round(((presente + retraso + justificada) / total) * 100),
  }
}

// Junta todo. Recibe las listas/mapas TAL COMO las devuelven ya
// getGradeColumns / getAttendanceRange / getClassObservations — nada de esto
// hace su propia llamada a Firestore.
//
// `periodoId` es el botón elegido ('1' | '2' | '3' | 'curso'), o null si el
// profesor ha puesto las fechas a mano:
//   · un trimestre trae las columnas de ESE trimestre, el que el profesor les
//     puso. Antes se miraba el día en que se creó la columna, y las notas de
//     diciembre apuntadas en enero no salían en el boletín del primero;
//   · lo que no lleva trimestre (columnas sin clasificar, observaciones) va por
//     su fecha, con la misma regla que el resto de la web (trimestreDe);
//   · con fechas a mano manda la fecha, que es lo que ha pedido.
//
// Las observaciones PRIVADAS no salen nunca: esta hoja va a casa. Se cuentan
// aparte para poder decirle al profesor, en pantalla, cuántas se quedan fuera.
export function generarBoletin({ uid, columnas, dias, observaciones, desde, hasta, periodoId = null }) {
  const ini = new Date(`${desde}T00:00:00`).getTime()
  const fin = new Date(`${hasta}T23:59:59`).getTime()
  const curso = anoInicioCurso(new Date(ini))
  const esDelPeriodo = (createdAt, trimestre) => {
    const ms = millisDe(createdAt) || Date.now() // recién escrito: aún no tiene la fecha del servidor
    if (!periodoId) return ms >= ini && ms <= fin
    const fecha = new Date(ms)
    return anoInicioCurso(fecha) === curso && (periodoId === 'curso' || (trimestre || trimestreDe(fecha)) === periodoId)
  }

  const columnasDelPeriodo = columnas.filter(c => esDelPeriodo(c.createdAt, c.trimestre))
  const suyas = observaciones.filter(o => o.uid === uid && esDelPeriodo(o.createdAt))

  return {
    periodo: { desde, hasta },
    notas: {
      lista: columnasDelPeriodo.filter(c => hayNota(c.values?.[uid])).map(c => ({ nombre: c.name, nota: c.values[uid] })),
      media: promedioAlumno(columnasDelPeriodo, uid),
    },
    asistencia: resumenAsistenciaAlumno(dias, uid),
    observaciones: suyas.filter(o => o.visibleParaAlumno === true).sort((a, b) => millisDe(b.createdAt) - millisDe(a.createdAt)),
    privadas: suyas.filter(o => o.visibleParaAlumno !== true).length,
  }
}
