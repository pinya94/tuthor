import { useRef, useState, useEffect, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import GameEndScreen from '../components/GameEndScreen'
import PantallaPartida from '../components/PantallaPartida'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import PanelSpicy from '../components/spicy/PanelSpicy'
import { Moneda, Familia, Lista } from '../components/Iconos'
import { resumenMes, enRojo, msLectura, MS_POR_ANO } from '../lib/spicyResumen'
import {
  crearPartida, avanzarMes, elegirOpcion, interpolar,
  patrimonio, patrimonioReal, notaFinanciera, fmt, SENALES, FAMILIAS, elegirOfertaEmpleo,
} from '../lib/spicyEngine'

const SURF = 'rgba(17,20,29,0.86)'

export default function Spicy() {
  const { lang, tr, localPath } = useLang()
  const { user } = useAuth()
  const navigate = useNavigate()

  // La partida es un objeto mutable (lo muta el motor). `tick` fuerza el
  // re-render en cada mes simulado; el resto de estados gobiernan las pausas.
  const [partida, setPartida] = useState(null)
  const p = partida
  const [, setTick] = useState(0)
  const [fase, setFase] = useState('intro')          // intro | jugando | fin
  const [vista, setVista] = useState(null)           // { logs, evento }
  const [feedback, setFeedback] = useState(null)     // { nota } tras elegir
  const [panel, setPanel] = useState(null)           // null | 'dinero' | 'vida' | 'historia' (para el tiempo)
  const [accionNota, setAccionNota] = useState(null) // qué ha pasado al hacer algo en un panel, o por qué no se puede elegir
  const [ofertasEmpleo, setOfertasEmpleo] = useState(null) // ofertas de buscarEmpleo() a elegir
  const [avisos, setAvisos] = useState(null)         // cambios importantes (despido, sueldo…): paran el reloj
  const [finPendiente, setFinPendiente] = useState(false) // true si el próximo "seguir" debe ir a resultados
  const [sliderVal, setSliderVal] = useState(0.5)    // deslizador del evento activo
  const logsRef = useRef([])                         // historia acumulada (no re-render por sí sola)
  const novedadesRef = useRef([])                    // lo ocurrido desde la última decisión
  const savedRef = useRef(false)
  const cartaRef = useRef(null)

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
      edad: 5, mes: 0, tipo: 'hito', familia: true,
      texto: {
        es: `👶 Naces en una ${tr(FAMILIAS[nueva.familia].label).toLowerCase()}. No lo has elegido — pero marca tu punto de salida${nueva.familia === 'humilde' ? ': sin paga fija y la universidad tocará pagártela tú' : nueva.familia === 'acomodada' ? ': paga generosa y la universidad, cubierta' : ': con una paga modesta y algún esfuerzo para los estudios'}.`,
        en: `👶 You're born into a ${tr(FAMILIAS[nueva.familia].label).toLowerCase()}. You didn't choose it — but it sets your starting point${nueva.familia === 'humilde' ? ': no regular allowance, and university you will have to fund yourself' : nueva.familia === 'acomodada' ? ': generous allowance and university covered' : ': a modest allowance and some effort for studies'}.`,
        ca: `👶 Neixes en una ${tr(FAMILIAS[nueva.familia].label).toLowerCase()}. No ho has triat — però marca el teu punt de sortida${nueva.familia === 'humilde' ? ': sense paga fixa i la universitat hauràs de pagar-te-la tu' : nueva.familia === 'acomodada' ? ': paga generosa i la universitat, coberta' : ': amb una paga modesta i algun esforç per als estudis'}.`,
      },
    }]
    setFeedback(null)
    novedadesRef.current = logsRef.current.slice(1)
    setPanel(null)
    setAccionNota(null)
    setOfertasEmpleo(null)
    setAvisos(null)
    setFinPendiente(false)
    setVista({ logs: logsRef.current.slice(), evento: null, novedades: [] })
    setFase('jugando')
  }

  // Cada carta nueva se ve desde arriba, aunque la anterior fuera larga
  const evento = vista?.evento
  useEffect(() => {
    const c = cartaRef.current
    if (c && c.getBoundingClientRect().top < 64) c.scrollIntoView({ block: 'start' })
  }, [evento, feedback, avisos])

  // El reloj: en cada paso corre hasta un año, y se para en cuanto pasa algo
  // que hay que ver o decidir. (Mes a mes, una vida eran 80 s de espera.)
  const parado = fase !== 'jugando' || !!evento || !!feedback || !!panel || !!ofertasEmpleo || !!avisos
  useEffect(() => {
    if (parado) return
    const p = partida
    const t = setTimeout(() => {
      for (let m = 0; m < 12; m++) {
        const autopsiasAntes = p.autopsias.length
        const r = avanzarMes(p)
        const nuevos = [
          ...r.logs.map(l => ({ edad: p.edad, mes: p.mes, ...l })),
          ...p.autopsias.slice(autopsiasAntes).map(a => ({ edad: a.edad, tipo: 'autopsia', autopsia: a })),
        ]
        logsRef.current = [...logsRef.current, ...nuevos].slice(-80)
        novedadesRef.current = [...novedadesRef.current, ...nuevos]
        const ver = ev => {
          setVista({ logs: logsRef.current, evento: ev, novedades: novedadesRef.current })
          novedadesRef.current = []
        }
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
          return
        }
        if (r.evento) {
          setSliderVal(r.evento.slider?.defecto ?? 0.5)
          ver(r.evento)
          return
        }
        // Cambios importantes (despido, sueldo, paro, hitos): el reloj se para
        // y se muestran en grande — nada de enterarte a toro pasado.
        const importantes = r.logs.filter(l => l.importante)
        if (importantes.length > 0) {
          novedadesRef.current = novedadesRef.current.filter(l => !l.importante)
          setAvisos(importantes)
          return
        }
      }
      setVista(v => ({ ...v, logs: logsRef.current }))
    }, MS_POR_ANO)
    return () => clearTimeout(t)
  }, [parado, vista, partida, user])

  function elegir(opcion) {
    const antes = { dinero: p.dinero, bienestar: p.bienestar, neto: resumenMes(p).neto }
    const res = elegirOpcion(p, evento, opcion, evento.slider ? sliderVal : undefined)
    if (res?.rechazo) { setAccionNota(res.nota); return }   // no gastó: sigue la decisión abierta
    setAccionNota(null)
    const nota = res?.nota ? interpolar(p, evento, res.nota) : null
    if (nota) logsRef.current = [...logsRef.current, { edad: p.edad, mes: p.mes, tipo: 'decision', texto: nota }]
    setFeedback({ nota, cambios: {
      dinero: Math.round(p.dinero - antes.dinero), bienestar: p.bienestar - antes.bienestar, neto: resumenMes(p).neto - antes.neto,
    } })
  }

  // Tras leer qué ha pasado, reanuda la vida (o vuelve a la decisión pendiente,
  // si lo que se leía era el resultado de cambiar de empleo).
  const seguir = useCallback(() => {
    if (!feedback) return
    setFeedback(null)
    if (!feedback.libre) setVista(v => ({ ...v, evento: null, novedades: [] }))
  }, [feedback])

  // Las explicaciones cortas siguen solas tras el tiempo de leerlas
  const espera = feedback && !panel ? msLectura(feedback.nota ? tr(feedback.nota) : '') : null
  useEffect(() => {
    if (espera === null) return
    const t = setTimeout(seguir, espera)
    return () => clearTimeout(t)
  }, [espera, seguir])

  const abrir = cual => { setAccionNota(null); setVista(v => ({ ...v, logs: logsRef.current })); setPanel(cual) }
  const cerrarPanel = useCallback(() => { setPanel(null); setAccionNota(null) }, [])

  // Acciones libres: no consumen tiempo, solo dinero/estado.
  function ejecutarAccion(fn) {
    const res = fn(partida)
    setTick(x => x + 1)
    if (res?.ofertas) { setPanel(null); setAccionNota(null); setOfertasEmpleo(res.ofertas); return }
    setAccionNota(res?.nota ?? null)
  }

  // Elegir una de las ofertas de buscarEmpleo(): nunca se asigna sola
  function elegirOferta(oferta) {
    const res = elegirOfertaEmpleo(partida, oferta)
    setOfertasEmpleo(null)
    if (res?.nota) setFeedback({ nota: res.nota, libre: true })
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
                es: 'Empiezas con 5 años y los meses corren solos. Cuando la vida te planta una decisión, el tiempo se para: ahorrar o gastar, estudiar o trabajar, comprar o alquilar, invertir o esperar. Cuando quieras puedes parar y mover tus ahorros en «Mi dinero», o cambiar de trabajo o de casa en «Mi vida». La inflación no descansa — y nadie te dirá los riesgos con números: aprende a leer las señales.',
                en: 'You start at 5 and the months run on their own. When life drops a decision, time stops: save or spend, study or work, buy or rent, invest or wait. Whenever you want you can stop and move your savings in “My money”, or change job or home in “My life”. Inflation never rests — and nobody tells you the risks in numbers: learn to read the signals.',
                ca: 'Comences amb 5 anys i els mesos corren sols. Quan la vida et planta una decisió, el temps es para: estalviar o gastar, estudiar o treballar, comprar o llogar, invertir o esperar. Quan vulguis pots parar i moure els teus estalvis a «Els meus diners», o canviar de feina o de casa a «La meva vida». La inflació no descansa — i ningú et dirà els riscos amb números: aprèn a llegir els senyals.',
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
  const { neto } = resumenMes(p)
  const mes = tr({ es: 'mes', en: 'mo', ca: 'mes' })
  const vidaPct = Math.min(100, Math.round(((p.edad - 5) / (p.edadFinal - 5)) * 100))
  const situacion = p.flags.includes('jubilado') ? tr({ es: 'Jubilado', en: 'Retired', ca: 'Jubilat' })
    : p.flags.includes('prejubilado') ? tr({ es: 'Prejubilado', en: 'Early retired', ca: 'Prejubilat' })
    : p.estudios ? (p.estudios.mediaJornada ? tr({ es: 'Estudias y trabajas', en: 'Studying and working', ca: 'Estudies i treballes' }) : tr({ es: 'Estudiando', en: 'Studying', ca: 'Estudiant' }))
    : p.buscandoEmpleoMeses > 0 ? tr({ es: 'Buscando empleo', en: 'Job hunting', ca: 'Buscant feina' })
    : p.paroMeses > 0 ? tr({ es: `En paro (${p.paroMeses} meses)`, en: `Unemployed (${p.paroMeses} months)`, ca: `A l’atur (${p.paroMeses} mesos)` })
    : p.ingresos > 0 ? tr({ es: 'Trabajando', en: 'Working', ca: 'Treballant' })
    : p.edad >= 16 ? tr({ es: 'Sin ingresos', en: 'No income', ca: 'Sense ingressos' })
    : tr({ es: 'Infancia', en: 'Childhood', ca: 'Infància' })
  const colorAnimo = p.bienestar >= 60 ? 'text-emerald-300' : p.bienestar >= 35 ? 'text-amber-300' : 'text-red-400'
  // Lo que ha pasado mientras corría el tiempo: como mucho dos cosas, primero
  // las importantes. El resto está en «Historia».
  const novedades = [...(vista?.novedades ?? [])].sort((a, b) => (b.importante || b.tipo === 'autopsia' ? 1 : 0) - (a.importante || a.tipo === 'autopsia' ? 1 : 0)).slice(0, 2)
  const signo = n => (n > 0 ? '+' : '')
  const cambios = feedback?.cambios && [
    feedback.cambios.dinero !== 0 && [feedback.cambios.dinero, `${signo(feedback.cambios.dinero)}${fmt(feedback.cambios.dinero)}`],
    feedback.cambios.bienestar !== 0 && [feedback.cambios.bienestar, `${signo(feedback.cambios.bienestar)}${feedback.cambios.bienestar} ${tr({ es: 'bienestar', en: 'wellbeing', ca: 'benestar' })}`],
    feedback.cambios.neto !== 0 && [feedback.cambios.neto, `${signo(feedback.cambios.neto)}${fmt(feedback.cambios.neto)}/${mes}`],
  ].filter(Boolean)
  const enunciado = evento ? tr(interpolar(p, evento, evento.texto)) : ''
  const oro = 'w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black py-3.5 rounded-2xl transition-colors'
  const opcion = 'w-full text-left bg-white/10 hover:bg-white/20 border border-white/15 hover:border-amber-500/40 text-white font-semibold leading-snug px-4 py-3 rounded-xl transition-colors'

  return (
    <PantallaPartida lleno conMenu className="relative z-10 px-4 pt-3 max-w-lg mx-auto min-h-[var(--hueco,calc(100dvh-4rem))] flex flex-col">
      {/* Marcador: lo justo para decidir. Lo demás, en los paneles de abajo. */}
      <div className="rounded-2xl border border-white/10 px-3.5 py-2.5" style={{ background: SURF }}>
        <div className="flex items-baseline justify-between gap-2 font-black text-lg leading-tight tabular-nums">
          <span className="text-white">{p.edad} <span className="text-sm">{tr({ es: 'años', en: 'years', ca: 'anys' })}</span></span>
          <span className={p.dinero < 0 ? 'text-red-400' : 'text-white'}>{fmt(p.dinero)}</span>
          <span className={colorAnimo} aria-label={tr({ es: `Bienestar: ${p.bienestar} de 100`, en: `Wellbeing: ${p.bienestar} out of 100`, ca: `Benestar: ${p.bienestar} de 100` })}>❤️ {p.bienestar}</span>
        </div>
        <div className="h-1 bg-white/10 rounded-full my-2"><div className="h-1 rounded-full bg-[#EDAE49] transition-[width]" style={{ width: `${vidaPct}%` }} /></div>
        <div className="flex justify-between gap-2 text-[11px] font-semibold tabular-nums whitespace-nowrap">
          <span className="text-white/60 truncate">{situacion}</span>
          <span className={neto >= 0 ? 'text-emerald-300/90' : 'text-red-300'}>{signo(neto)}{fmt(neto)}/{mes}</span>
          <span className="text-amber-300">{tr({ es: 'Patrimonio', en: 'Wealth', ca: 'Patrimoni' })} {fmt(patrimonio(p))}</span>
        </div>
      </div>

      <div ref={cartaRef} className="flex-1 flex flex-col justify-center py-4 scroll-mt-20">
        {avisos ? (
          <div className={`rounded-2xl border-2 p-4 ${finPendiente ? 'border-white/30' : 'border-amber-500/60'}`} style={{ background: SURF }}>
            <p className={`text-xs font-bold mb-2 ${finPendiente ? 'text-white/60' : 'text-amber-300'}`}>
              {finPendiente ? tr({ es: 'Fin de la partida', en: 'End of the run', ca: 'Fi de la partida' }) : tr({ es: 'Cambio importante', en: 'Important change', ca: 'Canvi important' })}
            </p>
            {avisos.map((l, i) => (
              <p key={i} className={`leading-relaxed mb-3 font-semibold ${l.tipo === 'malo' ? 'text-red-300' : l.tipo === 'bueno' ? 'text-emerald-300' : 'text-white'}`}>{tr(l.texto)}</p>
            ))}
            <button type="button" className={oro} onClick={() => { setAvisos(null); if (finPendiente) { setFinPendiente(false); setFase('fin') } }}>
              {finPendiente ? tr({ es: 'Ver resultados →', en: 'See results →', ca: 'Veure resultats →' }) : tr({ es: 'Seguir viviendo →', en: 'Keep living →', ca: 'Seguir vivint →' })}
            </button>
            {avisos.find(l => l.panel) && (
              <button type="button" className="w-full mt-2 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold" onClick={() => { const { panel: cual } = avisos.find(l => l.panel); setAvisos(null); abrir(cual) }}>
                {tr({ es: 'Verlo ahora', en: 'Take a look now', ca: 'Veure-ho ara' })}
              </button>
            )}
          </div>
        ) : ofertasEmpleo ? (
          <div className="rounded-2xl border-2 border-[#EDAE49]/50 p-4" style={{ background: SURF }}>
            <p className="text-amber-300 text-xs font-bold mb-3">{tr({ es: 'Te llegan ofertas', en: 'Offers come in', ca: 'Et arriben ofertes' })}</p>
            <div className="space-y-2">
              {ofertasEmpleo.map(o => <button type="button" key={o.id} onClick={() => elegirOferta(o)} className={opcion}>{tr(o.label)}</button>)}
            </div>
          </div>
        ) : feedback ? (
          <div role="status" className="rounded-2xl border-2 border-[#EDAE49]/50 p-4" style={{ background: SURF }}>
            {cambios?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {cambios.map(([n, texto]) => <span key={texto} className={`text-sm font-black px-2.5 py-1 rounded-lg tabular-nums ${n > 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-red-500/15 text-red-300'}`}>{texto}</span>)}
              </div>
            )}
            {feedback.nota && <p className="text-white leading-relaxed mb-4">{tr(feedback.nota)}</p>}
            <button type="button" onClick={seguir} className={`${oro} relative overflow-hidden`}>
              {/* La barra dice cuánto falta para seguir sola */}
              {espera !== null && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-full bg-black/15 origin-left" style={{ animation: `spicy-espera ${espera}ms linear` }} />}
              <span className="relative">{tr({ es: 'Seguir →', en: 'Continue →', ca: 'Continuar →' })}</span>
            </button>
            <style>{'@keyframes spicy-espera{from{transform:scaleX(0)}to{transform:scaleX(1)}}'}</style>
          </div>
        ) : evento ? (
          <>
            {novedades.length > 0 && (
              <div className="mb-3 space-y-1.5">
                {novedades.map((l, i) => l.tipo === 'autopsia' ? (
                  <button key={i} type="button" onClick={() => abrir('historia')} className="block w-full text-left text-sm font-bold text-amber-200 underline underline-offset-2">💡 {tr({ es: 'Lección', en: 'Lesson', ca: 'Lliçó' })}: {tr(l.autopsia.titulo)}</button>
                ) : (
                  <p key={i} className={`text-[13px] leading-snug ${l.tipo === 'malo' ? 'text-red-300' : l.tipo === 'bueno' ? 'text-emerald-300' : 'text-white/65'}`}>{tr(l.texto)}</p>
                ))}
              </div>
            )}
            <div className="rounded-2xl border-2 border-[#EDAE49]/50 p-4" style={{ background: SURF }}>
              <p className={`text-white mb-3 ${enunciado.length > 200 ? 'text-[15px] leading-snug' : 'leading-relaxed'}`}>{enunciado}</p>
              {evento.senales?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {evento.senales.map(s => (
                    <span key={s} className="text-[11px] font-semibold bg-white/5 border border-white/10 text-white/65 px-2 py-0.5 rounded-full">{SENALES[s]?.emoji} {tr(SENALES[s]?.label ?? {})}</span>
                  ))}
                </div>
              )}
              {/* Deslizador de reparto (p. ej. la paga) */}
              {evento.slider && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-white/60 mb-1"><span>{tr(evento.slider.izq)}</span><span>{tr(evento.slider.der)}</span></div>
                  <input type="range" min="0" max="100" value={Math.round(sliderVal * 100)} aria-label={tr(evento.slider.etiqueta)}
                    onChange={e => setSliderVal(Number(e.target.value) / 100)} className="w-full accent-[#EDAE49]" />
                  <p className="text-center text-amber-300 font-bold text-sm mt-1">{tr(evento.slider.etiqueta)}: {Math.round(sliderVal * 100)}%</p>
                </div>
              )}
              {accionNota && !panel && <p role="status" className="text-red-300 text-sm leading-snug mb-3">{tr(accionNota)}</p>}
              <div className="space-y-2">
                {evento.opciones.map(op => <button type="button" key={op.id} onClick={() => elegir(op)} className={opcion}>{tr(interpolar(p, evento, op.texto))}</button>)}
              </div>
            </div>
            {enRojo(p) && (
              <button type="button" onClick={() => abrir('vida')} className="mt-3 text-sm text-red-300 underline underline-offset-2">
                {tr({ es: 'Estás en números rojos: gasta menos o gana más', en: 'You are in the red: spend less or earn more', ca: 'Estàs en números vermells: gasta menys o guanya més' })}
              </button>
            )}
          </>
        ) : (
          <p className="text-center text-white/60 font-semibold">{tr({ es: 'Pasa el tiempo…', en: 'Time goes by…', ca: 'Passa el temps…' })}</p>
        )}
      </div>

      {!finPendiente && (
        <nav aria-label={tr({ es: 'Tu vida', en: 'Your life', ca: 'La teva vida' })} className="sticky bottom-0 -mx-4 grid grid-cols-3 border-t border-white/10 bg-[#0b1020] pb-[env(safe-area-inset-bottom)]">
          {[['dinero', Moneda, { es: 'Mi dinero', en: 'My money', ca: 'Els meus diners' }],
            ['vida', Familia, { es: 'Mi vida', en: 'My life', ca: 'La meva vida' }],
            ['historia', Lista, { es: 'Historia', en: 'Story', ca: 'Història' }]].map(([id, Icono, nombre]) => (
            <button key={id} type="button" onClick={() => abrir(id)} className="flex flex-col items-center gap-0.5 py-2 text-xs font-bold text-white/70 hover:text-white">
              <Icono className="w-5 h-5" />{tr(nombre)}
            </button>
          ))}
        </nav>
      )}

      {panel && <PanelSpicy panel={panel} partida={p} historia={vista.logs} nota={accionNota} onAccion={ejecutarAccion} onCerrar={cerrarPanel} />}
    </PantallaPartida>
  )
}
