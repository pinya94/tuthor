// El mapa del mundo (paquete world-atlas) sale de la propia web: quien juega no
// le da su IP a nadie más, y se ve también en los colegios que cierran el paso a
// otras webs. Los de España y Estados Unidos, en data/puzleMapa.
//
// Solo se importa desde componentes: los datos (lib, data) los lee también el
// prerender con node, que no entiende `?url`.
//
// Al compilar no se pinta. Si no, el mapa entero se queda escrito dentro de la
// página: un examen de ríos pesaba 3,6 MB.
import mundo from 'world-atlas/countries-110m.json?url'
import detalle from 'world-atlas/countries-50m.json?url'

export const SIN_MAPA = typeof window !== 'undefined' && window.__PRERENDER__ === true

export const MUNDO = SIN_MAPA ? null : mundo
export const MUNDO_DETALLE = SIN_MAPA ? null : detalle // para encuadrar un país: la costa, más fina
