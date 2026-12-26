// El estado de un examen con pantalla propia (los que no salen de ExamenMC ni
// de MechanicExam): por qué pregunta va, cuáles lleva bien, los fallos en la que
// está y, al terminar, lo que se guarda. Lo pintan HudExamen y ResultadoExamen.
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from './activity'
import { trackFin } from './analytics'

// Un examen terminado (null mientras no): se cuenta y, si hay cuenta, se guarda,
// una sola vez. Mira también `user`: quien se registra desde el resultado se lo lleva.
export function useGuardaExamen(acabado) {
  const { user } = useAuth()
  const contado = useRef(null)
  const guardado = useRef(null)
  useEffect(() => {
    if (!acabado || contado.current === acabado) return
    contado.current = acabado
    trackFin('examen', acabado.game, { score: acabado.total ? Math.round((acabado.aciertos / acabado.total) * 100) : acabado.score })
  }, [acabado])
  useEffect(() => {
    if (!acabado || !user?.uid || guardado.current === acabado) return
    guardado.current = acabado
    saveActivity(user.uid, { ...acabado, userName: user.displayName, userPhoto: user.photoURL }).catch(() => {})
  }, [acabado, user])
}

export function useExamen({ id, total }) {
  const [i, setI] = useState(0)
  const [resultados, setResultados] = useState([]) // [true, false…], las contestadas
  const [errores, setErrores] = useState(0) // en la pregunta que se ve
  const [acabado, setAcabado] = useState(null)
  const inicio = useRef(null)
  useEffect(() => { inicio.current = Date.now() }, [])
  useGuardaExamen(acabado)
  const aciertos = resultados.filter(Boolean).length
  return {
    i, total, resultados, aciertos, errores, acabado,
    resuelta: resultados.length > i,
    ultima: i + 1 >= total,
    contesta: bien => setResultados(r => [...r, bien]),
    fallo: () => setErrores(n => n + 1),
    sigue: () => {
      setErrores(0)
      if (i + 1 < total) return setI(i + 1)
      setAcabado({
        type: 'examen', game: id, category: id,
        score: aciertos * 100, aciertos, total, passed: aciertos >= total / 2,
        timeSpent: Math.round((Date.now() - inicio.current) / 1000), coinsEarned: Math.min(aciertos * 20, 200),
      })
    },
    reinicia: () => { setI(0); setResultados([]); setErrores(0); setAcabado(null); inicio.current = Date.now() },
  }
}
