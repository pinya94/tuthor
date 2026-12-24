// «Para usarlo en clase», en la ficha de cada juego: curso, tema, idiomas,
// cuenta, examen y directo. Es lo que un profe quiere saber antes de elegir y lo
// que un asistente puede citar. Todo sale de los registros, nada a mano; si un
// juego no tiene examen o directo, esa línea no sale.
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LangContext'
import { idDeRuta, temasDelJuego } from '../lib/descubre'
import { EXAMS, examRoute } from '../lib/exams'
import { examenDeReto } from '../data/retosExamenes'
import { FICHAS_CA, FICHAS_EN } from '../data/infoJuegosFichas'
import { WEB } from '../lib/insertado'

export default function DatosFicha({ slug, ficha }) {
  const { lang, tr, localPath } = useLang()
  const id = idDeRuta(ficha.path)
  const temas = temasDelJuego(id, lang)
  const test = EXAMS[`${id}-test`]
  const examen = test && !test.retired ? examRoute(`${id}-test`) : ficha.examPath
  const directo = examenDeReto(id)
  const en = !!FICHAS_EN[slug], ca = !!FICHAS_CA[slug]

  const enlace = (texto, ruta) => (
    <Link key={texto} to={localPath(ruta)} className="underline decoration-white/25 underline-offset-4 hover:decoration-white">{texto}</Link>
  )
  const filas = [
    [tr({ es: 'Curso', en: 'Level', ca: 'Curs' }), ficha.niveles],
    [tr({ es: 'Materia', en: 'Subject', ca: 'Matèria' }), ficha.asignatura],
    temas.length > 0 && [temas.length > 1 ? tr({ es: 'Temas', en: 'Topics', ca: 'Temes' }) : tr({ es: 'Tema', en: 'Topic', ca: 'Tema' }),
      temas.map((t, i) => <Fragment key={t.tema}>{i > 0 && ' · '}{t.pagina ? enlace(t.tema, t.pagina) : t.tema}</Fragment>)],
    [tr({ es: 'Idiomas', en: 'Languages', ca: 'Idiomes' }), en && ca
      ? tr({ es: 'Castellano, catalán e inglés', en: 'Spanish, Catalan and English', ca: 'Castellà, català i anglès' })
      : ca ? tr({ es: 'Castellano y catalán', en: 'Spanish and Catalan', ca: 'Castellà i català' }) : tr({ es: 'Solo castellano', en: 'Spanish only', ca: 'Només castellà' })],
    [tr({ es: 'Cuenta', en: 'Account', ca: 'Compte' }), tr({ es: 'Gratis y sin registro, tampoco para los alumnos', en: 'Free, with no sign-up for you or your students', ca: 'Gratis i sense registre, tampoc per als alumnes' })],
    examen && [tr({ es: 'Examen', en: 'Quiz', ca: 'Examen' }), enlace(tr({ es: 'Sin reloj y con nota al acabar', en: 'No timer, with a mark at the end', ca: 'Sense rellotge i amb nota en acabar' }), examen)],
    directo && [tr({ es: 'En directo', en: 'Live', ca: 'En directe' }), enlace(tr({ es: 'Proyectas las preguntas y cada alumno responde en su móvil', en: 'You project the questions and each student answers on their phone', ca: 'Projectes les preguntes i cada alumne respon al mòbil' }), `/profesores?examen=${encodeURIComponent(directo)}#retos`)],
  ].filter(Boolean)

  const esquema = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: ficha.titulo,
    description: ficha.subtitulo,
    url: WEB + localPath(ficha.path),
    learningResourceType: tr({ es: 'Juego educativo', en: 'Educational game', ca: 'Joc educatiu' }),
    educationalLevel: ficha.niveles,
    about: temas.length ? temas.map(t => t.tema) : ficha.asignatura,
    inLanguage: ['es', ...(ca ? ['ca'] : []), ...(en ? ['en'] : [])],
    isAccessibleForFree: true,
    provider: { '@type': 'Organization', name: 'Tuthor', url: WEB },
  }

  return (
    <section className="mb-10 rounded-2xl border border-white/[0.08] bg-[#141b2e] p-5 sm:p-6">
      <Helmet><script type="application/ld+json">{JSON.stringify(esquema)}</script></Helmet>
      <h2 className="text-lg font-black text-white mb-3">{tr({ es: 'Para usarlo en clase', en: 'Using it in class', ca: 'Per fer-lo servir a classe' })}</h2>
      <dl className="sm:grid sm:grid-cols-[7rem_1fr] sm:gap-y-2.5 text-[15px] leading-snug">
        {filas.map(([que, valor]) => (
          <Fragment key={que}>
            <dt className="text-white/45 font-semibold">{que}</dt>
            <dd className="text-white/85 mb-2.5 sm:mb-0">{valor}</dd>
          </Fragment>
        ))}
      </dl>
    </section>
  )
}
