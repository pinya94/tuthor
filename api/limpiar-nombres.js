// Quita los apellidos y fotos que los rankings públicos guardaban antes de
// dic-2026: deja el nombre de pila (o el apodo automático). Solo un administrador (botón en /admin).
// Solo toca nombre y foto: ni puntos ni fechas. Se puede repetir sin problema.
// Si no acaba en una llamada devuelve `sigue`, y el botón llama otra vez.
//
// POST { desde? }  con Authorization: Bearer <token>
import { getDb, getAdminAuth, fail } from './_admin.js'
import { apodoDe, nombreDePila } from '../src/lib/apodoAuto.js'

// La misma lista de correos que isAdmin() en firestore.rules
const ADMINS = ['pinya1994@gmail.com', 'consiguetualgogratis@gmail.com', 'consiguetualgogratis@tuthor.app', 'manel.willx@gmail.com']
const PAGINA = 400
const ES_APODO = /^\d{1,2}-\d{1,2}-\d{2}$/
const corto = (nombre, uid) => (ES_APODO.test(nombre ?? '') ? nombre : nombreDePila(nombre) ?? apodoDe(uid))

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' })
  const cabecera = String(req.headers.authorization ?? '')
  if (!cabecera.startsWith('Bearer ')) return res.status(401).json({ error: 'unauthorized' })
  try {
    let yo
    try { yo = await (await getAdminAuth()).verifyIdToken(cabecera.slice(7)) } catch { return res.status(401).json({ error: 'unauthorized' }) }
    if (!yo.email_verified || !ADMINS.includes(yo.email)) return res.status(403).json({ error: 'forbidden' })

    const db = await getDb()
    const { FieldPath, FieldValue } = await import('firebase-admin/firestore')
    const limite = Date.now() + 7000 // margen: la función gratuita se corta a los 10 s
    let cambiados = 0
    let cursor = typeof req.body?.desde === 'string' ? req.body.desde : null

    if (!cursor) {
      // Rankings antiguos: un documento con la lista entera
      const viejos = await db.collection('_stats').get()
      for (const d of viejos.docs) {
        const top = d.data().top
        if (!d.id.startsWith('leaderboard_') || !Array.isArray(top)) continue
        const limpio = top.map(e => ({ ...e, name: corto(e.name, e.uid ?? e.name ?? ''), photoURL: null }))
        if (JSON.stringify(limpio) === JSON.stringify(top)) continue
        await d.ref.update({ top: limpio })
        cambiados++
      }
    }

    for (;;) {
      let q = db.collectionGroup('entries').orderBy(FieldPath.documentId()).limit(PAGINA)
      if (cursor) q = q.startAfter(db.doc(cursor))
      const s = await q.get()
      const lote = db.batch()
      let n = 0
      for (const d of s.docs) {
        const x = d.data()
        const raiz = d.ref.path.split('/')[0]
        if (raiz === 'leaderboards' && (x.photoURL || x.name !== corto(x.name, d.id))) { lote.update(d.ref, { name: corto(x.name, d.id), photoURL: null }); n++ }
        if (raiz === 'rankings' && 'nombre' in x && x.nombre !== nombreDePila(x.nombre)) { lote.update(d.ref, { nombre: nombreDePila(x.nombre) ?? FieldValue.delete() }); n++ }
      }
      if (n) await lote.commit()
      cambiados += n
      if (s.size < PAGINA) return res.status(200).json({ cambiados, sigue: null })
      cursor = s.docs[s.size - 1].ref.path
      if (Date.now() > limite) return res.status(200).json({ cambiados, sigue: cursor })
    }
  } catch (err) {
    return fail(res, err, 'limpiar-nombres')
  }
}
