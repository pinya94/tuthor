import PaginaLegal from '../components/PaginaLegal'

// Todo lo que se dice aquí tiene que ser verdad en el código. Si se empieza a
// guardar un dato nuevo o se añade un proveedor, se actualiza esta página (en
// los tres idiomas) en el mismo cambio.
const SECCIONES = [
  {
    t: { es: '1. Quién responde de tus datos', en: '1. Who is responsible for your data', ca: '1. Qui respon de les teves dades' },
    p: {
      es: 'El responsable del tratamiento es {titular}. Para cualquier cosa sobre tus datos, escribe a {email}.',
      en: 'The data controller is {titular}. For anything about your data, write to {email}.',
      ca: 'El responsable del tractament és {titular}. Per a qualsevol cosa sobre les teves dades, escriu a {email}.',
    },
  },
  {
    t: { es: '2. Qué datos guardamos', en: '2. What data we store', ca: '2. Quines dades desem' },
    p: {
      es: `• Si no tienes cuenta: al jugar una partida o entrar en la tienda se crea un identificador aleatorio. Con él sumas puntos al ranking con un apodo automático y se decide qué sale en tu caja sorpresa. No sabemos quién eres.
• Si creas una cuenta con Google: nombre, correo, foto, idioma, última conexión y tus partidas, resultados, monedas, rachas, lo que tienes y llevas puesto de la tienda y el premio de tu caja sorpresa.
• Rankings: son públicos y solo enseñan los puntos, un dibujo y tu nombre de pila (o un apodo automático si juegas sin cuenta). Nunca tus apellidos ni tu foto. Además, en Tuthor Time escribes tú el apodo con el que guardas la puntuación.
• Si entras en un reto de clase con un código: el apodo o el nombre que escribas, un identificador de tu dispositivo, tus puntos y tus respuestas. Los ve el profesor, y quien tenga el código puede ver el marcador.
• Si estás en una clase: tu profesor ve tu nombre, tu progreso y tus entregas, y puede apuntar asistencia y notas.
• Si eres profesor: los datos de tu solicitud (nombre, correo, centro, etapa y materias) y lo que guardes en tu panel.
• Si nos escribes o envías una opinión: lo que pongas en el formulario.
• Si en su día contrataste un plan: los datos de esa suscripción. El pago lo gestiona Stripe y no vemos tu tarjeta.
• Voz en «Dilo en Inglés», solo si pulsas el micrófono: la convierte en texto el servicio de tu navegador (Google en Chrome, Microsoft en Edge). No recibimos ni guardamos el audio. Solo guardamos las frases no aceptadas si marcas la casilla para adjuntarlas a tu opinión.
• Micrófono en «Toca con la Orquesta»: el sonido se analiza en tu dispositivo. No se graba ni se envía.
• Recuentos de uso: cuántas veces se juega cada juego y en qué nivel, y desde dónde y hasta qué paso llega quien va a crear su cuenta, sin decir quién.`,
      en: `• If you do not have an account: when you play a game or visit the shop, a random identifier is created. It adds your points to the leaderboard under an automatic nickname and decides what is in your surprise box. We do not know who you are.
• If you create an account with Google: name, email, photo, language, last sign-in and your games, results, coins, streaks, the shop items you own and wear, and the prize from your surprise box.
• Leaderboards are public and only show points, a drawing and your first name (or an automatic nickname if you play without an account). Never your surname or photo. Also, in Tuthor Time you type the nickname your score is saved under.
• If you join a class challenge with a code: the nickname or name you type, an identifier for your device, your points and your answers. Your teacher sees them, and anyone with the code can see the scoreboard.
• If you are in a class: your teacher sees your name, progress and submissions, and can record attendance and grades.
• If you are a teacher: the details in your application (name, email, school, stage and subjects) and whatever you store in your dashboard.
• If you write to us or send feedback: what you put in the form.
• If you once bought a plan: the details of that subscription. Stripe handles payment and we never see your card.
• Voice in “Dilo en Inglés”, only if you press the microphone: your browser’s service turns it into text (Google in Chrome, Microsoft in Edge). We neither receive nor store the audio. We only store rejected sentences if you tick the box to attach them to your feedback.
• Microphone in “Play with the Orchestra”: the sound is analysed on your device. It is not recorded or sent.
• Usage counts: how many times each game is played and at what level, and where people start signing up and how far they get, without saying who.`,
      ca: `• Si no tens compte: en jugar una partida o entrar a la botiga es crea un identificador aleatori. Amb ell sumes punts al rànquing amb un àlies automàtic i es decideix què surt a la teva caixa sorpresa. No sabem qui ets.
• Si crees un compte amb Google: nom, correu, foto, idioma, última connexió i les teves partides, resultats, monedes, ratxes, el que tens i portes posat de la botiga i el premi de la teva caixa sorpresa.
• Rànquings: són públics i només mostren els punts, un dibuix i el teu nom de pila (o un àlies automàtic si jugues sense compte). Mai els teus cognoms ni la teva foto. A més, a Tuthor Time escrius tu l’àlies amb què deses la puntuació.
• Si entres en un repte de classe amb un codi: l’àlies o el nom que escriguis, un identificador del teu dispositiu, els teus punts i les teves respostes. Els veu el professor, i qui tingui el codi pot veure el marcador.
• Si ets en una classe: el teu professor veu el teu nom, el teu progrés i els teus lliuraments, i pot apuntar assistència i notes.
• Si ets professor: les dades de la teva sol·licitud (nom, correu, centre, etapa i matèries) i el que desis al teu tauler.
• Si ens escrius o envies una opinió: el que posis al formulari.
• Si en el seu moment vas contractar un pla: les dades d’aquesta subscripció. El pagament el gestiona Stripe i no veiem la teva targeta.
• Veu a «Dilo en Inglés», només si prems el micròfon: la converteix en text el servei del teu navegador (Google a Chrome, Microsoft a Edge). No rebem ni desem l’àudio. Només desem les frases no acceptades si marques la casella per adjuntar-les a la teva opinió.
• Micròfon a «Toca amb l’Orquestra»: el so s’analitza al teu dispositiu. No es grava ni s’envia.
• Recomptes d’ús: quantes vegades es juga cada joc i en quin nivell, i des d’on i fins a quin pas arriba qui va a crear el seu compte, sense dir qui.`,
    },
  },
  {
    t: { es: '3. Para qué los usamos', en: '3. What we use them for', ca: '3. Per a què les fem servir' },
    p: {
      es: `• Para que funcionen tu cuenta, tus clases y los rankings (base: prestarte el servicio que pides).
• Para evitar trampas y abusos, saber qué juegos se usan y contar las visitas sin cookies con Vercel Analytics (base: interés legítimo).
• Para medir con más detalle el uso con Google Analytics, solo si lo aceptas (base: consentimiento).
• Para enviarte novedades por correo, solo si lo pides. Te das de baja en tu perfil o respondiendo al correo (base: consentimiento).
No vendemos tus datos, no hacemos perfiles publicitarios y no tomamos decisiones automáticas sobre ti.`,
      en: `• To run your account, your classes and the leaderboards (basis: providing the service you ask for).
• To prevent cheating and abuse, know which games are used and count visits without cookies using Vercel Analytics (basis: legitimate interest).
• To measure use in more detail with Google Analytics, only if you accept (basis: consent).
• To email you news, only if you ask for it. Unsubscribe in your profile or by replying to the email (basis: consent).
We do not sell your data, build advertising profiles or make automated decisions about you.`,
      ca: `• Perquè funcionin el teu compte, les teves classes i els rànquings (base: prestar-te el servei que demanes).
• Per evitar trampes i abusos, saber quins jocs es fan servir i comptar les visites sense galetes amb Vercel Analytics (base: interès legítim).
• Per mesurar amb més detall l’ús amb Google Analytics, només si ho acceptes (base: consentiment).
• Per enviar-te novetats per correu, només si ho demanes. Et dones de baixa al teu perfil o responent el correu (base: consentiment).
No venem les teves dades, no fem perfils publicitaris i no prenem decisions automàtiques sobre tu.`,
    },
  },
  {
    t: { es: '4. Menores', en: '4. Children', ca: '4. Menors' },
    p: {
      es: 'Se puede jugar sin cuenta y sin dar ningún dato. Si tienes menos de 14 años, la cuenta debe crearla contigo tu madre, padre o tutor. Si crees que un menor ha creado una cuenta sin permiso, escríbenos a {email} y la borraremos.',
      en: 'You can play without an account and without giving any data. If you are under 14, a parent or guardian must create the account with you. If you think a child has created an account without permission, write to {email} and we will delete it.',
      ca: 'Es pot jugar sense compte i sense donar cap dada. Si tens menys de 14 anys, el compte l’ha de crear amb tu la teva mare, pare o tutor. Si creus que un menor ha creat un compte sense permís, escriu-nos a {email} i l’esborrarem.',
    },
  },
  {
    t: { es: '5. Uso en clase', en: '5. Use in class', ca: '5. Ús a classe' },
    p: {
      es: 'Cuando un centro usa Tuthor con su alumnado, quien decide sobre esos datos es normalmente el centro. Antes de apuntar nombres, notas o asistencia, el profesor debe consultarlo con su centro. Recomendamos que el alumnado use apodos y los retos con código, que no necesitan cuenta. Si el centro necesita un contrato de encargo de tratamiento, puede pedirlo en {email}.',
      en: 'When a school uses Tuthor with its students, the school is normally the one deciding about that data. Teachers should check with their school before recording names, grades or attendance. We recommend that students use nicknames and code-based challenges, which need no account. If the school needs a data processing agreement, it can ask at {email}.',
      ca: 'Quan un centre fa servir Tuthor amb el seu alumnat, qui decideix sobre aquestes dades és normalment el centre. Abans d’apuntar noms, notes o assistència, el professor ho ha de consultar amb el seu centre. Recomanem que l’alumnat faci servir àlies i els reptes amb codi, que no necessiten compte. Si el centre necessita un contracte d’encàrrec de tractament, el pot demanar a {email}.',
    },
  },
  {
    t: { es: '6. Cookies', en: '6. Cookies', ca: '6. Galetes' },
    p: {
      es: `• Necesarias: guardan tu sesión, tus preferencias y tu elección sobre las cookies.
• Analítica (Google Analytics): no se carga hasta que la aceptas.
No usamos cookies de publicidad. Puedes cambiar de opinión cuando quieras con el botón «Cookies» del pie de página.`,
      en: `• Necessary: they keep your session, your preferences and your cookie choice.
• Analytics (Google Analytics): not loaded until you accept.
We do not use advertising cookies. You can change your mind at any time with the “Cookies” button in the footer.`,
      ca: `• Necessàries: desen la teva sessió, les teves preferències i la teva elecció sobre les galetes.
• Analítica (Google Analytics): no es carrega fins que l’acceptes.
No fem servir galetes de publicitat. Pots canviar d’opinió quan vulguis amb el botó «Galetes» del peu de pàgina.`,
    },
  },
  {
    t: { es: '7. Quién más interviene', en: '7. Who else is involved', ca: '7. Qui més hi intervé' },
    p: {
      es: 'Usamos estos proveedores: Google (Firebase para las cuentas y la base de datos, Fonts para las letras, Gmail para el correo y Analytics si lo aceptas), Vercel (alojamiento y recuento de visitas), Flagcdn (imágenes de banderas) y Stripe (suscripciones antiguas). Al cargar la web reciben datos técnicos como tu dirección IP. Algunos pueden tratar datos fuera de la Unión Europea, con las garantías previstas en el RGPD, como las cláusulas contractuales tipo. No cedemos tus datos a nadie más, salvo obligación legal.',
      en: 'We use these providers: Google (Firebase for accounts and the database, Fonts for typefaces, Gmail for email, and Analytics if you accept), Vercel (hosting and visit counts), Flagcdn (flag images) and Stripe (old subscriptions). When the site loads they receive technical data such as your IP address. Some may process data outside the European Union, with the safeguards set out in the GDPR, such as standard contractual clauses. We do not share your data with anyone else unless the law requires it.',
      ca: 'Fem servir aquests proveïdors: Google (Firebase per als comptes i la base de dades, Fonts per a les lletres, Gmail per al correu i Analytics si ho acceptes), Vercel (allotjament i recompte de visites), Flagcdn (imatges de banderes) i Stripe (subscripcions antigues). En carregar el web reben dades tècniques com la teva adreça IP. Alguns poden tractar dades fora de la Unió Europea, amb les garanties previstes al RGPD, com les clàusules contractuals tipus. No cedim les teves dades a ningú més, tret d’obligació legal.',
    },
  },
  {
    t: { es: '8. Cuánto tiempo y cómo borrarlos', en: '8. How long, and how to delete them', ca: '8. Quant de temps i com esborrar-les' },
    p: {
      es: 'Guardamos los datos de tu cuenta mientras la tengas. Para borrarla con todo lo asociado, escribe a {email} desde el correo de la cuenta. El profesor puede borrar en cualquier momento sus retos y los apodos de sus alumnos.',
      en: 'We keep your account data for as long as you have the account. To delete it and everything linked to it, write to {email} from the account’s email address. Teachers can delete their challenges and their students’ nicknames at any time.',
      ca: 'Desem les dades del teu compte mentre el tinguis. Per esborrar-lo amb tot el que hi està associat, escriu a {email} des del correu del compte. El professor pot esborrar en qualsevol moment els seus reptes i els àlies dels seus alumnes.',
    },
  },
  {
    t: { es: '9. Tus derechos', en: '9. Your rights', ca: '9. Els teus drets' },
    p: {
      es: 'Puedes pedir ver tus datos, corregirlos, borrarlos, llevártelos, limitar su uso u oponerte a él, y retirar tu consentimiento cuando quieras. Escríbenos a {email} y contestaremos en un mes como máximo. Si no quedas conforme, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
      en: 'You can ask to see, correct, delete or take your data with you, to restrict or object to its use, and withdraw your consent at any time. Write to {email} and we will reply within one month. If you are not satisfied, you can complain to the Spanish Data Protection Agency (aepd.es).',
      ca: 'Pots demanar veure les teves dades, corregir-les, esborrar-les, emportar-te-les, limitar-ne l’ús o oposar-t’hi, i retirar el teu consentiment quan vulguis. Escriu-nos a {email} i respondrem en un mes com a màxim. Si no hi estàs conforme, pots reclamar davant l’Agència Espanyola de Protecció de Dades (aepd.es).',
    },
  },
  {
    t: { es: '10. Cambios', en: '10. Changes', ca: '10. Canvis' },
    p: {
      es: 'Si cambiamos algo, actualizaremos la fecha del final. Si el cambio es importante, lo avisaremos en la web.',
      en: 'If we change anything, we will update the date below. If the change is important, we will announce it on the site.',
      ca: 'Si canviem alguna cosa, actualitzarem la data del final. Si el canvi és important, ho avisarem al web.',
    },
  },
]

export default function Privacidad() {
  return (
    <PaginaLegal path="/privacidad" icono="🔒" secciones={SECCIONES}
      titulo={{ es: 'Política de privacidad y cookies', en: 'Privacy and cookie policy', ca: 'Política de privacitat i galetes' }}
      intro={{ es: 'Qué datos guardamos, para qué y qué puedes hacer con ellos.', en: 'What data we store, why, and what you can do about it.', ca: 'Quines dades desem, per a què i què pots fer-hi.' }}
      actualizado={{ es: '2 de enero de 2027', en: '2 January 2027', ca: '2 de gener de 2027' }} />
  )
}
