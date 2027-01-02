# Tuthor — convenciones del proyecto

Plataforma educativa React 19 + Vite + Tailwind + Firebase (Firestore). Deploy en Vercel desde `main`.

## Contenido nuevo (juegos/exámenes): LEER `docs/nuevo-contenido.md` PRIMERO

Guía operativa con el árbol de decisión y el checklist exacto por escenario
(juego, examen, juego+examen, examen por tema, materia nueva, reto diario).
Los tests de invariantes fallan señalando el paso olvidado. Resumen:

- **`src/lib/games.js`** — registro de juegos (label {es,en,ca}, emoji, subject, route, fórmula de monedas). De aquí se derivan perfil, "Por materia", panel de profesor y tareas clicables. Ruta manual en App.jsx + catálogo visual en `src/data/constants.js` GAMES (¡otro GAMES, es el catálogo!) + sitemap + ficha en infoJuegosFichas.js.
- **`src/lib/exams.js`** — registro de exámenes (label, emoji, subject + `path`/`page` → ruta y meta automáticas). `route` solo para rutas hardcodeadas heredadas; `retired: true` para retirar sin perder etiquetas. No crear rutas hardcoded nuevas de exámenes.
- **`src/lib/statsAggregation.js`** — SUBJECT_DEFS: las materias. `gameIds` se deriva de games.js (la lista manual es SOLO para ids de stats sin juego propio, p.ej. juego-fechas). Materia nueva = entrada aquí + hub + STATIC_META.
- **`src/lib/topicCatalog.js`** — el modelo uniforme **materia → tema → formato → nivel**. `formato` es SIEMPRE la mecánica (Línea del Tiempo, NumPath…), nunca el nivel. Fuente única de qué combinaciones existen: la usan las páginas del alumno (deciden cómo se ve la tarjeta, no cuál está disponible), el selector de tareas del profesor y el enrutado/etiquetado. Ver `docs/nuevo-contenido.md` §3.
- **`src/data/diasSenalados.js`** — clases preparadas para un día concreto (11 de febrero…): una entrada las pone en /recursos, en su tema, en el buscador y en el aviso del panel del profesor. Versiones de un juego (`VARIANTES`) y hojas para imprimir: `docs/nuevo-contenido.md` §6.

## Monedas

- `computeCoins(gameId, result)` es la ÚNICA fórmula: el mismo valor va a `saveActivity({ coinsEarned })` y a la UI. Nunca duplicar la fórmula en una página.
- `saveActivity` avisa en dev si el gameId no está registrado.

## Pantalla de la partida

- Todo juego llena el proyector y se juega sin bajar en portátil y móvil: lo hace `<HudPartida>` (o `<PantallaPartida>`, sin ese marcador) con `zoom`, desde `src/lib/useAjustePantalla.js`. Dentro, nada de altos en `vh` (usar `var(--hueco)`) y la posición del dedo con `getBoundingClientRect`. Reglas en `docs/nuevo-contenido.md` §1.
- Los exámenes, igual: `<HudExamen>` y `<SiguienteExamen>` al preguntar y `<ResultadoExamen>` al acabar. `ExamenMC` y `MechanicExam` ya los llevan; si tiene pantalla propia, §2.

## Pantalla final de juego

- Todos los juegos terminan en `<GameEndScreen>` (src/components/GameEndScreen.jsx): puntos, monedas, mensaje, stats propias, ranking, compartir, jugar de nuevo. No montar pantallas finales a mano.
- Su reparto (y el de `<ResultadoExamen>`) es `<PantallaFinal>`: lo que lleva `data-a-la-vista` se ve entero sin bajar, y en el proyector crece.
- Quien juega sin cuenta ve ahí una invitación a registrarse, una de tres (`src/lib/pruebaRegistro.js`; resultados en /admin). `?invita=caja|monedas|ranking` en la dirección de un juego enseña la que se pida sin contarla.

## Tienda y caja sorpresa

- Avatares, marcos y banners: `src/data/cosmetics.js` (rarezas y `CATEGORIAS`). Los ids y precios ya vendidos no se cambian. Comprar y equipar: `comprarItem` / `equiparItem` en `src/lib/activity.js`.
- Todos los dibujos son de la misma familia: colores planos, formas grandes y, en los avatares, facetas y escena de fondo. Avatar nuevo: `dibujo()` de `src/components/avatares/piezas.jsx`. Los míticos tienen que seguir siendo los que más impresionan.
- «Para empezar» (100-500 monedas) es lo que se puede comprar el primer día; no sale en la caja.
- `/tienda` se abre también sin cuenta (se prueba todo; para quedárselo, la cuenta).
- Caja sorpresa: `src/lib/caja.js`. Una por cuenta, gratis, con las probabilidades a la vista. No venderla ni repetirla, tampoco con monedas: aquí juegan menores.
- Entrar con Google: siempre con `<EntrarConGoogle sitio="…">` (botón, casilla de novedades, texto legal y qué pasa si Google no deja). `sitio` es uno de `SITIOS` (`src/lib/pruebaRegistro.js`): en /admin se ve por dónde se registran y dónde se quedan. `<AuthModal regalo>` enseña la caja a quien se registra.

## i18n

- Idiomas: es (default, sin prefijo de ruta), en (/en), ca (/ca).
- Código nuevo: usar `tr({ es, en, ca })` de `useLang()`. **No escribir ternarios de idioma** (`lang === 'en' ? ... : ...`); los existentes se migran al tocar cada página.
- `lt(obj, field)` es legacy (sufijos titleEn/titleCa); no extender.

## Firestore

- Stats de usuario: `users/{uid}/stats/global` (un doc con coins, streak, statsByGame, statsByCategory, bestScores).
- Leaderboards: `leaderboards/{game}/entries/{uid}` — un doc por jugador. Top-N con orderBy+limit, posición con `getUserRank` (counts agregados). Los docs legacy `_stats/leaderboard_*` son solo lectura (fallback).
- Tareas de clase: lo que entrega cada alumno y su nota van en `entregas/{taskId}` (solo el profe) y `users/{uid}/entregas/{taskId}` (solo él), nunca dentro de la tarea, que la lee toda la clase. Se leen y escriben solo con `src/lib/entregas.js`.
- Cambios en `firestore.rules` requieren `npx firebase-tools deploy --only firestore:rules` (Vercel no los despliega).

## Legal y datos personales

- Titular en `src/data/titular.js`: lo rellena SOLO el usuario. Si falta un dato, el build de producción falla a propósito.
- Rankings públicos: solo el nombre de pila de la cuenta o un apodo automático (`src/lib/apodoAuto.js`; `apodo.js` es otro, el de los retos). Nunca apellidos ni foto.
- Sin anuncios ni afiliados. Vercel Analytics (sin cookies) para todos; Google Analytics solo tras aceptar (`src/lib/consent.js`); sin aviso de cookies en los enlaces de reto.
- Dato nuevo guardado o proveedor nuevo = actualizar `Privacidad.jsx` en los tres idiomas en el mismo cambio. Lo vigila `legal.test.js`.

## SEO

- Meta única: `<SEOHead>` (src/components/SEOHead.jsx) — title, description, canonical y hreflang. `path` SIN prefijo de idioma; el idioma sale de LangContext. `PageMeta` es un wrapper legacy: no usarlo en código nuevo.
- `/llms.txt` (lo que leen ChatGPT y similares) se completa al compilar con todos los juegos y temas (`scripts/llms.mjs`): a mano solo se toca su cabecera, `public/llms.txt`. Tras publicar, `node scripts/avisa-indexnow.mjs <patrón de rutas>` avisa a Bing de lo que ha cambiado (pedir permiso antes).
- `npm run build` = `vite build` + `scripts/prerender.mjs`: genera un index.html estático por cada URL del sitemap con la meta correcta (crawlers y scrapers de redes no ejecutan JS). URL nueva = añadirla a public/sitemap.xml; el prerender resuelve su meta desde los registros/fichas o STATIC_META (avisa si queda genérica).

## Límites de Vercel: comprobar ANTES de proponer contenido

Plan Hobby: el build se corta a los 45 min y solo corre uno a la vez. Cada URL del sitemap cuesta de 0,35 a 0,75 s, según la máquina que toque: en diciembre de 2026, con 2.040 páginas, de 12 a 27 min.

- **Presupuesto: 2.900 páginas** (hay 2.042): en la máquina más lenta serían 38 de los 45 min. Lo vigila `presupuestoVercel.test.js`.
- Coste: juego trilingüe con examen y ficha ≈ 9 páginas (~7 s); solo en castellano ≈ 3; idioma nuevo completo ≈ 700-800 (~9 min).
- Antes de proponer un idioma, una tanda grande o páginas en serie: contar las URLs, sumar y decirle al usuario cuánto queda. Si no cabe, primero el prerender incremental (regenerar solo lo que cambia).
- **Peticiones: 1M cada 30 días, el tope que más crece** (113k el 2-nov → 473k el 12-dic → 482k el 27-dic-2026). Si se supera, Vercel puede parar la web hasta 30 días. Cada página pide ~40 archivos: `vercel.json` guarda `/assets` un año en el navegador (llevan hash); no quitarlo. No partir el código en más trozos sin motivo.
- Otros topes: 100 horas de build cada 30 días (panel Usage → Build Time, 53 el 27-dic; cada push a `main` o `audit/*` gasta 12-27 min), almacenamiento de despliegues 10 GB (6 el 27-dic: cada push guarda una copia; Vercel borra las viejas, pero pasarse puede frenar una publicación), 100 GB de tráfico cada 30 días (12 el 27-dic), 100 despliegues al día. Agrupar cambios en pocos push y no subir archivos pesados a `public/`.
- Revisar el consumo en el panel Usage de Vercel antes de cada tanda grande.

## Varios chats a la vez

- Cada chat trabaja en su rama `audit/<tema>`, sacada de `main` al día, y en este ordenador en su propia carpeta (`git worktree`). No se tocan la rama, la carpeta ni los cambios sin guardar de otro chat.
- A `main`, solo con permiso del usuario para esa publicación, y de una en una: `git fetch`, juntar `origin/main` en la rama, repetir tests y build, y esperar a que Vercel acabe la anterior. Si algo choca, se conserva lo de `main` y lo nuevo va encima.
- Las reglas de Firestore se publican siempre desde `main` al día: desde una rama antigua se pisarían las nuevas.
- No volver en Vercel a una versión de la web anterior al 25-dic-2026: buscaría las entregas de clase donde ya no están. Un fallo se arregla con otra publicación.
- Lo que esté a medias se guarda con un commit en su rama, no con `git stash`, que es común a todas las carpetas.

## Verificación

- `npm run build` antes de commitear (incluye el prerender; falla si el sitemap y las fuentes de meta se desincronizan). El build NO detecta referencias runtime rotas (setters sin estado, etc.) — verificar en el preview.
- `npx vitest run` — tests de invariantes de los registros (games, exams, sitemap↔meta).
