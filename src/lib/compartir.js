import { WEB } from './insertado'

// «Compartir resultado» lleva a la página en el idioma en el que se ha jugado:
// los juegos escriben su dirección una sola vez, sin idioma
export const enlazaEnSuIdioma = (texto, localPath) =>
  texto.replace(/https:\/\/(?:www\.)?tuthor\.es(?:\/(?:en|ca)(?=\/|\s|$))?(\/\S*)?/g, (_, ruta = '/') => WEB + localPath(ruta))
