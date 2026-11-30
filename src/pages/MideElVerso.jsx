import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/mideVerso'
import PreguntaVerso from '../components/mideVerso/PreguntaVerso'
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
             desc: { es: 'Octosílabos: cuenta sílabas, mira la última palabra y la rima', en: 'Eight-syllable lines: count, check the last word and the rhyme', ca: 'Octosíl·labs: compta síl·labes, mira l’última paraula i la rima' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Versos de 7 a 11 sílabas y su nombre', en: 'Lines of 7 to 11 syllables and their names', ca: 'Versos de 7 a 11 síl·labes i el seu nom' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Alejandrinos con cesura y estrofas: redondilla, cuarteto, romance…', en: 'Alexandrines with caesura and stanzas: redondilla, cuarteto, romance…', ca: 'Alexandrins amb cesura i estrofes: redondilla, quartet, romanç…' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[mide-el-verso] los niveles de la pantalla no coinciden con NIVELES')
}

export default function MideElVerso() {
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
          type: 'juego', game: 'mide-el-verso', category: 'metrica',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('mide-el-verso', { score: pts }),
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
    title: tr({ es: 'Mide el verso — Juego de métrica: sílabas, sinalefa, rima y estrofas', en: 'Measure the Verse — Spanish metre game: syllables, synalepha, rhyme', ca: 'Mesura el vers — Joc de mètrica castellana: síl·labes, sinalefa i rima' }),
    desc: tr({
      es: 'Mide versos de Garcilaso, Quevedo, Bécquer, Machado o Lorca: sílabas métricas con sinalefa y ley del acento final, rima consonante o asonante y estrofas. Juego de Lengua gratis.',
      en: 'Measure lines by Garcilaso, Quevedo, Bécquer, Machado or Lorca: metrical syllables with synalepha and the final-stress rule, full rhyme or assonance, and stanzas.',
      ca: 'Mesura versos de Garcilaso, Quevedo, Bécquer, Machado o Lorca: síl·labes mètriques amb sinalefa i llei de l’accent final, rima consonant o assonant i estrofes.',
    }),
    path: '/juegos/mide-el-verso',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="mide-el-verso"
            badge={tr({ es: 'Lengua · Métrica', en: 'Spanish · Metre', ca: 'Llengua · Mètrica' })}
            titulo={tr({ es: '✒️ Mide el verso', en: '✒️ Measure the Verse', ca: '✒️ Mesura el vers' })}
            sub={tr({ es: 'Sílabas, sinalefas, rima y estrofas', en: 'Syllables, synalephas, rhyme and stanzas', ca: 'Síl·labes, sinalefes, rima i estrofes' })} />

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
              <p>{tr({ es: 'Sale un fragmento de un poema clásico. No hay opciones: según la ronda tecleas las sílabas métricas del verso señalado, tocas la sílaba tónica de su última palabra, llevas versos a la caja de su medida (octosílabo, endecasílabo…) o parejas de palabras a consonante, asonante o sin rima, o pones a cada verso su letra (a, b o –) para sacar el esquema de la estrofa.', en: 'An excerpt from a classic Spanish poem appears. There are no options: depending on the round you type the metrical syllables of the marked line, tap the stressed syllable of its last word, put lines into the box for their metre or pairs of words into full rhyme, assonance or no rhyme, or give each line its letter (a, b or –) to build the stanza’s rhyme scheme.', ca: 'Surt un fragment d’un poema clàssic castellà. No hi ha opcions: segons la ronda tecleges les síl·labes mètriques del vers assenyalat, toques la síl·laba tònica de l’última paraula, portes versos a la caixa de la seva mesura o parelles de paraules a consonant, assonant o sense rima, o poses a cada vers la seva lletra (a, b o –) per treure l’esquema de l’estrofa.' })}</p>
              <p>{tr({ es: 'Para contar: separa en sílabas, une la vocal final de una palabra con la inicial de la siguiente (sinalefa) y mira la última palabra: si es aguda se suma una, si es esdrújula se resta una. Al corregir verás la cuenta entera, sílaba a sílaba.', en: 'To count: split into syllables, join a word’s final vowel with the next word’s first vowel (synalepha) and look at the last word: add one if it is stressed on the last syllable, subtract one if stressed on the third-to-last. When the answer is shown you see the whole count, syllable by syllable.', ca: 'Per comptar: separa en síl·labes, uneix la vocal final d’una paraula amb la inicial de la següent (sinalefa) i mira l’última paraula: si és aguda se suma una, si és esdrúixola se’n resta una. En corregir veuràs el compte sencer, síl·laba a síl·laba.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Cuentas sílabas como un poeta!' : '¡Endecasílabo perfecto! ✒️',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You count syllables like a poet!' : 'A perfect hendecasyllable! ✒️',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Comptes síl·labes com un poeta!' : 'Endecasíl·lab perfecte! ✒️',
    })
    const shareText = tr({
      es: `He medido bien ${aciertos} versos en Tuthor ✒️ — ¿puedes superarme? https://tuthor.es/juegos/mide-el-verso`,
      en: `I measured ${aciertos} lines of verse right on Tuthor ✒️ — can you beat me? https://tuthor.es/juegos/mide-el-verso`,
      ca: `He mesurat bé ${aciertos} versos a Tuthor ✒️ — em pots superar? https://tuthor.es/juegos/mide-el-verso`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="mide-el-verso" emoji="✒️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaVerso key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
