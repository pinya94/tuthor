import { useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { MODOS, GRADOS } from '../lib/mathEngine'
import { nivelPedido } from '../lib/topicCatalog'
import CombinaNumeros from '../components/CombinaNumeros'
import DondeVuelve from '../components/DondeVuelve'
import { ArteJuego } from '../components/arte'
import { HudExamen } from '../components/HudExamen'
import PantallaPartida from '../components/PantallaPartida'
import ResultadoExamen from '../components/ResultadoExamen'
import { useGuardaExamen } from '../lib/useExamen'

const TOTAL_RONDAS = 10

export default function MatematicasPractica() {
  const navigate   = useNavigate()
  const { tr, localPath } = useLang()
  const { modo }   = useParams()
  const { user }   = useAuth()
  const [runId, setRunId] = useState(0)

  // Con el nivel en la dirección (?nivel=eso: desde su tema, una tarea o el enlace
  // de un profe) es el examen de 10; sin él, se practica suelto.
  const [params]   = useSearchParams()
  const modoExamen = params.has('nivel')
  const modoCfg    = MODOS[modo] || MODOS.combinado
  const gradoId    = nivelPedido('matematicas', modo, 'acercate', params.get('nivel')) ?? 'primaria'
  const grado      = GRADOS[gradoId]

  const [resultados, setResultados] = useState([]) // del examen: [true, false…]
  const [hecha, setHecha] = useState(false) // la que se ve ya está acabada
  const [acabado, setAcabado] = useState(null)
  const segundos = useRef(0)
  useGuardaExamen(acabado)

  function handleFinish({ pts, passed, timeSpent }) {
    if (user && !modoExamen) {
      saveActivity(user.uid, {
        type: 'juego', game: 'matematicas', category: `${modo}-${gradoId}`,
        score: pts, passed, timeSpent,
        coinsEarned: computeCoins('matematicas', { score: pts }),
      }).catch(() => {})
    }

    if (!modoExamen) return
    const r = [...resultados, passed]
    const aciertos = r.filter(Boolean).length
    segundos.current += timeSpent
    setResultados(r)
    setHecha(true)
    if (r.length < TOTAL_RONDAS) return
    setAcabado({
      type: 'examen', game: 'matematicas', category: `${modo}-${gradoId}`,
      score: aciertos * 100, aciertos, total: TOTAL_RONDAS, passed: aciertos >= 5,
      timeSpent: segundos.current, coinsEarned: aciertos * 20,
    })
  }

  const otra = () => { setHecha(false); setRunId(r => r + 1) }
  const volver = localPath(`/estudiar/matematicas/${modo}`)
  const titulo = `${tr({ es: 'Acércate al número', en: 'Target Number', ca: 'Acosta’t al número' })} · ${tr({ es: modoCfg.titulo, en: modoCfg.tituloEn, ca: modoCfg.tituloCa })}`

  // ── Resultado del examen ────────────────────────────────────────────────────
  if (acabado) {
    return (
      <ResultadoExamen id="matematicas" tema={modo} titulo={titulo} resultados={resultados} actividad={acabado} dibujo={<ArteJuego slug="matematicas" className="w-full aspect-video block" />}
        onRepetir={() => { setResultados([]); setAcabado(null); segundos.current = 0; otra() }} acciones={[{ label: <DondeVuelve to={volver} />, to: volver }]} />
    )
  }

  const partida = (
    <CombinaNumeros key={runId} ops={modoCfg.ops} cfg={grado} nivelLabel={{ emoji: grado.emoji, label: tr({ es: grado.label, en: grado.labelEn, ca: grado.labelCa }) }}
      onFinish={handleFinish} onPlayAgain={otra} onExit={modoExamen ? null : () => navigate(volver)}
      playAgainLabel={modoExamen ? tr({ es: 'Siguiente →', en: 'Next →', ca: 'Següent →' }) : tr({ es: 'Otra ronda', en: 'Another round', ca: 'Una altra ronda' })} />
  )

  // ── La partida: una pregunta del examen o práctica libre ────────────────────
  if (modoExamen) {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
        <HudExamen titulo={titulo} i={resultados.length - (hecha ? 1 : 0)} total={TOTAL_RONDAS} resultados={resultados} salir={{ to: volver }} reserva={0} />
        {partida}
      </div>
    )
  }
  return (
    <PantallaPartida className="relative z-10 flex flex-col items-center px-2 sm:px-4 py-4">
      <h1 className="text-white/45 text-xs uppercase tracking-widest mb-3 text-center">{titulo}</h1>
      {partida}
    </PantallaPartida>
  )
}
