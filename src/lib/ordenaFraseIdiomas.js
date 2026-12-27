// Ordena la Frase para quien aprende CASTELLANO o CATALÁN (21-dic-2026).
//
// El inglés tiene un orden rígido y se genera con plantillas (ordenaFrase.js).
// El castellano y el catalán no: casi cualquier frase admite otro orden. Por
// eso aquí las frases van escritas a mano y solo se usan las que enseñan un
// orden que SÍ es fijo (pronombres delante del verbo, «no» delante del verbo,
// adjetivo detrás del nombre, la «a» de persona…). Cuando hay otro orden
// correcto y normal, va en `alt` y también vale: nunca se marca mal lo que un
// libro aceptaría (ver memoria el-laboratorio, TAMBIEN_VALE).
//
// Formato: 'ficha|ficha|ficha' — una ficha puede llevar varias palabras
// cuando ese trozo no es lo que se enseña («el café», «al cine»). Todo en
// minúscula: la mayúscula la pone sentenceText.
//   [principal, ...alternativas]   (todas con las mismas fichas)

const R = {
  adjEs: {
    es: 'En castellano el adjetivo suele ir DETRÁS del nombre: «un coche rojo». Y el sujeto se calla: «tengo» ya dice quién.',
    en: 'In Spanish the adjective usually goes AFTER the noun: «un coche rojo» (a red car). And the subject is dropped: «tengo» already means “I have”.',
    ca: 'En castellà l’adjectiu sol anar DARRERE del nom: «un coche rojo». I el subjecte no es diu: «tengo» ja diu qui és.',
  },
  noEs: {
    es: '«No» va justo delante del verbo: «no como carne».',
    en: '«No» goes right before the verb: «no como carne» (I don’t eat meat). There is no “do/don’t”.',
    ca: '«No» va just davant del verb: «no como carne».',
  },
  muyEs: {
    es: '«Muy» va delante del adjetivo (muy cansado). Con nombres como calor o frío se usa «mucho»: hace mucho calor.',
    en: '«Muy» (very) goes before the adjective: «muy cansado». With nouns like calor (heat) Spanish uses «mucho»: hace mucho calor (it’s very hot).',
    ca: '«Muy» va davant de l’adjectiu (muy cansado). Amb noms com calor o frío es fa servir «mucho»: hace mucho calor.',
  },
  pronEs: {
    es: 'Los pronombres (lo, la, me, te, nos…) van DELANTE del verbo conjugado: «no lo sé», nunca «no sé lo».',
    en: 'Object pronouns (lo, la, me, te, nos…) go BEFORE the conjugated verb: «no lo sé» (I don’t know it), never «no sé lo».',
    ca: 'Els pronoms (lo, la, me, te, nos…) van DAVANT del verb conjugat: «no lo sé», mai «no sé lo».',
  },
  gustarEs: {
    es: 'Con «gustar» lo que gusta es el sujeto: «me gustan los perros» (gustan, porque perros es plural). La persona va con me, te, le, nos…',
    en: 'With «gustar» the thing you like is the subject: «me gustan los perros» (literally “dogs please me”; gustan is plural because perros is plural).',
    ca: 'Amb «gustar» el que agrada és el subjecte: «me gustan los perros» (gustan, perquè perros és plural).',
  },
  preguntaEs: {
    es: 'En las preguntas la palabra interrogativa va delante y el verbo justo después: «¿Dónde está…?». Se abre con ¿.',
    en: 'In questions the question word goes first and the verb right after it: «¿Dónde está…?» (Where is…?). Spanish opens questions with ¿.',
    ca: 'A les preguntes la paraula interrogativa va davant i el verb just després: «¿Dónde está…?». S’obre amb ¿.',
  },
  dobleEs: {
    es: 'Con dos pronombres, primero el de persona: «me lo», «te lo». Y «le» + «lo» se dice «se lo»: «se lo he dicho».',
    en: 'With two pronouns the person comes first: «me lo», «te lo» (it to me, it to you). And «le» + «lo» becomes «se lo»: «se lo he dicho» (I’ve told him/her).',
    ca: 'Amb dos pronoms, primer el de persona: «me lo», «te lo». I «le» + «lo» es diu «se lo»: «se lo he dicho».',
  },
  nadaEs: {
    es: 'El castellano usa doble negación: no + verbo + nada / nadie / nunca. «No quiero nada», nunca «quiero nada».',
    en: 'Spanish uses double negatives: no + verb + nada / nadie / nunca. «No quiero nada» (I don’t want anything), never «quiero nada».',
    ca: 'El castellà fa servir doble negació: no + verb + nada / nadie / nunca. «No quiero nada».',
  },
  aPersonaEs: {
    es: 'Si lo que ves, buscas o llamas es una persona (o tu mascota), va con «a»: «veo a mi abuela», pero «veo la tele».',
    en: 'When the object is a person (or your pet), Spanish puts «a» before it: «veo a mi abuela» (I see my grandma), but «veo la tele».',
    ca: 'Si el que veus, busques o truques és una persona, en castellà va amb «a»: «veo a mi abuela», però «veo la tele».',
  },
  // ── catalán ──
  adjCa: {
    es: 'En catalán el adjetivo suele ir DETRÁS del nombre: «un cotxe vermell». Y el sujeto se calla: «tinc» ya dice quién.',
    en: 'In Catalan the adjective usually goes AFTER the noun: «un cotxe vermell» (a red car). And the subject is dropped: «tinc» already means “I have”.',
    ca: 'L’adjectiu sol anar DARRERE del nom: «un cotxe vermell». I el subjecte no es diu: «tinc» ja diu qui és.',
  },
  noCa: {
    es: '«No» va justo delante del verbo: «no menjo carn».',
    en: '«No» goes right before the verb: «no menjo carn» (I don’t eat meat). There is no “do/don’t”.',
    ca: '«No» va just davant del verb: «no menjo carn».',
  },
  moltCa: {
    es: '«Molt» va delante del adjetivo (molt cansat). Con un nombre concuerda con él: «fa molta calor» (calor es femenino en catalán).',
    en: '«Molt» (very) goes before the adjective: «molt cansat». Before a noun it agrees with it: «fa molta calor» (calor is feminine in Catalan).',
    ca: '«Molt» va davant de l’adjectiu (molt cansat). Davant d’un nom hi concorda: «fa molta calor».',
  },
  pronCa: {
    es: 'Los pronombres débiles (ho, la, et, ens…) van DELANTE del verbo conjugado: «no ho sé», nunca «no sé ho».',
    en: 'Weak pronouns (ho, la, et, ens…) go BEFORE the conjugated verb: «no ho sé» (I don’t know), never «no sé ho».',
    ca: 'Els pronoms febles (ho, la, et, ens…) van DAVANT del verb conjugat: «no ho sé», mai «no sé ho».',
  },
  agradarCa: {
    es: 'Con «agradar» lo que gusta es el sujeto: «li agraden els gats» (agraden, porque gats es plural).',
    en: 'With «agradar» the thing you like is the subject: «li agraden els gats» (he/she likes cats; agraden is plural because gats is plural).',
    ca: 'Amb «agradar» el que agrada és el subjecte: «li agraden els gats» (agraden, perquè gats és plural).',
  },
  preguntaCa: {
    es: 'En las preguntas la palabra interrogativa va delante y el verbo justo después: «On és…?». En catalán solo se pone ? al final.',
    en: 'In questions the question word goes first and the verb right after it: «On és…?» (Where is…?).',
    ca: 'A les preguntes la paraula interrogativa va davant i el verb just després: «On és…?».',
  },
  dobleCa: {
    es: 'Con dos pronombres, primero el de persona: «li ho he dit», «te l’explico». Los dos, delante del verbo.',
    en: 'With two pronouns the person comes first: «li ho he dit» (I’ve told him/her), «te l’explico» (I’ll explain it to you). Both go before the verb.',
    ca: 'Amb dos pronoms, primer el de persona: «li ho he dit», «te l’explico». Tots dos, davant del verb.',
  },
  resCa: {
    es: 'El catalán usa doble negación: no + verbo + res / ningú / mai / cap. «No vull res».',
    en: 'Catalan uses double negatives: no + verb + res / ningú / mai / cap. «No vull res» (I don’t want anything).',
    ca: 'Doble negació: no + verb + res / ningú / mai / cap. «No vull res».',
  },
  hiEnCa: {
    es: '«Hi» sustituye un lugar (hi vaig = voy allí) y «en» una cantidad (en vull dos = quiero dos). Van delante del verbo.',
    en: '«Hi» replaces a place (hi vaig = I go there) and «en» a quantity (en vull dos = I want two of them). They go before the verb.',
    ca: '«Hi» substitueix un lloc (hi vaig) i «en» una quantitat (en vull dos). Van davant del verb.',
  },
}

const ES = {
  // «Una nueva bici» o «una vieja casa» también son castellano correcto; «un rojo coche», no.
  adj: ['tengo|un|coche|rojo', ['quiero|una|bici|nueva', 'quiero|una|nueva|bici'], 'veo|un|perro|grande', 'busco|una|camisa|azul', ['vivimos|en|una|casa|vieja', 'vivimos|en|una|vieja|casa'], ['hemos visto|una|película|larga', 'hemos visto|una|larga|película'], 'compro|unas|zapatillas|blancas'],
  no: [['no|como|carne'], ['no|hablo|alemán'], ['hoy|no|tengo|clase', 'no|tengo|clase|hoy'], ['no|juego|al fútbol'], ['no|vivo|aquí', 'aquí|no|vivo']],
  muy: ['estoy|muy|cansado', 'es|muy|simpática', 'hace|mucho|calor', 'estamos|muy|contentos', 'hace|mucho|frío'],
  pron: [['no|lo|sé'], ['te|quiero|mucho'], ['mañana|la|llamo', 'la|llamo|mañana'], ['nos|vemos|mañana', 'mañana|nos|vemos'], ['ya|lo|he|leído', 'lo|he|leído|ya'], ['no|la|conozco'], ['te|llamo|luego', 'luego|te|llamo']],
  gustar: [['me|gustan|los perros', 'los perros|me|gustan'], ['nos|gusta|la música', 'la música|nos|gusta'], ['no|me|gusta|el café', 'el café|no|me|gusta'], ['a mi hermana|le|encanta|bailar', 'le|encanta|bailar|a mi hermana'], ['te|gustan|las fresas', 'las fresas|te|gustan'], ['a mis padres|les|gusta|viajar', 'les|gusta|viajar|a mis padres']],
  pregunta: [['dónde|está|la estación', 'la estación|dónde|está'], ['cuándo|empieza|la clase', 'la clase|cuándo|empieza'], ['cuántos|años|tienes'], ['qué|hora|es'], ['cómo|te|llamas'], ['por qué|estás|triste'], ['a qué hora|sale|el tren', 'el tren|a qué hora|sale']],
  doble: [['se|lo|he|dicho'], ['me|lo|ha|regalado|mi abuela', 'mi abuela|me|lo|ha|regalado'], ['te|lo|explico|ahora', 'ahora|te|lo|explico'], ['no|se|lo|digas'], ['nos|la|han|enseñado']],
  nada: [['no|quiero|nada'], ['no|veo|a|nadie'], ['no|ha venido|nadie'], ['no|voy|nunca|al cine', 'no|voy|al cine|nunca'], ['no|tengo|ningún|libro'], ['no|he comido|nada|hoy', 'hoy|no|he comido|nada']],
  aPersona: [['veo|a|mi abuela|los domingos', 'los domingos|veo|a|mi abuela'], ['conozco|a|tu hermano'], ['busco|a|mi perro'], ['llamo|a|mis padres|cada día', 'cada día|llamo|a|mis padres'], ['ayudamos|a|la profesora'], ['espero|a|mis amigos']],
}
const CA = {
  adj: ['tinc|un|cotxe|vermell', ['vull|una|bicicleta|nova', 'vull|una|nova|bicicleta'], ['veig|un|gos|gran', 'veig|un|gran|gos'], 'busco|una|camisa|blava', ['vivim|en|una|casa|vella', 'vivim|en|una|vella|casa'], ['hem vist|una|pel·lícula|llarga', 'hem vist|una|llarga|pel·lícula'], 'compro|unes|sabatilles|blanques'],
  no: [['no|menjo|carn'], ['no|parlo|alemany'], ['avui|no|tinc|classe', 'no|tinc|classe|avui'], ['no|jugo|a futbol'], ['no|visc|aquí', 'aquí|no|visc']],
  muy: ['estic|molt|cansat', 'és|molt|simpàtica', 'fa|molta|calor', 'estem|molt|contents', 'fa|molt|fred'],
  pron: [['no|ho|sé'], ['et|truco|demà', 'demà|et|truco'], ['ens|veiem|demà', 'demà|ens|veiem'], ['no|la|conec'], ['la|vull|ara', 'ara|la|vull'], ['no|ho|entenc']],
  gustar: [['no|m’agrada|el cafè', 'el cafè|no|m’agrada'], ['ens|agrada|la música', 'la música|ens|agrada'], ['a la meva germana|li|encanta|ballar', 'li|encanta|ballar|a la meva germana'], ['us|agraden|les maduixes', 'les maduixes|us|agraden'], ['als meus pares|els|agrada|viatjar', 'els|agrada|viatjar|als meus pares'], ['li|agraden|els gats', 'els gats|li|agraden']],
  pregunta: [['on|és|l’estació', 'l’estació|on|és'], ['quan|comença|la classe', 'la classe|quan|comença'], ['quants|anys|tens'], ['quina|hora|és'], ['com|et|dius'], ['per què|estàs|trist'], ['a quina hora|surt|el tren', 'el tren|a quina hora|surt']],
  doble: [['li|ho|he|dit'], ['te|l’explico|ara', 'ara|te|l’explico'], ['no|li|ho|diguis'], ['ens|la|van ensenyar'], ['els|ho|explicaré|demà', 'demà|els|ho|explicaré']],
  nada: [['no|vull|res'], ['no|veig|ningú'], ['no|ha vingut|ningú'], ['no|vaig|mai|al cinema', 'no|vaig|al cinema|mai'], ['no|tinc|cap|llibre'], ['avui|no|he menjat|res', 'no|he menjat|res|avui']],
  aPersona: [['hi|vaig|cada dia', 'cada dia|hi|vaig'], ['en|vull|dos'], ['demà|hi|anirem', 'hi|anirem|demà'], ['en|tinc|tres'], ['no|hi|ha|ningú']],
}
const REGLA = {
  es: { adj: R.adjEs, no: R.noEs, muy: R.muyEs, pron: R.pronEs, gustar: R.gustarEs, pregunta: R.preguntaEs, doble: R.dobleEs, nada: R.nadaEs, aPersona: R.aPersonaEs },
  ca: { adj: R.adjCa, no: R.noCa, muy: R.moltCa, pron: R.pronCa, gustar: R.agradarCa, pregunta: R.preguntaCa, doble: R.dobleCa, nada: R.resCa, aPersona: R.hiEnCa },
}
export const BANCOS = { es: ES, ca: CA }
export const POOLS_IDIOMA = {
  facil: ['adj', 'no', 'muy'],
  medio: ['pron', 'gustar', 'pregunta', 'no'],
  dificil: ['doble', 'nada', 'aPersona', 'pregunta', 'gustar'],
}

const pick = (arr, rand) => arr[Math.floor(rand() * arr.length)]
const fichas = s => s.split('|')

// Una ronda en castellano o catalán, con la misma forma que las inglesas.
export function genRondaIdioma(idioma, level, rand) {
  const banco = BANCOS[idioma]
  const id = pick(POOLS_IDIOMA[level] ?? POOLS_IDIOMA.facil, rand)
  const item = pick(banco[id], rand)
  const answers = (Array.isArray(item) ? item : [item]).map(fichas)
  return { id, idioma, pregunta: id === 'pregunta', chips: answers[0], answers, rule: REGLA[idioma][id] }
}
