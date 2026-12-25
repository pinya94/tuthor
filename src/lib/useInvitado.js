// La sesión anónima de quien juega sin cuenta (lib/ranking.js → sesionInvitado),
// para lo que se le enseña según quién es: su apodo, su caja sorpresa y su
// variante de la invitación.
//   undefined  aún no se sabe (o tiene cuenta)
//   null       no se ha podido abrir: sin red o muy lenta
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { sesionInvitado } from './ranking'

export function useInvitado() {
  const { user, invitadoUid } = useAuth()
  const [sinSesion, setSinSesion] = useState(false)
  useEffect(() => {
    if (user !== null || invitadoUid) return
    const nada = () => setSinSesion(true)
    const t = setTimeout(nada, 4000)
    sesionInvitado().catch(nada)
    return () => clearTimeout(t)
  }, [user, invitadoUid])
  return invitadoUid ?? (sinSesion ? null : undefined)
}
