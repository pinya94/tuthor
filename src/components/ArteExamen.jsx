// El dibujo de un examen tipo test: el de un juego de su mismo tema o, si no
// hay, el de la materia. Antes era un emoji suelto.
import { useLang } from '../context/LangContext'
import { relacionados } from '../lib/descubre'
import { ARTE_JUEGOS, ArteJuego, slugDeRuta } from './arte'

export default function ArteExamen({ id, emoji }) {
  const { lang } = useLang()
  const slug = relacionados(id, lang)?.items
    .map(i => slugDeRuta(i.ruta) ?? i.ruta.match(/^\/examen\/(.+)-test$/)?.[1]).find(s => s && ARTE_JUEGOS[s])
  return slug
    ? <ArteJuego slug={slug} className="w-full max-w-[200px] mx-auto aspect-video block rounded-2xl mb-4" />
    : <div className="text-5xl mb-3" aria-hidden="true">{emoji}</div>
}
