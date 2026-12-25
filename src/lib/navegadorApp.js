// ¿Es el navegador de dentro de otra app (Instagram, TikTok, Facebook…)?
// Google no deja iniciar sesión ahí («disallowed_useragent»): quien llega por
// un enlace de redes no puede registrarse hasta abrir la web en Chrome o Safari.
export const esNavegadorDeApp = (ua = navigator.userAgent) =>
  /FBAN|FBAV|FB_IAB|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat|MicroMessenger|\bLine\/|; wv\)/i.test(ua)
