// La hoja que sube desde abajo en Spicy, con todo lo que no es la decisión:
//   dinero    cuentas del mes, cartera, invertir, vender y aportación automática
//   vida      trabajo, nivel de gasto y vivienda
//   historia  lo que ha pasado, de lo último a lo primero
// Mientras está abierta el tiempo no corre (lo decide la página).
import { useEffect, useRef, useState } from 'react'
import { useLang } from '../../context/LangContext'
import { resumenMes } from '../../lib/spicyResumen'
import {
  patrimonio, patrimonioReal, fmt, escala, SENALES,
  MODOS_VIDA, CLASES_INVERSION, cambiarModoVida, invertir, venderActivo, buscarEmpleo, pedirAumento,
  configurarDCA, desactivarDCA, VIVIENDA_TIERS, cambiarViviendaTier, rentaMensualActivo,
  precioSegundaVivienda, comprarSegundaVivienda, usarSegundaVivienda, venderSegundaVivienda, donarSegundaVivienda,
  precioViviendaPropia, comprarViviendaPropia, venderViviendaPropia,
} from '../../lib/spicyEngine'

const MESES = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
  ca: ['gen', 'feb', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'des'],
}
const ICONO = { casa: '🏠', casa2: '🏡', fondo: '📈', acciones: '📊', cripto: '💰', coleccion: '🃏', deposito: '🏦', negocio: '🏪', turbio: '🕶️' }
const CON_MERCADO = ['fondo', 'acciones', 'cripto', 'coleccion', 'deposito', 'turbio']

const Fila = ({ nombre, valor, clase = 'text-white' }) => (
  <div className="flex justify-between gap-3 py-1.5 text-sm">
    <span className="text-white/60">{nombre}</span><span className={`font-bold tabular-nums whitespace-nowrap ${clase}`}>{valor}</span>
  </div>
)
const Titulo = ({ children }) => <p className="text-white/45 text-xs font-bold mt-4 mb-1">{children}</p>

export default function PanelSpicy({ panel, partida: p, historia, nota, onAccion, onCerrar }) {
  const { lang, tr } = useLang()
  const [accion, setAccion] = useState(null)
  const [dcaClase, setDcaClase] = useState('fondo')
  const caja = useRef(null)
  useEffect(() => {
    const antes = document.activeElement
    caja.current?.focus({ preventScroll: true })
    const k = e => { if (e.key === 'Escape') onCerrar() }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); antes?.focus?.({ preventScroll: true }) }
  }, [onCerrar])
  // Al hacer algo se ve qué ha pasado, que sale arriba.
  useEffect(() => { if (nota && caja.current) caja.current.scrollTop = 0 }, [nota])

  const ejecutarAccion = fn => { setAccion(null); onAccion(fn) }
  const mes = tr({ es: 'mes', en: 'mo', ca: 'mes' })
  const r = resumenMes(p)
  const activosVivos = r.vivos
  const vendibles = activosVivos.filter(a => CON_MERCADO.includes(a.tipo))
  const sabe = p.flags.includes('sabe-invertir')
  const retirado = p.flags.includes('jubilado') || p.flags.includes('prejubilado')
  const trabajando = p.ingresos > 0 && !p.estudios && !retirado
  const GASTO = {
    alquiler: tr({ es: 'Alquiler', en: 'Rent', ca: 'Lloguer' }),
    hipoteca: tr({ es: 'Hipoteca', en: 'Mortgage', ca: 'Hipoteca' }),
    ayuda: tr({ es: 'Ayuda en casa', en: 'Help at home', ca: 'Ajuda a casa' }),
    vida: tr({ es: 'Nivel de vida', en: 'Lifestyle', ca: 'Nivell de vida' }),
    hijos: tr({ es: 'Hijos', en: 'Kids', ca: 'Fills' }),
    prestamos: tr({ es: 'Préstamos', en: 'Loans', ca: 'Préstecs' }),
  }
  const boton = (id, emoji, texto, hacer) => (
    <button type="button" aria-expanded={hacer ? undefined : accion === id}
      onClick={() => (hacer ? ejecutarAccion(hacer) : setAccion(accion === id ? null : id))}
      className={`w-full flex items-center gap-2.5 text-left text-sm font-bold px-3.5 py-3 rounded-xl border transition-colors ${accion === id ? 'bg-amber-500/20 border-amber-500/50 text-amber-200' : 'bg-white/[0.06] border-white/10 text-white hover:bg-white/10'}`}>
      <span aria-hidden="true">{emoji}</span><span className="flex-1">{texto}</span>{!hacer && <span className="text-white/40 text-xs" aria-hidden="true">{accion === id ? '▲' : '▼'}</span>}
    </button>
  )
  const TITULO = {
    dinero: tr({ es: 'Mi dinero', en: 'My money', ca: 'Els meus diners' }),
    vida: tr({ es: 'Mi vida', en: 'My life', ca: 'La meva vida' }),
    historia: tr({ es: 'Historia', en: 'Story', ca: 'Història' }),
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60" onClick={onCerrar}>
      <div ref={caja} tabIndex={-1} role="dialog" aria-modal="true" aria-label={TITULO[panel]} onClick={e => e.stopPropagation()}
        className="w-full max-w-lg max-h-[calc(82dvh/var(--zoom,1))] overflow-y-auto overscroll-contain rounded-t-3xl border-t border-x border-white/15 bg-[#0f1629] px-4 pb-6 outline-none">
        <div className="sticky top-0 bg-[#0f1629] flex items-center justify-between py-3 z-10">
          <p className="text-white font-black text-lg">{TITULO[panel]}</p>
          <button type="button" onClick={onCerrar} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-bold">{tr({ es: 'Volver', en: 'Back', ca: 'Tornar' })}</button>
        </div>
        {nota && <p role="status" className="rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-100 text-sm leading-relaxed p-3 mb-3">{tr(nota)}</p>}

        {panel === 'dinero' && (
          <>
            <Fila nombre={tr({ es: 'En la cuenta', en: 'In the bank', ca: 'Al compte' })} valor={fmt(p.dinero)} clase={p.dinero < 0 ? 'text-red-300' : 'text-white'} />
            <Fila nombre={tr({ es: 'Patrimonio (todo lo que tienes menos lo que debes)', en: 'Wealth (all you own minus what you owe)', ca: 'Patrimoni (tot el que tens menys el que deus)' })} valor={fmt(patrimonio(p))} clase="text-amber-300" />
            <p className="text-white/45 text-xs">{tr({ es: `Con lo que han subido los precios, compra como ${fmt(Math.round(patrimonioReal(p)))} cuando naciste.`, en: `With prices up, it buys what ${fmt(Math.round(patrimonioReal(p)))} did when you were born.`, ca: `Amb el que han pujat els preus, compra com ${fmt(Math.round(patrimonioReal(p)))} quan vas néixer.` })}</p>

            <Titulo>{tr({ es: 'Cada mes', en: 'Every month', ca: 'Cada mes' })}</Titulo>
            <Fila nombre={tr({ es: 'Ingresos', en: 'Income', ca: 'Ingressos' })} valor={`+${fmt(r.ingresos)}`} clase="text-emerald-300" />
            {r.gastos.map(([id, v]) => <Fila key={id} nombre={GASTO[id]} valor={`-${fmt(v)}`} clase="text-red-300" />)}
            <div className="border-t border-white/10"><Fila nombre={tr({ es: 'Te queda', en: 'Left over', ca: 'Et queda' })} valor={`${r.neto >= 0 ? '+' : ''}${fmt(r.neto)}`} clase={r.neto >= 0 ? 'text-emerald-300' : 'text-red-300'} /></div>
            {p.edad < 18 && p.vivienda === 'familia' && <p className="text-white/45 text-xs">{tr({ es: 'Lo esencial lo cubre tu familia', en: 'Your family covers the essentials', ca: 'Els essencials els cobreix la teva família' })}</p>}

            {(activosVivos.length > 0 || p.hipoteca || p.prestamos?.length > 0) && (
              <>
                <Titulo>{tr({ es: 'Lo que tienes y lo que debes', en: 'What you own and owe', ca: 'El que tens i el que deus' })}</Titulo>
                {activosVivos.map(a => {
                  const cambio = a.invertido > 0 ? Math.round((a.valor / a.invertido - 1) * 100) : 0
                  const renta = rentaMensualActivo(a)
                  return <Fila key={a.id} nombre={`${ICONO[a.tipo] ?? '❓'} ${tr(a.nombre)}`} valor={<>
                    {fmt(a.valor)}
                    {CON_MERCADO.includes(a.tipo) && <span className={`ml-1.5 ${cambio >= 0 ? 'text-emerald-300' : 'text-red-300'}`}>{cambio >= 0 ? '▲' : '▼'}{Math.abs(cambio)}%</span>}
                    {renta > 0 && <span className="ml-1.5 text-emerald-300">+{fmt(renta)}/{mes}</span>}
                  </>} />
                })}
                {p.hipoteca && <Fila nombre={tr({ es: 'Hipoteca pendiente', en: 'Mortgage left', ca: 'Hipoteca pendent' })} valor={`-${fmt(p.hipoteca.pendiente)}`} clase="text-red-300" />}
                {(p.prestamos ?? []).map((pr, i) => <Fila key={i} nombre={tr({ es: 'Préstamo pendiente', en: 'Loan left', ca: 'Préstec pendent' })} valor={`-${fmt(pr.pendiente)}`} clase="text-red-300" />)}
              </>
            )}

            <div className="space-y-2 mt-4">
              {sabe ? (
                <>
                  {boton('invertir', '📈', tr({ es: 'Invertir', en: 'Invest', ca: 'Invertir' }))}
      {accion === 'invertir' && (
        <div className="rounded-xl border border-white/10 p-3 -mt-1 space-y-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <p className="text-white/60 text-sm">{tr({ es: `Dinero disponible: ${fmt(p.dinero)}. Elige clase y cuánto:`, en: `Available cash: ${fmt(p.dinero)}. Pick a class and how much:`, ca: `Diners disponibles: ${fmt(p.dinero)}. Tria classe i quant:` })}</p>
          {Object.entries(CLASES_INVERSION).map(([clase, def]) => (
            <div key={clase} className="flex flex-wrap items-center gap-1.5">
              <span className="text-white/70 text-xs font-semibold w-36">{def.emoji} {tr(def.label)}</span>
              <span className="text-white/25 text-[10px] mr-1">{def.senales.map(s => SENALES[s]?.emoji).join('')}</span>
              {[0.25, 0.5, 0.9].map(f => {
                const importe = Math.floor(p.dinero * f)
                return (
                  <button key={f} disabled={importe < 50}
                    onClick={() => ejecutarAccion(pp => invertir(pp, clase, importe))}
                    className="text-sm font-bold px-3 py-2.5 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                    {Math.round(f * 100)}% ({fmt(importe)})
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
                  {vendibles.length > 0 && boton('vender', '💸', tr({ es: 'Vender', en: 'Sell', ca: 'Vendre' }))}
      {accion === 'vender' && (
        <div className="rounded-xl border border-white/10 p-3 -mt-1 space-y-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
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
                      className="text-sm font-bold px-3 py-2.5 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                      {f === 1 ? tr({ es: 'Todo', en: 'All', ca: 'Tot' }) : `${Math.round(f * 100)}%`} ({fmt(Math.round(a.valor * f * haircut))})
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
                  {boton('dca', '🔁', p.dca ? `${tr({ es: 'Aportación automática', en: 'Automatic contribution', ca: 'Aportació automàtica' })}: ${Math.round(p.dca.pct * 100)}% → ${tr(CLASES_INVERSION[p.dca.clase].label)}` : tr({ es: 'Aportación automática', en: 'Automatic contribution', ca: 'Aportació automàtica' }))}
      {accion === 'dca' && (() => {
        return (
          <div className="rounded-xl border border-white/10 p-3 -mt-1 space-y-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
            {p.dca ? (
              <>
                <p className="text-white/70 text-sm">{tr({ es: `Activo: cada mes, un ${Math.round(p.dca.pct * 100)}% de lo que te sobre va a ${CLASES_INVERSION[p.dca.clase].label.es}.`, en: `Active: every month, ${Math.round(p.dca.pct * 100)}% of what's left over goes into ${CLASES_INVERSION[p.dca.clase].label.en}.`, ca: `Actiu: cada mes, un ${Math.round(p.dca.pct * 100)}% del que et sobri va a ${CLASES_INVERSION[p.dca.clase].label.ca}.` })}</p>
                <button onClick={() => ejecutarAccion(pp => desactivarDCA(pp))}
                  className="text-sm font-bold px-3 py-2.5 rounded-lg bg-white/10 hover:bg-red-500/25 border border-white/10 text-white/70 transition-colors">
                  {tr({ es: 'Desactivar', en: 'Turn off', ca: 'Desactivar' })}
                </button>
              </>
            ) : (
              <>
                <p className="text-white/60 text-sm">{tr({ es: 'Cada mes que te sobre dinero, un % se invertirá solo — sin esperar a tener un dineral para decidir.', en: 'Every month you have money left over, a % will invest itself — no need to wait for a big lump sum to decide.', ca: 'Cada mes que et sobrin diners, un % s\'invertirà sol — sense esperar a tenir un dineral per decidir.' })}</p>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(CLASES_INVERSION).map(([clase, def]) => (
                    <button key={clase} onClick={() => setDcaClase(clase)}
                      className={`text-sm font-bold px-3 py-2.5 rounded border transition-colors ${dcaClase === clase ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/10 border-white/10 text-white/70 hover:text-white'}`}>
                      {def.emoji} {tr(def.label)}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[0.1, 0.25, 0.5].map(pct => (
                    <button key={pct} onClick={() => ejecutarAccion(pp => configurarDCA(pp, dcaClase, pct))}
                      className="text-sm font-bold px-3 py-2.5 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                      {Math.round(pct * 100)}%
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )
      })()}
                </>
              ) : <p className="text-white/45 text-sm">{tr({ es: 'Más adelante podrás invertir desde aquí.', en: 'Later on you will be able to invest from here.', ca: 'Més endavant podràs invertir des d’aquí.' })}</p>}
            </div>
          </>
        )}

        {panel === 'vida' && (
          <div className="space-y-2">
            {p.edad < 16 && <p className="text-white/60 text-sm">{tr({ es: 'De momento decide tu familia. A partir de los 16 podrás cambiar de trabajo, y a los 18, de casa y de nivel de gasto.', en: 'For now your family decides. From 16 you can change jobs, and from 18, your home and spending level.', ca: 'De moment decideix la teva família. A partir dels 16 podràs canviar de feina, i als 18, de casa i de nivell de despesa.' })}</p>}
            {p.edad >= 18 && boton('vida', MODOS_VIDA[p.modoVida].emoji, <>{tr({ es: 'Nivel de gasto', en: 'Spending level', ca: 'Nivell de despesa' })}: {tr(MODOS_VIDA[p.modoVida].label)}</>)}
      {accion === 'vida' && (
        <div className="rounded-xl border border-white/10 p-3 -mt-1 flex flex-wrap gap-1.5" style={{ background: 'rgba(255,255,255,0.03)' }}>
          {Object.entries(MODOS_VIDA).map(([modo, def]) => (
            <button key={modo} disabled={modo === p.modoVida}
              onClick={() => ejecutarAccion(pp => cambiarModoVida(pp, modo))}
              className={`text-sm font-bold px-3 py-2.5 rounded-lg border transition-colors ${modo === p.modoVida ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
              {def.emoji} {tr(def.label)} ({Math.round((def.factor - 1) * 100) >= 0 ? '+' : ''}{Math.round((def.factor - 1) * 100)}%)
            </button>
          ))}
        </div>
      )}
            {p.edad >= 16 && trabajando && boton('empleo', '💼', tr({ es: 'Buscar otro empleo', en: 'Look for another job', ca: 'Buscar una altra feina' }), pp => buscarEmpleo(pp))}
            {p.edad >= 18 && trabajando && boton('aumento', '🙋', tr({ es: 'Pedir un aumento', en: 'Ask for a raise', ca: 'Demanar un augment' }), pp => pedirAumento(pp))}
            {p.vivienda === 'alquiler' && boton('piso', VIVIENDA_TIERS[p.viviendaTier].emoji, <>{tr({ es: 'Cambiar de piso', en: 'Change flat', ca: 'Canviar de pis' })}: {tr(VIVIENDA_TIERS[p.viviendaTier].label)}</>)}
      {accion === 'piso' && (
        <div className="rounded-xl border border-white/10 p-3 -mt-1 flex flex-wrap gap-1.5" style={{ background: 'rgba(255,255,255,0.03)' }}>
          {Object.entries(VIVIENDA_TIERS).map(([tier, def]) => (
            <button key={tier} disabled={tier === p.viviendaTier}
              onClick={() => ejecutarAccion(pp => cambiarViviendaTier(pp, tier))}
              className={`text-sm font-bold px-3 py-2.5 rounded-lg border transition-colors ${tier === p.viviendaTier ? 'bg-amber-500/25 border-amber-500/50 text-amber-300' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
              {def.emoji} {tr(def.label)} ({Math.round((def.factor - 1) * 100) >= 0 ? '+' : ''}{Math.round((def.factor - 1) * 100)}%)
            </button>
          ))}
        </div>
      )}
            {p.edad >= 18 && boton('vivienda', '🏠', p.vivienda === 'propia' ? tr({ es: 'Tu vivienda', en: 'Your home', ca: 'El teu habitatge' }) : tr({ es: 'Comprar vivienda', en: 'Buy a home', ca: 'Comprar habitatge' }))}
      {accion === 'vivienda' && (() => {
        if (p.vivienda === 'propia') {
          const casa = activosVivos.find(a => a.tipo === 'casa')
          const deuda = p.hipoteca?.pendiente ?? 0
          return (
            <div className="rounded-xl border border-white/10 p-3 -mt-1 space-y-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
              {casa && (
                <p className="text-white/70 text-sm">{tr(casa.nombre)}: <span className="text-white font-semibold">{fmt(casa.valor)}</span>{deuda > 0 && <> · {tr({ es: 'hipoteca pendiente', en: 'mortgage left', ca: 'hipoteca pendent' })}: {fmt(deuda)}</>}</p>
              )}
              <button onClick={() => ejecutarAccion(pp => venderViviendaPropia(pp))}
                className="text-sm font-bold px-3 py-2.5 rounded-lg bg-white/10 hover:bg-red-500/25 border border-white/10 text-white/70 transition-colors">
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
          <div className="rounded-xl border border-white/10 p-3 -mt-1 space-y-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
            {!puedeAhora ? (
              <p className="text-white/60 text-sm">{tr({ es: 'Sin ingresos estables, ningún banco te da una hipoteca todavía.', en: 'Without a stable income, no bank will give you a mortgage yet.', ca: 'Sense ingressos estables, cap banc et dona una hipoteca encara.' })}</p>
            ) : (
              <>
                <p className="text-white/60 text-sm">{tr({ es: `Piso de ${fmt(precio)}: entrada de ${fmt(entrada)} y el resto a hipoteca (25 años).`, en: `A ${fmt(precio)} flat: ${fmt(entrada)} down and the rest on a 25-year mortgage.`, ca: `Pis de ${fmt(precio)}: entrada de ${fmt(entrada)} i la resta a hipoteca (25 anys).` })}</p>
                <button disabled={p.dinero < entrada}
                  onClick={() => ejecutarAccion(pp => comprarViviendaPropia(pp))}
                  className="text-sm font-bold px-3 py-2.5 rounded-lg bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                  {tr({ es: `Comprarla (entrada ${fmt(entrada)})`, en: `Buy it (${fmt(entrada)} down)`, ca: `Comprar-lo (entrada ${fmt(entrada)})` })}
                </button>
              </>
            )}
          </div>
        )
      })()}
            {p.edad >= 25 && boton('segunda', '🏡', tr({ es: 'Segunda vivienda', en: 'Second home', ca: 'Segona residència' }))}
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
          <div className="rounded-xl border border-white/10 p-3 -mt-1 space-y-2" style={{ background: 'rgba(255,255,255,0.03)' }}>
            {!casa2 ? (
              <>
                <p className="text-white/60 text-sm">{tr({ es: `Un piso pequeño para invertir o disfrutar: ${fmt(precio)}.`, en: `A small flat to invest or enjoy: ${fmt(precio)}.`, ca: `Un pis petit per invertir o gaudir: ${fmt(precio)}.` })}</p>
                <div className="flex flex-wrap gap-1.5">
                  <button disabled={p.dinero < precio}
                    onClick={() => ejecutarAccion(pp => comprarSegundaVivienda(pp))}
                    className="text-sm font-bold px-3 py-2.5 rounded-lg bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                    {tr({ es: `Al contado (${fmt(precio)})`, en: `Cash (${fmt(precio)})`, ca: `Al comptat (${fmt(precio)})` })}
                  </button>
                  <button disabled={p.dinero < entradaFinanciada || p.ingresos <= 0}
                    onClick={() => ejecutarAccion(pp => comprarSegundaVivienda(pp, true))}
                    className="text-sm font-bold px-3 py-2.5 rounded-lg bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 disabled:opacity-25 transition-colors">
                    {tr({ es: `Con préstamo (entrada ${fmt(entradaFinanciada)})`, en: `On credit (${fmt(entradaFinanciada)} down)`, ca: `Amb préstec (entrada ${fmt(entradaFinanciada)})` })}
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-white/70 text-sm">{tr(casa2.nombre)}: <span className="text-white font-semibold">{fmt(casa2.valor)}</span> · {tr(usoLabel[casa2.uso])}</p>
                {casa2.uso === 'ocupada' ? (
                  <p className="text-white/35 text-[11px]">{tr({ es: 'Okupada: nada que hacer salvo esperar el desalojo.', en: 'Squatted: nothing to do but wait for the eviction.', ca: 'Okupada: no hi ha res a fer fins al desnonament.' })}</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {casa2.uso !== 'vive' && (
                      <button onClick={() => ejecutarAccion(pp => usarSegundaVivienda(pp, 'vive'))}
                        className="text-sm font-bold px-3 py-2.5 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                        {tr({ es: 'Usarla vosotros', en: 'Use it yourselves', ca: 'Usar-la vosaltres' })}
                      </button>
                    )}
                    {casa2.uso !== 'alquiler' && (
                      <button onClick={() => ejecutarAccion(pp => usarSegundaVivienda(pp, 'alquiler'))}
                        className="text-sm font-bold px-3 py-2.5 rounded bg-white/10 hover:bg-amber-500/25 border border-white/10 text-white/70 transition-colors">
                        {tr({ es: 'Alquilarla', en: 'Rent it out', ca: 'Llogar-la' })}
                      </button>
                    )}
                    <button onClick={() => ejecutarAccion(pp => venderSegundaVivienda(pp))}
                      className="text-sm font-bold px-3 py-2.5 rounded bg-white/10 hover:bg-red-500/25 border border-white/10 text-white/70 transition-colors">
                      {tr({ es: 'Venderla', en: 'Sell it', ca: 'Vendre-la' })}
                    </button>
                    {(p.hijos ?? []).length > 0 && (
                      <button onClick={() => ejecutarAccion(pp => donarSegundaVivienda(pp))}
                        className="text-sm font-bold px-3 py-2.5 rounded bg-white/10 hover:bg-emerald-500/25 border border-white/10 text-white/70 transition-colors">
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
          </div>
        )}

        {panel === 'historia' && (
          <div className="space-y-2.5">
            {[...historia].reverse().map((l, i) => l.tipo === 'autopsia' ? (
              <div key={i} className={`rounded-xl border p-3 ${l.autopsia.tipo === 'mala' ? 'border-red-500/25 bg-red-500/10' : l.autopsia.tipo === 'buena' ? 'border-emerald-500/25 bg-emerald-500/10' : 'border-amber-500/25 bg-amber-500/10'}`}>
                <p className="text-white font-bold text-sm mb-1">💡 {tr({ es: 'Lección', en: 'Lesson', ca: 'Lliçó' })} — {tr(l.autopsia.titulo)}</p>
                <p className="text-white/70 text-sm leading-relaxed">{tr(l.autopsia.texto)}</p>
                {l.autopsia.senales?.length > 0 && (
                  <p className="text-white/50 text-xs mt-1.5">
                    {tr({ es: 'Señales que había', en: 'The signals were', ca: 'Els senyals eren' })}: {l.autopsia.senales.map(s => `${SENALES[s]?.emoji ?? ''} ${tr(SENALES[s]?.label ?? {})}`).join(' · ')}
                  </p>
                )}
              </div>
            ) : (
              <div key={i} className="flex gap-2 items-start text-sm">
                <span className="text-white/45 text-xs font-bold tabular-nums shrink-0 mt-0.5 w-14">{l.edad} · {(MESES[lang] ?? MESES.es)[l.mes ?? 0]}</span>
                <p className={`leading-snug ${l.tipo === 'malo' ? 'text-red-300' : l.tipo === 'bueno' ? 'text-emerald-300' : 'text-white/70'}`}>{tr(l.texto)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
