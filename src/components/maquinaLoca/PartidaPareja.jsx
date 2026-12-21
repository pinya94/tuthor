// La Máquina Loca en pareja: uno ve el dibujo, el otro el manual. Los dos
// móviles sacan lo mismo del código (lib/maquinaLoca genPareja), sin
// servidor. Al acertar, la máquina enseña un número; quien tiene el manual
// lo teclea y pasa de página. Así se tienen que hablar también para avanzar.
import { useState, useEffect, useRef } from 'react'
import { useLang } from '../../context/LangContext'
import Maquina from './Maquina'
import { genPareja, estado, MAQUINAS_PAREJA, nivelDeCodigo, idiomaDeCodigo } from '../../lib/maquinaLoca'
import { frasesPareja, IDIOMA_UI, NOMBRE_IDIOMA } from '../../lib/maquinaLocaIdiomas'

// Lo que se dicen sale en el idioma que se aprende (va en el código).
const frasesDe = (pagina, rol, idioma) => frasesPareja(idioma, pagina.maquina.escena ?? 'maquina')[rol]

const NIVEL_TXT = { facil: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' }, medio: { es: 'Medio', en: 'Medium', ca: 'Mitjà' }, dificil: { es: 'Difícil', en: 'Hard', ca: 'Difícil' } }

function useCronometro(parado) {
  const [seg, setSeg] = useState(0)
  useEffect(() => {
    if (parado) return
    const id = setInterval(() => setSeg(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [parado])
  return seg
}

function Frases({ lista, idioma }) {
  const { tr } = useLang()
  return (
    <div className="mt-3">
      <p className="text-white/35 text-[11px] uppercase tracking-widest mb-1.5">{tr({ es: 'Podéis decir…', en: 'You can say…', ca: 'Podeu dir…' })}</p>
      <div className="flex flex-wrap gap-1.5" lang={idioma}>
        {lista.map(f => <span key={f} className="text-xs text-white/70 bg-white/[0.06] border border-white/10 rounded-full px-2.5 py-1">{f}</span>)}
      </div>
    </div>
  )
}

export default function PartidaPareja({ codigo, rol, onFin, onSalir }) {
  const { tr } = useLang()
  const nivel = nivelDeCodigo(codigo)
  const idioma = idiomaDeCodigo(codigo)
  const ui = IDIOMA_UI(idioma)
  const nombre = tr(NOMBRE_IDIOMA[idioma])
  const [k, setK] = useState(1)
  const [fallos, setFallos] = useState(0)
  const [acabada, setAcabada] = useState(false)
  const seg = useCronometro(acabada)
  const pagina = genPareja(codigo, k)
  const segRef = useRef(0)
  useEffect(() => { segRef.current = seg }, [seg])

  const avanza = () => {
    if (k >= MAQUINAS_PAREJA) { setAcabada(true); onFin({ maquinas: MAQUINAS_PAREJA, segundos: segRef.current, fallos }); return }
    setK(k + 1)
  }

  return (
    <div className="w-full max-w-[440px]">
      <div className="flex items-center justify-between gap-2 mb-2">
        <button onClick={onSalir} className="text-white/40 hover:text-white/70 text-sm">{tr({ es: '← Salir', en: '← Exit', ca: '← Sortir' })}</button>
        <span className="text-white/50 text-xs font-mono">{codigo} · {tr(NIVEL_TXT[nivel])}</span>
        <span className="text-white font-bold tabular-nums text-sm">⏱️ {Math.floor(seg / 60)}:{String(seg % 60).padStart(2, '0')}</span>
      </div>
      <div className={`rounded-2xl px-4 py-2.5 mb-3 flex items-center gap-3 ${rol === 'maquina' ? 'bg-sky-500/15 border border-sky-400/40' : 'bg-amber-500/15 border border-amber-400/40'}`}>
        <span className="text-3xl">{rol === 'maquina' ? '👁️' : '📖'}</span>
        <div className="min-w-0">
          <p className="text-white font-black leading-tight" lang={idioma}>{rol === 'maquina' ? ui.veoMaquina : ui.tengoManual}</p>
          <p className="text-white/60 text-xs leading-snug">
            {rol === 'maquina'
              ? tr({ es: `Tu compañero tiene el manual y no ve la máquina. Cuéntale en ${nombre} lo que ves y haz lo que te diga.`, en: `Your partner has the manual and can’t see the picture. Tell them in ${nombre} what you see and do what they say.`, ca: `El teu company té el manual i no veu el dibuix. Explica-li en ${nombre} el que veus i fes el que et digui.` })
              : tr({ es: `Tu compañero ve un dibujo que tú no ves. Pregúntale en ${nombre} y dile qué tiene que hacer.`, en: `Your partner sees a picture you can’t see. Ask them questions in ${nombre} and tell them what to do.`, ca: `El teu company veu un dibuix que tu no veus. Pregunta-li en ${nombre} i digues-li què ha de fer.` })}
          </p>
        </div>
      </div>
      <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-2">{tr({ es: 'Máquina', en: 'Machine', ca: 'Màquina' })} {k}/{MAQUINAS_PAREJA}</p>
      {rol === 'maquina'
        ? <LadoMaquina key={k} pagina={pagina} idioma={idioma} onFallo={() => setFallos(f => f + 1)} onSigue={avanza} />
        : <LadoManual key={k} pagina={pagina} idioma={idioma} onSigue={avanza} />}
    </div>
  )
}

function LadoMaquina({ pagina, idioma, onFallo, onSigue }) {
  const { tr } = useLang()
  const ui = IDIOMA_UI(idioma)
  const palanca0 = pagina.maquina.piezas.find(p => p.tipo === 'palanca')?.pos
  const [hechas, setHechas] = useState([])
  const [palanca, setPalanca] = useState(palanca0)
  const [giros, setGiros] = useState(0)
  const [aviso, setAviso] = useState(null)
  const [hecha, setHecha] = useState(false)
  const accion = a => {
    if (hecha) return
    if (a.act === 'pull') setPalanca(p => (p === 'up' ? 'down' : 'up'))
    if (a.act === 'turn') setGiros(g => g + 1)
    const nuevas = [...hechas, a]
    const e = estado(pagina.pasos, nuevas)
    if (e === 'mal') {
      // Vuelve a como estaba: se empieza esta máquina de nuevo
      onFallo(); setAviso('mal'); setHechas([]); setPalanca(palanca0); setGiros(0)
    } else { setHechas(nuevas); setAviso(null); if (e === 'bien') setHecha(true) }
  }
  return (
    <>
      <div className="max-w-[340px] mx-auto">
        <Maquina maquina={pagina.maquina} estado={{ palanca, giros }} onAccion={accion} disabled={hecha} />
      </div>
      {hecha ? (
        <div className="mt-3 rounded-2xl bg-green-500/15 border border-green-400/40 p-4 text-center">
          <p className="text-green-300 font-black" lang={idioma}>{ui.arreglada}</p>
          <p className="text-white font-black text-5xl tracking-widest my-1" lang="en">{pagina.clave}</p>
          <button onClick={onSigue} className="mt-2 w-full py-3 rounded-xl bg-[#EDAE49] text-black font-black">{tr({ es: 'Siguiente máquina →', en: 'Next machine →', ca: 'Següent màquina →' })}</button>
        </div>
      ) : (
        <p className={`text-center text-sm mt-2 min-h-5 ${aviso === 'mal' ? 'text-red-400 font-bold' : 'text-white/40'}`}>
          {aviso === 'mal' ? tr({ es: '¡BZZZ! Eso no era. La máquina vuelve a empezar.', en: 'BZZZ! That was wrong. The machine starts again.', ca: 'BZZZ! Això no era. La màquina torna a començar.' }) : tr({ es: 'Toca solo lo que te diga tu compañero', en: 'Only touch what your partner tells you', ca: 'Toca només el que et digui el teu company' })}
        </p>
      )}
      <Frases lista={frasesDe(pagina, 'maquina', idioma)} idioma={idioma} />
    </>
  )
}

function LadoManual({ pagina, idioma, onSigue }) {
  const { tr } = useLang()
  const ui = IDIOMA_UI(idioma)
  const [clave, setClave] = useState('')
  const [mal, setMal] = useState(false)
  const prueba = v => {
    const c = v.replace(/\D/g, '').slice(0, 2)
    setClave(c); setMal(false)
    if (c.length === 2) { if (c === pagina.clave) onSigue(); else setMal(true) }
  }
  return (
    <>
      <div className="rounded-2xl bg-[#f5efe0] text-[#2b2116] p-4 shadow-xl" lang={idioma}>
        <p className="text-[11px] font-black uppercase tracking-widest text-[#8a6d3b] mb-2">{pagina.orden ? ui.instrucciones : ui.manual}</p>
        {pagina.orden && (
          // Calle y libros: la orden entera, para leérsela al compañero
          <>
            <p className="font-black text-[15px] mb-1.5">{ui.leeLe}</p>
            <p className="text-[16px] leading-snug pl-3 border-l-4 border-[#d9cbaa]">{pagina.orden.texto}</p>
          </>
        )}
        {pagina.reglas?.map((r, i) => (
          <div key={i} className={i ? 'mt-3 pt-3 border-t border-[#d9cbaa]' : ''}>
            <p className="font-black text-[15px] mb-1.5">{pagina.reglas.length > 1 ? `${ui.paso} ${i + 1}. ` : ''}{ui.pregunta}: “{r.pregunta}”</p>
            <ul className="space-y-1.5">
              {r.ramas.map(x => <li key={x.texto} className="text-[15px] leading-snug pl-3 border-l-4 border-[#d9cbaa]">{x.texto}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-2xl bg-white/5 border border-white/10 p-3">
        <label className="block text-white/60 text-sm mb-1.5">{tr({ es: 'Cuando la arregle, te dirá un número. Escríbelo:', en: 'When it’s fixed, they’ll read you a number. Type it:', ca: 'Quan l’arregli, et dirà un número. Escriu-lo:' })}</label>
        <input inputMode="numeric" value={clave} onChange={e => prueba(e.target.value)} placeholder="00"
          className={`w-full text-center text-3xl font-black tracking-[0.5em] rounded-xl bg-black/30 border py-2 text-white outline-none ${mal ? 'border-red-400' : 'border-white/15 focus:border-amber-300'}`} />
        {mal && <p className="text-red-400 text-sm text-center mt-1">{tr({ es: 'Ese número no es. Pregúntale otra vez.', en: 'That’s not the number. Ask again.', ca: 'Aquest número no és. Torna-li a preguntar.' })}</p>}
      </div>
      <Frases lista={frasesDe(pagina, 'manual', idioma)} idioma={idioma} />
    </>
  )
}
