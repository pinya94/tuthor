import { useEffect, useState } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { getTeacherProfile, getTeacherClasses, createClass, hasTeacherAccess } from '../lib/classes'
import { fichasDe } from '../lib/roster'
import RecursosImprimibles from '../components/RecursosImprimibles'
import RecursosInteractivos from '../components/RecursosInteractivos'
import { Pizarra, Bombilla } from '../components/Iconos'
import { Herramientas, Matraz } from '../components/IconosProfesor'
import { ArteAula } from '../components/arte/aula'
import BibliotecaExamenes from '../components/examenes/BibliotecaExamenes'
import RetosPanel from '../components/reto/RetosPanel'
import EstadoValidacionProfe from '../components/EstadoValidacionProfe'
import { Trofeo } from '../components/Iconos'
import PasaloDepartamento from '../components/PasaloDepartamento'
import { esVueltaDeNavidad } from '../lib/fechasClase'
import ClasePreparada from '../components/ClasePreparada'
import { DIAS_SENALADOS, diaQueSeAcerca } from '../data/diasSenalados'

const PESTANAS = [
  { id: 'clases', Icono: Pizarra, fondo: 'bg-teal-500/12', label: { es: 'Mis clases', en: 'My classes', ca: 'Les meves classes' } },
  { id: 'retos', Icono: Trofeo, fondo: 'bg-amber-400/12', label: { es: 'Actividades', en: 'Activities', ca: 'Activitats' } },
  { id: 'examenes', Icono: Bombilla, fondo: 'bg-amber-500/12', label: { es: 'Mis exámenes', en: 'My exams', ca: 'Els meus exàmens' } },
  { id: 'recursos', Icono: Herramientas, fondo: 'bg-red-500/12', label: { es: 'Recursos', en: 'Resources', ca: 'Recursos' } },
]

export default function ProfesorPanel() {
  const { user } = useAuth()
  const { tr, localPath } = useLang()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [classes, setClasses] = useState([])
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')
  const [error, setError] = useState('')
  const [copiedCode, setCopiedCode] = useState('')
  const [waitingPayment, setWaitingPayment] = useState(false)
  const [vuelta] = useState(() => esVueltaDeNavidad())
  const [diaCerca] = useState(() => diaQueSeAcerca())
  const [examenPedido] = useState(() => new URLSearchParams(window.location.search).get('examen'))
  // La pestaña vive en la URL (?tab=): así la barra lateral (SideNav) puede
  // llevar directo a «Jugar con la clase» o «Mis exámenes», también estando
  // ya dentro del panel.
  const [params, setParams] = useSearchParams()
  const tab = PESTANAS.some(p => p.id === params.get('tab')) ? params.get('tab') : 'clases'
  const setTab = id => setParams(prev => { const n = new URLSearchParams(prev); n.set('tab', id); return n }, { replace: true })

  useEffect(() => {
    if (user === undefined) return
    if (!user) { navigate(localPath('/profesores'), { replace: true }); return }
    checkAccess()
  }, [user])

  // Justo después de pagar, el webhook de Stripe puede tardar un par de
  // segundos en activar la cuenta — se reintenta unas cuantas veces antes
  // de mandar a /profesores como si el pago no hubiera funcionado.
  async function checkAccess(attempt = 0) {
    const justPaid = new URLSearchParams(window.location.search).get('pago') === 'ok'
    try {
      const profile = await getTeacherProfile(user.uid)
      if (hasTeacherAccess(profile)) { setWaitingPayment(false); loadClasses(); return }
      if (justPaid && attempt < 5) {
        setWaitingPayment(true)
        setTimeout(() => checkAccess(attempt + 1), 2000)
        return
      }
      navigate(localPath('/profesores'), { replace: true })
    } catch {
      setError(tr({ es: 'No se pudo cargar tu perfil de profesor.', en: 'Could not load your teacher profile.', ca: 'No s\'ha pogut carregar el teu perfil de professor.' }))
      setLoading(false)
    }
  }

  async function loadClasses() {
    setLoading(true)
    try {
      const list = await getTeacherClasses(user.uid)
      setClasses(list)
    } catch {
      setError(tr({ es: 'No se pudieron cargar tus clases.', en: 'Could not load your classes.', ca: 'No s\'han pogut carregar les teves classes.' }))
    }
    setLoading(false)
  }

  async function handleCreate(e) {
    e.preventDefault()
    if (!newName.trim()) return
    setCreating(true)
    setError('')
    try {
      await createClass(user.uid, newName.trim())
      setNewName('')
      await loadClasses()
    } catch {
      setError(tr({ es: 'No se pudo crear la clase. Inténtalo de nuevo.', en: 'Could not create the class. Please try again.', ca: 'No s\'ha pogut crear la classe. Torna-ho a intentar.' }))
    }
    setCreating(false)
  }

  function copyCode(code) {
    navigator.clipboard?.writeText(code).catch(() => {})
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(''), 1500)
  }

  if (user === undefined || loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <p className="text-white/30 text-sm">
          {waitingPayment
            ? tr({ es: 'Confirmando tu pago…', en: 'Confirming your payment…', ca: 'Confirmant el teu pagament…' })
            : tr({ es: 'Cargando…', en: 'Loading…', ca: 'Carregant…' })}
        </p>
      </div>
    )
  }

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Recordatorio de beta: no solo en /profesores — un profesor que ya
          entra a diario a esto sigue metiendo datos reales de sus alumnos, y
          merece seguir sabiendo en qué está mientras dure la prueba. */}
      <div className="flex items-center gap-2.5 mb-5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-2.5">
        <Matraz className="w-5 h-5 shrink-0" />
        <p className="text-amber-300/80 text-[12.5px]">
          {tr({
            es: 'Estás en la beta gratuita: algunas cosas pueden cambiar. Gracias por probarlo.',
            en: 'You\'re on the free beta: some things may change. Thanks for testing it.',
            ca: 'Ets a la beta gratuïta: algunes coses poden canviar. Gràcies per provar-ho.',
          })}
        </p>
      </div>
      <EstadoValidacionProfe user={user} />

      {/* Dos pestañas del mismo peso, no una principal y una barra lateral:
          preparar la clase (recursos) es tanto trabajo del profesor como
          gestionarla, y en una columna de 300px no se podía trabajar. Cada
          una se lleva el ancho entero cuando está activa. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
        {PESTANAS.map(p => (
          <button key={p.id} type="button" onClick={() => setTab(p.id)}
            className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
              tab === p.id
                ? 'border-teal-500/50 bg-[#141b2e] shadow-lg shadow-black/20'
                : 'border-white/[0.08] bg-[#141b2e]/60 hover:border-white/25'
            }`}>
            <span className={`shrink-0 w-11 h-11 rounded-xl ${p.fondo} grid place-items-center`}>
              <p.Icono className="w-6 h-6" />
            </span>
            <span className="min-w-0">
              <span className={`block font-black text-[15px] ${tab === p.id ? 'text-white' : 'text-white/60'}`}>
                {tr(p.label)}
              </span>
              <span className="block text-white/35 text-[11.5px] mt-0.5 truncate">
                {p.id === 'clases'
                  ? `${classes.length} ${tr({ es: 'clase(s)', en: 'class(es)', ca: 'classe(s)' })}`
                  : p.id === 'retos'
                  ? tr({ es: 'En directo o de deberes, sin cuentas', en: 'Live or as homework, no accounts', ca: 'En directe o de deures, sense comptes' })
                  : p.id === 'examenes'
                  ? tr({ es: 'Crea, guarda, asigna y corrige', en: 'Create, save, assign and mark', ca: 'Crea, desa, assigna i corregeix' })
                  : tr({ es: 'Herramientas, imprimibles y actividades', en: 'Tools, printables and activities', ca: 'Eines, imprimibles i activitats' })}
              </span>
            </span>
          </button>
        ))}
      </div>

      {tab === 'retos' ? (
        <RetosPanel uid={user.uid} examenInicial={examenPedido} />
      ) : tab === 'examenes' ? (
        <BibliotecaExamenes uid={user.uid} />
      ) : tab === 'recursos' ? (
        <>
          {/* Los interactivos primero: un profesor los proyecta en la pizarra
              o se los manda a la clase, y no hace falta cuenta para usarlos. */}
          <h2 className="text-white font-black text-lg mb-1">{tr({ es: 'Para usar en clase', en: 'To use in class', ca: 'Per fer servir a classe' })}</h2>
          <p className="text-white/45 text-[13px] mb-3 max-w-xl">
            {tr({
              es: 'Se proyectan en la pizarra o se mandan a los alumnos: escriben el ejercicio y ven la solución paso a paso. No necesitan cuenta.',
              en: 'Project them on the board or send them to your students: they type the exercise and see the solution step by step. No account needed.',
              ca: "Es projecten a la pissarra o s'envien als alumnes: escriuen l'exercici i veuen la solució pas a pas. No cal compte.",
            })}
          </p>
          <div className="mb-8">
            <RecursosInteractivos />
            <Link to={localPath('/recursos')} className="inline-block mt-3 text-white/45 hover:text-white/75 text-sm font-semibold transition-colors">
              {tr({ es: 'Ver todos los recursos →', en: 'See all resources →', ca: 'Veure tots els recursos →' })}
            </Link>
          </div>
          <div className="grid gap-4 mb-8">{DIAS_SENALADOS.map(d => <ClasePreparada key={d.id} dia={d} />)}</div>
          <RecursosImprimibles />
        </>
      ) : (
      <div>
      <h1 className="text-2xl font-black text-white mb-1">{tr({ es: 'Mis clases', en: 'My classes', ca: 'Les meves classes' })}</h1>
      <p className="text-white/50 text-sm mb-6">
        {tr({
          es: 'Crea una clase y comparte el código con tus alumnos para que se vinculen.',
          en: 'Create a class and share the code with your students so they can link it.',
          ca: 'Crea una classe i comparteix el codi amb els teus alumnes perquè s\'hi vinculin.',
        })}
      </p>

      <button type="button" onClick={() => setTab('retos')}
        className="w-full mb-6 flex items-center gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.05] hover:bg-amber-400/[0.1] px-4 py-3 text-left transition-colors">
        <span className="text-2xl" aria-hidden="true">🏆</span>
        <span className="min-w-0">
          <span className="block text-white font-black text-sm">
            {vuelta
              ? tr({ es: 'Para la vuelta: repasa el trimestre en 10 minutos', en: 'Back to school: revise last term in 10 minutes', ca: 'Per a la tornada: repassa el trimestre en 10 minuts' })
              : tr({ es: 'Nuevo · Jugar en directo o mandar para casa', en: 'New · Play live or send for home', ca: 'Nou · Jugar en directe o enviar per a casa' })}
          </span>
          <span className="block text-white/45 text-xs">
            {vuelta
              ? tr({ es: 'Elige un juego de lo que disteis antes de Navidad, proyéctalo y cada uno responde en su móvil. Sin cuentas.', en: 'Pick a game on what you covered before Christmas, project it and everyone answers on their phone. No accounts.', ca: 'Tria un joc del que vau fer abans de Nadal, projecta’l i cadascú respon al mòbil. Sense comptes.' })
              : tr({ es: 'Dentro de cada clase, «＋ Mandar a la clase»: proyectas un juego y cada uno responde en su móvil, o lo mandas para casa. Sin cuentas para ellos.', en: 'Inside each class, “＋ Send to the class”: project a game and everyone answers on their phone, or send it for home. No accounts for them.', ca: 'Dins de cada classe, «＋ Enviar a la classe»: projectes un joc i cadascú respon al mòbil, o l’envies per a casa. Sense comptes per a ells.' })}
          </span>
        </span>
      </button>

      {diaCerca && <ClasePreparada dia={diaCerca} className="mb-6" />}

      <form onSubmit={handleCreate} className="flex gap-2 mb-8">
        <input type="text" required value={newName} onChange={e => setNewName(e.target.value)}
          placeholder={tr({ es: 'Nombre de la clase (ej. 3º ESO A)', en: 'Class name (e.g. Grade 9A)', ca: 'Nom de la classe (ex. 3r ESO A)' })}
          className="flex-1 min-w-0 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-teal-500 transition-colors" />
        <button type="submit" disabled={creating}
          className="px-5 py-3 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-colors shrink-0">
          {creating ? tr({ es: 'Creando…', en: 'Creating…', ca: 'Creant…' }) : tr({ es: '+ Crear clase', en: '+ Create class', ca: '+ Crear classe' })}
        </button>
      </form>
      {error && <p className="text-red-400 text-sm -mt-6 mb-6">{error}</p>}

      {classes.length === 0 ? (
        <p className="text-white/30 text-sm">{tr({ es: 'Todavía no tienes ninguna clase.', en: 'You don\'t have any classes yet.', ca: 'Encara no tens cap classe.' })}</p>
      ) : (
        // Cada clase lleva su dibujo (arte/aula.jsx), con la pizarra y el
        // color propios. La misma tarjeta plana que materias y temas.
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map(c => {
            // También los apuntados solo con el nombre, sin cuenta
            const n = (c.studentIds?.length || 0) + fichasDe(c).length
            return (
              <div key={c.id} className="rounded-2xl bg-[#141b2e] border border-white/[0.08] hover:border-white/20 overflow-hidden transition-colors">
                <Link to={localPath(`/profesor/clase/${c.id}`)} title={c.name}
                  className="group block w-full text-left">
                  <div className="relative w-full aspect-video border-b border-white/[0.06]">
                    <ArteAula alumnos={n} semilla={c.id} className="absolute inset-0 w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                  </div>
                  <div className="px-4 pt-3">
                    <p className="text-white font-black text-base leading-tight truncate">{c.name}</p>
                    <p className="text-white/45 text-xs mt-0.5">{n} {tr(n === 1 ? { es: 'alumno', en: 'student', ca: 'alumne' } : { es: 'alumnos', en: 'students', ca: 'alumnes' })}</p>
                  </div>
                </Link>
                {/* El código aparte: es para compartir, no para entrar, y
                    dentro del botón de la clase sería un botón anidado. */}
                <div className="px-4 pb-3 pt-2.5 flex items-center justify-between gap-2">
                  <span className="text-white/35 text-[11px] font-semibold uppercase tracking-wider">{tr({ es: 'Código', en: 'Code', ca: 'Codi' })}</span>
                  <button onClick={() => copyCode(c.code)}
                    className="font-mono text-[12.5px] font-bold bg-black/30 border border-white/10 hover:border-teal-400/50 rounded-lg px-2.5 py-1 text-teal-300 transition-colors">
                    {copiedCode === c.code ? tr({ es: '¡Copiado!', en: 'Copied!', ca: 'Copiat!' }) : c.code}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
      {classes.length > 0 && <PasaloDepartamento className="mt-8" />}
      </div>
      )}
    </div>
  )
}
