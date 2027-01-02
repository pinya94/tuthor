// La cuadrícula de juegos de la portada y de /juegos: chips por materia y
// todos los juegos con su dibujo, primero los más jugados (lib/masJugados:
// datos reales de las últimas dos semanas; data/destacados de respaldo).
// Es lo principal de Tuthor desde nov-2026: entras y juegas, sin explicaciones.
// (Hubo un selector por curso el 20-nov; se quitó el 21-nov: el usuario no
// quiere separar por cursos, p. ej. Fuerza Neta difícil no es de Primaria.)
import { useState } from 'react'
import Thumbnail from './Thumbnail'
import { slugDeRuta } from './arte'
import { GAMES as CATALOGO } from '../data/constants'
import { GAMES as REGISTRO, disponibleEn } from '../lib/games'
import { SUBJECT_DEFS } from '../lib/statsAggregation'
import { MAS_JUGADOS } from '../data/destacados'
import { useMasJugados } from '../lib/masJugados'
import { fueraDeTemporada } from '../lib/fechasClase'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { ESTADO_JUGAR } from '../lib/arranqueDirecto'
import ChipsPlegables from './ChipsPlegables'
import { IconoMateria } from './IconosMateria'

// Materia de cada juego del catálogo, por su ruta (el registro manda)
const MATERIA_POR_RUTA = {}
for (const g of Object.values(REGISTRO)) if (g.route && !MATERIA_POR_RUTA[g.route]) MATERIA_POR_RUTA[g.route] = g.subject

// `orden`: slugs de más a menos jugados según los datos (lib/masJugados.js).
// Los que no salen ahí van después, en el orden de la lista a mano. Al final,
// los de temporada fuera de sus fechas (el escape room de Navidad en enero).
export function juegosDelCatalogo(lang, orden = null) {
  const rango = g => {
    const i = orden ? orden.indexOf(g.slug) : -1
    if (i >= 0) return i
    const j = MAS_JUGADOS.indexOf(g.slug)
    return (orden?.length ?? 0) + (j < 0 ? 999 : j)
  }
  return CATALOGO
    .filter(g => g.ready && g.path && disponibleEn(slugDeRuta(g.path), lang))
    .map(g => ({ ...g, slug: slugDeRuta(g.path), materia: MATERIA_POR_RUTA[g.path] ?? 'otros' }))
    .sort((a, b) => fueraDeTemporada(a) - fueraDeTemporada(b) || rango(a) - rango(b))
}

export default function CatalogoJuegos({ excluir = null, className = '' }) {
  const { lang, lt, tr, localPath } = useLang()
  const [materia, setMateria] = useState('todas')
  const orden = useMasJugados()
  const juegos = juegosDelCatalogo(lang, orden)
  const conJuegos = SUBJECT_DEFS.filter(s => juegos.some(g => g.materia === s.id))
  // El destacado ya sale arriba: fuera de «los más jugados», pero sí en su materia
  const visibles = materia === 'todas' ? juegos.filter(g => g.slug !== excluir) : juegos.filter(g => g.materia === materia)
  const chip = activo => `shrink-0 px-3 py-1.5 rounded-full text-sm font-semibold border transition-colors ${activo ? 'bg-white text-black border-white' : 'bg-white/[0.05] text-white/75 border-white/10 hover:bg-white/[0.12]'}`
  // Sello en la miniatura: escape room, o «Beta» para lo que aún está en pruebas
  const etiqueta = g => (g.escape ? `🔐 ${tr({ es: 'Escape room', en: 'Escape room', ca: 'Escape room' })}` : g.beta ? 'Beta' : null)

  return (
    <section className={className}>
      <ChipsPlegables activo={materia} claseChip={chip}
        items={[{ id: 'todas', icono: <IconoMateria id="todas" />, label: tr({ es: 'Los más jugados', en: 'Most played', ca: 'Els més jugats' }) },
          ...conJuegos.map(s => ({ id: s.id, icono: <IconoMateria id={s.id} />, label: s.label[lang] ?? s.label.es }))]}
        onElige={id => { setMateria(id); if (id !== 'todas') trackEvent('catalogo_materia', { item_id: id }) }} />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mt-3">
        {visibles.map(g => (
          <Thumbnail key={g.path} title={lt(g)} subtitle={lt(g, 'subtitle')} emoji={g.emoji} gradient={g.gradient}
            slug={g.slug} to={localPath(g.path)} state={g.escape || g.beta ? undefined : ESTADO_JUGAR}
            etiqueta={etiqueta(g)} />
        ))}
      </div>
    </section>
  )
}
