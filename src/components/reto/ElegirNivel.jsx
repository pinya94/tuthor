import { useLang } from '../../context/LangContext'
import { NIVELES_RETO } from '../../data/nivelesRetos'
import { NivelBarras } from '../IntroJuego'

// El nivel de un reto, con los nombres que ese examen tiene en su página (ESO,
// Bachillerato…). Si solo tiene uno, se dice cuál es; si no es un curso, nada.
export default function ElegirNivel({ examen, nivel, onElige, claseChip }) {
  const { tr } = useLang()
  const niveles = NIVELES_RETO[examen]
  if (!niveles) return null
  return (
    <div>
      <span className="block text-white/50 text-xs font-bold mb-1">{tr({ es: 'Nivel', en: 'Level', ca: 'Nivell' })}</span>
      {niveles.length === 1
        ? <p className="text-white text-sm font-bold">{tr(niveles[0])}</p>
        : (
          <div className="flex flex-wrap gap-1.5">
            {niveles.map((n, i) => (
              <button key={n.es} type="button" aria-pressed={nivel === i} onClick={() => onElige(i)} className={claseChip(nivel === i)}>
                <NivelBarras i={i} className="w-4 h-4 inline -mt-0.5 mr-1" />{tr(n)}
              </button>
            ))}
          </div>
        )}
    </div>
  )
}
