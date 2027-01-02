// Páginas de entrada por herramienta para profesores: /profesores/<slug>
// (10-dic-2026, idea del usuario: «que entren por una herramienta concreta,
// se hagan a Tuthor y descubran cómo funciona»).
//
// Cada una responde a UNA búsqueda real de un profe («pasar lista online
// gratis», «escape room educativo», «crear examen que se corrija solo»…):
// qué es, qué puedes hacer, cómo se usa en tres pasos, preguntas frecuentes y
// el botón para probarlo. Todo el texto está aquí para que salga en el HTML
// prerenderizado (ver memoria adsense-contenido-poco-valor).
//
// SOLO PROMETER LO QUE EXISTE. Si una página dice que algo se puede hacer,
// tiene que poder hacerse hoy en Tuthor. Lo que no existe (p. ej. jugar en
// directo un examen hecho por el profe) no se menciona.
//
// La meta (title/desc) va aparte, en landingsProfeMeta.js, porque la importa
// staticMeta.js y este fichero es demasiado grande para ir en cada página.
//
// Idiomas: es y ca (el público son profes de España). `libre: true` = se usa
// sin cuenta; si no, el botón final lleva al alta de profesor.

const T = (es, ca) => ({ es, ca })

const ALTA = { to: '/profesores#empezar', label: T('Crear mi cuenta de profesor gratis', 'Crear el meu compte de professor gratis') }

export const LANDINGS_PROFE = [
  {
    slug: 'pasar-lista',
    emoji: '📋',
    kicker: T('Control de asistencia', 'Control d’assistència'),
    h1: T('Pasar lista online, gratis y en segundos', 'Passar llista en línia, gratis i en segons'),
    sub: T('Un toque por alumno. Faltas, retrasos y justificadas, y el registro en PDF cuando lo necesites.', 'Un toc per alumne. Faltes, retards i justificades, i el registre en PDF quan el necessitis.'),
    intro: T(
      'Abre tu clase en el móvil o en el ordenador, toca a cada alumno que falte y listo. Tuthor guarda el registro de cada día —faltas, retrasos y justificadas— y te lo da en una hoja lista para imprimir o guardar en PDF cuando la necesites: para una reunión, una evaluación o el día que te la pidan desde dirección.',
      'Obre la teva classe al mòbil o a l’ordinador, toca cada alumne que falti i ja està. Tuthor guarda el registre de cada dia —faltes, retards i justificades— i te’l dona en un full llest per imprimir o desar en PDF quan el necessitis: per a una reunió, una avaluació o el dia que te’l demanin des de direcció.'
    ),
    puntos: [
      { e: '👆', t: T('Un toque por alumno', 'Un toc per alumne'), d: T('Todos empiezan presentes. Tocas al que no está y cambia a falta; otro toque, retraso; otro, justificada. Una clase de treinta se pasa en menos de un minuto.', 'Tots comencen presents. Toques el que no hi és i canvia a falta; un altre toc, retard; un altre, justificada. Una classe de trenta es passa en menys d’un minut.') },
      { e: '📅', t: T('Hoy o cualquier día pasado', 'Avui o qualsevol dia passat'), d: T('¿Se te olvidó el martes? Eliges la fecha y la pasas igual. Cada día queda guardado con su fecha.', 'Se’t va oblidar dimarts? Tries la data i la passes igual. Cada dia queda desat amb la seva data.') },
      { e: '🖨️', t: T('El parte, en papel o PDF', 'El full, en paper o PDF'), d: T('Por mes, por trimestre o el curso entero, en blanco y negro y con letras (F, R, J) para que se lea bien aunque lo saques por la fotocopiadora del centro.', 'Per mes, per trimestre o el curs sencer, en blanc i negre i amb lletres (F, R, J) perquè es llegeixi bé encara que el treguis per la fotocopiadora del centre.') },
      { e: '👪', t: T('Junto a las notas, para las familias', 'Amb les notes, per a les famílies'), d: T('La asistencia entra en el boletín de cada alumno, con sus notas y las observaciones que compartas, para enseñarlo en una tutoría.', 'L’assistència entra al butlletí de cada alumne, amb les seves notes i les observacions que comparteixis, per ensenyar-lo en una tutoria.') },
      { e: '🙋', t: T('Alumnos sin cuenta', 'Alumnes sense compte'), d: T('Puedes apuntar a tus alumnos solo con el nombre. No hace falta que se registren para pasarles lista.', 'Pots apuntar els teus alumnes només amb el nom. No cal que es registrin per passar-los llista.') },
    ],
    pasos: [
      T('Crea tu cuenta de profesor y una clase.', 'Crea el teu compte de professor i una classe.'),
      T('Añade a tus alumnos: con su nombre basta.', 'Afegeix els teus alumnes: n’hi ha prou amb el nom.'),
      T('Cada día, abre «Pasar lista» y toca a los que falten.', 'Cada dia, obre «Passar llista» i toca els que faltin.'),
    ],
    faq: [
      { q: T('¿Es gratis?', 'És gratis?'), a: T('Sí. Las herramientas de profesor de Tuthor están en beta gratuita, sin tarjeta ni permanencia.', 'Sí. Les eines de professor de Tuthor estan en beta gratuïta, sense targeta ni permanència.') },
      { q: T('¿Puedo descargar el registro de asistencia?', 'Puc descarregar el registre d’assistència?'), a: T('Sí: el parte se imprime o se guarda en PDF desde el propio navegador, por mes, por trimestre o del curso completo.', 'Sí: el full s’imprimeix o es desa en PDF des del mateix navegador, per mes, per trimestre o del curs complet.') },
      { q: T('¿Distingue faltas, retrasos y justificadas?', 'Distingeix faltes, retards i justificades?'), a: T('Sí, son los cuatro estados: presente, falta, retraso y justificada. El resumen del día te dice cuántos hay de cada.', 'Sí, són els quatre estats: present, falta, retard i justificada. El resum del dia et diu quants n’hi ha de cada.') },
      { q: T('¿Sustituye al programa oficial de mi centro?', 'Substitueix el programa oficial del meu centre?'), a: T('No pretende hacerlo: es tu cuaderno personal. Muchos profes lo usan para llevar su registro al día y pasar después lo que haga falta a la plataforma del centro.', 'No ho pretén: és el teu quadern personal. Molts professors l’utilitzen per portar el seu registre al dia i passar després el que calgui a la plataforma del centre.') },
    ],
    cta: ALTA,
    rel: ['cuaderno-de-notas', 'boletin-familias', 'plano-de-clase'],
  },
  {
    slug: 'cuaderno-de-notas',
    emoji: '📒',
    kicker: T('Cuaderno del profesor', 'Quadern del professor'),
    h1: T('Cuaderno de notas digital con tus propios porcentajes', 'Quadern de notes digital amb els teus propis percentatges'),
    sub: T('Tú pones los porcentajes; la media sale sola.', 'Tu poses els percentatges; la mitjana surt sola.'),
    intro: T(
      'Un cuaderno por columnas, como el de papel, pero que hace las cuentas solo. Le dices cuánto pesa cada cosa —el examen un 60 %, la libreta un 20 %, la actitud otro 20 %— y la media que ves ya es la tuya. Sin Excel, sin fórmulas y sin recalcular nada cuando cambias una nota.',
      'Un quadern per columnes, com el de paper, però que fa els comptes sol. Li dius quant pesa cada cosa —l’examen un 60 %, la llibreta un 20 %, l’actitud un altre 20 %— i la mitjana que veus ja és la teva. Sense Excel, sense fórmules i sense recalcular res quan canvies una nota.'
    ),
    puntos: [
      { e: '⚖️', t: T('Media ponderada automática', 'Mitjana ponderada automàtica'), d: T('Cada columna pesa lo que tú digas. La media de cada alumno se actualiza al momento.', 'Cada columna pesa el que tu diguis. La mitjana de cada alumne s’actualitza al moment.') },
      { e: '✅', t: T('Las notas de Tuthor entran solas', 'Les notes de Tuthor entren soles'), d: T('Si mandas un examen o un reto por Tuthor, ya está corregido: lo pasas al cuaderno con un botón en vez de teclear nota a nota.', 'Si envies un examen o un repte per Tuthor, ja està corregit: el passes al quadern amb un botó en lloc de teclejar nota a nota.') },
      { e: '🗓️', t: T('Por trimestres', 'Per trimestres'), d: T('Separa las evaluaciones y mira la media de cada trimestre o la del curso.', 'Separa les avaluacions i mira la mitjana de cada trimestre o la del curs.') },
      { e: '🖨️', t: T('En papel cuando lo necesites', 'En paper quan ho necessitis'), d: T('El cuaderno completo, listo para imprimir o guardar en PDF para la sesión de evaluación.', 'El quadern complet, llest per imprimir o desar en PDF per a la sessió d’avaluació.') },
      { e: '🔍', t: T('Cómo va cada alumno', 'Com va cada alumne'), d: T('Abre a uno y ves sus notas, su asistencia y qué ha practicado en Tuthor, materia a materia.', 'Obre’n un i veus les seves notes, la seva assistència i què ha practicat a Tuthor, matèria a matèria.') },
    ],
    pasos: [
      T('Crea tu clase y activa el módulo de Notas.', 'Crea la teva classe i activa el mòdul de Notes.'),
      T('Añade las columnas (examen, libreta, proyecto…) con su porcentaje.', 'Afegeix les columnes (examen, llibreta, projecte…) amb el seu percentatge.'),
      T('Pon las notas o pásalas desde los exámenes de Tuthor. La media sale sola.', 'Posa les notes o passa-les des dels exàmens de Tuthor. La mitjana surt sola.'),
    ],
    faq: [
      { q: T('¿Puedo dejar una nota vacía?', 'Puc deixar una nota buida?'), a: T('Sí. Vacío no es un cero: un alumno sin nota en una columna no ve bajar su media por eso.', 'Sí. Buit no és un zero: un alumne sense nota en una columna no veu baixar la seva mitjana per això.') },
      { q: T('¿Los alumnos ven mis notas?', 'Els alumnes veuen les meves notes?'), a: T('El cuaderno es tuyo. Lo que compartes con las familias lo decides tú con el boletín.', 'El quadern és teu. El que comparteixes amb les famílies ho decideixes tu amb el butlletí.') },
      { q: T('¿Cuánto cuesta?', 'Quant costa?'), a: T('Nada. Está en beta gratuita.', 'Res. Està en beta gratuïta.') },
    ],
    cta: ALTA,
    rel: ['boletin-familias', 'crear-examenes-online', 'pasar-lista'],
  },
  {
    slug: 'crear-examenes-online',
    emoji: '📝',
    kicker: T('Exámenes autocorregibles', 'Exàmens autocorregibles'),
    h1: T('Crea exámenes online que se corrigen solos', 'Crea exàmens en línia que es corregeixen sols'),
    sub: T('Lo escribes una vez, tus alumnos lo hacen online y la nota sale al entregar.', 'L’escrius una vegada, els teus alumnes el fan en línia i la nota surt en lliurar.'),
    intro: T(
      'Escribe tu examen una vez y úsalo todos los cursos. Tus alumnos lo hacen desde casa o en el aula, con el móvil o el ordenador, y Tuthor corrige solo las preguntas cerradas. Las de desarrollo las puntúas tú con la respuesta delante. Y si lo prefieres en papel, se imprime.',
      'Escriu el teu examen una vegada i fes-lo servir tots els cursos. Els teus alumnes el fan des de casa o a l’aula, amb el mòbil o l’ordinador, i Tuthor corregeix sol les preguntes tancades. Les de desenvolupament les puntues tu amb la resposta al davant. I si ho prefereixes en paper, s’imprimeix.'
    ),
    puntos: [
      { e: '🧩', t: T('Seis tipos de pregunta', 'Sis tipus de pregunta'), d: T('Tipo test, varias respuestas correctas, verdadero o falso, numérica, respuesta corta y desarrollo.', 'Tipus test, diverses respostes correctes, vertader o fals, numèrica, resposta curta i desenvolupament.') },
      { e: '🖍️', t: T('Con dibujos y fotos', 'Amb dibuixos i fotos'), d: T('Sube una imagen o dibuja en la pizarra del editor el triángulo, la gráfica o el esquema de la pregunta.', 'Puja una imatge o dibuixa a la pissarra de l’editor el triangle, la gràfica o l’esquema de la pregunta.') },
      { e: '⚡', t: T('Corrección automática', 'Correcció automàtica'), d: T('La nota sobre 10 sale al entregar. Tú solo revisas lo que sea de desarrollo.', 'La nota sobre 10 surt en lliurar. Tu només revises el que sigui de desenvolupament.') },
      { e: '🔒', t: T('Soluciones a salvo', 'Solucions a recer'), d: T('Las respuestas correctas no viajan con el examen: el alumno no puede verlas hasta haber entregado.', 'Les respostes correctes no viatgen amb l’examen: l’alumne no les pot veure fins que no ha lliurat.') },
      { e: '📚', t: T('Tu biblioteca, año tras año', 'La teva biblioteca, any rere any'), d: T('Guarda tus exámenes, cámbialos y vuelve a mandarlos. Editar uno no cambia las notas que ya pusiste.', 'Desa els teus exàmens, canvia’ls i torna’ls a enviar. Editar-ne un no canvia les notes que ja vas posar.') },
      { e: '🖨️', t: T('También en papel', 'També en paper'), d: T('Cualquier examen se imprime o se guarda en PDF para hacerlo en clase a boli.', 'Qualsevol examen s’imprimeix o es desa en PDF per fer-lo a classe amb bolígraf.') },
    ],
    pasos: [
      T('En tu panel de profesor, abre «Exámenes» y crea uno nuevo.', 'Al teu panell de professor, obre «Exàmens» i crea’n un de nou.'),
      T('Escribe las preguntas y marca las respuestas correctas.', 'Escriu les preguntes i marca les respostes correctes.'),
      T('Mándalo a tu clase con fecha límite. Las notas te llegan corregidas.', 'Envia’l a la teva classe amb data límit. Les notes t’arriben corregides.'),
    ],
    faq: [
      { q: T('¿Mis alumnos necesitan cuenta?', 'Els meus alumnes necessiten compte?'), a: T('Para entregarte un examen tuyo, sí: entran con una cuenta de Google y se unen a tu clase con un código. Es gratis para ellos. De esa cuenta se guardan el nombre, el correo y la foto. Si usan la del centro, quien administra Google allí tiene que haber permitido Tuthor. Para los juegos y tests de Tuthor no hace falta cuenta: basta un código y un nombre o apodo.', 'Per lliurar-te un examen teu, sí: entren amb un compte de Google i s’uneixen a la teva classe amb un codi. És gratis per a ells. D’aquest compte es desen el nom, el correu i la foto. Si fan servir el del centre, qui hi administra Google ha d’haver permès Tuthor. Per als jocs i tests de Tuthor no cal compte: n’hi ha prou amb un codi i un nom o sobrenom.') },
      { q: T('¿Y si no quiero crear el examen desde cero?', 'I si no vull crear l’examen des de zero?'), a: T('Puedes mandar como tarea cualquiera de los cientos de exámenes por tema que ya tiene Tuthor, de Primaria a Bachillerato.', 'Pots enviar com a tasca qualsevol dels centenars d’exàmens per tema que ja té Tuthor, de Primària a Batxillerat.') },
      { q: T('¿Las notas van al cuaderno?', 'Les notes van al quadern?'), a: T('Sí, con un botón pasan al cuaderno de notas de la clase.', 'Sí, amb un botó passen al quadern de notes de la classe.') },
    ],
    cta: ALTA,
    rel: ['deberes-online', 'cuaderno-de-notas', 'concurso-en-clase'],
  },
  {
    slug: 'concurso-en-clase',
    emoji: '🏆',
    kicker: T('Concurso de preguntas en directo', 'Concurs de preguntes en directe'),
    h1: T('Un concurso de preguntas en clase, con los móviles de tus alumnos', 'Un concurs de preguntes a classe, amb els mòbils dels teus alumnes'),
    sub: T('La pregunta en la pizarra, las respuestas en el móvil y el podio al final. Sin cuentas.', 'La pregunta a la pissarra, les respostes al mòbil i el podi al final. Sense comptes.'),
    intro: T(
      'Proyectas la pregunta en la pizarra digital y cada alumno responde desde su móvil, contra el reloj. Cuanto antes acierta, más puntos; al final, el podio. Funciona con los juegos de Tuthor de todas las materias, y tus alumnos no necesitan cuenta: entran con un código y su nombre.',
      'Projectes la pregunta a la pissarra digital i cada alumne respon des del seu mòbil, contra rellotge. Com més aviat encerta, més punts; al final, el podi. Funciona amb els jocs de Tuthor de totes les matèries, i els teus alumnes no necessiten compte: entren amb un codi i el seu nom.'
    ),
    puntos: [
      { e: '📺', t: T('Pregunta grande en la pizarra', 'Pregunta gran a la pissarra'), d: T('La pantalla del proyector enseña la pregunta, la cuenta atrás y el top 5 después de cada ronda.', 'La pantalla del projector mostra la pregunta, el compte enrere i el top 5 després de cada ronda.') },
      { e: '📱', t: T('Responden en el móvil', 'Responen al mòbil'), d: T('Cada alumno ve la pregunta del juego en su pantalla: en los juegos de mapa o de dibujo, toca directamente sobre el dibujo.', 'Cada alumne veu la pregunta del joc a la seva pantalla: en els jocs de mapa o de dibuix, toca directament sobre el dibuix.') },
      { e: '🔑', t: T('Sin cuentas ni apps', 'Sense comptes ni apps'), d: T('Entran en tuthor.es/reto con el código o el QR y escriben su nombre. Nada que instalar.', 'Entren a tuthor.es/reto amb el codi o el QR i escriuen el seu nom. Res a instal·lar.') },
      { e: '⏱️', t: T('Tú marcas el ritmo', 'Tu marques el ritme'), d: T('Eliges juego, nivel, número de preguntas y segundos por pregunta, y pasas a la siguiente cuando quieras.', 'Tries joc, nivell, nombre de preguntes i segons per pregunta, i passes a la següent quan vulguis.') },
      { e: '🏠', t: T('O de deberes', 'O de deures'), d: T('El mismo reto se puede mandar para casa: cada uno lo juega cuando puede y tú ves la nota de cada alumno.', 'El mateix repte es pot enviar per a casa: cadascú el juga quan pot i tu veus la nota de cada alumne.') },
    ],
    pasos: [
      T('En tu panel, «Jugar con la clase»: elige el juego.', 'Al teu panell, «Jugar amb la classe»: tria el joc.'),
      T('Pulsa «Empezar en directo» y proyecta el código.', 'Prem «Començar en directe» i projecta el codi.'),
      T('Tus alumnos entran desde el móvil y empieza el concurso.', 'Els teus alumnes entren des del mòbil i comença el concurs.'),
    ],
    faq: [
      { q: T('¿De qué materias hay preguntas?', 'De quines matèries hi ha preguntes?'), a: T('Casi cien juegos: historia, geografía, matemáticas, física, química, biología, lengua, inglés, música, arte y más.', 'Gairebé cent jocs: història, geografia, matemàtiques, física, química, biologia, llengua, anglès, música, art i més.') },
      { q: T('¿Puedo usar mis propias preguntas?', 'Puc fer servir les meves pròpies preguntes?'), a: T('El concurso en directo funciona con los juegos de Tuthor. Tus propios exámenes los puedes mandar como tarea y se corrigen solos.', 'El concurs en directe funciona amb els jocs de Tuthor. Els teus propis exàmens els pots enviar com a tasca i es corregeixen sols.') },
      { q: T('¿Cuántos alumnos pueden jugar a la vez?', 'Quants alumnes poden jugar alhora?'), a: T('Una clase entera sin problema: hasta doscientos por reto.', 'Una classe sencera sense problema: fins a dos-cents per repte.') },
      { q: T('¿Es gratis?', 'És gratis?'), a: T('Sí, para ti y para tus alumnos.', 'Sí, per a tu i per als teus alumnes.') },
    ],
    cta: { to: '/profesores#retos', label: T('Ver cómo funciona', 'Veure com funciona') },
    rel: ['juegos-para-proyectar', 'escape-room-educativo', 'deberes-online'],
  },
  {
    slug: 'deberes-online',
    emoji: '🏠',
    kicker: T('Tareas para casa', 'Tasques per a casa'),
    h1: T('Manda deberes online y mira quién los ha hecho', 'Envia deures en línia i mira qui els ha fet'),
    sub: T('Mandas un juego o un examen y ves quién lo ha hecho y con qué nota.', 'Envies un joc o un examen i veus qui l’ha fet i amb quina nota.'),
    intro: T(
      'Elige un juego, un examen por tema o uno que hayas escrito tú, ponle fecha límite y mándalo a toda la clase o a alumnos concretos. La tarea se marca como hecha sola cuando el alumno la juega, y en tu panel ves de un vistazo quién la ha hecho, qué nota ha sacado y quién todavía no ha entrado.',
      'Tria un joc, un examen per tema o un que hagis escrit tu, posa-li data límit i envia’l a tota la classe o a alumnes concrets. La tasca es marca com a feta sola quan l’alumne la juga, i al teu panell veus d’un cop d’ull qui l’ha feta, quina nota ha tret i qui encara no ha entrat.'
    ),
    puntos: [
      { e: '🎮', t: T('Deberes que apetece hacer', 'Deures que ve de gust fer'), d: T('Un juego de mapas, de fracciones o de la tabla periódica en vez de otra ficha. Mismo contenido, más ganas.', 'Un joc de mapes, de fraccions o de la taula periòdica en lloc d’una altra fitxa. El mateix contingut, més ganes.') },
      { e: '🎯', t: T('A toda la clase o a uno', 'A tota la classe o a un'), d: T('Refuerzo para quien lo necesita y ampliación para quien va sobrado, sin que se note.', 'Reforç per a qui ho necessita i ampliació per a qui va sobrat, sense que es noti.') },
      { e: '📊', t: T('Lo ves todo en un panel', 'Ho veus tot en un panell'), d: T('Hecha, pendiente o fuera de plazo, con la nota de cada uno.', 'Feta, pendent o fora de termini, amb la nota de cadascú.') },
      { e: '🗒️', t: T('Un solo sitio para el alumno', 'Un sol lloc per a l’alumne'), d: T('En su perfil ve sus tareas pendientes y hechas con la fecha límite bien visible. Nada se pierde en un chat.', 'Al seu perfil veu les seves tasques pendents i fetes amb la data límit ben visible. Res es perd en un xat.') },
      { e: '✍️', t: T('También tareas libres', 'També tasques lliures'), d: T('«Leer el capítulo 3», «traer la maqueta»: escribe cualquier tarea y tus alumnos la marcan.', '«Llegir el capítol 3», «portar la maqueta»: escriu qualsevol tasca i els teus alumnes la marquen.') },
    ],
    pasos: [
      T('Crea tu clase: tus alumnos se unen con un código.', 'Crea la teva classe: els teus alumnes s’uneixen amb un codi.'),
      T('Elige qué mandar y la fecha límite.', 'Tria què enviar i la data límit.'),
      T('Mira en el panel quién lo ha hecho y con qué nota.', 'Mira al panell qui ho ha fet i amb quina nota.'),
    ],
    faq: [
      { q: T('¿Y si mis alumnos no tienen cuenta?', 'I si els meus alumnes no tenen compte?'), a: T('Para los retos de deberes no la necesitan: entran con un código y su nombre. Para las tareas de la clase se unen con un código; es gratis.', 'Per als reptes de deures no la necessiten: entren amb un codi i el seu nom. Per a les tasques de la classe s’uneixen amb un codi; és gratis.') },
      { q: T('¿Funciona con Google Classroom?', 'Funciona amb Google Classroom?'), a: T('Puedes pegar el enlace de cualquier juego o reto en Classroom, Moodle o el aula virtual de tu centro.', 'Pots enganxar l’enllaç de qualsevol joc o repte a Classroom, Moodle o l’aula virtual del teu centre.') },
      { q: T('¿Cuánto cuesta?', 'Quant costa?'), a: T('Es gratis.', 'És gratis.') },
    ],
    cta: ALTA,
    rel: ['crear-examenes-online', 'concurso-en-clase', 'cuaderno-de-notas'],
  },
  {
    slug: 'escape-room-educativo',
    emoji: '🔐',
    kicker: T('Escape rooms para clase', 'Escape rooms per a classe'),
    h1: T('Escape rooms educativos gratis para jugar con toda la clase', 'Escape rooms educatius gratis per jugar amb tota la classe'),
    sub: T('Proyéctalo y que toda la clase resuelva las salas en grupo. Gratis y sin registro.', 'Projecta’l i que tota la classe resolgui les sales en grup. Gratis i sense registre.'),
    intro: T(
      'Una actividad diferente para el último día antes de vacaciones, una sesión de repaso o una guardia: proyectas el escape room y la clase entera discute, prueba y resuelve las salas en grupo. Uno maneja el ordenador y todos piensan. Sin registros, sin preparar nada y con solucionario para el profe.',
      'Una activitat diferent per a l’últim dia abans de vacances, una sessió de repàs o una guàrdia: projectes l’escape room i la classe sencera discuteix, prova i resol les sales en grup. Un porta l’ordinador i tothom pensa. Sense registres, sense preparar res i amb solucionari per al professor.'
    ),
    puntos: [
      { e: '❄️', temporada: 'navidad', t: T('El Taller Congelado (Navidad)', 'El Taller Glaçat (Nadal)'), d: T('La máquina de los regalos se ha congelado. Seis salas de ciencias, matemáticas, arte y geografía, con tres niveles: Primaria, ESO y Experto. Versión exprés de 20 minutos o completa de 40.', 'La màquina dels regals s’ha glaçat. Sis sales de ciències, matemàtiques, art i geografia, amb tres nivells: Primària, ESO i Expert. Versió exprés de 20 minuts o completa de 40.') },
      { e: '📜', t: T('El Códice Robado (Historia)', 'El Còdex Robat (Història)'), d: T('Alguien ha robado las páginas de la crónica de España: seis salas de la Prehistoria a la Transición y un sospechoso que descubrir. Para ESO, 45 minutos.', 'Algú ha robat les pàgines de la crònica d’Espanya: sis sales de la Prehistòria a la Transició i un sospitós per descobrir. Per a ESO, 45 minuts. Només en castellà.') },
      { e: '🧠', t: T('Salas que se resuelven pensando', 'Sales que es resolen pensant'), d: T('Nada de copiar códigos letra a letra: colocar, ordenar, pintar y razonar con lo que se ha estudiado. Cada sala es contenido del currículo.', 'Res de copiar codis lletra a lletra: col·locar, ordenar, pintar i raonar amb el que s’ha estudiat. Cada sala és contingut del currículum.') },
      { e: '💡', t: T('Pistas y solucionario', 'Pistes i solucionari'), d: T('Tres pistas por sala por si la clase se atasca, y un solucionario para el profe en la portada.', 'Tres pistes per sala per si la classe s’encalla, i un solucionari per al professor a la portada.') },
      { e: '⏰', t: T('Contra el reloj', 'Contra rellotge'), d: T('Cuenta atrás en pantalla y cada fallo resta tiempo: la tensión justa para que toda la clase se implique.', 'Compte enrere a la pantalla i cada error resta temps: la tensió justa perquè tota la classe s’impliqui.') },
    ],
    pasos: [
      T('Abre el escape room en el ordenador del aula y proyéctalo.', 'Obre l’escape room a l’ordinador de l’aula i projecta’l.'),
      T('Elige nivel y duración (en el de Navidad).', 'Tria nivell i durada (en el de Nadal).'),
      T('Un alumno maneja; la clase decide. A escapar.', 'Un alumne porta l’ordinador; la classe decideix. A escapar!'),
    ],
    faq: [
      { q: T('¿Hace falta registrarse?', 'Cal registrar-se?'), a: T('No. Se juega directamente desde la web, gratis.', 'No. Es juga directament des del web, gratis.') },
      { q: T('¿Se puede jugar por equipos?', 'Es pot jugar per equips?'), a: T('Sí: cada equipo en un ordenador o tableta, y gana el que escape con más tiempo de sobra. La partida se guarda si hay que parar.', 'Sí: cada equip en un ordinador o tauleta, i guanya el que escapi amb més temps de sobres. La partida es desa si cal parar.') },
      { q: T('¿Para qué edades?', 'Per a quines edats?'), a: T('El de Navidad tiene niveles de Primaria, ESO y uno Experto para los mayores. El de historia es para ESO.', 'El de Nadal té nivells de Primària, ESO i un d’Expert per als grans. El d’història és per a ESO.') },
    ],
    cta: { to: '/juegos/taller-congelado', temporada: 'navidad', label: T('Jugar El Taller Congelado', 'Jugar El Taller Glaçat') },
    cta2: { to: '/juegos/codice-robado', label: T('Jugar El Códice Robado', 'Jugar El Còdex Robat'), soloEs: true },
    libre: true,
    rel: ['juegos-para-proyectar', 'concurso-en-clase', 'plano-de-clase'],
  },
  {
    slug: 'juegos-para-proyectar',
    emoji: '📽️',
    kicker: T('Para la pizarra digital', 'Per a la pissarra digital'),
    h1: T('Juegos educativos para proyectar en clase', 'Jocs educatius per projectar a classe'),
    sub: T('Más de 100 juegos de todas las materias. Abres, proyectas y a jugar.', 'Més de 100 jocs de totes les matèries. Obres, projectes i a jugar.'),
    intro: T(
      'Más de cien juegos gratis pensados para jugarse también en la pizarra digital: un alumno sale, toca, y la clase entera dice si está bien. Mapas, fracciones, la célula, la tabla periódica, sintaxis, inglés, música… Sin registros. Abres, proyectas y a jugar.',
      'Més de cent jocs gratis pensats per jugar-se també a la pissarra digital: un alumne surt, toca, i la classe sencera diu si està bé. Mapes, fraccions, la cèl·lula, la taula periòdica, sintaxi, anglès, música… Sense registres. Obres, projectes i a jugar.'
    ),
    puntos: [
      { e: '🗺️', t: T('De todas las materias', 'De totes les matèries'), d: T('Historia, geografía, matemáticas, física, química, biología, lengua, inglés, música, arte, filosofía y economía, de Primaria a Bachillerato.', 'Història, geografia, matemàtiques, física, química, biologia, llengua, anglès, música, art, filosofia i economia, de Primària a Batxillerat.') },
      { e: '👆', t: T('Se juegan tocando', 'Es juguen tocant'), d: T('Colocar en el mapa, construir la molécula, ajustar la gráfica: mecánicas visuales que se entienden desde el fondo del aula.', 'Col·locar al mapa, construir la molècula, ajustar la gràfica: mecàniques visuals que s’entenen des del fons de l’aula.') },
      { e: '🎚️', t: T('Con niveles', 'Amb nivells'), d: T('Fácil, medio y difícil en la mayoría, para adaptarlos al grupo.', 'Fàcil, mitjà i difícil en la majoria, per adaptar-los al grup.') },
      { e: '🏆', t: T('Y si quieres, en concurso', 'I si vols, en concurs'), d: T('Con cuenta de profe, el mismo juego se convierte en un concurso en directo con los móviles de tus alumnos.', 'Amb compte de professor, el mateix joc es converteix en un concurs en directe amb els mòbils dels teus alumnes.') },
      { e: '📄', t: T('Cada juego con su ficha', 'Cada joc amb la seva fitxa'), d: T('Qué trabaja, para qué curso y cómo jugarlo también en papel, en la ficha de cada juego.', 'Què treballa, per a quin curs i com jugar-lo també en paper, a la fitxa de cada joc.') },
    ],
    pasos: [
      T('Busca el tema que estás dando.', 'Cerca el tema que estàs fent.'),
      T('Abre el juego y proyéctalo a pantalla completa.', 'Obre el joc i projecta’l a pantalla completa.'),
      T('Saca alumnos a la pizarra o deja que la clase vote la respuesta.', 'Treu alumnes a la pissarra o deixa que la classe voti la resposta.'),
    ],
    faq: [
      { q: T('¿Necesito cuenta?', 'Necessito compte?'), a: T('No, todos los juegos se juegan sin registrarse.', 'No, tots els jocs es juguen sense registrar-se.') },
      { q: T('¿Los puedo poner en mi aula virtual?', 'Els puc posar a la meva aula virtual?'), a: T('Sí. En la portada de cada juego, «Enviar a mi clase» te da el enlace, un QR y el código para insertarlo en una página de tu aula virtual o de tu blog.', 'Sí. A la portada de cada joc, «Enviar a la meva classe» et dona l’enllaç, un QR i el codi per inserir-lo en una pàgina de la teva aula virtual o del teu blog.') },
      { q: T('¿Funcionan en la tableta o el móvil?', 'Funcionen a la tauleta o al mòbil?'), a: T('Sí, en cualquier navegador: ordenador, pizarra digital, tableta o móvil.', 'Sí, en qualsevol navegador: ordinador, pissarra digital, tauleta o mòbil.') },
      { q: T('¿Dónde veo qué trabaja cada juego?', 'On veig què treballa cada joc?'), a: T('En la guía de juegos, con la ficha pedagógica de cada uno.', 'A la guia de jocs, amb la fitxa pedagògica de cadascun.') },
    ],
    cta: { to: '/', label: T('Ver todos los juegos', 'Veure tots els jocs') },
    cta2: { to: '/info/juegos', label: T('Guía de juegos para profes', 'Guia de jocs per a professors') },
    libre: true,
    rel: ['concurso-en-clase', 'escape-room-educativo', 'plano-de-clase'],
  },
  {
    slug: 'plano-de-clase',
    emoji: '🏫',
    kicker: T('Plano de clase y sorteos', 'Plànol de classe i sortejos'),
    h1: T('El plano de tu clase en el móvil: sitios, sorteos y quién sale a la pizarra', 'El plànol de la teva classe al mòbil: llocs, sortejos i qui surt a la pissarra'),
    sub: T('Sienta a cada uno, sortea los sitios y elige quién sale a la pizarra.', 'Asseu cadascú, sorteja els llocs i tria qui surt a la pissarra.'),
    intro: T(
      'Monta el plano de tu aula, sienta a cada alumno con un toque y cámbialos de sitio cuando haga falta. Sortea los sitios, elige al azar quién sale a la pizarra sin repetir siempre a los mismos y suma puntos a quien participa. Toca una mesa y ves ahí mismo cómo va ese alumno.',
      'Munta el plànol de la teva aula, asseu cada alumne amb un toc i canvia’ls de lloc quan calgui. Sorteja els llocs, tria a l’atzar qui surt a la pissarra sense repetir sempre els mateixos i suma punts a qui participa. Toca una taula i veus allà mateix com va aquell alumne.'
    ),
    puntos: [
      { e: '🗺️', t: T('Tu aula, tal como es', 'La teva aula, tal com és'), d: T('Ajustas las filas y columnas de mesas a las de tu aula, con la pizarra marcada para saber hacia dónde mira.', 'Ajustes les files i columnes de taules a les de la teva aula, amb la pissarra marcada per saber cap on mira.') },
      { e: '🎲', t: T('Sorteo de sitios', 'Sorteig de llocs'), d: T('Un botón y los mezcla todos. Ideal para el primer día o para cambiar a mitad de trimestre.', 'Un botó i els barreja tots. Ideal per al primer dia o per canviar a mig trimestre.') },
      { e: '🙋', t: T('¿Quién sale a la pizarra?', 'Qui surt a la pissarra?'), d: T('Elige un alumno al azar, sin que salgan siempre los mismos.', 'Tria un alumne a l’atzar, sense que surtin sempre els mateixos.') },
      { e: '⭐', t: T('Modo puntos', 'Mode punts'), d: T('Suma o resta puntos a cada alumno tocando su mesa. Quedan apuntados como observaciones, con fecha.', 'Suma o resta punts a cada alumne tocant la seva taula. Queden apuntats com a observacions, amb data.') },
      { e: '👀', t: T('Ficha de cada alumno', 'Fitxa de cada alumne'), d: T('Toca su mesa y ves sus notas, faltas y lo que ha practicado.', 'Toca la seva taula i veus les seves notes, faltes i el que ha practicat.') },
    ],
    pasos: [
      T('Crea tu clase y añade a tus alumnos (con el nombre basta).', 'Crea la teva classe i afegeix els teus alumnes (n’hi ha prou amb el nom).'),
      T('Abre el plano y ajusta las filas y columnas.', 'Obre el plànol i ajusta les files i columnes.'),
      T('Sienta a cada uno o sortea los sitios.', 'Asseu cadascun o sorteja els llocs.'),
    ],
    faq: [
      { q: T('¿Funciona en el móvil?', 'Funciona al mòbil?'), a: T('Sí, está pensado para usarlo con el móvil en la mano mientras das clase.', 'Sí, està pensat per fer-lo servir amb el mòbil a la mà mentre fas classe.') },
      { q: T('¿Mis alumnos tienen que registrarse?', 'Els meus alumnes s’han de registrar?'), a: T('No: puedes apuntarlos solo con su nombre.', 'No: pots apuntar-los només amb el seu nom.') },
      { q: T('¿Es gratis?', 'És gratis?'), a: T('Sí, en beta gratuita.', 'Sí, en beta gratuïta.') },
    ],
    cta: ALTA,
    rel: ['pasar-lista', 'concurso-en-clase', 'cuaderno-de-notas'],
  },
  {
    slug: 'boletin-familias',
    emoji: '👪',
    kicker: T('Informe para familias', 'Informe per a famílies'),
    h1: T('Boletín de notas para las familias, listo para imprimir', 'Butlletí de notes per a les famílies, llest per imprimir'),
    sub: T('Notas, asistencia y observaciones de un alumno en una página, lista para la tutoría.', 'Notes, assistència i observacions d’un alumne en una pàgina, llesta per a la tutoria.'),
    intro: T(
      'Para la tutoría con los padres: un resumen de una página por alumno con sus notas, su asistencia y las observaciones del trimestre que quieras compartir. Sale solo de lo que ya llevas en Tuthor, así que no tienes que preparar nada: eliges al alumno y el periodo, y lo imprimes o lo guardas en PDF.',
      'Per a la tutoria amb els pares: un resum d’una pàgina per alumne amb les seves notes, la seva assistència i les observacions del trimestre que vulguis compartir. Surt sol del que ja portes a Tuthor, així que no has de preparar res: tries l’alumne i el període, i l’imprimeixes o el deses en PDF.'
    ),
    puntos: [
      { e: '📒', t: T('Notas y media', 'Notes i mitjana'), d: T('Las del cuaderno, con tus porcentajes ya aplicados.', 'Les del quadern, amb els teus percentatges ja aplicats.') },
      { e: '📋', t: T('Asistencia', 'Assistència'), d: T('Faltas, retrasos y justificadas del periodo.', 'Faltes, retards i justificades del període.') },
      { e: '🗒️', t: T('Tus observaciones', 'Les teves observacions'), d: T('Las que decidas compartir, con su fecha. Las privadas no salen en la hoja.', 'Les que decideixis compartir, amb la seva data. Les privades no surten al full.') },
      { e: '📄', t: T('Una página, en PDF', 'Una pàgina, en PDF'), d: T('Pensado para imprimir o mandar por correo a la familia.', 'Pensat per imprimir o enviar per correu a la família.') },
    ],
    pasos: [
      T('Lleva tus notas, asistencia y observaciones en Tuthor.', 'Porta les teves notes, assistència i observacions a Tuthor.'),
      T('Abre el boletín del alumno y elige el periodo.', 'Obre el butlletí de l’alumne i tria el període.'),
      T('Imprímelo o guárdalo en PDF.', 'Imprimeix-lo o desa’l en PDF.'),
    ],
    faq: [
      { q: T('¿Lo pueden ver las familias desde casa?', 'El poden veure les famílies des de casa?'), a: T('El boletín lo compartes tú: impreso o en PDF. No se publica en ningún sitio.', 'El butlletí el comparteixes tu: imprès o en PDF. No es publica enlloc.') },
      { q: T('¿Es gratis?', 'És gratis?'), a: T('Sí, como el resto de herramientas de profesor durante la beta.', 'Sí, com la resta d’eines de professor durant la beta.') },
    ],
    cta: ALTA,
    rel: ['cuaderno-de-notas', 'pasar-lista', 'plano-de-clase'],
  },
]

export const LANDING_PROFE = Object.fromEntries(LANDINGS_PROFE.map(l => [l.slug, l]))
