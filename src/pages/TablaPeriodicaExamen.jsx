import { useState, useMemo } from 'react'
import DondeVuelve from '../components/DondeVuelve'
import { useLocation, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import PortadaExamen from '../components/PortadaExamen'
import EnviarClase from '../components/EnviarClase'
import { PruebaEjemplos } from '../components/EjemplosExamen'
import ArteExamen from '../components/ArteExamen'
import CampoRespuesta from '../components/CampoRespuesta'
import { HudExamen, SiguienteExamen } from '../components/HudExamen'
import PreguntaOpciones from '../components/PreguntaOpciones'
import RespuestaExamen from '../components/RespuestaExamen'
import ResultadoExamen from '../components/ResultadoExamen'
import { useExamen } from '../lib/useExamen'
import { ELEMENTOS, TIPOS } from '../data/tablaperiodica'
import PageMeta from '../components/PageMeta'
import QuizSchema from '../components/QuizSchema'
import { skillsFor } from '../data/exerciseSkills'

const TOTAL = 10
const INTENTOS = 2

// ── Categorías simplificadas para pregunta "classify" ───────────────────────
const TIPO_A_CATEGORIA = {
  'gas-noble':            'gas-noble',
  'halogeno':             'halogeno',
  'no-metal':             'no-metal',
  'semimetal':            'semimetal',
  'metal-alcalino':       'metal',
  'metal-alcalinotérreo': 'metal',
  'metal-transicion':     'metal',
  'otro-metal':           'metal',
}
const CATEGORIAS = ['metal', 'no-metal', 'semimetal', 'gas-noble', 'halogeno']
const CATEGORIA_LABEL = {
  'metal':    { es: 'Metal',     en: 'Metal',      ca: 'Metall'   },
  'no-metal': { es: 'No metal',  en: 'Non-metal',  ca: 'No metall'},
  'semimetal':{ es: 'Semimetal', en: 'Metalloid',  ca: 'Semimetall'},
  'gas-noble':{ es: 'Gas noble', en: 'Noble gas',  ca: 'Gas noble'},
  'halogeno': { es: 'Halógeno',  en: 'Halogen',    ca: 'Halogen'  },
}

// ── Tipos de pregunta por nivel ──────────────────────────────────────────────
const Q_POOL = {
  primaria: [
    'symbol-to-name','symbol-to-name','symbol-to-name','symbol-to-name','symbol-to-name',
  ],
  eso: [
    'symbol-to-name','symbol-to-name','symbol-to-name',
    'name-to-symbol','name-to-symbol',
    'z-to-name','z-to-name',
    'classify',
  ],
  bachillerato: [
    'symbol-to-name','symbol-to-name',
    'name-to-symbol','name-to-symbol',
    'z-to-name','z-to-name',
    'classify','classify',
    'grupo','periodo',
  ],
}

const NIVEL_LABELS = {
  primaria:     { es:'Primaria',     en:'Primary',   ca:'Primària'   },
  eso:          { es:'ESO',          en:'Secondary', ca:'ESO'        },
  bachillerato: { es:'Bachillerato', en:'A-Level',   ca:'Batxillerat'},
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function normalize(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

function pickRandom(arr, n, exclude = []) {
  return shuffle(arr.filter(x => !exclude.includes(x))).slice(0, n)
}

function getNombre(e, lang) {
  return lang === 'en' ? e.nombreEn : lang === 'ca' ? e.nombreCa : e.nombre
}

function getCatLabel(cat, lang) {
  return lang === 'en' ? CATEGORIA_LABEL[cat].en : lang === 'ca' ? CATEGORIA_LABEL[cat].ca : CATEGORIA_LABEL[cat].es
}

// ── Generador de preguntas ───────────────────────────────────────────────────
function buildQuestion(elemento, qType, lang, todosLosElementos) {
  const nombre = getNombre(elemento, lang)
  const cat = TIPO_A_CATEGORIA[elemento.tipo]

  if (qType === 'symbol-to-name') {
    return {
      type: qType,
      elemento,
      pregunta: lang === 'en' ? 'What is the name of this element?' : lang === 'ca' ? 'Com es diu aquest element?' : '¿Cómo se llama este elemento?',
      inputType: 'text-nombre',
      correct: nombre,
      hint: `${TIPOS[elemento.tipo][lang === 'en' ? 'labelEn' : lang === 'ca' ? 'labelCa' : 'label']} · ${lang === 'en' ? 'Group' : lang === 'ca' ? 'Grup' : 'Grupo'} ${elemento.grupo}`,
    }
  }
  if (qType === 'name-to-symbol') {
    return {
      type: qType,
      elemento,
      pregunta: lang === 'en' ? 'What is the chemical symbol?' : lang === 'ca' ? 'Quin és el símbol químic?' : '¿Cuál es el símbolo químico?',
      inputType: 'text-symbol',
      correct: elemento.symbol,
      hint: `Z = ${elemento.z}`,
    }
  }
  if (qType === 'z-to-name') {
    return {
      type: qType,
      elemento,
      pregunta: lang === 'en' ? `Which element has atomic number Z = ${elemento.z}?` : lang === 'ca' ? `Quin element té número atòmic Z = ${elemento.z}?` : `¿Qué elemento tiene número atómico Z = ${elemento.z}?`,
      inputType: 'text-nombre',
      correct: nombre,
      hint: elemento.symbol,
    }
  }
  if (qType === 'classify') {
    const wrongCats = pickRandom(CATEGORIAS, 3, [cat])
    const opciones = shuffle([cat, ...wrongCats])
    return {
      type: qType,
      elemento,
      pregunta: lang === 'en' ? 'What type of element is this?' : lang === 'ca' ? 'Quin tipus d\'element és?' : '¿Qué tipo de elemento es?',
      inputType: 'choice',
      correct: cat,
      solucion: getCatLabel(cat, lang),
      opciones,
      hint: null,
    }
  }
  if (qType === 'grupo') {
    const allGrupos = [...new Set(todosLosElementos.map(e => e.grupo))]
    const wrongGrupos = pickRandom(allGrupos, 3, [elemento.grupo])
    const opciones = shuffle([elemento.grupo, ...wrongGrupos])
    return {
      type: qType,
      elemento,
      pregunta: lang === 'en' ? 'Which group is this element in?' : lang === 'ca' ? 'A quin grup pertany aquest element?' : '¿En qué grupo está este elemento?',
      inputType: 'choice-num',
      correct: elemento.grupo,
      solucion: `${lang === 'en' ? 'Group' : lang === 'ca' ? 'Grup' : 'Grupo'} ${elemento.grupo}`,
      opciones,
      hint: null,
    }
  }
  if (qType === 'periodo') {
    const wrongPeriodos = pickRandom([1,2,3,4,5,6,7], 3, [elemento.periodo])
    const opciones = shuffle([elemento.periodo, ...wrongPeriodos])
    return {
      type: qType,
      elemento,
      pregunta: lang === 'en' ? 'Which period is this element in?' : lang === 'ca' ? 'A quin període pertany aquest element?' : '¿En qué periodo está este elemento?',
      inputType: 'choice-num',
      correct: elemento.periodo,
      solucion: `${lang === 'en' ? 'Period' : lang === 'ca' ? 'Període' : 'Periodo'} ${elemento.periodo}`,
      opciones,
      hint: null,
    }
  }
}

// ── La casilla del elemento, como en la tabla ────────────────────────────────
// Con «?» en lo que se pregunta; al corregir se completa.
function Casilla({ q, pista, resuelta, lang }) {
  const e = q.elemento
  const ve = {
    z: resuelta || pista || q.type !== 'name-to-symbol',
    simbolo: resuelta || (q.type === 'z-to-name' ? pista : q.type !== 'name-to-symbol'),
    nombre: resuelta || (q.type !== 'symbol-to-name' && q.type !== 'z-to-name'),
  }
  // El color es el de su tipo: en «¿qué tipo es?» lo diría todo
  const color = q.type === 'classify' && !resuelta ? 'from-slate-600 to-slate-700' : TIPOS[e.tipo].color
  return (
    <div className={`shrink-0 w-28 h-32 sm:w-36 sm:h-40 rounded-2xl bg-gradient-to-br ${color} border border-white/20 flex flex-col items-center justify-between px-1.5 py-2 text-white`}>
      <span className="self-start pl-1.5 font-black text-lg sm:text-2xl leading-none tabular-nums">{ve.z ? e.z : '?'}</span>
      <span className="font-black text-5xl sm:text-6xl leading-none">{ve.simbolo ? e.symbol : '?'}</span>
      <span className="font-bold text-sm sm:text-base leading-tight">{ve.nombre ? getNombre(e, lang) : '?'}</span>
    </div>
  )
}

// ── Componente principal ─────────────────────────────────────────────────────
export default function TablaPeriodicaExamen() {
  const { tr, lang, localPath } = useLang()
  const location = useLocation()
  const { backPath, nivel: nivelInicial } = location.state || {}
  const en = lang === 'en', ca = lang === 'ca'

  const [nivelSel, setNivelSel] = useState(nivelInicial || null)
  const [vez, setVez] = useState(0) // cada repetición son otras preguntas
  const ex = useExamen({ id: 'tabla-periodica', total: TOTAL })
  const [aviso, setAviso] = useState(null)
  const [malas, setMalas] = useState([]) // opciones que ha probado y no eran

  const questions = useMemo(() => {
    if (!nivelSel) return []
    const filtrados = ELEMENTOS.filter(e => e.niveles.includes(nivelSel))
    const shuffled = shuffle(filtrados)
    const qTypePool = shuffle([...Q_POOL[nivelSel]])
    return shuffled.slice(0, TOTAL).map((el, i) => {
      const qType = qTypePool[i % qTypePool.length]
      return buildQuestion(el, qType, lang, filtrados)
    })
  }, [nivelSel, lang, vez]) // eslint-disable-line react-hooks/exhaustive-deps

  function limpia() { setAviso(null); setMalas([]) }
  function empieza(nivel) { limpia(); ex.reinicia(); setVez(v => v + 1); setNivelSel(nivel) }

  const q = questions[ex.i]
  const backTo = localPath(backPath ?? '/estudiar/quimica/tabla-periodica')

  function falla() {
    ex.fallo()
    if (ex.errores + 1 >= INTENTOS) return ex.contesta(false)
    setAviso(tr({ es: 'No es esa. ', en: 'Not that one. ', ca: 'No és aquesta. ' }) + (q.hint
      ? tr({ es: 'Pista: ', en: 'Hint: ', ca: 'Pista: ' }) + q.hint
      : tr({ es: 'Te queda otro intento.', en: 'You have one more try.', ca: 'Et queda un altre intent.' })))
  }

  function escribe(texto) {
    if (q.inputType === 'text-symbol') return normalize(texto) === normalize(q.correct) ? ex.contesta(true) : falla()
    const dado = ELEMENTOS.find(e => [e.nombre, e.nombreEn, e.nombreCa].some(n => normalize(n) === normalize(texto)))
    if (!dado) return setAviso(tr({ es: `No hay ningún elemento que se llame «${texto}»`, en: `There is no element called “${texto}”`, ca: `No hi ha cap element que es digui «${texto}»` }))
    if (dado === q.elemento) ex.contesta(true)
    else falla()
  }

  function elige(k) {
    if (q.opciones[k] === q.correct) return ex.contesta(true)
    setMalas(m => [...m, k])
    falla()
  }

  const pageMeta = <PageMeta
    title={en ? 'Periodic Table Exam' : ca ? 'Examen Taula Periòdica' : 'Examen Tabla Periódica'}
    description={en ? 'Identify elements by symbol, name or properties. Interactive periodic table exam on Tuthor.' : ca ? 'Identifica elements per símbols, nom o propietats. Examen interactiu de la taula periòdica.' : 'Identifica elementos por símbolo, nombre o propiedades. Examen interactivo de la tabla periódica.'}
    path="/examen/tabla-periodica" lang={lang} />
  const quizSchema = <QuizSchema
    teaches={skillsFor('encuentra-elemento', lang)}
    name={en ? 'Periodic Table Exam' : ca ? 'Examen Taula Periòdica' : 'Examen Tabla Periódica'}
    description={en ? 'Identify elements by symbol, name or properties. Interactive periodic table exam on Tuthor.' : ca ? 'Identifica elements per símbols, nom o propietats.' : 'Identifica elementos por símbolo, nombre o propiedades en la tabla periódica.'}
    path="/examen/tabla-periodica" lang={lang}
    subject={en ? 'Chemistry — Periodic Table' : ca ? 'Química — Taula Periòdica' : 'Química — Tabla Periódica'}
    level="secondary" />

  // ── SELECTOR DE NIVEL ──────────────────────────────────────────────────────
  if (!nivelSel) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {pageMeta}{quizSchema}
        <div className="max-w-sm w-full text-center">
          <PortadaExamen id="tabla-periodica" path="/examen/tabla-periodica" arte="encuentra-elemento"
            titulo={{ es: "Tabla Periódica", en: "Periodic Table", ca: "Taula Periòdica" }}
            sub={{ es: "Elige tu nivel y responde", en: "Choose your level and answer", ca: "Tria el teu nivell i respon" }} datos={[{ es: "10 preguntas", en: "10 questions", ca: "10 preguntes" }, { es: "Sin reloj", en: "No timer", ca: "Sense rellotge" }]} />
          <div className="flex flex-col gap-3">
            {Object.entries(NIVEL_LABELS).map(([key, labels]) => {
              const count = ELEMENTOS.filter(e => e.niveles.includes(key)).length
              const tipos = [...new Set(Q_POOL[key])].length
              return (
                <button key={key} onClick={() => empieza(key)}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-2xl px-6 py-4 text-left transition-all flex items-center justify-between group">
                  <div>
                    <p className="text-white font-bold">{lang === 'en' ? labels.en : lang === 'ca' ? labels.ca : labels.es}</p>
                    <p className="text-white/30 text-xs mt-0.5">
                      {count} {en ? 'elements' : ca ? 'elements' : 'elementos'} · {tr({ es: tipos === 1 ? '1 tipo de pregunta' : `${tipos} tipos de pregunta`, en: tipos === 1 ? '1 question type' : `${tipos} question types`, ca: `${tipos} tipus de pregunta` })}
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )
            })}
          </div>
          <EnviarClase ancho className="mt-6" />
          <Link to={backTo} className="inline-block text-center mt-6 text-white/30 hover:text-white/60 text-sm transition-colors">
            <DondeVuelve to={backTo} />
          </Link>
        </div>
        <PruebaEjemplos id="tabla-periodica" />
      </div>
    )
  }

  const titulo = `${tr({ es: 'Tabla Periódica', en: 'Periodic Table', ca: 'Taula Periòdica' })} · ${tr(NIVEL_LABELS[nivelSel])}`

  // ── RESULTADO ──────────────────────────────────────────────────────────────
  if (ex.acabado) {
    return (
      <>
        {pageMeta}{quizSchema}
        <ResultadoExamen id="tabla-periodica" titulo={titulo} resultados={ex.resultados} actividad={ex.acabado}
          dibujo={<ArteExamen id="tabla-periodica" emoji="⚗️" />} onRepetir={() => empieza(nivelSel)} acciones={[
            { label: tr({ es: 'Cambiar de nivel', en: 'Change level', ca: 'Canviar de nivell' }), onClick: () => empieza(null) },
            { label: <DondeVuelve to={backTo} />, to: backTo },
          ]} />
      </>
    )
  }

  // ── JUGANDO ────────────────────────────────────────────────────────────────
  if (!q) return null
  const bien = ex.resultados[ex.i]
  const casilla = <Casilla q={q} pista={ex.errores > 0} resuelta={ex.resuelta} lang={lang} />
  const dos = tr({ es: 'Dos intentos por pregunta', en: 'Two tries per question', ca: 'Dos intents per pregunta' })

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {pageMeta}
      <HudExamen titulo={titulo} i={ex.i} total={ex.total} resultados={ex.resultados} corrigiendo={ex.resuelta} salir={{ to: backTo }} reserva={0} />
      <div className="w-full max-w-[480px]">
        {q.opciones ? (
          <PreguntaOpciones dibujo={casilla} pregunta={q.pregunta} opciones={q.opciones.map(o => q.inputType === 'choice-num' ? o : getCatLabel(o, lang))}
            buena={ex.resuelta ? q.opciones.indexOf(q.correct) : null} malas={malas} onElegir={elige} aviso={aviso ?? dos}
            explicacion={`${getNombre(q.elemento, lang)}: ${q.solucion.toLowerCase()}`} />
        ) : (
          <>
            <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] px-4 py-3.5 sm:px-5 sm:py-4 flex items-center gap-4 sm:gap-6">
              {casilla}
              <p className="text-white font-bold text-lg leading-snug">{q.pregunta}</p>
            </div>
            <p role="status" className={`min-h-[1.25rem] text-center text-sm leading-tight font-bold my-2.5 ${aviso ? 'text-red-300' : 'text-white/35'}`}>{ex.resuelta ? '' : aviso ?? dos}</p>
            {ex.resuelta
              ? <RespuestaExamen bien={bien} respuesta={q.correct} dato={q.inputType === 'text-symbol' ? getNombre(q.elemento, lang) : q.elemento.symbol} />
              : <CampoRespuesta key={`${ex.i}-${ex.errores}`} largo={q.inputType === 'text-symbol' ? 3 : 50} onEnviar={escribe} placeholder={q.inputType === 'text-symbol'
                ? tr({ es: 'Símbolo…', en: 'Symbol…', ca: 'Símbol…' }) : tr({ es: 'Nombre del elemento…', en: 'Element name…', ca: 'Nom de l’element…' })} />}
          </>
        )}
      </div>
      {ex.resuelta && <SiguienteExamen ok={bien} ultima={ex.ultima} onClick={() => { limpia(); ex.sigue() }} />}
    </div>
  )
}
