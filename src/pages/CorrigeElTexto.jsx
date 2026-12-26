import { useState, useRef, useEffect, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import {
  nivelesDe, nivelIdsDe, TEXTOS_POR_PARTIDA, PENALIZACION,
  generarPartida, corregirRonda, tiempoFinal, puntosDe, formatoTiempo,
  categoriaDe, idiomaDeTema, EXAMEN_POR_IDIOMA,
} from '../lib/corrigeTexto'
import { TextoMarcable, ResumenRonda, RepasoFallos } from '../components/CorrigeTextoPiezas'
import SelectorIdioma from '../components/SelectorIdioma'
import GameEndScreen from '../components/GameEndScreen'
import { HudPartida } from '../components/RitmoPartida'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'

// Corrige el Texto: dos textos, todos los fallos marcados y el reloj como
// única nota. Lo que hace que se pueda puntuar solo por tiempo es que fallar
// también cuesta segundos — ver la explicación larga en lib/corrigeTexto.js.

const C = {
  // Sin idioma en el badge: el texto puede ir en castellano, inglés o catalán,
  // y eso lo dice el selector de la intro, que es donde se elige.
  badge:   { es: 'Lengua · Ortografía', en: 'Languages · Spelling', ca: 'Llengua · Ortografia' },
  title:   { es: '🔍 Corrige el Texto', en: '🔍 Spot the Mistakes', ca: '🔍 Corregeix el Text' },
  sub:     { es: 'Dos textos, todos los fallos, el reloj corriendo', en: 'Two texts, every mistake, clock running', ca: 'Dos textos, tots els errors, el rellotge corrent' },
  queEs:   { es: '¿De qué va?', en: 'What is it about?', ca: 'De què va?' },
  q1:      { es: 'Sale un texto con algunas palabras mal escritas. Tócalas todas y dale a comprobar.', en: 'A text appears with some misspelled words. Tap them all and check.', ca: 'Surt un text amb algunes paraules mal escrites. Toca-les totes i comprova.' },
  q2:      { es: 'Te decimos cuántos fallos hay, pero no dónde están ni de qué tipo son. Eso es corregir.', en: 'We tell you how many mistakes there are, but not where or what kind. That is proofreading.', ca: 'Et diem quants errors hi ha, però no on són ni de quin tipus. Això és corregir.' },
  q3:      { es: 'Solo cuenta el tiempo. Cada fallo que se te escape suma 10 segundos, y cada palabra buena que marques, otros 10. Así que ir rápido sin mirar sale caro.', en: 'Only time counts. Every mistake you miss adds 10 seconds, and every correct word you mark adds 10 more. Rushing without looking is expensive.', ca: 'Només compta el temps. Cada error que se t\'escapi suma 10 segons, i cada paraula bona que marquis, 10 més. Anar de pressa sense mirar surt car.' },
  q4:      { es: 'Los fallos cambian de sitio en cada partida: el mismo texto nunca se corrige dos veces igual.', en: 'The mistakes move every game: the same text is never proofread the same way twice.', ca: 'Els errors canvien de lloc a cada partida: el mateix text no es corregeix mai dues vegades igual.' },
  nivel:   { es: 'Elige nivel', en: 'Choose a level', ca: 'Tria nivell' },
  texto:   { es: 'Texto', en: 'Text', ca: 'Text' },
  de:      { es: 'de', en: 'of', ca: 'de' },
  fallos:  { es: 'fallos que buscar', en: 'mistakes to find', ca: 'errors a buscar' },
  marcadas:{ es: 'marcadas', en: 'marked', ca: 'marcades' },
  comprobar:{ es: 'Comprobar', en: 'Check', ca: 'Comprovar' },
  siguiente:{ es: 'Siguiente texto →', en: 'Next text →', ca: 'Text següent →' },
  verResultado:{ es: 'Ver resultado', en: 'See result', ca: 'Veure resultat' },
  escapados:{ es: 'Se te escaparon', en: 'Missed', ca: "Se t'han escapat" },
  deMas:   { es: 'Marcadas de más', en: 'Marked by mistake', ca: 'Marcades de més' },
  penal:   { es: 'de penalización', en: 'penalty', ca: 'de penalització' },
  sinPenal:{ es: 'Sin penalización: texto perfecto', en: 'No penalty: perfect text', ca: 'Sense penalització: text perfecte' },
  end:     { es: 'Tiempo final', en: 'Final time', ca: 'Temps final' },
  tReal:   { es: 'Reloj', en: 'Clock', ca: 'Rellotge' },
  tFinal:  { es: 'Con penalización', en: 'With penalty', ca: 'Amb penalització' },
  aciertos:{ es: 'Fallos cazados', en: 'Mistakes caught', ca: 'Errors caçats' },
  back:    { es: '← Volver', en: '← Back', ca: '← Tornar' },
  examen:  { es: '📝 Hacer el examen', en: '📝 Take the exam', ca: "📝 Fer l'examen" },
}
const T = (k, l) => C[k]?.[l] ?? C[k]?.es ?? k
const tr3 = (o, l) => o?.[l] ?? o?.es ?? ''

function IntroScreen({ onStart, l, idiomaInicial = l }) {
  const [nivel, setNivel] = useState('facil')
  const [idioma, setIdioma] = useState(idiomaInicial)
  const NIVELES = nivelesDe(idioma)
  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <CabeceraJuego slug="corrige-el-texto" badge={T('badge', l)} titulo={T('title', l)} sub={T('sub', l)} />


        <SelectorIdioma valor={idioma} onCambio={setIdioma} l={l}
          etiqueta={{ es: 'Idioma del texto', en: 'Language of the text', ca: 'Idioma del text' }} />

        <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-2 px-1">{T('nivel', l)}</p>
        <div className="space-y-2 mb-4">
          {nivelIdsDe(idioma).map(id => (
            <button key={id} onClick={() => setNivel(id)}
              className={`w-full text-left px-4 py-3 rounded-2xl border transition-colors ${
                nivel === id ? 'border-[#EDAE49] bg-[#EDAE49]/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
              <p className="text-white font-black text-sm">{tr3(NIVELES[id].label, l)}</p>
              <p className="text-white/50 text-xs mt-0.5">{tr3(NIVELES[id].hint, l)}</p>
            </button>
          ))}
        </div>

        <button onClick={() => onStart(nivel, idioma)}
          className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
          ▶ {tr3({ es: 'Empezar', en: 'Start', ca: 'Començar' }, l)}
        </button>
        <ComoSeJuega>
          <div className="space-y-2 text-white/70 text-sm"><p>{T('q1', l)}</p>
          <p>{T('q2', l)}</p>
          <p>{T('q3', l)}</p>
          <p>{T('q4', l)}</p></div>
        </ComoSeJuega>
      </div>
    </div>
  )
}

export default function CorrigeElTexto() {
  const { lang, localPath } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const backPath = location.state?.backPath
  // Si se llega desde una tarea del catálogo, el tema dice en qué idioma va el
  // texto (Lengua → castellano, Inglés → inglés). Sin tema, el de la interfaz.
  const idiomaInicial = idiomaDeTema(location.state?.tema) ?? l

  const [screen, setScreen] = useState('intro')
  const [nivel, setNivel] = useState('facil')
  // El idioma del TEXTO, no el de la interfaz. Es una elección: cada lengua
  // tiene su banco y sus propias faltas.
  const [idioma, setIdioma] = useState(idiomaInicial)
  const [rondas, setRondas] = useState([])
  const [idx, setIdx] = useState(0)
  // Índices de token marcados en el texto actual. Set nuevo en cada cambio
  // para que React vea el cambio de referencia.
  const [marcadas, setMarcadas] = useState(() => new Set())
  const [segundos, setSegundos] = useState(0)
  const [resultados, setResultados] = useState([])

  const timerRef = useRef(null)
  const vistosRef = useRef([])

  const empezar = useCallback((niv, idi = 'es') => {
    const p = generarPartida(niv, vistosRef.current, idi)
    vistosRef.current = p.map(r => r.id)
    setNivel(niv)
    setIdioma(idi)
    setRondas(p)
    setIdx(0)
    setMarcadas(new Set())
    setSegundos(0)
    setResultados([])
    setScreen('jugando')
  }, [])

  // El reloj corre SOLO mientras se marca. Durante la corrección está parado:
  // leer por qué fallaste no debería costar puntos, o nadie la leería.
  useEffect(() => {
    if (screen !== 'jugando') return
    timerRef.current = setInterval(() => setSegundos(s => s + 1), 1000)
    return () => clearInterval(timerRef.current)
  }, [screen])

  const ronda = rondas[idx] ?? null

  function alternar(i) {
    if (screen !== 'jugando') return
    setMarcadas(prev => {
      const s = new Set(prev)
      if (s.has(i)) s.delete(i); else s.add(i)
      return s
    })
  }

  function comprobar() {
    const { encontrados, sinMarcar, deMas } = corregirRonda(ronda, marcadas)
    setResultados(r => [...r, { id: ronda.id, encontrados, sinMarcar, deMas }])
    setScreen('revision')
  }

  function siguiente() {
    if (idx + 1 < rondas.length) {
      setIdx(i => i + 1)
      setMarcadas(new Set())
      setScreen('jugando')
      return
    }
    terminar()
  }

  function terminar() {
    clearInterval(timerRef.current)
    setScreen('end')
    const total = resultados.reduce((a, r) => ({
      encontrados: a.encontrados + r.encontrados,
      sinMarcar: a.sinMarcar + r.sinMarcar,
      deMas: a.deMas + r.deMas,
    }), { encontrados: 0, sinMarcar: 0, deMas: 0 })
    const final = tiempoFinal({ segundos, ...total })
    const pts = puntosDe(final)
    if (user) {
      saveActivity(user.uid, {
        type: 'juego', game: 'corrige-el-texto', category: categoriaDe(idioma),
        score: pts, timeSpent: segundos,
        coinsEarned: computeCoins('corrige-el-texto', { score: pts }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    }
  }

  useEffect(() => () => clearInterval(timerRef.current), [])

  const seo = {
    es: { title: 'Corrige el Texto — Juego de ortografía: encuentra las faltas', desc: 'Dos textos con faltas escondidas: tildes, b/v, g/j, h muda, ll/y y homófonos como tuvo y tubo. Marca todas las palabras mal escritas contrarreloj. Los fallos cambian en cada partida. También en inglés y en catalán.', path: '/juegos/corrige-el-texto' },
    en: { title: 'Spot the Mistakes — spelling game', desc: 'Two short texts with hidden spelling mistakes, in English, Spanish or Catalan: double letters, silent letters, their and there, and more. Mark every misspelled word against the clock. The mistakes move every game.', path: '/en/juegos/corrige-el-texto' },
    ca: { title: "Corregeix el Text — joc d'ortografia", desc: 'Dos textos amb faltes amagades, en català, castellà o anglès: accents, ela geminada, h muda, b/v i homòfons. Marca totes les paraules mal escrites contrarellotge. Els errors canvien a cada partida.', path: '/ca/juegos/corrige-el-texto' },
  }[l]

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(() => empezar(nivel, idioma))

  if (screen === 'intro') {
    return (<><SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} /><IntroScreen onStart={empezar} l={l} idiomaInicial={idiomaInicial} /></>)
  }

  if (screen === 'end') {
    const total = resultados.reduce((a, r) => ({
      encontrados: a.encontrados + r.encontrados,
      sinMarcar: a.sinMarcar + r.sinMarcar,
      deMas: a.deMas + r.deMas,
    }), { encontrados: 0, sinMarcar: 0, deMas: 0 })
    const final = tiempoFinal({ segundos, ...total })
    const pts = puntosDe(final)
    const limpio = total.sinMarcar === 0 && total.deMas === 0
    const msg = {
      es: limpio ? '¡Ni una falta se te escapó! 🔍' : total.sinMarcar <= 2 ? 'Muy buena vista' : 'Vuelve a leer más despacio',
      en: limpio ? 'Not a single one got past you! 🔍' : total.sinMarcar <= 2 ? 'Sharp eye' : 'Try reading more slowly',
      ca: limpio ? 'No se t\'ha escapat cap falta! 🔍' : total.sinMarcar <= 2 ? 'Molt bona vista' : 'Torna a llegir més a poc a poc',
    }[l]
    const shareText = l === 'en'
      ? `I proofread two texts in ${formatoTiempo(final)} in Spot the Mistakes 🔍 — can you beat me? https://tuthor.es/juegos/corrige-el-texto`
      : l === 'ca'
        ? `He corregit dos textos en ${formatoTiempo(final)} a Corregeix el Text 🔍 — pots superar-me? https://tuthor.es/juegos/corrige-el-texto`
        : `He corregido dos textos en ${formatoTiempo(final)} en Corrige el Texto 🔍 — ¿puedes superarme? https://tuthor.es/juegos/corrige-el-texto`
    // El examen se ofrece al acabar, que es cuando uno sabe si está para nota.
    // Solo en los idiomas que lo tienen (el catalán no: ver EXAMEN_POR_IDIOMA).
    const examen = EXAMEN_POR_IDIOMA[idioma]
    const secondary = [
      ...(examen ? [{ label: T('examen', l), onClick: () => navigate(localPath(`/examen/${examen}`)) }] : []),
      ...(backPath ? [{ label: T('back', l), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="corrige-el-texto" emoji="🔍" title={`${T('end', l)} · ${formatoTiempo(final)}`}
        score={pts} message={msg}
        stats={[
          { label: T('tReal', l), value: formatoTiempo(segundos), emoji: '⏱️' },
          { label: T('aciertos', l), value: total.encontrados, emoji: '✅' },
          { label: T('escapados', l), value: total.sinMarcar, emoji: '🙈' },
          { label: T('deMas', l), value: total.deMas, emoji: '❌' },
        ]}
        shareText={shareText} user={user} lang={l}
        onPlayAgain={() => empezar(nivel, idioma)} secondaryActions={secondary} />
    )
  }

  if (!ronda) return null

  const revisando = screen === 'revision'
  const res = revisando ? resultados[resultados.length - 1] : null
  const penal = res ? PENALIZACION * (res.sinMarcar + res.deMas) : 0

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-3 sm:px-4 py-4">
      <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />

      {/* Cuántos fallos hay se dice siempre. Sin el número, el jugador no sabe
          nunca si ha terminado, y con el reloj encima eso es agobio y no
          lectura. */}
      <HudPartida niveles={nivelesDe(idioma)} nivel={nivel} onCambiarNivel={n => empezar(n, idioma)} fase={revisando ? 'fallo' : 'jugando'}
        cifra={`${marcadas.size}/${ronda.nErrores}`} unidad={T('marcadas', l)} reloj={formatoTiempo(segundos)} onTerminar={() => setScreen('intro')} />
      <p className="w-full max-w-[620px] lg:max-w-[904px] mb-1 px-1 text-white font-bold leading-snug">
        <span className="text-white/40 text-xs font-normal uppercase tracking-widest mr-2">{ronda.emoji} {T('texto', l)} {idx + 1} {T('de', l)} {TEXTOS_POR_PARTIDA}</span>
        {tr3(ronda.titulo, l)}
      </p>
      <p className="w-full max-w-[620px] lg:max-w-[904px] mb-2 px-1 text-white/60 text-sm">
        {tr3({ es: `Toca las palabras mal escritas: hay ${ronda.nErrores}`, en: `Tap the misspelled words: there are ${ronda.nErrores}`, ca: `Toca les paraules mal escrites: n’hi ha ${ronda.nErrores}` }, l)}
      </p>

      <div className="w-full max-w-[620px] lg:max-w-[904px] lg:grid lg:grid-cols-[1fr_320px] lg:gap-6 lg:items-center">
      <TextoMarcable ronda={ronda} marcadas={marcadas} revisando={revisando} onAlternar={alternar} className="mb-3 lg:mb-0" />

      {!revisando && (
        <button onClick={comprobar}
          className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
          {T('comprobar', l)}
        </button>
      )}

      {revisando && (
        <div className="space-y-3">
          <ResumenRonda res={res} />

          <p className="text-center text-sm font-bold">
            {penal > 0
              ? <span className="text-orange-400">+{penal}s {T('penal', l)}</span>
              : <span className="text-green-400">✓ {T('sinPenal', l)}</span>}
          </p>

          <RepasoFallos ronda={ronda} marcadas={marcadas} />

          {/* Siempre a la vista: con muchos fallos la lista no cabe en un móvil */}
          <button onClick={siguiente}
            className="sticky bottom-3 w-full py-3.5 rounded-2xl shadow-lg shadow-black/50 bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
            {idx + 1 < rondas.length ? T('siguiente', l) : T('verResultado', l)}
          </button>
        </div>
      )}
      </div>
    </div>
  )
}
