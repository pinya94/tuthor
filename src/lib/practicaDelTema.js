// Lo que se practica en una página de estudio: los juegos del tema (del catálogo
// y de data/juegosDeTema.js) o, si no tiene, el primer juego o examen que la
// propia página enlaza DESPUÉS del contenido.
import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { juegosDelTema } from './juegosDelTema'

const ES_PRACTICA = /\/(juegos|examen)\//

function buscarPractica() {
  const fin = document.querySelector('[data-fin-contenido-tema]')
  if (!fin) return null
  const despues = [...document.querySelectorAll('a[href]')].filter(x =>
    (fin.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING) && ES_PRACTICA.test(x.getAttribute('href')))
  // Un juego antes que un examen: es lo que hace quedarse (Analytics)
  const a = despues.find(x => /\/juegos\//.test(x.getAttribute('href'))) ?? despues[0]
  if (!a) return null
  const titulo = (a.querySelector('h2, h3')?.textContent || a.textContent || '').replace(/\s+/g, ' ').replace(/→/g, '').trim()
  // «Examen» a secas no dice de qué: se le añade el nombre del tema
  const tema = document.querySelector('h1')?.textContent.split(':')[0].trim()
  const completo = /^(examen?|exam|quiz)$/i.test(titulo) && tema ? `${titulo}: ${tema}` : titulo
  return { href: a.getAttribute('href'), titulo: completo.slice(0, 80), juego: /\/juegos\//.test(a.getAttribute('href')) }
}

// Los juegos de la página abierta, el mejor primero.
export function useJuegosDelTema() {
  const { lang } = useLang()
  const { pathname } = useLocation()
  return useMemo(() => juegosDelTema(pathname.replace(/^\/(en|ca)(?=\/)/, '').replace(/\/$/, ''), lang), [pathname, lang])
}

export function usePracticaDelTema() {
  const { lang, localPath } = useLang()
  const { pathname } = useLocation()
  const [propio] = useJuegosDelTema()
  const [p, setP] = useState(null)
  useEffect(() => {
    // Una vuelta de pintado para que la página haya puesto sus tarjetas
    const id = requestAnimationFrame(() => {
      setP(buscarPractica())
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, lang])  
  return propio ? { href: localPath(propio.ruta), state: propio.state, titulo: propio.titulo, sub: propio.sub, juego: true } : p
}
