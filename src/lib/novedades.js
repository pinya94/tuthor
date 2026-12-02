// Correos de novedades de Tuthor (actualizaciones, petición de opiniones…).
//
// Solo entra quien lo ACEPTA en su perfil: es la condición legal para enviar
// comunicaciones por correo (LSSI art. 21 y RGPD), y por eso el interruptor
// empieza apagado. La preferencia vive en users/{uid} (`newsletter` +
// `newsletterAt`, la fecha en que se activó o desactivó, que sirve de prueba
// del consentimiento).
//
// La lista no se guarda en ningún sitio aparte: el panel de administración la
// genera en el momento desde Firestore, cuyas reglas ya solo dejan leer
// users/* a su dueño y a los administradores, y la descarga como CSV.
import { db } from './firebase'
import { idiomaDeRuta } from './idiomaUsuario'
import { doc, getDoc, setDoc, getDocs, addDoc, collection, query, where, serverTimestamp } from 'firebase/firestore'

export async function getNovedades(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() && snap.data().newsletter === true
}

export async function setNovedades(uid, valor) {
  await setDoc(doc(db, 'users', uid), { newsletter: !!valor, newsletterAt: serverTimestamp(), idioma: idiomaDeRuta() }, { merge: true })
}

// Sin cuenta (2-dic-2026): se deja el correo en la tarjeta «¿Te avisamos?».
// Va a suscripcionesNovedades, que solo admite altas (las reglas validan el
// correo) y solo lee el admin. Pulsar el botón, con el texto que explica
// qué se manda y cómo darse de baja, es el consentimiento.
export const correoValido = e => /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i.test(String(e ?? '').trim())
export async function suscribirCorreo(email, origen = '') {
  const e = String(email).trim().toLowerCase()
  if (!correoValido(e)) throw new Error('correo')
  await addDoc(collection(db, 'suscripcionesNovedades'), { email: e, idioma: idiomaDeRuta(), origen: String(origen).slice(0, 60), at: serverTimestamp() })
}

const fecha = ts => (ts?.toDate ? ts.toDate().toISOString().slice(0, 10) : '')

// Suscritos con correo (solo administradores: lo imponen las reglas).
export async function listarSuscritos() {
  const [snap, sueltos] = await Promise.all([
    getDocs(query(collection(db, 'users'), where('newsletter', '==', true))),
    getDocs(collection(db, 'suscripcionesNovedades')).catch(() => ({ docs: [] })),
  ])
  const conCuenta = snap.docs
    .map(d => d.data())
    .filter(u => u.email)
    .map(u => ({ nombre: u.name ?? '', email: u.email, alta: fecha(u.createdAt), suscrito: fecha(u.newsletterAt), ultimoAcceso: fecha(u.lastLogin), idioma: u.idioma ?? '', tipo: u.teacherProfile ? 'profe' : 'alumno/familia' }))
  // Los de sin cuenta, sin repetir correos que ya estén (con cuenta o dos veces)
  const vistos = new Set(conCuenta.map(u => u.email.toLowerCase()))
  const sinCuenta = []
  for (const d of sueltos.docs) {
    const s = d.data(); const e = String(s.email ?? '').toLowerCase()
    if (!e || vistos.has(e)) continue
    vistos.add(e)
    sinCuenta.push({ nombre: '', email: e, alta: '', suscrito: fecha(s.at), ultimoAcceso: '', idioma: s.idioma ?? '', tipo: 'sin cuenta' })
  }
  return [...conCuenta, ...sinCuenta].sort((a, b) => a.email.localeCompare(b.email))
}

// CSV con BOM (Excel lo abre con tildes bien) y comillas escapadas.
export function aCsv(filas) {
  // tipo: para mandar a los profes un correo distinto (sale de teacherProfile)
  const cols = ['nombre', 'email', 'tipo', 'idioma', 'alta', 'suscrito', 'ultimoAcceso']
  const celda = v => `"${String(v ?? '').replace(/"/g, '""')}"`
  return '﻿' + [cols.join(','), ...filas.map(f => cols.map(c => celda(f[c])).join(','))].join('\r\n')
}
