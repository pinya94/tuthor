import { useState } from 'react'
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
import SEOHead from '../components/SEOHead'

// ── Examen: Punto de Equilibrio ──────────────────────────────────────────────
// Umbral de rentabilidad (Economía de la Empresa, 2º Bach): Q = CF / (P − CVu).
//
// No usa el componente genérico ExamenMC porque la pregunta central pide
// CALCULAR y escribir el número (como en un examen real), no elegir entre
// opciones — perdía el sentido si se convertía en test de 4 respuestas.
//
// Los números se generan al revés (se fija primero Q y el margen unitario, y
// de ahí se derivan CF/P/CVu) para que la respuesta sea siempre un entero
// exacto — con fórmulas económicas, redondear "a ojo" genera discusiones
// sobre si tocaba redondear hacia arriba, y eso no es lo que se examina aquí.
//
// Tres tipos de pregunta para no ser un simple "aplica la fórmula":
//  - calcula-q: la pregunta clásica — dados CF/P/CVu, escribe las unidades de
//    equilibrio.
//  - beneficio: dado un nº de unidades vendidas, ¿la empresa gana, pierde o
//    ni gana ni pierde? Refuerza qué significa estar por encima/debajo de Q.
//  - conceptual: preguntas de sensibilidad sin calculadora (si sube CF, ¿sube
//    o baja el punto de equilibrio?) — lo que de verdad se pregunta en
//    examen además del cálculo puro.

const EXAM_TOTAL = 10

const RANGOS = {
  facil:   { margenRango: [5, 20], qRango: [10, 60], qPaso: 10, tipos: ['calcula-q'] },
  medio:   { margenRango: [3, 40], qRango: [20, 300], qPaso: 5, tipos: ['calcula-q', 'calcula-q', 'beneficio'] },
  dificil: { margenRango: [2, 60], qRango: [50, 900], qPaso: 1, tipos: ['calcula-q', 'beneficio', 'conceptual'] },
}

const NIVEL_LABEL = {
  facil:   { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
  medio:   { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
  dificil: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
}

const CONCEPTUALES = [
  {
    pregunta: { es: 'Suben los costes fijos (CF) y todo lo demás no cambia. El punto de equilibrio…', en: 'Fixed costs (FC) go up and everything else stays the same. The break-even point…', ca: 'Pugen els costos fixos (CF) i tota la resta no canvia. El punt d\'equilibri…' },
    opciones: { es: ['Sube', 'Baja', 'No cambia'], en: ['Goes up', 'Goes down', 'Stays the same'], ca: ['Puja', 'Baixa', 'No canvia'] },
    correcta: 0,
    explicacion: { es: 'Q = CF / margen: si CF aumenta y el margen no cambia, Q aumenta.', en: 'Q = FC / margin: if FC increases and the margin stays the same, Q increases.', ca: 'Q = CF / marge: si CF augmenta i el marge no canvia, Q augmenta.' },
  },
  {
    pregunta: { es: 'Sube el precio de venta (P) y todo lo demás no cambia. El punto de equilibrio…', en: 'The selling price (P) goes up and everything else stays the same. The break-even point…', ca: 'Puja el preu de venda (P) i tota la resta no canvia. El punt d\'equilibri…' },
    opciones: { es: ['Sube', 'Baja', 'No cambia'], en: ['Goes up', 'Goes down', 'Stays the same'], ca: ['Puja', 'Baixa', 'No canvia'] },
    correcta: 1,
    explicacion: { es: 'Un precio mayor ensancha el margen (P − CVu), y Q = CF / margen baja.', en: 'A higher price widens the margin (P − VCu), so Q = FC / margin goes down.', ca: 'Un preu més alt eixampla el marge (P − CVu), i Q = CF / marge baixa.' },
  },
  {
    pregunta: { es: 'Sube el coste variable unitario (CVu) y todo lo demás no cambia. El punto de equilibrio…', en: 'The unit variable cost (VCu) goes up and everything else stays the same. The break-even point…', ca: 'Puja el cost variable unitari (CVu) i tota la resta no canvia. El punt d\'equilibri…' },
    opciones: { es: ['Sube', 'Baja', 'No cambia'], en: ['Goes up', 'Goes down', 'Stays the same'], ca: ['Puja', 'Baixa', 'No canvia'] },
    correcta: 0,
    explicacion: { es: 'Un CVu mayor estrecha el margen (P − CVu), y Q = CF / margen sube.', en: 'A higher VCu narrows the margin (P − VCu), so Q = FC / margin goes up.', ca: 'Un CVu més alt estreny el marge (P − CVu), i Q = CF / marge puja.' },
  },
  {
    pregunta: { es: 'Vender por debajo del punto de equilibrio significa que la empresa…', en: 'Selling below the break-even point means the company…', ca: 'Vendre per sota del punt d\'equilibri vol dir que l\'empresa…' },
    opciones: { es: ['Pierde dinero', 'Gana dinero', 'Ni gana ni pierde'], en: ['Loses money', 'Makes money', 'Breaks even'], ca: ['Perd diners', 'Guanya diners', 'Ni guanya ni perd'] },
    correcta: 0,
    explicacion: { es: 'Por debajo de Q, los ingresos no llegan a cubrir los costes fijos y variables: hay pérdidas.', en: 'Below Q, revenue does not cover fixed and variable costs: there is a loss.', ca: 'Per sota de Q, els ingressos no arriben a cobrir els costos fixos i variables: hi ha pèrdues.' },
  },
  {
    pregunta: { es: 'Vender exactamente en el punto de equilibrio significa que el beneficio es…', en: 'Selling exactly at the break-even point means profit is…', ca: 'Vendre exactament al punt d\'equilibri vol dir que el benefici és…' },
    opciones: { es: ['Cero', 'Máximo', 'Negativo'], en: ['Zero', 'Maximum', 'Negative'], ca: ['Zero', 'Màxim', 'Negatiu'] },
    correcta: 0,
    explicacion: { es: 'Por definición, en Q los ingresos igualan exactamente a los costes totales: beneficio = 0.', en: 'By definition, at Q revenue exactly equals total costs: profit = 0.', ca: 'Per definició, a Q els ingressos igualen exactament els costos totals: benefici = 0.' },
  },
  {
    pregunta: { es: 'El margen de contribución unitario es…', en: 'The unit contribution margin is…', ca: 'El marge de contribució unitari és…' },
    opciones: {
      es: ['Precio de venta − coste variable unitario', 'Precio de venta − costes fijos', 'Costes fijos ÷ unidades vendidas'],
      en: ['Selling price − unit variable cost', 'Selling price − fixed costs', 'Fixed costs ÷ units sold'],
      ca: ['Preu de venda − cost variable unitari', 'Preu de venda − costos fixos', 'Costos fixos ÷ unitats venudes'],
    },
    correcta: 0,
    explicacion: { es: 'Es lo que aporta cada unidad vendida para cubrir los costes fijos, una vez pagado su propio coste variable.', en: 'It is what each unit sold contributes to covering fixed costs, once its own variable cost is paid.', ca: 'És el que aporta cada unitat venuda per cobrir els costos fixos, un cop pagat el seu propi cost variable.' },
  },
]

function rng(min, max) { return min + Math.floor(Math.random() * (max - min + 1)) }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }

function generarEscenario(rangos) {
  const margen = rng(...rangos.margenRango)
  const pasos = Math.max(1, Math.floor((rangos.qRango[1] - rangos.qRango[0]) / rangos.qPaso))
  const q = rangos.qRango[0] + rng(0, pasos) * rangos.qPaso
  const cf = q * margen
  const cvu = rng(2, 40)
  const p = cvu + margen
  return { cf, p, cvu, margen, q }
}

function generarCalculaQ(rangos) {
  const { cf, p, cvu, margen, q } = generarEscenario(rangos)
  return {
    tipo: 'calcula-q', cf, p, cvu, margen, respuesta: q,
    explicacion: {
      es: `Q = CF / (P − CVu) = ${cf} / (${p} − ${cvu}) = ${cf} / ${margen} = ${q} unidades.`,
      en: `Q = FC / (P − VCu) = ${cf} / (${p} − ${cvu}) = ${cf} / ${margen} = ${q} units.`,
      ca: `Q = CF / (P − CVu) = ${cf} / (${p} − ${cvu}) = ${cf} / ${margen} = ${q} unitats.`,
    },
  }
}

function generarBeneficio(rangos) {
  const { cf, p, cvu, margen, q } = generarEscenario(rangos)
  const modo = pick(['bajo', 'igual', 'alto'])
  const variacion = Math.max(1, Math.floor(q * 0.4))
  const vendidas = modo === 'igual' ? q : modo === 'bajo' ? Math.max(1, q - rng(1, variacion)) : q + rng(1, variacion)
  const beneficio = vendidas * margen - cf
  const respuesta = beneficio > 0 ? 'gana' : beneficio < 0 ? 'pierde' : 'ninguno'
  return {
    tipo: 'beneficio', cf, p, cvu, margen, vendidas, beneficio, respuesta,
    explicacion: {
      es: `Beneficio = unidades × (P − CVu) − CF = ${vendidas} × ${margen} − ${cf} = ${beneficio} €. El punto de equilibrio son ${q} unidades.`,
      en: `Profit = units × (P − VCu) − FC = ${vendidas} × ${margen} − ${cf} = €${beneficio}. The break-even point is ${q} units.`,
      ca: `Benefici = unitats × (P − CVu) − CF = ${vendidas} × ${margen} − ${cf} = ${beneficio} €. El punt d'equilibri són ${q} unitats.`,
    },
  }
}

function generarConceptual() {
  const c = pick(CONCEPTUALES)
  return { tipo: 'conceptual', ...c }
}

function generarPregunta(rangos) {
  const tipo = pick(rangos.tipos)
  if (tipo === 'calcula-q') return generarCalculaQ(rangos)
  if (tipo === 'beneficio') return generarBeneficio(rangos)
  return generarConceptual()
}

export default function PuntoEquilibrioExamen() {
  const location = useLocation()
  const { lang, tr, localPath } = useLang()
  const backPath = location.state?.backPath

  const ex = useExamen({ id: 'punto-equilibrio', total: EXAM_TOTAL })
  const [nivelSel, setNivelSel] = useState(null)
  const [pregunta, setPregunta] = useState(null)
  const [mala, setMala] = useState(null) // la opción que ha elegido, si no era

  function empezar(nivel) {
    ex.reinicia()
    setNivelSel(nivel); setMala(null)
    setPregunta(nivel && generarPregunta(RANGOS[nivel]))
  }

  function siguiente() {
    ex.sigue()
    setMala(null)
    if (!ex.ultima) setPregunta(generarPregunta(RANGOS[nivelSel]))
  }

  const seoTitle = tr({ es: 'Examen: Punto de Equilibrio', en: 'Break-Even Point Exam', ca: 'Examen: Punt d\'Equilibri' })
  const seoDesc = tr({
    es: 'Calcula el punto de equilibrio (Q = CF / (P − CVu)): unidades de equilibrio, beneficio o pérdida y preguntas de sensibilidad. Economía de la Empresa, 2º Bachillerato.',
    en: 'Calculate the break-even point (Q = FC / (P − VCu)): break-even units, profit or loss, and sensitivity questions. Business Economics.',
    ca: 'Calcula el punt d\'equilibri (Q = CF / (P − CVu)): unitats d\'equilibri, benefici o pèrdua i preguntes de sensibilitat. Economia de l\'Empresa, 2n Batxillerat.',
  })
  const backTo = backPath ? localPath(backPath) : localPath('/estudiar/economia')

  // ── SELECTOR DE NIVEL ─────────────────────────────────────────────────────
  if (!pregunta) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <SEOHead title={seoTitle} description={seoDesc} path="/examen/punto-equilibrio" lang={lang} />
        <div className="max-w-sm w-full text-center">
          <PortadaExamen id="punto-equilibrio" path="/examen/punto-equilibrio" arte="punto-muerto"
            titulo={{ es: "Punto de Equilibrio", en: "Break-Even Point", ca: "Punt d'Equilibri" }}
            sub={{ es: "Elige tu nivel y calcula", en: "Choose your level and calculate", ca: "Tria el teu nivell i calcula" }} datos={[{ es: "10 preguntas", en: "10 questions", ca: "10 preguntes" }, { es: "Con explicación", en: "With explanations", ca: "Amb explicació" }]} />
          <p className="text-amber-300 font-black text-lg mb-6 tracking-tight">Q = CF / (P − CVu)</p>
          <div className="flex flex-col gap-3">
            {Object.keys(RANGOS).map(nivel => (
              <button key={nivel} onClick={() => empezar(nivel)}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-2xl px-6 py-4 text-left transition-all flex items-center justify-between group">
                <p className="text-white font-bold">{tr(NIVEL_LABEL[nivel])}</p>
                <svg className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
          <EnviarClase ancho className="mt-6" />
          <Link to={backTo} className="inline-block text-center mt-6 text-white/30 hover:text-white/60 text-sm transition-colors">
            <DondeVuelve to={backTo} />
          </Link>
        </div>
        <PruebaEjemplos id="punto-equilibrio" />
      </div>
    )
  }

  const titulo = `${tr({ es: 'Punto de Equilibrio', en: 'Break-Even Point', ca: 'Punt d’Equilibri' })} · ${tr(NIVEL_LABEL[nivelSel])}`
  const meta = <SEOHead title={seoTitle} description={seoDesc} path="/examen/punto-equilibrio" lang={lang} />

  // ── RESULTADO ──────────────────────────────────────────────────────────────
  if (ex.acabado) {
    return (
      <>
        {meta}
        <ResultadoExamen id="punto-equilibrio" titulo={titulo} resultados={ex.resultados} actividad={ex.acabado}
          dibujo={<ArteExamen id="punto-equilibrio" emoji="🏭" />} onRepetir={() => empezar(nivelSel)} acciones={[
            { label: tr({ es: 'Cambiar de nivel', en: 'Change level', ca: 'Canviar de nivell' }), onClick: () => empezar(null) },
            { label: <DondeVuelve to={backTo} />, to: backTo },
          ]} />
      </>
    )
  }

  // ── JUGANDO ────────────────────────────────────────────────────────────────
  const { tipo, cf, p, cvu, vendidas } = pregunta
  const bien = ex.resultados[ex.i]
  const caso = tipo === 'calcula-q' ? tr({
    es: `Una empresa tiene unos costes fijos de ${cf} €. Cada unidad se vende a ${p} € y cuesta ${cvu} € producirla.`,
    en: `A company has fixed costs of €${cf}. Each unit sells for €${p} and costs €${cvu} to produce.`,
    ca: `Una empresa té uns costos fixos de ${cf} €. Cada unitat es ven a ${p} € i costa ${cvu} € produir-la.`,
  }) : tipo === 'beneficio' ? tr({
    es: `Costes fijos: ${cf} €. Precio: ${p} €/ud. Coste variable: ${cvu} €/ud. Este mes ha vendido ${vendidas} unidades.`,
    en: `Fixed costs: €${cf}. Price: €${p}/unit. Variable cost: €${cvu}/unit. This month it sold ${vendidas} units.`,
    ca: `Costos fixos: ${cf} €. Preu: ${p} €/ut. Cost variable: ${cvu} €/ut. Aquest mes ha venut ${vendidas} unitats.`,
  }) : null
  const cuestion = tipo === 'calcula-q' ? tr({ es: '¿Cuántas unidades debe vender para cubrir costes?', en: 'How many units must it sell to break even?', ca: 'Quantes unitats ha de vendre per cobrir costos?' })
    : tipo === 'beneficio' ? tr({ es: '¿Gana, pierde o ni gana ni pierde?', en: 'Profit, loss, or break-even?', ca: 'Guanya, perd o ni guanya ni perd?' })
    : tr(pregunta.pregunta)
  const enunciado = <>{caso && <p className="text-white/70 font-normal text-[15px] leading-relaxed mb-2">{caso}</p>}{cuestion}</>
  const RESULTADOS = [['gana', { es: 'Gana', en: 'Profit', ca: 'Guanya' }], ['pierde', { es: 'Pierde', en: 'Loss', ca: 'Perd' }], ['ninguno', { es: 'Ni gana ni pierde', en: 'Break-even', ca: 'Ni guanya ni perd' }]]
  const buena = tipo === 'beneficio' ? RESULTADOS.findIndex(([r]) => r === pregunta.respuesta) : pregunta.correcta
  const elige = k => { if (k !== buena) setMala(k); ex.contesta(k === buena) }
  const explicacion = pregunta.explicacion && tr(pregunta.explicacion)

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {meta}
      <HudExamen titulo={titulo} i={ex.i} total={ex.total} resultados={ex.resultados} corrigiendo={ex.resuelta} salir={{ to: backTo }} />
      <div className="w-full max-w-[480px]">
        {tipo === 'calcula-q' ? (
          <>
            <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] px-4 py-3.5 sm:px-5 sm:py-4 mb-3 text-white font-bold text-lg leading-snug">{enunciado}</div>
            {ex.resuelta
              ? <RespuestaExamen bien={bien} respuesta={tr({ es: `${pregunta.respuesta} unidades`, en: `${pregunta.respuesta} units`, ca: `${pregunta.respuesta} unitats` })} />
              : <CampoRespuesta key={ex.i} numero onEnviar={v => ex.contesta(Number(v) === pregunta.respuesta)} placeholder={tr({ es: 'Unidades', en: 'Units', ca: 'Unitats' })} />}
            {ex.resuelta && explicacion && <p className="mt-3 rounded-xl px-3.5 py-2.5 bg-white/5 border border-white/10 text-white/80 text-sm leading-relaxed">💡 {explicacion}</p>}
          </>
        ) : (
          <PreguntaOpciones pregunta={enunciado} opciones={tipo === 'beneficio' ? RESULTADOS.map(([, t]) => tr(t)) : tr(pregunta.opciones)} columnas={tipo === 'beneficio' ? 'grid-cols-3' : 'grid-cols-1'}
            buena={ex.resuelta ? buena : null} malas={mala === null ? [] : [mala]} onElegir={elige} explicacion={explicacion} />
        )}
      </div>
      {ex.resuelta && <SiguienteExamen ok={bien} ultima={ex.ultima} onClick={siguiente} />}
    </div>
  )
}
