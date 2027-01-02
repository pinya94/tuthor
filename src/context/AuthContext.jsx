import { createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  onAuthStateChanged, signInWithPopup, signOut, signInWithCustomToken, getAdditionalUserInfo,
  linkWithPopup, signInWithCredential, GoogleAuthProvider, updateProfile,
} from 'firebase/auth'
import { auth, googleProvider } from '../lib/firebase'
import { upsertUserProfile } from '../lib/activity'
import { trackEvent } from '../lib/analytics'
import { applyPendingReferral } from '../lib/referral'
import { datosQueFaltan } from '../lib/datosGoogle'
import { errorGoogle } from '../lib/authErrors'
import { apuntarAlta, apuntarGoogle, escribirSitios } from '../lib/pruebaRegistro'

// Nombre y foto de Google para quien se registró jugando como invitado
async function completarConGoogle(u) {
  const faltan = datosQueFaltan(u)
  if (faltan) await updateProfile(u, faltan).catch(() => {})
}

const AuthContext = createContext({ user: undefined, logout: () => {} })

// Solo hay dos formas de entrar:
//   · Google — el adulto. Trae email real, necesario para la factura de Stripe
//     y para recuperar la cuenta.
//   · Código de hijo — entra en la misma cuenta, en modo restringido.
// No hay email+contraseña ni usuario+contraseña: una credencial más que
// recordar, que recuperar y que acaba compartida con el crío.
//
// authErrorKey() vive en src/lib/authErrors.js

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined) // undefined = cargando
  // true = sesión abierta con el código del hijo. Padre e hijo comparten uid,
  // así que esto es lo ÚNICO que los distingue. Sale del claim childMode que
  // pone api/child-login.js dentro del token, no de nada que el cliente pueda
  // inventarse: firestore.rules lee ese mismo claim.
  const [childMode, setChildMode] = useState(false)
  const lastUpsertedUid = useRef(null)
  // Sesión ANÓNIMA de Firebase: solo existe para que un invitado salga en el
  // ranking general con su apodo (lib/ranking.js → sumarComoInvitado). Para
  // el resto de la web sigue siendo «sin cuenta»: user = null.
  const [invitadoUid, setInvitadoUid] = useState(null)
  const sinVincular = useRef(false) // vincular al invitado ya ha fallado una vez

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) escribirSitios()
      if (u?.isAnonymous) { setInvitadoUid(u.uid); setUser(null); setChildMode(false); return }
      setInvitadoUid(null)
      setUser(u)

      let isChild = false
      if (u) {
        // Si la lectura del token falla, se asume modo niño: el fallo seguro
        // aquí es restringir de más, nunca abrir los ajustes o la facturación
        // por un error de red.
        try {
          const result = await u.getIdTokenResult()
          isChild = result.claims.childMode === true
        } catch { isChild = true }
      }
      setChildMode(isChild)

      // El upsert se salta en modo niño a propósito: una sesión de custom
      // token no lleva email/displayName/photoURL, y reescribir el perfil con
      // huecos pisaría los datos del padre.
      if (u && !isChild && u.uid !== lastUpsertedUid.current) {
        lastUpsertedUid.current = u.uid
        await completarConGoogle(u) // cuentas vinculadas antes del 14-dic-2026, sin nombre
        await upsertUserProfile(u)
      }
    })
    return unsub
  }, [])

  // Devuelve { nueva }: true si la cuenta se acaba de crear.
  async function loginWithGoogle() {
    apuntarGoogle()
    // Quien jugaba como invitado (sesión anónima, para el ranking) y se hace
    // cuenta: se VINCULA Google a esa misma sesión, así conserva el uid y los
    // puntos que ya llevaba en el ranking. Vincular no dispara
    // onAuthStateChanged, así que el estado se actualiza a mano. Si esa cuenta
    // de Google ya existía, se entra en ella (los puntos de invitado se pierden).
    const actual = auth.currentUser
    if (actual?.isAnonymous && !sinVincular.current) {
      try {
        await linkWithPopup(actual, googleProvider)
      } catch (e) {
        if (e?.code === 'auth/credential-already-in-use') {
          const credencial = GoogleAuthProvider.credentialFromError(e)
          if (credencial) { await signInWithCredential(auth, credencial); return { nueva: false } }
        }
        // Aquí no se abre otra ventana: sin un toque por medio, el navegador la
        // bloquea, y a quien había pulsado «Cancelar» le salía «permite las
        // ventanas emergentes». Si lo que falla es vincular (p. ej. la sesión
        // de invitado ya no existe), el siguiente intento entra sin vincular.
        sinVincular.current = !!errorGoogle(e) && !['auth/popup-blocked', 'auth/network-request-failed'].includes(e?.code)
        throw e
      }
      // Fuera del try: con la cuenta ya creada, un fallo de red al completar el
      // perfil no puede contarse como que no ha podido entrar
      await auth.currentUser.reload().catch(() => {})
      const u = auth.currentUser
      await completarConGoogle(u)
      setInvitadoUid(null); setChildMode(false); setUser(u)
      lastUpsertedUid.current = u.uid
      await upsertUserProfile(u).catch(() => {})
      trackEvent('sign_up', { method: 'google', desde: 'invitado' })
      apuntarAlta()
      applyPendingReferral()
      return { nueva: true }
    }
    const cred = await signInWithPopup(auth, googleProvider)
    // isNewUser viene de Firebase, no de nada que se pueda falsear desde
    // aquí: es la señal correcta para "sign_up" (cuenta creada de verdad),
    // no "cualquier inicio de sesión" — si no, cada vuelta contaría como
    // un registro nuevo.
    const nueva = !!getAdditionalUserInfo(cred)?.isNewUser
    if (nueva) {
      trackEvent('sign_up', { method: 'google' })
      apuntarAlta()
      applyPendingReferral()
    }
    return { nueva }
  }

  // ── Entrada del hijo con el código del padre ───────────────────────────────
  // El niño no tiene email ni contraseña: escribe el código y entra en la
  // cuenta del padre en modo restringido. El token lo mintea el servidor
  // (api/child-login.js) con el claim childMode; aquí solo se canjea.
  async function loginWithChildCode(code) {
    let res
    try {
      res = await fetch('/api/child-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
    } catch {
      const err = new Error('network'); err.code = 'auth/network-request-failed'; throw err
    }

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      const err = new Error(body.error ?? 'unknown')
      err.code = body.error ?? 'unknown'
      throw err
    }

    const { token } = await res.json()
    await signInWithCustomToken(auth, token)
  }

  async function logout() {
    await signOut(auth)
  }

  return (
    <AuthContext.Provider value={{
      user, childMode, logout, invitadoUid,
      loginWithGoogle, loginWithChildCode,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
