import { useState } from 'react'
import { useLang } from '../context/LangContext'
import { FICHAS_CA, FICHAS_EN, FICHAS_ES } from '../data/infoJuegosFichas'
import { HojaActividad, VisorHoja } from './HojasImprimibles'
import { Impresora } from './IconosProfesor'

// Pestaña «Actividades» de RecursosImprimibles. Va aparte porque necesita las
// fichas de todos los juegos enteras (309 KB) y casi nadie la abre: se baja al
// tocar la pestaña.
export default function ActividadesPapel() {
  const { lang, tr } = useLang()
  const [filtro, setFiltro] = useState('todas')
  const [abierta, setAbierta] = useState(null) // slug

  const fichas = { es: FICHAS_ES, en: FICHAS_EN, ca: FICHAS_CA }[lang] ?? FICHAS_ES
  // Solo las que tienen actividad en papel: una ficha nueva sin `enPapel` no
  // debe colarse como una hoja en blanco.
  const conPapel = Object.entries(fichas).filter(([, f]) => f.enPapel?.pasos?.length > 0)
  // filter(Boolean): una ficha sin `asignatura` (le pasó a Lee el Gráfico)
  // pintaba un botón de filtro vacío con key nula.
  const asignaturas = [...new Set(conPapel.map(([, f]) => f.asignatura).filter(Boolean))].sort()
  const visibles = conPapel.filter(([, f]) => filtro === 'todas' || f.asignatura === filtro)

  return (
    <>
      <p className="text-white/60 text-[14px] leading-snug mb-4 max-w-xl">
        {tr({
          es: `${conPapel.length} formas de llevar un juego al papel. Son instrucciones: el material lo pones tú.`,
          en: `${conPapel.length} ways to take a game to paper. These are instructions: you provide the material.`,
          ca: `${conPapel.length} maneres de portar un joc al paper. Són instruccions: el material el poses tu.`,
        })}
      </p>
      <div className="flex flex-wrap gap-1 mb-3">
        {[{ id: 'todas', label: tr({ es: 'Todas', en: 'All', ca: 'Totes' }) }, ...asignaturas.map(a => ({ id: a, label: a }))].map(a => (
          <button key={a.id} type="button" onClick={() => setFiltro(a.id)}
            className={`text-[12.5px] font-bold px-2.5 py-1 rounded-lg border transition-colors ${
              filtro === a.id ? 'bg-white/15 border-white/25 text-white' : 'border-white/10 text-white/55 hover:text-white'
            }`}>
            {a.label}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {visibles.map(([slug, f]) => (
          <button key={slug} type="button" onClick={() => setAbierta(slug)}
            className="w-full flex items-center gap-2.5 text-left px-3 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-teal-500/40 hover:bg-white/5 transition-colors">
            <span className="text-base shrink-0">{f.emoji}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-white text-[13.5px] font-bold truncate">{f.titulo}</span>
              <span className="block text-white/55 text-[12px] truncate">{f.enPapel.titulo}</span>
            </span>
            <Impresora className="w-4 h-4 text-white/35 shrink-0" />
          </button>
        ))}
      </div>
      {abierta && (
        <VisorHoja onClose={() => setAbierta(null)} tr={tr}>
          <HojaActividad ficha={fichas[abierta]} tr={tr} />
        </VisorHoja>
      )}
    </>
  )
}
