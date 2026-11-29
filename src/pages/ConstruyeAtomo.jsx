import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/construyeAtomo'
import PreguntaAtomo from '../components/construyeAtomo/PreguntaAtomo'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// Ritmo de partida común (lib/ritmoPartida): el reloj se para al corregir,
// tras un fallo se sigue con «Seguir» y el bonus tiene tope por partida.
const PERFIL = 'largo'
const PF = PERFILES[PERFIL]

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Átomos neutros: protones, neutrones y electrones a partir de Z y A', en: 'Neutral atoms: protons, neutrons and electrons from Z and A', ca: 'Àtoms neutres: protons, neutrons i electrons a partir de Z i A' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Iones e isótopos: Cl⁻, Mg²⁺, carbono-14…', en: 'Ions and isotopes: Cl⁻, Mg²⁺, carbon-14…', ca: 'Ions i isòtops: Cl⁻, Mg²⁺, carboni-14…' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Configuración electrónica y su lugar en la tabla periódica', en: 'Electron configuration and its place in the periodic table', ca: 'Configuració electrònica i el seu lloc a la taula periòdica' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[construye-atomo] los niveles de la pantalla no coinciden con NIVELES')
}

export default function ConstruyeAtomo() {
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
          type: 'juego', game: 'construye-atomo', category: 'atomos-moleculas',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('construye-atomo', { score: pts }),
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
    title: tr({ es: 'Construye el Átomo — Juego de protones, neutrones, electrones y configuración electrónica', en: 'Build the Atom — Protons, neutrons, electrons and electron configuration game', ca: 'Construeix l’Àtom — Joc de protons, neutrons, electrons i configuració electrònica' }),
    desc: tr({
      es: 'Juego de estructura atómica para ESO y Bachillerato: construye átomos, iones e isótopos con protones, neutrones y electrones a partir de Z y A, reparte los electrones en orbitales y encuentra cada configuración en la tabla periódica. Gratis.',
      en: 'Atomic structure game: build atoms, ions and isotopes with protons, neutrons and electrons from Z and A, fill the orbitals with electrons and find each configuration in the periodic table. Free.',
      ca: 'Joc d’estructura atòmica per a ESO i Batxillerat: construeix àtoms, ions i isòtops amb protons, neutrons i electrons a partir de Z i A, reparteix els electrons en orbitals i troba cada configuració a la taula periòdica. Gratis.',
    }),
    path: '/juegos/construye-atomo',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="construye-atomo"
            badge={tr({ es: 'Química · Estructura atómica', en: 'Chemistry · Atomic structure', ca: 'Química · Estructura atòmica' })}
            titulo={tr({ es: '⚛️ Construye el Átomo', en: '⚛️ Build the Atom', ca: '⚛️ Construeix l’Àtom' })}
            sub={tr({ es: 'Protones, neutrones y electrones, uno a uno', en: 'Protons, neutrons and electrons, one by one', ca: 'Protons, neutrons i electrons, un a un' })} />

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
              <p>{tr({ es: 'Z (número atómico) es el número de protones y decide qué elemento es: si cambias los protones, cambia el elemento. A (número másico) cuenta protones y neutrones juntos, así que los neutrones son A − Z. En un átomo neutro hay tantos electrones como protones.', en: 'Z (atomic number) is the number of protons and decides which element it is: change the protons and the element changes. A (mass number) counts protons and neutrons together, so the neutrons are A − Z. A neutral atom has as many electrons as protons.', ca: 'Z (nombre atòmic) és el nombre de protons i decideix quin element és: si canvies els protons, canvia l’element. A (nombre màssic) compta protons i neutrons junts, així que els neutrons són A − Z. En un àtom neutre hi ha tants electrons com protons.' })}</p>
              <p>{tr({ es: 'Un ion solo gana o pierde electrones: el Na⁺ ha perdido uno y el Cl⁻ ha ganado uno. Los isótopos de un elemento tienen los mismos protones y distintos neutrones. En el nivel difícil se reparten los electrones en orbitales (1s 2s 2p 3s 3p 4s 3d 4p: el 4s va antes que el 3d) y se busca el elemento en la tabla por su última capa y su último subnivel.', en: 'An ion only gains or loses electrons: Na⁺ has lost one and Cl⁻ has gained one. The isotopes of an element have the same protons and different neutrons. On the hard level you fill the orbitals with electrons (1s 2s 2p 3s 3p 4s 3d 4p: 4s comes before 3d) and find the element in the table from its outer shell and its last sublevel.', ca: 'Un ió només guanya o perd electrons: el Na⁺ n’ha perdut un i el Cl⁻ n’ha guanyat un. Els isòtops d’un element tenen els mateixos protons i diferents neutrons. Al nivell difícil es reparteixen els electrons en orbitals (1s 2s 2p 3s 3p 4s 3d 4p: el 4s va abans que el 3d) i es busca l’element a la taula per la seva última capa i el seu últim subnivell.' })}</p>
              <p>{tr({ es: 'Los protones se dibujan en rojo, los neutrones en gris y los electrones en azul, en sus capas.', en: 'Protons are drawn in red, neutrons in grey and electrons in blue, in their shells.', ca: 'Els protons es dibuixen en vermell, els neutrons en gris i els electrons en blau, a les seves capes.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buen químico!' : '¡Maestro del átomo!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Good chemist!' : 'Master of the atom!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bon químic!' : 'Mestre de l’àtom!',
    })
    const shareText = tr({
      es: `He construido ${aciertos} átomos en Tuthor ⚛️ — ¿puedes superarme? https://tuthor.es/juegos/construye-atomo`,
      en: `I built ${aciertos} atoms on Tuthor ⚛️ — can you beat me? https://tuthor.es/en/juegos/construye-atomo`,
      ca: `He construït ${aciertos} àtoms a Tuthor ⚛️ — em pots superar? https://tuthor.es/ca/juegos/construye-atomo`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="construye-atomo" emoji="⚛️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaAtomo key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
