// Examen del Puzle de Mapas: 10 rondas del mapa elegido (colocar una pieza o
// pintar un conjunto), sin reloj y con nota. Una página pequeña por mapa
// (PuzleMapaExamenComarques…) importa su geometría y monta esta base, así cada
// examen carga solo su mapa. El mapa ya viene elegido: es el tema del examen.
import MechanicExam from '../components/MechanicExam'
import TableroMapa from '../components/puzleMapa/TableroMapa'
import { genRondaExamen, schemaPregunta } from '../lib/puzleMapa'

const T = (es, en, ca) => ({ es, en, ca })

const LEVELS = [
  { key: 'primaria', emoji: '💚', difficulty: 'facil', label: T('Fácil', 'Easy', 'Fàcil'),
    hint: T('Con todas las fronteras', 'With all the borders', 'Amb totes les fronteres') },
  { key: 'eso', emoji: '💛', difficulty: 'medio', label: T('Medio', 'Medium', 'Mitjà'),
    hint: T('Solo el contorno', 'Only the outline', 'Només el contorn') },
  { key: 'avanzado', emoji: '🔴', difficulty: 'dificil', label: T('Difícil', 'Hard', 'Difícil'),
    hint: T('Solo el contorno y hay que afinar más', 'Only the outline, and you must be more precise', 'Només el contorn i cal afinar més') },
]

export const TEXTOS = {
  comarques: {
    emoji: '🧩',
    title: T('Examen de las comarcas de Cataluña', 'Comarques of Catalonia Exam', 'Examen de les comarques de Catalunya'),
    sub: T('Sitúa cada comarca en el mapa', 'Place each comarque on the map', 'Situa cada comarca al mapa'),
    metaTitle: T('Examen de las comarcas de Cataluña en el mapa', 'Comarques of Catalonia map exam', 'Examen de comarques de Catalunya al mapa mut'),
    metaDesc: T(
      'Examen de las 43 comarcas de Cataluña: arrastra cada una a su sitio en el mapa mudo y pinta las comarcas de cada veguería. 10 preguntas en tres niveles, con corrección.',
      'Exam on the 43 comarques of Catalonia: drag each one into place on the blank map and colour the comarques of each vegueria. 10 questions on three levels, with corrections.',
      'Examen de les 43 comarques de Catalunya: arrossega cada comarca al seu lloc del mapa mut i pinta les comarques de cada vegueria. 10 preguntes en tres nivells, amb correcció.'),
  },
  provincias: {
    emoji: '📍',
    title: T('Examen de las provincias de España', 'Provinces of Spain Exam', 'Examen de les províncies d’Espanya'),
    sub: T('Sitúa cada provincia en el mapa', 'Place each province on the map', 'Situa cada província al mapa'),
    metaTitle: T('Examen de las provincias de España en el mapa mudo', 'Provinces of Spain map exam', 'Examen de les províncies d’Espanya al mapa mut'),
    metaDesc: T(
      'Examen de las 50 provincias de España: arrastra cada una a su sitio en el mapa mudo y pinta las provincias de cada comunidad autónoma. 10 preguntas en tres niveles, con corrección.',
      'Exam on Spain’s 50 provinces: drag each one into place on the blank map and colour the provinces of each region. 10 questions on three levels, with corrections.',
      'Examen de les 50 províncies d’Espanya: arrossega cada província al seu lloc del mapa mut i pinta les províncies de cada comunitat autònoma. 10 preguntes en tres nivells, amb correcció.'),
  },
  comunidades: {
    emoji: '🗺️',
    title: T('Examen de las comunidades autónomas', 'Spain’s Regions Exam', 'Examen de les comunitats autònomes'),
    sub: T('Sitúa cada comunidad en el mapa', 'Place each region on the map', 'Situa cada comunitat al mapa'),
    metaTitle: T('Examen de las comunidades autónomas de España en el mapa', 'Spain’s autonomous regions map exam', 'Examen de les comunitats autònomes d’Espanya al mapa'),
    metaDesc: T(
      'Examen de las comunidades autónomas: arrastra cada una a su sitio en el mapa mudo de España y pinta las que limitan con Portugal o Francia, las uniprovinciales o las que no tienen costa. 10 preguntas, con corrección.',
      'Exam on Spain’s autonomous regions: drag each one into place on the blank map and colour those that border Portugal or France, those with a single province or those with no coast. 10 questions, with corrections.',
      'Examen de les comunitats autònomes: arrossega cada comunitat al seu lloc del mapa mut d’Espanya i pinta les que limiten amb Portugal o França, les uniprovincials o les que no tenen costa. 10 preguntes, amb correcció.'),
  },
  'estados-unidos': {
    emoji: '🗽',
    title: T('Examen de los estados de EE. UU.', 'US States Exam', 'Examen dels estats dels EUA'),
    sub: T('Sitúa cada estado en el mapa', 'Place each state on the map', 'Situa cada estat al mapa'),
    metaTitle: T('Examen de los estados de Estados Unidos en el mapa', 'US states map quiz', 'Examen dels estats dels Estats Units al mapa'),
    metaDesc: T(
      'Examen de los 50 estados de EE. UU.: arrastra cada uno a su sitio en el mapa mudo y pinta los estados de cada división del Census o los que limitan con México. 10 preguntas en tres niveles.',
      'US states map quiz: drag each of the 50 states into place on the blank map and colour the states of each Census division or those that border Mexico. 10 questions on three levels, with corrections.',
      'Examen dels 50 estats dels EUA: arrossega cada estat al seu lloc del mapa mut i pinta els estats de cada divisió del Census o els que limiten amb Mèxic. 10 preguntes en tres nivells.'),
  },
}

export default function PuzleMapaExamen({ mapa, mod, gameId }) {
  const datos = { mapa, W: mod.W, H: mod.H, RECUADRO_CANARIAS: mod.RECUADRO_CANARIAS, piezas: mod.default }
  const t = TEXTOS[mapa]
  return (
    <MechanicExam
      gameId={gameId}
      emoji={t.emoji}
      badge={T('Examen · Mapa político', 'Exam · Political map', 'Examen · Mapa polític')}
      title={t.title}
      sub={t.sub}
      metaTitle={t.metaTitle}
      metaDesc={t.metaDesc}
      metaPath={`/examen/${gameId}`}
      subjectSchema="Geografía"
      backGamePath="/juegos/puzle-mapa"
      backGameState={{ tema: mapa }}
      playLabel={T('Modo arcade (90s)', 'Arcade mode (90s)', 'Mode arcade (90s)')}
      levels={LEVELS}
      // MechanicExam no pasa la dificultad a renderQuestion: va dentro de la ronda
      genRound={nivel => ({ ...genRondaExamen(mapa, datos.piezas, nivel), nivel })}
      isCorrect={(_r, a) => !!a?.ok}
      schemaQuestion={(r, l) => schemaPregunta(mapa, datos.piezas, r, l)}
      renderQuestion={({ round, phase, answer, onAnswer, qIndex }) => (
        <TableroMapa key={qIndex} mapa={mapa} datos={datos} nivel={round.nivel ?? 'medio'} ronda={round} colocadas={{}}
          revelado={phase === 'result'} resultado={answer} onResponder={onAnswer} />
      )}
    />
  )
}
