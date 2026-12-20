// Esperas de una partida («enseña la respuesta 1 s y pasa a la siguiente»).
// Al empezar otra partida hay que tirarlas: si no, la pregunta del nivel
// anterior aparece encima de la del nuevo.
//   const { espera, olvida } = useEsperas()
//   espera(() => siguiente(), 900)   ·   olvida() al principio de startGame
import { useMemo } from 'react'

export function useEsperas() {
  return useMemo(() => {
    let ids = []
    return {
      espera: (fn, ms) => { const id = setTimeout(fn, ms); ids.push(id); return id },
      olvida: () => { ids.forEach(clearTimeout); ids = [] },
    }
  }, [])
}
