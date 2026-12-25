// Helper puro de autenticación. Vive fuera de AuthContext.jsx porque un
// fichero que exporta componentes/hooks y además funciones sueltas rompe el
// fast refresh de Vite (react-refresh/only-export-components).

// Traduce los códigos de error de Firebase y de nuestros endpoints a una clave
// estable que la UI sabe pintar en los 3 idiomas (TEXTO_ERROR, abajo).
//
// Solo cubre los dos carriles que existen: Google y código de hijo. Si algún
// día vuelve el email+contraseña, aquí van sus códigos.
export function authErrorKey(err) {
  switch (err?.code) {
    case 'auth/too-many-requests':      return 'too_many'
    case 'auth/network-request-failed': return 'network'

    // Los que devuelve /api/child-login (ver loginWithChildCode)
    case 'not_found':                   return 'bad_code'
    case 'too_many':                    return 'too_many'

    default: return 'unknown'
  }
}

// Al entrar con Google. null = la persona cerró la ventana: no es un fallo y no
// se le enseña ningún error.
export function errorGoogle(err) {
  switch (err?.code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
    case 'auth/user-cancelled':         return null
    case 'auth/popup-blocked':          return 'ventana'
    case 'auth/network-request-failed': return 'network'
    default: return 'google'
  }
}

export const TEXTO_ERROR = {
  google:   { es: 'No se pudo iniciar sesión con Google. Inténtalo de nuevo.', en: 'Could not sign in with Google. Please try again.', ca: 'No s’ha pogut iniciar sessió amb Google. Torna-ho a intentar.' },
  ventana:  { es: 'Tu navegador ha bloqueado la ventana de Google. Permite las ventanas emergentes de esta página y prueba otra vez.', en: 'Your browser blocked the Google window. Allow pop-ups for this page and try again.', ca: 'El teu navegador ha bloquejat la finestra de Google. Permet les finestres emergents d’aquesta pàgina i torna-ho a provar.' },
  bad_code: { es: 'Ese código no es válido. Pídeselo otra vez a tu padre o a tu madre.', en: 'That code isn’t valid. Ask your parent for it again.', ca: 'Aquest codi no és vàlid. Demana’l un altre cop al teu pare o a la teva mare.' },
  too_many: { es: 'Demasiados intentos. Espera unos minutos.', en: 'Too many attempts. Wait a few minutes.', ca: 'Massa intents. Espera uns minuts.' },
  network:  { es: 'Sin conexión. Comprueba tu red.', en: 'No connection. Check your network.', ca: 'Sense connexió. Comprova la teva xarxa.' },
  unknown:  { es: 'Algo ha fallado. Inténtalo de nuevo.', en: 'Something went wrong. Please try again.', ca: 'Alguna cosa ha fallat. Torna-ho a intentar.' },
}
