// Lo que se puede practicar en una página de estudio: el primer juego (o, si no
// hay, el primer examen) que la propia página enlaza DESPUÉS del contenido.
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { juegoDePagina } from './descubre'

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

export function usePracticaDelTema() {
  const { lang, localPath } = useLang()
  const { pathname } = useLocation()
  const [p, setP] = useState(null)
  useEffect(() => {
    // Una vuelta de pintado para que la página haya puesto sus tarjetas
    const id = requestAnimationFrame(() => {
      const enlazado = buscarPractica()
      // Si la página solo enlaza el examen pero el tema tiene juego, el juego
      const juego = !enlazado?.juego && juegoDePagina(pathname.replace(/^\/(en|ca)(?=\/)/, '').replace(/\/$/, ''), lang)
      setP(juego ? { href: localPath(juego.ruta), titulo: juego.titulo, juego: true } : enlazado)
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, lang]) // eslint-disable-line react-hooks/exhaustive-deps
  return p
}
