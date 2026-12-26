import { useState, useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import PortadaExamen from '../components/PortadaExamen'
import EnviarClase from '../components/EnviarClase'
import { PruebaEjemplos } from '../components/EjemplosExamen'
import { IconoIntro } from '../components/IntroJuego'
import { useGuardaExamen } from '../lib/useExamen'
import {
  nivelesDe, nivelIdsDe, TEXTOS_POR_EXAMEN, generarPartida, corregirRonda,
  notaExamen, preguntasSchema, categoriaDe,
} from '../lib/corrigeTexto'
import { TextoMarcable, ResumenRonda, RepasoFallos } from '../components/CorrigeTextoPiezas'
import SEOHead from '../components/SEOHead'
import QuizSchema from '../components/QuizSchema'
import { ArteJuego } from '../components/arte'
import { HudExamen, SiguienteExamen } from '../components/HudExamen'
import ResultadoExamen, { RepasoExamen } from '../components/ResultadoExamen'
import { sinEmoji } from '../lib/sinEmoji'

// Examen de Corrige el Texto: la misma mecánica que el juego —marcar las
// palabras mal escritas sin que nadie diga dónde están— pero sin reloj y con
// nota sobre 10. Cambia qué se mide: el juego premia leer bien Y deprisa; el
// examen, solo leer bien.
//
// Por qué no usa MechanicExam, como el resto de exámenes de juego: aquel
// cuenta diez rondas de acierto o fallo, y un texto no se acierta o se falla.
// Tiene cinco faltas, se pueden encontrar tres, y marcar una palabra buena
// tiene que restar. La nota sale de notaExamen() (lib/corrigeTexto.js).
//
// Un examen por idioma (EXAMEN_POR_IDIOMA): el castellano cuelga de Lengua y
// el inglés de Inglés, cada uno con su id, porque las tareas del profesor y el
// perfil van por id de examen. Esta base es la misma para los dos.

// Las mismas que MechanicExam da por un diez, para que un examen no valga más
// que otro según la mecánica.
const MONEDAS_MAX = 200
const JUEGO = '/juegos/corrige-el-texto'
// Date.now() se llama solo en manejadores de clic, pero el compilador de React
// no distingue un manejador del render cuando la función se referencia desde el
// JSX y lo marca como impuro. Envuelto aquí, el aviso desaparece sin mover la
// llamada de sitio, que es donde tiene que estar.
const ahora = () => Date.now()

const TX = {
  reglas: [
    ['📋', { es: `${TEXTOS_POR_EXAMEN} textos, sin reloj`, en: `${TEXTOS_POR_EXAMEN} texts, no timer`, ca: `${TEXTOS_POR_EXAMEN} textos, sense rellotge` },
      { es: 'Marca las palabras mal escritas. Te decimos cuántas hay, no dónde.', en: 'Mark the misspelled words. You are told how many, not where.', ca: "Marca les paraules mal escrites. Et diem quantes n'hi ha, no on són." }],
    ['🎯', { es: 'Nota sobre 10', en: 'Mark out of 10', ca: 'Nota sobre 10' },
      { es: 'Cuentan las faltas que encuentres. Cada palabra bien escrita que marques resta una.', en: 'Every mistake you find counts. Each correct word you mark takes one away.', ca: 'Compten les faltes que trobis. Cada paraula ben escrita que marquis en resta una.' }],
    ['💡', { es: 'Corrección tras cada texto', en: 'Review after each text', ca: 'Correcció després de cada text' },
      { es: 'Verás cada falta con su regla antes de pasar al siguiente.', en: 'You will see each mistake with its rule before moving on.', ca: 'Veuràs cada falta amb la seva regla abans de passar al següent.' }],
  ],
  nivel: { es: 'Elige tu nivel', en: 'Choose your level', ca: 'Tria el teu nivell' },
  volver: { es: 'Jugar al juego', en: 'Play the game', ca: 'Jugar al joc' },
  marcadas: { es: 'marcadas', en: 'marked', ca: 'marcades' },
  comprobar: { es: 'Comprobar', en: 'Check', ca: 'Comprovar' },
  notaTexto: { es: 'Nota de este texto', en: 'Mark for this text', ca: "Nota d'aquest text" },
  toca: { es: 'Toca las palabras mal escritas', en: 'Tap the misspelled words', ca: 'Toca les paraules mal escrites' },
  cambiar: { es: 'Cambiar de nivel', en: 'Change level', ca: 'Canviar de nivell' },
  encontradas: { es: 'Encontradas', en: 'Found', ca: 'Trobades' },
  escapadas: { es: 'Se escaparon', en: 'Missed', ca: "S'han escapat" },
  deMas: { es: 'Marcadas de más', en: 'Marked by mistake', ca: 'Marcades de més' },
  repetir: { es: '▶ Repetir con otros textos', en: '▶ Retry with other texts', ca: '▶ Repetir amb altres textos' },
  jugar: { es: 'Modo arcade 🔍', en: 'Arcade mode 🔍', ca: 'Mode arcade 🔍' },
}

const sumar = resultados => resultados.reduce((a, r) => ({
  encontrados: a.encontrados + r.encontrados,
  sinMarcar: a.sinMarcar + r.sinMarcar,
  deMas: a.deMas + r.deMas,
  total: a.total + r.total,
}), { encontrados: 0, sinMarcar: 0, deMas: 0, total: 0 })

export default function CorrigeElTextoExamenBase({ idioma, examId, title, sub, metaTitle, metaDesc, subjectSchema }) {
  const { lang, tr, localPath } = useLang()

  const [screen, setScreen] = useState('intro') // intro | leyendo | revision | end
  const [nivel, setNivel] = useState('medio')
  const [rondas, setRondas] = useState([])
  const [idx, setIdx] = useState(0)
  const [marcadas, setMarcadas] = useState(() => new Set())
  const [resultados, setResultados] = useState([])
  const [acabado, setAcabado] = useState(null) // lo que se guarda
  const inicioRef = useRef(0)
  useGuardaExamen(acabado)

  const metaPath = `/examen/${examId}`
  // El tema del juego en el mismo idioma: "volver al juego" tiene que abrir el
  // texto en la lengua del examen, no en la de la interfaz.
  const alJuego = { pathname: localPath(JUEGO), state: { tema: categoriaDe(idioma) } }
  const niveles = nivelesDe(idioma)
  const formato = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })

  // Preguntas de ejemplo para el JSON-LD, sacadas de dos textos sorteados.
  // Cambian en cada build, como en MechanicExam (ver su comentario): son
  // muestras del ejercicio, no un temario cerrado.
  const schema = useMemo(() => {
    const out = generarPartida('medio', [], idioma, 2).flatMap(r => preguntasSchema(r, lang)).slice(0, 12)
    return out.length ? out : undefined
  }, [idioma, lang])

  const seo = (
    <>
      <SEOHead title={tr(metaTitle)} description={tr(metaDesc)} path={metaPath} />
      <QuizSchema name={tr(metaTitle)} description={tr(metaDesc)} path={metaPath} lang={lang}
        subject={subjectSchema} level="secondary" questions={schema} />
    </>
  )

  function empezar(niv) {
    // Al repetir se evitan los textos del intento anterior: el mismo texto con
    // las faltas cambiadas de sitio ya no es un texto nuevo.
    setRondas(prev => generarPartida(niv, prev.map(r => r.id), idioma, TEXTOS_POR_EXAMEN))
    setNivel(niv)
    setIdx(0)
    setMarcadas(new Set())
    setResultados([])
    inicioRef.current = ahora()
    setScreen('leyendo')
  }

  function alternar(i) {
    if (screen !== 'leyendo') return
    setMarcadas(prev => {
      const s = new Set(prev)
      if (s.has(i)) s.delete(i); else s.add(i)
      return s
    })
  }

  function comprobar() {
    const r = corregirRonda(rondas[idx], marcadas)
    setResultados(prev => [...prev, { id: rondas[idx].id, ...r }])
    setScreen('revision')
  }

  function siguiente() {
    if (idx + 1 < rondas.length) {
      setIdx(i => i + 1)
      setMarcadas(new Set())
      setScreen('leyendo')
      return
    }
    // `resultados` ya trae el último texto: se añadió al comprobarlo.
    const nota = notaExamen(sumar(resultados))
    setAcabado({
      type: 'examen', game: examId, category: examId,
      score: Math.round(nota * 10), aciertos: nota, total: 10, passed: nota >= 5, // ya viene sobre 10
      coinsEarned: Math.round((nota / 10) * MONEDAS_MAX),
      timeSpent: Math.round((ahora() - inicioRef.current) / 1000),
    })
    setScreen('end')
  }

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {seo}
        <div className="max-w-md w-full">
          <PortadaExamen id={examId} path={metaPath} arte="corrige-el-texto" titulo={title} sub={sub} datos={[TX.reglas[0][1], TX.reglas[1][1]]} />
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-5">
            {TX.reglas.map(([emoji, t, d]) => (
              <div key={emoji} className="flex items-start gap-4">
                <IconoIntro emoji={emoji} />
                <div>
                  <p className="font-bold text-white text-sm">{tr(t)}</p>
                  <p className="text-white/50 text-xs mt-0.5">{tr(d)}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-3">{tr(TX.nivel)}</p>
          <div className="flex flex-col gap-3 mb-4">
            {nivelIdsDe(idioma).map(id => (
              <button key={id} onClick={() => empezar(id)}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#EDAE49]/50 rounded-2xl px-5 py-4 text-left transition-all flex items-center justify-between group">
                <div>
                  <p className="text-white font-bold">{niveles[id].emoji} {tr(niveles[id].label)}</p>
                  <p className="text-white/40 text-xs mt-0.5">{tr(niveles[id].hint)}</p>
                </div>
                <span className="text-white/30 group-hover:text-[#EDAE49] font-black text-lg transition-colors">→</span>
              </button>
            ))}
          </div>
          <Link to={alJuego.pathname} state={alJuego.state} className="block text-center text-white/40 hover:text-white/70 text-sm transition-colors">
            {tr(TX.volver)}
          </Link>
          <EnviarClase ancho className="mt-6" />
          <PruebaEjemplos id={examId} />
        </div>
      </div>
    )
  }

  if (screen === 'end') {
    const total = sumar(resultados)
    const nota = notaExamen(total)
    // El consejo depende de CÓMO se ha fallado, que es lo único útil que se le
    // puede decir a alguien con un seis.
    const msg = nota === 10
      ? { es: '¡Perfecto! No se te ha escapado ni una.', en: 'Perfect! Not a single one got past you.', ca: "Perfecte! No se t'ha escapat ni una." }
      : total.deMas > total.sinMarcar
        ? { es: 'Marcas de más: antes de tocar una palabra, asegúrate de que está mal.', en: 'Too many marks: before tapping a word, make sure it is wrong.', ca: "Marques de més: abans de tocar una paraula, assegura't que està malament." }
        : { es: 'Se te escapan faltas: lee más despacio, palabra por palabra.', en: 'Mistakes are slipping past: read more slowly, word by word.', ca: "Se t'escapen faltes: llegeix més a poc a poc, paraula per paraula." }
    return (
      <>
        {seo}
        <ResultadoExamen id={examId} titulo={`${sinEmoji(tr(title))} · ${tr(niveles[nivel].label)}`} actividad={acabado} mensaje={tr(msg)}
          dibujo={<ArteJuego slug="corrige-el-texto" className="w-full aspect-video block" />}
          datos={[
            { label: tr(TX.encontradas), value: total.encontrados, emoji: '✅' },
            { label: tr(TX.escapadas), value: total.sinMarcar, emoji: '🙈' },
            { label: tr(TX.deMas), value: total.deMas, emoji: '❌' },
          ]}
          onRepetir={() => empezar(nivel)} repetir={tr(TX.repetir)} acciones={[
            { label: tr(TX.cambiar), onClick: () => setScreen('intro') },
            { label: tr(TX.jugar), to: alJuego.pathname, state: alJuego.state },
          ]}>
          {/* La nota de cada texto por separado: una media esconde si el fallo
              fue un texto concreto o todos por igual. */}
          <RepasoExamen filas={resultados.map((r, i) => ({ bien: notaExamen(r) >= 5, texto: `${rondas[i].emoji} ${tr(rondas[i].titulo)}`, detalle: formato.format(notaExamen(r)) }))} />
        </ResultadoExamen>
      </>
    )
  }

  const ronda = rondas[idx]
  if (!ronda) return null
  const revisando = screen === 'revision'
  const res = revisando ? resultados[resultados.length - 1] : null

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {seo}
      <HudExamen titulo={sinEmoji(tr(title))} i={idx} total={rondas.length} resultados={resultados.map(r => notaExamen(r) >= 5)} corrigiendo={revisando}
        salir={{ onClick: () => setScreen('intro') }} ancho={904} />
      <div className="w-full max-w-[620px] lg:max-w-[904px] flex items-baseline justify-between gap-3 mb-2 px-1">
        <p className="text-white font-bold leading-snug min-w-0">{ronda.emoji} {tr(ronda.titulo)}</p>
        <p className="shrink-0 text-white/50 text-xs"><b className="text-white text-base tabular-nums">{marcadas.size}/{ronda.nErrores}</b> {tr(TX.marcadas)}</p>
      </div>
      <div className="w-full max-w-[620px] lg:max-w-[904px] lg:grid lg:grid-cols-[1fr_320px] lg:gap-6 lg:items-center">
        <TextoMarcable ronda={ronda} marcadas={marcadas} revisando={revisando} onAlternar={alternar} className="mb-3 lg:mb-0" />
        {revisando ? (
          <div className="space-y-2.5">
            <ResumenRonda res={res} />
            <p className="text-center text-sm font-bold text-white/70">
              {tr(TX.notaTexto)}: <span className={notaExamen(res) >= 5 ? 'text-green-400' : 'text-red-400'}>{formato.format(notaExamen(res))}</span>
            </p>
            <RepasoFallos ronda={ronda} marcadas={marcadas} />
            <SiguienteExamen ultima={idx + 1 >= rondas.length} onClick={siguiente} ancho={904} />
          </div>
        ) : (
          <div>
            <p className="text-white/60 text-sm text-center mb-3">{tr(TX.toca)}</p>
            <button type="button" onClick={comprobar} className="w-full py-3.5 rounded-xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
              {tr(TX.comprobar)}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
