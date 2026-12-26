// El resultado de un examen, el mismo para todos: la nota en su anillo, la
// calificación, las preguntas una a una y los botones. Es solo la pantalla:
// guardar el resultado y contarlo es cosa de cada examen.
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { notaSobre10 } from '../lib/grades'
import { decimal } from '../lib/numeros'
import { AnilloNota } from './Iconos'
import CoinsAnimation, { CoinsEarnedBadge } from './CoinsAnimation'
import DatosPartida from './DatosPartida'
import DescubreTuthor from './DescubreTuthor'
import InvitaRegistro from './InvitaRegistro'
import PantallaFinal from './PantallaFinal'

//   titulo      el del examen, con el nivel si lo hay (ya traducido)
//   resultados  [true, false…], una por pregunta
//   actividad   lo que se guarda, como lo recibe saveActivity: de ahí salen la
//               nota (la misma que verá su profe), las monedas y la invitación
//               a quien no tiene cuenta
//   datos       [{ label, value, emoji }]: algo más que contar del examen
//   dibujo      el del examen (nodo); en el móvil no sale
//   onRepetir   y `repetir`, si el botón dice otra cosa
//   acciones    [{ label, to, state }] o [{ label, onClick }]: los demás botones
//   id          el del examen, para «Más para practicar»; null si no hace falta.
//               `tema`: el que se ha examinado, si el examen sale en varios
//   children    lo que haya que enseñar además (los fallos, una tabla…)
export default function ResultadoExamen({ titulo, resultados = [], actividad, datos, dibujo, mensaje, onRepetir, repetir, acciones = [], id, tema, children }) {
  const { tr, lang } = useLang()
  const { user } = useAuth()
  const { aciertos, total, paraAprobar = total / 2, coinsEarned: coins } = actividad
  const nota = notaSobre10(aciertos, total, paraAprobar)
  const calificacion = nota >= 9 ? { es: 'Sobresaliente', en: 'Outstanding', ca: 'Excel·lent' }
    : nota >= 7 ? { es: 'Notable', en: 'Good', ca: 'Notable' }
    : nota >= 6 ? { es: 'Bien', en: 'Fair', ca: 'Bé' }
    : nota >= 5 ? { es: 'Aprobado', en: 'Pass', ca: 'Aprovat' }
    : { es: 'Suspenso', en: 'Not passed', ca: 'Suspès' }
  const animo = nota >= 10 ? { es: '¡Perfecto! Dominas el tema.', en: 'Perfect! You’ve mastered it.', ca: 'Perfecte! Domines el tema.' }
    : nota >= 8 ? { es: 'Muy bien. Repasa los fallos y lo clavas.', en: 'Very good. Review your misses and nail it.', ca: 'Molt bé. Repassa els errors i ho clavaràs.' }
    : nota >= 6 ? { es: 'Bien encaminado. Sigue practicando.', en: 'On the right track. Keep practising.', ca: 'Bon camí. Continua practicant.' }
    : nota < 5 && paraAprobar > total / 2 ? { es: `Para aprobar hacen falta ${paraAprobar} de ${total}. ¡Repítelo!`, en: `You need ${paraAprobar} out of ${total} to pass. Try it again!`, ca: `Per aprovar en calen ${paraAprobar} de ${total}. Repeteix-lo!` }
    : nota >= 4 ? { es: 'Hay margen de mejora. ¡Repítelo!', en: 'Room to improve. Try it again!', ca: 'Hi ha marge de millora. Repeteix-lo!' }
    : { es: 'Repasa el tema e inténtalo otra vez.', en: 'Go over the topic and try again.', ca: 'Repassa el tema i torna-ho a provar.' }
  return (
    <>
    <PantallaFinal
      ficha={<>
        <div className="flex items-center justify-center gap-5 sm:gap-8">
          <AnilloNota valor={aciertos} total={total} texto={decimal(aciertos, lang)} className="shrink-0 w-28 h-28 sm:w-36 sm:h-36" />
          <div className="min-w-0 max-w-[20rem]">
            <p className="text-white/50 text-sm leading-snug mb-1">{titulo}</p>
            <h2 className={`text-2xl sm:text-4xl font-black leading-tight ${nota >= 5 ? 'text-white' : 'text-red-300'}`}>{tr(calificacion)}</h2>
            <CoinsEarnedBadge corto coins={coins} lang={lang} className="mt-2" />
          </div>
          {dibujo && <div className="hidden sm:block shrink-0 w-40 [&>*]:mb-0">{dibujo}</div>}
        </div>
        <p className="text-[#EDAE49] font-bold leading-snug mt-3.5 sm:mt-5">{mensaje ?? tr(animo)}</p>
        {resultados.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-3.5 sm:mt-5 max-w-[17rem] sm:max-w-none mx-auto">
            {resultados.map((bien, i) => (
              <li key={i} className={`${resultados.length > 15 ? 'w-7 h-7' : 'w-11 h-9 sm:h-10'} rounded-lg flex items-center justify-center gap-1 text-xs font-bold tabular-nums ring-1 ${bien ? 'bg-green-400/15 text-green-300 ring-green-400/40' : 'bg-red-400/15 text-red-300 ring-red-400/40'}`}>
                {resultados.length <= 15 && i + 1}<span aria-hidden="true">{bien ? '✓' : '✗'}</span>
                <span className="sr-only">{bien ? tr({ es: 'bien', en: 'right', ca: 'bé' }) : tr({ es: 'mal', en: 'wrong', ca: 'malament' })}</span>
              </li>
            ))}
          </ul>
        )}
        {datos && <DatosPartida stats={datos} />}
      </>}
      acciones={<>
        {user === null && <InvitaRegistro actividad={actividad} />}
        <button type="button" data-a-la-vista onClick={onRepetir} className="w-full py-4 rounded-xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
          {repetir ?? tr({ es: '▶ Repetir examen', en: '▶ Retry exam', ca: '▶ Repetir examen' })}
        </button>
        {acciones.map(({ label, to, state, onClick }, i) => {
          const clase = 'block w-full py-3 px-3 rounded-xl bg-white/[0.06] border border-white/[0.12] text-white/80 font-bold hover:bg-white/[0.12] hover:text-white transition-colors text-center'
          return to !== undefined
            ? <Link key={i} to={to} state={state} className={clase}>{label}</Link>
            : <button key={i} type="button" onClick={onClick} className={clase}>{label}</button>
        })}
      </>}
      pie={id !== null && <DescubreTuthor id={id} tema={tema} className="" />}>
      {children}
    </PantallaFinal>
    {coins > 0 && <CoinsAnimation coins={coins} />}
    </>
  )
}

// Repaso de las preguntas, una por línea. filas: [{ bien, texto, detalle }]
export function RepasoExamen({ filas }) {
  const { tr } = useLang()
  return (
    <section className="rounded-2xl bg-[#141b2e] border border-white/[0.08] p-4 text-left">
      <h3 className="text-white/50 text-xs font-bold uppercase tracking-widest mb-3">{tr({ es: 'Resumen', en: 'Summary', ca: 'Resum' })}</h3>
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
        {filas.map((f, i) => (
          <li key={i} className="flex items-center gap-2.5 text-sm min-w-0">
            <span className={`shrink-0 font-black ${f.bien ? 'text-green-400' : 'text-red-400'}`}>{f.bien ? '✓' : '✗'}</span>
            <span className="flex-1 min-w-0 truncate text-white/75">{f.texto}</span>
            {f.detalle && <span className={`shrink-0 text-xs font-bold ${f.bien ? 'text-green-400' : 'text-red-400'}`}>{f.detalle}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
