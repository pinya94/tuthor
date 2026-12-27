import { useState } from 'react'
import DondeVuelve from '../components/DondeVuelve'
import { EXTRA_MAX, perfilNivel } from '../lib/ritmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { RANGOS, generarPregunta, explicacion } from '../lib/lecturaGraficos'
import GraficoDatos from '../components/GraficoDatos'
import TablaDatos from '../components/TablaDatos'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { NIVELES_HUD } from '../lib/nivelPartida'

// ── Lee el Gráfico ───────────────────────────────────────────────────────────
// Se enseña una gráfica con datos y se pregunta POR ELLA: si crece o decrece,
// cuándo fue el máximo, entre qué dos años subió más, qué serie adelanta a
// cuál. La respuesta es un juicio sobre la forma, no una cuenta — que es lo que
// lo separa de Estadístico Exprés (calcular una medida) y de Caza la Función
// (ajustar una fórmula).
//
// Los datos son inventados pero el CONTEXTO no es decorado: los mismos números
// son la población de un pueblo, las ventas de una empresa o las temperaturas
// de una ciudad, y con eso cambian las unidades y lo que la respuesta
// significa. Leer un gráfico sin saber de qué habla es justamente lo que no se
// quiere enseñar.
//
// Contrarreloj y sin penalización por fallar: el objetivo es mirar rápido y
// decidir, no rumiar. Al fallar, el reloj se para y se lee por qué. La generación vive en lib/lecturaGraficos.js, con una
// batería de tests que genera miles de preguntas y comprueba que todas se
// pueden contestar mirando el dibujo.

const DIFS = {
  facil:   { ...RANGOS.facil,   time: 75, puntos: 10, bonus: 3 },
  medio:   { ...RANGOS.medio,   time: 70, puntos: 15, bonus: 3 },
  dificil: { ...RANGOS.dificil, time: 65, puntos: 22, bonus: 4 },
}

const DIF_LABEL = {
  facil:   { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
  medio:   { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
  dificil: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
}

// Los tres niveles son tres cosas distintas, no el mismo ejercicio con más
// puntos. Cada uno tiene su verbo, y por eso se dice en la tarjeta: leer el
// dato → leer la forma → calcular sobre los datos.
const DIF_QUE = {
  facil:   { es: 'LEER un dato', en: 'READ a value', ca: 'LLEGIR una dada' },
  medio:   { es: 'COMPARAR puntos', en: 'COMPARE points', ca: 'COMPARAR punts' },
  dificil: { es: 'CALCULAR con los datos', en: 'WORK IT OUT from the data', ca: 'CALCULAR amb les dades' },
}

const DIF_DESC = {
  facil: {
    es: 'Una sola serie. ¿Sube o baja? ¿Cuándo fue el máximo? La respuesta está en el dibujo.',
    en: 'One series. Going up or down? When was the peak? The answer is in the picture.',
    ca: 'Una sola sèrie. Puja o baixa? Quan va ser el màxim? La resposta és al dibuix.',
  },
  medio: {
    es: 'Hay que comparar dos puntos: cuánto cambió, dónde subió más. Y cuidado con los ejes que no empiezan en cero.',
    en: 'You compare two points: how much it changed, where it rose most. And watch for axes that skip zero.',
    ca: "Cal comparar dos punts: quant va canviar, on va pujar més. I compte amb els eixos que no comencen a zero.",
  },
  dificil: {
    es: 'La respuesta no está dibujada. Ingresos menos gastos, la media de unas notas, quién de los dos es mejor.',
    en: 'The answer is not drawn. Revenue minus costs, the mean of some marks, which of the two is better.',
    ca: 'La resposta no està dibuixada. Ingressos menys despeses, la mitjana d\'unes notes, qui dels dos és millor.',
  },
}

export default function LeeElGrafico() {
  const { lang, tr, localPath } = useLang()
  const { user } = useAuth()

  const [fase, setFase] = useState('intro') // intro | jugando | fin
  const [difId, setDifId] = useState('medio')
  const [ronda, setRonda] = useState(null)
  const [score, setScore] = useState(0)
  const [ganado, setGanado] = useState(0) // puntos del último acierto
  const [aciertos, setAciertos] = useState(0)
  const [jugadas, setJugadas] = useState(0)
  const [racha, setRacha] = useState(0)
  const [mejorRacha, setMejorRacha] = useState(0)
  const [elegida, setElegida] = useState(null)

  const dif = DIFS[difId]

  const ritmo = useRitmoPartida(perfilNivel(dif), {
    onSiguiente: () => nuevaRonda(dif),
    onFin: ({ jugadoSeg }) => {
      setFase('fin')
      if (!user || score <= 0) return
      saveActivity(user.uid, {
        type: 'juego', game: 'lee-el-grafico', score, passed: true, timeSpent: jugadoSeg,
        coinsEarned: computeCoins('lee-el-grafico', { score }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    },
  })

  function nuevaRonda(d) {
    setElegida(null)
    setRonda(generarPregunta(d, lang))
  }

  function startGame(id) {
    const d = DIFS[id]
    setDifId(id)
    setScore(0); setAciertos(0); setJugadas(0); setRacha(0); setMejorRacha(0)
    setFase('jugando')
    nuevaRonda(d)
    ritmo.empezar(perfilNivel(d))
  }

  const corregida = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  function responder(op) {
    if (ritmo.fase !== 'jugando') return
    const bien = op === ronda.correcta
    setElegida(op)
    setJugadas(j => j + 1)
    if (bien) {
      const suma = dif.puntos + Math.min(racha, 5) * 2
      setGanado(suma)
      setScore(s => s + suma)
      setAciertos(a => a + 1)
      setRacha(racha + 1)
      setMejorRacha(m => Math.max(m, racha + 1))
    } else {
      setRacha(0)
    }
    ritmo.responder(bien)
  }

  const seoTitle = tr({
    es: 'Lee el Gráfico — Interpreta datos de población, ventas y clima',
    en: 'Read the Chart — Interpret population, sales and climate data',
    ca: 'Llegeix el Gràfic — Interpreta dades de població, vendes i clima',
  })
  const seoDesc = tr({
    es: 'Mira una gráfica y responde: ¿crece o decrece? ¿cuándo fue el máximo? ¿entre qué años subió más? Datos de demografía, empresa y clima, con la trampa del eje que no empieza en cero.',
    en: 'Look at a chart and answer: growing or shrinking? when was the peak? between which years did it rise most? Demographic, business and climate data, including the axis that skips zero.',
    ca: 'Mira un gràfic i respon: creix o decreix? quan va ser el màxim? Dades de demografia, empresa i clima, amb el parany de l\'eix que no comença a zero.',
  })

  useArranqueDirecto(() => startGame(difId))

  if (fase === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <SEOHead title={seoTitle} description={seoDesc} path="/juegos/lee-el-grafico" lang={lang} />
        {/* Entrada con el formato común: dibujo, nivel, una frase, jugar; lo
            demás plegado en "¿Cómo se juega?". */}
        <div className="w-full max-w-md">
          <Link to={localPath('/juegos')}
            className="inline-block text-center text-white/30 hover:text-white/60 text-sm mb-6 transition-colors">
            <DondeVuelve to={localPath('/juegos')} />
          </Link>
          <CabeceraJuego slug="lee-el-grafico"
            badge={tr({ es: 'Matemáticas · Estadística', en: 'Maths · Statistics', ca: 'Matemàtiques · Estadística' })}
            titulo={tr({ es: 'Lee el Gráfico', en: 'Read the Chart', ca: 'Llegeix el Gràfic' })}
            sub={tr({ es: 'Mira la gráfica y responde.', en: 'Look at the chart and answer.', ca: 'Mira el gràfic i respon.' })} />

          <div className="flex justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-3 mx-auto w-fit">
            {Object.keys(DIFS).map((id, i) => (
              <button key={id} type="button" onClick={() => setDifId(id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${difId === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
                <NivelBarras clave={id} i={i} />{tr(DIF_LABEL[id])}
              </button>
            ))}
          </div>
          <p className="text-teal-300/70 text-[10.5px] font-bold uppercase tracking-wider text-center mb-0.5">{tr(DIF_QUE[difId])}</p>
          <p className="text-white/45 text-xs text-center mb-5">{tr(DIF_DESC[difId])}</p>

          <button type="button" onClick={() => startGame(difId)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-xl rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/30 mb-3">
            {tr({ es: 'Jugar', en: 'Play', ca: 'Jugar' })}
          </button>
          <ComoSeJuega>
            <div className="bg-[#141b2e] border border-white/[0.08] rounded-2xl p-4 space-y-2 text-sm text-white/60">
              <p>{tr({
                es: 'Sale una gráfica con datos y una pregunta sobre ella. Nada de fórmulas que memorizar: hay que mirar el dibujo y decidir.',
                en: 'You get a chart with data and a question about it. No formulas to memorise: look at the picture and decide.',
                ca: 'Surt un gràfic amb dades i una pregunta sobre ell. Res de fórmules per memoritzar: cal mirar el dibuix i decidir.',
              })}</p>
              <p>{tr({
                es: `Cada acierto suma segundos (hasta ${EXTRA_MAX}). Si fallas, el reloj se para y ves por qué.`,
                en: `Each correct answer adds seconds (up to ${EXTRA_MAX}). If you miss, the clock stops and you see why.`,
                ca: `Cada encert suma segons (fins a ${EXTRA_MAX}). Si falles, el rellotge s'atura i veus per què.`,
              })}</p>
              <p className="text-white/40">{tr({
                es: 'Población de un pueblo, ingresos y gastos de una empresa, notas de dos alumnos, temperaturas, días de lluvia, socios de un club…',
                en: "A town's population, a company's revenue and costs, two students' marks, temperatures, rainy days, club members…",
                ca: "Població d'un poble, ingressos i despeses d'una empresa, notes de dos alumnes, temperatures, dies de pluja, socis d'un club…",
              })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  if (fase === 'fin') {
    return (
      <GameEndScreen
        game="lee-el-grafico"
        emoji="📉"
        title={`${tr({ es: '¡Tiempo agotado!', en: 'Time is up!', ca: 'Temps esgotat!' })} · ${tr(DIF_LABEL[difId])}`}
        score={score}
        stats={[
          { label: tr({ es: 'Aciertos', en: 'Correct', ca: 'Encerts' }), value: `${aciertos}/${jugadas}`, emoji: '✅' },
          { label: tr({ es: 'Mejor racha', en: 'Best streak', ca: 'Millor ratxa' }), value: mejorRacha, emoji: '🔥' },
        ]}
        shareText={tr({
          es: `He leído ${aciertos} gráficos bien en Lee el Gráfico (${score} puntos).`,
          en: `I read ${aciertos} charts correctly in Read the Chart (${score} points).`,
          ca: `He llegit ${aciertos} gràfics bé a Llegeix el Gràfic (${score} punts).`,
        })}
        onPlayAgain={() => startGame(difId)}
        playAgainLabel={tr({ es: 'Otra vez', en: 'Again', ca: 'Un altre cop' })}
        secondaryActions={[{ label: tr({ es: 'Cambiar dificultad', en: 'Change difficulty', ca: 'Canviar dificultat' }), onClick: () => setFase('intro') }]}
        user={user} lang={lang}
      />
    )
  }

  const ctx = ronda?.contexto
  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-6">
      <SEOHead title={seoTitle} description={seoDesc} path="/juegos/lee-el-grafico" lang={lang} />
      <HudPartida niveles={NIVELES_HUD} nivel={difId} onCambiarNivel={startGame} puntos={score} racha={racha}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />
      <div className="w-full max-w-md">
        {ronda && (
          <>
            <div className="rounded-2xl border border-white/10 p-3 mb-3" style={{ background: 'rgba(17,20,29,0.86)' }}>
              <p className="text-white/40 text-[10.5px] font-bold uppercase tracking-widest text-center mb-1">
                {/* Cada familia tiene una cosa distinta que decir aquí: dos
                    series se nombran las dos, una serie suelta dice su
                    magnitud, y una serie de medida dice qué se mide. Sin
                    esto, las de media salían con la cabecera colgando:
                    "📕 Matemáticas ·" y nada detrás. */}
                {ctx.emoji} {tr(ctx.materia)}
                {ronda.leyenda ? ` · ${new Intl.ListFormat(lang).format(ronda.leyenda)}`
                  : ctx.magnitud ? ` · ${tr(ctx.magnitud)}`
                    : ctx.corto ? ` · ${tr(ctx.corto)}` : ""}
              </p>
              {/* Una clasificación no es un gráfico: se pinta como tabla. Es
                  el otro formato en el que llegan los datos en clase, y
                  leerlo es una destreza aparte. */}
              {ronda.formato === 'tabla' ? (
                <TablaDatos filas={ronda.filas} comp={ronda.comp} tr={tr}
                  marcarFila={ronda.marcarFila ?? null}
                  puntosLabel={tr({ es: 'Pts', en: 'Pts', ca: 'Pts' })} />
              ) : (
              <GraficoDatos
                valores={ronda.valores}
                segunda={ronda.segunda}
                etiquetas={ronda.etiquetas}
                tipo={ronda.grafico ?? ctx.grafico}
                ejeTruncado={ronda.ejeTruncado}
                marcar={ronda.marcar ?? []}
                leyenda={ronda.leyenda}
                etiquetarValores={ronda.etiquetarValores}
                formatEje={v => (ctx.escala >= 1000 ? `${v * ctx.escala / 1000}k` : String(v * ctx.escala))}
                titulo={tr(ctx.sujeto)}
              />
              )}
              {ronda.ejeTruncado && (
                // Se avisa en texto además de con la marca del eje: el objetivo
                // es que aprenda a desconfiar, no cazarle con una trampa muda.
                <p className="text-amber-400/70 text-[10.5px] text-center mt-1">
                  {tr({ es: '⚠ El eje no empieza en cero', en: '⚠ The axis does not start at zero', ca: '⚠ L\'eix no comença a zero' })}
                </p>
              )}
            </div>

            <p className="text-white font-bold text-[15px] text-center mb-3 leading-snug">{ronda.pregunta}</p>

            <div className="grid grid-cols-2 gap-2">
              {ronda.opciones.map(op => {
                const esCorrecta = op === ronda.correcta
                const elegidaEsta = elegida === op
                const estado = elegida === null ? 'idle' : esCorrecta ? 'bien' : elegidaEsta ? 'mal' : 'apagada'
                return (
                  <button key={op} type="button" onClick={() => responder(op)} disabled={corregida}
                    className={`px-3 py-3 rounded-xl border text-[13px] font-bold transition-colors ${
                      estado === 'bien' ? 'border-green-500/60 bg-green-500/15 text-green-300'
                        : estado === 'mal' ? 'border-red-500/60 bg-red-500/15 text-red-300'
                          : estado === 'apagada' ? 'border-white/5 text-white/25'
                            : 'border-white/10 bg-white/5 text-white hover:border-teal-500/40 hover:bg-white/10'
                    }`}>
                    {op}
                  </button>
                )
              })}
            </div>

            {corregida ? (
              <>
                {ritmo.fase === 'fallo' && <p className="text-white text-sm leading-snug text-center mt-3">{explicacion(ronda, lang)}</p>}
                <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} puntos={ganado} racha={racha} onSeguir={ritmo.seguir} />
              </>
            ) : (
              <p className="text-white/25 text-[11px] text-center mt-3">
                {aciertos}/{jugadas} · {tr({ es: 'racha', en: 'streak', ca: 'ratxa' })} {racha}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
