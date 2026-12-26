// ── Diagnóstico ──────────────────────────────────────────────────────────────
// Herramienta de estudio de Ciencias (no un "juego" del catálogo: sin
// monedas de games.js, sin ranking). Mecánica tipo "¿Quién es Quién?": el
// alumno elige un tema, ve el tablero completo de candidatos desde el
// inicio y va descartando según pistas que se ACUMULAN (a diferencia de
// quien-es-quien, aquí no sustituyen a la anterior — se pueden repasar
// todas). Sin cronómetro: lo que importa es razonar bien, no la velocidad.
//
// Cada "partida" es una ronda (un candidato secreto dentro del tema
// elegido). El mazo de rondas de un tema se baraja sin repetición dentro
// de la sesión (mazoRef), igual que hace Reacción con sus escenarios.
//
// Registro de actividad: type 'examen' (como CicloOrdenExamen), no 'juego'
// — no necesita entrada en games.js. Las monedas son un premio modesto
// local, no la fórmula de computeCoins.
import { useState, useRef, useMemo } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import PortadaExamen from '../components/PortadaExamen'
import EnviarClase from '../components/EnviarClase'
import { ArteTema } from '../components/arte/temas'
import { IconoIntro } from '../components/IntroJuego'
import { useAuth } from '../context/AuthContext'
import { useGuardaExamen } from '../lib/useExamen'
import { useEsperas } from '../lib/esperas'
import CoinsAnimation, { CoinsEarnedBadge } from '../components/CoinsAnimation'
import DatosPartida from '../components/DatosPartida'
import DescubreTuthor from '../components/DescubreTuthor'
import DondeVuelve from '../components/DondeVuelve'
import { HudExamen } from '../components/HudExamen'
import InvitaRegistro from '../components/InvitaRegistro'
import PantallaFinal from '../components/PantallaFinal'
import SEOHead from '../components/SEOHead'
import QuizSchema from '../components/QuizSchema'
import { TEMAS_DIAGNOSTICO, getTemaDiagnostico } from '../data/diagnostico'
import { disciplinaDeTema } from '../data/ciencias'

// El dibujo de cada tema: el mismo de su página de estudio
const ARTE_DE = {
  'sistema-digestivo': 'biologia/nutricion', 'sistema-nervioso': 'biologia/cuerpo-humano', 'rocas-minerales': 'geologia/rocas-minerales',
  'estados-materia': 'quimica/estados-materia', 'tabla-periodica': 'quimica/tabla-periodica',
}

function barajar(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function puntosPorPistas(pistasReveladas, penalizaciones) {
  const base = pistasReveladas <= 1 ? 100 : pistasReveladas === 2 ? 70 : 40
  return Math.max(0, base - penalizaciones * 20)
}

// ── TARJETA DE CANDIDATO ─────────────────────────────────────────────────────
// Nota: el descarte se ve y se comporta IGUAL para todos los candidatos,
// incluida la respuesta correcta — cualquier pista visual distinta en el
// momento de descartar (popup, color, icono) delataría cuál es la buena.
// La penalización por haberla descartado se revela solo al final.
function Tarjeta({ c, nombre, tachado, modoConfirmar, resultado, onClick }) {
  const estado = resultado === 'correcto' ? 'ring-4 ring-green-400'
    : resultado === 'revelado' ? 'ring-4 ring-amber-400'
    : resultado === 'incorrecto' ? 'opacity-40'
    : tachado ? 'opacity-30 line-through decoration-2'
    : modoConfirmar ? 'ring-2 ring-violet-400/70 hover:ring-violet-300'
    : 'hover:brightness-125'
  return (
    <button type="button" onClick={onClick} aria-pressed={tachado} style={{ backgroundColor: c.color }}
      className={`min-h-12 sm:min-h-[5.5rem] rounded-xl px-2 py-1.5 text-white font-bold text-sm sm:text-base leading-tight transition ${estado}`}>
      {resultado === 'correcto' ? '✓ ' : resultado === 'revelado' ? '★ ' : resultado === 'incorrecto' ? '✗ ' : ''}{nombre}
    </button>
  )
}

// ── SELECTOR DE TEMA ─────────────────────────────────────────────────────────
function TemaSelect({ onElegir, tr }) {
  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-2xl w-full">
        <PortadaExamen id="diagnostico" path="/examen/diagnostico" arte="microscopio" titulo={{ es: "Diagnóstico", en: "Diagnosis", ca: "Diagnòstic" }}
          sub={{ es: "Descarta candidatos con cada pista hasta confirmar tu diagnóstico", en: "Rule out candidates with every clue until you confirm your diagnosis", ca: "Descarta candidats amb cada pista fins a confirmar el teu diagnòstic" }} datos={[{ es: "Sin reloj", en: "No timer", ca: "Sense rellotge" }]} />

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 space-y-3">
          {[
            { icon: '🎴', title: tr({ es: 'Tablero completo desde el inicio', en: 'Full board from the start', ca: 'Tauler complet des de l\'inici' }), desc: tr({ es: 'Todos los candidatos están visibles desde el primer momento.', en: 'Every candidate is visible right from the start.', ca: 'Tots els candidats són visibles des del primer moment.' }) },
            { icon: '💡', title: tr({ es: 'Las pistas se acumulan', en: 'Clues stack up', ca: 'Les pistes s\'acumulen' }), desc: tr({ es: 'Cada pista nueva se suma a las anteriores: puedes repasarlas todas.', en: 'Every new clue is added to the previous ones: you can review them all.', ca: 'Cada pista nova se suma a les anteriors: pots repassar-les totes.' }) },
            { icon: '⚠️', title: tr({ es: 'Ojo con descartar al correcto', en: 'Watch out for discarding the right one', ca: 'Vigila a l\'hora de descartar el correcte' }), desc: tr({ es: 'Si en algún momento descartas la opción correcta, lo pagarás en puntos — no lo sabrás hasta el final.', en: "If you discard the correct option at any point, it'll cost you points — you won't find out until the end.", ca: 'Si en algun moment descartes l\'opció correcta, ho pagaràs en punts — no ho sabràs fins al final.' }) },
          ].map(r => (
            <div key={r.title} className="flex items-start gap-4">
              <IconoIntro emoji={r.icon} />
              <div>
                <p className="text-white font-semibold text-sm">{r.title}</p>
                <p className="text-white/40 text-xs mt-0.5">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3 text-center">
          {tr({ es: 'Elige un tema', en: 'Choose a topic', ca: 'Tria un tema' })}
        </p>
        <div className="grid grid-cols-2 gap-3">
          {TEMAS_DIAGNOSTICO.map(t => (
            <button
              key={t.id}
              onClick={() => onElegir(t.id)}
              className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-400/50 rounded-2xl p-4 text-center transition-all"
            >
              <ArteTema id={ARTE_DE[t.id]} className="w-full aspect-video block rounded-lg mb-2" />
              <span className="text-white font-bold text-sm">{tr(t.titulo)}</span>
            </button>
          ))}
        </div>
        <EnviarClase ancho className="mt-6 max-w-sm mx-auto" />
      </div>
    </div>
  )
}

// ── RESULTADO DE LA RONDA ────────────────────────────────────────────────────
function Resultado({ tema, ronda, actividad, descarto, pistas, onOtraRonda, acciones }) {
  const { tr, lang } = useLang()
  const { user } = useAuth()
  const { nombre } = tema.candidatos.find(c => c.id === ronda.respuesta)
  const { passed: acierto, coinsEarned: coins } = actividad
  return (
    <>
      <PantallaFinal
        ficha={<>
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            <ArteTema id={ARTE_DE[tema.id]} className="shrink-0 w-[38%] max-w-[230px] aspect-video block rounded-xl" />
            <div className="min-w-0 max-w-[20rem]">
              <p className="text-white/50 text-sm leading-snug mb-1">{tr(tema.titulo)}</p>
              <h2 className={`text-xl sm:text-3xl font-black leading-tight ${acierto ? 'text-white' : 'text-red-300'}`}>
                {acierto ? tr({ es: '¡Diagnóstico correcto!', en: 'Correct diagnosis!', ca: 'Diagnòstic correcte!' }) : tr({ es: 'No era esta vez', en: 'Not this time', ca: 'Aquesta vegada no' })}
              </h2>
              <p className="text-white/70 font-bold mt-1">{tr({ es: 'Era', en: 'It was', ca: 'Era' })}: {tr(nombre)}</p>
              <CoinsEarnedBadge corto coins={coins} lang={lang} className="mt-2" />
            </div>
          </div>
          <p className="text-white/80 text-sm leading-relaxed mt-3.5 sm:mt-5">💡 {tr(ronda.dato_extra)}</p>
          <DatosPartida stats={[
            { label: tr({ es: 'Pistas usadas', en: 'Clues used', ca: 'Pistes usades' }), value: pistas, emoji: '💡' },
            { label: tr({ es: 'Descartes erróneos', en: 'Wrong discards', ca: 'Descartaments erronis' }), value: descarto ? 1 : 0, emoji: '❌' },
          ]} />
          {descarto && (
            <p className="text-amber-300 text-sm mt-3">
              {tr({ es: 'En algún momento descartaste la opción correcta: repásala.', en: 'At some point you discarded the correct option: go over it again.', ca: 'En algun moment has descartat l’opció correcta: repassa-la.' })}
            </p>
          )}
        </>}
        acciones={<>
          {user === null && <InvitaRegistro actividad={actividad} />}
          <button type="button" data-a-la-vista onClick={onOtraRonda} className="w-full py-4 rounded-xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
            {tr({ es: '▶ Otra ronda', en: '▶ Another round', ca: '▶ Una altra ronda' })}
          </button>
          {acciones}
        </>}
        pie={<DescubreTuthor id="diagnostico" tema={tema.home} className="" />} />
      {coins > 0 && <CoinsAnimation coins={coins} />}
    </>
  )
}

// ── HERRAMIENTA ───────────────────────────────────────────────────────────────
export default function Diagnostico() {
  const location = useLocation()
  const { lang, tr, localPath } = useLang()
  // Con :diagId en la ruta (/examen/diagnostico/:diagId) se juega ese
  // diagnóstico directamente, sin selector — es el acceso desde su tema de
  // Ciencias. Sin parámetro (/examen/diagnostico) se muestra el selector.
  const { diagId } = useParams()
  const directo = Boolean(diagId && getTemaDiagnostico(diagId))
  const backPath = location.state?.backPath
    ?? (directo ? `/estudiar/${disciplinaDeTema(getTemaDiagnostico(diagId).home)}/${getTemaDiagnostico(diagId).home}` : '/estudiar')

  // Semilla del modo directo: primera ronda + mazo restante barajado, calculada
  // una sola vez para inicializar el estado sin setState durante el render.
  const seedRef = useRef(null)
  if (directo && !seedRef.current) {
    const t = getTemaDiagnostico(diagId)
    const orden = barajar(t.rondas.map((_, i) => i))
    const primera = orden.shift()
    seedRef.current = { orden, ronda: t.rondas[primera] }
  }

  const [fase, setFase] = useState(directo ? 'jugando' : 'temaSelect') // temaSelect | jugando | fin
  const [temaId, setTemaId] = useState(directo ? diagId : null)
  const [ronda, setRonda] = useState(directo ? seedRef.current.ronda : null)
  const [pistaIdx, setPistaIdx] = useState(0)
  const [descartados, setDescartados] = useState(new Set())
  const [descarto, setDescarto] = useState(false) // descartó la buena en algún momento
  const [modoConfirmar, setModoConfirmar] = useState(false)
  const [resultados, setResultados] = useState({}) // id -> 'correcto' | 'incorrecto' | 'revelado'
  const [acabado, setAcabado] = useState(null) // lo que se guarda
  const { espera, olvida } = useEsperas()
  useGuardaExamen(acabado)

  const mazoRef = useRef(directo ? { [diagId]: seedRef.current.orden } : {}) // temaId -> [índices de ronda pendientes]

  const tema = temaId ? getTemaDiagnostico(temaId) : null

  function siguienteRonda(id) {
    const t = getTemaDiagnostico(id)
    if (!mazoRef.current[id] || mazoRef.current[id].length === 0) {
      mazoRef.current[id] = barajar(t.rondas.map((_, i) => i))
    }
    const idx = mazoRef.current[id].shift()
    olvida()
    setTemaId(id)
    setRonda(t.rondas[idx])
    setPistaIdx(0)
    setDescartados(new Set())
    setDescarto(false)
    setModoConfirmar(false)
    setResultados({})
    setAcabado(null)
    setFase('jugando')
  }

  function toggleDescarte(c) {
    if (descartados.has(c.id)) {
      setDescartados(prev => { const n = new Set(prev); n.delete(c.id); return n })
      return
    }
    // Aunque luego lo deshaga, resta. No se avisa: delataría cuál es la buena
    if (c.id === ronda.respuesta) setDescarto(true)
    setDescartados(prev => new Set(prev).add(c.id))
  }

  // Sin candidato, se rinde
  function resolver(candidato) {
    const acierto = candidato?.id === ronda.respuesta
    setModoConfirmar(false)
    setResultados(acierto ? { [candidato.id]: 'correcto' } : { ...(candidato && { [candidato.id]: 'incorrecto' }), [ronda.respuesta]: 'revelado' })
    const puntos = acierto ? puntosPorPistas(pistaIdx + 1, descarto ? 1 : 0) : 0
    espera(() => {
      setAcabado({ type: 'examen', game: 'diagnostico', category: temaId, score: puntos, passed: acierto, timeSpent: 0, coinsEarned: puntos })
      setFase('fin')
    }, 1800)
  }

  // Preguntas para el JSON-LD a partir de las rondas del tema. Cada ronda ya
  // ES una pregunta con respuesta: las pistas describen al candidato y
  // `respuesta` dice cuál es. Encadenadas se leen como el enunciado que
  // alguien escribiría en un buscador ("qué órgano produce bilis"), y el
  // dato_extra aporta el porqué. Nada de esto llegaba al HTML.
  const schemaQuestions = useMemo(() => {
    const rondas = tema?.rondas ?? []
    if (!rondas.length) return undefined
    const nombreDe = id => {
      const c = tema.candidatos?.find(x => x.id === id)
      return c ? tr(c.nombre) : null
    }
    return rondas
      .map(r => {
        const nombre = nombreDe(r.respuesta)
        const pistas = (r.pistas ?? []).map(p => tr(p)).filter(Boolean)
        if (!nombre || !pistas.length) return null
        const extra = r.dato_extra ? tr(r.dato_extra) : ''
        return {
          question: `${tr(tema.titulo)}: ${pistas.join(' ')}`,
          correctAnswer: extra ? `${nombre}. ${extra}` : nombre,
        }
      })
      .filter(Boolean)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [temaId, lang])

  // Meta SEO del modo directo (/examen/diagnostico/:diagId): en ese modo no se
  // pasa por la pantalla de selección, así que la inyectamos aquí.
  const directoMeta = directo && tema ? (
    <>
      <SEOHead
        title={tr({ es: `Diagnóstico de ${tr(tema.titulo)}`, en: `${tr(tema.titulo)} Diagnosis`, ca: `Diagnòstic: ${tr(tema.titulo)}` })}
        description={tr({ es: `Repasa ${tr(tema.titulo)} por descarte: elimina candidatos con pistas científicas progresivas hasta dar con el correcto.`, en: `Revise ${tr(tema.titulo)} by elimination: rule out candidates with progressive science clues until you find the right one.`, ca: `Repassa ${tr(tema.titulo)} per descart: elimina candidats amb pistes científiques progressives fins a trobar el correcte.` })}
        path={`/examen/diagnostico/${temaId}`}
        lang={lang}
      />
      <QuizSchema
        name={tr({ es: `Diagnóstico de ${tr(tema.titulo)}`, en: `${tr(tema.titulo)} Diagnosis`, ca: `Diagnòstic: ${tr(tema.titulo)}` })}
        description={tr(tema.titulo)}
        path={`/examen/diagnostico/${temaId}`}
        lang={lang}
        subject={tr({ es: 'Ciencias', en: 'Science', ca: 'Ciències' })}
        level="secondary"
        questions={schemaQuestions}
      />
    </>
  ) : null

  // ── SEO + selector de tema ──────────────────────────────────────────────
  if (fase === 'temaSelect') {
    return (
      <>
        <SEOHead
          title={tr({ es: 'Diagnóstico — Practica Ciencias por descarte', en: 'Diagnosis — Practise Science by elimination', ca: 'Diagnòstic — Practica Ciències per descart' })}
          description={tr({ es: 'Descarta candidatos con pistas científicas progresivas y confirma tu diagnóstico. Cuerpo humano, rocas, materia y tabla periódica.', en: 'Rule out candidates with progressive science clues and confirm your diagnosis. Human body, rocks, matter and the periodic table.', ca: 'Descarta candidats amb pistes científiques progressives i confirma el teu diagnòstic. Cos humà, roques, matèria i taula periòdica.' })}
          path="/examen/diagnostico"
          lang={lang}
        />
        <TemaSelect onElegir={siguienteRonda} tr={tr} />
      </>
    )
  }

  // ── Pantalla final ──────────────────────────────────────────────────────────
  const volver = localPath(backPath)
  if (fase === 'fin') {
    const clase = 'block w-full py-3 px-3 rounded-xl bg-white/[0.06] border border-white/[0.12] text-white/80 font-bold hover:bg-white/[0.12] hover:text-white transition-colors text-center'
    return (
      <>
        {directoMeta}
        <Resultado tema={tema} ronda={ronda} actividad={acabado} descarto={descarto} pistas={pistaIdx + 1} onOtraRonda={() => siguienteRonda(temaId)} acciones={<>
          {!directo && <button type="button" onClick={() => setFase('temaSelect')} className={clase}>{tr({ es: 'Cambiar de tema', en: 'Change topic', ca: 'Canviar de tema' })}</button>}
          <Link to={volver} className={clase}><DondeVuelve to={volver} /></Link>
        </>} />
      </>
    )
  }

  // ── Tablero de juego ────────────────────────────────────────────────────────
  const resuelta = Object.keys(resultados).length > 0
  const activos = tema.candidatos.filter(c => !descartados.has(c.id))
  const unico = activos.length === 1 ? activos[0] : null
  const hayMasPistas = pistaIdx < ronda.pistas.length - 1
  const principal = 'flex-1 py-3 rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black transition-colors'
  const otro = 'px-5 py-3 rounded-xl bg-white/[0.06] border border-white/[0.12] text-white/70 hover:text-white font-bold transition-colors'

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] px-2 sm:px-4 py-4">
      {directoMeta}
      <HudExamen comoH1 titulo={tr(tema.titulo)} i={pistaIdx} total={ronda.pistas.length} resultados={[]} ancho={720} corrigiendo={resuelta}
        extra={<span className="text-violet-300 text-xs font-bold">{tr({ es: 'pistas', en: 'clues', ca: 'pistes' })}</span>}
        salir={directo ? { to: volver } : { onClick: () => { olvida(); setFase('temaSelect') } }} reserva={140} />
      <div className="w-full max-w-[720px] flex flex-col gap-2.5 sm:gap-3">
        <p role="status" className={`text-center text-sm ${modoConfirmar ? 'text-violet-300 font-bold' : 'text-white/60'}`}>
          {modoConfirmar ? tr({ es: '👆 Toca el candidato que crees correcto', en: '👆 Tap the candidate you think is correct', ca: '👆 Toca el candidat que creus correcte' })
            : tr({ es: `Toca los que descartes · quedan ${activos.length}`, en: `Tap the ones you rule out · ${activos.length} left`, ca: `Toca els que descartis · en queden ${activos.length}` })}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {tema.candidatos.map(c => (
            <Tarjeta key={c.id} c={c} nombre={tr(c.nombre)} tachado={descartados.has(c.id)} modoConfirmar={modoConfirmar && !descartados.has(c.id)} resultado={resultados[c.id] ?? null}
              onClick={() => {
                if (resuelta) return
                if (!modoConfirmar) toggleDescarte(c)
                else if (!descartados.has(c.id)) resolver(c)
              }} />
          ))}
        </div>
        <ol className="space-y-2">
          {ronda.pistas.slice(0, pistaIdx + 1).map((p, i) => (
            <li key={i} className={`flex items-baseline gap-2.5 rounded-xl px-3.5 py-2 border text-white text-sm sm:text-[15px] leading-snug ${i === pistaIdx ? 'border-violet-500/40 bg-violet-600/20' : 'border-white/10 bg-white/5'}`}>
              <span className="font-black text-xs text-violet-300">{i + 1}</span>{tr(p)}
            </li>
          ))}
        </ol>
        {!resuelta && (
          <div className="flex gap-2">
            {modoConfirmar ? <button type="button" onClick={() => setModoConfirmar(false)} className={`${otro} flex-1`}>{tr({ es: 'Cancelar', en: 'Cancel', ca: 'Cancel·lar' })}</button>
              : unico ? <button type="button" onClick={() => resolver(unico)} className={principal}>{tr({ es: `Es ${tr(unico.nombre)} ✓`, en: `It is ${tr(unico.nombre)} ✓`, ca: `És ${tr(unico.nombre)} ✓` })}</button>
              : <>
                {hayMasPistas && <button type="button" onClick={() => setPistaIdx(i => i + 1)} className={principal}>💡 {tr({ es: 'Siguiente pista', en: 'Next clue', ca: 'Pista següent' })}</button>}
                <button type="button" onClick={() => setModoConfirmar(true)} className={hayMasPistas ? otro : principal}>🎯 {tr({ es: 'Ya lo sé', en: 'I know it', ca: 'Ja ho sé' })}</button>
              </>}
          </div>
        )}
        {!resuelta && !modoConfirmar && !hayMasPistas && !unico && (
          <button type="button" onClick={() => resolver(null)} className="text-white/45 hover:text-white text-xs underline underline-offset-2 transition-colors">
            {tr({ es: 'Rendirse y ver la respuesta', en: 'Give up and see the answer', ca: 'Rendir-se i veure la resposta' })}
          </button>
        )}
      </div>
    </div>
  )
}
