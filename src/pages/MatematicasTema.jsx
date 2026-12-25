import { lazy, useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import ArteCabecera from '../components/ArteCabecera'
import BotonPractica from '../components/BotonPractica'
import ContenidoTema from '../components/ContenidoTema'
import { useContenidoMeta } from '../lib/textoTema'
import PracticaCuentas from '../components/PracticaCuentas'
import SEOHead from '../components/SEOHead'
import TarjetaPractica from '../components/TarjetaPractica'
import { MODOS, GRADOS } from '../lib/mathEngine'
import { NIVELES_CUENTA } from '../lib/cuentas'
import { tituloVisible } from '../lib/lectura'
import { topicFormats, formatLevels, defaultLevel } from '../lib/topicCatalog'
import { useLang } from '../context/LangContext'

const PaginaPerdida = lazy(() => import('./PaginaPerdida'))

// Páginas de las cuatro operaciones. Sumas y restas, multiplicaciones y
// divisiones llevan su explicación (temaBasicos.js) y cuentas para practicar
// dentro de la página; las demás combinaciones, solo sus formas de practicar.
export default function MatematicasTema() {
  const location = useLocation()
  const { lang, tr, localPath } = useLang()
  const { modo: modoId } = useParams()
  const modo = MODOS[modoId]
  const meta = useContenidoMeta(modoId, lang)
  const [nivel, setNivel] = useState(location.state?.nivel || defaultLevel('matematicas', modoId) || 'primaria')

  if (!modo) return <PaginaPerdida />

  const base = `/estudiar/matematicas/${modoId}`
  const nombre = tr({ es: modo.titulo, en: modo.tituloEn, ca: modo.tituloCa })
  const grado = GRADOS[nivel]
  const nombreGrado = g => tr({ es: g.label, en: g.labelEn, ca: g.labelCa })

  // Qué formatos y niveles existen sale del catálogo único
  // (src/lib/topicCatalog.js), el mismo que usa el profesor al asignar tareas:
  // aquí solo se decide CÓMO se ve cada tarjeta.
  const nivelesDisponibles = formatLevels('matematicas', modoId, 'acercate') || []
  const disponibles = new Set(topicFormats('matematicas', modoId).map(f => f.id))

  const modos = [
    {
      id: 'examen-practica',
      titulo: tr({ es: 'Examen de práctica', en: 'Practice exam', ca: 'Examen de pràctica' }),
      desc: tr({ es: '10 operaciones directas. Escribe el resultado exacto y descubre tu nota al final.', en: '10 direct operations. Write the exact answer and see your grade.', ca: '10 operacions directes. Escriu el resultat exacte i descobreix la teva nota al final.' }),
      detalles: tr({ es: ['10 preguntas', 'Respuesta exacta', 'Nota final'], en: ['10 questions', 'Exact answer', 'Final grade'], ca: ['10 preguntes', 'Resposta exacta', 'Nota final'] }),
      to: `${base}/examen`, state: { nivel },
    },
    {
      id: 'acercate',
      titulo: tr({ es: 'Acércate al número', en: 'Target Number', ca: 'Apropa’t al nombre' }),
      desc: tr({ es: '10 puzzles: combina los números con las operaciones permitidas hasta llegar al objetivo. Se aprueba con 5 o más acertados.', en: '10 puzzles: combine numbers with allowed operations to reach the target. Pass with 5 or more correct.', ca: '10 puzzles: combina els nombres amb les operacions permeses fins arribar a l’objectiu. S’aprova amb 5 o més encerts.' }),
      detalles: tr({ es: ['10 puzzles', 'Apruebas con 5+', `${grado.tiempo}s por puzzle`], en: ['10 puzzles', 'Pass with 5+', `${grado.tiempo}s per puzzle`], ca: ['10 puzzles', 'Aproves amb 5+', `${grado.tiempo}s per puzzle`] }),
      to: `${base}/jugar`, state: { nivel, modoExamen: true },
    },
    {
      id: 'numpath',
      titulo: 'NumPath',
      desc: tr({ es: '10 tableros: navega hasta las metas con la puntuación exacta usando las operaciones permitidas. Se aprueba con 5 o más.', en: '10 grids: navigate to goals with the exact score using the allowed operations. Pass with 5 or more.', ca: '10 taulers: navega fins a les metes amb la puntuació exacta usant les operacions permeses. S’aprova amb 5 o més.' }),
      detalles: [tr({ es: '10 tableros', en: '10 boards', ca: '10 taulers' }), tr({ es: 'Apruebas con 5+', en: 'Pass with 5+', ca: 'Aproves amb 5+' }), modo.ops.join(' ')],
      to: '/juegos/numpath', state: { modoExamen: true, ops: modo.ops, nivel, backPath: base },
    },
  ].filter(m => disponibles.has(m.id))

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-6">
      {/* Las combinaciones sin explicación propia no se ofrecen a Google */}
      <SEOHead title={meta?.title ?? nombre} description={meta?.desc} path={base} noindex={!meta} />
      <div className="max-w-2xl mx-auto w-full mb-6">
        <p className="text-white/30 text-xs mb-4">
          <Link to={localPath('/estudiar')} className="hover:text-white/60 transition-colors">{tr({ es: 'Estudiar', en: 'Study', ca: 'Estudiar' })}</Link>
          {' / '}
          <Link to={localPath('/estudiar/matematicas')} className="hover:text-white/60 transition-colors">{tr({ es: 'Matemáticas', en: 'Mathematics', ca: 'Matemàtiques' })}</Link>
          {' / '}
          <span className="text-white/50">{nombre}</span>
        </p>
        <div className="flex items-center gap-4">
          <ArteCabecera emoji={modo.emoji} />
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">{meta ? tituloVisible(meta.title) : nombre}</h1>
        </div>
        {meta && <BotonPractica />}
      </div>

      <ContenidoTema tema={modoId} lang={lang} practica={NIVELES_CUENTA[modoId] && <PracticaCuentas key={modoId} modo={modoId} />} />

      <div id="formas" className="max-w-2xl mx-auto w-full space-y-4 scroll-mt-20">
        <h2 className="text-white font-black text-xl">{tr({ es: 'Más formas de practicar', en: 'More ways to practise', ca: 'Més maneres de practicar' })}</h2>
        <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl w-fit">
          {nivelesDisponibles.map(id => (
            <button key={id} onClick={() => setNivel(id)} aria-pressed={nivel === id}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${nivel === id ? 'bg-white/15 text-white' : 'text-white/50 hover:text-white/80'}`}>
              {nombreGrado(GRADOS[id])}
            </button>
          ))}
        </div>
        {modos.map(m => (
          <TarjetaPractica key={m.id} to={localPath(m.to)} state={m.state} titulo={m.titulo} desc={m.desc} detalles={m.detalles} />
        ))}
      </div>
    </div>
  )
}
