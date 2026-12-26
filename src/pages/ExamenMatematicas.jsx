import { useState, useEffect, useRef } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import DondeVuelve from '../components/DondeVuelve'
import ArteExamen from '../components/ArteExamen'
import { HudExamen } from '../components/HudExamen'
import ResultadoExamen, { RepasoExamen } from '../components/ResultadoExamen'
import { useExamen } from '../lib/useExamen'
import { MODOS, GRADOS, rng } from '../lib/mathEngine'
import { nivelPedido } from '../lib/topicCatalog'
import PageMeta from '../components/PageMeta'

const TOTAL = 10

function generarPregunta(ops, grado) {
  const op = ops[Math.floor(Math.random() * ops.length)]
  const max = Math.min(grado.numMax || 12, 12)

  let a, b, resp
  if (op === '+') {
    a = rng(1, max); b = rng(1, max); resp = a + b
  } else if (op === '-') {
    a = rng(2, max); b = rng(1, a); resp = a - b
  } else if (op === '×') {
    a = rng(2, Math.min(max, 10)); b = rng(2, Math.min(max, 10)); resp = a * b
  } else {
    b = rng(2, Math.min(max, 10)); resp = rng(2, Math.min(max, 10)); a = b * resp
  }

  const opLabel = op === '×' ? '×' : op === '÷' ? '÷' : op
  return { a, b, op: opLabel, resp }
}

// Cada intento es un examen nuevo, y otro nivel también (va en la dirección): con
// otra `key`, React lo monta de cero (otras preguntas, el tiempo a cero y su
// propio guardado). Un enlace a esta misma página no reinicia nada.
export default function ExamenMatematicas() {
  const [intento, setIntento] = useState(1)
  const [params] = useSearchParams()
  const { modo } = useParams()
  const nivel = nivelPedido('matematicas', modo, 'examen-practica', params.get('nivel')) ?? 'primaria'
  return <Examen key={`${modo}-${nivel}-${intento}`} modo={modo} grado={GRADOS[nivel]} onRepetir={() => setIntento(n => n + 1)} />
}

function Examen({ modo, grado, onRepetir }) {
  const { lang, localPath, tr } = useLang()
  const modoCfg    = MODOS[modo] || MODOS.combinado

  const titulo = tr({ es: modoCfg.titulo, en: modoCfg.tituloEn, ca: modoCfg.tituloCa })
  const pageMeta = <PageMeta
    title={tr({ es: `Examen Matemáticas — ${titulo}`, en: `Maths Exam — ${titulo}`, ca: `Examen Matemàtiques — ${titulo}` })}
    description={tr({
      es: `Practica ${titulo} con 10 preguntas y feedback inmediato en Tuthor.`,
      en: `Practice ${titulo} with 10 questions and instant feedback on Tuthor.`,
      ca: `Practica ${titulo} amb 10 preguntes i correcció immediata a Tuthor.`,
    })}
    path={`/estudiar/matematicas/${modo || 'combinado'}/examen`} lang={lang} />

  const [preguntas]   = useState(() =>
    Array.from({ length: TOTAL }, () => generarPregunta(modoCfg.ops, grado))
  )
  const ex = useExamen({ id: 'matematicas-examen', total: TOTAL })
  const [respuesta, setResp] = useState('')
  const [dadas, setDadas]    = useState([])
  const casilla = useRef(null)
  const volver = localPath(`/estudiar/matematicas/${modo}`)

  // El cursor no sale de la casilla en todo el examen: en el móvil, el teclado
  // no se cierra y se abre en cada cuenta.
  useEffect(() => { casilla.current?.focus({ preventScroll: true }) }, [ex.i])

  const { resuelta, sigue } = ex
  const bien = ex.resultados[ex.i]
  const pasa = () => { setResp(''); sigue() }
  // Si está bien, pasa sola; si no, espera a que se lea
  const pasaRef = useRef(null)
  useEffect(() => { pasaRef.current = pasa })
  useEffect(() => {
    if (!resuelta || !bien) return
    const t = setTimeout(() => pasaRef.current(), 900)
    return () => clearTimeout(t)
  }, [resuelta, bien, ex.i])

  function envia(e) {
    e.preventDefault()
    if (resuelta) return bien ? undefined : pasa()
    const num = parseInt(respuesta, 10)
    if (isNaN(num)) return
    setDadas(d => [...d, num])
    ex.contesta(num === preguntas[ex.i].resp)
  }

  if (ex.acabado) {
    return (
      <>
        {pageMeta}
        <ResultadoExamen id="matematicas-examen" tema={modo} titulo={titulo} resultados={ex.resultados} actividad={ex.acabado}
          dibujo={<ArteExamen id="matematicas-examen" emoji="🧮" />}
          onRepetir={onRepetir} acciones={[{ label: <DondeVuelve to={volver} />, to: volver }]}>
          <RepasoExamen filas={preguntas.map((p, i) => ({
            bien: ex.resultados[i], texto: <span className="tabular-nums">{p.a} {p.op} {p.b} = <b className="text-white">{p.resp}</b></span>,
            detalle: ex.resultados[i] ? null : tr({ es: `pusiste ${dadas[i]}`, en: `you said ${dadas[i]}`, ca: `vas posar ${dadas[i]}` }),
          }))} />
        </ResultadoExamen>
      </>
    )
  }

  const p = preguntas[ex.i]
  const borde = !resuelta ? 'border-white/[0.08]' : bien ? 'border-green-400/60' : 'border-red-400/60'

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {pageMeta}
      <HudExamen comoH1 titulo={`${tr({ es: 'Examen', en: 'Exam', ca: 'Examen' })} · ${titulo}`} i={ex.i} total={TOTAL} resultados={ex.resultados} corrigiendo={resuelta} salir={{ to: volver }} reserva={0} />
      <form onSubmit={envia} className={`w-full max-w-[480px] bg-[#141b2e] border-2 rounded-2xl px-4 py-5 sm:px-6 text-center transition-colors ${borde}`}>
        <p className="text-white/45 text-xs uppercase tracking-widest">{tr({ es: '¿Cuánto es?', en: 'What is it?', ca: 'Quant és?' })}</p>
        <p className="text-5xl sm:text-6xl font-black text-white my-4 tabular-nums">{p.a} {p.op} {p.b} = {resuelta ? <span className={bien ? 'text-green-400' : 'text-red-300'}>{p.resp}</span> : '?'}</p>
        <div className="flex gap-2">
          <input ref={casilla} type="number" inputMode="numeric" value={respuesta} onChange={e => { if (!resuelta) setResp(e.target.value) }}
            placeholder={tr({ es: 'Respuesta', en: 'Answer', ca: 'Resposta' })} aria-label={tr({ es: 'Respuesta', en: 'Answer', ca: 'Resposta' })}
            className={`flex-1 min-w-0 bg-white/10 border-2 rounded-xl px-4 py-2.5 text-white text-center text-xl font-bold placeholder:text-white/30 outline-none transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
              !resuelta ? 'border-white/20 focus:border-[#EDAE49]' : bien ? 'border-green-400/60' : 'border-red-400/60 line-through'}`} />
          <button type="submit" disabled={resuelta ? bien : !respuesta.trim()} className="shrink-0 min-w-[8rem] px-5 rounded-xl bg-[#EDAE49] hover:bg-amber-300 disabled:opacity-30 text-black font-black transition-all">
            {resuelta && !bien ? tr({ es: 'Siguiente →', en: 'Next →', ca: 'Següent →' }) : tr({ es: 'Comprobar', en: 'Check', ca: 'Comprovar' })}
          </button>
        </div>
        <p role="status" className={`min-h-[1.5rem] mt-3 font-black ${bien ? 'text-green-400' : 'text-red-300'}`}>
          {!resuelta ? '' : bien ? tr({ es: '✓ ¡Bien!', en: '✓ Well done!', ca: '✓ Molt bé!' }) : tr({ es: `✗ Era ${p.resp}`, en: `✗ It was ${p.resp}`, ca: `✗ Era ${p.resp}` })}
        </p>
      </form>
    </div>
  )
}
