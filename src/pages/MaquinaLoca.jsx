import { useState, useRef, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta, nuevoCodigo, codigoValido, limpiaCodigo, puntosPareja, MAQUINAS_PAREJA, idiomaDeCodigo } from '../lib/maquinaLoca'
import { aprenderGuardado, guardaAprender, aprenderOpciones, NOMBRE_IDIOMA, NOMBRE_PROPIO, IDIOMA_UI } from '../lib/maquinaLocaIdiomas'
import PreguntaMaquina from '../components/maquinaLoca/PreguntaMaquina'
import PartidaPareja from '../components/maquinaLoca/PartidaPareja'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, ComoSeJuega, NivelBarras } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// La Máquina Loca (inglés · instrucciones). Al entrar se juega solo; desde la
// partida se puede pasar a jugar en pareja (uno ve la máquina y otro el
// manual) o ver cómo se juega con la clase (el directo de los retos, con el
// examen maquina-loca-test). Ver lib/maquinaLoca.
const PERFIL = 'rapido'
const PF = PERFILES[PERFIL]
const GUIA = 'tuthor_maquina_guia' // ya ha hecho la primera ronda guiada

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[maquina-loca] los niveles de la pantalla no coinciden con NIVELES')
}
// «Aprender: English · Català»: las órdenes salen en el idioma que se aprende;
// el resto de la pantalla, en el de la web. Se recuerda por idioma de la web.
function SelectorAprender({ aprender, onCambia }) {
  const { lang, tr } = useLang()
  return (
    <div className="flex items-center justify-center gap-1.5 text-xs">
      <span className="text-white/45">{tr({ es: 'Aprender:', en: 'Learn:', ca: 'Aprendre:' })}</span>
      {aprenderOpciones(lang).map(id => (
        <button key={id} onClick={() => onCambia(id)} aria-pressed={aprender === id}
          className={`px-2.5 py-1 rounded-full font-bold transition-colors ${aprender === id ? 'bg-[#EDAE49] text-black' : 'bg-white/5 border border-white/15 text-white/60 hover:text-white'}`}>
          {NOMBRE_PROPIO[id]}
        </button>
      ))}
    </div>
  )
}

const guiaHecha = () => { try { return localStorage.getItem(GUIA) === '1' } catch { return true } }

export default function MaquinaLoca() {
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const codigoUrl = limpiaCodigo(params.get('pareja') ?? '')

  // intro | playing | end | pareja (menú) | parejaJuego | parejaFin | clase
  const [screen, setScreen] = useState(codigoValido(codigoUrl) ? 'pareja' : 'intro')
  const [nivel, setNivel] = useState('facil')
  const [aciertos, setAciertos] = useState(0)
  const [streak, setStreak] = useState(0)
  const [ronda, setRonda] = useState(null)
  const [guia, setGuia] = useState(false)
  const [jugado, setJugado] = useState(0)
  const [pareja, setPareja] = useState({ codigo: codigoValido(codigoUrl) ? codigoUrl : '', rol: null, res: null })
  const nivelRef = useRef('facil')
  const [aprender, setAprender] = useState(() => aprenderGuardado(lang))
  const aprenderRef = useRef(aprender)
  const idiomaTxt = tr(NOMBRE_IDIOMA[aprender])
  const aciertosRef = useRef(0)

  // En desarrollo, ?escena=calle|libros|maquina fija el escenario para revisarlo
  const escenaDev = import.meta.env.DEV ? (params.get('escena') || undefined) : undefined
  const next = niv => { setRonda({ ...genRonda(niv, { escena: escenaDev, idioma: aprenderRef.current }), uid: Math.random() }) }

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => { setGuia(false); next(nivelRef.current) },
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'maquina-loca', category: 'instructions',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('maquina-loca', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  const startGame = (niv = 'facil') => {
    setNivel(niv); nivelRef.current = niv
    setScreen('playing')
    aciertosRef.current = 0
    setAciertos(0); setStreak(0); setJugado(0)
    // La primera vez de todas, la primera ronda va guiada
    setGuia(!guiaHecha())
    empezar()
    next(niv)
  }

  const cambiaAprender = id => {
    setAprender(id); aprenderRef.current = id; guardaAprender(lang, id)
    if (screen === 'playing') startGame(nivelRef.current)
  }

  function responder(hechas) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    const bien = esCorrecta(ronda, hechas)
    if (guia) { try { localStorage.setItem(GUIA, '1') } catch { /* sin almacenamiento */ } }
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien, ronda.orden.pasos.length)
  }

  const finPareja = res => {
    const pts = puntosPareja(res.maquinas, res.segundos, res.fallos)
    setPareja(p => ({ ...p, res: { ...res, pts } }))
    setScreen('parejaFin')
    if (user) {
      saveActivity(user.uid, {
        type: 'juego', game: 'maquina-loca', category: 'instructions',
        score: pts, timeSpent: res.segundos,
        coinsEarned: computeCoins('maquina-loca', { score: pts }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    }
  }
  const salirPareja = () => {
    setParams({}, { replace: true })
    setPareja({ codigo: '', rol: null, res: null })
    startGame(nivelRef.current)
  }

  const seo = {
    title: tr({ es: 'La Máquina Loca — Juego de instrucciones en inglés (solo, en pareja o con la clase)', en: 'The Crazy Machine — English instructions game (solo, in pairs or with the class)', ca: 'La Màquina Boja — Joc d’instruccions en anglès (sol, en parella o amb la classe)' }),
    desc: tr({
      es: 'Arregla una máquina siguiendo órdenes en inglés: colores, formas, preposiciones (under, next to) y condiciones. Solo, en pareja hablando en inglés o con la clase en directo. Gratis.',
      en: 'Fix a machine by following orders in English: colours, shapes, prepositions (under, next to) and conditions. Solo, in pairs talking in English or live with the class. Free.',
      ca: 'Arregla una màquina seguint ordres en anglès: colors, formes, preposicions (under, next to) i condicions. Sol, en parella parlant en anglès o amb la classe en directe. Gratis.',
    }),
    path: '/juegos/maquina-loca',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  // Cambiar de modo (solo, pareja, clase) es cambiar de pantalla sin cambiar
  // de ruta: se vuelve arriba a mano (el scroll es del body, ver EmpezarArriba).
  useEffect(() => { document.body.scrollTop = 0; window.scrollTo(0, 0) }, [screen])

  const marco = hijos => (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-3 sm:px-4 py-4">{head}{hijos}</div>
  )

  if (screen === 'intro') {
    return marco(
      <div className="max-w-md w-full py-4">
        <CabeceraJuego slug="maquina-loca"
          badge={tr({ es: `Instrucciones en ${idiomaTxt}`, en: `Instructions in ${idiomaTxt}`, ca: `Instruccions en ${idiomaTxt}` })}
          titulo={tr({ es: '🤖 La Máquina Loca', en: '🤖 The Crazy Machine', ca: '🤖 La Màquina Boja' })}
          sub={tr({ es: `Lee la orden en ${idiomaTxt} y arregla la máquina`, en: `Read the order in ${idiomaTxt} and fix the machine`, ca: `Llegeix l’ordre en ${idiomaTxt} i arregla la màquina` })} />
        <div className="mb-3"><SelectorAprender aprender={aprender} onCambia={cambiaAprender} /></div>
        <button onClick={() => startGame('facil')} className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
          {tr({ es: '▶ Jugar', en: '▶ Play', ca: '▶ Jugar' })}
        </button>
        <button onClick={() => setScreen('pareja')} className="w-full mt-2 py-3 rounded-2xl bg-white/5 border border-white/15 text-white font-bold">
          👥 {tr({ es: 'Jugar con un compañero', en: 'Play with a partner', ca: 'Jugar amb un company' })}
        </button>
        <ComoSeJuega>
          <div className="space-y-2 text-white/70 text-sm">
            <p>{tr({ es: `Sale una orden en ${idiomaTxt} y la máquina: botones de colores y formas, dos luces, una palanca, una rueda y una pantalla. Cumple la orden tocando la máquina. En fácil son colores y formas («Press the red button»); en medio, sitios y pasos seguidos («Press the button under the screen, then turn the wheel»); en difícil, condiciones («If the green light is on…»). A veces, en vez de la máquina, sale una calle o una mesa con libros: «The bank is the building opposite the yellow building with three windows. Go into the bank» o «Pass me the book under the thick red book». El nombre no se ve: hay que encontrarlo por la descripción.`, en: `An order in ${idiomaTxt} appears with the machine: coloured buttons of different shapes, two lights, a lever, a wheel and a screen. Carry out the order by touching the machine. Easy is colours and shapes; medium, positions and steps; hard, conditions. Sometimes, instead of the machine, you get a street or a table with books: «The bank is the building opposite the yellow building with three windows. Go into the bank» or «Pass me the book under the thick red book». The name is not shown: you find it from the description.`, ca: `Surt una ordre en ${idiomaTxt} i la màquina: botons de colors i formes, dues llums, una palanca, una roda i una pantalla. Compleix l’ordre tocant la màquina. En fàcil són colors i formes; en mitjà, llocs i passos seguits; en difícil, condicions. De vegades, en lloc de la màquina, surt un carrer o una taula amb llibres: «The bank is the building opposite the yellow building with three windows. Go into the bank» o «Pass me the book under the thick red book». El nom no es veu: cal trobar-lo per la descripció.` })}</p>
            <p>{tr({ es: `En pareja, uno ve la máquina y el otro el manual: tenéis que hablar en ${idiomaTxt} para arreglarla. Con la clase, el profe la lanza en la pizarra y cada uno la arregla en su móvil.`, en: `In pairs, one sees the machine and the other has the manual: you have to talk in ${idiomaTxt} to fix it. With the class, the teacher puts it on the board and everyone fixes it on their phone.`, ca: `En parella, un veu la màquina i l’altre el manual: heu de parlar en ${idiomaTxt} per arreglar-la. Amb la classe, el profe la llança a la pissarra i cadascú l’arregla al mòbil.` })}</p>
            <p>{tr({ es: 'Arriba eliges qué idioma aprender: las órdenes salen en ese idioma (inglés, castellano o catalán) y lo demás, en el de la web. Los ejemplos de aquí están en inglés.', en: 'At the top you choose which language to learn: the orders appear in that language (English, Spanish or Catalan) and everything else stays in the language of the site. The examples here are in English.', ca: 'A dalt tries quina llengua vols aprendre: les ordres surten en aquesta llengua (anglès, castellà o català) i la resta, en la del web. Els exemples d’aquí són en anglès.' })}</p>
            <p className="text-white/40 text-xs pt-1">⏱️ {PF.base}s · {tr({ es: `Acierto +10 · Fallo −${PF.porFallo}s`, en: `Correct +10 · Wrong −${PF.porFallo}s`, ca: `Encert +10 · Error −${PF.porFallo}s` })}</p>
          </div>
        </ComoSeJuega>
      </div>
    )
  }

  if (screen === 'end') {
    const pts = aciertos * 10
    const msg = tr({
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Máquinas arregladas!' : '¡Ingeniera/o de élite!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Machines fixed!' : 'Top engineer!',
      ca: aciertos === 0 ? 'Continua practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Màquines arreglades!' : 'Enginyer/a d’elit!',
    })
    return (
      <GameEndScreen game="maquina-loca" emoji="🤖" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'órdenes cumplidas', en: 'orders done', ca: 'ordres complertes' }), value: aciertos, emoji: '✅' },
          { label: tr({ es: 'segundos', en: 'seconds', ca: 'segons' }), value: jugado, emoji: '⏱️' }]}
        shareText={tr({
          es: `He arreglado ${aciertos} máquinas en ${idiomaTxt} en La Máquina Loca 🤖 — ¿puedes superarme? https://tuthor.es/juegos/maquina-loca`,
          en: `I fixed ${aciertos} machines in The Crazy Machine 🤖 — can you beat me? https://tuthor.es/en/juegos/maquina-loca`,
          ca: `He arreglat ${aciertos} màquines en ${idiomaTxt} a La Màquina Boja 🤖 — em pots superar? https://tuthor.es/ca/juegos/maquina-loca`,
        })}
        user={user} lang={l}
        onPlayAgain={() => startGame(nivel)}
        secondaryActions={[{ label: tr({ es: '👥 Jugar con un compañero', en: '👥 Play with a partner', ca: '👥 Jugar amb un company' }), onClick: () => setScreen('pareja') }]} />
    )
  }

  if (screen === 'pareja') {
    return marco(<MenuPareja codigo={pareja.codigo} nivel={nivel} aprender={aprender}
      onEmpieza={(codigo, rol) => { setPareja({ codigo, rol, res: null }); setParams({ pareja: codigo }, { replace: true }); setScreen('parejaJuego') }}
      onVolver={salirPareja} />)
  }

  if (screen === 'parejaJuego') {
    return marco(<PartidaPareja key={pareja.codigo + pareja.rol} codigo={pareja.codigo} rol={pareja.rol} onFin={finPareja} onSalir={salirPareja} />)
  }

  if (screen === 'parejaFin' && pareja.res) {
    const { pts, segundos, fallos } = pareja.res
    const parejaTxt = tr(NOMBRE_IDIOMA[idiomaDeCodigo(pareja.codigo)])
    return (
      <GameEndScreen game="maquina-loca" emoji="🤝" title={tr({ es: '¡Las cinco arregladas!', en: 'All five fixed!', ca: 'Les cinc arreglades!' })} score={pts}
        message={tr({ es: `Lo habéis conseguido hablando en ${parejaTxt}`, en: `You did it by talking in ${parejaTxt}`, ca: `Ho heu aconseguit parlant en ${parejaTxt}` })}
        stats={[{ label: tr({ es: 'máquinas', en: 'machines', ca: 'màquines' }), value: MAQUINAS_PAREJA, emoji: '🤖' },
          { label: tr({ es: 'segundos', en: 'seconds', ca: 'segons' }), value: segundos, emoji: '⏱️' },
          ...(pareja.rol === 'maquina' ? [{ label: tr({ es: 'fallos', en: 'mistakes', ca: 'errades' }), value: fallos, emoji: '⚡' }] : [])]}
        shareText={tr({ es: `Hemos arreglado La Máquina Loca hablando en ${parejaTxt} 🤖 https://tuthor.es/juegos/maquina-loca`, en: `We fixed The Crazy Machine by talking in ${parejaTxt} 🤖 https://tuthor.es/en/juegos/maquina-loca`, ca: `Hem arreglat La Màquina Boja parlant en ${parejaTxt} 🤖 https://tuthor.es/ca/juegos/maquina-loca` })}
        user={user} lang={l}
        onPlayAgain={() => { setPareja({ codigo: '', rol: null, res: null }); setParams({}, { replace: true }); setScreen('pareja') }}
        playAgainLabel={tr({ es: '👥 Otra en pareja', en: '👥 Another in pairs', ca: '👥 Una altra en parella' })}
        secondaryActions={[{ label: tr({ es: '▶ Jugar solo', en: '▶ Play solo', ca: '▶ Jugar sol' }), onClick: salirPareja }]} />
    )
  }

  if (screen === 'clase') {
    return marco(
      <div className="max-w-md w-full py-4">
        <button onClick={() => setScreen('playing')} className="text-white/40 hover:text-white/70 text-sm mb-4">{tr({ es: '← Volver a jugar', en: '← Back to the game', ca: '← Tornar a jugar' })}</button>
        <h2 className="text-white text-2xl font-black mb-2">📺 {tr({ es: 'Con toda la clase', en: 'With the whole class', ca: 'Amb tota la classe' })}</h2>
        <p className="text-white/70 text-sm mb-3">{tr({ es: 'Un concurso de instrucciones en directo: la pizarra enseña la orden (o el profe la lee en voz alta) y cada alumno arregla la máquina en su móvil. Gana quien lo hace bien y más rápido.', en: 'A live instructions contest: the board shows the order (or the teacher reads it aloud) and every student fixes the machine on their phone. The fastest correct answer wins.', ca: 'Un concurs d’instruccions en directe: la pissarra mostra l’ordre (o el profe la llegeix en veu alta) i cada alumne arregla la màquina al mòbil. Guanya qui ho fa bé i més ràpid.' })}</p>
        <ol className="list-decimal pl-5 space-y-1.5 text-white/80 text-sm mb-4">
          <li>{tr({ es: 'El profe, en su clase: «Mandar a la clase» → «Jugar ahora en la pizarra» → La Máquina Loca.', en: 'The teacher, in their class: “Send to the class” → “Play now on the board” → The Crazy Machine.', ca: 'El profe, a la seva classe: «Enviar a la classe» → «Jugar ara a la pissarra» → La Màquina Boja.' })}</li>
          <li>{tr({ es: 'Los alumnos entran en tuthor.es/reto con el código, sin cuenta.', en: 'Students go to tuthor.es/reto and enter the code, no account needed.', ca: 'Els alumnes entren a tuthor.es/reto amb el codi, sense compte.' })}</li>
        </ol>
        <Link to={localPath('/profesores')} className="block w-full text-center py-3 rounded-xl bg-[#EDAE49] text-black font-black mb-2">{tr({ es: 'Soy profe: ver cómo empezar', en: 'I’m a teacher: how to start', ca: 'Soc profe: veure com començar' })}</Link>
        <Link to={localPath('/reto')} className="block w-full text-center py-3 rounded-xl bg-white/5 border border-white/15 text-white font-bold">{tr({ es: 'Soy alumno: tengo un código', en: 'I’m a student: I have a code', ca: 'Soc alumne: tinc un codi' })}</Link>
      </div>
    )
  }

  if (!ronda) return null
  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'
  return marco(
    <>
      <HudPartida niveles={DIFS} nivel={nivel} onCambiarNivel={startGame} puntos={aciertos * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />
      <div className="w-full max-w-[480px]">
        <div className="mb-2"><SelectorAprender aprender={aprender} onCambia={cambiaAprender} /></div>
        <PreguntaMaquina key={ronda.uid} ronda={ronda} revelado={isResult} onResponder={responder} guia={guia} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button onClick={() => setScreen('pareja')} className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 text-sm font-bold">👥 {tr({ es: 'Con un compañero', en: 'With a partner', ca: 'Amb un company' })}</button>
          <button onClick={() => setScreen('clase')} className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 text-sm font-bold">📺 {tr({ es: 'Con la clase', en: 'With the class', ca: 'Amb la classe' })}</button>
        </div>
      </div>
    </>
  )
}

// Crear o unirse a una partida en pareja, y elegir papel.
function MenuPareja({ codigo: inicial, nivel, aprender, onEmpieza, onVolver }) {
  const { tr, localPath } = useLang()
  const [codigo, setCodigo] = useState(inicial)
  const [escrito, setEscrito] = useState('')
  const [nivelNuevo, setNivelNuevo] = useState(nivel)
  const [qr, setQr] = useState(null)
  // El idioma va en el código: al unirse manda el del código, no el elegido
  const idiomaPareja = codigo ? idiomaDeCodigo(codigo) : aprender
  const txt = tr(NOMBRE_IDIOMA[idiomaPareja])
  const ui = IDIOMA_UI(idiomaPareja)
  const enlace = codigo ? `${window.location.origin}${localPath('/juegos/maquina-loca')}?pareja=${codigo}` : ''
  useEffect(() => {
    if (!enlace || inicial) return
    let vivo = true
    import('qrcode').then(m => m.default.toDataURL(enlace, { width: 360, margin: 1 })).then(u => { if (vivo) setQr(u) }).catch(() => {})
    return () => { vivo = false }
  }, [enlace, inicial])

  return (
    <div className="max-w-md w-full py-2">
      <button onClick={onVolver} className="text-white/40 hover:text-white/70 text-sm mb-3">{tr({ es: '← Jugar solo', en: '← Play solo', ca: '← Jugar sol' })}</button>
      <h2 className="text-white text-2xl font-black mb-1">👥 {tr({ es: 'Con un compañero', en: 'With a partner', ca: 'Amb un company' })}</h2>
      <p className="text-white/60 text-sm mb-4">{tr({ es: `Dos móviles. Uno ve la máquina; el otro, el manual para arreglarla. No os enseñéis la pantalla: habladlo en ${txt}.`, en: `Two phones. One sees the machine; the other has the manual to fix it. Don’t show each other your screens: talk in ${txt}.`, ca: `Dos mòbils. Un veu la màquina; l’altre, el manual per arreglar-la. No us ensenyeu la pantalla: parleu-ho en ${txt}.` })}</p>

      {!codigo ? (
        <>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-3">
            <p className="text-white font-bold mb-2">{tr({ es: 'Crear partida', en: 'Create a game', ca: 'Crear partida' })}</p>
            <div className="flex gap-1.5 mb-3">
              {Object.entries(DIFS).map(([id, d]) => (
                <button key={id} onClick={() => setNivelNuevo(id)} className={`flex-1 py-2 rounded-lg text-xs font-bold ${nivelNuevo === id ? 'bg-white/15 text-white' : 'text-white/45 bg-white/[0.03]'}`}><NivelBarras clave={id} className="w-4 h-4 inline -mt-0.5 mr-1" />{tr(d.label)}</button>
              ))}
            </div>
            <button onClick={() => setCodigo(nuevoCodigo(nivelNuevo, Math.random, aprender))} className="w-full py-3 rounded-xl bg-[#EDAE49] text-black font-black">{tr({ es: 'Crear código', en: 'Create code', ca: 'Crear codi' })}</button>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <p className="text-white font-bold mb-2">{tr({ es: 'Tengo un código', en: 'I have a code', ca: 'Tinc un codi' })}</p>
            <div className="flex gap-2">
              <input value={escrito} onChange={e => setEscrito(limpiaCodigo(e.target.value))} placeholder="ABCD1" autoCapitalize="characters"
                className="flex-1 min-w-0 text-center text-xl font-black tracking-widest rounded-xl bg-black/30 border border-white/15 py-2 text-white outline-none focus:border-amber-300" />
              <button disabled={!codigoValido(escrito)} onClick={() => setCodigo(escrito)} className="px-4 rounded-xl bg-white/15 text-white font-bold disabled:opacity-30">{tr({ es: 'Entrar', en: 'Join', ca: 'Entrar' })}</button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-3 text-center">
            <p className="text-white/50 text-xs uppercase tracking-widest">{tr({ es: 'Código de la partida', en: 'Game code', ca: 'Codi de la partida' })}</p>
            <p className="text-white text-4xl font-black tracking-[0.3em] my-1">{codigo}</p>
            {qr && <img src={qr} alt="" className="w-36 h-36 mx-auto rounded-lg my-2" />}
            {!inicial && <p className="text-white/50 text-xs">{tr({ es: 'Tu compañero abre La Máquina Loca → «Jugar con un compañero» → «Tengo un código». O que escanee el QR.', en: 'Your partner opens The Crazy Machine → “Play with a partner” → “I have a code”. Or scans the QR.', ca: 'El teu company obre La Màquina Boja → «Jugar amb un company» → «Tinc un codi». O que escanegi el QR.' })}</p>}
          </div>
          <p className="text-white font-bold text-center mb-2">{tr({ es: '¿Qué te toca? (el otro, lo contrario)', en: 'Which one are you? (your partner takes the other)', ca: 'Què et toca? (l’altre, el contrari)' })}</p>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => onEmpieza(codigo, 'maquina')} className="rounded-2xl bg-sky-500/15 border border-sky-400/40 p-4 text-white">
              <span className="block text-4xl mb-1">👁️</span><span className="font-black" lang={idiomaPareja}>{ui.veoMaquina}</span>
            </button>
            <button onClick={() => onEmpieza(codigo, 'manual')} className="rounded-2xl bg-amber-500/15 border border-amber-400/40 p-4 text-white">
              <span className="block text-4xl mb-1">📖</span><span className="font-black" lang={idiomaPareja}>{ui.tengoManual}</span>
            </button>
          </div>
        </>
      )}
    </div>
  )
}
