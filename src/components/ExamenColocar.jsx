// Examen de colocar cartas en su orden: acontecimientos (línea del tiempo),
// pasos de un proceso o números. La página pone la portada, las cartas y lo que
// se guarda; para repetirlo, lo monta otra vez con otra `key`.
import { useEffect, useRef, useState } from 'react'
import { useLang } from '../context/LangContext'
import { useGuardaExamen } from '../lib/useExamen'
import { useEsperas } from '../lib/esperas'
import ArteExamen from './ArteExamen'
import { HudExamen } from './HudExamen'
import PantallaPartida from './PantallaPartida'
import ResultadoExamen from './ResultadoExamen'
import { Vidas } from './RitmoPartida'
import TimelineBoard from './TimelineBoard'

//   mazo        () => las cartas en el orden en que salen; la primera, ya puesta
//   posicion    (carta, línea, elegido) => el hueco donde va; el elegido, si también vale
//   vidas       los fallos con los que se acaba
//   hasta       con cuántas bien puestas se acaba, si no hay que llegar a la última
//   actividad   colocadas => lo que se guarda, como lo recibe saveActivity
//   tablero     lo que TimelineBoard necesita para leer cada carta
//   pausa       lo que se enseña un acierto (ms); un fallo espera a «Seguir»
export default function ExamenColocar({ id, tema, titulo, emoji, mazo, posicion, vidas, hasta = Infinity, actividad, tablero, pausa = 2000, salir, acciones, onRepetir, meta }) {
  const { lang, lt } = useLang()
  const [cartas] = useState(mazo)
  const [linea, setLinea] = useState(() => cartas.slice(0, 1))
  const [resultados, setResultados] = useState([]) // [true, false…], una por carta jugada
  const [jugada, setJugada] = useState(null) // mientras se enseña: el hueco elegido y el bueno
  const [acabado, setAcabado] = useState(null)
  const inicio = useRef(0)
  const seguirRef = useRef(null) // lo que hace «Seguir» tras un fallo
  const { espera } = useEsperas()
  useEffect(() => { inicio.current = Date.now() }, [])
  useGuardaExamen(acabado)

  if (acabado) {
    return (
      <>
        {meta}
        <ResultadoExamen id={id} tema={tema} titulo={titulo} resultados={resultados} actividad={acabado}
          dibujo={<ArteExamen id={id} emoji={emoji} />} onRepetir={onRepetir} acciones={acciones} />
      </>
    )
  }

  const total = cartas.length - 1
  const i = resultados.length - (jugada ? 1 : 0)
  const carta = cartas[i + 1]
  const fallos = resultados.filter(r => !r).length

  function coloca(elegido) {
    if (jugada) return
    const bueno = posicion(carta, linea, elegido)
    const bien = elegido === bueno
    setJugada({ elegido, bueno })
    setResultados([...resultados, bien])
    if (bien) setLinea([...linea.slice(0, bueno), carta, ...linea.slice(bueno)])
    const colocadas = i - fallos + bien
    const fin = colocadas >= hasta || i + 1 - colocadas >= vidas || i + 1 >= total
    const sigue = () => {
      if (fin) setAcabado({ ...actividad(colocadas), timeSpent: Math.round((Date.now() - inicio.current) / 1000) })
      else setJugada(null)
    }
    if (bien) espera(sigue, pausa)
    else seguirRef.current = sigue
  }

  return (
    <PantallaPartida lleno className="relative z-10 flex flex-col h-[var(--hueco,calc(100dvh-4rem))]">
      {meta}
      <div className="shrink-0 flex justify-center px-3 pt-2 border-b border-white/10 bg-black/20">
        <HudExamen ajuste={false} titulo={titulo} i={i} total={total} resultados={resultados} salir={salir} extra={<Vidas quedan={vidas - fallos} de={vidas} />} ancho={760} />
      </div>
      <TimelineBoard current={carta} timeline={linea} phase={jugada ? 'revealing' : 'placing'} wasCorrect={jugada && jugada.elegido === jugada.bueno}
        chosenSlot={jugada?.elegido ?? null} correctSlot={jugada?.bueno ?? null} onPlace={coloca} onSeguir={() => seguirRef.current?.()} lt={lt} lang={lang} {...tablero} />
    </PantallaPartida>
  )
}
