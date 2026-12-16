import PaginaLegal from '../components/PaginaLegal'

const SECCIONES = [
  {
    t: { es: '1. Titular', en: '1. Owner', ca: '1. Titular' },
    p: {
      es: `Nombre: {titular}
NIF: {nif}
Dirección: {domicilio}
Correo: {email}`,
      en: `Name: {titular}
Tax ID (NIF): {nif}
Address: {domicilio}
Email: {email}`,
      ca: `Nom: {titular}
NIF: {nif}
Adreça: {domicilio}
Correu: {email}`,
    },
  },
  {
    t: { es: '2. Para qué sirve esta web', en: '2. What this site is for', ca: '2. Per a què serveix aquest web' },
    p: {
      es: 'Tuthor ofrece juegos, exámenes y resúmenes para estudiar, y herramientas para que el profesorado los use en clase. Todo es gratuito. No hay anuncios, enlaces patrocinados ni planes de pago a la venta.',
      en: 'Tuthor offers games, quizzes and summaries for studying, and tools for teachers to use them in class. Everything is free. There are no ads, sponsored links or paid plans on sale.',
      ca: 'Tuthor ofereix jocs, exàmens i resums per estudiar, i eines perquè el professorat els faci servir a classe. Tot és gratuït. No hi ha anuncis, enllaços patrocinats ni plans de pagament a la venda.',
    },
  },
  {
    t: { es: '3. Uso de la web', en: '3. Using the site', ca: '3. Ús del web' },
    p: {
      es: 'Puedes usar Tuthor para aprender y para dar clase. No está permitido intentar entrar en cuentas ajenas, alterar los rankings, sobrecargar el servicio ni publicar datos de otras personas sin su permiso. Podemos cerrar una cuenta que haga un uso así.',
      en: 'You can use Tuthor to learn and to teach. You may not try to access other people’s accounts, tamper with the leaderboards, overload the service or publish other people’s data without their permission. We may close an account used in that way.',
      ca: 'Pots fer servir Tuthor per aprendre i per fer classe. No és permès intentar entrar en comptes d’altri, alterar els rànquings, sobrecarregar el servei ni publicar dades d’altres persones sense el seu permís. Podem tancar un compte que en faci un ús així.',
    },
  },
  {
    t: { es: '4. Contenido y errores', en: '4. Content and mistakes', ca: '4. Contingut i errors' },
    p: {
      es: 'Revisamos el contenido, pero puede contener errores y no sustituye al profesorado ni al libro de texto. Si ves uno, escríbenos y lo corregiremos. El servicio puede interrumpirse o cambiar.',
      en: 'We review the content, but it may contain mistakes and it does not replace teachers or textbooks. If you spot one, write to us and we will fix it. The service may be interrupted or change.',
      ca: 'Revisem el contingut, però pot contenir errors i no substitueix el professorat ni el llibre de text. Si en veus un, escriu-nos i el corregirem. El servei es pot interrompre o canviar.',
    },
  },
  {
    t: { es: '5. Propiedad intelectual', en: '5. Intellectual property', ca: '5. Propietat intel·lectual' },
    p: {
      es: 'Los textos, juegos, dibujos y el diseño de Tuthor pertenecen a su titular, salvo los materiales de terceros, que conservan su propia licencia. Puedes enlazar la web, proyectarla e imprimir sus fichas para dar clase. Para copiar o republicar contenido, pídenos permiso. Si crees que algo infringe tus derechos, escríbenos a {email}.',
      en: 'Tuthor’s texts, games, drawings and design belong to its owner, except third-party materials, which keep their own licence. You may link to the site, project it and print its worksheets for teaching. To copy or republish content, ask us for permission. If you think something infringes your rights, write to {email}.',
      ca: 'Els textos, jocs, dibuixos i el disseny de Tuthor pertanyen al seu titular, excepte els materials de tercers, que conserven la seva pròpia llicència. Pots enllaçar el web, projectar-lo i imprimir-ne les fitxes per fer classe. Per copiar o republicar contingut, demana’ns permís. Si creus que alguna cosa infringeix els teus drets, escriu-nos a {email}.',
    },
  },
  {
    t: { es: '6. Enlaces externos', en: '6. External links', ca: '6. Enllaços externs' },
    p: {
      es: 'Algunas páginas enlazan a webs de terceros. No las controlamos ni respondemos de su contenido. Si un enlace te parece inadecuado, avísanos y lo revisaremos.',
      en: 'Some pages link to third-party sites. We do not control them and are not responsible for their content. If a link seems inappropriate, let us know and we will review it.',
      ca: 'Algunes pàgines enllacen a webs de tercers. No els controlem ni responem del seu contingut. Si un enllaç et sembla inadequat, avisa’ns i el revisarem.',
    },
  },
  {
    t: { es: '7. Ley aplicable', en: '7. Applicable law', ca: '7. Llei aplicable' },
    p: {
      es: 'Este aviso se rige por la ley española. Si eres consumidor, puedes acudir a los tribunales de tu domicilio.',
      en: 'This notice is governed by Spanish law. If you are a consumer, you may go to the courts where you live.',
      ca: 'Aquest avís es regeix per la llei espanyola. Si ets consumidor, pots acudir als tribunals del teu domicili.',
    },
  },
]

export default function AvisoLegal() {
  return (
    <PaginaLegal path="/aviso-legal" icono="📄" secciones={SECCIONES}
      titulo={{ es: 'Aviso legal', en: 'Legal notice', ca: 'Avís legal' }}
      intro={{ es: 'Quién está detrás de Tuthor y en qué condiciones se usa la web.', en: 'Who is behind Tuthor and the terms for using the site.', ca: 'Qui hi ha darrere de Tuthor i en quines condicions es fa servir el web.' }}
      actualizado={{ es: '17 de diciembre de 2026', en: '17 December 2026', ca: '17 de desembre de 2026' }} />
  )
}
