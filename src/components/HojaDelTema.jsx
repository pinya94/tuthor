import { useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'
import { IMPRIMIBLES, tarjetasDe, variantesUsables } from '../lib/materialImprimible'
import { cargarTarjetasDeExamen } from '../lib/tarjetasExamen'
import { HojaTarjetas, VisorHoja } from './HojasImprimibles'

// La hoja de tarjetas que se abre al pulsar un botón de RecursosDelTema. Va
// aparte porque trae los datos de los juegos de los que salen las tarjetas:
// solo los baja quien va a imprimir.
export default function HojaDelTema({ materia, tema, id, varianteId, onClose }) {
  const { lang, tr } = useLang()
  const deExamen = id === 'examen'
  const [examen, setExamen] = useState(null)

  useEffect(() => {
    let vivo = true
    if (deExamen) cargarTarjetasDeExamen(materia, tema).then(def => { if (vivo) setExamen(def) })
    return () => { vivo = false }
  }, [deExamen, materia, tema])

  const def = deExamen ? examen : IMPRIMIBLES[id]
  if (!def) return null
  return (
    <VisorHoja onClose={onClose} tr={tr}>
      <HojaTarjetas
        imprimible={def}
        variante={variantesUsables(def, lang).find(v => v.id === varianteId)}
        tarjetas={deExamen ? def.tarjetas(varianteId, lang) : tarjetasDe(id, varianteId, lang)}
        tr={tr}
        lang={lang}
      />
    </VisorHoja>
  )
}
