import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useTextoTema } from '../lib/textoTema'

const HojaDelTema = lazy(() => import('./HojaDelTema'))

// El material en papel DE ESTE TEMA, dentro de la página que lo explica.
//
// Las páginas de /estudiar/<materia>/<tema> son texto que explica el tema y
// desde el que se lanzan los ejercicios: quien está ahí ya está preparando
// esa clase. Ofrecerle las tarjetas de esa misma época (no un enlace genérico
// a /recursos) es la diferencia entre un banner y algo que se usa.
//
// No se pinta nada si el tema no tiene material, así que se puede montar en
// cualquier página de tema sin comprobar antes si le toca.
//
// Qué se ofrece (los imprimibles del catálogo y las tarjetas de repaso del
// banco de examen) viene ya contado con el texto del tema: ver `papelDe` en
// data/textosPorPagina.js. Las tarjetas se bajan al pulsar un botón.

export default function RecursosDelTema({ materia, tema }) {
  const { tr, localPath } = useLang()
  const hojas = useTextoTema(tema)?.papel
  const [abierta, setAbierta] = useState(null) // { id, varianteId }

  if (!hojas) return null

  return (
    <section className="mb-10">
      <h2 className="text-2xl font-black text-white mb-2">
        🖨️ {tr({ es: 'Para trabajarlo en papel', en: 'To work on it on paper', ca: 'Per treballar-ho en paper' })}
      </h2>
      <p className="text-white/55 mb-5">
        {tr({
          es: 'Material listo para imprimir y recortar de este mismo tema. Sin registro.',
          en: 'Material ready to print and cut out, on this same topic. No sign-up.',
          ca: "Material a punt per imprimir i retallar d'aquest mateix tema. Sense registre.",
        })}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {hojas.map(({ id, emoji, titulo, desc, opciones }) => (
          <div key={id} className="rounded-2xl border border-white/10 p-5" style={{ background: 'rgba(17,20,29,0.86)' }}>
            <p className="text-white font-bold text-[15px] mb-1">{emoji} {tr(titulo)}</p>
            <p className="text-white/50 text-[13px] leading-relaxed mb-3">{tr(desc)}</p>
            <div className="flex flex-wrap gap-1.5">
              {tr(opciones).map(v => (
                <button key={v.id} type="button" onClick={() => setAbierta({ id, varianteId: v.id })}
                  className="text-[12px] font-bold px-3 py-1.5 rounded-lg border border-teal-500/30 text-teal-300 hover:bg-teal-500/10 transition-colors">
                  🖨️ {v.label} <span className="text-white/30">{v.n}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Link to={localPath('/recursos')}
        className="inline-block mt-4 text-[13px] font-bold text-white/45 hover:text-white/80 transition-colors">
        {tr({ es: 'Ver todos los recursos imprimibles →', en: 'See all printable resources →', ca: 'Veure tots els recursos imprimibles →' })}
      </Link>

      {abierta && (
        <Suspense fallback={<p role="status" className="fixed inset-x-0 bottom-6 z-50 mx-auto w-fit rounded-xl bg-[#141b2e] border border-white/15 px-4 py-2 text-white text-sm">{tr({ es: 'Preparando la hoja…', en: 'Getting the sheet ready…', ca: 'Preparant el full…' })}</p>}>
          <HojaDelTema {...abierta} materia={materia} tema={tema} onClose={() => setAbierta(null)} />
        </Suspense>
      )}
    </section>
  )
}
