import { useState } from 'react'
import ArteCabecera from '../components/ArteCabecera'
import TarjetaPractica from '../components/TarjetaPractica'
import { Navigate, useParams, useLocation, Link } from 'react-router-dom'
import { MODOS, GRADOS } from '../lib/mathEngine'
import { topicFormats, formatLevels, defaultLevel, hasTopics } from '../lib/topicCatalog'
import { useLang } from '../context/LangContext'

export default function MatematicasTema() {  const location = useLocation()
  const { lang, localPath } = useLang()
  const { modo: modoId } = useParams()
  const modo = MODOS[modoId]
  const [nivel, setNivel] = useState(
    location.state?.nivel || defaultLevel('matematicas', modoId) || 'primaria'
  )
  const en = lang === 'en'
  const ca = lang === 'ca'

  if (!modo) return <Navigate to={localPath('/estudiar/matematicas')} replace />

  const grado = GRADOS[nivel]

  // Qué formatos y niveles existen sale del catálogo único
  // (src/lib/topicCatalog.js), el mismo que usa el profesor al asignar tareas:
  // aquí solo se decide CÓMO se ve cada tarjeta. 'funciones' no es un tema del
  // catálogo (no es una operación con niveles): tiene su rama propia abajo.
  const enCatalogo = hasTopics('matematicas') && modoId !== 'funciones'
  const nivelesDisponibles = enCatalogo
    ? (formatLevels('matematicas', modoId, 'acercate') || [])
    : Object.keys(GRADOS)
  const formatosDisponibles = new Set(
    enCatalogo ? topicFormats('matematicas', modoId).map(f => f.id) : []
  )
  const disponible = id => !enCatalogo || formatosDisponibles.has(id)

  const juegos = [
    {
      id: 'examen-practica',
      titulo: modoId === 'funciones' ? (ca ? 'Trajectòria' : en ? 'Trajectory' : 'Trayectoria') : (ca ? 'Examen de pràctica' : en ? 'Practice exam' : 'Examen de práctica'),
      descripcion: ca ? '10 operacions directes. Escriu el resultat exacte i descobreix la teva nota al final.' : en ? '10 direct operations. Write the exact answer and see your grade.' : '10 operaciones directas. Escribe el resultado exacto y descubre tu nota al final.',
      emoji: '📝',
      detalles: [ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas', ca ? 'Resposta exacta' : en ? 'Exact answer' : 'Respuesta exacta', ca ? 'Nota final' : en ? 'Final grade' : 'Nota final'],
      to: localPath(`/estudiar/matematicas/${modoId}/examen`), state: { nivel },
    },
    ...(modoId === 'funciones' ? [{
      id: 'funciones-mc',
      titulo: ca ? 'Examen de teoria' : en ? 'Theory exam' : 'Examen de teoría',
      descripcion: ca ? '10 preguntes d\'opció múltiple sobre funcions lineals, pendents, eixos i gràfiques. Amb explicació després de cada resposta.' : en ? '10 multiple-choice questions on linear functions, slopes, axes and graphs. With explanation after each answer.' : '10 preguntas de opción múltiple sobre funciones lineales, pendientes, ejes y gráficas. Con explicación tras cada respuesta.',
      emoji: '📈',
      detalles: [ca ? '10 preguntes' : en ? '10 questions' : '10 preguntas', ca ? 'Opció múltiple' : en ? 'Multiple choice' : 'Opción múltiple', ca ? 'Explicació inclosa' : en ? 'Explanation included' : 'Explicación incluida'],
      to: localPath('/examen/funciones'),
    }] : [{
      id: 'acercate',
      titulo: ca ? 'Apropa\'t al nombre' : en ? 'Target Number' : 'Acércate al número',
      descripcion: ca ? '10 puzzles: combina els nombres amb les operacions permeses fins arribar a l\'objectiu. S\'aprova amb 5 o més encerts.' : en ? '10 puzzles: combine numbers with allowed operations to reach the target. Pass with 5 or more correct.' : '10 puzzles: combina los números con las operaciones permitidas hasta llegar al objetivo. Se aprueba con 5 o más acertados.',
      emoji: '🎯',
      detalles: ['10 puzzles', ca ? 'Aproves amb 5+' : en ? 'Pass with 5+' : 'Apruebas con 5+', `${grado.tiempo}s ${ca ? 'per puzzle' : en ? 'per puzzle' : 'por puzzle'}`],
      to: localPath(`/estudiar/matematicas/${modoId}/jugar`), state: { nivel, modoExamen: true },
    },
    {
      id: 'numpath',
      titulo: 'NumPath',
      descripcion: ca ? '10 taulers: navega fins a les metes amb la puntuació exacta usant les operacions permeses. S\'aprova amb 5 o més.' : en ? '10 grids: navigate to goals with the exact score using the allowed operations. Pass with 5 or more.' : '10 tableros: navega hasta las metas con la puntuación exacta usando las operaciones permitidas. Se aprueba con 5 o más.',
      emoji: '🧮',
      detalles: [ca ? '10 taulers' : en ? '10 boards' : '10 tableros', ca ? 'Aproves amb 5+' : en ? 'Pass with 5+' : 'Apruebas con 5+', modo.ops.join(' ')],
      to: localPath('/juegos/numpath'), state: { modoExamen: true, ops: modo.ops, nivel, backPath: `/estudiar/matematicas/${modoId}` },
    },
  ]),
].filter(j => disponible(j.id))

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">

      <div className="max-w-2xl mx-auto w-full mb-6">
        <p className="text-white/30 text-xs mb-4">
          <Link to={localPath('/estudiar/matematicas')} className="inline-block text-center hover:text-white/60 transition-colors">{ca ? 'Matemàtiques' : en ? 'Mathematics' : 'Matemáticas'}</Link>
          {' '}/{'  '}<span className="text-white/50">{ca ? (modo.tituloCa || modo.titulo) : en ? (modo.tituloEn || modo.titulo) : modo.titulo}</span>
        </p>

        <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl w-fit">
          {nivelesDisponibles.map(id => (
            <button
              key={id}
              onClick={() => setNivel(id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                nivel === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'
              }`}
            >
              <span className="text-base">{GRADOS[id].emoji}</span>
              <span className="hidden sm:inline">{ca ? (GRADOS[id].labelCa || GRADOS[id].label) : en ? (GRADOS[id].labelEn || GRADOS[id].label) : GRADOS[id].label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full mb-6">
        <div className="flex items-center gap-4">
          <ArteCabecera emoji={modo.emoji} />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{ca ? (modo.tituloCa || modo.titulo) : en ? (modo.tituloEn || modo.titulo) : modo.titulo}</h1>
            <p className="text-white/40 text-sm mt-0.5">{ca ? `Practica ${(modo.tituloCa || modo.titulo).toLowerCase()} jugant, sense adonar-te'n.` : en ? `Practise ${(modo.tituloEn || modo.titulo).toLowerCase()} by playing.` : `Practica ${modo.titulo.toLowerCase()} jugando, sin darte cuenta.`}</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full space-y-4">
        <h2 className="text-white font-black text-xl">
          {ca ? 'Modes disponibles' : en ? 'Available modes' : 'Modos disponibles'} · {ca ? (grado.labelCa || grado.label) : en ? (grado.labelEn || grado.label) : grado.label}
        </h2>

        {juegos.map(j => (
          <TarjetaPractica key={j.id} to={j.to} state={j.state} titulo={j.titulo} desc={j.descripcion} detalles={j.detalles} />
        ))}
      </div>
    </div>
  )
}
