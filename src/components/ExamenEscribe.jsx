// Examen de escribir un nombre: el país o la comunidad que se marca en el mapa,
// el país que esconden las pistas… En cada pregunta hay varios intentos y, con
// cada fallo, se ve algo más. La página pone los datos y lo que se enseña.
import { useMemo, useState } from 'react'
import { useLang } from '../context/LangContext'
import { llano } from '../lib/llano'
import { useExamen } from '../lib/useExamen'
import ArteExamen from './ArteExamen'
import EnviarClase from './EnviarClase'
import EscribeNombre from './EscribeNombre'
import { HudExamen, SiguienteExamen } from './HudExamen'
import RespuestaExamen from './RespuestaExamen'
import ResultadoExamen from './ResultadoExamen'

//   id          el del examen (lib/exams.js); tema, el que se examina si sale en varios
//   titulo      ya traducido
//   preguntas   lo que hay que adivinar, elementos de `lista`
//   lista       todo lo que se puede contestar
//   nombres     elemento => [cómo se enseña, …otras formas que también valen]
//   intentos    elemento => cuántos tiene
//   pinta       ({ elemento, errores, resuelta }) => el mapa, las pistas…
//   ayuda       ({ elemento, errores }) => qué se ha descubierto con el fallo
//   dato        elemento => algo más que decir al corregir (su capital)
//   casilla     lo que pone en la casilla vacía
//   salir       { to } o { onClick }; acciones, los botones del resultado además
//               de repetir (onRepetir)
//   sinPortada  se entra directo a la primera pregunta: el título es el h1 y
//               ahí va también «Enviar a mi clase»
export default function ExamenEscribe({ id, tema, titulo, emoji, preguntas, lista, nombres, intentos, pinta, ayuda, dato, casilla, salir, acciones, onRepetir, sinPortada = false, ancho = 520, meta }) {
  const { tr } = useLang()
  const ex = useExamen({ id, total: preguntas.length })
  const [aviso, setAviso] = useState(null)
  const sugeridos = useMemo(() => lista.map(x => nombres(x)[0]), [lista, nombres])

  if (ex.acabado) {
    return (
      <>
        {meta}
        <ResultadoExamen id={id} tema={tema} titulo={titulo} resultados={ex.resultados} actividad={ex.acabado} dibujo={<ArteExamen id={id} emoji={emoji} />}
          onRepetir={onRepetir} acciones={acciones} />
      </>
    )
  }

  const elemento = preguntas[ex.i]
  const nombre = nombres(elemento)[0]
  const bien = ex.resultados[ex.i]

  function responde(texto) {
    const dado = lista.find(x => nombres(x).some(n => llano(n) === llano(texto)))
    if (!dado) return setAviso(tr({ es: `«${texto}» no está en la lista`, en: `“${texto}” is not on the list`, ca: `«${texto}» no és a la llista` }))
    if (dado === elemento) { setAviso(null); return ex.contesta(true) }
    ex.fallo()
    const quedan = intentos(elemento) - ex.errores - 1
    if (quedan <= 0) { setAviso(null); return ex.contesta(false) }
    const no = tr({ es: `No es ${nombres(dado)[0]}`, en: `Not ${nombres(dado)[0]}`, ca: `No és ${nombres(dado)[0]}` })
    setAviso(`${no}. ${ayuda({ elemento, errores: ex.errores + 1 })}`)
  }

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {meta}
      <HudExamen titulo={titulo} comoH1={sinPortada} i={ex.i} total={ex.total} resultados={ex.resultados} corrigiendo={ex.resuelta} salir={salir} ancho={ancho} reserva={0} />
      <div className="w-full" style={{ maxWidth: ancho }}>
        {pinta({ elemento, errores: ex.errores, resuelta: ex.resuelta })}
        <p role="status" className={`min-h-[1.25rem] text-center text-sm leading-tight my-2 ${aviso ? 'text-red-300 font-bold' : 'text-white/45'}`}>
          {ex.resuelta ? '' : aviso ?? tr({ es: 'Escribe el nombre y elígelo en la lista', en: 'Type the name and pick it from the list', ca: 'Escriu el nom i tria’l a la llista' })}
        </p>
        {ex.resuelta ? (
          <RespuestaExamen bien={bien} respuesta={nombre} dato={dato?.(elemento)} />
        ) : (
          <EscribeNombre key={`${ex.i}-${ex.errores}`} nombres={sugeridos} onEnviar={responde} placeholder={casilla} />
        )}
      </div>
      {ex.resuelta && <SiguienteExamen ok={bien} ultima={ex.ultima} onClick={() => { setAviso(null); ex.sigue() }} ancho={ancho} />}
      {sinPortada && ex.i === 0 && !ex.resuelta && <EnviarClase className="mt-4" />}
    </div>
  )
}

// La tarjeta del mapa: la pregunta y las ayudas que van saliendo, en una línea
// que ya tiene su sitio para que el mapa no se mueva.
export function TarjetaMapa({ pregunta, ayudas, children }) {
  return (
    <div className="bg-black/40 border border-white/10 rounded-2xl p-2 sm:p-3">
      <div className="flex items-center justify-between gap-3 min-h-[2rem] mb-1.5 px-1">
        <h2 className="text-white font-bold text-base leading-tight">{pregunta}</h2>
        <div className="flex items-center gap-2.5 text-amber-200 text-sm font-bold leading-tight text-right">{ayudas}</div>
      </div>
      {children}
    </div>
  )
}
