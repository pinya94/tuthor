// Quién es el titular de Tuthor (aviso legal y privacidad). Los pide el
// artículo 10 de la LSSI y el 13 del RGPD. Los rellena SOLO el titular.
// Mientras falte alguno, las páginas enseñan «pendiente» y el build de
// producción falla (scripts/prerender.mjs), para no publicarlo a medias.
export const TITULAR = {
  nombre: '',    // nombre y apellidos, o razón social
  nif: '',       // para una persona, el DNI con su letra
  domicilio: '', // dirección de contacto (será pública)
  email: '',     // correo de contacto (será público)
}

export const faltaTitular = () => Object.keys(TITULAR).filter(k => !TITULAR[k].trim())
