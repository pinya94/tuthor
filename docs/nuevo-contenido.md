# Añadir contenido nuevo (juegos y exámenes) — guía operativa

Lectura obligatoria ANTES de crear un juego, un examen o cualquier combinación.
Los registros centrales hacen casi todo el trabajo: si un paso no está aquí,
probablemente no hay que hacerlo (perfil, panel de profesor, "Por materia",
leaderboards, tareas asignables y meta del prerender se derivan SOLOS de los
registros). Los tests de invariantes (`npx vitest run`) fallan señalando el
paso olvidado.

## Árbol de decisión

| Quiero crear…                                            | Sigue                        |
|----------------------------------------------------------|------------------------------|
| Un juego arcade (partidas, puntos, monedas)               | §1                           |
| Un examen tipo test con nota                              | §2                           |
| Juego + su examen (patrón Fuerza Neta / Balanza)          | §1 + §2 + `backGamePath`     |
| Un examen por TEMA con varios formatos (patrón historia)  | §3                           |
| Contenido de una materia que aún no existe                | §4 primero, luego §1/§2      |
| Un reto diario del juego                                  | §5 (opcional, tras §1)       |

Convención de ids: kebab-case; el id ES el `game` de Firestore (stats y
leaderboards) — no se cambia nunca después de publicar. Si un examen acompaña
a un juego homónimo, su id lleva sufijo `-test` (`balanza` / `balanza-test`).

## §1 Juego nuevo (`mi-juego`)

1. **Página** `src/pages/MiJuego.jsx`: al terminar la partida →
   `computeCoins('mi-juego', result)` → `saveActivity({ game: 'mi-juego', type: 'juego', score, timeSpent, coinsEarned })`
   → `<GameEndScreen>` (nunca pantalla final a mano; contrarreloj, sin `title`:
   él sabe si se ha acabado el tiempo o se ha pulsado «Terminar partida»). La fórmula de monedas
   vive SOLO en games.js — la página no la duplica.
   Desde la lista se entra JUGANDO, en fácil: `useArranqueDirecto(startGame)`
   antes del primer return (cinco antiguos arrancan en medio: los decide el
   usuario con datos, no es un fallo). Y el nivel se ve y se cambia arriba durante la
   partida: `<HudPartida>` ya lo lleva. Al reempezar, limpiar los
   temporizadores pendientes del nivel anterior. Lo vigila
   `entrarJugando.test.js`; con enlace directo o desde Google sigue saliendo
   la presentación.
   **Tamaño**: la partida llena el proyector y se juega sin bajar en un portátil
   y en un móvil. Lo hace `<HudPartida>`, hija directa de la caja de la partida
   (`relative z-10 flex flex-col items-center min-h-[calc(100dvh-4rem)] …`): la
   agranda o la encoge con `zoom` y, si hay sitio, se pone a la izquierda y la
   respuesta (`<PanelRespuesta>`) a la derecha. Sin ese marcador, la caja es
   `<PantallaPartida>`. Para que salga bien:
   - Columna de hasta 480 px (o dos columnas en `lg` si hay mucho texto).
   - Nada de altos en `vh`: el zoom también los agranda. «Lo que queda de
     pantalla» es `var(--hueco)`.
   - Dónde se ha tocado: `getBoundingClientRect` o `getScreenCTM`, que ya salen
     ampliados; no mezclarlos con `offsetWidth` o `clientWidth`, que no.
   - Que la corrección no sume mucho alto: mejor en el sitio de los botones y
     con la foto o el dibujo más pequeños.
   - Teclado de números con algo encima: dos filas de seis, no tres de cuatro.
   Lo vigila `ajustePantalla.test.js`; mirarlo a 1920×970, 1366×650 y 375×620 y
   en los tres niveles: las rondas más altas suelen ser de Medio y Difícil.
   El final también se ajusta solo (`<PantallaFinal>`, dentro de
   `<GameEndScreen>`): lo que lleve `data-a-la-vista` se ve siempre sin bajar.
2. **Registro** `src/lib/games.js`: entrada con `label {es,en,ca}`, `emoji`
   (Win10-safe: nada de U+1FA70–1FAFF ni 🟰 — hay test), `subject` (id
   existente de SUBJECT_DEFS), `route: '/juegos/mi-juego'`, `coins(result)`.
3. **Ruta** `src/App.jsx`: lazy import + `<Route path="juegos/mi-juego" …>`
   (las rutas de juegos son manuales; las de exámenes no).
4. **Catálogo visual** `src/data/constants.js` → `GAMES` (¡OJO: array del
   catálogo /juegos, NO es el registro de lib/games.js pese al nombre!):
   título/subtítulos es-en-ca, emoji, gradient, `ready: true`, `path`.
5. **Sitemap** `public/sitemap.xml`: añadir `/juegos/mi-juego` (+ /en si se
   publica en inglés). El prerender resuelve la meta desde games.js.
6. **Ficha SEO** `src/data/infoJuegosFichas.js`: entrada `mi-juego` en
   FICHAS_ES/EN/CA + `/info/juegos/mi-juego` al sitemap (y `/en` y `/ca`).
   NO es opcional: en cuanto la URL está en el sitemap, el test de
   sitemap↔meta falla hasta que existe la ficha, señalando la URL exacta.
   Ahora mismo todos los juegos del registro tienen la suya.
7. **Hub de materia** (si existe): enlazar donde encaje
   (MatematicasIndex, QuimicaIndex vía datos, HistoriaIndex…).
8. **Página de su curso**: en `src/data/landingsCurso.js` (Primaria, ESO o
   Bachillerato; los tests fallan si no está en ninguna) y la misma lista en
   `src/data/cursosDeJuego.js`, que decide qué juego se propone al acabar.
9. **Buscador** (portada): ya sale por su nombre, su subtítulo y su tema. Si
   se pide con otras palabras («mcm», «volcanes»), van en
   `src/data/palabrasBuscador.js`.

Gratis al registrar: perfil, "Por materia", panel del profesor (Asignar
tarea → Juego), leaderboard (`saveActivity` avisa en dev si el id no está
registrado), tareas clicables del alumno (usa `route`) y el aviso
"✅ Tarea de X completada" en GameEndScreen (evento de saveActivity —
ningún juego tiene que hacer nada).

## §2 Examen nuevo (`mi-examen` o `mi-juego-test`)

1. **Página** wrapper de `ExamenMC` (o base específica tipo
   `FrasesExamenBase`) que guarde
   `saveActivity({ type: 'examen', game: '<examId>', category: '<examId>', passed, aciertos, total, … })`.
   De `aciertos` y `total` sale la nota sobre 10 que ve el profesor y que
   puede llevar a su cuaderno (`notaSobre10` en grades.js); `score` no se usa
   para eso. Si no se aprueba con la mitad, añade `paraAprobar`. `ExamenMC` y
   `MechanicExam` ya lo mandan; una página propia tiene que hacerlo
   (`tareasProfesor.test.js` avisa si falta).
   Si acompaña a un juego: prop `backGamePath="/juegos/mi-juego"`.
   **Pantalla**: como los juegos, llena el proyector y se hace sin bajar.
   `ExamenMC` y `MechanicExam` ya lo llevan. Uno con pantalla propia:
   - Escribir un nombre (un mapa, unas pistas): `<ExamenEscribe>`. Colocar en
     orden: `<ExamenColocar>`. La página solo pone los datos.
     Con vidas se aprueba llegando al final con alguna: `paraAprobarConVidas()`
     (`src/lib/grades.js`), nunca «todas bien».
   - Otra cosa: `<HudExamen>`, hija directa de la caja de la pregunta, y
     `<SiguienteExamen>` al corregir; `<CampoRespuesta>` y
     `<RespuestaExamen>` si se escribe, `<PreguntaOpciones>` si se elige.
   - Por qué pregunta va, guardar y contarlo en /admin: `useExamen`, o
     `useGuardaExamen(acabado)` si lleva sus propias cuentas
     (`src/lib/useExamen.js`). Nunca `saveActivity` a mano.
   - Al acabar, `<ResultadoExamen actividad={acabado}>`: nota, monedas, fallos,
     invitación a registrarse y repetir.
   Lo vigila `ajustePantalla.test.js`.
   **Explicación**: la portada promete «Con explicación». Al corregir sale
   siempre el porqué con los datos de esa pregunta, en `<Explicacion>` y con
   `explicacion(ronda, idioma)` de su lib; el juego enseña la misma al fallar.
2. **Registro** `src/lib/exams.js`: entrada con `label/emoji/subject` +
   `path: 'examen/mi-examen'` (relativo, sin `/` inicial) + `page: () => import(...)`.
   La `<Route>` se genera sola en App.jsx (`routableExams()`) y la meta del
   prerender sale de aquí. **Prohibido** añadir rutas hardcoded nuevas de
   exámenes en App.jsx: el campo `route` (absoluto) existe SOLO para las
   heredadas.
3. **Sitemap**: añadir `/examen/mi-examen`.
4. **Familia de exámenes** (varios del mismo bloque, p.ej. gramática): que
   compartan prefijo de id y añade el prefijo a `EXAM_GROUPS` (exams.js) —
   los desplegables largos los agrupan solos con `<optgroup>`.
5. **Retirar** un examen: quitar `path`/`page`, poner `retired: true` —
   conserva etiquetas de stats antiguas y deja de ofrecerse como tarea.
6. **La teoría del tema** va en su página de `/estudiar/<materia>/<tema>`
   (texto en `CONTENIDO_TEMA`), nunca en una segunda página que cuente lo
   mismo. Las guías de `/info/estudiar` se juntaron con ellas en dic-2026
   (`src/data/guiasUnidas.js` + redirecciones de `vercel.json`).
7. **Para jugarlo con la clase** (en directo o de deberes; vale para los de
   `ExamenMC` y `MechanicExam`): su id en `src/data/retosExamenes.js` y sus
   niveles, con los nombres de su página, en `src/data/nivelesRetos.js`. Lo
   vigila `retos.test.js`.

Gratis al registrar: ruta, meta, perfil, aprobados/suspensos por materia,
desplegable de exámenes del profesor, tarea clicable del alumno.

## §3 Catálogo por tema — el modelo uniforme de la plataforma

```
Materia  →  Tema  →  Formato  →  Nivel
```

| Eje | Qué es | Ejemplos |
|-----|--------|----------|
| Materia | la asignatura | historia, matemáticas |
| Tema | el trozo del temario | Guerra Civil, Sumas |
| **Formato** | **la MECÁNICA con la que se hace** | Línea del Tiempo, Portadas, NumPath |
| Nivel | la dificultad (si el formato la usa) | Primaria, ESO, Bachillerato |

**`formato` es SIEMPRE la mecánica, nunca el nivel.** Eso es lo que hace que
la estructura sea idéntica en toda materia. El nivel es un cuarto eje aparte
y solo existe si el formato lo usa (¿Quién es quién? y Portadas no tienen).

Todo vive en **`src/lib/topicCatalog.js`**, que es la ÚNICA fuente de verdad
de qué combinaciones existen. Lo consumen por igual:
- las páginas del alumno (`HistoriaTema`, `MatematicasTema`) — deciden CÓMO
  se ve cada tarjeta, no CUÁL está disponible;
- el selector de tareas del profesor (cascada materia→tema→formato→nivel);
- el enrutado y etiquetado de tareas.

Cubre las **12 materias** (78 temas). Una materia con exámenes asignables
tiene que estar aquí — hay un test que lo exige.

Hay dos formas de declarar un tema, según de dónde salga el contenido:

- **Por mecánica** (historia, matemáticas): el formato define el `game`, y el
  tema es un filtro que la página aplica. `Guerra Civil` + `Línea del Tiempo`
  → game `linea-temporal`, category `gce`.
- **Por examen** (lengua, geografía, física, química): cada combinación
  tema+formato ES un examen distinto del registro, declarado en el mapa
  `formatos: { <formato>: <examId> }` del tema. `Sustantivos` + `Tipo test`
  → examen `espanol-gramatica-sustantivos-test`. Admite ids irregulares y no
  necesita ningún caso por materia en `destinoTema.js` (se enruta con
  `examRoute`). Los exámenes cubiertos por un tema desaparecen de la lista
  plana "Examen general (sin tema)" para no ofrecerlos dos veces.
  Si varios temas comparten el mismo examen (cuatro continentes comparten el
  de GeoMapa: `/examen/geomapa?tema=asia`), se declara con `compartido(examId)`:
  la `category` de la tarea pasa a ser el tema (para etiquetar y enrutar) y el
  match cae a solo-juego, porque esa página no puede decir qué tema se jugó.

Una materia puede mezclar ambas: matemáticas usa mecánica para los 7 modos
de cálculo y examen para los 6 temas con página propia (Álgebra, Funciones…).
Los formatos por mecánica llevan `temas: [...]` para no colarse en los otros.

Cada formato declara:
- `game` — el id con el que la página guarda stats.
- `usesLevel` — si tiene dificultad.
- `tracksTopic` — si la página puede decir QUÉ tema se jugó. Los que guardan
  una `category` fija (Portadas, Examen de práctica, NumPath) van en `false`:
  su tarea se completa jugando ese formato, sin distinguir tema. Es honesto y
  evita romper el conteo de aprobados del perfil.
- `temas` / `niveles` — restricciones de disponibilidad (opcional).

Funciones: `topicFormats(materia, tema)`, `formatLevels(materia, tema, fmt)`,
`defaultLevel(...)`, `topicTask(...)` → `{gameId, category, level}`,
`findTopic(...)` (inversa), `taskMatchesPlay(task, play)`.

### Añadir un tema o formato

1. La página destino debe **filtrar por tema/nivel**. En un examen van en la
   **dirección** (`?tema=roma&nivel=eso`), nunca en `location.state`: la
   dirección es lo que copian «Enviar a mi clase», el QR y la barra del
   navegador. Se escribe con `conTema()` (`src/lib/temaEnDireccion.js`) y se lee
   con `temaPedido()`; la página lleva `key` con el tema y el nivel. Si el
   formato es `tracksTopic: true`, guarda `saveActivity({ category })`
   EXACTAMENTE igual que lo que devuelve `topicTask` (hay test de ida y
   vuelta que lo vigila).
2. Entrada en `TOPIC_CATALOG` (+ su `<Route>` en App.jsx si la materia es
   nueva). **Un formato por mecánica ya NO necesita tocar
   `src/lib/destinoTema.js`** (a dónde lleva cada combinación; lo usa
   `ExamenTema.jsx`): si el formato apunta a un juego del registro `GAMES`, se
   va a su `route` con `{ tema }` en el state. Basta con que la página del juego
   lea `location.state.tema`. Solo hacen falta casos propios cuando el tema hay
   que traducirlo a otro state (¿Quién es quién? lo llama `pool`) o es un examen
   con ruta fuera del registro. `destinoTema.test.js` comprueba que cada
   combinación abre la página que hace esa tarea, y `temaEnDireccion.test.js`,
   que su enlace abre ese examen.
3. Etiqueta del tema en `SUBJECT_DEFS[materia].catLabels` — si se puede
   derivar de datos existentes (caso mates ← mathEngine), generarla.
4. Si el formato guarda stats con un id SIN entrada en games.js
   (p.ej. `juego-fechas`), añadir ese id a la lista manual `gameIds` de su
   materia en SUBJECT_DEFS (es el ÚNICO caso en que se toca esa lista).

Las listas de disponibilidad se escriben a mano en el catálogo (para no
cargar ~140 kB de datos en cada bundle), pero **un test las valida contra los
datos reales**: si añades eventos o portadas de un tema y no actualizas el
catálogo, falla.

## §4 Materia nueva

1. `SUBJECT_DEFS` en `src/lib/statsAggregation.js`: id/emoji/label
   (`gameIds: []` — se llena solo desde games.js).
2. Los juegos/exámenes usan `subject: '<id>'` — el test de invariantes falla
   si el subject no existe.
3. Hub `/estudiar/<materia>` + entrada en `STATIC_META`
   (scripts/seoMeta.mjs) + sitemap.

## §5 Reto diario (opcional)

`src/pages/PreguntaDiaria.jsx`: nuevo `tipo` de desafío con UI propia +
generador determinista por fecha (ver `funciones-grafica`,
`balanza-algebraica`, `analiza-frases` como referencia).

## §6 Versión de un juego y clase para un día señalado

Una **versión** es otra manera de jugar a un juego que ya existe, con su propia dirección debajo de la
suya: `/juegos/quien-es-quien/cientificas`. No es un juego nuevo: no sale en el catálogo ni tiene ficha,
y guarda puntos, monedas y ranking con el id del original. Se apunta en `VARIANTES` (`src/lib/games.js`)
para que en /admin se vea aparte cuánto se juega. Necesita ruta en App.jsx, `STATIC_META`
(`src/lib/staticMeta.js`), sitemap y `<GameEndScreen variante="…">`.
La partida va dentro de `<PantallaPartida>` o con `<HudPartida>`, como en cualquier juego (§1).

Una **clase preparada** es una página de /recursos con el juego, lo que se imprime y la sesión organizada
para un día concreto (`/recursos/cientificas`, 11 de febrero). Se apunta en `src/data/diasSenalados.js`:
de ahí salen su tarjeta en /recursos, en su tema de estudio y en la ficha del juego, el buscador de la
portada y el aviso del panel del profesor, que se enseña solo los días antes. Su dibujo se añade en
`scripts/gen-og.mjs` (`DIBUJO_DIA`), que hace la imagen para compartir y la de las tarjetas.

Lo que se imprime (`src/components/cientificas/Hojas.jsx`) usa los datos y dibujos del juego: hojas
`.hoja-papel` dentro de `<VisorHoja>`, de 255 mm de alto para caber en A4 y en carta. `.para-colorear`
convierte un dibujo de color plano en uno de línea. Mirarlas siempre en PDF antes de subirlas.

Los datos de personas reales se comprueban uno a uno, y sus caras se dibujan solo si ya murieron.
Todo esto lo vigila `cientificas.test.js`.

## Verificación (siempre, en este orden)

```bash
npx vitest run    # invariantes: registro↔sitemap↔meta, materias, rutas jugables, catálogo, emojis
npm run build     # prerender: falla si una URL del sitemap queda sin meta específica
```

Y en el preview: jugar una partida (monedas + stats en perfil) y, como
profesor, comprobar que aparece en "Asignar tarea".

## Captura del juego (ficha, página de tema y Google Imágenes)

Con el servidor de desarrollo en marcha y la ficha ya escrita:

```
node scripts/gen-capturas.mjs <slug>
```

Juega una ronda en cada idioma del juego, guarda `public/capturas/<idioma>/juego-<slug>.webp`,
actualiza `src/data/capturas.js` y la anuncia en el sitemap. Mirar la imagen antes de subirla.
`capturas.test.js` falla si un juego con ficha no tiene la suya. Los enlaces de vuelta llevan
`<DondeVuelve to={…} />`, que dice adónde van; nunca «← Volver» a secas en una portada.

## Los textos viajan de uno en uno

Los textos se escriben en los archivos grandes (`estudioTemaContenido.js`, `comoAprender.js`,
`infoJuegosFichas.js`), pero **ninguna página los importa**: al compilar,
`scripts/vite-textos.mjs` hace un archivo por tema y por ficha, y cada página baja solo el suyo
(un tema pasó de 945 a 510 KB en dic-2026). Desde una página o un componente:

- tema de estudio: `useTextoTema(tema)` / `useContenidoMeta(tema, lang)` (`src/lib/textoTema.js`), antes de cualquier `return`;
- ficha de un juego: `useFichas(slug)` (`src/lib/textoFicha.js`).

Si una página necesita solo un dato de un archivo grande (cuántos países, cuántas tarjetas), se
calcula en `src/data/textosPorPagina.js` y viaja con el tema. `textosPorPagina.test.js` falla si
alguien importa el archivo entero.

## Frases montadas con trozos, en tres idiomas

- Plurales con la palabra entera: `cuantos(n, 'casella', 'caselles')`, nunca «casella» + «es» (salía «casellaes»). En catalán, `contrae()` para «cap al sud» y «l’est»; las dos, en `src/lib/numeros.js`.
- Los nombres cambian: Zaragoza es Saragossa en catalán y Sevilla, Seville en inglés. Ciudades del tiempo, `enIdioma()` de `src/lib/meteo.js`; créditos de fotos, `creditoEn()` de `src/lib/credito.js`.
- Lo que lee el lector de pantalla (`aria-label`) también va en los tres (`botonesConNombre.test.js`), y no puede decir la respuesta antes de corregir.

## Mapas, países y nombres que se escriben

- Mapa del mundo: `MUNDO` (o `MUNDO_DETALLE`, para encuadrar un país) de `src/lib/atlas.js`, pintado con `<Paises>` y no con `<Geographies>`, que lo lee y lo proyecta entero en cada pregunta (1,3 s de mapa en blanco en un móvil corriente). En un mapa fijo de un trozo del mundo, `recorta`. España y Estados Unidos por regiones: `<MapaRegiones>`. Nunca una dirección de fuera: recibe la IP de quien juega y hay colegios que la tienen cerrada (`atlas.test.js`).
- Los datos de los 112 países, en `src/data/paises.js` (sus reglas, al principio del archivo). Un dato que se discute no se pregunta.
- Enseñar, reconocer y sugerir un país, siempre con `src/lib/nombresPaises.js`: tres idiomas, nombres antiguos y siglas. Las pistas, en `src/lib/pistasPaises.js`.
- Para comparar cualquier otra cosa escrita con el teclado, `llano()` de `src/lib/llano.js` (tildes, mayúsculas, apóstrofos y guiones).
- El texto de «Compartir resultado» (`shareText`) va en los tres idiomas y con la dirección sin idioma: `<ShareButton>` pone el de la partida.

## Juegos en las páginas de estudio

Cada página de tema ofrece TODOS los juegos que lo trabajan, el mejor primero (`src/lib/juegosDelTema.js`). Los del catálogo salen solos; el orden y los juegos de otro tema que también sirven se apuntan en `src/data/juegosDeTema.js`. Juego nuevo: mirar si sirve para más páginas que la suya.

Si el tema tiene guía en `src/data/comoAprender.js`, la página enseña «Cómo aprender X» en lugar de la lista de juegos: cada paso explica qué hay que entender y el juego o el examen sale como la forma de practicarlo. No describir juegos por describirlos.
