// Avisa cuando la persona vuelve a esta página después de irse a otra ventana.
// Al cerrar la de Google, Firebase tarda de 8 a 10 segundos en enterarse, y el
// botón de entrar se quedaba bloqueado todo ese rato sin decir nada. Volver sí
// se nota al momento: si al cabo de `espera` ms sigue sin entrar, se le explica
// y puede probar otra vez. Devuelve la función que deja de mirar.
export function alVolver(hacer, espera = 3000) {
  let reloj = null
  const mira = () => {
    clearTimeout(reloj)
    if (document.visibilityState !== 'hidden') reloj = setTimeout(hacer, espera)
  }
  window.addEventListener('focus', mira)
  document.addEventListener('visibilitychange', mira)
  return () => {
    clearTimeout(reloj)
    window.removeEventListener('focus', mira)
    document.removeEventListener('visibilitychange', mira)
  }
}
