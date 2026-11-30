import * as mod from '../data/puzleMapa/comarques.js'
import PuzleMapaExamen from './PuzleMapaExamen'

export default function PuzleMapaExamenComarques() {
  return <PuzleMapaExamen mapa="comarques" mod={mod} gameId="puzle-mapa-comarques-test" />
}
