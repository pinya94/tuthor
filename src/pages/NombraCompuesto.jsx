import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/formulacion'
import PreguntaFormula from '../components/formulacion/PreguntaFormula'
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
             desc: { es: 'Óxidos, hidruros y sales: clasifícalos y escribe su fórmula', en: 'Oxides, hydrides and salts: sort them and write their formula', ca: 'Òxids, hidrurs i sals: classifica’ls i escriu-ne la fórmula' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'También hidróxidos, y monta el nombre de Stock', en: 'Hydroxides too, and build the Stock name', ca: 'També hidròxids, i munta el nom de Stock' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Prefijos y oxoácidos: hipo-, per-, -oso, -ico', en: 'Prefixes and oxoacids: hypo-, per-, -ous, -ic', ca: 'Prefixos i oxoàcids: hipo-, per-, -ós, -ic' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[nombra-compuesto] los niveles de la pantalla no coinciden con NIVELES')
}

export default function NombraCompuesto() {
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
    setRonda(prev => genRonda(niv, { evitar: prev?.clave }))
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
          type: 'juego', game: 'nombra-compuesto', category: 'formulacion',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('nombra-compuesto', { score: pts }),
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
    title: tr({ es: 'Nombra el compuesto — Juego de formulación inorgánica', en: 'Name the Compound — Inorganic nomenclature game', ca: 'Anomena el compost — Joc de formulació inorgànica' }),
    desc: tr({
      es: 'Formulación inorgánica jugando: óxidos, hidruros, sales binarias, hidróxidos y oxoácidos. Del nombre a la fórmula y de la fórmula al nombre, con nomenclatura de Stock y por prefijos y el cruce de valencias. Gratis, para 3.º y 4.º de ESO.',
      en: 'Inorganic nomenclature as a game: oxides, hydrides, binary salts, hydroxides and oxoacids. From name to formula and formula to name, with Stock and prefix nomenclature and the valency swap. Free.',
      ca: 'Formulació inorgànica jugant: òxids, hidrurs, sals binàries, hidròxids i oxoàcids. Del nom a la fórmula i de la fórmula al nom, amb nomenclatura de Stock i amb prefixos i l’encreuament de valències. Gratis, per a 3r i 4t d’ESO.',
    }),
    path: '/juegos/nombra-compuesto',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="nombra-compuesto"
            badge={tr({ es: 'Química · Formulación', en: 'Chemistry · Nomenclature', ca: 'Química · Formulació' })}
            titulo={tr({ es: '🔣 Nombra el compuesto', en: '🔣 Name the Compound', ca: '🔣 Anomena el compost' })}
            sub={tr({ es: 'De nombre a fórmula y de fórmula a nombre, cruzando valencias', en: 'From name to formula and back, swapping valencies', ca: 'De nom a fórmula i de fórmula a nom, encreuant valències' })} />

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
              <p>{tr({ es: 'Sale el nombre de un compuesto y escribes su fórmula ajustando los subíndices con − y +, o sale la fórmula y montas su nombre con piezas (la primera palabra y el número romano, los prefijos, o hipo-, per-, -oso e -ico). El truco para escribir la fórmula es cruzar las valencias: el hierro(III) con el oxígeno (2) da Fe₂O₃; si los dos números se pueden simplificar, se simplifican (CaO, no Ca₂O₂).', en: 'The name of a compound appears and you write its formula by setting the subscripts with − and +, or the formula appears and you build its name from pieces (the word and the Roman numeral, the prefixes, or hypo-, per-, -ous and -ic). The trick for writing the formula is to swap the valencies: iron(III) with oxygen (2) gives Fe₂O₃; if both numbers can be simplified, simplify them (CaO, not Ca₂O₂).', ca: 'Surt el nom d’un compost i n’escrius la fórmula ajustant els subíndexs amb − i +, o surt la fórmula i en muntes el nom amb peces (la primera paraula i el nombre romà, els prefixos, o hipo-, per-, -ós i -ic). El truc per escriure la fórmula és encreuar les valències: el ferro(III) amb l’oxigen (2) dona Fe₂O₃; si els dos nombres es poden simplificar, se simplifiquen (CaO, no Ca₂O₂).' })}</p>
              <p>{tr({ es: 'En la nomenclatura de Stock, el número romano es la valencia del metal y solo se escribe si tiene más de una (hierro(III), pero cloruro de sodio). Por prefijos se cuentan los átomos: trióxido de dihierro. Las oxisales se forman igual, con el grupo entre paréntesis si hace falta: Fe₂(SO₄)₃; el ácido en -ico da la sal en -ato y el -oso, en -ito. En difícil entran los oxoácidos (-ico para la valencia mayor y -oso para la menor) y los peróxidos, donde el O₂ no se simplifica: Na₂O₂.', en: 'In Stock nomenclature, the Roman numeral is the metal’s valency and is only written if it has more than one (iron(III), but sodium chloride). With prefixes you count the atoms: diiron trioxide. Oxosalts work the same way, with the group in brackets when needed: Fe₂(SO₄)₃; an -ic acid gives an -ate salt and an -ous acid, an -ite salt. On hard the oxoacids come in (-ic for the higher valency and -ous for the lower) and peroxides, where O₂ is never simplified: Na₂O₂.', ca: 'En la nomenclatura de Stock, el nombre romà és la valència del metall i només s’escriu si en té més d’una (ferro(III), però clorur de sodi). Amb prefixos es compten els àtoms: triòxid de diferro. Les oxisals es formen igual, amb el grup entre parèntesis si cal: Fe₂(SO₄)₃; l’àcid en -ic dona la sal en -at i el -ós, en -it. En difícil hi entren els oxoàcids (-ic per a la valència més gran i -ós per a la menor) i els peròxids, on l’O₂ no se simplifica: Na₂O₂.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡La formulación ya no te asusta!' : '¡Formulas como la IUPAC! 🔣',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Nomenclature holds no fear for you!' : 'You name like IUPAC itself! 🔣',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'La formulació ja no et fa por!' : 'Formules com la IUPAC! 🔣',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} compuestos en Nombra el compuesto de Tuthor 🔣 — ¿puedes superarme? https://tuthor.es/juegos/nombra-compuesto`,
      en: `I got ${aciertos} compounds right in Tuthor’s Name the Compound 🔣 — can you beat me? https://tuthor.es/juegos/nombra-compuesto`,
      ca: `He encertat ${aciertos} compostos a Anomena el compost de Tuthor 🔣 — em pots superar? https://tuthor.es/juegos/nombra-compuesto`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="nombra-compuesto" emoji="🔣" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaFormula key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
