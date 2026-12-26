// /juegos/quien-es-quien/cientificas — ¿Quién es quién? de 24 mujeres
// científicas, para el 11 de febrero y para todo el año. Aquí se juega
// preguntando, como con el tablero de verdad: se elige una pregunta de sí o no,
// se lee la respuesta y se tacha a las que no encajan. Al encontrarla se cuenta
// quién fue. Sin reloj: en clase se decide la pregunta entre todos.
//
// Es una variante de ¿Quién es Quién? (se guarda como tal, en el tema Historia
// de la ciencia), no un juego aparte del catálogo. Las cartas de papel y la
// sesión de clase están en /recursos/cientificas.
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CIENTIFICAS, CAMPOS, LUGARES, nombreDe } from '../data/cientificas'
import {
  NIVELES, RONDAS, POR_PREGUNTA, POR_FALLO, POR_RESBALON,
  aQuienTachar, camposDe, claveDe, cuandoDe, manoDePreguntas, montaRonda, porQueSeQueda, responde, textoPregunta, textoSabido, valorDe,
} from '../lib/cientificasJuego'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import Carta, { EtiquetasCampo, RetratoCampo } from '../components/cientificas/Carta'
import { IconoCampo, MedallaNobel } from '../components/cientificas/Campo'
import GameEndScreen from '../components/GameEndScreen'
import SelectorNivel from '../components/SelectorNivel'
import PantallaPartida from '../components/PantallaPartida'
import TerminarPartida from '../components/TerminarPartida'
import { ComoSeJuega, NivelBarras } from '../components/IntroJuego'
import { Bombilla, Diana } from '../components/Iconos'
import SEOEstatico from '../components/SEOEstatico'

const RUTA = '/juegos/quien-es-quien/cientificas'
const ABANICO = ['merian', 'johnson', 'marie_curie', 'maathai', 'hipatia']
const porId = id => CIENTIFICAS.find(c => c.id === id)

const TITULO = { es: '¿Quién es quién? de mujeres científicas', en: 'Who’s who? Women in science', ca: 'Qui és qui? de dones científiques' }

function IconoPregunta({ p }) {
  if (p.tipo === 'campo') return <IconoCampo campo={p.valor} className="w-5 h-5 sm:w-6 sm:h-6" />
  if (p.tipo === 'nobel') return <MedallaNobel className="w-5 h-5 sm:w-6 sm:h-6" />
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="w-5 h-5 sm:w-6 sm:h-6 shrink-0">
      {p.tipo === 'ano'
        ? <><rect x="3" y="4.500" width="18" height="17" rx="2.500" fill="#E8EAF4" /><path d="M3 7a2.500 2.500 0 0 1 2.500-2.500h13A2.500 2.500 0 0 1 21 7v3H3Z" fill="#D9413B" /><path d="M8 2.500v4M16 2.500v4" stroke="#8CA5E0" strokeWidth="2" strokeLinecap="round" /><path d="M7 14h3M12.500 14h4.500M7 17.800h3M12.500 17.800h2.500" stroke="#7B86A8" strokeWidth="1.800" strokeLinecap="round" /></>
        : <><path d="M12 22S4.500 14.600 4.500 9.500a7.500 7.500 0 0 1 15 0C19.500 14.600 12 22 12 22Z" fill="#E4574C" /><circle cx="12" cy="9.500" r="3" fill="#fff" /></>}
    </svg>
  )
}

// La ficha de la que acaban de descubrir
function Descubierta({ c, valor, ultima, onSeguir, lang, tr }) {
  const boton = useRef(null)
  useEffect(() => { boton.current?.focus({ preventScroll: true }) }, [])
  return (
    <div className="flex-1 grid place-items-center py-2">
      <div className="w-full max-w-3xl xl:max-w-5xl rounded-2xl border border-white/10 bg-[#141b2e] overflow-clip sm:grid sm:grid-cols-[minmax(0,17rem)_1fr] xl:grid-cols-[minmax(0,24rem)_1fr]">
        <RetratoCampo c={c} className="h-44 [@media(max-height:700px)]:h-36 sm:h-full sm:min-h-[19rem] xl:min-h-[27rem] w-full" />
        <div className="p-4 sm:p-6 xl:p-9 text-left self-center">
          <p className="text-[#EDAE49] font-bold text-sm xl:text-lg">{tr({ es: '¡La has encontrado!', en: 'You found her!', ca: 'L’has trobada!' })} +{valor} {tr({ es: 'puntos', en: 'points', ca: 'punts' })}</p>
          <h2 className="text-white font-black text-2xl sm:text-3xl xl:text-[2.6rem] leading-tight mt-0.5">{nombreDe(c, lang)}</h2>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-white/70 text-sm xl:text-lg mt-1.5">
            <EtiquetasCampo c={c} />
            <span>{camposDe(c, lang)}</span><span aria-hidden="true">·</span><span>{LUGARES[c.pais].nombre[lang]}, {cuandoDe(c, lang)}</span>
            {c.nobel && <span className="inline-flex items-center gap-1"><MedallaNobel className="w-4 h-4" />{tr({ es: 'Premio Nobel', en: 'Nobel Prize', ca: 'Premi Nobel' })}</span>}
          </p>
          <p className="text-white font-semibold text-[15px] sm:text-base xl:text-[1.35rem] leading-relaxed xl:leading-snug mt-3 xl:mt-5">{c.pista[lang]}</p>
          <p className="text-white/80 text-[14.5px] sm:text-[15px] xl:text-[1.2rem] leading-relaxed mt-2 xl:mt-3">{c.bio[lang]}</p>
          {/* En un móvil bajo la historia no cabe entera: el botón se queda a la vista */}
          <div className="mt-2 sm:mt-4 xl:mt-7 max-sm:sticky max-sm:bottom-0 max-sm:-mx-4 max-sm:-mb-4 max-sm:px-4 max-sm:pt-2 max-sm:pb-4 max-sm:bg-[#141b2e]">
            <button ref={boton} type="button" onClick={onSeguir}
              className="w-full sm:w-auto sm:px-8 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-base xl:text-lg py-3 xl:py-3.5 rounded-xl transition-colors">
              {ultima ? tr({ es: 'Ver el resultado', en: 'See the result', ca: 'Veure el resultat' }) : tr({ es: 'Siguiente científica', en: 'Next scientist', ca: 'Següent científica' })} →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Qué se pregunta, qué ha contestado y qué hay que tachar. En el móvil va debajo
// del tablero y mide siempre lo mismo: si no, las cartas cambiarían de sitio
// entre una pregunta y la siguiente.
function Panel({ sabido, pista, tachando, actual, datos, porTachar, quedan, mano, aviso, senalando, valor, fase, lang, tr, onPregunta, onPista, onSenalar }) {
  const boton = 'flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 hover:border-white/40 px-2 py-2 xl:py-2.5 text-white/85 hover:text-white font-bold text-[13px] xl:text-[15px] transition-colors'
  return (
    <div className="lg:w-[20rem] xl:w-[22rem] 2xl:w-[26rem] shrink-0 sticky bottom-0 lg:static -mx-2.5 sm:mx-0 px-2.5 sm:px-0 pt-1 pb-1.5 lg:p-0 bg-[#0b1020]/95 lg:bg-transparent">
      <div className="lg:rounded-2xl lg:border lg:border-white/10 lg:bg-[#141b2e] lg:p-4 xl:p-5 lg:h-full flex flex-col">
        {sabido.length > 0 && (
          <ul className="flex lg:flex-wrap gap-1 xl:gap-1.5 mb-1.5 lg:mb-4 overflow-x-auto [scrollbar-width:none]" aria-label={tr({ es: 'Lo que ya sabes', en: 'What you know', ca: 'El que ja saps' })}>
            {[...sabido].reverse().map(({ p, si }) => (
              <li key={claveDe(p)} className={`shrink-0 rounded-md px-1.5 xl:px-2 py-0.5 text-[11.5px] sm:text-[12.5px] xl:text-[14px] font-semibold ${si ? 'bg-emerald-400/15 text-emerald-200' : 'bg-white/[0.07] text-white/65'}`}>
                <span aria-hidden="true">{si ? '✓' : '✗'}</span><span className="sr-only">{si ? tr({ es: 'sí', en: 'yes', ca: 'sí' }) : 'no'}</span> {textoSabido(p, lang)}
              </li>
            ))}
          </ul>
        )}
        {pista && <p className="mb-1.5 lg:mb-4 rounded-lg border border-amber-300/30 bg-amber-300/10 px-2.5 py-1.5 xl:px-3.5 xl:py-2.5 text-white text-[12.5px] sm:text-sm xl:text-base leading-snug">{pista}</p>}

        <div className={`${pista ? 'min-h-[6rem]' : 'min-h-[7.6rem]'} sm:min-h-[8.5rem] lg:min-h-0`} aria-live="polite">
          {fase === 'hallada' ? (
            <p className="text-[#EDAE49] font-black text-2xl xl:text-4xl py-3">{tr({ es: '¡Es ella!', en: 'It’s her!', ca: 'És ella!' })}</p>
          ) : senalando ? (
            <p className="text-amber-200 font-bold text-base xl:text-xl leading-snug py-1.5">{tr({ es: 'Toca a la que crees que es', en: 'Tap the one you think it is', ca: 'Toca la que creus que és' })}</p>
          ) : tachando ? (
            <>
              <p className="text-white/80 text-sm sm:text-base xl:text-xl font-semibold leading-snug">{textoPregunta(actual.p, lang)}</p>
              <div className="flex lg:block items-center gap-3">
                <b className={`block text-4xl lg:text-6xl xl:text-7xl font-black leading-none lg:my-3 ${actual.si ? 'text-emerald-300' : 'text-rose-300'}`}>{actual.si ? tr({ es: 'Sí', en: 'Yes', ca: 'Sí' }) : 'No'}</b>
                <p className="text-white font-semibold text-[13.5px] sm:text-[15px] xl:text-lg leading-snug">
                  {datos
                    ? <>{tr({ es: 'Tacha a', en: 'Cross out', ca: 'Ratlla' })} {aQuienTachar(actual.p, actual.si, lang)}</>
                    : tr({ es: 'Tacha a las que no encajan', en: 'Cross out those who don’t fit', ca: 'Ratlla les que no hi encaixen' })}
                  <span className="block text-white/60 font-normal text-xs sm:text-[13px] xl:text-base">{porTachar.length === 1 ? tr({ es: 'Te falta 1', en: '1 to go', ca: 'Te’n falta 1' }) : tr({ es: `Te faltan ${porTachar.length}`, en: `${porTachar.length} to go`, ca: `Te’n falten ${porTachar.length}` })}</span>
                </p>
              </div>
              {aviso && <p role="status" className="mt-1 lg:mt-3 rounded-lg bg-rose-400/15 text-rose-100 px-2.5 py-1 xl:py-2 text-[12.5px] sm:text-sm xl:text-base font-semibold leading-snug">{aviso.texto}</p>}
            </>
          ) : (
            <>
              <p className={`font-bold text-sm sm:text-base xl:text-lg leading-snug mb-1.5 xl:mb-3 ${aviso ? 'text-rose-200' : pista ? 'text-white max-sm:hidden' : 'text-white'}`}>
                {aviso ? aviso.texto : sabido.length
                  ? tr({ es: `Quedan ${quedan.length}. ¿Qué preguntas ahora?`, en: `${quedan.length} left. What will you ask now?`, ca: `En queden ${quedan.length}. Què preguntes ara?` })
                  : tr({ es: 'Elige la pregunta que más descarte', en: 'Pick the question that rules out the most', ca: 'Tria la pregunta que més descarti' })}
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5 sm:gap-2 xl:gap-2.5">
                {mano.map(p => (
                  <button key={claveDe(p)} type="button" onClick={() => onPregunta(p)}
                    className="flex items-center gap-2 xl:gap-3 rounded-xl border border-white/15 bg-[#1b2440] hover:border-[#EDAE49] hover:bg-[#222d4f] px-2.5 sm:px-3.5 xl:px-4 py-1.5 sm:py-2.5 xl:py-3.5 text-left text-white font-bold text-[12.5px] sm:text-[15px] xl:text-[17px] leading-tight transition-colors min-h-[2.75rem]">
                    <IconoPregunta p={p} />{textoPregunta(p, lang)}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {fase !== 'hallada' && (
          <div className="flex lg:flex-col items-center lg:items-stretch gap-2 mt-1.5 lg:mt-auto lg:pt-4">
            {senalando
              ? <button type="button" onClick={() => onSenalar(false)} className={boton}>{tr({ es: 'Mejor pregunto otra cosa', en: 'I’d rather ask again', ca: 'Millor pregunto una altra cosa' })}</button>
              : (
                <>
                  {!pista && <button type="button" onClick={onPista} className={boton}><Bombilla className="w-4 h-4 xl:w-5 xl:h-5" />{tr({ es: 'Pista: qué hizo', en: 'Clue: what she did', ca: 'Pista: què va fer' })}</button>}
                  <button type="button" onClick={() => onSenalar(true)} className={boton}><Diana className="w-4 h-4 xl:w-5 xl:h-5" />{tr({ es: 'Ya sé quién es', en: 'I know who it is', ca: 'Ja sé qui és' })}</button>
                </>
              )}
            <p className="shrink-0 lg:order-first text-white/60 text-xs xl:text-base tabular-nums text-right lg:text-left leading-tight">{tr({ es: 'Vale', en: 'Worth', ca: 'Val' })} <b className="block lg:inline text-white text-base xl:text-xl font-black">{valor}</b><span className="hidden lg:inline"> {tr({ es: 'puntos', en: 'points', ca: 'punts' })}</span></p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function QuienEsQuienCientificas() {
  const { lang: idioma, tr, localPath } = useLang()
  const lang = idioma === 'en' || idioma === 'ca' ? idioma : 'es'
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [pantalla, setPantalla] = useState('intro') // intro | juego | fin
  const [nivel, setNivel] = useState('facil')
  const [ronda, setRonda] = useState(null)          // { n, secreta, tablero }
  const [fase, setFase] = useState('pregunta')      // pregunta | tacha | descubierta
  const [fuera, setFuera] = useState([])            // ids tachados
  const [mano, setMano] = useState([])
  const [actual, setActual] = useState(null)        // { p, si }: la última pregunta
  const [sabido, setSabido] = useState([])
  const [cuenta, setCuenta] = useState({ preguntas: 0, fallos: 0, resbalones: 0 })
  const [pista, setPista] = useState(false)
  const [senalando, setSenalando] = useState(false)
  const [aviso, setAviso] = useState(null)          // { id, texto }
  const [puntos, setPuntos] = useState(0)
  const [halladas, setHalladas] = useState([])      // [{ id, preguntas, valor }]
  const vistas = useRef([])                         // secretas de esta visita: no se repiten
  const inicio = useRef(0)
  const guardado = useRef(false)

  const datos = NIVELES[nivel].datos
  const quedan = ronda ? ronda.tablero.filter(c => !fuera.includes(c.id)) : []
  const porTachar = actual ? quedan.filter(c => responde(actual.p, c) !== actual.si) : []
  const valor = valorDe(nivel, cuenta)

  function abreRonda(n, niv) {
    if (vistas.current.length >= CIENTIFICAS.length) vistas.current = []
    const r = montaRonda(niv, vistas.current)
    vistas.current.push(r.secreta.id)
    setRonda({ ...r, n })
    setMano(manoDePreguntas(r.tablero))
    setFase('pregunta'); setFuera([]); setActual(null); setSabido([]); setPista(false); setSenalando(false); setAviso(null)
    setCuenta({ preguntas: 0, fallos: 0, resbalones: 0 })
  }

  function empieza(niv = nivel) {
    guardado.current = false
    inicio.current = Date.now()
    setNivel(niv); setPuntos(0); setHalladas([])
    abreRonda(1, niv)
    setPantalla('juego')
    window.scrollTo(0, 0)
  }
  useArranqueDirecto(() => empieza('facil'))

  // El aviso («Se queda: Wu nació en China») se borra solo
  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(null), 3200)
    return () => clearTimeout(t)
  }, [aviso])

  // Se guarda al llegar al final, por las cinco o con «Terminar partida»
  useEffect(() => {
    if (pantalla !== 'fin' || puntos <= 0 || !user || guardado.current) return
    guardado.current = true
    saveActivity(user.uid, {
      type: 'juego', game: 'quien-es-quien', category: 'ciencia', score: puntos, passed: true,
      timeSpent: Math.round((Date.now() - inicio.current) / 1000), coinsEarned: computeCoins('quien-es-quien', { score: puntos }),
      userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  }, [pantalla]) // eslint-disable-line react-hooks/exhaustive-deps

  function descubre(v = valor) {
    setPuntos(p => p + v)
    setHalladas(h => [...h, { id: ronda.secreta.id, preguntas: cuenta.preguntas, valor: v }])
    setSenalando(false); setAviso(null)
    setFase('hallada')
    setTimeout(() => setFase('descubierta'), 1100)
  }

  function pregunta(p) {
    const si = responde(p, ronda.secreta)
    setActual({ p, si })
    setSabido(s => [...s, { p, si }])
    setCuenta(c => ({ ...c, preguntas: c.preguntas + 1 }))
    setAviso(null); setSenalando(false)
    setFase('tacha')
  }

  function pidePista() {
    setPista(true)
    setCuenta(c => ({ ...c, preguntas: c.preguntas + 1 }))
  }

  function toca(c) {
    if (senalando) {
      setSenalando(false)
      if (c.id === ronda.secreta.id) return descubre()
      const f = [...fuera, c.id], q = quedan.filter(x => x.id !== c.id)
      setFuera(f)
      setAviso({ id: c.id, texto: tr({ es: `No es ${nombreDe(c, 'es')}: ${POR_FALLO} puntos menos`, en: `It isn’t ${nombreDe(c, 'en')}: ${POR_FALLO} points less`, ca: `No és ${nombreDe(c, 'ca')}: ${POR_FALLO} punts menys` }) })
      const v = { ...cuenta, fallos: cuenta.fallos + 1 }
      setCuenta(v)
      if (fase === 'pregunta') { if (q.length === 1) return descubre(valorDe(nivel, v)); setMano(manoDePreguntas(q)) }
      else if (!q.some(x => responde(actual.p, x) !== actual.si)) pasaTurno(q, v)
      return
    }
    if (fase === 'pregunta') return setAviso({ id: null, texto: tr({ es: 'Primero elige una pregunta', en: 'Pick a question first', ca: 'Primer tria una pregunta' }) })
    if (fase !== 'tacha') return
    if (responde(actual.p, c) === actual.si) { // encaja: se queda
      setAviso({ id: c.id, texto: `${tr({ es: 'Se queda', en: 'She stays', ca: 'Es queda' })}: ${porQueSeQueda(actual.p, c, lang)}` })
      if (!datos) setCuenta(x => ({ ...x, resbalones: x.resbalones + 1 }))
      return
    }
    setAviso(null)
    setFuera(f => [...f, c.id])
    if (porTachar.length === 1) pasaTurno(quedan.filter(x => x.id !== c.id), cuenta)
  }

  // Tachadas todas las que no encajaban: otra pregunta o, si solo queda una, es ella
  function pasaTurno(q, c) {
    if (q.length === 1) return descubre(valorDe(nivel, c))
    setMano(manoDePreguntas(q))
    setFase('pregunta')
  }

  function sigue() {
    if (ronda.n >= RONDAS) return setPantalla('fin')
    abreRonda(ronda.n + 1, nivel)
  }

  const seo = <SEOEstatico path={RUTA} />

  if (pantalla === 'intro') return <Intro seo={seo} nivel={nivel} setNivel={setNivel} empieza={empieza} lang={lang} tr={tr} localPath={localPath} />

  if (pantalla === 'fin') {
    const media = halladas.length ? (halladas.reduce((t, h) => t + h.preguntas, 0) / halladas.length).toLocaleString(lang, { maximumFractionDigits: 1 }) : '—'
    return (
      <>
        {seo}
        <GameEndScreen
          game="quien-es-quien" variante="cientificas" user={user} lang={lang} score={puntos}
          title={halladas.length >= RONDAS
            ? tr({ es: 'Has encontrado a las cinco', en: 'You found all five', ca: 'Has trobat les cinc' })
            : tr({ es: `Científicas encontradas: ${halladas.length}`, en: `Scientists found: ${halladas.length}`, ca: `Científiques trobades: ${halladas.length}` })}
          stats={[
            { label: tr({ es: 'Encontradas', en: 'Found', ca: 'Trobades' }), value: `${halladas.length}/${RONDAS}`, emoji: '🎯' },
            { label: tr({ es: 'Preguntas de media', en: 'Questions on average', ca: 'Preguntes de mitjana' }), value: media, emoji: '💡' },
          ]}
          shareText={tr({
            es: `He descubierto a ${halladas.length} científicas en ¿Quién es quién? 🔬 ¿Cuántas preguntas necesitas tú? https://www.tuthor.es${RUTA}`,
            en: `I found ${halladas.length} scientists in Who’s who? 🔬 How many questions do you need? https://www.tuthor.es/en${RUTA}`,
            ca: `He descobert ${halladas.length} científiques a Qui és qui? 🔬 Quantes preguntes necessites tu? https://www.tuthor.es/ca${RUTA}`,
          })}
          onPlayAgain={() => empieza(nivel)}
          secondaryActions={[{ label: tr({ es: 'Las historias de las 24', en: 'The stories of all 24', ca: 'Les històries de les 24' }), onClick: () => navigate(localPath('/recursos/cientificas#cientificas')) }, { label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(location.state?.backPath ?? '/juegos')) }]}
        >
          {halladas.length > 0 && (
            <ul className="mt-5 grid grid-cols-5 gap-1.5">
              {halladas.map(h => {
                const c = porId(h.id)
                return (
                  <li key={h.id} className="min-w-0">
                    <RetratoCampo c={c} className="aspect-square rounded-lg" />
                    <span className="block mt-1 text-[10.5px] leading-tight font-semibold text-white/75 [overflow-wrap:anywhere]">{nombreDe(c, lang)}</span>
                  </li>
                )
              })}
            </ul>
          )}
        </GameEndScreen>
      </>
    )
  }

  const estadoDe = c => {
    if (fase === 'hallada') return c.id === ronda.secreta.id ? 'esElla' : 'fuera'
    if (fuera.includes(c.id)) return 'fuera'
    if (aviso?.id === c.id) return 'tiembla'
    return senalando ? 'elegir' : null
  }
  const tachando = fase === 'tacha' && !senalando

  return (
    <PantallaPartida pantalla={nivel} corrigiendo={fase === 'descubierta'} className="relative z-10 mx-auto w-full max-w-[1240px] 2xl:max-w-[1560px] min-h-[calc(100vh-4rem)] flex flex-col px-2.5 sm:px-6 py-2 sm:py-3">
      {seo}
      <div className="flex items-start justify-between gap-3 mb-1 sm:mb-2">
        <SelectorNivel niveles={NIVELES} nivel={nivel} puntos={puntos} onCambiar={n => empieza(n)} />
        <div className="text-right leading-tight shrink-0">
          <p className="text-white font-black text-sm sm:text-base tabular-nums">{puntos} {tr({ es: 'puntos', en: 'points', ca: 'punts' })}</p>
          <p className="text-white/55 text-xs"><span className="hidden sm:inline">{tr({ es: 'Científica', en: 'Scientist', ca: 'Científica' })} </span>{tr({ es: `${ronda.n} de ${RONDAS}`, en: `${ronda.n} of ${RONDAS}`, ca: `${ronda.n} de ${RONDAS}` })} · <TerminarPartida onTerminar={() => setPantalla('fin')} /></p>
        </div>
      </div>

      {fase === 'descubierta' ? (
        <Descubierta c={ronda.secreta} valor={halladas[halladas.length - 1]?.valor ?? 0} ultima={ronda.n >= RONDAS} onSeguir={sigue} lang={lang} tr={tr} />
      ) : (
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-2.5 lg:gap-5">
          {/* El tablero llena lo que deja libre el panel: cabe en un móvil (con poca
              altura, en cuatro columnas) y en un proyector */}
          <div className={`flex-1 min-h-0 grid gap-1.5 sm:gap-2.5 grid-cols-3 auto-rows-[minmax(5.6rem,1fr)] sm:auto-rows-[minmax(8.5rem,1fr)] ${ronda.tablero.length > 9 ? 'sm:grid-cols-4 [@media(max-height:779px)]:grid-cols-4' : ''}`}>
            {ronda.tablero.map(c => (
              <Carta key={c.id} c={c} lang={lang} tr={tr} datos={datos} estado={estadoDe(c)} onClick={() => toca(c)} disabled={fase === 'hallada'} />
            ))}
          </div>

          <Panel {...{ sabido, pista: pista && ronda.secreta.pista[lang], tachando, actual, datos, porTachar, quedan, mano, aviso, senalando, valor, fase, lang, tr }}
            onPregunta={pregunta} onPista={pidePista} onSenalar={si => { setSenalando(si); setAviso(null) }} />
        </div>
      )}
    </PantallaPartida>
  )
}

function Intro({ seo, nivel, setNivel, empieza, lang, tr, localPath }) {
  const reglas = [
    [tr({ es: 'Hay una científica secreta', en: 'There is a secret scientist', ca: 'Hi ha una científica secreta' }),
      tr({ es: 'Está en el tablero. Elige una pregunta de sí o no: cuanto mejor parta el tablero, antes acabas.', en: 'She is on the board. Pick a yes-or-no question: the better it splits the board, the sooner you finish.', ca: 'És al tauler. Tria una pregunta de sí o no: com millor parteixi el tauler, abans acabes.' })],
    [tr({ es: 'Lee las cartas y tacha', en: 'Read the cards and cross out', ca: 'Llegeix les cartes i ratlla' }),
      tr({ es: 'Cada carta dice a qué se dedicó, dónde nació (con el nombre que tiene hoy el país) y en qué año. La medalla es un premio Nobel.', en: 'Each card says what she worked in, where she was born (using the country’s name today) and in which year. The medal is a Nobel Prize.', ca: 'Cada carta diu a què es va dedicar, on va néixer (amb el nom que té avui el país) i en quin any. La medalla és un premi Nobel.' })],
    [tr({ es: 'Cada pregunta resta', en: 'Each question costs points', ca: 'Cada pregunta resta' }),
      tr({
        es: `${POR_PREGUNTA} puntos por pregunta o pista y ${POR_FALLO} si señalas a la que no es. En difícil las cartas no llevan datos: hay que acordarse, y tachar a quien no toca resta ${POR_RESBALON}.`,
        en: `${POR_PREGUNTA} points per question or clue, and ${POR_FALLO} if you point at the wrong one. On hard the cards show no data: you have to remember, and crossing out the wrong person costs ${POR_RESBALON}.`,
        ca: `${POR_PREGUNTA} punts per pregunta o pista i ${POR_FALLO} si assenyales la que no és. En difícil les cartes no porten dades: cal recordar-les, i ratllar qui no toca resta ${POR_RESBALON}.`,
      })],
  ]
  return (
    <div className="relative z-10 px-4 py-6 sm:py-8">
      {seo}
      <div className="max-w-lg mx-auto">
        <div className="flex justify-center items-end mb-8" aria-hidden="true">
          {ABANICO.map((id, i) => (
            <span key={id} className="w-[21%] max-w-[104px] -mx-1.5 rounded-xl overflow-hidden border-2 border-[#0b1020] shadow-lg shadow-black/40"
              style={{ transform: `rotate(${(i - 2) * 7}deg) translateY(${Math.abs(i - 2) * 9 - (i === 2 ? 6 : 0)}px)`, zIndex: 5 - Math.abs(i - 2) }}>
              <RetratoCampo c={porId(id)} className="aspect-[4/5]" />
            </span>
          ))}
        </div>
        <div className="text-center mb-5">
          <p className="text-[#EDAE49] text-xs font-bold uppercase tracking-widest mb-2">{tr({ es: '11 de febrero · Mujer y niña en la ciencia', en: '11 February · Women and girls in science', ca: '11 de febrer · Dona i nena en la ciència' })}</p>
          <h1 className="text-3xl font-black text-white leading-tight">{TITULO[lang]}</h1>
          <p className="text-white/65 text-[15px] mt-2">{tr({ es: 'Pregunta, descarta y descubre a la científica secreta.', en: 'Ask, rule out and find the secret scientist.', ca: 'Pregunta, descarta i descobreix la científica secreta.' })}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {Object.entries(NIVELES).map(([id, n], i) => (
            <button key={id} type="button" aria-pressed={nivel === id} onClick={() => setNivel(id)}
              className={`rounded-xl border px-2 py-2.5 text-center transition-colors ${nivel === id ? 'border-[#EDAE49] bg-[#EDAE49]/10' : 'border-white/10 bg-[#141b2e] hover:border-white/30'}`}>
              <span className="flex items-center justify-center gap-1.5 text-white font-bold text-sm"><NivelBarras clave={id} i={i} />{tr(n.label)}</span>
              <span className="block text-white/50 text-[11px] leading-tight mt-0.5">{n.datos ? tr({ es: `${n.cartas} cartas`, en: `${n.cartas} cards`, ca: `${n.cartas} cartes` }) : tr({ es: 'Sin datos: de memoria', en: 'No data: from memory', ca: 'Sense dades: de memòria' })}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => empieza(nivel)} className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg py-4 rounded-2xl transition-colors">
          {tr({ es: 'Jugar', en: 'Play', ca: 'Jugar' })} →
        </button>
        <ComoSeJuega>
          <ol className="rounded-2xl border border-white/10 bg-[#141b2e] p-5 space-y-3.5">
            {reglas.map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="w-6 h-6 shrink-0 rounded-full bg-white/10 text-white text-xs font-black grid place-items-center">{i + 1}</span>
                <span><b className="block text-white text-sm">{t}</b><span className="block text-white/60 text-[13px] leading-relaxed">{d}</span></span>
              </li>
            ))}
          </ol>
        </ComoSeJuega>
      </div>

      <section className="max-w-4xl mx-auto mt-10">
        <h2 className="text-white font-black text-xl sm:text-2xl">{tr({ es: 'Las 24 científicas del juego', en: 'The 24 scientists in the game', ca: 'Les 24 científiques del joc' })}</h2>
        <p className="text-white/65 text-[15px] mt-1 mb-4">
          {tr({ es: 'De la Alejandría del siglo IV a los bosques de Kenia.', en: 'From 4th-century Alexandria to the forests of Kenya.', ca: 'De l’Alexandria del segle IV als boscos de Kenya.' })}{' '}
          <Link to={localPath('/recursos/cientificas')} className="text-[#EDAE49] font-bold hover:text-amber-300 underline underline-offset-2">{tr({ es: 'Sus historias, cartas para imprimir y una clase preparada', en: 'Their stories, printable cards and a ready-made lesson', ca: 'Les seves històries, cartes per imprimir i una classe preparada' })}</Link>
        </p>
        <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {CIENTIFICAS.map(c => (
            <li key={c.id}>
              <Link to={`${localPath('/recursos/cientificas')}#${c.id}`} className="group block rounded-xl overflow-hidden border border-white/10 bg-[#141b2e] hover:border-white/35 transition-colors h-full">
                <RetratoCampo c={c} className="aspect-[4/3] w-full" />
                <span className="block px-2 py-1.5">
                  <span className="block text-white font-bold text-[13px] leading-tight">{nombreDe(c, lang)}</span>
                  <span className="block text-white/55 text-[12px] leading-tight mt-0.5">{CAMPOS[c.campos[0]].nombre[lang]}: {c.tema[lang]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
