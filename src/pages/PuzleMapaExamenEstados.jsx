import * as mod from '../data/puzleMapa/estados-unidos.js'
import PuzleMapaExamen from './PuzleMapaExamen'

export default function PuzleMapaExamenEstados() {
  return <PuzleMapaExamen mapa="estados-unidos" mod={mod} gameId="puzle-mapa-estados-test" />
}
