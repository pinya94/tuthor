import { useRef, useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import {
  crearPartida, avanzarMes, elegirOpcion, interpolar,
  patrimonio, patrimonioReal, notaFinanciera, fmt, escala, SENALES,
  MODOS_VIDA, CLASES_INVERSION, FAMILIAS, cambiarModoVida, invertir, venderActivo, buscarEmpleo, pedirAumento,
  configurarDCA, desactivarDCA,
  elegirOfertaEmpleo, VIVIENDA_TIERS, cambiarViviendaTier, rentaMensualActivo,
  precioSegundaVivienda, comprarSegundaVivienda, usarSegundaVivienda, venderSegundaVivienda, donarSegundaVivienda,
  precioViviendaPropia, comprarViviendaPropia, venderViviendaPropia,
} from '../lib/spicyEngine'

const SURF = 'rgba(17,20,29,0.86)'
const MESES = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
  ca: ['gen', 'feb', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'des'],
}

export default function Spicy() {
  const { lang, tr, localPath } = useLang()
  const { user } = useAuth()
  const navigate = useNavigate()

  // La partida es un objeto mutable (lo muta el motor). `tick` fuerza el
  // re-render en cada mes simulado; el resto de estados gobiernan las pausas.
  const [partida, setPartida] = useState(null)
  const [, setTick] = useState(0)
  const [fase, setFase] = useState('intro')          // intro | jugando | fin
  const [vista, setVista] = useState(null)           // { logs, evento }
  const [feedback, setFeedback] = useState(null)     // { nota } tras elegir
  const [accion, setAccion] = useState(null)         // null | 'invertir' | 'vender' | 'vida'
  const [accionNota, setAccionNota] = useState(null) // feedback de acciones libres
  const [ofertasEmpleo, setOfertasEmpleo] = useState(null) // ofertas de buscarEmpleo() a elegir
  const [avisos, setAvisos] = useState(null)         // cambios importantes (despido, sueldo…): paran el reloj
  const [finPendiente, setFinPendiente] = useState(false) // true si el próximo "seguir" debe ir a resultados
  const [corriendo, setCorriendo] = useState(false)  // el reloj de la vida avanza
  const [sliderVal, setSliderVal] = useState(0.5)    // deslizador del evento activo
  const [dcaClase, setDcaClase] = useState('fondo')  // clase elegida en el panel de aportación automática
  const [gestionAbierta, setGestionAbierta] = useState(false) // en móvil, la barra de gestión va plegada
  const logsRef = useRef([])                         // feed acumulado (no re-render por sí solo)
  const savedRef = useRef(false)
  const feedRef = useRef(null)                       // contenedor del feed: siempre visible lo último

  function empezar() {
    const nueva = crearPartida()
    setPartida(nueva)
    savedRef.current = false
    logsRef.current = [{
      edad: 5, mes: 0, tipo: 'hito',
      texto: {
        es: '⏳ Los meses corren solos. Cuando toca decidir, el tiempo se para. Objetivo: acabar con el máximo patrimonio.',
        en: '⏳ The months run on their own. When there is a decision to make, time stops. Goal: end with the most wealth.',
        ca: '⏳ Els mesos corren sols. Quan toca decidir, el temps es para. Objectiu: acabar amb el màxim patrimoni.',
      },
    }, {
      edad: 5, mes: 0, tipo: 'hito',
      texto: {
        es: `👶 Naces en una ${tr(FAMILIAS[nueva.familia].label).toLowerCase()}. No lo has elegido — pero marca tu punto de salida${nueva.familia === 'humilde' ? ': sin paga fija y la universidad tocará pagártela tú' : nueva.familia === 'acomodada' ? ': paga generosa y la universidad, cubierta' : ': con una paga modesta y algún esfuerzo para los estudios'}.`,
        en: `👶 You're born into a ${tr(FAMILIAS[nueva.familia].label).toLowerCase()}. You didn't choose it — but it sets your starting point${nueva.familia === 'humilde' ? ': no regular allowance, and university you will have to fund yourself' : nueva.familia === 'acomodada' ? ': generous allowance and university covered' : ': a modest allowance and some effort for studies'}.`,
        ca: `👶 Neixes en una ${tr(FAMILIAS[nueva.familia].label).toLowerCase()}. No ho has triat — però marca el teu punt de sortida${nueva.familia === 'humilde' ? ': sense paga fixa i la universitat hauràs de pagar-te-la tu' : nueva.familia === 'acomodada' ? ': paga generosa i la universitat, coberta' : ': amb una paga modesta i algun esforç per als estudis'}.`,
      },
    }]
    setFeedback(null)
    setAccion(null)
    setAccionNota(null)
    setOfertasEmpleo(null)
    setAvisos(null)
    setFinPendiente(false)
    setVista({ logs: logsRef.current.slice(), evento: null })
    setFase('jugando')
    setCorriendo(true)
  }

  // El feed siempre muestra lo último que ha pasado, sin que haya que scrollear a mano
  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight
  }, [vista?.logs.length])

  // El reloj: mientras `corriendo` y no haya evento/pausa, avanza un mes cada tijeretazo
  useEffect(() => {
    if (fase !== 'jugando') return
    if (!corriendo || vista?.evento || feedback || accion || ofertasEmpleo || avisos) return
    const p = partida
    const t = setTimeout(() => {
      const autopsiasAntes = p.autopsias.length
      const r = avanzarMes(p)
      for (const l of r.logs) logsRef.current.push({ edad: p.edad, mes: p.mes, ...l })
      for (const a of p.autopsias.slice(autopsiasAntes)) logsRef.current.push({ edad: a.edad, tipo: 'autopsia', autopsia: a })
      if (logsRef.current.length > 60) logsRef.current = logsRef.current.slice(-60)
      if (r.fin) {
        if (!savedRef.current) {
          savedRef.current = true
          const score = notaFinanciera(p)
          if (user && score > 0) {
            saveActivity(user.uid, {
              type: 'juego', game: 'spicy', score, passed: patrimonioReal(p) > 0,
              timeSpent: 0, coinsEarned: computeCoins('spicy', { score }),
              userName: user.displayName, userPhoto: user.photoURL,
            }).catch(() => {})
          }
        }
        // Aviso de muerte antes de saltar a resultados — nunca directo a la pantalla final
        setAvisos([{ tipo: 'malo', importante: true, texto: {
          es: `💀 A los ${p.edad} años, tu vida llega a su fin.`,
          en: `💀 At ${p.edad}, your life comes to an end.`,
          ca: `💀 Als ${p.edad} anys, la teva vida arriba a la fi.`,
        } }])
        setFinPendiente(true)
        setCorriendo(false)
        return
      }
      if (r.evento) {
        setSliderVal(r.evento.slider?.defecto ?? 0.5)
        setVista({ logs: logsRef.current.slice(), evento: r.evento })
        setCorriendo(false)
        return
      }
      // Cambios importantes (despido, sueldo, paro, hitos): el reloj se para
      // y se muestran en grande — nada de enterarte a toro pasado.
      const importantes = r.logs.filter(l => l.importante)
      if (importantes.length > 0) {
        setAvisos(importantes)
        setVista({ logs: logsRef.current.slice(), evento: null })
        setCorriendo(false)
        return
      }
      setVista({ logs: logsRef.current.slice(), evento: null })
      setTick(x => x + 1)
    }, 80)
    return () => clearTimeout(t)
  }, [corriendo, fase, vista, feedback, accion, ofertasEmpleo, avisos, partida, user])

  function elegir(opcion) {
    const res = elegirOpcion(partida, vista.evento, opcion, vista.evento.slider ? sliderVal : undefined)
    if (res?.rechazo) { setAccionNota(res.nota); return }   // no gastó: sigue la decisión abierta
    setFeedback(res ? { ...res, evento: vista.evento } : { nota: null })
  }

  // Tras leer el feedback de una decisión, reanuda el reloj
  function seguir() {
    setFeedback(null)
    setVista(v => ({ ...v, evento: null }))
    setCorriendo(true)
  }

  // Acciones libres: no consumen tiempo, solo dinero/estado. Abrir una pausa el reloj.
  function ejecutarAccion(fn) {
    const res = fn(partida)
    setAccion(null)
    setTick(x => x + 1)
    if (res?.ofertas) { setOfertasEmpleo(res.ofertas); return }
    if (res?.nota) setAccionNota(res.nota)
  }

  // Elegir una de las ofertas de buscarEmpleo(): nunca se asigna sola
  function elegirOferta(oferta) {
    const res = elegirOfertaEmpleo(partida, oferta)
    setOfertasEmpleo(null)
    setTick(x => x + 1)
    if (res?.nota) setAccionNota(res.nota)
  }


  // Desde la lista se juega directamente
  useArranqueDirecto(empezar)

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (fase === 'intro') {
    return (
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100dvh-4rem)] px-4 py-8">
        <SEOHead
          title={tr({ es: 'Spicy — juego de educación financiera', en: 'Spicy — financial education game', ca: 'Spicy — joc d\'educació financera' })}
          description={tr({ es: 'Vive una vida entera tomando decisiones con dinero: ahorro, inflación, inversión, vivienda y timos. Aprende a leer las señales de riesgo jugando.', en: 'Live a whole life making money decisions: saving, inflation, investing, housing and scams. Learn to read risk signals by playing.', ca: 'Viu una vida sencera prenent decisions amb diners: estalvi, inflació, inversió, habitatge i estafes. Aprèn a llegir els senyals de risc jugant.' })}
          path="/juegos/spicy"
        />
        <div className="max-w-md w-full">
          <Link to={localPath('/juegos')}
            className="text-center text-white/30 hover:text-white/60 text-sm mb-6 flex items-center gap-1 transition-colors">
            {tr({ es: '← Volver a juegos', en: '← Back to games', ca: '← Tornar a jocs' })}
          </Link>
          <CabeceraJuego slug="spicy"
            badge={tr({ es: 'Economía · Educación financiera', en: 'Economics · Financial education', ca: 'Economia · Educació financera' })}
            titulo="Spicy"
            sub={tr({ es: 'Vive una vida entera decidiendo qué hacer con tu dinero.', en: 'Live a whole life deciding what to do with your money.', ca: 'Viu una vida sencera decidint què fer amb els teus diners.' })} />
          <button onClick={empezar}
            className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black py-4 text-xl rounded-2xl transition-all hover:scale-[1.02] shadow-lg shadow-amber-500/30 mb-3">
            {tr({ es: 'Nacer', en: 'Be born', ca: 'Néixer' })}
          </button>
          <ComoSeJuega>
            <div className="rounded-2xl border border-white/[0.08] p-4 text-sm text-white/55 space-y-2" style={{ background: SURF }}>
              <p className="text-white/70">{tr({
                es: 'Empiezas con 5 años y los meses corren solos. Cuando la vida te planta una decisión, el tiempo se para: ahorrar o gastar, estudiar o trabajar, comprar o alquilar, invertir o esperar. Y mientras el reloj corre, puedes mover tus ahorros cuando quieras. La inflación no descansa — y nadie te dirá los riesgos con números: aprende a leer las señales.',
                en: 'You start at 5 and the months run on their own. When life drops a decision, time stops: save or spend, study or work, buy or rent, invest or wait. And while the clock ticks, you can move your savings whenever you want. Inflation never rests — and nobody tells you the risks in numbers: learn to read the signals.',
                ca: 'Comences amb 5 anys i els mesos corren sols. Quan la vida et planta una decisió, el temps es para: estalviar o gastar, estudiar o treballar, comprar o llogar, invertir o esperar. I mentre el rellotge corre, pots moure els teus estalvis quan vulguis. La inflació no descansa — i ningú et dirà els riscos amb números: aprèn a llegir els senyals.',
              })}</p>
              <p>🎯 {tr({ es: 'Objetivo: acabar con el máximo patrimonio. Ojo: los precios suben toda la vida — lo que cuenta es lo que puedas comprar.', en: 'Goal: end with the most wealth. Careful: prices rise your whole life — what counts is what you can buy.', ca: 'Objectiu: acabar amb el màxim patrimoni. Ull: els preus pugen tota la vida — el que compta és el que puguis comprar.' })}</p>
            <p>🧐 {tr({ es: 'Fíjate en las señales: "garantizado", prisas, sin regular… o entidad seria y diversificada.', en: 'Watch the signals: "guaranteed", urgency, unregulated… or serious and diversified institutions.', ca: 'Fixa\'t en els senyals: "garantit", presses, sense regular… o entitat seriosa i diversificada.' })}</p>
            <p>🌟 {tr({ es: 'Gastar no siempre es perder: hay experiencias que abren caminos que el dinero quieto nunca abrirá.', en: 'Spending isn\'t always losing: some experiences open paths that idle money never will.', ca: 'Gastar no sempre és perdre: hi ha experiències que obren camins que els diners aturats mai obriran.' })}</p>
            <p>🔁 {tr({ es: 'Cada vida es distinta: crisis, burbujas y golpes de suerte cambian en cada partida.', en: 'Every life is different: crises, bubbles and strokes of luck change every run.', ca: 'Cada vida és diferent: crisis, bombolles i cops de sort canvien a cada partida.' })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  const p = partida

  // ── FIN ────────────────────────────────────────────────────────────────────
  if (fase === 'fin') {
    const nota = notaFinanciera(p)
    const real = Math.round(patrimonioReal(p))
    const mejores = p.autopsias.filter(a => a.tipo === 'buena')
    const peores = p.autopsias.filter(a => a.tipo === 'mala')
    const shareText = tr({
      es: `He jugado a Spicy en Tuthor: ${p.edadFinal} años y un patrimonio de ${fmt(real)} (en euros de hoy) 💰🌶️ ¿Gestionas tú mejor una vida? https://tuthor.es/juegos/spicy`,
      en: `I played Spicy on Tuthor: ${p.edadFinal} years and ${fmt(real)} in today's money 💰🌶️ Can you manage a life better? https://tuthor.es/juegos/spicy`,
      ca: `He jugat a Spicy a Tuthor: ${p.edadFinal} anys i un patrimoni de ${fmt(real)} (en euros d'avui) 💰🌶️ Gestiones tu millor una vida? https://tuthor.es/juegos/spicy`,
    })
    return (
      <GameEndScreen
        game="spicy"
        emoji="🌶️"
        title={tr({ es: `Una vida completa — ${p.edadFinal} años`, en: `A full life — ${p.edadFinal} years`, ca: `Una vida completa — ${p.edadFinal} anys` })}
        score={nota}
        scoreLabel={{ es: 'nota financiera', en: 'financial score', ca: 'nota financera' }}
        message={tr(
          real >= 180000 && p.bienestar >= 60 ? { es: '🏆 Rico y con una vida bien vivida — la partida redonda', en: '🏆 Wealthy and a life well lived — the perfect run', ca: '🏆 Ric i amb una vida ben viscuda — la partida rodona' }
          : real >= 180000 && p.bienestar < 35 ? { es: '💼 Rico… y hecho polvo. ¿Para quién era todo ese dinero?', en: '💼 Rich… and worn out. Who was all that money for?', ca: '💼 Ric… i fet pols. Per a qui eren tots aquests diners?' }
          : real >= 180000 ? { es: '💰 Patrimonio sólido… aunque algo austero. ¿Te dejaste vivir?', en: '💰 Solid wealth… though a bit austere. Did you let yourself live?', ca: '💰 Patrimoni sòlid… encara que una mica auster. Et vas deixar viure?' }
          : real >= 45000 && p.bienestar >= 60 ? { es: '👍 Equilibrio entre cartera y vida — así se hace', en: '👍 Balance between wallet and life — that\'s how it\'s done', ca: '👍 Equilibri entre cartera i vida — així es fa' }
          : real >= 45000 ? { es: '👍 Una vida financiera razonable', en: '👍 A reasonable financial life', ca: '👍 Una vida financera raonable' }
          : real > 0 && p.bienestar >= 65 ? { es: '🌟 Una vida riquísima en experiencias, justita de cartera', en: '🌟 A life rich in experiences, tight on wallet', ca: '🌟 Una vida riquíssima en experiències, justeta de cartera' }
          : real > 0 ? { es: 'Llegaste justo — la próxima vida, empieza a ahorrar antes', en: 'You barely made it — next life, start saving earlier', ca: 'Vas arribar just — la pròxima vida, comença a estalviar abans' }
          : { es: '💸 Acabaste en números rojos. Cada vida enseña algo', en: '💸 You ended in the red. Every life teaches something', ca: '💸 Vas acabar en números vermells. Cada vida ensenya alguna cosa' }
        )}
        stats={[
          { label: tr({ es: 'Poder de compra', en: 'Purchasing power', ca: 'Poder de compra' }), value: fmt(real), emoji: '💰' },
          { label: tr({ es: 'Bienestar', en: 'Wellbeing', ca: 'Benestar' }), value: `${p.bienestar}/100`, emoji: '❤️' },
          { label: tr({ es: 'Experiencias vividas', en: 'Experiences lived', ca: 'Experiències viscudes' }), value: p.experiencias.length, emoji: '🌟' },
          { label: tr({ es: 'Decisiones', en: 'Decisions', ca: 'Decisions' }), value: p.historial.length, emoji: '🧭' },
        ]}
        shareText={shareText}
        onPlayAgain={empezar}
        playAgainLabel={tr({ es: '🔁 Vivir otra vida', en: '🔁 Live another life', ca: '🔁 Viure una altra vida' })}
        secondaryActions={[{ label: tr({ es: 'Volver a juegos', en: 'Back to games', ca: 'Tornar a jocs' }), onClick: () => navigate(localPath('/juegos')) }]}
        user={user} lang={lang}
      >
        <p className="text-white/40 text-xs mt-4 leading-relaxed">
          {tr({
            es: `Tu cuenta marca ${fmt(patrimonio(p))}, pero los precios se han multiplicado x${p.indice.toFixed(1).replace('.', ',')} desde que naciste: ese dinero compra lo que ${fmt(real)} compraban entonces. Eso es la inflación.`,
            en: `Your account shows ${fmt(patrimonio(p))}, but prices have multiplied x${p.indice.toFixed(1)} since you were born: that money buys what ${fmt(real)} bought back then. That's inflation.`,
            ca: `El teu compte marca ${fmt(patrimonio(p))}, però els preus s'han multiplicat x${p.indice.toFixed(1).replace('.', ',')} des que vas néixer: aquests diners compren el que ${fmt(real)} compraven llavors. Això és la inflació.`,
          })}
        </p>
        {p.experiencias.length > 0 && (
          <p className="text-white/50 text-xs mt-3">
            🌟 {p.experiencias.map(e => tr(e.titulo)).join(' · ')}
          </p>
        )}
        {(mejores.length > 0 || peores.length > 0) && (
          <div className="mt-5 text-left space-y-2">
            {[...peores.slice(0, 2), ...mejores.slice(0, 2)].map((a, i) => (
              <div key={i} className={`rounded-xl border p-3 ${a.tipo === 'mala' ? 'border-red-500/25 bg-red-500/10' : 'border-emerald-500/25 bg-emerald-500/10'}`}>
                <p className="text-white font-bold text-sm mb-0.5">{a.tipo === 'mala' ? '📉' : '🌱'} {tr(a.titulo)} · {a.edad} {tr({ es: 'años', en: 'y/o', ca: 'anys' })}</p>
                <p className="text-white/60 text-xs leading-relaxed">{tr(a.texto)}</p>
              </div>
            ))}
          </div>
        )}
      </GameEndScreen>
    )
  }

  // ── JUGANDO ────────────────────────────────────────────────────────────────
  const activosVivos = p.activos.filter(a => a.estado === 'vivo')
  const vendibles = activosVivos.filter(a => ['fondo', 'acciones', 'cripto', 'coleccion', 'deposito', 'turbio'].includes(a.tipo))
  const casaPropia = activosVivos.find(a => a.tipo === 'casa')
  const real = Math.round(patrimonioReal(p))
  const vidaPct = Math.min(100, Math.round(((p.edad - 5) / (p.edadFinal - 5)) * 100))
  const prestamosMes = (p.prestamos ?? []).reduce((a, pr) => a + pr.cuotaMes, 0)
  const hipotecaMes = (p.hipoteca?.cuota ?? 0) / 12
  const cuotasMes = hipotecaMes + prestamosMes
  const extraEstudios = p.estudios?.mediaJornada ? escala(p, p.estudios.sueldoJornada ?? 7200) : 0
  const pagaMes = p.edad < 16 ? p.pagaAhorroMes : 0
  const otrosIngresosMes = activosVivos.reduce((sum, a) => sum + rentaMensualActivo(a), 0)
  const ingresosMes = Math.round(p.ingresos / 12 + extraEstudios / 12 + pagaMes + otrosIngresosMes)
  const alquilerMes = Math.round(p.alquilerAnual / 12)
  const netoMes = Math.round((p.ingresos + extraEstudios - p.gastos - p.alquilerAnual) / 12 - cuotasMes + pagaMes + otrosIngresosMes)
  const mesLabel = (MESES[lang] ?? MESES.es)[p.mes]
  const ev = vista?.evento
  const respondido = feedback !== null
  // ¿Hay alguna acción de gestión disponible? (misma condición que los chips)
  const trabajando = p.ingresos > 0 && !p.estudios && !p.flags.includes('jubilado') && !p.flags.includes('prejubilado')
  const puedeGestionar = p.flags.includes('sabe-invertir') || p.edad >= 18 ||
    (p.edad >= 16 && trabajando) || p.vivienda === 'alquiler'

  return (
    <div className="relative z-10 px-4 py-6 max-w-2xl mx-auto">
      {/* HUD */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <div className="rounded-xl border border-white/10 py-2 px-3" style={{ background: SURF }}>
          <p className="text-white/30 text-[9px] uppercase tracking-wider font-semibold">{tr({ es: 'Edad', en: 'Age', ca: 'Edat' })}</p>
          <p className="text-white font-black text-xl leading-tight">{p.edad} <span className="text-white/30 text-xs font-semibold">· {mesLabel}</span></p>
          <div className="h-1 bg-white/10 rounded-full mt-1">
            <div className="h-1 rounded-full bg-[#EDAE49]" style={{ width: `${vidaPct}%` }} />
          </div>
        </div>
        <div className="rounded-xl border border-white/10 py-2 px-3" style={{ background: SURF }}>
          <p className="text-white/30 text-[9px] uppercase tracking-wider font-semibold">❤️ {tr({ es: 'Bienestar', en: 'Wellbeing', ca: 'Benestar' })}</p>
          <p className={`font-black text-xl leading-tight ${p.bienestar >= 60 ? 'text-emerald-300' : p.bienestar >= 35 ? 'text-amber-300' : 'text-red-400'}`}>{p.bienestar}</p>
          <div className="h-1 bg-white/10 rounded-full mt-1">
            <div className={`h-1 rounded-full ${p.bienestar >= 60 ? 'bg-emerald-400' : p.bienestar >= 35 ? 'bg-amber-400' : 'bg-red-500'}`} style={{ width: `${p.bienestar}%` }} />
          </div>
        </div>
        <div className="rounded-xl border border-white/10 py-2 px-3" style={{ background: SURF }}>
          <p className="text-white/30 text-[9px] uppercase tracking-wider font-semibold">{tr({ es: 'Dinero', en: 'Cash', ca: 'Diners' })}</p>
          <p className={`font-black text-lg leading-tight ${p.dinero < 0 ? 'text-red-400' : 'text-white'}`}>{fmt(p.dinero)}</p>
          <p className={`text-[10px] ${netoMes >= 0 ? 'text-emerald-400/60' : 'text-red-400/70'}`}>
            {netoMes >= 0 ? '+' : ''}{fmt(netoMes)}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })} {tr({ es: 'tras gastos', en: 'after costs', ca: 'després de despeses' })}
          </p>
        </div>
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 py-2 px-3">
          <p className="text-amber-400/70 text-[9px] uppercase tracking-wider font-semibold">{tr({ es: 'Patrimonio', en: 'Wealth', ca: 'Patrimoni' })}</p>
          <p className="text-amber-300 font-black text-lg leading-tight">{fmt(patrimonio(p))}</p>
          <p className="text-white/25 text-[10px]">🛒 {tr({ es: 'compra como', en: 'buys like', ca: 'compra com' })} {fmt(real)}</p>
        </div>
      </div>

      {/* Desglose: en qué se va cada euro — y tu situación laboral, siempre visible */}
      <div className="rounded-xl border border-white/10 px-3 py-2 mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs" style={{ background: SURF }}>
        <span className="text-amber-300/90 font-semibold">
          {p.flags.includes('jubilado') ? tr({ es: '👴 Jubilado', en: '👴 Retired', ca: '👴 Jubilat' })
            : p.flags.includes('prejubilado') ? tr({ es: '🌴 Prejubilado', en: '🌴 Early retired', ca: '🌴 Prejubilat' })
            : p.estudios ? (p.estudios.mediaJornada ? tr({ es: '📚 Estudiando y trabajando', en: '📚 Studying and working', ca: '📚 Estudiant i treballant' }) : tr({ es: '📚 Estudiando', en: '📚 Studying', ca: '📚 Estudiant' }))
            : p.buscandoEmpleoMeses > 0 ? tr({ es: '🔎 Buscando tu primer empleo', en: '🔎 Looking for your first job', ca: '🔎 Buscant la teva primera feina' })
            : p.paroMeses > 0 ? tr({ es: `🔻 En paro (quedan ${p.paroMeses} meses de prestación)`, en: `🔻 Unemployed (${p.paroMeses} months of benefit left)`, ca: `🔻 A l'atur (queden ${p.paroMeses} mesos de prestació)` })
            : p.ingresos > 0 ? tr({ es: '💼 Trabajando', en: '💼 Working', ca: '💼 Treballant' })
            : p.edad >= 16 ? tr({ es: '❌ Sin ingresos', en: '❌ No income', ca: '❌ Sense ingressos' })
            : tr({ es: '🧒 Infancia', en: '🧒 Childhood', ca: '🧒 Infància' })}
        </span>
        <span className="text-emerald-400/80">
          {tr({ es: 'Ingresos', en: 'Income', ca: 'Ingressos' })}: <span className="font-semibold">+{fmt(ingresosMes)}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })}</span>
        </span>
        {alquilerMes > 0 && (
          <span className="text-red-300/70">{tr({ es: 'Alquiler', en: 'Rent', ca: 'Lloguer' })}: <span className="font-semibold">-{fmt(alquilerMes)}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })}</span></span>
        )}
        {hipotecaMes > 0 && (
          <span className="text-red-300/70">{tr({ es: 'Hipoteca', en: 'Mortgage', ca: 'Hipoteca' })}: <span className="font-semibold">-{fmt(Math.round(hipotecaMes))}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })}</span></span>
        )}
        {p.vivienda === 'propia' && casaPropia && (
          <span className="text-white/70">🏠 {tr({ es: 'Tu vivienda vale', en: 'Your home is worth', ca: 'La teva vivenda val' })}: <span className="font-semibold text-white">{fmt(casaPropia.valor)}</span></span>
        )}
        {p.gastoVivienda > 0 && (
          <span className="text-red-300/70">{tr({ es: 'Ayuda en casa', en: 'Help at home', ca: 'Ajuda a casa' })}: <span className="font-semibold">-{fmt(Math.round(p.gastoVivienda / 12))}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })}</span></span>
        )}
        {p.gastoVida > 0 && (
          <span className="text-red-300/70">{tr({ es: 'Nivel de vida', en: 'Lifestyle', ca: 'Nivell de vida' })}: <span className="font-semibold">-{fmt(Math.round(p.gastoVida / 12))}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })}</span></span>
        )}
        {p.gastoHijos > 0 && (
          <span className="text-red-300/70">{tr({ es: 'Hijos', en: 'Kids', ca: 'Fills' })}: <span className="font-semibold">-{fmt(Math.round(p.gastoHijos / 12))}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })}</span></span>
        )}
        {prestamosMes > 0 && (
          <span className="text-red-300/70">{tr({ es: 'Préstamos', en: 'Loans', ca: 'Préstecs' })}: <span className="font-semibold">-{fmt(Math.round(prestamosMes))}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })}</span></span>
        )}
        {p.edad < 18 && p.vivienda === 'familia' && (
          <span className="text-white/35">{tr({ es: 'Lo esencial lo cubre tu familia', en: 'Your family covers the essentials', ca: 'Els essencials els cobreix la teva família' })}</span>
        )}
      </div>

      {/* Cartera con evolución */}
      {(activosVivos.length > 0 || p.hipoteca) && (
        <div className="rounded-xl border border-white/10 px-3 py-2 mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs" style={{ background: SURF }}>
          {activosVivos.map(a => {
            const cambio = a.invertido > 0 ? Math.round((a.valor / a.invertido - 1) * 100) : 0
            const conMercado = ['fondo', 'acciones', 'cripto', 'coleccion', 'deposito', 'turbio'].includes(a.tipo)
            const renta = rentaMensualActivo(a)
            return (
              <span key={a.id} className="text-white/50">
                {a.tipo === 'casa' ? '🏠' : a.tipo === 'casa2' ? '🏡' : a.tipo === 'fondo' ? '📈' : a.tipo === 'acciones' ? '📊' : a.tipo === 'cripto' ? '💰' : a.tipo === 'coleccion' ? '🃏' : a.tipo === 'deposito' ? '🏦' : a.tipo === 'negocio' ? '🏪' : a.tipo === 'turbio' ? '🕶️' : '❓'}{' '}
                {tr(a.nombre)}: <span className="text-white/80 font-semibold">{fmt(a.valor)}</span>
                {conMercado && <span className={`ml-1 font-semibold ${cambio >= 0 ? 'text-emerald-400/80' : 'text-red-400/80'}`}>{cambio >= 0 ? '▲' : '▼'}{Math.abs(cambio)}%</span>}
                {renta > 0 && <span className="ml-1 font-semibold text-emerald-400/80">(+{fmt(renta)}/{tr({ es: 'mes', en: 'mo', ca: 'mes' })})</span>}
              </span>
            )
          })}
          {p.hipoteca && (
            <span className="text-white/50">📋 {tr({ es: 'Hipoteca pendiente', en: 'Mortgage left', ca: 'Hipoteca pendent' })}: <span className="text-red-300/80 font-semibold">-{fmt(p.hipoteca.pendiente)}</span></span>
          )}
          {(p.prestamos ?? []).map((pr, i) => (
            <span key={i} className="text-white/50">💳 {tr({ es: 'Préstamo', en: 'Loan', ca: 'Préstec' })}: <span className="text-red-300/80 font-semibold">-{fmt(pr.pendiente)}</span></span>
          ))}
        </div>
      )}

      {/* Barra de acciones libres — se desbloquean cuando la vida te las presenta.
          En móvil van plegadas tras un botón para que la vida y las decisiones
          (lo que de verdad se juega) sean lo primero; en escritorio, en línea. */}
      {puedeGestionar && (
      <div className="mb-3">
        <button type="button" onClick={() => setGestionAbierta(g => !g)}
          className="sm:hidden w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-white/10 bg-white/5 text-white/70 text-sm font-bold">
          <span>🎛️ {tr({ es: 'Gestionar mi dinero', en: 'Manage my money', ca: 'Gestionar els meus diners' })}</span>
          <span className="text-white/40 text-xs">{gestionAbierta ? '▲' : '▼'}</span>
        </button>
        <div className={`${gestionAbierta ? 'flex' : 'hidden'} sm:flex flex-wrap gap-1.5 mt-1.5 sm:mt-0`}>
        {p.flags.includes('sabe-invertir') && (
          <button onClick={() => { setAccion(accion === 'invertir' ? null : 'invertir'); setAccionNota(null) }}
            className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${accion === 'invertir' ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
            📈 {tr({ es: 'Invertir', en: 'Invest', ca: 'Invertir' })}
          </button>
        )}
        {p.flags.includes('sabe-invertir') && vendibles.length > 0 && (
          <button onClick={() => { setAccion(accion === 'vender' ? null : 'vender'); setAccionNota(null) }}
            className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${accion === 'vender' ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
            💸 {tr({ es: 'Vender', en: 'Sell', ca: 'Vendre' })}
          </button>
        )}
        {p.flags.includes('sabe-invertir') && (
          <button onClick={() => { setAccion(accion === 'dca' ? null : 'dca'); setAccionNota(null) }}
            className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${accion === 'dca' ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
            🔁 {p.dca ? tr({ es: `DCA: ${Math.round(p.dca.pct * 100)}% → ${CLASES_INVERSION[p.dca.clase].label.es}`, en: `DCA: ${Math.round(p.dca.pct * 100)}% → ${CLASES_INVERSION[p.dca.clase].label.en}`, ca: `DCA: ${Math.round(p.dca.pct * 100)}% → ${CLASES_INVERSION[p.dca.clase].label.ca}` }) : tr({ es: 'Aportación automática', en: 'Automatic contribution', ca: 'Aportació automàtica' })}
          </button>
        )}
        {p.edad >= 18 && (
          <button onClick={() => { setAccion(accion === 'vida' ? null : 'vida'); setAccionNota(null) }}
            className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${accion === 'vida' ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
            {MODOS_VIDA[p.modoVida].emoji} {tr({ es: 'Nivel de gasto', en: 'Spending level', ca: 'Nivell de despesa' })}: {tr(MODOS_VIDA[p.modoVida].label)}
          </button>
        )}
        {p.edad >= 16 && p.ingresos > 0 && !p.estudios && !p.flags.includes('jubilado') && !p.flags.includes('prejubilado') && (
          <button onClick={() => ejecutarAccion(pp => buscarEmpleo(pp))}
            className="text-xs font-bold px-3 py-2 rounded-lg border bg-white/5 border-white/10 text-white/60 hover:text-white transition-colors">
            💼 {tr({ es: 'Buscar otro empleo', en: 'Look for another job', ca: 'Buscar una altra feina' })}
          </button>
        )}
        {p.edad >= 18 && p.ingresos > 0 && !p.estudios && !p.flags.includes('jubilado') && !p.flags.includes('prejubilado') && (
          <button onClick={() => ejecutarAccion(pp => pedirAumento(pp))}
            className="text-xs font-bold px-3 py-2 rounded-lg border bg-white/5 border-white/10 text-white/60 hover:text-white transition-colors">
            🙋 {tr({ es: 'Pedir un aumento', en: 'Ask for a raise', ca: 'Demanar un augment' })}
          </button>
        )}
        {p.edad >= 18 && (
          <button onClick={() => { setAccion(accion === 'vivienda' ? null : 'vivienda'); setAccionNota(null) }}
            className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${accion === 'vivienda' ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
            🏠 {p.vivienda === 'propia' ? tr({ es: 'Tu vivienda', en: 'Your home', ca: 'La teva vivenda' }) : tr({ es: 'Comprar vivienda', en: 'Buy a home', ca: 'Comprar vivenda' })}
          </button>
        )}
        {p.edad >= 25 && (
          <button onClick={() => { setAccion(accion === 'segunda' ? null : 'segunda'); setAccionNota(null) }}
            className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${accion === 'segunda' ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
            🏡 {tr({ es: 'Segunda vivienda', en: 'Second home', ca: 'Segona vivenda' })}
          </button>
        )}
        {p.vivienda === 'alquiler' && (
          <button onClick={() => { setAccion(accion === 'piso' ? null : 'piso'); setAccionNota(null) }}
            className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${accion === 'piso' ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
            {VIVIENDA_TIERS[p.viviendaTier].emoji} {tr({ es: 'Cambiar de piso', en: 'Change flat', ca: 'Canviar de pis' })}: {tr(VIVIENDA_TIERS[p.viviendaTier].label)}
          </button>
        )}
        </div>
      </div>
      )}

      {/* Panel de acción abierta */}
      {accion === 'invertir' && (
        <div className="rounded-xl border border-white/10 p-3 mb-3 space-y-2" style={{ background: SURF }}>
          <p className="text-white/40 text-xs">{tr({ es: `Dinero disponible: ${fmt(p.dinero)}. Elige clase y cuánto:`, en: `Available cash: ${fmt(p.dinero)}. Pick a class and how much:`, ca: `Diners disponibles: ${fmt(p.dinero)}. Tria classe i quant:` })}</p>
          {Object.entries(CLASES_INVERSION).map(([clase, def]) => (
            <div key={clase} className="flex flex-wrap items-center gap-1.5">
              <span className="text-white/70 text-xs font-semibold w-36">{def.emoji} {tr(def.label)}</span>
              <span className="text-white/25 text-[10px] mr-1">{def.senales.map(s => SENALES[s]?.emoji).join('')}</span>
              {[0.25, 0.5, 0.9].map(f => {
                const importe = Math.floor(p.dinero * f)
                return (
                  <button key={f} disabled={importe < 50}
                    onClick={() => ejecutarAccion(pp => invertir(pp, clase, importe))}
                    className="text-xs font-bold px-3 py-2 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                    {Math.round(f * 100)}% ({fmt(importe)})
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
      {accion === 'vender' && (
        <div className="rounded-xl border border-white/10 p-3 mb-3 space-y-2" style={{ background: SURF }}>
          {vendibles.map(a => {
            const haircut = a.tipo === 'coleccion' ? 0.85 : a.tipo === 'turbio' ? 0.9 : 1
            return (
              <div key={a.id} className="space-y-1">
                <p className="text-white/70 text-xs font-semibold">
                  {tr(a.nombre)} — <span className="text-white/40 font-normal">{fmt(a.valor)}</span>
                  {(a.tipo === 'coleccion' || a.tipo === 'turbio') && <span className="text-white/35 font-normal"> ({tr({ es: 'descuento de iliquidez al vender', en: 'illiquidity haircut on sale', ca: 'descompte d\'iliquiditat en vendre' })})</span>}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[0.25, 0.5, 1].map(f => (
                    <button key={f} onClick={() => ejecutarAccion(pp => venderActivo(pp, a.id, f))}
                      className="text-xs font-bold px-3 py-2 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                      {f === 1 ? tr({ es: 'Todo', en: 'All', ca: 'Tot' }) : `${Math.round(f * 100)}%`} ({fmt(Math.round(a.valor * f * haircut))})
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
      {accion === 'dca' && (() => {
        return (
          <div className="rounded-xl border border-white/10 p-3 mb-3 space-y-2" style={{ background: SURF }}>
            {p.dca ? (
              <>
                <p className="text-white/60 text-xs">{tr({ es: `Activo: cada mes, un ${Math.round(p.dca.pct * 100)}% de lo que te sobre va a ${CLASES_INVERSION[p.dca.clase].label.es}.`, en: `Active: every month, ${Math.round(p.dca.pct * 100)}% of what's left over goes into ${CLASES_INVERSION[p.dca.clase].label.en}.`, ca: `Actiu: cada mes, un ${Math.round(p.dca.pct * 100)}% del que et sobri va a ${CLASES_INVERSION[p.dca.clase].label.ca}.` })}</p>
                <button onClick={() => ejecutarAccion(pp => desactivarDCA(pp))}
                  className="text-xs font-bold px-3 py-2 rounded-lg bg-white/10 hover:bg-red-500/25 border border-white/10 text-white/70 transition-colors">
                  {tr({ es: 'Desactivar', en: 'Turn off', ca: 'Desactivar' })}
                </button>
              </>
            ) : (
              <>
                <p className="text-white/40 text-xs">{tr({ es: 'Cada mes que te sobre dinero, un % se invertirá solo — sin esperar a tener un dineral para decidir.', en: 'Every month you have money left over, a % will invest itself — no need to wait for a big lump sum to decide.', ca: 'Cada mes que et sobrin diners, un % s\'invertirà sol — sense esperar a tenir un dineral per decidir.' })}</p>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(CLASES_INVERSION).map(([clase, def]) => (
                    <button key={clase} onClick={() => setDcaClase(clase)}
                      className={`text-xs font-bold px-3 py-2 rounded border transition-colors ${dcaClase === clase ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/10 border-white/10 text-white/70 hover:text-white'}`}>
                      {def.emoji} {tr(def.label)}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[0.1, 0.25, 0.5].map(pct => (
                    <button key={pct} onClick={() => ejecutarAccion(pp => configurarDCA(pp, dcaClase, pct))}
                      className="text-xs font-bold px-3 py-2 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                      {Math.round(pct * 100)}%
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )
      })()}
      {accion === 'vida' && (
        <div className="rounded-xl border border-white/10 p-3 mb-3 flex flex-wrap gap-1.5" style={{ background: SURF }}>
          {Object.entries(MODOS_VIDA).map(([modo, def]) => (
            <button key={modo} disabled={modo === p.modoVida}
              onClick={() => ejecutarAccion(pp => cambiarModoVida(pp, modo))}
              className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${modo === p.modoVida ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
              {def.emoji} {tr(def.label)} ({Math.round((def.factor - 1) * 100) >= 0 ? '+' : ''}{Math.round((def.factor - 1) * 100)}%)
            </button>
          ))}
        </div>
      )}
      {accion === 'piso' && (
        <div className="rounded-xl border border-white/10 p-3 mb-3 flex flex-wrap gap-1.5" style={{ background: SURF }}>
          {Object.entries(VIVIENDA_TIERS).map(([tier, def]) => (
            <button key={tier} disabled={tier === p.viviendaTier}
              onClick={() => ejecutarAccion(pp => cambiarViviendaTier(pp, tier))}
              className={`text-xs font-bold px-3 py-2 rounded-lg border transition-colors ${tier === p.viviendaTier ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
              {def.emoji} {tr(def.label)} ({Math.round((def.factor - 1) * 100) >= 0 ? '+' : ''}{Math.round((def.factor - 1) * 100)}%)
            </button>
          ))}
        </div>
      )}
      {accion === 'vivienda' && (() => {
        if (p.vivienda === 'propia') {
          const casa = activosVivos.find(a => a.tipo === 'casa')
          const deuda = p.hipoteca?.pendiente ?? 0
          return (
            <div className="rounded-xl border border-white/10 p-3 mb-3 space-y-2" style={{ background: SURF }}>
              {casa && (
                <p className="text-white/60 text-xs">{tr(casa.nombre)}: <span className="text-white font-semibold">{fmt(casa.valor)}</span>{deuda > 0 && <> · {tr({ es: 'hipoteca pendiente', en: 'mortgage left', ca: 'hipoteca pendent' })}: {fmt(deuda)}</>}</p>
              )}
              <button onClick={() => ejecutarAccion(pp => venderViviendaPropia(pp))}
                className="text-xs font-bold px-3 py-2 rounded-lg bg-white/10 hover:bg-red-500/25 border border-white/10 text-white/70 transition-colors">
                {tr({ es: 'Venderla y volver a alquiler', en: 'Sell it and go back to renting', ca: 'Vendre-la i tornar a lloguer' })}
              </button>
            </div>
          )
        }
        const parte = p.flags.includes('pareja') ? 0.55 : 1
        const precio = Math.round(precioViviendaPropia(p) * parte)
        const entrada = Math.round(escala(p, 36000) * parte)
        const puedeAhora = !p.estudios && p.ingresos > 0
        return (
          <div className="rounded-xl border border-white/10 p-3 mb-3 space-y-2" style={{ background: SURF }}>
            {!puedeAhora ? (
              <p className="text-white/40 text-xs">{tr({ es: 'Sin ingresos estables, ningún banco te da una hipoteca todavía.', en: 'Without a stable income, no bank will give you a mortgage yet.', ca: 'Sense ingressos estables, cap banc et dona una hipoteca encara.' })}</p>
            ) : (
              <>
                <p className="text-white/40 text-xs">{tr({ es: `Piso de ${fmt(precio)}: entrada de ${fmt(entrada)} y el resto a hipoteca (25 años).`, en: `A ${fmt(precio)} flat: ${fmt(entrada)} down and the rest on a 25-year mortgage.`, ca: `Pis de ${fmt(precio)}: entrada de ${fmt(entrada)} i la resta a hipoteca (25 anys).` })}</p>
                <button disabled={p.dinero < entrada}
                  onClick={() => ejecutarAccion(pp => comprarViviendaPropia(pp))}
                  className="text-xs font-bold px-3 py-2 rounded-lg bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                  {tr({ es: `Comprarla (entrada ${fmt(entrada)})`, en: `Buy it (${fmt(entrada)} down)`, ca: `Comprar-lo (entrada ${fmt(entrada)})` })}
                </button>
              </>
            )}
          </div>
        )
      })()}
      {accion === 'segunda' && (() => {
        const casa2 = activosVivos.find(a => a.tipo === 'casa2')
        const precio = precioSegundaVivienda(p)
        const entradaFinanciada = Math.round(precio * 0.3)
        const usoLabel = {
          vive: { es: 'la usáis vosotros', en: 'you use it', ca: 'la useu vosaltres' },
          alquiler: { es: 'alquilada', en: 'rented out', ca: 'llogada' },
          ocupada: { es: 'okupada', en: 'squatted', ca: 'okupada' },
          vacia: { es: 'vacía', en: 'empty', ca: 'buida' },
        }
        return (
          <div className="rounded-xl border border-white/10 p-3 mb-3 space-y-2" style={{ background: SURF }}>
            {!casa2 ? (
              <>
                <p className="text-white/40 text-xs">{tr({ es: `Un piso pequeño para invertir o disfrutar: ${fmt(precio)}.`, en: `A small flat to invest or enjoy: ${fmt(precio)}.`, ca: `Un pis petit per invertir o gaudir: ${fmt(precio)}.` })}</p>
                <div className="flex flex-wrap gap-1.5">
                  <button disabled={p.dinero < precio}
                    onClick={() => ejecutarAccion(pp => comprarSegundaVivienda(pp))}
                    className="text-xs font-bold px-3 py-2 rounded-lg bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                    {tr({ es: `Al contado (${fmt(precio)})`, en: `Cash (${fmt(precio)})`, ca: `Al comptat (${fmt(precio)})` })}
                  </button>
                  <button disabled={p.dinero < entradaFinanciada || p.ingresos <= 0}
                    onClick={() => ejecutarAccion(pp => comprarSegundaVivienda(pp, true))}
                    className="text-xs font-bold px-3 py-2 rounded-lg bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                    {tr({ es: `Con préstamo (entrada ${fmt(entradaFinanciada)})`, en: `On credit (${fmt(entradaFinanciada)} down)`, ca: `Amb préstec (entrada ${fmt(entradaFinanciada)})` })}
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-white/60 text-xs">{tr(casa2.nombre)}: <span className="text-white font-semibold">{fmt(casa2.valor)}</span> · {tr(usoLabel[casa2.uso])}</p>
                {casa2.uso === 'ocupada' ? (
                  <p className="text-white/35 text-[11px]">{tr({ es: 'Okupada: nada que hacer salvo esperar el desalojo.', en: 'Squatted: nothing to do but wait for the eviction.', ca: 'Okupada: no hi ha res a fer fins al desnonament.' })}</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {casa2.uso !== 'vive' && (
                      <button onClick={() => ejecutarAccion(pp => usarSegundaVivienda(pp, 'vive'))}
                        className="text-xs font-bold px-3 py-2 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                        {tr({ es: 'Usarla vosotros', en: 'Use it yourselves', ca: 'Usar-la vosaltres' })}
                      </button>
                    )}
                    {casa2.uso !== 'alquiler' && (
                      <button onClick={() => ejecutarAccion(pp => usarSegundaVivienda(pp, 'alquiler'))}
                        className="text-xs font-bold px-3 py-2 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                        {tr({ es: 'Alquilarla', en: 'Rent it out', ca: 'Llogar-la' })}
                      </button>
                    )}
                    <button onClick={() => ejecutarAccion(pp => venderSegundaVivienda(pp))}
                      className="text-xs font-bold px-3 py-2 rounded bg-white/10 hover:bg-red-500/25 border border-white/10 text-white/70 transition-colors">
                      {tr({ es: 'Venderla', en: 'Sell it', ca: 'Vendre-la' })}
                    </button>
                    {(p.hijos ?? []).length > 0 && (
                      <button onClick={() => ejecutarAccion(pp => donarSegundaVivienda(pp))}
                        className="text-xs font-bold px-3 py-2 rounded bg-white/10 hover:bg-emerald-500/25 border border-white/10 text-white/70 transition-colors">
                        {tr({ es: 'Donarla a tus hijos', en: 'Give it to your kids', ca: 'Donar-la als teus fills' })}
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )
      })()}
      {accionNota && (
        <div className="rounded-xl border border-white/15 bg-white/5 p-3 mb-3">
          <p className="text-white/60 text-xs leading-relaxed">{tr(accionNota)}</p>
        </div>
      )}

      {/* Cambios importantes (o el fin de la vida): el reloj se ha parado para que te enteres */}
      {avisos && (
        <div className={`rounded-2xl border-2 p-5 mb-4 ${finPendiente ? 'border-white/30' : 'border-amber-500/60'}`} style={{ background: SURF }}>
          <p className={`text-[10px] uppercase tracking-widest font-semibold mb-3 ${finPendiente ? 'text-white/50' : 'text-amber-400/80'}`}>
            {finPendiente ? tr({ es: 'Fin de la partida', en: 'End of the run', ca: 'Fi de la partida' }) : `⚠️ ${tr({ es: 'Cambio importante', en: 'Important change', ca: 'Canvi important' })} · ${p.edad} ${tr({ es: 'años', en: 'years old', ca: 'anys' })}`}
          </p>
          {avisos.map((l, i) => (
            <p key={i} className={`leading-relaxed mb-2 font-semibold ${l.tipo === 'malo' ? 'text-red-300' : l.tipo === 'bueno' ? 'text-emerald-300' : 'text-white'}`}>{tr(l.texto)}</p>
          ))}
          <button onClick={() => { setAvisos(null); if (finPendiente) { setFinPendiente(false); setFase('fin') } else { setCorriendo(true) } }}
            className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black py-3 rounded-2xl transition-all mt-2">
            {finPendiente ? tr({ es: 'Ver resultados →', en: 'See results →', ca: 'Veure resultats →' }) : tr({ es: 'Seguir viviendo →', en: 'Keep living →', ca: 'Seguir vivint →' })}
          </button>
        </div>
      )}

      {/* Ofertas de empleo a elegir tras buscar otro trabajo */}
      {ofertasEmpleo && (
        <div className="rounded-2xl border-2 border-[#EDAE49]/50 p-5 mb-4" style={{ background: SURF }}>
          <p className="text-amber-400/70 text-[10px] uppercase tracking-widest font-semibold mb-3">
            {tr({ es: 'Te llegan ofertas', en: 'Offers come in', ca: 'Et arriben ofertes' })}
          </p>
          <div className="space-y-2">
            {ofertasEmpleo.map(o => (
              <button key={o.id} onClick={() => elegirOferta(o)}
                className="w-full text-left bg-white/10 hover:bg-white/20 border border-white/15 hover:border-amber-500/40 text-white font-semibold px-4 py-3 rounded-xl transition-all">
                {tr(o.label)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feed de años */}
      {vista?.logs.length > 0 && (
        <div ref={feedRef} className="space-y-2 mb-4 max-h-56 overflow-y-auto pr-1">
          {vista.logs.map((l, i) => l.tipo === 'autopsia' ? (
            <div key={i} className={`rounded-xl border p-3 ${l.autopsia.tipo === 'mala' ? 'border-red-500/25 bg-red-500/10' : l.autopsia.tipo === 'buena' ? 'border-emerald-500/25 bg-emerald-500/10' : 'border-amber-500/25 bg-amber-500/10'}`}>
              <p className="text-white font-bold text-xs mb-1">💡 {tr({ es: 'Lección', en: 'Lesson', ca: 'Lliçó' })} — {tr(l.autopsia.titulo)}</p>
              <p className="text-white/60 text-xs leading-relaxed">{tr(l.autopsia.texto)}</p>
              {l.autopsia.senales?.length > 0 && (
                <p className="text-white/35 text-[10px] mt-1.5">
                  {tr({ es: 'Señales que había', en: 'The signals were', ca: 'Els senyals eren' })}: {l.autopsia.senales.map(s => `${SENALES[s]?.emoji ?? ''} ${tr(SENALES[s]?.label ?? {})}`).join(' · ')}
                </p>
              )}
            </div>
          ) : (
            <div key={i} className="flex gap-2 items-start text-sm">
              <span className="text-white/25 text-[11px] font-bold tabular-nums shrink-0 mt-0.5 w-12">
                {l.edad}<span className="text-white/15 font-medium">·{(MESES[lang] ?? MESES.es)[l.mes ?? 0]}</span>
              </span>
              <p className={`leading-snug ${l.importante ? 'font-bold ' : ''}${l.tipo === 'malo' ? 'text-red-300/80' : l.tipo === 'bueno' ? 'text-emerald-300/80' : 'text-white/55'}`}>{tr(l.texto)}</p>
            </div>
          ))}
        </div>
      )}

      {/* Carta de decisión */}
      {ev && !respondido && (
        <div className="rounded-2xl border-2 border-[#EDAE49]/50 p-5" style={{ background: SURF }}>
          <p className="text-amber-400/70 text-[10px] uppercase tracking-widest font-semibold mb-2">
            {tr({ es: 'Decisión', en: 'Decision', ca: 'Decisió' })} · {p.edad} {tr({ es: 'años', en: 'years old', ca: 'anys' })}
          </p>
          <p className="text-white leading-relaxed mb-3">{tr(interpolar(p, ev, ev.texto))}</p>
          {ev.senales?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {ev.senales.map(s => (
                <span key={s} className="text-[10px] font-semibold bg-white/5 border border-white/10 text-white/50 px-2 py-0.5 rounded-full">
                  {SENALES[s]?.emoji} {tr(SENALES[s]?.label ?? {})}
                </span>
              ))}
            </div>
          )}
          {/* Deslizador de reparto (p. ej. la paga) */}
          {ev.slider && (
            <div className="mb-4">
              <div className="flex justify-between text-[11px] text-white/40 mb-1">
                <span>{tr(ev.slider.izq)}</span>
                <span>{tr(ev.slider.der)}</span>
              </div>
              <input type="range" min="0" max="100" value={Math.round(sliderVal * 100)}
                onChange={e => setSliderVal(Number(e.target.value) / 100)}
                className="w-full accent-[#EDAE49]" />
              <p className="text-center text-amber-300 font-bold text-sm mt-1">
                {tr(ev.slider.etiqueta)}: {Math.round(sliderVal * 100)}%
              </p>
            </div>
          )}
          <div className="space-y-2">
            {ev.opciones.map(op => (
              <button key={op.id} onClick={() => elegir(op)}
                className="w-full text-left bg-white/10 hover:bg-white/20 border border-white/15 hover:border-amber-500/40 text-white font-semibold px-4 py-3 rounded-xl transition-all">
                {tr(interpolar(p, ev, op.texto))}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feedback tras decidir */}
      {respondido && feedback?.nota && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 mb-4">
          <p className="text-amber-100/90 text-sm leading-relaxed">{tr(interpolar(p, feedback.evento, feedback.nota))}</p>
        </div>
      )}

      {/* Tras una decisión: reanudar la vida */}
      {respondido && (
        <button onClick={seguir}
          className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black py-4 rounded-2xl transition-all hover:scale-[1.01] mt-1">
          {tr({ es: 'Seguir viviendo →', en: 'Keep living →', ca: 'Seguir vivint →' })}
        </button>
      )}

      {/* Control del reloj cuando la vida fluye (sin evento ni aviso pendiente) */}
      {!ev && !respondido && !avisos && !ofertasEmpleo && (
        <div className="flex items-center gap-3 mt-1">
          <button onClick={() => setCorriendo(c => !c)}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-2xl transition-all">
            {corriendo ? tr({ es: '⏸ Pausar el tiempo', en: '⏸ Pause time', ca: '⏸ Pausar el temps' })
                       : tr({ es: '▶ Dejar correr la vida', en: '▶ Let life run', ca: '▶ Deixar córrer la vida' })}
          </button>
          {corriendo && <span className="text-white/25 text-xs animate-pulse whitespace-nowrap">{tr({ es: 'pasan los meses…', en: 'months tick by…', ca: 'passen els mesos…' })}</span>}
        </div>
      )}
    </div>
  )
}
