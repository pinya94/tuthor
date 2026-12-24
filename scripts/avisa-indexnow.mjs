// Avisa a Bing y a los buscadores que comparten IndexNow de las páginas que han
// cambiado, sin cuenta de por medio. A mano y DESPUÉS de publicar:
//   node scripts/avisa-indexnow.mjs '^/info/juegos/' '^/(en|ca)/info/juegos/'
// Cada argumento es un patrón de rutas; con --prueba solo enseña cuáles serían.
// Solo salen direcciones públicas del sitemap. La clave no es secreta: el
// protocolo pide tenerla a la vista en /<clave>.txt para saber que la web es tuya.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export const CLAVE = 'dc5c3b6ee215c1237b8c1a56c3d1b142'
const WEB = 'https://www.tuthor.es'

export function elige(sitemap, patrones) {
  const res = patrones.map(p => new RegExp(p))
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).filter(u => res.some(r => r.test(u.replace(WEB, '') || '/')))
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2), prueba = args.includes('--prueba'), patrones = args.filter(a => a !== '--prueba')
  if (!patrones.length) { console.log('Falta al menos un patrón de rutas, por ejemplo ^/info/juegos/'); process.exit(1) }
  const urlList = elige(readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8'), patrones)
  console.log(`${urlList.length} páginas`, urlList.slice(0, 3).join(' '), '…')
  if (!prueba && urlList.length) {
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: 'www.tuthor.es', key: CLAVE, keyLocation: `${WEB}/${CLAVE}.txt`, urlList }),
    })
    console.log(r.status, r.status === 200 || r.status === 202 ? 'recibido' : await r.text())
  }
}
