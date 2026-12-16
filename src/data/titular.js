// Quién es el titular de Tuthor (aviso legal y privacidad, art. 13 RGPD).
// Decidido por el titular (dic-2026): solo nombre y correo, porque la web no
// tiene anuncios, afiliados ni nada a la venta. NIF y dirección NO se publican
// aquí; si algún día vuelve a haber ingresos, los pide el art. 10 de la LSSI.
// Si falta alguno, el build de producción falla (scripts/prerender.mjs).
export const TITULAR = {
  nombre: 'Marc Peñalver Fa',
  email: 'tuthorplataformaeducativa@gmail.com',
}

export const faltaTitular = () => Object.keys(TITULAR).filter(k => !TITULAR[k].trim())
