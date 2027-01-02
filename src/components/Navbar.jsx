import { useState, useRef, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { MAIN_CARDS } from '../data/constants'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { useFondo, setFondo } from '../lib/fondo'
import AuthModal from './AuthModal'
import { useConBarraLateral } from './SideNav'
import { IconoMenu, PildoraRegalo } from './IconosMenu'
import { useAvisosClase } from '../context/AvisosClaseContext'

// Cambia el fondo de la app entre liso (por defecto) y el bosque. El icono
// enseña a qué se cambia: un árbol si ahora es liso, un plano si es bosque.
function FondoToggle({ conTexto = false, onPick }) {
  const fondo = useFondo()
  const { tr } = useLang()
  const aBosque = fondo === 'liso'
  const etiqueta = aBosque
    ? tr({ es: 'Fondo de bosque', en: 'Forest background', ca: 'Fons de bosc' })
    : tr({ es: 'Fondo liso', en: 'Plain background', ca: 'Fons llis' })
  const icono = aBosque
    ? <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true"><path d="M12 2.5 6.5 10h3L5 16.5h6V21h2v-4.5h6L14.5 10h3z" /></svg>
    : <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /></svg>
  return (
    <button
      type="button"
      onClick={() => { setFondo(aBosque ? 'bosque' : 'liso'); onPick?.() }}
      title={etiqueta}
      aria-label={etiqueta}
      className={conTexto
        ? 'w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2.5'
        : 'flex items-center justify-center w-8 h-8 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all'}
    >
      {icono}
      {conTexto && <span>{etiqueta}</span>}
    </button>
  )
}

const LANGS = [
  { code: 'es', flag: 'es', label: 'Español' },
  { code: 'en', flag: 'gb', label: 'English' },
  { code: 'ca', flag: 'ad', label: 'Català' },
]

function LangSelector({ lang, switchLang, onPick }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = LANGS.find(l => l.code === lang) || LANGS[0]

  useEffect(() => {
    if (!open) return
    const close = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 text-white/60 hover:text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-all text-sm"
      >
        <img src={`https://flagcdn.com/w40/${current.flag}.png`} alt={current.label} width={20} height={15} className="rounded-sm" />
        <svg className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1.5 bg-[#0d0d1a] border border-white/10 backdrop-blur-md rounded-xl overflow-hidden w-40 shadow-xl z-50">
          {LANGS.map(l => (
            <button
              key={l.code}
              onClick={() => { switchLang(l.code); setOpen(false); onPick?.() }}
              className={`w-full text-left px-3 py-2.5 text-sm flex items-center gap-2.5 transition-colors ${
                l.code === lang ? 'bg-violet-600/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <img src={`https://flagcdn.com/w40/${l.flag}.png`} alt={l.label} width={20} height={15} className="rounded-sm" />
              <span className="font-medium">{l.label}</span>
              {l.code === lang && <span className="ml-auto text-violet-400 text-xs">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [avatarMenu, setAvatarMenu] = useState(false)
  const { user, logout } = useAuth()
  const { lang, t, tr, localPath, switchLang } = useLang()

  const authLoading = user === undefined
  // Con barra lateral (≥1024 px) las secciones ya están ahí: no se repiten arriba
  const conBarra = useConBarraLateral()

  // Tareas sin hacer del alumno y si la cuenta es de profe: en vivo y
  // compartido con la barra lateral (AvisosClaseContext). El profe nunca en
  // modo niño: padre e hijo comparten uid (lo resuelve el contexto).
  const { pendientes: pendingTasks, esProfe: isTeacher } = useAvisosClase()

  // El menú es Juegos · Estudiar · Recursos y un enlace del aula según quién eres:
  //   profe            → Mis clases (su panel)
  //   alumno con cuenta → Mi clase (sus actividades; allí mete cualquier código)
  //   sin cuenta       → Tengo un código (/reto: vale el de un reto o el de una clase)
  // /profesores (la página de venta) no va aquí: la enlaza la landing.
  // `corto`: en móvil y tableta no cabe el nombre entero al lado del logo.
  const aula = isTeacher
    ? { path: '/profesor', icono: 'clases', label: tr({ es: 'Mis clases', en: 'My classes', ca: 'Les meves classes' }), corto: tr({ es: 'Clases', en: 'Classes', ca: 'Classes' }) }
    : user
      ? { path: '/clase', icono: 'mochila', label: tr({ es: 'Mi clase', en: 'My class', ca: 'La meva classe' }), corto: tr({ es: 'Mi clase', en: 'My class', ca: 'Classe' }) }
      : { path: '/reto', icono: 'codigo', label: tr({ es: 'Tengo un código', en: 'I have a code', ca: 'Tinc un codi' }), corto: tr({ es: 'Código', en: 'Code', ca: 'Codi' }) }
  const enAula = location.pathname === localPath(aula.path) || location.pathname.startsWith(localPath(aula.path) + '/')

  const navLabels = {
    estudiar: t('nav.estudiar'),
    juegos: t('nav.juegos'),
  }

  return (
    <>
      <nav data-web className="relative z-50 bg-black/30 border-b border-white/10 backdrop-blur-md">
        <div className="h-16 flex items-center justify-between px-4 lg:px-8">

          {/* Logo → SIEMPRE la home del producto (/), con sesión o sin ella. La landing es solo
              para quien no nos conoce todavía: quien ya está navegando por
              dentro y pulsa el logo quiere volver a la home del producto, no
              que le vuelvan a vender el producto que está usando. */}
          <div className="flex items-center gap-3">
            <Link to={localPath('/')} onClick={() => { setMenuOpen(false) }} className="inline-block shrink-0 text-center hover:opacity-80 transition-opacity">
              <img src="/logo.svg" alt="Tuthor" className="h-7 w-auto" />
            </Link>
            <span className={`hidden ${conBarra ? 'lg:inline' : 'xl:inline'} whitespace-nowrap text-white/45 text-sm font-semibold`}>{tr({ es: 'Aprende jugando', en: 'Learn by playing', ca: 'Aprèn jugant' })}</span>
          </div>

          {/* Nav escritorio */}
          <div className={`hidden sm:flex items-center gap-1 ${conBarra ? 'lg:hidden' : ''}`}>
            {MAIN_CARDS.map(c => {
              const dest = localPath(c.path)
              const isActive = location.pathname === dest || location.pathname.startsWith(dest + '/')
              return (
                <Link
                  key={c.id}
                  to={dest}
                  className={`inline-block text-center px-2.5 lg:px-4 py-2 rounded-full text-sm font-medium transition-all
                    ${isActive ? 'bg-violet-600 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                >
                  {navLabels[c.id] || c.title}
                </Link>
              )
            })}
            {/* Recursos va con Juegos y Estudiar y no dentro de Estudiar: allí
                quedaba un nivel por debajo, que es justo por lo que no se
                encontraba (lo pidió el usuario). Sin sesión también. */}
            <Link to={localPath('/recursos')}
              className={`inline-block text-center px-2.5 lg:px-4 py-2 rounded-full text-sm font-medium transition-all
                ${location.pathname === localPath('/recursos') || location.pathname.startsWith(localPath('/recursos') + '/') ? 'bg-violet-600 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>
              {tr({ es: 'Recursos', en: 'Resources', ca: 'Recursos' })}
            </Link>
            {/* Sin cuenta, la tienda está en la barra lateral y en el ☰: en tableta no hay ninguno de los dos */}
            {user === null && (
              <Link to={localPath('/tienda')} title={tr({ es: 'Tienda: te espera un regalo', en: 'Shop: a gift is waiting for you', ca: 'Botiga: t’espera un regal' })} aria-label={tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })}
                className={`relative hidden md:inline-flex items-center gap-2 px-2.5 lg:px-4 py-2 rounded-full transition-all ${location.pathname === localPath('/tienda') ? 'bg-violet-600' : 'hover:bg-white/10'}`}>
                <IconoMenu id="tienda" className="w-5 h-5" />
                <span className="lg:hidden absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="hidden lg:block"><PildoraRegalo /></span>
              </Link>
            )}
            {/* El enlace del aula, según quién eres (ver `aula`) */}
            <Link to={localPath(aula.path)}
              className={`inline-flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all border border-white/10
                ${enAula ? 'bg-violet-600 text-white border-transparent' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>
              <IconoMenu id={aula.icono} className="w-5 h-5" /> <span className="lg:hidden">{aula.corto}</span><span className="hidden lg:inline">{aula.label}</span>
            </Link>
          </div>

          {/* Auth escritorio + idioma */}
          <div className="hidden sm:flex items-center gap-2">
            <FondoToggle />
            <LangSelector lang={lang} switchLang={switchLang} />
            {!authLoading && !user && (
              <button
                onClick={() => setShowAuth(true)}
                className="flex items-center gap-2 whitespace-nowrap bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all"
              >
                {t('nav.entrar')}
              </button>
            )}
            {!authLoading && user && (
              <div className="relative">
                <button
                  onClick={() => setAvatarMenu(o => !o)}
                  className="flex items-center gap-2 hover:bg-white/10 px-3 py-1.5 rounded-full transition-all"
                >
                  <span className="relative shrink-0">
                    {user.photoURL
                      ? <img src={user.photoURL} alt="" className="w-7 h-7 rounded-full" />
                      : <div className="w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center text-xs font-black text-white">{user.displayName?.[0]?.toUpperCase()}</div>
                    }
                    {pendingTasks > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-[#0d0d1a]" />
                    )}
                  </span>
                  <span className="text-white/80 text-sm font-medium max-w-[100px] truncate">{user.displayName?.split(' ')[0]}</span>
                  <svg className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {avatarMenu && (
                  <div className="absolute right-0 top-full mt-2 bg-[#0d0d1a] border border-white/10 backdrop-blur-md rounded-xl overflow-hidden w-44 shadow-xl z-50">
                    <Link to={localPath('/perfil')} onClick={() => { setAvatarMenu(false) }} className="w-full text-left px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between">
                      <span className="flex items-center gap-3"><IconoMenu id="perfil" /> {t('nav.perfil')}</span>
                      {pendingTasks > 0 && (
                        <span className="bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">{pendingTasks}</span>
                      )}
                    </Link>
                    <Link to={localPath('/tienda')} onClick={() => { setAvatarMenu(false) }} className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors border-t border-white/5">
                      <IconoMenu id="tienda" /> {tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })}
                    </Link>
                    {['pinya1994@gmail.com','consiguetualgogratis@gmail.com','consiguetualgogratis@tuthor.app'].includes(user?.email) && (
                      <Link to={localPath('/admin')} onClick={() => { setAvatarMenu(false) }} className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-amber-400/70 hover:text-amber-300 hover:bg-white/10 transition-colors border-t border-white/5">
                        🛠️ Admin
                      </Link>
                    )}
                    <button onClick={() => { logout(); setAvatarMenu(false) }} className="w-full text-left px-4 py-3 text-sm text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors border-t border-white/5">
                      {t('nav.cerrarSesion')}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Móvil: el acceso del aula siempre a la vista (el «entrad con este
              código» del profe no puede depender de abrir el ☰) + hamburguesa */}
          <div className="sm:hidden flex items-center gap-1">
          <Link to={localPath(aula.path)} onClick={() => setMenuOpen(false)}
            className={`relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-bold border transition-colors
              ${enAula ? 'bg-violet-600 text-white border-transparent' : 'text-white/85 border-white/15 bg-white/[0.06] hover:bg-white/10'}`}>
            <IconoMenu id={aula.icono} className="w-5 h-5" />
            {aula.corto}
            {pendingTasks > 0 && !isTeacher && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">{pendingTasks}</span>
            )}
          </Link>
          <button className="text-white/70 hover:text-white p-2" aria-label={tr({ es: 'Menú', en: 'Menu', ca: 'Menú' })} onClick={() => setMenuOpen(o => !o)}>
            {menuOpen
              ? <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              : <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            }
          </button>
          </div>
        </div>

        {/* Menú móvil */}
        {menuOpen && (
          <div className="sm:hidden border-t border-white/10 bg-black/50 backdrop-blur-md px-4 py-3 flex flex-col gap-1">
            {MAIN_CARDS.map(c => {
              const dest = localPath(c.path)
              return (
                <Link key={c.id} to={dest} onClick={() => { setMenuOpen(false) }}
                  className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${location.pathname === dest || location.pathname.startsWith(dest + '/') ? 'bg-violet-600 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
                  <IconoMenu id={c.id} /> {navLabels[c.id] || c.title}
                </Link>
              )
            })}
            <Link to={localPath('/recursos')} onClick={() => { setMenuOpen(false) }}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${location.pathname === localPath('/recursos') || location.pathname.startsWith(localPath('/recursos') + '/') ? 'bg-violet-600 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
              <IconoMenu id="recursos" /> {tr({ es: 'Recursos', en: 'Resources', ca: 'Recursos' })}
            </Link>
            <Link to={localPath('/top')} onClick={() => { setMenuOpen(false) }}
              className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all text-white/70 hover:text-white hover:bg-white/10">
              <IconoMenu id="ranking" /> {tr({ es: 'Ranking', en: 'Leaderboard', ca: 'Rànquing' })}
            </Link>
            {/* Con cuenta va abajo, junto al perfil */}
            {user === null && (
              <Link to={localPath('/tienda')} onClick={() => { setMenuOpen(false) }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all text-white/70 hover:text-white hover:bg-white/10">
                <IconoMenu id="tienda" /> {tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })} <PildoraRegalo />
              </Link>
            )}
            {/* Igual que en la barra lateral: la puerta de los profes, para quien aún no lo es */}
            {!isTeacher && (
              <Link to={localPath('/profesores')} onClick={() => { setMenuOpen(false) }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all text-white/70 hover:text-white hover:bg-white/10">
                <IconoMenu id="profe" /> {tr({ es: 'Soy profe', en: 'I’m a teacher', ca: 'Soc profe' })}
              </Link>
            )}
            <Link to={localPath(aula.path)} onClick={() => { setMenuOpen(false) }}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${enAula ? 'bg-violet-600 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
              <IconoMenu id={aula.icono} /> {aula.label}
            </Link>
            {/* Como en la barra lateral: el profe va directo a jugar con la clase o a sus exámenes */}
            {isTeacher && [
              { tab: 'retos', icono: 'directo', label: `${tr({ es: 'Jugar con la clase', en: 'Play with the class', ca: 'Jugar amb la classe' })}` },
              { tab: 'examenes', icono: 'examenes', label: `${tr({ es: 'Mis exámenes', en: 'My exams', ca: 'Els meus exàmens' })}` },
            ].map(x => (
              <Link key={x.tab} to={localPath(`/profesor?tab=${x.tab}`)} onClick={() => { setMenuOpen(false) }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all text-white/70 hover:text-white hover:bg-white/10">
                <IconoMenu id={x.icono} /> {x.label}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-2 mt-1">
              <LangSelector lang={lang} switchLang={switchLang} onPick={() => setMenuOpen(false)} />
              <FondoToggle conTexto onPick={() => setMenuOpen(false)} />
              <Link to={localPath('/novedades')} onClick={() => { setMenuOpen(false) }} className="block px-4 py-2 text-xs text-white/40 hover:text-white/70">✨ {tr({ es: 'Novedades', en: 'What’s new', ca: 'Novetats' })}</Link>
              {!authLoading && !user && (
                <button onClick={() => { setShowAuth(true); setMenuOpen(false) }} className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all">
                  <IconoMenu id="perfil" /> {t('nav.entrar')}
                </button>
              )}
              {!authLoading && user && (
                <>
                  <Link to={localPath('/perfil')} onClick={() => { setMenuOpen(false) }} className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all flex items-center justify-between">
                    <span className="flex items-center gap-3"><IconoMenu id="perfil" /> {t('nav.perfil')}</span>
                    {pendingTasks > 0 && (
                      <span className="bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">{pendingTasks}</span>
                    )}
                  </Link>
                  <Link to={localPath('/tienda')} onClick={() => { setMenuOpen(false) }} className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all">
                    <IconoMenu id="tienda" /> {tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })}
                  </Link>
                  {['pinya1994@gmail.com','consiguetualgogratis@gmail.com','consiguetualgogratis@tuthor.app'].includes(user?.email) && (
                    <Link to={localPath('/admin')} onClick={() => { setMenuOpen(false) }} className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-amber-400/70 hover:text-amber-300 hover:bg-white/10 transition-all">
                      🛠️ {t('nav.admin')}
                    </Link>
                  )}
                  <button onClick={() => { logout(); setMenuOpen(false) }} className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/40 hover:text-white/70 transition-all">
                    {t('nav.cerrarSesion')}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {showAuth && <AuthModal sitio="menu" regalo onClose={() => setShowAuth(false)} />}
    </>
  )
}
