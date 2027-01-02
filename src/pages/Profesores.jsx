import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import SEOHead from '../components/SEOHead'
import { LANDINGS_PROFE } from '../data/landingsProfe'
import TeacherAppSchema from '../components/TeacherAppSchema'
import AuthModal from '../components/AuthModal'
import { getTeacherProfile, hasTeacherAccess } from '../lib/classes'
import { darseDeAltaProfe } from '../lib/solicitudesProfe'
import { Diana, Libro, Lista } from '../components/Iconos'
import { DEMOS } from '../components/profesor/DemosLanding'
import VideoRetos from '../components/VideoRetos'
import { EXAMS, examLabel } from '../lib/exams'
import { sinColetilla } from '../data/retosExamenes'
import { Boletin, Cuaderno, Impresora, Libreta, PasarLista, Pupitre, Tijeras } from '../components/IconosProfesor'

// BETA GRATUITA Y ABIERTA (desde el 31-oct-2026): cualquier profe se da de alta
// con sus datos y usa la cuenta al momento; la app pone sola la palabra de la
// beta (TEACHER_BETA_CODE) y deja la solicitud pendiente de validar (ver
// src/lib/solicitudesProfe.js). El camino de pago con Stripe sigue intacto en
// checkout.js y access.js, listo para reactivarse: basta con devolver aquí el
// formulario "pagar / código" que había antes y volver a importar
// TEACHER_PLAN/startCheckout.

const STAGES = [
  { id: 'primaria', label: { es: 'Primaria', en: 'Primary', ca: 'Primària' } },
  { id: 'eso', label: { es: 'ESO', en: 'Secondary', ca: 'ESO' } },
  { id: 'bachillerato', label: { es: 'Bachillerato', en: 'Sixth Form', ca: 'Batxillerat' } },
  { id: 'otro', label: { es: 'Otro', en: 'Other', ca: 'Altre' } },
]

// Las herramientas con demo (components/profesor/DemosLanding.jsx, por slug).
// SOLO lo que existe: si cambia una herramienta, cambiar aquí el texto.
const HERRAMIENTAS = [
  { slug: 'cuaderno-de-notas', Icono: Cuaderno,
    t: { es: 'Notas con tus porcentajes', en: 'Marks with your weightings', ca: 'Notes amb els teus percentatges' },
    d: { es: 'Cada columna pesa lo que tú digas y la media sale sola. Los exámenes de Tuthor entran ya corregidos.', en: 'Each column weighs what you say and the average works itself out. Tuthor exams come in already marked.', ca: 'Cada columna pesa el que tu diguis i la mitjana surt sola. Els exàmens de Tuthor entren ja corregits.' } },
  { slug: 'pasar-lista', Icono: PasarLista,
    t: { es: 'Pasar lista', en: 'Attendance', ca: 'Passar llista' },
    d: { es: 'Un toque por alumno: falta, retraso o justificada. Para hoy o para cualquier día pasado.', en: 'One tap per student: absent, late or excused. For today or any past day.', ca: 'Un toc per alumne: falta, retard o justificada. Per avui o per a qualsevol dia passat.' } },
  { slug: 'plano-de-clase', Icono: Pupitre,
    t: { es: 'Plano de la clase', en: 'Seating plan', ca: 'Plànol de la classe' },
    d: { es: 'Sienta a cada uno en su mesa, sortea sitios, da puntos y decide quién sale a la pizarra.', en: 'Seat everyone at their desk, shuffle seats, give points and pick who comes to the board.', ca: 'Asseu cadascú a la seva taula, sorteja llocs, dona punts i decideix qui surt a la pissarra.' } },
  { slug: 'crear-examenes-online', Icono: Lista,
    t: { es: 'Tus propios exámenes', en: 'Your own exams', ca: 'Els teus propis exàmens' },
    d: { es: 'Seis tipos de pregunta: test, varias respuestas, verdadero o falso, numérica, corta y desarrollo. Se corrigen solas, menos las de desarrollo.', en: 'Six question types: multiple choice, several answers, true or false, numeric, short and long answer. They mark themselves, except the long answers.', ca: 'Sis tipus de pregunta: test, diverses respostes, vertader o fals, numèrica, curta i desenvolupament. Es corregeixen soles, menys les de desenvolupament.' } },
  { slug: 'deberes-online', Icono: Libro,
    t: { es: 'Deberes que se marcan solos', en: 'Homework that ticks itself off', ca: 'Deures que es marquen sols' },
    d: { es: 'Manda un juego, un examen o una tarea tuya con fecha límite, a toda la clase o a quien quieras.', en: 'Set a game, an exam or a task of your own with a due date, for the whole class or just some students.', ca: 'Envia un joc, un examen o una tasca teva amb data límit, a tota la classe o a qui vulguis.' } },
  { slug: 'boletin-familias', Icono: Boletin,
    t: { es: 'Boletín para familias', en: 'Report for families', ca: 'Butlletí per a famílies' },
    d: { es: 'Notas, asistencia y observaciones en una hoja, para la tutoría.', en: 'Marks, attendance and notes on one sheet, ready for a parents’ meeting.', ca: 'Notes, assistència i observacions en un full, per a la tutoria.' } },
]

const EXTRAS = [
  { Icono: Diana, t: { es: 'Cómo va cada alumno', en: 'How each student is doing', ca: 'Com va cada alumne' },
    d: { es: 'Materia a materia: qué domina, qué le cuesta y cuánto ha practicado.', en: 'Subject by subject: what they know well, what they find hard and how much they have practised.', ca: 'Matèria a matèria: què domina, què li costa i quant ha practicat.' } },
  { Icono: Libreta, t: { es: 'Observaciones', en: 'Notes on students', ca: 'Observacions' },
    d: { es: 'Apunta algo de un alumno, con su fecha, para no fiarlo a la memoria.', en: 'Write something down about a student, with its date, so you don’t rely on memory.', ca: 'Apunta alguna cosa d’un alumne, amb la data, per no refiar-ho a la memòria.' } },
  { Icono: Impresora, t: { es: 'También en papel', en: 'On paper too', ca: 'També en paper' },
    d: { es: 'Notas y asistencia en PDF: por mes, por trimestre o el curso entero.', en: 'Marks and attendance as a PDF: by month, by term or the whole year.', ca: 'Notes i assistència en PDF: per mes, per trimestre o el curs sencer.' } },
  { Icono: Tijeras, t: { es: 'Tarjetas para recortar', en: 'Cards to cut out', ca: 'Targetes per retallar' },
    d: { es: 'Historia, geografía, ciencias e inglés, listas para imprimir. No hace falta cuenta.', en: 'History, geography, science and English, ready to print. No account needed.', ca: 'Història, geografia, ciències i anglès, a punt per imprimir. No cal compte.' },
    to: '/recursos', enlace: { es: 'Ver los recursos', en: 'See the resources', ca: 'Veure els recursos' } },
]

const DUDAS = [
  { q: { es: '¿Mis alumnos necesitan cuenta?', en: 'Do my students need an account?', ca: 'Els meus alumnes necessiten compte?' },
    a: { es: 'Para los retos, no: les basta con el código y su nombre. También puedes apuntarlos en tu clase solo con el nombre, para la lista y las notas. Con cuenta, además, ven sus tareas pendientes en «Mi clase».', en: 'Not for challenges: the code and their name are enough. You can also add them to your class by name only, for attendance and marks. With an account, they can see their pending tasks in “My class” too.', ca: 'Per als reptes, no: en tenen prou amb el codi i el seu nom. També els pots apuntar a la teva classe només amb el nom, per a la llista i les notes. Amb compte, a més, veuen les tasques pendents a «La meva classe».' } },
  { q: { es: '¿De verdad es gratis?', en: 'Is it really free?', ca: 'De debò és gratis?' },
    a: { es: 'Sí. Las herramientas de profesor están en fase de pruebas y son gratis mientras dure. Algunas cosas pueden cambiar. Jugar es gratis siempre.', en: 'Yes. The teacher tools are in testing and are free while that lasts. Some things may change. Playing is always free.', ca: 'Sí. Les eines de professor estan en fase de proves i són gratis mentre duri. Algunes coses poden canviar. Jugar és gratis sempre.' } },
  { q: { es: '¿Tengo que esperar a que me aprobéis?', en: 'Do I have to wait to be approved?', ca: 'He d’esperar que m’aproveu?' },
    a: { es: 'No. Usas la cuenta desde el primer minuto. Revisamos cada alta después y, si falta algún dato, te lo pedimos.', en: 'No. You can use the account from the first minute. We review every sign-up afterwards and, if something is missing, we ask you for it.', ca: 'No. Fas servir el compte des del primer minut. Revisem cada alta després i, si falta alguna dada, te la demanem.' } },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Profesores() {
  const { user } = useAuth()
  const { lang, tr, localPath } = useLang()
  const navigate = useNavigate()

  // true en cuanto se sabe si ESTE usuario ya tiene acceso de profesor — solo
  // tiene sentido comprobarlo con sesión, así que sin usuario no hay nada que
  // esperar (ver `loading` más abajo, que no necesita este estado para eso).
  const [profileChecked, setProfileChecked] = useState(false)
  const [esProfe, setEsProfe] = useState(false)
  // Viene de «Crear un reto» sin ser profe todavía: se le explica junto al alta
  const [pideReto, setPideReto] = useState(false)
  // Desde el aviso «Juégalo en directo» de un juego (AvisoDirecto): ese juego ya elegido
  const [examenPedido] = useState(() => { const e = new URLSearchParams(window.location.search).get('examen'); return e && EXAMS[e] ? e : null })
  const [showAuth, setShowAuth] = useState(false)
  const [schoolName, setSchoolName] = useState('')
  const [stage, setStage] = useState('eso')
  const [nombre, setNombre] = useState('')
  const [materias, setMaterias] = useState('')
  const [status, setStatus] = useState('idle')
  const [herramienta, setHerramienta] = useState(HERRAMIENTAS[0].slug)

  // Quien llega a ver los retos (#retos, desde la portada) baja hasta ellos
  // y, aunque ya sea profe, no se le manda al panel: viene a ver el vídeo
  const aRetos = typeof window !== 'undefined' && window.location.hash === '#retos'
  const aEmpezar = typeof window !== 'undefined' && window.location.hash === '#empezar'
  useEffect(() => {
    if (!aRetos && !aEmpezar) return
    const t = setTimeout(() => scrollTo(aRetos ? 'retos' : 'empezar'), 300)
    return () => clearTimeout(t)
  }, [aRetos, aEmpezar])

  useEffect(() => {
    if (!user) return
    getTeacherProfile(user.uid).then(profile => {
      if (hasTeacherAccess(profile) && !aRetos) { navigate(localPath('/profesor'), { replace: true }); return }
      setEsProfe(hasTeacherAccess(profile))
      setProfileChecked(true)
    }).catch(() => setProfileChecked(true))
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSubmit(e) {
    e.preventDefault()
    if (!user) { setShowAuth(true); return }
    setStatus('sending')
    try {
      // Alta abierta: la cuenta es de profe al momento y la solicitud queda
      // pendiente de validar (ver src/lib/solicitudesProfe.js)
      await darseDeAltaProfe(user, { nombre: (nombre || user.displayName || '').trim(), centro: schoolName, etapa: stage, materias, mensaje: '' })
      navigate(localPath('/profesor'))
    } catch {
      setStatus('error')
    }
  }

  // Título y descripción pensados para quien busca "herramientas para
  // profesores" (o variantes: gestión de clase, pasar lista online, notas
  // online) — no un genérico "Profesores y centros" que no encaja con ningún
  // término de búsqueda real. Mantener en sync con STATIC_META['/profesores']
  // en scripts/seoMeta.mjs: esta es la meta que de verdad llega a producción
  // (la página renderiza a tiempo en el prerender), esa otra es solo el
  // respaldo de emergencia si algún día dejara de hacerlo.
  const metaTitle = tr({
    es: 'Herramientas gratis para profesores',
    en: 'Free tools for teachers',
    ca: 'Eines gratuïtes per a professors',
  })
  const metaDesc = tr({
    es: 'Pasa lista, lleva las notas con tus propios porcentajes, crea exámenes e imprime lo que necesites en papel. Gratis durante la beta, sin tarjeta ni permanencia.',
    en: 'Take attendance, keep grades with your own weightings, build quizzes and print whatever you need on paper. Free during the beta, no card required.',
    ca: 'Passa llista, porta les notes amb els teus percentatges, crea exàmens i imprimeix el que necessitis en paper. Gratis durant la beta, sense targeta.',
  })

  if (user === undefined || (user && !profileChecked)) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <p className="text-white/30 text-sm">{tr({ es: 'Cargando…', en: 'Loading…', ca: 'Carregant…' })}</p>
      </div>
    )
  }

  const irAReto = () => {
    if (esProfe) { navigate(`${localPath('/profesor')}?tab=retos${examenPedido ? `&examen=${examenPedido}` : ''}`); return }
    setPideReto(true)
    scrollTo('empezar')
  }
  const activa = HERRAMIENTAS.find(h => h.slug === herramienta)
  const Demo = DEMOS[activa.slug].C
  const Juegos = DEMOS['juegos-para-proyectar'].C

  return (
    <div className="relative">
      {/* Fondo liso propio: tapa el dibujo del sitio para que esto se lea como
          una herramienta. Está dentro del z-10 de Layout, así que lo cubre. */}
      <div className="fixed inset-0 bg-[#0b1020]" />
      <SEOHead title={metaTitle} description={metaDesc} path="/profesores" lang={lang} />
      <TeacherAppSchema lang={lang} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <Link to={localPath('/')} className="inline-flex items-center gap-1 text-white/50 hover:text-white/80 text-xs mt-6 transition-colors">
          ← {tr({ es: 'Volver a Tuthor', en: 'Back to Tuthor', ca: 'Tornar a Tuthor' })}
        </Link>

        {/* ── PORTADA: qué es y, al lado, la clase jugando ── */}
        <section className="pt-6 sm:pt-10 grid lg:grid-cols-[1fr_1.35fr] gap-8 lg:gap-10 items-center">
          <div>
            {/* La frase que se busca («herramientas para profesores») */}
            <p className="text-amber-300 text-xs font-black uppercase tracking-widest mb-3">
              {tr({ es: 'Herramientas para profesores · Gratis', en: 'Tools for teachers · Free', ca: 'Eines per a professors · Gratis' })}
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-[1.05] mb-4">
              {tr({ es: 'Lleva tu clase a Tuthor', en: 'Bring your class to Tuthor', ca: 'Porta la teva classe a Tuthor' })}
            </h1>
            <p className="text-white/70 text-lg leading-snug mb-6">
              {tr({
                es: 'Juega en directo con toda la clase, manda deberes que se corrigen solos y lleva la lista y las notas en el mismo sitio.',
                en: 'Play live with the whole class, set homework that marks itself, and keep attendance and marks in the same place.',
                ca: 'Juga en directe amb tota la classe, envia deures que es corregeixen sols i porta la llista i les notes al mateix lloc.',
              })}
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => scrollTo('empezar')} className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-black font-black rounded-xl transition-colors">
                {tr({ es: 'Empezar gratis →', en: 'Start for free →', ca: 'Començar gratis →' })}
              </button>
              <button type="button" onClick={() => scrollTo('features')} className="px-6 py-3.5 border border-white/20 hover:border-white/40 text-white font-bold rounded-xl transition-colors">
                {tr({ es: 'Probar las herramientas', en: 'Try the tools', ca: 'Provar les eines' })}
              </button>
            </div>
            <p className="text-white/50 text-sm mt-4">{tr({ es: 'Sin tarjeta. Tus alumnos juegan gratis, siempre.', en: 'No card needed. Your students always play for free.', ca: 'Sense targeta. Els teus alumnes juguen gratis, sempre.' })}</p>
          </div>
          <div id="retos" className="scroll-mt-20 min-w-0"><VideoRetos /></div>
        </section>

        {/* ── RETOS DE CLASE ── */}
        <section className="mt-14 sm:mt-20 rounded-3xl bg-[#141b2e] border border-white/[0.08] p-5 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-black text-white">{tr({ es: 'Retos de clase: un concurso con los juegos de Tuthor', en: 'Class challenges: a quiz show with Tuthor’s games', ca: 'Reptes de classe: un concurs amb els jocs de Tuthor' })}</h2>
          <p className="text-white/65 mt-2 max-w-2xl">{tr({
            es: 'La pregunta sale en la pizarra y cada alumno responde en su móvil, contra el reloj. No necesitan cuenta. También puedes mandarlo de deberes y ver la nota de cada uno.',
            en: 'The question goes on the board and every student answers on their phone, against the clock. They don’t need an account. You can also set it as homework and see everyone’s mark.',
            ca: 'La pregunta surt a la pissarra i cada alumne respon al mòbil, contra rellotge. No necessiten compte. També el pots enviar de deures i veure la nota de cadascú.',
          })}</p>
          <ol className="grid sm:grid-cols-3 gap-5 mt-6">
            {[
              [{ es: 'Elige el juego', en: 'Pick the game', ca: 'Tria el joc' }, { es: 'Con su nivel, el número de preguntas y los segundos.', en: 'With its level, number of questions and seconds.', ca: 'Amb el nivell, el nombre de preguntes i els segons.' }],
              [{ es: 'Proyecta el código', en: 'Project the code', ca: 'Projecta el codi' }, { es: 'Entran en tuthor.es/reto, o con el QR, y escriben su nombre.', en: 'They go to tuthor.es/en/reto, or scan the QR, and type their name.', ca: 'Entren a tuthor.es/ca/reto, o amb el QR, i escriuen el seu nom.' }],
              [{ es: 'A jugar', en: 'Play', ca: 'A jugar' }, { es: 'Tú pasas las preguntas. Al final, el podio.', en: 'You move through the questions. At the end, the podium.', ca: 'Tu passes les preguntes. Al final, el podi.' }],
            ].map(([t, d], i) => (
              <li key={i} className="flex gap-3">
                <span className="w-8 h-8 shrink-0 rounded-full bg-amber-400 text-black font-black grid place-items-center">{i + 1}</span>
                <span><b className="block text-white font-black">{tr(t)}</b><span className="text-white/65 text-sm">{tr(d)}</span></span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            {/* El profe crea los retos en su panel; quien aún no lo es, se apunta abajo */}
            <button type="button" onClick={irAReto} className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-black font-black rounded-xl transition-colors">
              {tr({ es: 'Crear un reto gratis →', en: 'Create a free challenge →', ca: 'Crear un repte gratis →' })}
            </button>
            {examenPedido && <p className="text-amber-200 text-sm font-bold">{tr({ es: 'Con este juego:', en: 'With this game:', ca: 'Amb aquest joc:' })} {sinColetilla(examLabel(examenPedido, lang))}</p>}
          </div>
        </section>

        {/* ── LAS HERRAMIENTAS, PARA TOCARLAS ── */}
        {/* Una demo a la vez en lugar de un bloque por herramienta. Los textos
            de todas están siempre en el HTML (en móvil, ocultos por CSS), para
            que el prerender los lleve. */}
        <section id="features" className="mt-14 sm:mt-20 scroll-mt-20">
          <h2 className="text-2xl sm:text-4xl font-black text-white">{tr({ es: 'Tócalo: así es por dentro', en: 'Try it: this is what it’s like inside', ca: 'Toca-ho: així és per dins' })}</h2>
          <p className="text-white/65 mt-2 mb-6">{tr({ es: 'Son demos con una clase de ejemplo. Nada se guarda.', en: 'These are demos with a sample class. Nothing is saved.', ca: 'Són demos amb una classe d’exemple. No es desa res.' })}</p>
          <div className="grid lg:grid-cols-[1fr_1.25fr] gap-5 lg:gap-8 items-start">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {HERRAMIENTAS.map(h => {
                const on = h.slug === herramienta
                return (
                  <button key={h.slug} type="button" aria-pressed={on} onClick={() => setHerramienta(h.slug)}
                    className={`flex items-start gap-3 text-left rounded-2xl border p-3 lg:p-4 transition-colors ${on ? 'bg-[#1c2540] border-amber-400' : 'bg-[#141b2e] border-white/[0.08] hover:border-white/25'}`}>
                    <h.Icono className="w-6 h-6 shrink-0 text-teal-300" />
                    <span className="min-w-0">
                      <b className="block text-white font-black text-sm lg:text-base leading-tight">{tr(h.t)}</b>
                      <span className="hidden lg:block text-white/65 text-sm mt-1 leading-snug">{tr(h.d)}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="min-w-0 lg:sticky lg:top-20">
              <p className="lg:hidden text-white/70 text-sm mb-3">{tr(activa.d)}</p>
              <Demo key={activa.slug} />
            </div>
          </div>
        </section>

        {/* ── LOS JUEGOS ── */}
        <section className="mt-14 sm:mt-20">
          <h2 className="text-2xl sm:text-3xl font-black text-white">{tr({ es: 'Y los juegos, de todas las materias', en: 'And the games, for every subject', ca: 'I els jocs, de totes les matèries' })}</h2>
          <p className="text-white/65 mt-2 mb-6">{tr({ es: 'De Primaria a Bachillerato. Proyéctalos, envíalos a tu clase o insértalos en tu aula virtual, sin registrarte.', en: 'From primary to sixth form. Project them, send them to your class or embed them in your virtual classroom, without signing up.', ca: 'De Primària a Batxillerat. Projecta’ls, envia’ls a la teva classe o insereix-los a la teva aula virtual, sense registrar-te.' })}</p>
          <Juegos />
        </section>

        {/* ── LO DEMÁS ── */}
        <section className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
          {EXTRAS.map(m => (
            <div key={m.t.es}>
              <m.Icono className="w-7 h-7 text-teal-300 mb-2" />
              <h3 className="text-white font-black">{tr(m.t)}</h3>
              <p className="text-white/65 text-sm mt-1 leading-snug">{tr(m.d)}</p>
              {m.to && <Link to={localPath(m.to)} className="inline-block mt-1 text-amber-300 hover:text-amber-200 text-sm font-bold">{tr(m.enlace)} →</Link>}
            </div>
          ))}
        </section>

        {/* ── HERRAMIENTA A HERRAMIENTA ── */}
        {/* Enlaza las páginas /profesores/<slug> (data/landingsProfe.js): sin
            esto quedarían huérfanas. En inglés no existen. */}
        {lang !== 'en' && (
          <section className="mt-14">
            <h2 className="text-white font-black text-lg mb-3">{tr({ es: 'Cada herramienta, explicada', ca: 'Cada eina, explicada' })}</h2>
            <div className="flex flex-wrap gap-2">
              {LANDINGS_PROFE.map(l => (
                <Link key={l.slug} to={localPath(`/profesores/${l.slug}`)} className="rounded-xl bg-[#141b2e] border border-white/[0.08] hover:border-white/30 px-3.5 py-2.5 text-white/85 text-sm font-bold transition-colors">{tr(l.kicker)}</Link>
              ))}
            </div>
          </section>
        )}

        {/* ── ALTA Y DUDAS ── */}
        <section className="mt-14 sm:mt-20 grid lg:grid-cols-2 gap-10 items-start">
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">{tr({ es: 'Dudas habituales', en: 'Common questions', ca: 'Dubtes habituals' })}</h2>
            <div className="space-y-5">
              {DUDAS.map(d => (
                <div key={d.q.es}>
                  <h3 className="text-white font-black">{tr(d.q)}</h3>
                  <p className="text-white/65 text-[15px] mt-1 leading-relaxed">{tr(d.a)}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="empezar" className="order-1 lg:order-2 scroll-mt-20 rounded-3xl bg-[#141b2e] border border-white/[0.08] p-5 sm:p-7">
            <h2 className="text-2xl font-black text-white">{tr({ es: 'Crea tu cuenta de profe', en: 'Create your teacher account', ca: 'Crea el teu compte de profe' })}</h2>
            <p className="text-white/65 text-sm mt-1 mb-5">{tr({ es: 'Gratis y sin compromiso. La usas al momento.', en: 'Free, no commitment. You can use it straight away.', ca: 'Gratis i sense compromís. El fas servir al moment.' })}</p>

            {pideReto && (
              <div className="mb-4 rounded-2xl border border-amber-400/30 bg-amber-400/[0.07] px-4 py-3">
                <p className="text-white font-black text-sm">{tr({ es: 'Para crear retos, activa tu cuenta de profe', en: 'To create challenges, activate your teacher account', ca: 'Per crear reptes, activa el teu compte de profe' })}</p>
                <p className="text-white/60 text-xs mt-1">{user
                  ? tr({ es: 'Es tu misma cuenta: solo se le suma el panel de profe (clases, retos, notas). Puedes seguir usándola para jugar como siempre.', en: 'It’s the same account: it just gets the teacher dashboard (classes, challenges, grades). You can keep using it to play as usual.', ca: 'És el mateix compte: només s’hi suma el tauler de profe (classes, reptes, notes). El pots continuar fent servir per jugar com sempre.' })
                  : tr({ es: 'Necesitas una cuenta (gratis). Tus alumnos no: entran con el código.', en: 'You need a (free) account. Your students don’t: they join with the code.', ca: 'Necessites un compte (gratis). Els teus alumnes no: entren amb el codi.' })}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Los datos con los que se valida la cuenta (ver solicitudesProfe.js) */}
              {user && (
                <input type="text" required minLength={2} maxLength={80} value={nombre || user.displayName || ''} onChange={e => setNombre(e.target.value)}
                  placeholder={tr({ es: 'Tu nombre', en: 'Your name', ca: 'El teu nom' })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder-white/45 outline-none focus:border-amber-400 transition-colors" />
              )}
              <input type="text" required minLength={2} maxLength={120} value={schoolName} onChange={e => setSchoolName(e.target.value)}
                placeholder={tr({ es: 'Centro y localidad', en: 'School and town', ca: 'Centre i localitat' })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder-white/45 outline-none focus:border-amber-400 transition-colors" />
              <select value={stage} onChange={e => setStage(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-amber-400 transition-colors">
                {STAGES.map(s => (
                  <option key={s.id} value={s.id} className="bg-[#0d0d1a]">{tr(s.label)}</option>
                ))}
              </select>
              {user && (
                <input type="text" maxLength={120} value={materias} onChange={e => setMaterias(e.target.value)}
                  placeholder={tr({ es: 'Qué das (ej. Física y Química, 3.º y 4.º ESO)', en: 'What you teach (e.g. Chemistry, Year 10)', ca: 'Què fas (ex. Física i Química, 3r i 4t ESO)' })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder-white/45 outline-none focus:border-amber-400 transition-colors" />
              )}

              {status === 'error' && (
                <p className="text-red-400 text-sm">
                  {tr({ es: 'Error al crear tu cuenta de profesor. Inténtalo de nuevo.', en: 'Error creating your teacher account. Please try again.', ca: 'Error en crear el teu compte de professor. Torna-ho a intentar.' })}
                </p>
              )}

              <button type="submit" disabled={status === 'sending'}
                className="w-full px-6 py-3.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-black font-black rounded-xl transition-colors">
                {status === 'sending'
                  ? tr({ es: 'Un momento…', en: 'One moment…', ca: 'Un moment…' })
                  : !user
                  ? tr({ es: 'Iniciar sesión y empezar gratis', en: 'Sign in and start for free', ca: 'Iniciar sessió i començar gratis' })
                  : tr({ es: "Crear mi cuenta de profe →", en: "Create my teacher account →", ca: "Crear el meu compte de profe →" })}
              </button>
            </form>
          </div>
        </section>
      </div>

      {showAuth && <AuthModal sitio="profes" onClose={() => setShowAuth(false)} />}
    </div>
  )
}
