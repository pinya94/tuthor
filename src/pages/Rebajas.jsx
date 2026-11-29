import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/rebajas'
import PreguntaRebajas from '../components/rebajas/PreguntaRebajas'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// Ritmo de partida común (lib/ritmoPartida): el reloj se para al corregir,
// tras un fallo se sigue con «Seguir» y el bonus tiene tope por partida.
const PERFIL = 'pasos'
const PF = PERFILES[PERFIL]

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Descuentos redondos: cuánto pagas y cuánto te ahorras', en: 'Round discounts: what you pay and what you save', ca: 'Descomptes rodons: quant pagues i quant t’estalvies' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Qué % es, el IVA y comparar ofertas como el 3×2', en: 'What % it is, VAT and comparing deals like 3 for 2', ca: 'Quin % és, l’IVA i comparar ofertes com el 3×2' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'El precio de antes, quitar el IVA y descuentos encadenados', en: 'The old price, removing VAT and chained discounts', ca: 'El preu d’abans, treure l’IVA i descomptes encadenats' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[rebajas] los niveles de la pantalla no coinciden con NIVELES')
}

export default function Rebajas() {
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const backPath = location.state?.backPath

  const [screen, setScreen] = useState('intro')
  const [nivel, setNivel] = useState('facil')
  const [aciertos, setAciertos] = useState(0)
  const [streak, setStreak] = useState(0)
  const [ronda, setRonda] = useState(null)
  const [elegida, setElegida] = useState(null)
  const [jugado, setJugado] = useState(0)
  const nivelRef = useRef('facil')

  const aciertosRef = useRef(0)

  const next = useCallback(niv => {
    setRonda(genRonda(niv))
    setElegida(null)
  }, [])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'rebajas', category: 'porcentajes',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('rebajas', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  // Empezar o reempezar (también al cambiar de nivel en plena partida).
  const startGame = useCallback((niv = 'facil') => {
    setNivel(niv); nivelRef.current = niv
    setScreen('playing')
    aciertosRef.current = 0
    setAciertos(0); setStreak(0); setJugado(0)
    empezar()
    next(niv)
  }, [next, empezar])

  function responder(r) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    setElegida(r)
    const bien = esCorrecta(ronda, r)
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const seo = {
    title: tr({ es: 'Rebajas — Juego de porcentajes, descuentos e IVA', en: 'Sale! — Percentages, discounts and VAT game', ca: 'Rebaixes — Joc de percentatges, descomptes i IVA' }),
    desc: tr({
      es: 'Porcentajes de tienda de verdad: calcula y teclea el precio con descuento, el IVA, el precio original o la rebaja encadenada, y compara ofertas 3×2. Juego de matemáticas gratis.',
      en: 'Shop price tags with discounts, VAT, the old price, chained sales and 3-for-2 deals. Work out what you pay and spot the percentage traps. Free maths game.',
      ca: 'Etiquetes de botiga amb descomptes, IVA, el preu d’abans, rebaixes encadenades i ofertes 3×2. Calcula quant pagues i descobreix els paranys dels percentatges. Joc de matemàtiques gratis.',
    }),
    path: '/juegos/rebajas',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="rebajas"
            badge={tr({ es: 'Matemáticas · Porcentajes', en: 'Maths · Percentages', ca: 'Matemàtiques · Percentatges' })}
            titulo={tr({ es: '🛍️ Rebajas', en: '🛍️ Sale!', ca: '🛍️ Rebaixes' })}
            sub={tr({ es: '¿Cuánto pagas de verdad? Descuentos, IVA y ofertas con trampa', en: 'What do you really pay? Discounts, VAT and tricky deals', ca: 'Quant pagues de debò? Descomptes, IVA i ofertes amb parany' })} />

          <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-2">{tr({ es: 'Elige nivel', en: 'Choose a level', ca: 'Tria nivell' })}</p>
          <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-2">
            {Object.entries(DIFS).map(([id, d], i) => (
              <button key={id} onClick={() => setNivel(id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${nivel === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
                <NivelBarras clave={id} i={i} />{tr(d.label)}
              </button>
            ))}
          </div>
          <p className="text-white/40 text-xs text-center mb-5">{tr(DIFS[nivel].desc)}</p>

          <button onClick={() => startGame(nivel)}
            className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-400 transition-colors">
            {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
          </button>
          <ComoSeJuega>
            <div className="space-y-2 text-white/70 text-sm">
              <p>{tr({ es: 'Sale la etiqueta de un producto con el camino del precio: el precio, el porcentaje y el precio final. Uno de ellos es un «?» y no hay opciones: haces la cuenta y la tecleas, con céntimos si hace falta. Al comparar dos tiendas, escribes lo que pagarías en cada una.', en: 'A product tag appears showing the price’s journey: the price, the percentage and the final price. One of them is a «?» and there are no options: you work it out and type it, pennies included. When comparing two shops, you type what you would pay in each.', ca: 'Surt l’etiqueta d’un producte amb el camí del preu: el preu, el percentatge i el preu final. Un d’ells és un «?» i no hi ha opcions: fas el compte i el tecleges, amb cèntims si cal. En comparar dues botigues, escrius el que pagaries a cadascuna.' })}</p>
              <p>{tr({ es: 'El truco es pensar en multiplicar: un 25 % de descuento es pagar el 75 %, o sea, × 0,75; sumar el 21 % de IVA es × 1,21. Con eso salen todas, incluido el precio de antes de la rebaja: se divide.', en: 'The trick is to think in multiplying: 25% off means paying 75%, that is × 0.75; adding 21% VAT is × 1.21. That solves them all, including the price before the sale: you divide.', ca: 'El truc és pensar a multiplicar: un 25 % de descompte és pagar el 75 %, és a dir, × 0,75; sumar el 21 % d’IVA és × 1,21. Amb això surten totes, fins i tot el preu d’abans de la rebaixa: es divideix.' })}</p>
              <p>{tr({ es: 'Ojo con las trampas: subir un 20 % y bajar un 20 % no te deja igual, un 20 % más un 10 % extra no es un 30 %, y un 3×2 puede salir mejor o peor que un −30 %. Las opciones incluyen justo esos errores.', en: 'Watch out for the traps: going up 20% and down 20% does not leave you where you started, 20% plus an extra 10% is not 30%, and 3 for 2 can be better or worse than 30% off. The options include exactly those mistakes.', ca: 'Compte amb els paranys: pujar un 20 % i baixar un 20 % no et deixa igual, un 20 % més un 10 % extra no és un 30 %, i un 3×2 pot sortir millor o pitjor que un −30 %. Les opcions inclouen just aquests errors.' })}</p>
              <p className="text-white/40 text-xs pt-1">⏱️ {PF.base}s · {tr({ es: `Acierto +10 y +${PF.porAcierto}s · Fallo −${PF.porFallo}s · el reloj se para mientras lees la corrección`, en: `Correct +10 and +${PF.porAcierto}s · Wrong −${PF.porFallo}s · the clock stops while you read the correction`, ca: `Encert +10 i +${PF.porAcierto}s · Error −${PF.porFallo}s · el rellotge s’atura mentre llegeixes la correcció` })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  if (screen === 'end') {
    const pts = aciertos * 10
    const msg = tr({
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buen ojo para las ofertas!' : '¡No hay rebaja que se te escape! 🛍️',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Sharp eye for a deal!' : 'No sale gets past you! 🛍️',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bon ull per a les ofertes!' : 'No se t’escapa cap rebaixa! 🛍️',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} precios de rebajas en Tuthor 🛍️ — ¿puedes superarme? https://tuthor.es/juegos/rebajas`,
      en: `I got ${aciertos} sale prices right on Tuthor 🛍️ — can you beat me? https://tuthor.es/juegos/rebajas`,
      ca: `He encertat ${aciertos} preus de rebaixes a Tuthor 🛍️ — em pots superar? https://tuthor.es/juegos/rebajas`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="rebajas" emoji="🛍️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'aciertos', en: 'correct', ca: 'encerts' }), value: aciertos, emoji: '✅' },
          { label: tr({ es: 'segundos', en: 'seconds', ca: 'segons' }), value: jugado, emoji: '⏱️' }]}
        shareText={shareText} user={user} lang={l}
        onPlayAgain={() => startGame(nivel)} secondaryActions={secondary} />
    )
  }

  if (!ronda) return null
  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-3 sm:px-4 py-4">
      {head}
      <HudPartida niveles={DIFS} nivel={nivel} onCambiarNivel={startGame} puntos={aciertos * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      <div className="w-full max-w-[480px]">
        <PreguntaRebajas key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
