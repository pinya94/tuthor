import { useState } from 'react'
import { IconoIntro, NivelBarras } from '../components/IntroJuego'
import { useLang } from '../context/LangContext'
import PortadaExamen from '../components/PortadaExamen'
import EnviarClase from '../components/EnviarClase'
import { PruebaEjemplos } from '../components/EjemplosExamen'
import { nuevoMazo, posicionCorrecta, escrito } from '../lib/menorAMayor'
import ExamenColocar from '../components/ExamenColocar'
import SEOHead from '../components/SEOHead'

const MAX_VIDAS = 3
const N_CARTAS = 11    // 1 de ancla + 10 por colocar
const OBJETIVO = 7     // colocar 7 de 10 → aprobado

const DIFS = [
  { id: 'facil',   emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },     que: { es: 'Decimales y fracciones sencillas', en: 'Decimals and simple fractions', ca: 'Decimals i fraccions senzilles' } },
  { id: 'medio',   emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },   que: { es: 'Fracciones, decimales y porcentajes mezclados', en: 'Fractions, decimals and percentages mixed', ca: 'Fraccions, decimals i percentatges barrejats' } },
  { id: 'dificil', emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' }, que: { es: 'Todo lo anterior y números negativos', en: 'All of the above plus negative numbers', ca: 'Tot l\'anterior i nombres negatius' } },
]

const TIPO_LABEL = {
  fraccion:   { es: 'fracción', en: 'fraction', ca: 'fracció' },
  decimal:    { es: 'decimal', en: 'decimal', ca: 'decimal' },
  porcentaje: { es: 'porcentaje', en: 'percentage', ca: 'percentatge' },
  entero:     { es: 'entero', en: 'integer', ca: 'enter' },
}

export default function MenorAMayorExamen() {
  const { lang, localPath, tr } = useLang()
  const [difId, setDifId] = useState('medio')
  const [vez, setVez]     = useState(0) // 0, la portada; luego, cada intento

  const seo = {
    es: { title: 'Examen de ordenar números — fracciones, decimales y porcentajes', desc: 'Examen interactivo para ordenar de menor a mayor fracciones, decimales, porcentajes y negativos, con nota final. Coloca cada número en su sitio en la recta. Gratis, Primaria y ESO.', path: '/examen/menor-a-mayor-test' },
    en: { title: 'Ordering numbers exam — fractions, decimals and percentages', desc: 'Interactive exam to order fractions, decimals, percentages and negatives from least to greatest, with a final grade. Place each number on the line. Free.', path: '/en/examen/menor-a-mayor-test' },
    ca: { title: 'Examen d\'ordenar nombres — fraccions, decimals i percentatges', desc: 'Examen interactiu per ordenar de menor a major fraccions, decimals, percentatges i negatius, amb nota final. Col·loca cada nombre a la recta. Gratis, Primària i ESO.', path: '/ca/examen/menor-a-mayor-test' },
  }[lang] ?? null
  const meta = seo && <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={lang} />

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (!vez) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100dvh-4rem)] px-4 py-8">
        {meta}
        <div className="max-w-md w-full">
          <PortadaExamen id="menor-a-mayor-test" path="/examen/menor-a-mayor-test" arte="menor-a-mayor"
            titulo={{ es: "Examen: Ordenar de Menor a Mayor", en: "Exam: Order Least to Greatest", ca: "Examen: Ordenar de Menor a Major" }}
            sub={{ es: "Fracciones, decimales y porcentajes en la recta", en: "Fractions, decimals and percentages on the line", ca: "Fraccions, decimals i percentatges a la recta" }}
            datos={[{ es: "10 números", en: "10 numbers", ca: "10 nombres" }, { es: "Sin reloj", en: "No timer", ca: "Sense rellotge" }]} />

          <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-3">
            {DIFS.map(d => (
              <button key={d.id} onClick={() => setDifId(d.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  difId === d.id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'
                }`}>
                <NivelBarras clave={d.id} />{tr(d.label)}
              </button>
            ))}
          </div>
          <p className="text-white/40 text-sm text-center mb-6">{tr(DIFS.find(d => d.id === difId).que)}</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 space-y-3">
            {[
              { icon: '🃏', title: tr({ es: 'Coloca cada número en su sitio', en: 'Place each number in order', ca: 'Col·loca cada nombre al seu lloc' }), desc: tr({ es: 'Aparece un número (fracción, decimal, porcentaje o entero) y decides dónde va en la recta, de menor a mayor.', en: 'A number appears (fraction, decimal, percentage or integer) and you decide where it goes on the line, least to greatest.', ca: 'Apareix un nombre (fracció, decimal, percentatge o enter) i decideixes on va a la recta, de menor a major.' }) },
              { icon: '❤️', title: tr({ es: `${MAX_VIDAS} vidas`, en: `${MAX_VIDAS} lives`, ca: `${MAX_VIDAS} vides` }), desc: tr({ es: 'Cada error te cuesta una vida y se revela el valor decimal para aprender.', en: 'Each mistake costs a life and the decimal value is revealed so you learn.', ca: 'Cada error et costa una vida i es revela el valor decimal per aprendre.' }) },
              { icon: '🏆', title: tr({ es: `Coloca ${OBJETIVO} de 10 → Apruebas`, en: `Place ${OBJETIVO} of 10 → Pass`, ca: `Col·loca ${OBJETIVO} de 10 → Aproves` }), desc: tr({ es: 'Al final tienes nota, como en un examen.', en: 'You get a grade at the end, like an exam.', ca: 'Al final tens nota, com en un examen.' }) },
            ].map(r => (
              <div key={r.title} className="flex items-start gap-3">
                <IconoIntro emoji={r.icon} />
                <div>
                  <p className="text-white font-bold text-sm">{r.title}</p>
                  <p className="text-white/40 text-xs mt-0.5">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button onClick={() => setVez(1)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/30">
            {tr({ es: 'Empezar el examen →', en: 'Start the exam →', ca: 'Començar l\'examen →' })}
          </button>
          <EnviarClase ancho className="mt-3" />
          <PruebaEjemplos id="menor-a-mayor-test" />
        </div>
      </div>
    )
  }

  return (
    <ExamenColocar key={vez} id="menor-a-mayor-test" emoji="🔢" meta={meta}
      titulo={`${tr({ es: 'Ordenar de menor a mayor', en: 'Order least to greatest', ca: 'Ordenar de menor a major' })} · ${tr(DIFS.find(d => d.id === difId).label)}`}
      mazo={() => nuevoMazo(difId, N_CARTAS)} posicion={posicionCorrecta} vidas={MAX_VIDAS} pausa={1700}
      actividad={n => ({
        // category = id del examen (no la dificultad): así la tarea del
        // profesor "Fracciones → Ordenar de Menor a Mayor" se completa sola.
        type: 'examen', game: 'menor-a-mayor-test', category: 'menor-a-mayor-test',
        score: n * 10, aciertos: n, total: N_CARTAS - 1, paraAprobar: OBJETIVO,
        coinsEarned: Math.min(n * 20, 200), passed: n >= OBJETIVO,
      })}
      tablero={{
        accent: 'sky', tuLineaLabel: { es: 'Tu recta, de menor a mayor', en: 'Your line, least to greatest', ca: 'La teva recta, de menor a major' },
        getName: it => escrito(it.expr, lang), getDesc: () => '', getReveal: it => escrito(it.decimal, lang),
        getBadge: it => ({ text: tr(TIPO_LABEL[it.tipo]), cls: 'text-sky-300 bg-sky-500/10 border-sky-500/30' }),
      }}
      salir={{ onClick: () => setVez(0) }} onRepetir={() => setVez(n => n + 1)} acciones={[
        { label: tr({ es: 'Cambiar de nivel', en: 'Change level', ca: 'Canviar de nivell' }), onClick: () => setVez(0) },
        { label: tr({ es: 'Jugar la versión libre', en: 'Play the free-play version', ca: 'Jugar la versió lliure' }), to: localPath('/juegos/menor-a-mayor') },
      ]} />
  )
}
