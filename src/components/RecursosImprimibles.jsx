import { lazy, Suspense, useState } from 'react'
import { useLang } from '../context/LangContext'
import { IMPRIMIBLES, IMPRIMIBLE_IDS, tarjetasDe, variantesDe } from '../lib/materialImprimible'
import { HojaTarjetas, VisorHoja } from './HojasImprimibles'

const ActividadesPapel = lazy(() => import('./ActividadesPapel'))

// Recursos del profesor, en dos apartados que NO son lo mismo:
//
//   · Actividades — la versión en papel de cada juego (el `enPapel` que ya
//     vivía en infoJuegosFichas.js). Son INSTRUCCIONES: "escribe 15-20
//     eventos en tarjetas y repártelas".
//   · Imprimibles — el material de verdad (src/lib/materialImprimible.js).
//     Trae esas tarjetas YA escritas con los datos de los juegos, listas
//     para recortar.
//
// Mezclarlos era el fallo de la primera versión: todo se anunciaba como
// "fichas para imprimir" cuando la mitad solo decía qué hacer, y el profesor
// se encontraba una hoja que le mandaba a él fabricar el material.
//
// Impresión: .imprimir-solo-esto / .no-imprimir (src/index.css), las mismas
// dos clases que ya usa el boletín. Sin librería de PDF.

export default function RecursosImprimibles() {
  const { lang, tr } = useLang()
  const [seccion, setSeccion] = useState('imprimibles') // 'imprimibles' | 'actividades'
  const [abierta, setAbierta] = useState(null) // { id, varianteId }

  const SECCIONES = [
    { id: 'imprimibles', label: tr({ es: 'Imprimibles', en: 'Printables', ca: 'Imprimibles' }) },
    { id: 'actividades', label: tr({ es: 'Actividades', en: 'Activities', ca: 'Activitats' }) },
  ]

  return (
    <>
      <section>
        <div className="inline-flex gap-1 p-1 bg-black/25 border border-white/10 rounded-xl mb-4">
          {SECCIONES.map(s => (
            <button key={s.id} type="button" onClick={() => setSeccion(s.id)}
              className={`text-[13.5px] font-bold px-4 py-2 rounded-lg transition-colors ${
                seccion === s.id ? 'bg-white/15 text-white' : 'text-white/55 hover:text-white'
              }`}>
              {s.label}
            </button>
          ))}
        </div>

        {seccion === 'imprimibles' ? (
          <>
            <p className="text-white/60 text-[14px] leading-snug mb-4 max-w-xl">
              {tr({
                es: 'Material ya hecho: tarjetas escritas y listas para recortar.',
                en: 'Ready-made material: cards already written, ready to cut out.',
                ca: 'Material ja fet: targetes escrites i a punt per retallar.',
              })}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
              {IMPRIMIBLE_IDS.map(id => {
                const d = IMPRIMIBLES[id]
                return (
                  <div key={id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="flex items-center gap-2.5 text-white text-[15.5px] font-black leading-snug mb-1.5">
                      <span className="w-9 h-9 shrink-0 rounded-xl bg-white/[0.07] grid place-items-center text-xl" aria-hidden="true">{d.emoji}</span>
                      {d.titulo[lang] ?? d.titulo.es}
                    </p>
                    <p className="text-white/60 text-[13px] leading-snug mb-3.5">{d.desc[lang] ?? d.desc.es}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {variantesDe(id, lang).map(v => (
                        <button key={v.id} type="button"
                          onClick={() => setAbierta({ id, varianteId: v.id })}
                          className="text-[12.5px] font-bold px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.03] text-white/80 hover:border-teal-400/60 hover:bg-teal-500/15 hover:text-white transition-colors">
                          {v.label} <span className="text-white/40 font-semibold">{v.n}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <Suspense fallback={<p className="text-white/50 text-sm py-6">{tr({ es: 'Cargando…', en: 'Loading…', ca: 'Carregant…' })}</p>}>
            <ActividadesPapel />
          </Suspense>
        )}
      </section>

      {abierta && (
        <VisorHoja onClose={() => setAbierta(null)} tr={tr}>
          <HojaTarjetas imprimible={IMPRIMIBLES[abierta.id]} variante={variantesDe(abierta.id, lang).find(v => v.id === abierta.varianteId)}
            tarjetas={tarjetasDe(abierta.id, abierta.varianteId, lang)} tr={tr} lang={lang} />
        </VisorHoja>
      )}
    </>
  )
}
