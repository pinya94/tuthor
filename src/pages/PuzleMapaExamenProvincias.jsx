import * as mod from '../data/puzleMapa/provincias.js'
import PuzleMapaExamen from './PuzleMapaExamen'

export default function PuzleMapaExamenProvincias() {
  return <PuzleMapaExamen mapa="provincias" mod={mod} gameId="puzle-mapa-provincias-test" />
}
