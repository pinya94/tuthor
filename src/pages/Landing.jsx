import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { masDe } from '../lib/cifras'
import { cifrasTuthor } from '../lib/descubre'
import { CHILD_CODE_LOGIN_ENABLED } from '../lib/childCode'
import AuthModal from '../components/AuthModal'
import SEOHead from '../components/SEOHead'
import PieLegal from '../components/PieLegal'
import PreguntaDiaria from './PreguntaDiaria'
import { CURSOS_LANDING, landingsDe } from '../data/landingsCurso'
import { MATERIAS_ESTUDIO } from '../data/materiasEstudio'
import { ARTE_MATERIAS } from '../components/arte/materias'
import { ARTE_CURSOS } from '../components/arte/cursos'
import { Reloj, Mando, Diana, Moneda, Megafono, Familia, Pizarra } from '../components/Iconos'
import { Candado, Boletin, Ojo, Pupitre } from '../components/IconosProfesor'

// Los emojis de las tarjetas de dolores y del panel, en icono propio.
const ICONO_LANDING = { '⏱️': Reloj, '😑': Mando, '📉': Diana, '💸': Moneda, '🔑': Candado, '📊': Boletin, '🔒': Ojo, '📣': Megafono, '🏫': Pupitre, '🤝': Familia, '🖥️': Pizarra }
function IconoLanding({ emoji, className }) {
  const Icono = ICONO_LANDING[emoji]
  return Icono ? <Icono className={className} /> : <span className="text-2xl">{emoji}</span>
}

// Landing para familias. Fue blanca y violeta a propósito, para distinguirla de
// la app; desde dic-2026 lleva la imagen del resto de la web (fondo oscuro y
// dorado), que es la que quien entra se encuentra después.
//
// LA ENTRADA VA PRIMERO. El botón grande del héroe mete a la persona dentro
// (/app) y no pide nada. Durante un tiempo el principal fue "Juega el reto de
// hoy" y la única otra puerta de la página era registrarse: quien quería ver
// el producto tenía que bajar media página hasta el segundo CTA. El reto
// sigue estando, de segundo botón, que es lo que es — una prueba de un minuto
// para quien no quiera ni entrar.
//
// Cifras de catálogo: DERIVADAS, nunca a mano. La regla antigua era no dar
// ninguna (un "23 juegos" envejece mal en los dos sentidos), pero acabaron
// colándose igual y quedándose obsoletas: la página anunció "34 juegos y 110
// exámenes" cuando ya eran 38 y 137. Ahora salen de src/lib/cifras.js, que
// las cuenta de los registros, y un test impide volver a escribirlas a mano.
// Lo que sí se mantiene es no decir "tres" enfoques: el número de puertas a
// un concepto no está cerrado.
//
// El texto en español lo escribió el usuario; en/ca son traducción fiel. Al
// tocarlo, respetar el registro: la sección de metodología usa vocabulario
// técnico a propósito — es lo que transmite que detrás hay profesores.
// CTA intermedio reutilizable: se coloca justo después de los dos momentos de
// la página con más intención (la demostración de metodología y el juego
// jugado de verdad), no al azar — es donde a alguien convencido le cuesta
// menos seguir. Por defecto lleva a #apoyar (informativo); con `onClick`
// hace otra cosa — normalmente entrar directo a la app, que es gratis y no
// necesita pasar por ahí primero.
function MidPageCTA({ tr, text, dark = false, onClick }) {
  const cls = `mt-14 text-center`
  const btnCls = `inline-block rounded-xl px-7 py-3.5 text-sm font-black transition-all hover:scale-[1.02] ${
    dark ? 'bg-[#EDAE49] text-black hover:bg-amber-300' : 'bg-[#EDAE49] text-black hover:bg-amber-300'
  }`
  return (
    <div className={cls}>
      {onClick
        ? <button onClick={onClick} className={btnCls}>{tr(text)}</button>
        : <a href="#apoyar" className={btnCls}>{tr(text)}</a>}
    </div>
  )
}

// Los enfoques, en abstracto. Van antes que los ejemplos porque son la idea
// que hay que comprar; los juegos concretos vienen después como prueba.
const APPROACHES = [
  {
    key: { es: 'Deducir', en: 'Deduce', ca: 'Deduir' },
    body: {
      es: 'Resuelve un problema real anticipando el resultado.',
      en: 'Solve a real problem by anticipating the outcome.',
      ca: 'Resol un problema real anticipant el resultat.',
    },
  },
  {
    key: { es: 'Construir', en: 'Build', ca: 'Construir' },
    body: {
      es: 'Manipula los elementos y ve en directo cómo cambia la regla.',
      en: 'Handle the parts and watch the rule change live.',
      ca: 'Manipula els elements i veu en directe com canvia la regla.',
    },
  },
  {
    key: { es: 'Visualizar', en: 'Visualise', ca: 'Visualitzar' },
    body: {
      es: 'Asocia la teoría a un dibujo o a un patrón intuitivo.',
      en: 'Tie the theory to a drawing or an intuitive pattern.',
      ca: 'Associa la teoria a un dibuix o a un patró intuïtiu.',
    },
  },
]

// Metodología aplicada: cada juego con su nombre pedagógico. El titular es la
// competencia que se trabaja, no el nombre comercial del juego — a un padre
// "El Portero" no le dice nada, "inferencia y deducción funcional" sí.
const ANGLES = [
  {
    concept: { es: 'Funciones y representación gráfica', en: 'Functions and graphing', ca: 'Funcions i representació gràfica' },
    emoji: '📈',
    games: [
      {
        angle: { es: 'Inferencia y deducción funcional', en: 'Functional inference and deduction', ca: 'Inferència i deducció funcional' },
        name: { es: 'El Portero', en: 'The Goalkeeper', ca: 'El Porter' },
        img: '/games/capturas/portero.webp',
        body: {
          es: 'A partir de la expresión algebraica de la función, el alumno debe predecir y anticipar la trayectoria de la curva para resolver una situación de interceptación vectorial en tiempo real.',
          en: 'From the algebraic expression of the function, the pupil must predict and anticipate the path of the curve to resolve a real-time vector interception.',
          ca: "A partir de l'expressió algebraica de la funció, l'alumne ha de predir i anticipar la trajectòria de la corba per resoldre una situació d'interceptació vectorial en temps real.",
        },
      },
      {
        angle: { es: 'Manipulación paramétrica e interactiva', en: 'Interactive parametric manipulation', ca: 'Manipulació paramètrica i interactiva' },
        name: { es: 'Caza la Función', en: 'Function Hunt', ca: 'Caça la Funció' },
        img: '/games/capturas/caza-funcion.webp',
        body: {
          es: 'Al modificar los coeficientes y variables independientes uno a uno, observa de manera inmediata cómo se alteran la pendiente, la concavidad y la traslación de la gráfica en el plano cartesiano.',
          en: 'By changing the coefficients and independent variables one at a time, they see immediately how the slope, concavity and translation of the graph shift across the Cartesian plane.',
          ca: 'En modificar els coeficients i variables independents un a un, observa de manera immediata com s\'alteren el pendent, la concavitat i la translació de la gràfica en el pla cartesià.',
        },
      },
      {
        angle: { es: 'Geometría analítica y reconocimiento espacial', en: 'Analytic geometry and spatial recognition', ca: 'Geometria analítica i reconeixement espacial' },
        name: { es: 'Trayectoria', en: 'Trajectory', ca: 'Trajectòria' },
        img: '/games/capturas/trayectoria.webp',
        body: {
          es: 'A través de la resolución de obstáculos en un sistema de coordenadas, el estudiante identifica la ecuación matemática idónea que conecta distintos puntos del espacio continuo.',
          en: 'By clearing obstacles within a coordinate system, the student identifies the right mathematical equation connecting different points of continuous space.',
          ca: "Mitjançant la resolució d'obstacles en un sistema de coordenades, l'estudiant identifica l'equació matemàtica idònia que connecta diferents punts de l'espai continu.",
        },
      },
    ],
  },
  {
    concept: { es: 'Aritmética y cálculo operacional', en: 'Arithmetic and operational calculation', ca: 'Aritmètica i càlcul operacional' },
    emoji: '➕',
    games: [
      {
        angle: { es: 'Modelado sintético y descomposición numérica', en: 'Synthetic modelling and number decomposition', ca: 'Modelatge sintètic i descomposició numèrica' },
        name: { es: 'Acércate', en: 'Target Number', ca: 'Acosta’t' },
        img: '/games/capturas/acercate.webp',
        body: {
          es: 'En lugar de resolver un algoritmo predeterminado, el alumno realiza la descomposición inversa de una cifra objetivo planteando sus propios términos y operadores matemáticos.',
          en: 'Instead of working through a set algorithm, the pupil reverse-decomposes a target figure by proposing their own terms and mathematical operators.',
          ca: "En lloc de resoldre un algoritme predeterminat, l'alumne fa la descomposició inversa d'una xifra objectiu plantejant els seus propis termes i operadors matemàtics.",
        },
      },
      {
        angle: { es: 'Lógica secuencial y resolución de algoritmos', en: 'Sequential logic and algorithm solving', ca: "Lògica seqüencial i resolució d'algoritmes" },
        name: 'NumPath',
        img: '/games/capturas/numpath.webp',
        body: {
          es: 'Mediante una estructura de grafos y laberintos lógicos, cada nodo exige la resolución de una operación aritmética cuya precisión condiciona la viabilidad de la ruta.',
          en: 'Through a structure of graphs and logical mazes, each node demands an arithmetic operation whose accuracy determines whether the route remains viable.',
          ca: "Mitjançant una estructura de grafs i laberints lògics, cada node exigeix la resolució d'una operació aritmètica la precisió de la qual condiciona la viabilitat de la ruta.",
        },
      },
      {
        angle: { es: 'Mecanización, consolidación y evaluación', en: 'Drilling, consolidation and assessment', ca: 'Mecanització, consolidació i avaluació' },
        name: { es: 'Examen de sumas', en: 'Sums exam', ca: 'Examen de sumes' },
        img: '/games/capturas/examen-sumas.webp',
        body: {
          es: 'Evaluación formativa orientada a la consolidación del cálculo mental autómata, con corrección procedimental explicada al instante para fijar el aprendizaje sin generar ansiedad académica.',
          en: 'Formative assessment aimed at consolidating automatic mental arithmetic, with step-by-step corrections explained instantly to fix learning without creating academic anxiety.',
          ca: "Avaluació formativa orientada a la consolidació del càlcul mental automàtic, amb correcció procedimental explicada a l'instant per fixar l'aprenentatge sense generar ansietat acadèmica.",
        },
      },
    ],
  },
]

const PAINS = [
  {
    emoji: '⏱️',
    title: { es: '«En clase van muy rápido»', en: '"Class moves too fast"', ca: '«A classe van molt de pressa»' },
    body: {
      es: 'Un profesor con treinta alumnos no puede pararse a buscarle otra explicación a cada uno. No es culpa suya: no hay tiempo. En Tuthor el tema espera lo que tu hijo necesite.',
      en: 'A teacher with thirty pupils cannot stop to find a different explanation for each one. It is not their fault: there is no time. Here the topic waits as long as your child needs.',
      ca: 'Un professor amb trenta alumnes no es pot aturar a buscar una altra explicació per a cadascun. No és culpa seva: no hi ha temps. A Tuthor el tema espera el que el teu fill necessiti.',
    },
  },
  {
    emoji: '😑',
    title: { es: '«Se aburre a los cinco minutos»', en: '"They get bored in five minutes"', ca: "«S'avorreix als cinc minuts»" },
    body: {
      es: 'Partidas cortas, monedas, rachas y rankings. La misma mecánica que le engancha a los videojuegos, puesta a trabajar a favor de sus notas.',
      en: 'Short rounds, coins, streaks and rankings. The same mechanics that hook them on video games, put to work in favour of their grades.',
      ca: 'Partides curtes, monedes, ratxes i rànquings. La mateixa mecànica que l\'enganxa als videojocs, posada a treballar a favor de les seves notes.',
    },
  },
  {
    emoji: '📉',
    title: { es: '«Estudia y suspende igual»', en: '"They study and still fail"', ca: '«Estudia i suspèn igual»' },
    body: {
      es: 'Casi nunca es falta de horas; es que no lo ha entendido desde el principio. Releer lo mismo otra vez no arregla la duda. Contárselo de otra forma, sí.',
      en: 'It is rarely a lack of hours; they did not understand it in the first place. Re-reading the same thing does not clear the doubt. Being told another way does.',
      ca: "Gairebé mai és falta d'hores; és que no ho ha entès des del principi. Rellegir el mateix no arregla el dubte. Explicar-l'hi d'una altra manera, sí.",
    },
  },
  {
    emoji: '💸',
    title: { es: '«Una academia cuesta 150 € al mes»', en: '"Tutoring costs €150 a month"', ca: '«Una acadèmia costa 150 € al mes»' },
    body: {
      es: 'Y requiere desplazamientos y adaptarse al ritmo del grupo. Tuthor es gratis —entero, sin plan de pago detrás—, a la hora que él quiera y enfocado justo en lo que flojea.',
      en: "And it means travelling and fitting the group's pace. Tuthor is free — all of it, with no paid plan behind it — whenever they want and focused exactly on where they struggle.",
      ca: "I requereix desplaçaments i adaptar-se al ritme del grup. Tuthor és gratis —sencer, sense cap pla de pagament al darrere—, a l'hora que ell vulgui i enfocat just en el que fluixeja.",
    },
  },
]

// ── Qué se le promete al padre ───────────────────────────────────────────────
// Dos de estas tres tarjetas dependen del código del hijo
// (CHILD_CODE_LOGIN_ENABLED en lib/childCode.js), que hoy está apagado: al
// caer el muro de pago el niño dejó de necesitar la cuenta del padre para
// jugar. El mecanismo sigue entero (api/child-code.js, api/child-login.js y
// las rules), solo está escondida la UI.
//
// La landing NO se enteró de ese apagado y siguió publicando "le pasas un
// código corto, lo escribe y entra" y "el niño no puede acceder a los
// ajustes" durante meses. Las dos eran falsas: sin sesión de hijo no hay
// código que pasar ni modo restringido que aplicar.
//
// Así que el copy se ramifica con el flag, igual que ya se hacía con
// el copy de pago. Si algún día se reactiva, la
// promesa vuelve sola y correcta; mientras tanto se cuenta lo que de verdad
// pasa en casa: la cuenta la crea el padre con su Google y el crío la usa ya
// abierta. Eso mantiene lo que de verdad vendía la tarjeta —el niño no
// necesita email ni contraseña— sin inventarse el mecanismo.
const PANEL = [
  CHILD_CODE_LOGIN_ENABLED ? {
    emoji: '🔑',
    title: { es: 'Sin cuenta ni email para el niño', en: 'No account or email for the child', ca: 'Sense compte ni email per al nen' },
    body: {
      es: 'Le pasas un código corto, lo escribe y entra. No tiene que recordar ni compartir contraseñas ni correos.',
      en: 'You give them a short code, they type it and they are in. Nothing to remember and no passwords or emails to share.',
      ca: 'Li passes un codi curt, l\'escriu i entra. No ha de recordar ni compartir contrasenyes ni correus.',
    },
  } : {
    emoji: '🔑',
    title: { es: 'Sin cuenta ni email para el niño', en: 'No account or email for the child', ca: 'Sense compte ni email per al nen' },
    body: {
      es: 'La cuenta la creas tú con tu Google, en el ordenador o la tablet de casa, y él la usa ya abierta. No tiene que recordar ni compartir ninguna contraseña. Y para jugar o hacer un examen suelto no hace falta ni eso.',
      en: 'You create the account with your Google, on the computer or tablet at home, and they use it already signed in. Nothing to remember and no passwords to share. And to play or take a one-off exam they do not even need that.',
      ca: 'El compte el crees tu amb el teu Google, a l\'ordinador o la tauleta de casa, i ell el fa servir ja obert. No ha de recordar ni compartir cap contrasenya. I per jugar o fer un examen solt no cal ni això.',
    },
  },
  {
    emoji: '📊',
    title: { es: 'Progreso por materia en tiempo real', en: 'Progress by subject in real time', ca: 'Progrés per matèria en temps real' },
    body: {
      es: 'Consulta qué temas ha trabajado, cuánto tiempo le ha dedicado y las notas que saca en sus exámenes.',
      en: 'Check which topics they have worked on, how long they spent and the grades they get in their exams.',
      ca: 'Consulta quins temes ha treballat, quant temps hi ha dedicat i les notes que treu als seus exàmens.',
    },
  },
  CHILD_CODE_LOGIN_ENABLED ? {
    emoji: '🔒',
    title: { es: 'Control absoluto', en: 'Full control', ca: 'Control absolut' },
    body: {
      es: 'El niño no puede acceder a los ajustes, al panel de datos ni a la suscripción. Todo queda bloqueado desde el servidor.',
      en: 'The child cannot reach the settings, the data panel or the subscription. It is all locked down on the server.',
      ca: 'El nen no pot accedir als ajustos, al panell de dades ni a la subscripció. Tot queda bloquejat des del servidor.',
    },
  } : {
    // "Control absoluto" solo era cierto con la sesión de hijo, que es la que
    // el servidor restringe (el claim childMode de api/child-login.js). Con la
    // cuenta compartida el crío entra con la misma sesión que el padre, así
    // que prometerlo sería mentir. En su sitio, algo que sí se puede afirmar.
    emoji: '🖥️',
    title: { es: 'Nada que instalar', en: 'Nothing to install', ca: 'Res per instal·lar' },
    body: {
      es: 'Funciona en el navegador del móvil, de la tablet o del ordenador de casa. Sin tienda de aplicaciones, sin actualizaciones y sin permisos que revisar.',
      en: 'It runs in the browser on a phone, a tablet or the computer at home. No app store, no updates and no permissions to review.',
      ca: 'Funciona al navegador del mòbil, de la tauleta o de l\'ordinador de casa. Sense botiga d\'aplicacions, sense actualitzacions i sense permisos per revisar.',
    },
  },
]

const FAQ = [
  {
    q: { es: '¿Mi hijo necesita un email o una contraseña?', en: 'Does my child need an email or a password?', ca: 'El meu fill necessita un email o una contrasenya?' },
    a: CHILD_CODE_LOGIN_ENABLED ? {
      es: 'No. Tú creas la cuenta con tu Google y a él solo le das un código de acceso único.',
      en: 'No. You create the account with your Google and all they get is a single access code.',
      ca: 'No. Tu crees el compte amb el teu Google i a ell només li dones un codi d\'accés únic.',
    } : {
      es: 'No. Ni siquiera hace falta cuenta para jugar o hacer un examen. Si queréis guardar el progreso, la creas tú con tu Google y él usa esa misma sesión, ya abierta.',
      en: 'No. You do not even need an account to play or take an exam. If you want to save progress, you create it with your Google and they use that same session, already signed in.',
      ca: 'No. Ni tan sols cal compte per jugar o fer un examen. Si voleu desar el progrés, el crees tu amb el teu Google i ell fa servir aquesta mateixa sessió, ja oberta.',
    },
  },
  {
    q: { es: '¿Para qué edades sirve?', en: 'What ages is it for?', ca: 'Per a quines edats serveix?' },
    a: {
      es: 'Cubre contenidos adaptados desde Educación Primaria hasta Bachillerato.',
      en: 'It covers content adapted from primary school through to sixth form.',
      ca: 'Cobreix continguts adaptats des d\'Educació Primària fins a Batxillerat.',
    },
  },
  {
    q: { es: '¿Vale para varios hermanos?', en: 'Does it work for several siblings?', ca: 'Serveix per a diversos germans?' },
    // No hay vínculo padre-hijo en los datos: el único enlace entre cuentas es
    // el de profesor y alumno. Así que varios hermanos o comparten una cuenta
    // (y sus estadísticas se suman) o tienen una cada uno (y se miran por
    // separado). Decirlo es mejor que insinuar un panel multi-hijo que no
    // existe — que es lo que hacía la respuesta anterior.
    a: {
      es: 'Sí, de dos formas. Compartiendo una cuenta es lo más cómodo, pero el progreso de los dos se suma en la misma. Si quieres verlos por separado, crea una cuenta para cada uno con su propio Google.',
      en: 'Yes, in two ways. Sharing one account is the easiest, but both children\'s progress adds up in it. If you want to follow them separately, create an account each with their own Google.',
      ca: 'Sí, de dues maneres. Compartir un compte és el més còmode, però el progrés de tots dos se suma al mateix. Si vols veure\'ls per separat, crea un compte per a cadascun amb el seu propi Google.',
    },
  },
  {
    q: { es: '¿Gratis de verdad? ¿Dónde está el truco?', en: 'Really free? What is the catch?', ca: 'Gratis de debò? On és el truc?' },
    a: {
      es: 'No hay truco ni versión de pago esperándote: no existe. Tuthor no tiene anuncios ni enlaces patrocinados y no vende tus datos. Si algún día algo de esto cambia, lo diremos antes.',
      en: 'There is no catch and no paid tier waiting for you: it does not exist. Tuthor has no ads or sponsored links and does not sell your data. If any of this ever changes, we will say so first.',
      ca: "No hi ha truc ni versió de pagament esperant-te: no existeix. Tuthor no té anuncis ni enllaços patrocinats i no ven les teves dades. Si algun dia res d'això canvia, ho direm abans.",
    },
  },
]

// Mismos tres idiomas y banderas que el LangSelector del Navbar de dentro de
// la app (src/components/Navbar.jsx) — duplicado a propósito, no compartido:
// la landing tiene su propio header y no depende del resto.
const LANDING_LANGS = [
  { code: 'es', flag: 'es', label: 'Español' },
  { code: 'en', flag: 'gb', label: 'English' },
  { code: 'ca', flag: 'ad', label: 'Català' },
]

function LandingLangSwitcher({ lang, switchLang }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = LANDING_LANGS.find(l => l.code === lang) || LANDING_LANGS[0]

  useEffect(() => {
    if (!open) return
    const close = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-white/65 transition-colors hover:bg-white/10 hover:text-white"
      >
        <img src={`https://flagcdn.com/w40/${current.flag}.png`} alt={current.label} width={20} height={15} className="rounded-sm" />
        <svg className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#141b2e] shadow-xl z-50">
          {LANDING_LANGS.map(l => (
            <button
              key={l.code}
              onClick={() => { switchLang(l.code); setOpen(false) }}
              className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm transition-colors ${
                l.code === lang ? 'bg-amber-400/10 text-amber-300' : 'text-white/65 hover:bg-white/5 hover:text-white'
              }`}
            >
              <img src={`https://flagcdn.com/w40/${l.flag}.png`} alt={l.label} width={20} height={15} className="rounded-sm" />
              <span className="font-medium">{l.label}</span>
              {l.code === lang && <span className="ml-auto text-xs text-amber-300">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Header({ onLogin, user, tr, localPath, lang, switchLang }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070d1c]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3.5">
        <Link to={localPath('/')} className="flex items-center gap-2 font-black text-lg text-white">
          <img src="/favicon.svg" alt="Tuthor" className="h-6 w-6" /> Tuthor
        </Link>

        <nav className="ml-auto flex items-center gap-1 sm:gap-3">
          <a href="#como-funciona" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-white/65 transition-colors hover:text-white sm:block">
            {tr({ es: 'Cómo funciona', en: 'How it works', ca: 'Com funciona' })}
          </a>
          <a href="#apoyar" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-white/65 transition-colors hover:text-white sm:block">
            {tr({ es: 'Apoyar', en: 'Support us', ca: 'Donar suport' })}
          </a>
          <Link to={localPath('/profesores')} className="rounded-lg px-3 py-2 text-sm font-semibold text-white/65 transition-colors hover:text-white">
            {tr({ es: 'Soy profe', en: "I'm a teacher", ca: 'Soc profe' })}
          </Link>
          <LandingLangSwitcher lang={lang} switchLang={switchLang} />
          {/* Sin sesión el botón dice "Registrarse / Entrar": la misma puerta
              sirve para las dos cosas (se entra con Google, no hay alta
              aparte), y nombrar el registro es lo que hace ver que se puede
              crear cuenta — "Entrar" a secas parece solo para quien ya la
              tiene. */}
          {user ? (
            <Link to={localPath('/')} className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20">
              {tr({ es: 'Entrar', en: 'Open', ca: 'Entrar' })}
            </Link>
          ) : (
            <button onClick={onLogin} className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20 sm:px-4">
              {tr({ es: 'Registrarse / Entrar', en: 'Sign up / Sign in', ca: 'Registrar-se / Entrar' })}
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}


// ── Cómo ayudar ───────────────────────────────
// Todas las vías son reales y ninguna pide dinero.
const VIAS_DE_APOYO = [
  {
    id: 'contarlo',
    emoji: '📣',
    titulo: { es: 'Cuéntaselo a alguien', en: 'Tell someone about it', ca: 'Explica-ho a algú' },
    desc: {
      es: 'A otro padre, a la profesora de tu hijo, en el grupo de la clase. No hay presupuesto de publicidad detrás de esto: el boca a boca es literalmente cómo llega la gente.',
      en: 'Another parent, your child’s teacher, the class group chat. There is no advertising budget behind this: word of mouth is literally how people arrive.',
      ca: 'A un altre pare, a la professora del teu fill, al grup de la classe. No hi ha pressupost de publicitat darrere: el boca-orella és literalment com arriba la gent.',
    },
  },
  {
    id: 'aula',
    emoji: '🏫',
    to: '/profesores',
    titulo: { es: '¿Eres profesor? Úsalo en clase', en: 'A teacher? Use it in class', ca: 'Ets professor? Fes-lo servir a classe' },
    desc: {
      es: 'El aula, las notas, la asistencia y el material para imprimir son gratis y sin límite de alumnos. Que se use en una clase de verdad es lo que nos dice qué hay que arreglar.',
      en: 'The classroom, grades, attendance and printable material are free with no cap on students. A real class using it is what tells us what to fix.',
      ca: "L'aula, les notes, l'assistència i el material per imprimir són gratis i sense límit d'alumnes. Que s'usi en una classe de debò és el que ens diu què cal arreglar.",
    },
  },
  {
    id: 'colaborar',
    emoji: '🤝',
    to: '/colaborar',
    titulo: { es: '¿Academia, editorial o proyecto educativo?', en: 'School, publisher or ed-tech project?', ca: 'Acadèmia, editorial o projecte educatiu?' },
    desc: {
      es: 'Si trabajas en educación y ves una forma de que esto llegue a más gente, escríbenos. Contestamos siempre.',
      en: 'If you work in education and see a way to get this to more people, write to us. We always reply.',
      ca: 'Si treballes en educació i veus una manera que això arribi a més gent, escriu-nos. Contestem sempre.',
    },
  },
]

function ViaDeApoyo({ via, tr, localPath }) {
  const contenido = (
    <>
      <IconoLanding emoji={via.emoji} className="h-8 w-8" />
      <p className="mt-2 font-black text-white">{tr(via.titulo)}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-white/65">{tr(via.desc)}</p>
    </>
  )
  const cls = 'flex flex-col rounded-2xl border border-white/10 bg-[#141b2e] p-5 text-left shadow-sm transition-all hover:border-white/25 hover:shadow-md'

  // La de "cuéntaselo" no lleva a ningún sitio: no hay nada que abrir, y un
  // enlace que no navega es peor que un texto que no lo parece.
  if (via.to) {
    return <Link to={localPath(via.to)} className={cls}>{contenido}</Link>
  }
  return <div className={`${cls} hover:border-white/10 hover:shadow-sm`}>{contenido}</div>
}

function ComoAyudar({ tr, localPath }) {
  return (
    <>
      <h2 className="text-center text-3xl font-black tracking-tight sm:text-4xl">
        {tr({ es: 'Todo el contenido es gratis.', en: 'All the content is free.', ca: 'Tot el contingut és gratis.' })}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-white/65">
        {tr({
          es: 'Todos los juegos, todos los exámenes y el aula entera del profesor, sin cuenta, sin tarjeta y sin versión recortada esperándote más adelante. No hay plan de pago: no hay nada que comprar. Si aun así quieres echar una mano, esto es lo que ayuda de verdad.',
          en: 'Every game, every exam and the whole teacher classroom, with no account, no card and no cut-down version waiting for you later. There is no paid plan: there is nothing to buy. If you still want to help, this is what actually helps.',
          ca: "Tots els jocs, tots els exàmens i l'aula sencera del professor, sense compte, sense targeta i sense cap versió retallada esperant-te més endavant. No hi ha pla de pagament: no hi ha res per comprar. Si tot i així vols donar un cop de mà, això és el que ajuda de debò.",
        })}
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {VIAS_DE_APOYO.map(via => (
          <ViaDeApoyo key={via.id} via={via} tr={tr} localPath={localPath} />
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-lg text-center text-sm text-white/50">
        {tr({
          es: 'Y si no puedes hacer ninguna de las tres, no pasa nada: úsalo igual. Para eso está.',
          en: 'And if you can do none of the three, that is fine: use it anyway. That is what it is for.',
          ca: 'I si no pots fer-ne cap de les tres, no passa res: fes-lo servir igual. Per això hi és.',
        })}
      </p>
    </>
  )
}

export default function Landing() {
  const { tr, localPath, lang, switchLang } = useLang()
  // Los de ese idioma: en inglés y catalán no están los que son solo en castellano.
  const { juegos, examenes } = useMemo(() => cifrasTuthor(lang), [lang])
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showAuth, setShowAuth] = useState(false)

  // El producto es gratis: los CTA de la landing no tienen que llevar a
  // #apoyar, tienen que meter a la persona DENTRO cuanto antes. Sin pedir
  // registro aquí — se juega sin sesión y la cuenta se pide donde tiene
  // sentido pedirla, al querer guardar la puntuación (ver
  // GameResultFooter.jsx), no como peaje de entrada. Nada de /app ni de
  // /juegos requiere sesión (ver paidRoutes.js).

  // La entrada principal, y la de los CTA de media página. Lleva al panel de
  // la app, que es "dentro": desde ahí se va libremente a Estudiar, a Juegos
  // o al reto, y ahora además es donde se pregunta el curso una sola vez
  // (ver NivelPicker en Home.jsx).
  function explore() {
    navigate(localPath('/'))
  }

  // La alternativa corta, para quien no quiere ni entrar todavía: una sola
  // pregunta, un minuto. Fue el CTA principal durante un tiempo y era un
  // error — contestar una pregunta suelta no enseña qué es Tuthor, y desde
  // ahí no se ve el catálogo. Como segundo botón sí tiene sentido: es la
  // única pantalla del sitio que no exige elegir nada, y al terminarla el
  // propio reto ofrece seguir con un juego relacionado (PreguntaDiaria.jsx).
  function startFree() {
    navigate(localPath('/diaria'))
  }

  // Después de entrar, a la app: quedarse en la landing no tiene sentido.
  function handleAuthSuccess() {
    setShowAuth(false)
    navigate(localPath('/'))
  }

  return (
    <div className="min-h-screen bg-[#070d1c] text-white">
      <SEOHead
        path="/para-familias"
        title={tr({
          es: 'La misma clase, explicada de todas las formas que hacen falta',
          en: 'The same class, explained every way it takes',
          ca: 'La mateixa classe, explicada de totes les maneres que calgui',
        })}
        description={tr({
          es: `Plataforma educativa gratuita para Primaria, ESO y Bachillerato: ${juegos} juegos y ${examenes} exámenes, sin cuenta y sin plan de pago. Un equipo de profesores plantea cada concepto desde distintos puntos de vista.`,
          en: `Free educational platform for primary and secondary school: ${juegos} games and ${examenes} quizzes, no account and no paid plan. A team of teachers frames each concept from different points of view.`,
          ca: `Plataforma educativa gratuïta per a Primària, ESO i Batxillerat: ${juegos} jocs i ${examenes} exàmens, sense compte i sense pla de pagament. Un equip de professors planteja cada concepte des de diferents punts de vista.`,
        })}
      />

      <Header onLogin={() => setShowAuth(true)} user={user} tr={tr} localPath={localPath} lang={lang} switchLang={switchLang} />

      {/* ── HERO ── */}
      <section className="mx-auto max-w-4xl px-5 pb-16 pt-16 text-center sm:pt-24">
        <p className="mb-5 inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
          {tr({ es: 'Primaria · ESO · Bachillerato', en: 'Primary · Secondary · Sixth form', ca: 'Primària · ESO · Batxillerat' })}
        </p>

        <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-6xl">
          {tr({
            es: 'La misma clase, explicada de todas las formas que hacen falta.',
            en: 'The same class, explained every way it takes.',
            ca: 'La mateixa classe, explicada de totes les maneres que calgui.',
          })}
        </h1>

        {/* Una frase, no tres párrafos. Lo que había antes explicaba MUY bien
            la tesis del producto, pero por encima del botón: quien llega de un
            enlace tenía que leerse dos párrafos de prosa antes de poder entrar
            a nada. El argumento largo no se ha perdido — es la sección "Cómo
            funciona" entera, justo debajo, y ahora se lee por elección. */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
          {tr({
            es: `${juegos} juegos y más de ${masDe(examenes)} exámenes escritos por profesores, todos gratis. Cuando un concepto no entra por un lado, se explica por otro.`,
            en: `${juegos} games and over ${masDe(examenes)} quizzes written by teachers, all free. When a concept does not go in one way, it is explained another.`,
            ca: `${juegos} jocs i més de ${masDe(examenes)} exàmens escrits per professors, tots gratis. Quan un concepte no entra per un costat, s'explica per un altre.`,
          })}
        </p>

        {/* El botón más grande de la landing lleva DENTRO, no a una demo.
            Antes el principal era "Juega el reto de hoy": una sola pregunta y
            un callejón sin salida, y la única otra puerta de la página era
            registrarse. Quien quería ver el producto tenía que bajar media
            página hasta el segundo CTA para encontrar la entrada de verdad.
            Ahora la entrada es lo primero y no pide nada.

            "Sin registro" va DENTRO del botón, no en letra pequeña debajo: es
            la objeción que frena a un padre que solo viene a mirar.

            El reto de hoy no desaparece — baja a segundo botón, que es lo que
            es: una prueba de un minuto para quien no quiera ni entrar. */}
        <div className="mt-6 flex flex-col items-center gap-4">
          <button
            onClick={explore}
            className="w-full rounded-2xl bg-[#EDAE49] px-8 py-6 font-black text-black shadow-2xl shadow-amber-500/20 transition-all hover:scale-[1.02] hover:bg-amber-300 sm:w-auto sm:px-16 sm:py-8"
          >
            <span className="block text-2xl leading-tight sm:text-4xl">
              {tr({ es: 'Entrar sin registro', en: 'Go in, no sign-up', ca: 'Entrar sense registre' })}
            </span>
            <span className="mt-1 block text-sm font-bold text-black/65 sm:text-base">
              {tr({ es: 'Gratis · Sin cuenta · Sin tarjeta', en: 'Free · No account · No card', ca: 'Gratis · Sense compte · Sense targeta' })}
            </span>
          </button>

          <button
            onClick={startFree}
            className="rounded-xl border border-white/20 px-6 py-3 text-sm font-bold text-white/85 transition-colors hover:border-white/40 hover:bg-white/5"
          >
            {tr({ es: '⚡ O juega el reto de hoy · 1 min', en: '⚡ Or play today’s challenge · 1 min', ca: "⚡ O juga el repte d'avui · 1 min" })}
          </button>

          <p className="text-sm text-white/50">
            <a href="#como-funciona" className="font-semibold text-white/65 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white">
              {tr({ es: 'Ver cómo funciona', en: 'See how it works', ca: 'Veure com funciona' })}
            </a>
          </p>
        </div>
      </section>

      {/* ── LOS ENFOQUES, EN ABSTRACTO ── */}
      <section id="como-funciona" className="scroll-mt-20 border-y border-white/10 bg-[#0b1226] py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            {tr({
              es: 'Diferentes formas de entender lo mismo. Ninguna se parece a un libro de texto.',
              en: 'Different ways of understanding the same thing. None of them looks like a textbook.',
              ca: 'Diferents formes d\'entendre el mateix. Cap s\'assembla a un llibre de text.',
            })}
          </h2>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/65">
            {tr({
              es: 'Repetir la misma explicación más despacio o más alto no es una explicación nueva. Es volver a tropezar con la misma piedra. En Tuthor cambiamos el enfoque para que el concepto haga clic:',
              en: 'Repeating the same explanation more slowly or more loudly is not a new explanation. It is tripping over the same stone again. Here we change the approach so the concept clicks:',
              ca: 'Repetir la mateixa explicació més a poc a poc o més fort no és una explicació nova. És tornar a ensopegar amb la mateixa pedra. A Tuthor canviem l\'enfocament perquè el concepte faci clic:',
            })}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {APPROACHES.map(a => (
              <div key={a.key.es} className="rounded-2xl border border-white/10 bg-[#141b2e] p-5">
                <p className="text-base font-black text-amber-300">{tr(a.key)}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">{tr(a.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── METODOLOGÍA APLICADA ── */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            {tr({
              es: 'Así se aprende en Tuthor',
              en: 'This is how learning works in Tuthor',
              ca: 'Així s\'aprèn a Tuthor',
            })}
          </h2>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-amber-300">
            {tr({ es: 'Metodología aplicada', en: 'Methodology in practice', ca: 'Metodologia aplicada' })}
          </p>

          <div className="mt-12 space-y-14">
            {ANGLES.map(angle => (
              <div key={angle.concept.es}>
                <p className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-amber-300">
                  <span className="text-lg">{angle.emoji}</span> {tr(angle.concept)}
                </p>

                <div className="mt-5 grid gap-5 sm:grid-cols-3">
                  {angle.games.map(g => (
                    <figure key={typeof g.name === 'string' ? g.name : g.name.es}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#141b2e] shadow-sm">
                      {/* Altura fija y recorte por arriba: las capturas vienen
                          con proporciones distintas y sin esto la fila queda
                          como una sierra. loading="lazy" porque están abajo. */}
                      <img
                        src={g.img}
                        alt={`${typeof g.name === 'string' ? g.name : tr(g.name)} — ${tr(g.angle)}`}
                        loading="lazy"
                        className="h-44 w-full bg-[#0b1226] object-cover object-top"
                      />
                      <figcaption className="p-5">
                        <p className="text-base font-black leading-tight text-white">{tr(g.angle)}</p>
                        <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                          {typeof g.name === 'string' ? g.name : tr(g.name)}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-white/65">{tr(g.body)}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <MidPageCTA tr={tr} onClick={explore}
            text={{ es: 'Ver todos los juegos →', en: 'See all the games →', ca: 'Veure tots els jocs →' }} />
        </div>
      </section>

      {/* ── TODAS LAS MATERIAS ── */}
      <section className="border-y border-white/10 bg-[#0b1226] py-20">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            {tr({
              es: 'Todas las materias que necesita en un solo lugar',
              en: 'Every subject they need, in one place',
              ca: 'Totes les matèries que necessita en un sol lloc',
            })}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
            {tr({
              es: 'No hay una sola forma correcta de aprender. Hay mentes que entienden a la primera con un dibujo, otras con un número y otras mediante la deducción. Lo importante no es imponer un método, sino que tu hijo tenga opciones para elegir el suyo.',
              en: 'There is no single correct way to learn. Some minds get it straight away with a drawing, others with a number, others through deduction. What matters is not imposing a method, but giving your child options so they can pick their own.',
              ca: 'No hi ha una sola forma correcta d\'aprendre. Hi ha ments que entenen a la primera amb un dibuix, d\'altres amb un número i d\'altres mitjançant la deducció. L\'important no és imposar un mètode, sinó que el teu fill tingui opcions per triar el seu.',
            })}
          </p>

          {/* Por curso: las páginas de juegos de Primaria y de la ESO,
              agrupados por asignatura (data/landingsCurso.js). */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 text-left">
            {Object.entries(CURSOS_LANDING).map(([curso, c]) => {
              const ArteCurso = ARTE_CURSOS[curso]
              return (
                <Link key={curso} to={localPath(`/juegos/${curso}`)}
                  className="group flex items-center gap-4 rounded-2xl bg-[#141b2e] p-3 pr-5 shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5">
                  {ArteCurso && <ArteCurso className="w-20 shrink-0" />}
                  <span className="min-w-0">
                    <span className="block font-black text-white">{tr(c.titulo)}</span>
                    <span className="mt-0.5 block text-xs text-white/55">
                      {c.edades} {tr({ es: 'años', en: 'years', ca: 'anys' })} · {landingsDe(curso).length} {tr({ es: 'asignaturas', en: 'subjects', ca: 'assignatures' })} →
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>

          {/* Las materias, con su dibujo: se ve qué hay antes de leer la lista. */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 text-left">
            {MATERIAS_ESTUDIO.map(m => {
              const Arte = ARTE_MATERIAS[m.id]
              return (
                <Link key={m.id} to={localPath(m.path)} title={tr(m.subtitulo)}
                  className="group overflow-hidden rounded-xl bg-[#141b2e] transition-transform hover:-translate-y-0.5">
                  <span className="relative block aspect-video">
                    {Arte && <Arte className="absolute inset-0 h-full w-full p-1.5" />}
                  </span>
                  <span className="block truncate border-t border-white/[0.06] px-2.5 py-2 text-xs font-bold text-white">{tr(m.titulo)}</span>
                </Link>
              )
            })}
          </div>

          {/* Enumerar las materias contesta "¿está lo de mi hijo?" pero no
              "¿qué hay dentro de cada una?". Ese es justo el sitio del mapa
              del temario, así que va aquí y no en el pie: es la pregunta que
              alguien se acaba de hacer al leer la lista de arriba. */}
          <div className="mt-6">
            <Link
              to={localPath('/temario')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white/85 transition-colors hover:border-amber-400/60 hover:bg-white/5 hover:text-white"
            >
              🗺️ {tr({ es: 'Ver el temario completo', en: 'See the full syllabus', ca: 'Veure el temari complet' })}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            {tr({
              es: 'Lo que nos dicen los padres (y cómo lo resolvemos)',
              en: 'What parents tell us (and how we solve it)',
              ca: 'El que ens diuen els pares (i com ho resolem)',
            })}
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PAINS.map(p => (
              <div key={p.title.es} className="rounded-2xl border border-white/10 bg-[#141b2e] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-400/10 text-amber-300"><IconoLanding emoji={p.emoji} className="h-6 w-6" /></span>
                <p className="mt-3 font-black text-white">{tr(p.title)}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{tr(p.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PANEL ── */}
      <section className="border-y border-white/10 bg-[#0b1226] py-20 text-white">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            {tr({
              es: 'Tú ves los datos. Él siente que solo está jugando.',
              en: 'You see the data. They feel like they are just playing.',
              ca: 'Tu veus les dades. Ell sent que només està jugant.',
            })}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
            {tr({
              es: 'Diseñado para que la tecnología no sea un dolor de cabeza ni un riesgo en casa:',
              en: 'Built so the technology is neither a headache nor a risk at home:',
              ca: 'Dissenyat perquè la tecnologia no sigui un mal de cap ni un risc a casa:',
            })}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {PANEL.map(c => (
              <div key={c.title.es} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-amber-300"><IconoLanding emoji={c.emoji} className="h-6 w-6" /></span>
                <p className="mt-3 font-black">{tr(c.title)}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/50">{tr(c.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRUÉBALO ── */}
      {/* El único juego del catálogo que funciona sin sesión y sin muro (ver
          requiresAccess() en lib/paidRoutes.js) — de ahí que sea el único
          sitio de toda la landing donde se puede jugar de verdad en vez de
          solo leer sobre el producto. Fondo oscuro a propósito: la tarjeta
          del juego usa colores translúcidos pensados para el tema oscuro de
          la app (bg-white/5, texto blanco); sobre el fondo claro del resto
          de la landing se leería mal. */}
      <section className="border-y border-white/10 bg-[#0b1226] py-20 text-white">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            {tr({
              es: 'Pruébalo tú mismo, sin registrarte',
              en: 'Try it yourself, no sign-up needed',
              ca: 'Prova-ho tu mateix, sense registrar-te',
            })}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            {tr({
              es: 'Este es el reto diario de hoy — el mismo que ve cualquier alumno. Contesta y compruébalo.',
              en: "This is today's actual daily challenge — the same one any student sees. Answer it and see for yourself.",
              ca: 'Aquest és el repte diari d\'avui — el mateix que veu qualsevol alumne. Respon-lo i comprova-ho.',
            })}
          </p>
        </div>
        <div className="mt-10 px-5">
          <PreguntaDiaria embedded />
        </div>
        {/* El CTA principal de la mitad de la página, en grande a propósito:
            justo después de probar el reto diario es el punto de más
            intención de toda la landing. Debajo, en pequeño, la vía de Pro —
            visible pero sin competir con el "gratis", que es lo que hace
            entrar a la mayoría. */}
        <div className="mt-14 px-5 text-center">
          {/* Este va a `explore` y no a `startFree`: está justo debajo del
              reto de hoy ya jugable, así que mandarlo al reto otra vez le
              enseñaría "ya lo hiciste hoy". */}
          <button
            onClick={explore}
            className="w-full rounded-2xl bg-[#EDAE49] px-8 py-6 font-black text-black shadow-2xl shadow-amber-500/20 transition-all hover:scale-[1.02] hover:bg-amber-300 sm:w-auto sm:px-16 sm:py-8"
          >
            <span className="block text-2xl leading-tight sm:text-4xl">
              {tr({ es: 'Ver todos los juegos', en: 'See all the games', ca: 'Veure tots els jocs' })}
            </span>
            <span className="mt-1 block text-sm font-bold text-black/65 sm:text-base">
              {tr({ es: 'Sin registro · Sin tarjeta', en: 'No sign-up · No card', ca: 'Sense registre · Sense targeta' })}
            </span>
          </button>
          <p className="mt-4 text-sm text-white/50">
            {tr({
              es: `${juegos} juegos y ${examenes} exámenes, todos gratis.`,
              en: `${juegos} games and ${examenes} quizzes, all free.`,
              ca: `${juegos} jocs i ${examenes} exàmens, tots gratis.`,
            })}
          </p>

          <p className="mt-7 text-sm text-white/50">
            {tr({ es: '¿Prefieres apoyar el proyecto?', en: 'Rather support the project?', ca: 'Prefereixes donar suport al projecte?' })}{' '}
            <a href="#apoyar" className="font-bold text-white underline decoration-amber-400 underline-offset-4 transition-colors hover:text-amber-300">
              {tr({ es: 'Mira cómo puedes ayudar', en: 'See how you can help', ca: 'Mira com pots ajudar' })}
            </a>
          </p>
        </div>
      </section>

      {/* ── CÓMO AYUDAR ── */}
      <section id="apoyar" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-3xl px-5">
          <ComoAyudar tr={tr} localPath={localPath} />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-white/10 bg-[#0b1226] py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            {tr({ es: 'Preguntas frecuentes', en: 'Frequently asked questions', ca: 'Preguntes freqüents' })}
          </h2>
          <div className="mt-8 divide-y divide-white/10">
            {FAQ.map(item => (
              <details key={item.q.es} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-white">
                  {tr(item.q)}
                  <span className="shrink-0 text-xl text-white/50 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{tr(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CIERRE ── */}
      <section className="border-t border-white/10 bg-[#141b2e] py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            {tr({ es: '¿Lo probamos?', en: 'Shall we try it?', ca: 'Ho provem?' })}
          </h2>
          <p className="mt-3 text-white/70">
            {tr({
              es: 'Se tarda menos de dos minutos en configurarlo y tenerle aprendiendo.',
              en: 'It takes less than two minutes to set up and have them learning.',
              ca: 'Es triga menys de dos minuts a configurar-ho i tenir-lo aprenent.',
            })}
          </p>
          <button onClick={startFree} className="mt-7 w-full rounded-2xl bg-[#EDAE49] px-8 py-6 font-black text-black shadow-2xl shadow-amber-500/20 transition-all hover:scale-[1.02] hover:bg-amber-300 sm:w-auto sm:px-14">
            <span className="block text-2xl leading-tight sm:text-3xl">
              {tr({ es: 'Juega el reto de hoy', en: "Play today's challenge", ca: 'Juga el repte d\'avui' })}
            </span>
            <span className="mt-1 block text-sm font-bold text-black/65">
              {tr({ es: 'Gratis · Sin registro · Un minuto', en: 'Free · No sign-up · One minute', ca: 'Gratis · Sense registre · Un minut' })}
            </span>
          </button>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0b1226] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-sm text-white/50 sm:flex-row">
          <p className="flex items-center gap-1.5 font-black text-white"><img src="/favicon.svg" alt="Tuthor" className="h-4 w-4" /> Tuthor</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:ml-auto">
            <Link to={localPath('/profesores')} className="transition-colors hover:text-white">
              {tr({ es: 'Para profesores', en: 'For teachers', ca: 'Per a professors' })}
            </Link>
            <Link to={localPath('/recursos')} className="transition-colors hover:text-white">
              {tr({ es: 'Recursos gratis', en: 'Free resources', ca: 'Recursos gratis' })}
            </Link>
            <Link to={localPath('/info/juegos')} className="transition-colors hover:text-white">
              {tr({ es: 'Los juegos', en: 'The games', ca: 'Els jocs' })}
            </Link>
          </nav>
        </div>
        <PieLegal claro />
      </footer>

      {showAuth && (
        <AuthModal sitio="familias"
          onClose={() => { setShowAuth(false) }}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  )
}
