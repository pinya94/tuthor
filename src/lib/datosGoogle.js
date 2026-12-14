// Al VINCULAR Google a una sesión de invitado (linkWithPopup), Firebase guarda
// el nombre y la foto solo en providerData: user.displayName y user.photoURL se
// quedan vacíos. Devuelve lo que falta por copiar, o null si no falta nada.
export function datosQueFaltan(user) {
  const google = user?.providerData?.find(p => p?.providerId === 'google.com')
  if (!google) return null
  const faltan = {}
  if (!user.displayName && google.displayName) faltan.displayName = google.displayName
  if (!user.photoURL && google.photoURL) faltan.photoURL = google.photoURL
  return Object.keys(faltan).length ? faltan : null
}
