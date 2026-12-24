import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { ARTE_TEMAS, ArteTema } from './arte/temas'
import { RECURSOS_INTERACTIVOS } from '../lib/recursosInteractivos'

// Tarjetas de los recursos interactivos (lib/recursosInteractivos.js). La
// misma pieza en /clase, en la pestaña Recursos del profesor, en /recursos, en
// Estudiar y en el hub de cada materia.
//   · `compacto`  — una tarjeta por fila, para columnas estrechas (/clase).
//   · `materia`   — solo los recursos de esa materia (id de /estudiar/<id>). Si
//     no hay ninguno no se pinta nada, así un hub sin recursos no enseña un
//     hueco con título.
//   · `tipo`      — solo 'resolver' o solo 'explorar' (los bloques de /recursos).
//   · `destacado` — la tarjeta grande de /recursos: fondo opaco (el bosque
//     animado de la app se comía el texto de las translúcidas), el dibujo
//     del tema, una línea de texto y un botón que dice qué pasa.

// El dibujo del tema de cada recurso (los ids que no salen aquí van con su emoji)
const ARTE = {
  funciones: 'matematicas/funciones', ecuaciones: 'matematicas/algebra', estadistica: 'matematicas/estadistica',
  'mcm-mcd': 'matematicas/divisibilidad', porcentajes: 'matematicas/porcentajes', fracciones: 'matematicas/fracciones',
  'sistema-solar': 'geologia/sistema-solar', globo: 'geografia/continentes-oceanos', 'ensayo-orquesta': 'musica/notas',
}

function Dibujo({ r, className }) {
  return (
    <span style={{ '--r-escena': 0 }} className={`aspect-video shrink-0 rounded-xl overflow-hidden bg-[#0f1628] grid place-items-center text-3xl ${className}`} aria-hidden="true">
      {ARTE_TEMAS[ARTE[r.id]] ? <ArteTema id={ARTE[r.id]} className="w-full h-full" /> : r.emoji}
    </span>
  )
}

export default function RecursosInteractivos({ compacto = false, materia = null, tipo = null, destacado = false }) {
  const { tr, localPath } = useLang()
  const lista = RECURSOS_INTERACTIVOS
    .filter(r => !materia || r.materias?.includes(materia))
    .filter(r => !tipo || r.tipo === tipo)
  if (!lista.length) return null

  if (destacado) {
    return (
      <div className={`grid gap-4 grid-cols-1 sm:grid-cols-2 ${lista.length > 2 ? 'lg:grid-cols-3' : ''}`}>
        {lista.map(r => (
            <Link key={r.id} to={localPath(r.path)}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#141b2e] p-5 shadow-lg shadow-black/30 hover:border-amber-400/50 transition-colors">
              <div className="flex items-center gap-3.5">
                <Dibujo r={r} className="w-24" />
                <div className="min-w-0">
                  <p className="text-white/50 text-[11px] uppercase tracking-wider font-bold">{tr(r.materia)}</p>
                  <h3 className="text-white font-black text-[17px] leading-snug">{tr(r.titulo)}</h3>
                </div>
              </div>
              <p className="text-white/75 text-[14.5px] leading-relaxed mt-4 flex-1">{tr(r.corto ?? r.desc)}</p>
              {r.etiquetas?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {r.etiquetas.map(e => (
                    <span key={e.es} className="text-[11.5px] font-semibold text-white/70 bg-white/[0.07] border border-white/10 rounded-full px-2.5 py-0.5">{tr(e)}</span>
                  ))}
                </div>
              )}
              <span className="mt-5 flex items-center justify-center gap-1.5 rounded-xl py-2.5 bg-[#EDAE49] group-hover:bg-amber-300 text-black font-black text-sm transition-colors">
                {tr(r.accion ?? { es: 'Abrir', en: 'Open', ca: 'Obrir' })}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
        ))}
      </div>
    )
  }

  return (
    <div className={`grid gap-3 ${compacto ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
      {lista.map(r => (
        <Link key={r.id} to={localPath(r.path)}
          className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#141b2e] p-3 hover:border-amber-400/50 transition-colors">
          <Dibujo r={r} className="w-24 self-start" />
          <div className="min-w-0">
            <p className="text-white/50 text-[10.5px] uppercase tracking-wider font-bold mb-0.5">{tr(r.materia)}</p>
            <p className="text-white font-black text-[15px] mb-0.5 group-hover:text-amber-300 transition-colors">{tr(r.titulo)}</p>
            <p className="text-white/60 text-[13px] leading-relaxed">{tr(r.desc)}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
