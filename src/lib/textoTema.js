import { use } from 'react'
import { pide } from 'virtual:textos/temas'

// El texto de un tema de estudio (contenido + su guía «Cómo aprender…»), o
// null si no tiene. Compilado va en su propio archivo (scripts/vite-textos.mjs)
// y `use` deja la página esperando a que baje, como con los lazy() de App.jsx.
export function useTextoTema(tema) {
  const texto = pide(tema)
  return texto instanceof Promise ? use(texto) : texto
}

// title/description de un tema con contenido propio, o null. Lo usan las
// páginas de estudio para su SEOHead; el prerender resuelve lo mismo en
// scripts/seoMeta.mjs a partir del mismo CONTENIDO_TEMA.
export function useContenidoMeta(tema, lang) {
  const c = useTextoTema(tema)
  if (!c) return null
  return { title: c.metaTitle[lang] || c.metaTitle.es, desc: c.metaDesc[lang] || c.metaDesc.es }
}
