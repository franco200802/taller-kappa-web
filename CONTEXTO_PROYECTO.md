# Contexto del proyecto — Taller Kappa (tallerkappa.com.ar)

> Este archivo existe para que cualquier persona (o su Copilot/IA) que se sume
> a trabajar en este repo tenga contexto completo en segundos, sin tener que
> releer todo el historial de conversación. Actualizalo si el proyecto cambia
> de forma importante.

## 1. Qué es este proyecto

Sitio web de **Taller Kappa**, una fábrica de muebles de hierro y cuero
(San Martín, Buenos Aires, Argentina). Producto insignia: el **Sillón BKF**
(silla paleta / butterfly chair). También fabrican bancos BKF y bases de
mesa. Clientes reales: locales de YPF, McDonald's, Burger King, Shell.

El sitio funciona **a cotización por WhatsApp** — no hay precios ni pasarela
de pago online. El "carrito" es en realidad un armador de presupuesto que
termina en un link de WhatsApp con el detalle del pedido.

- **Dominio productivo**: https://tallerkappa.com.ar
- **Hosting**: GitHub Pages (repo público, branch `main`, carpeta `dist/`
  generada por build — ver `CNAME` en la raíz).
- **Owner del repo**: `franco200802`

## 2. Stack técnico

- **React 18.3.1** + **Vite 5.4.x** (SPA con code-splitting por ruta vía
  `React.lazy`).
- **react-router-dom v6** (`BrowserRouter` en cliente, `StaticRouter` en
  build-time para el prerender).
- **react-helmet-async** para meta tags / SEO por página.
- **Firebase** (`firebase/auth` + `firebase/firestore`, SDK modular) — usado
  para: panel Admin (login), catálogo dinámico de productos, testimonios,
  FAQs, y guardar leads del formulario de contacto.
  - ⚠️ **Estado actual: NO configurado con credenciales reales** (ver
    sección "Problemas conocidos" más abajo). El sitio funciona igual
    gracias a datos de fallback hardcodeados en el código, y mientras las
    credenciales sean placeholders el SDK ni siquiera se descarga (ver
    `loadFireDB()` en `lib/firebaseConfig.js`).
- **Sin librería de animación**: anime.js se quitó en el rediseño de
  sept. 2026. Todo el movimiento es CSS (entrada del hero, menú del celular,
  hover, contador del presupuesto) y se apaga con `prefers-reduced-motion`; el
  único ligado al scroll es el showroom 3D (§5l).
- **Tipografía** (desde el rediseño de nov. 2026, ver §5n): Instrument Serif
  para h1, h2 y la marca, y Archivo a ancho normal para texto e interfaz. Las
  dos autoalojadas en `public/fonts/` (licencias OFL al lado). Íconos: SVG en
  línea (`Icon.jsx`).
- **Google Analytics 4** — integración custom hecha a mano en
  `src/lib/analytics.js` (no es el snippet de gtag.js pegado directo, ni
  Google Tag Manager). Measurement ID real: `G-2FDMN51XDY`.
- **SSG/Prerender propio**: no se usa Next.js ni ningún framework de SSG.
  Hay un pipeline manual (`scripts/prerender.js`) que:
  1. Corre `vite build` (bundle cliente) y `vite build --ssr` (bundle
     servidor de Node, solo para build time).
  2. Renderiza cada ruta pública a un string HTML con
     `renderToString` + `StaticRouter`.
  3. Inyecta los tags que `react-helmet-async` recolectó (title,
     description, canonical, JSON-LD) en el `index.html` que generó Vite.
  4. Escribe `dist/<ruta>/index.html` para cada URL pública real.
  5. Genera `dist/sitemap.xml`, `dist/llms.txt` y `dist/404.html` (fallback
     de GitHub Pages para rutas no prerenderizadas, con `noindex`).
  6. **Valida GEO/SEO y corta el build si algo falla**: canonical, un solo
     `<h1>`, title/description únicos, JSON-LD parseable con todos sus `@id`
     resueltos y el nodo `WebPage` de la página, links internos rotos,
     páginas huérfanas, `<img>` sin `alt` e imágenes que no existen.
  - Resultado esperado de `npm run build`: **"15 rutas + 404.html"**
    sin errores ni warnings. Si ese número cambia sin que vos hayas
    agregado/quitado una página, algo se rompió.

## 3. Estructura de carpetas relevante

```
taller-kappa-web/                  (raíz del repo)
├── CNAME                          (dominio custom de GitHub Pages)
├── react-app/                     (todo el código fuente vive acá)
│   ├── src/
│   │   ├── main.jsx               (entry point: hydrate o mount según haya HTML)
│   │   ├── App.jsx                (providers: Helmet, Cart, Router)
│   │   ├── AppRoutes.jsx          (árbol de <Routes>, compartido cliente/SSR)
│   │   ├── routes.js              (FUENTE ÚNICA de rutas — ver sección 4)
│   │   ├── entry-server.jsx       (renderToString para el prerender)
│   │   ├── components/
│   │   │   ├── Layout.jsx         (shell: Navbar + <main> con el <Suspense> de las páginas + Footer + CartDrawer + WA flotante)
│   │   │   ├── Navbar.jsx, Footer.jsx, CartDrawer.jsx, Toast.jsx
│   │   │   ├── PageHero.jsx       (breadcrumb + h1 + bajada de las páginas internas)
│   │   │   ├── Icon.jsx           (íconos SVG en línea; reemplazan a Font Awesome por CDN)
│   │   │   ├── ProductTable.jsx   (tabla HTML comparativa de productos, desde `facts`)
│   │   │   ├── Modal.jsx          (<dialog> nativo con showModal(): carrito, detalle de producto, lightbox)
│   │   │   ├── Picture.jsx        (<picture> con .webp SOLO para los archivos listados en WEBP_AVAILABLE)
│   │   │   └── Seo.jsx            (meta tags + JSON-LD por página)
│   │   ├── context/
│   │   │   └── CartContext.jsx    (carrito/presupuesto, persiste en sessionStorage)
│   │   ├── pages/                 (una página por ruta, ver routes.js)
│   │   ├── data/
│   │   │   ├── products.js        (fuente única de productos Y categorías: definición, ficha técnica, FAQ, alt)
│   │   │   ├── business.js        (fuente única de la identidad de la empresa: razón social, dirección, horario, resumen)
│   │   │   └── contact.js         (número de WhatsApp, email y whatsappUrl() — fuente única)
│   │   ├── lib/
│   │   │   ├── analytics.js       (GA4 custom, SSR-safe)
│   │   │   ├── schema.js          (constructores de JSON-LD enlazados por @id: empresa, marca, sitio, producto, FAQ…)
│   │   │   ├── site.js            (URLs canónicas, breadcrumbList, ids de página)
│   │   │   ├── firebaseConfig.js  (credenciales — placeholder! — + isFirebaseConfigured + loadFireDB())
│   │   │   ├── firebase.js        (init del SDK; solo lo carga firedb.js o Admin)
│   │   │   └── firedb.js          (capa de acceso a Firestore)
│   │   └── styles/
│   │       └── global.css         (TODO el CSS del sitio, ~1.600 líneas, secciones numeradas)
│   └── scripts/
│       └── prerender.js           (genera el HTML estático, ver sección 2)
```

## 4. Cómo se agregan/modifican rutas (`routes.js`)

`src/routes.js` es la **fuente única de verdad** de las rutas. La usan 3
consumidores distintos que por eso nunca pueden divergir:

1. `App.jsx` (cliente) → arma rutas con `React.lazy()`.
2. `entry-server.jsx` → resuelve los módulos de forma *eager* (necesario
   porque `renderToString` no puede esperar un `lazy()`).
3. `scripts/prerender.js` → decide qué URLs escribir a disco.

Si necesitás agregar una página nueva:
1. Creá el componente en `src/pages/NombrePagina.jsx`.
2. Agregalo a `PAGE_LOADERS` en `routes.js` (el `import()` dinámico).
3. Agregalo a `ROUTES` con su `path` y `prerender: true` (o `false` si es
   privada/dinámica, como `/admin` o `/catalogo/:slug`).
4. Corré `npm run build` y verificá que aparezca en el conteo final.

Los productos del catálogo tienen URL propia (`/catalogo/:slug`) y cada
categoría también (`/catalogo/asientos`, `/catalogo/mesas`): ambas se generan
a partir de `PRODUCTS` y `CATEGORIES` en `data/products.js`. Para agregar un
producto solo se toca `products.js` (con su `definition`, `facts`, `faq`, `alt`,
`seoTitle` y `seoDescription`); entra solo al sitemap, a `llms.txt`, a las
tablas y al JSON-LD. Para una categoría nueva se agrega a `CATEGORIES`.

## 5. Convenciones y patrones establecidos

- **Todo el CSS vive en un solo archivo**: `src/styles/global.css`
  (reescrito desde cero en el rediseño de sept. 2026). Está organizado en
  secciones numeradas (`/* ---------- 10. Carrito / presupuesto ---------- */`).
  Antes de crear estilos nuevos, buscá si ya existe una sección relacionada.
- **Tokens de diseño** en `:root` (sección 1): superficies `--cal` (papel,
  fondo), `--arena` (lino, secciones alternas y fondo de fotos) y `--blanco`
  (hueso, tarjetas); `--hierro` (texto y botón principal), `--grafito`
  (secundario), `--linea` (divisores), `--borde` (controles, 3:1), `--kappa`
  (rojo de marca: logo, estado activo, foco), `--cuero` (numerales) y `--wa`
  (verde WhatsApp oscurecido para contraste AA). Fuentes `--font` y `--serif`,
  escala `--t-*`, radios `--r`, `--r-img`, `--r-pill`. Usá los tokens; no
  agregues hex sueltos.
- **Alineación a la columna**: toda sección de ancho completo usa
  `padding-inline: var(--pad-x)`, que alinea su contenido a la columna de
  `--max` (1200px). **No** uses `max-width + margin: auto` en los hijos de
  una sección: eso hacía que los `<p>` perdieran su límite de 68ch y que
  formularios con `margin-left: 0` quedaran pegados al borde.
- **Breakpoints**: pocos y por componente, todos `max-width` (960 nav,
  860 grillas de 2 columnas, 760/640/560 ajustes finos). Cada regla
  responsive vive junto al componente que ajusta, no en un bloque aparte.
- **Estilo de textos**: títulos en mayúscula inicial (castellano, no
  "Title Case"), sin mayúsculas forzadas ni el patrón "Palabra — fragmento".
  Botones con verbos que dicen qué pasa ("Agregar al presupuesto").
- **Analytics (GA4) automático para WhatsApp, email y productos**: `trackClicks()`
  (`lib/analytics.js`, lo activa `Layout`) mide todo enlace a `wa.me`
  (`whatsapp_click`), `mailto:` (`email_click`), al formulario de reseña de Google
  (`review_click`, desde 1/11/2026: Nosotros y Contacto) y a la página de un producto
  (`select_item`), con `location`, `page_path` e `item_name`. **No agregues
  `trackEvent('whatsapp_click')` a mano** (duplicaría el evento): poné
  `data-cta="nombre"` en el botón o su contenedor y, si no es la página del
  producto, `data-item="Nombre del producto"`. `add_to_cart` lo envía
  `CartContext`. Para otras acciones, `trackEvent(nombre, params)`.
- **Links de WhatsApp de producto**: `whatsappUrlFor(priceQuestion(p), productPath(p))`
  (`data/contact.js`, `data/products.js`): el mensaje dice el producto y termina con la URL.
- **Fallback-first para datos de Firestore**: páginas como `Catalogo.jsx`,
  `Nosotros.jsx` (testimonios) y `FAQ.jsx` arrancan con un array
  `FALLBACK_*` hardcodeado y llaman a `loadFireDB()` (de
  `lib/firebaseConfig.js`), que descarga `lib/firedb.js` solo si hay
  credenciales reales. Si Firestore falla o no está configurado, el
  fallback queda y el sitio sigue andando. **No asumas que el catch
  silencioso es un bug** — es intencional. No hagas `import('../lib/firedb')`
  directo: saltearías la guarda.
- **`Picture` component para imágenes**: envuelve `<img>` en `<picture>`
  con un `<source>` `.webp` **solo** si el archivo está en
  `WEBP_AVAILABLE` (Picture.jsx). Si agregás un .webp nuevo a
  `public/images`, sumalo a esa lista. Ojo: si el navegador elige un
  `<source>` que da 404, NO vuelve al `<img>` — muestra la imagen rota.
  No usar para imágenes de meta tags (`og:image`).
- **Hidratación (importante)**: el HTML prerenderizado y el primer render
  del cliente tienen que ser idénticos, o React descarta el HTML y
  re-renderiza todo. Reglas: (1) el `<Suspense>` de las páginas lazy vive
  en `Layout.jsx` porque Layout se renderiza igual en ambos lados — no lo
  muevas a `App.jsx`; (2) nada de leer `sessionStorage`/`window` en el
  estado inicial (ver cómo `CartContext` carga el carrito en un effect);
  (3) nada que dependa de JS para el layout inicial (el espacio bajo el
  navbar fijo es CSS: `#contenido { padding-top }`). Para verificar:
  `vite preview` y abrir las rutas **con barra final** (`/contacto/`):
  sin barra, el preview de Vite sirve el HTML de la home y aparecen
  errores #418 falsos.
- **Validación de cada cambio**: el flujo de trabajo establecido en este
  proyecto es siempre: editar → `get_errors` en los archivos tocados →
  `npm run build` completo (esperar "15 rutas + 404.html" sin warnings) →
  `npx react-doctor@latest --verbose --scope changed` (el puntaje no debe
  bajar) → commit descriptivo (explicando el *por qué*, no solo el *qué*) → push.

## 5b. GEO (optimización para buscadores con IA) — cómo está armado

- **Una sola entidad, un solo grafo.** `lib/schema.js` arma el JSON-LD con
  `@id` estables: `#organization` (LocalBusiness: Taller Kappa S.R.L.),
  `#brand`, `#website`, y `<URL de la ficha>#producto` por producto. `Layout`
  emite empresa + marca + sitio en todas las páginas; `Seo` emite el nodo de
  la página (WebPage/AboutPage/ContactPage/CollectionPage), su breadcrumb y lo
  extra (Product, FAQPage, ItemList, Service). Los productos referencian a la
  empresa por `@id` (`manufacturer`, `brand`), no con un objeto suelto.
- **`Product` se declara una sola vez, en su ficha.** En listas, catálogo de la
  empresa y relacionados, `productStub()` es una referencia (`@id`, `name`,
  `url`) **sin `@type`**: tipada, Google la contaba como Product suelto sin
  `offers` (36 errores en Search Console hasta el 31/10/2026).
- **El Sillón BKF es UNA entidad con UNA URL**: `/sillon-bkf/` es la página del producto y
  su `@id` (`/catalogo/sillon-bkf-premium/` es solo una redirección).
- **Datos reales o nada.** Sin precio, SKU, GTIN, reviews ni rating. Todo lo que
  figura en `business.js`/`products.js` ya estaba publicado en el sitio. Si
  un dato nuevo no se puede demostrar, no se agrega.
- **Respuesta primero.** Cada ficha, categoría y página institucional abre con
  una definición citable (`definition`), seguida de tabla/lista y preguntas
  visibles. El FAQPage solo existe donde las preguntas están a la vista.
- **Sin superlativos ni cifras sin respaldo** ("los mejores", "ahorrás 30-50%",
  "estabilidad garantizada"): se sacaron. Si el dueño puede respaldar alguna,
  que la agregue con la fuente.
- **`llms.txt`** se genera en cada build desde los mismos datos. Es una ayuda
  opcional: ningún buscador ni asistente garantiza usarlo.
- **robots.txt**: el del repo no tiene reglas por agente, solo `Disallow: /admin`.
  El publicado empieza con el bloque gestionado de Cloudflare, que bloquea a los
  rastreadores de **entrenamiento** de IA y agrega `Content-Signal` (decisión del
  dueño, `docs/seo/cloudflare-paso-a-paso.md` paso 6). Los de búsqueda y
  asistentes siguen permitidos. Lighthouse da SEO 92 solo por esa línea.
- **Textos que deben coincidir entre sí** (cambiar uno obliga a revisar los
  otros): plazos de entrega (`/envios/` ↔ FAQ del Sillón BKF ↔ FAQ general),
  cuidados (`/garantia/` ↔ FAQ y guía BKF), dirección/horario (`business.js` ↔ footer ↔
  contacto ↔ FAQ).

## 5c. SEO + GEO fase 2 (1/10/2026) — qué cambió y por qué

El análisis completo (SERPs, content gap, clusters, matriz, lista de indexación y
acciones externas) está en `docs/seo/seo-geo-fase-2-competencia.md`. Lo que hay que
saber al tocar el código:

- **Páginas nuevas con intención propia (no duplicarlas):** `/bkf/` (guía
  informativa: "qué es BKF", historia, cómo elegir) y `/mobiliario-comercial/`
  (servicio B2B). `/sillon-bkf/` es la página *comercial* del BKF y `/proyectos/`
  es el *portfolio*. Si se agrega contenido, ponerlo en la página cuya intención
  corresponde.
- **Menú:** destaca las dos páginas comerciales (`Sillón BKF` y `Mobiliario
  comercial`). La guía y Proyectos van en el footer y en enlaces del contenido.
- **No hay páginas** para `mesa BKF`, `mesa ratona`, `muebles para living`, etc.
  porque el taller no fabrica esos productos. Crearlas exige ampliar el catálogo
  en `data/products.js`, no solo escribir texto.
- **Precio:** ningún producto lo tiene (se cotiza por WhatsApp). Si se decide
  publicarlo, se carga `price: { amount, currency, validUntil?, note? }` en el
  producto y la ficha, `/sillon-bkf/` y el JSON-LD lo toman solos.
- **Performance (Lighthouse mobile, 99 en las 16 páginas en lab):** la fuente
  Archivo está **autoalojada** (`public/fonts/`, `@font-face` en `global.css`,
  preload en `index.html`); los íconos son **SVG en línea** (`Icon.jsx`: para uno
  nuevo hay que copiar su SVG al mapa); el mapa de Google se monta al llegar al
  footer; el script de GA4 se descarga en la primera interacción o 3 s tras el
  `load` (la cola de eventos se define al instante). No volver a agregar hojas de
  estilo ni fuentes de terceros en el `<head>`.
- **Antes de dar por buena una pantalla mobile**, probar a 360 px (es el ancho de
  Android más común). Un `grid-template-columns: repeat(2, max-content)` en el
  footer ya causó un desborde a ese ancho; usar `minmax(0, …)` y envolver texto.
- **Fuera del código (Cloudflare):** `http://` no redirige a `https://`, el email
  del HTML visible sale ofuscado y el caché de estáticos es corto. Detalle en el
  documento de la fase 2, §9.


## 5d. SEO Google + Local + IA, fase 3 (1/10/2026)

Detalle, evidencia y checklists (Search Console, Perfil de Empresa de Google,
autoridad externa) en `docs/seo/seo-google-fase-3.md`. Lo que hay que saber del código:

- **Imágenes:** cada foto de producto tiene además `-4x3.jpg` (1200x900) y
  `-16x9.jpg` (1200x675), generadas con `scripts/build-social-images.sh` (se corre
  aparte de `build-images.sh`). Las 16:9 son el `og:image`; las tres proporciones
  van al `Product` como `ImageObject`. Si se reemplaza una foto, correr ambos scripts.
- **Robots meta:** `max-image-preview:large, max-snippet:-1, max-video-preview:-1`
  en todas las páginas indexables (en `Seo.jsx`).
- **Entidad:** `LocalBusiness` + `FurnitureStore`; `WebSite.alternateName`. `sameAs`
  sigue sin agregarse porque no hay perfiles oficiales verificados.
- **`ProductGroup` no se usa a propósito:** los colores son opciones de cotización
  sin precio ni SKU propios.
- **Medición de IA:** `analytics.js` envía el evento `ai_referral` a GA4 si la visita
  viene de ChatGPT, Perplexity, Gemini, Copilot o Claude (referrer o `utm_source`).
  Google AI Overviews / AI Mode se mide en Search Console, no acá.
- **Fotos de producto (sillón y banco):** son fotos del producto con el fondo
  reemplazado con IA (Gemini). Desde el 31/10/2026 se publican SIN la marca ✦
  visible (se limpió con inpainting, no recortando), y el pie de todas las
  páginas avisa «Fotos de producto ilustrativas: el fondo fue editado
  digitalmente». Mantener ese aviso mientras sean estas fotos. La base de mesa
  no tenía marca. Siguen siendo reemplazables por fotos reales del taller (las
  exige el Perfil de Empresa de Google).

## 5e. Recuperación SEO (1/10/2026) — reglas que NO hay que romper

Auditoría completa en `docs/seo/recuperacion-seo.md` (línea de tiempo, causas con
evidencia, mapa query → URL y qué revisar en Search Console). Reglas que salen de ella:

- **No cambiar URLs publicadas.** El sitio ya cambió de esquema tres veces en 15 días
  (`.html` → sin barra → con barra) y las URLs viejas dieron 404; eso es la causa más
  probable de la pérdida de posiciones. Si una URL cambia, hay que dejar una redirección
  en `LEGACY_PAGES` (`scripts/prerender.js`) y, mejor, un 301 real en Cloudflare.
- **El Sillón BKF tiene UNA sola URL: `/sillon-bkf/`** (`path` en `data/products.js`).
  `/catalogo/sillon-bkf-premium/` es solo una redirección. Los enlaces a un producto se
  arman siempre con `productHref(p)`, no con `/catalogo/${slug}/`. No volver a crear una
  ficha aparte: competiría contra la landing.
- **"Buenos Aires" va en el título y el H1** de las páginas que apuntan a búsquedas
  geográficas (landing, catálogo, categorías, fichas, mobiliario comercial, nosotros,
  home). La fase 2 lo había quitado de `/sillon-bkf/` y fue una regresión.
- **Una intención = una URL principal** (tabla en el documento). `/sillon-bkf/` es la
  única que disputa "sillón BKF / comprar sillón BKF / … Buenos Aires"; `/bkf/` es
  informativa; no crear páginas como `/comprar-bkf-buenos-aires/`.
- **Variar los anchors** hacia las páginas clave; no repetir el mismo.
- **El sitio no vende ni cobra**: se arma un presupuesto que llega a WhatsApp. El
  contenido de "comprar" explica ese flujo (pasos, plazos por zona, retiro), sin pago online.
- **Fotos con los nombres viejos** (`bkf1.jpg`, `bkfapoyapies.jpg`, `mesa.jpeg`) siguen en
  `public/images/` solo para que Google Imágenes no reciba 404. No borrarlas.

## 5f. Texto animado (TypeWriter, ShimmerText, ScrollText)

Basados en los componentes de KokonutUI (kokonutui.com/docs/texts/…), pero **reimplementados sin
Tailwind ni `motion`**: los originales los necesitan (más ~40 kB de JS) y el proyecto no los usa.
Están en `src/components/` y su CSS en la sección 19d de `global.css`. Reglas que cumplen y que hay
que respetar si se usan en otro lado:

- **El contenido siempre está en el HTML**, visible y completo. `TypeWriter` arranca mostrando la
  primera frase entera (no vacío) y lleva el texto de todas las frases en un `visually-hidden`;
  `ScrollText` nunca empieza en `opacity: 0`. Nada que dependa de JS para existir.
- **`prefers-reduced-motion` desactiva la animación** (el tipeo queda fijo, el destello es texto
  normal y el resaltado cambia solo el color). El destello también se apaga con colores forzados.
- **Sin saltos de layout**: el renglón del typewriter reserva su alto.
- **Contraste AA**: `ShimmerText` va del color del texto al rojo de marca; `ScrollText` alterna
  `--hierro` (activo) y `--grafito` (atenuado, 7:1). No usar opacidades que bajen del contraste.
- `ScrollText` usa el scroll de la página (el original usa un contenedor de 300 px con scroll
  propio, que atrapa el scroll).
- Usos hoy:
  - **Home:** typewriter en el hero (frases de `HERO_PHRASES`), destello en "Cotizamos por WhatsApp en
    el día." y `ScrollText` en "Por qué pedirle el presupuesto a la fábrica".
  - **`/sillon-bkf/`:** destello en "Pedís el presupuesto por WhatsApp" (el `lead` de `PageHero` acepta
    un nodo), typewriter con los acabados junto a las muestras de color (`FINISHES`) y `ScrollText` en
    "De qué está hecho el sillón BKF" (`MADE_OF`, los mismos datos de la ficha técnica y la garantía).
  - **`/mobiliario-comercial/`:** destello en "Cotizamos por WhatsApp.", typewriter con los rubros
    (`SECTOR_PHRASES`, derivadas de `SECTORS`, una sola fuente) y `ScrollText` en "Para qué tipo de
    negocio". En pantallas de 560 px o menos la frase del typewriter va en su propio renglón y el
    contenedor reserva dos (`min-height`), para que el alto no cambie al escribir.
  - Cobertura geográfica: el contenido dice "Capital Federal (CABA)", porque así lo busca la gente; el
    schema de `areaServed` lleva `alternateName` ['Capital Federal', 'CABA'].
  - Los H1 siguen siendo estáticos. El typewriter se pausa fuera de pantalla: si queda debajo de la
    primera pantalla (como en la landing) no anima hasta que se hace scroll hasta él; es lo esperado.
- Si se prueba con un iframe, ojo: dentro de un iframe el `IntersectionObserver` mide contra la
  ventana superior y el resaltado de `ScrollText` parece no funcionar; probar a nivel superior.

## 5g. Fase 4: de la búsqueda a la venta (5/10/2026)

Diagnóstico, competencia con precios, mapa keyword → URL → CTA, priorización y
pendientes en `docs/seo/fase-4-ventas.md`. Lo que hay que saber del código:

- **La conversión del sitio es `whatsapp_click`** (marcarla como evento clave en GA4).
  Ver la convención de analytics en la sección 5.
- **FAQ general en `data/faq.js`**: la usan `/faq/` y `llms.txt`. Los plazos tienen que
  coincidir con `/envios/` y con la FAQ de `/sillon-bkf/`.
- **Productos**: `article: 'la'` para nombres femeninos (`theName(p)`, `ofName(p)`:
  "de la Base de Mesa Flat") y `heading` para el H1 de la ficha (con "Buenos Aires").
- **Los buscadores con IA todavía citan el precio viejo ($280.000, mayo 2026)** y "compra
  online" de versiones anteriores del sitio. La FAQ y `llms.txt` aclaran que no hay
  precio de lista; la solución de fondo es publicar el precio vigente.
- **No crear `/bkf-cuero`, `/comprar-bkf-buenos-aires`, `/fabricante-bkf`, etc.**: misma
  intención y mismo producto que `/sillon-bkf/` (ver §3 del documento).

## 5h. Modo en inglés (31/10/2026)

Botón **EN/ES** en la barra de navegación (`Navbar.jsx`). El español sigue siendo el idioma
del sitio y el único que se prerenderiza/indexa; el inglés es un modo secundario del lado
del cliente. Código en `src/i18n/`:

- `LangContext.jsx`: estado del idioma (`useLang()`: `lang`, `isEn`, `t`, `toggle`). Guarda la
  elección en `localStorage` (`kappa-lang`); también acepta `?lang=en`. **No detecta el idioma
  del navegador a propósito**: Googlebot renderiza con `en-US` y terminaría indexando inglés.
- `translate.js`: traduce el DOM ya hidratado (nodos de texto, `alt`/`aria-label`/`title`/
  `placeholder`, `<title>` y metas) con un `MutationObserver`; al volver a español restaura los
  originales. Reglas regex para textos con datos (avisos del carrito, `Ficha de X`…).
- `en.js`: diccionario ES→EN (~830 entradas). La clave es el texto en español tal como sale en
  pantalla, con espacios normalizados. **Lo que no está en el diccionario queda en español.**

Reglas para no romperlo:

- **Si agregás o cambiás un texto visible, agregalo a `en.js`** (si no, en inglés se ve en español).
  Los textos con variables se parten en nodos de texto: traducir cada fragmento, o agregar una
  regla en `RULES`. Textos que se escriben letra por letra (`TypeWriter`) se traducen en React con
  `t()`, no en el DOM.
- La traducción del DOM arranca recién cuando la página lazy hidrató (`markReady()` lo llama
  `FloatWaSentinel` en `Layout.jsx`); el idioma guardado se aplica en ese momento y no antes.
  Si se cambia el contexto antes, React descarta el HTML prerenderizado.
- `translate="no"` en un elemento lo excluye de la traducción (lo usa el propio botón).
- El mensaje prellenado de WhatsApp (`data/contact.js`, `CartContext`) sigue en español: el taller
  atiende en español. El `en.js` se dejó fuera del bundle principal (chunk aparte, solo se baja en inglés).
- El React #421 que salía al hidratar quedó resuelto el 1/11/2026 (ver §5i).

## 5i. Hidratación sin #421 (1/11/2026)

`main.jsx` descarga el chunk de la página de la URL de entrada **antes** de llamar a `hydrateRoot`
(`matchRoutes` sobre `ROUTES` → `PAGE_LOADERS[page]()`) y se lo pasa a `App` como `initialPage`;
`App` usa ese componente ya resuelto en lugar de su `lazy()`. Así la hidratación no se suspende: antes
el `<Suspense>` de `Layout` quedaba a medio hidratar y la primera actualización de estado lo pasaba a
render de cliente (React #421), tirando el HTML prerenderizado en cada carga. El resto de las páginas
sigue siendo lazy. Si el import falla, se sigue con `lazy()` como antes.

- Ojo al probar con `vite preview`: para URLs que no existen sirve el HTML de la home (no `404.html`),
  así que al hidratar `NotFound` aparecen #418/#422. Es solo del servidor local; GitHub Pages
  devuelve `404.html` con `#root` vacío y ahí se monta con `createRoot`.
- Lighthouse (12, móvil) el 1/11: home 88 rendimiento / 100 accesibilidad / 92 SEO; `/sillon-bkf/` 97.
  El 92 de SEO es la línea `Content-Signal` que Cloudflare antepone a `robots.txt` (ver §5): no se
  arregla desde el código. Se probó sacar la animación del hero y no cambió FCP/LCP (la foto ya se
  pinta en el primer cuadro), así que se dejó.

## 5j. Mejora integral (15/11/2026)

Diagnóstico, matriz priorizada, mediciones antes/después y pendientes en
`docs/mejora-integral-2026-11.md`. Lo que hay que saber al tocar el código:

- **Foto sin editar del sillón**: `sillon-bkf-cuero-en-casa.jpg` (recorte 4:5 de la
  foto que dio el dueño; variantes de 480/800/960 px, en `RESPONSIVE` de `Picture.jsx`).
  Va en la home (`.home-feature`) y en la galería de `/sillon-bkf/` (`SHOTS`). El pie
  dice "Foto sin editar, en una casa"; el de la otra, "Foto de producto, fondo editado".
  **No** es la imagen del `Product` en el JSON-LD ni el `og:image`: esas siguen siendo
  las de `data/products.js`.
- **Orden de la home**: hero → clientes → productos → foto real → cómo funciona →
  por qué la fábrica → qué es Taller Kappa → para elegir y pedir → CTA. Los textos
  institucionales (los que citan los buscadores con IA) siguen completos, más abajo.
- **Preguntas en `<details>`** en `/sillon-bkf/` y `/mobiliario-comercial/`
  (`details.bkf-faq-item`): la respuesta está siempre en el HTML, así que el
  `FAQPage` sigue siendo válido. Las fichas y categorías, con dos preguntas, siguen abiertas.
- **Presupuesto**: `quote.kind` (`QUOTE_KINDS` en `data/contact.js`) agrega "Es para:
  Particular / Local o empresa" al mensaje. `whatsapp_checkout` lleva `customer_type`
  y `has_zone`.
- **Consultas de empresa**: usar `B2B_QUOTE_MESSAGE` (`data/contact.js`), que deja
  escritos los datos para cotizar. No volver a escribir el mensaje a mano en cada página.
- **Acabados**: `FINISH_COLORS` en `data/products.js` (antes copiado en dos páginas).
- **Estilos nuevos**: sección 21 de `global.css`.
- **Cómo se probó** (no quedó en el repo): Chrome automatizado con `puppeteer-core`
  recorriendo 15 páginas en 9 anchos y los flujos de presupuesto, contacto, menú,
  galería, idioma y `/admin`. Ojo: las capturas de página completa de páginas muy
  altas salen con el layout de mobile mezclado; es un artefacto de la captura, medir
  con `getComputedStyle` antes de creer que hay un bug.
- **Medidas del sillón: resuelto el 19/11/2026.** Se confirmaron las de `FOTOCONMEDIDAS.png`:
  **77 x 87 x 102 cm (ancho x profundidad x alto)**. Reemplazaron a 78 x 70 x 90 cm en las 20
  apariciones (ficha, FAQ, categorías, guía, diccionario en inglés; de ahí salen `llms.txt` y el
  JSON-LD). La fuente única es `dimensions` del sillón en `data/products.js` (la usa el 3D, §5k);
  los textos que las repiten se buscan con `grep -rn "77 x 87 x 102\|77x87x102"`. La imagen en sí
  sigue sin publicarse.

## 5k. Productos en 3D (19/11/2026)

Los tres productos están modelados por código. El sillón usa las medidas publicadas (77 x 87 x 102 cm) y
muestra sus cotas. El banco y la base son **ilustrativos** (22/12/2026): su `geometry` sirve solo para dibujar, no lleva
cotas (`labels: () => []`), no va en ningún texto y la leyenda dice «Modelo 3D ilustrativo». Se ven en dos lugares: la
miniatura "3D" de la galería de cada ficha (`/sillon-bkf/`, `/catalogo/banco-bkf/`,
`/catalogo/base-de-mesa-flat/`) y el showroom con scroll (§5l).

- **Archivos:**
  - `lib/product3d.js`: three.js puro, con los 3 modelos (`MODELS`), el visor (`createViewer`), el showroom
    (`createStage`) y los capítulos de cámara (`STAGE_KF`).
  - `data/product3d.js` (`PRODUCT_3D`): qué se elige en cada producto, las etiquetas de las cotas, cómo se
    escribe en el presupuesto y los textos del showroom.
  - `components/Product3D.jsx`: visor, panel y grupos de opciones.
  - `components/Showroom3D.jsx`: el showroom.
  - `lib/loadProduct3d.js`: el `import()`.
  - Estilos: secciones 23 y 24 de `global.css`.
- **Para sumar un producto:**
  1. Agregar su modelo en `MODELS` (con `object`, `guides`, `size`, `setOption`, `update`, `setLayer` y
     `setExplode`).
  2. Agregar sus 4 keyframes en `STAGE_KF`.
  3. Agregar su configuración en `PRODUCT_3D`.
  4. Traducir los textos en `en.js`.
- **Opciones = datos publicados:**
  - sillón: acabado (`FINISH_COLORS`) y cuero (`LEATHER_COLORS`, los que nombra la FAQ);
  - banco: acabado (la FAQ de asientos los publica para "sillones y bancos") y cuero negro, marrón o
    natural (confirmado por el dueño el 19/11/2026; publicado en la fila "Tapizado" de su ficha);
  - base: acabado (los mismos 5, a pedido del dueño el 19/11/2026; publicados en la fila "Colores" de su
    ficha). La altura y la tapa las dice la persona: el presupuesto agrega «Altura y tapa a definir» (`quoteItemOption`).
- **Vista rápida del catálogo (`/catalogo/`):** al tocar la foto de un producto se abre el modal en 3D (con
  selector Foto / 3D) y las opciones de `PRODUCT_3D` cambian el modelo en el momento; el visor solo existe con el
  modal abierto (al cerrarlo se libera WebGL). `view_3d` con `location: 'catalogo_modal'`.
- **Cómo llega al presupuesto:** `addToCart(producto, describe(valores))`, por ejemplo `"Negro Mate, cuero marrón"`
  o `"Cromado"`. En inglés se traduce con reglas de `translate.js`.
- **Peso cero en la carga:** three.js (~145 kB gzip) es la única dependencia nueva y vive en su propio
  chunk (`product3d-*.js`). Lo descarga `loadProduct3d()` al tocar la miniatura (se adelanta al pasar el
  mouse o enfocarla) o al acercarse al showroom. `chunkSizeWarningLimit` está en 600 kB solo por ese
  chunk. No importarlo de forma estática en ningún lado.
- **Hidratación:** la galería arranca en la foto, igual que el HTML prerenderizado; el visor existe solo
  después de un clic. En `Producto.jsx` la galería y el showroom llevan `key={slug}` para volver a cero
  al pasar a otro producto.
- **Sin React Three Fiber** a propósito (el sitio usa React 18 y evita librerías extra). El bucle de
  render se pausa fuera de pantalla y con la pestaña oculta; `prefers-reduced-motion` apaga el giro solo.
  El `IntersectionObserver` del bucle usa el **último** cambio que recibe: con el primero, la escena de la
  base quedaba congelada cuando llegaban "fuera" y "dentro" juntos.
- **Medición:** `view_3d` con `location` (`ficha_galeria`, `ficha_showroom`, `home_showroom`); los botones
  llevan `data-cta` (`sillon-bkf_3d`, `ficha_3d_galeria`, `ficha_3d_showroom`, `home_3d`).

## 5m. Fotos sin recorte, botón del hero visible y un solo selector (19/11/2026)

Medido en producción con el navegador (porcentaje visible de cada foto y posición del botón):

- **Hero de la home:**
  - La caja de la foto es cuadrada como la foto, así que la foto se ve entera (antes, entre el 80 % y el 82 %).
  - En celular, los botones van justo después del título y la bajada, con CSS `order`; el HTML no cambia. Con la
    foto entera habían quedado entre 82 y 165 px abajo de la primera pantalla.
  - En pantallas bajas (`max-height: 820px`) el título se achica: en 1366 x 768 el botón quedaba 21 px abajo.
  - Si se toca el hero, medir que el botón siga a la vista en 360 x 780.
  - En escritorio el título tiene un tope de 5,5rem y la foto va centrada en vertical. Con el título de 100 px
    quedaba un hueco de 120 a 160 px debajo de la foto (1440 a 1536 px); ahora lo que sobra se reparte parejo,
    unos 58 px arriba y abajo en 1440 x 900.
- **Showroom oscuro:** entra y sale con un degradé (`.bkf-stage-fade--in` y `--out`), puesto afuera de la sección
  para no cambiar la cuenta del scroll. `fadeFrom` es el fondo de lo que viene antes (en la home, `var(--blanco)`). El brillo
  rojo de abajo termina antes del borde, para que el degradé no lo corte.
- **Tarjetas de "Lo que fabricamos":** son cuadradas, como las fotos del sillón y el banco; en 4:5 se cortaban las
  puntas. La base (foto vertical) queda justa: entra entera, con poco margen arriba y abajo.
- **Fotos verticales en la galería de una ficha:** van en una caja 3:4 (clase `is-portrait`).
- **Un solo selector de opciones por ficha** (`Product3DOptions`, en la columna de datos):
  - "Agregar al presupuesto" agrega exactamente lo elegido; antes agregaba siempre "Negro Mate".
  - Elegir una opción pasa la galería al 3D.
  - El panel del visor solo tiene la ayuda y las cotas.
  - En `/sillon-bkf/` se sacaron las muestras que agregaban al presupuesto con un toque.

## 5l. Showroom 3D con scroll (home y fichas, 19/11/2026)

Sección oscura con el producto en 3D fijo (sticky), que cambia con el scroll en 4 capítulos:
- **Home**, después de "Lo que fabricamos": el sillón.
- **Fichas del banco y de la base**, después de la ficha.

Capítulos por producto:
- **Sillón:** diseño de 1938, estructura (el cuero se disuelve), cuero, y medidas con cotas + acabados.
- **Banco:** lo mismo en formato banqueta.
- **Base:** la base completa; la chapa de 10 mm (la columna se levanta); la columna; las alturas, con
  selector de altura y columna.

Todos terminan en "Agregar al presupuesto". Es la única animación ligada al scroll del sitio y se agregó a
pedido (el rediseño de sept. 2026 no tenía).

- **Mismo modelo que la galería:** `createStage` y `createViewer` usan los mismos `MODELS`. Las distancias
  de cámara de `STAGE_KF` están en la escala del sillón y se ajustan al tamaño de cada producto
  (`frameScale`).
- **Los textos no dependen de JS:** las tarjetas son HTML prerenderizado que pasa por encima de la escena; nada
  arranca oculto. No convertirlas en textos que aparecen/desaparecen con JS.
- **three.js se descarga al acercarse** (media pantalla antes de la sección), nunca en la carga de la página: no
  cambia LCP ni TBT. Con "ahorro de datos" o sin WebGL queda una foto. `prefers-reduced-motion`: la silla salta de un
  capítulo al otro sin recorrido y no hay polvo ni balanceo.
- **Rendimiento en pantalla:** el bucle de render se pausa fuera de la sección; la resolución tiene tope (`maxDpr`).
  El progreso del scroll se escribe en `--p` (CSS) y en la escena, sin re-render de React por cuadro.
- **Celular:** la tarjeta tapa la parte de abajo. El componente mide cuánto espacio deja libre cada tarjeta
  (`ResizeObserver`, cambia con la fuente y el idioma) y la escena encuadra la silla entera en esa franja
  (`setFreeSpace`). Si se agrega texto a una tarjeta, la silla se achica sola.
- **Color fiel a las muestras:** los dos visores usan `NeutralToneMapping` (Khronos PBR Neutral, pensado para
  productos). Con ACES y luz cálida el cuero marrón se veía naranja.
- **Celular, ancho:** además del alto, el encuadre deja entrar el producto girado con sus cotas y etiquetas
  (en el banco, la etiqueta "Alto" quedaba cortada).

## 5n. Rediseño premium y conversión (22/11/2026)

Diagnóstico con mediciones, cambios, comparativa y pendientes en
`docs/mejora-premium-2026-11.md`. Lo que hay que saber al tocar el código:

- **Sistema de diseño** (cabecera y sección 1 de `global.css`): títulos h1/h2 en
  `--serif` (un solo peso: la jerarquía es el tamaño), h3 y texto en Archivo.
  Rótulos editoriales con `.eyebrow` (mayúscula inicial, nunca mayúsculas
  forzadas). Botones en píldora (`.btn-main`, `.btn-outline`, `.btn-wa` para lo
  que abre WhatsApp). Fotos casi sin redondeo (`--r-img`) sobre `--arena`. Los
  pies de foto son placas de papel, no rótulos negros.
- **Archivo ya no tiene eje de ancho**: el archivo es `archivo-latin-v2.woff2`,
  instancia a 100 %. `font-stretch` no hace nada: no volver a usarlo.
- **Fichas de producto = caja de compra** (`.pdp`, sección 13): breadcrumb, y en
  la grilla `head` (rótulo + h1 + bajada), `media` (galería, fija en escritorio),
  `buy` (precio, opciones, botones, `TrustList`) y `details` (la definición
  citable y las especificaciones). El h1 de la ficha vive ahí, no en `PageHero`.
  La medida de control: en 1440 x 900 "Agregar al presupuesto" tiene que quedar
  en la primera pantalla (lo prueba `tests/e2e/conversion.test.mjs`).
- **Barra de compra** (`components/ProductBuy.jsx`, `BuyBar`): aparece cuando los
  botones de la ficha no se ven y agrega la variante elegida. Se esconde cerca de
  `.bkf-stage-actions`, `.cta-section` y el pie; mientras se ve, el WhatsApp
  flotante se oculta (CSS con `:has`). Oculta es `inert`.
- **Variante desde la tarjeta del catálogo**: `cardVariant()` agrega las opciones
  iniciales del 3D (las mismas de la ficha); si hay opciones obligatorias (la
  base) abre la vista rápida.
- **Mensaje de WhatsApp del presupuesto**: lo arma `quoteMessage()` en
  `lib/leads.js` (con pruebas). El campo opcional "Comentarios o medidas a
  medida" (`quote.comment`, 400 caracteres) va en el mensaje, en el PDF y, en
  Firestore, dentro de `detalle`: no hay campo nuevo para las reglas.
- **Aviso con acción**: `showToast(msg, { label, onClick })`. Al agregar un
  producto ofrece "Ver presupuesto" y el contador de la barra late una vez.
- **CTA arriba** en `/mobiliario-comercial/` y `/contacto/` (`PageHero` recibe los
  botones como `children`, clase `.page-hero-actions`).
- **3D**: con contexto WebGL perdido, el showroom pasa a la foto y el visor avisa;
  con `deviceMemory` o `hardwareConcurrency` de 2 o menos, el showroom no carga
  la escena (igual que con ahorro de datos).
- **Inglés**: los textos nuevos están en `en.js` y el contador "N unidades" tiene
  regla en `translate.js`. Un rótulo armado con variables va en nodos de texto
  separados (ver `.card-eyebrow`), así se traduce cada parte.

## 5o. Operación growth (25/11/2026)

Datos (Search Console, GA4, Perfil de Empresa, competencia), diagnóstico, plan de
90 días y medición en `docs/growth/` (empezar por `README.md`). Lo que hay que saber
al tocar el código:

- **GA4 solo en el dominio publicado**: `initGA()` exige `isProductionHost()`
  (`tallerkappa.com.ar` o `www.`). Antes `vite preview`, las pruebas y Lighthouse
  mandaban datos reales (27 % de las páginas vistas del 28/10 al 24/11). Lo prueban
  `tests/unit/analytics.test.mjs` y `tests/e2e/analytics.test.mjs`; la E2E mapea el
  dominio al servidor local con `--host-resolver-rules`, desactiva HTTPS-First y le
  pasa `allowedHosts` a `vite preview` (si no, responde 403). Consecuencia: Lighthouse
  en local ya no incluye el costo de gtag.js y puede dar algo mejor que producción.
- **Bloque "para locales" en las fichas**: un producto con `business` en
  `data/products.js` (hoy solo la Base de Mesa Flat) muestra `ProductBusiness`
  (`Producto.jsx`): prueba de cliente, condiciones y un WhatsApp propio
  (`data-cta="ficha_empresas"`). La barra fija de compra se esconde mientras esos
  botones se ven (`ProductBuy.jsx`). Las condiciones repiten las de `/envios/` y la
  FAQ: si cambian allá, cambiarlas en `business`.
- **`CATEGORIES[].quoteLabel`**: cómo se nombra la categoría en el WhatsApp de la
  página de categoría ("bases de mesa", no "mesas").
- **Mueblerías, fabricantes y estudios** en `/mobiliario-comercial/`: sección propia con
  `STRUCTURES_QUOTE_MESSAGE` (`data/contact.js`, `data-cta="mc_estructuras"`). No va en
  `SECTORS` a propósito: esos rubros los escribe el hero después de "Equipamos".
  "Se puede pedir solo la estructura": confirmado por el dueño el 25/11/2026.
- **Excepción a la regla de §5e** en la ficha de la base: el título es "Base de Mesa de
  Hierro para Bar y Restaurante | Buenos Aires" (sin "| Taller Kappa", para no pasar de
  70 caracteres; Google muestra el nombre del sitio aparte). El h1 no cambió.
- **Títulos sin tocar** en `/bkf/`, `/sillon-bkf/` y la home: la caída de las búsquedas del BKF
  en noviembre es de autoridad (3 enlaces externos), no on-page. Volver a medir 3-4
  semanas después del deploy antes de cambiar títulos.
- **Sin tipo de factura ni envío bonificado** (pedido del dueño, 25/11/2026): el sitio no
  publica "factura A y B" en ningún lado, y el envío dentro de GBA se cotiza siempre según
  la zona. Tampoco se habla del embalaje (22/12/2026). No volver a agregarlos sin confirmación del dueño.
- **Confirmado por el dueño el 25/11/2026**: encargos de mueblerías, fabricantes y estudios
  a partir de plano, boceto o foto; nombrar a YPF Full, McDonald's y Sandro en la ficha de
  la base y en mobiliario comercial.
- **`page_view` manual, uno por página**: lo manda `FloatWaSentinel` (`Layout.jsx`) un
  cuadro después de que la página nueva montó, con `page_title`. En GA4 tiene que estar
  **apagado** "Cambios de página basados en eventos del historial del navegador" (medición
  mejorada); con eso prendido, cada navegación interna cuenta dos. **Apagado el 25/11/2026**,
  minutos después del deploy del PR #34; no volver a prenderlo. No volver a llamar a
  `trackPageview` desde `Layout`: el título todavía es el de la página anterior.
- **Datos personales en GA4**: el `click` automático de "Clics de salida" manda el enlace
  completo, y el de WhatsApp del presupuesto lleva nombre, zona y comentario. Se tapa con
  "Ocultar datos → parámetros de consulta de URL: `text`" en el flujo (**activo desde el
  25/11/2026**, verificado: llega `text=(redacted)`). Si se agrega otro enlace externo con datos
  de la persona en la URL, sumar ese parámetro ahí. Dimensiones registradas el 25/11/2026:
  `location`, `item_name`, `customer_type`, `has_zone`, `has_comment`, `ai_source`, `interest` y
  `color` (`docs/growth/ga4-configuracion.md`). Si se agrega un parámetro nuevo que se quiera ver
  en informes, hay que registrarlo ahí también.
- **Proyectos**: botón arriba (`proyectos_hero`) y "Cotizar algo similar" en cada caso
  (`proyecto_<slug>`, `projectQuoteMessage()` en `data/contact.js`). Los mensajes de empresa
  (`B2B_QUOTE_MESSAGE`, estructuras, casos) usan `whatsappUrlFor`, que agrega la URL de la
  página: así el taller sabe de dónde vino cada conversación.

## 5p. Mejoras por relevamiento de 22 sitios del rubro (4/12 y 16/12/2026)

Qué se revisó, qué se copió y qué no, en `docs/benchmark-2026-12.md`. Lo que hay que
saber al tocar el código:

- **Imágenes por combinación**: `npm run render:variants` (con `CHROME_PATH`) genera las
  60 WebP de `public/images/variantes/` con el mismo motor del visor 3D. Los nombres salen
  de `data/variants.js`; si cambia un color o el modelo, hay que regenerarlas (el build
  avisa si falta una). Siempre se rotulan como **render 3D**: no son fotos.
- **Componentes nuevos**: `LogoMark` (isotipo SVG en barra y pie), `ProductSwatches`
  (puntos de color en tarjetas), `VariantWall` (grilla de 15 combinaciones), `Testimonials`
  y `ClientCases`. Testimonios y proyectos tienen una sola fuente: `data/testimonials.js` y
  `data/projects.js`. Testimonios: se publican solo con la autorización escrita de quien firma; con la lista vacía, la
  sección no se muestra (§5s). **Sin estrellas**: nadie calificó con puntaje.
- **Rendimiento de la grilla**: `VariantWall` no pone el `src` de sus imágenes hasta que la
  grilla está a 600 px de la pantalla (IntersectionObserver). Con `loading="lazy"` solo,
  Chrome las bajaba junto con la foto principal y la ficha del sillón caía de 94 a 83-86 en
  Lighthouse móvil. Grilla, testimonios y casos usan `content-visibility: auto`. No sacar
  ninguna de las dos cosas sin volver a medir (quedó 91-92).
- **Inglés**: textos en `en.js` y dos reglas en `translate.js` («Render 3D: …» y
  «… (render 3D)»), cubiertas por `tests/unit/i18n.test.mjs`.
- **Medición**: evento `pick_variant` (`item_name`, `color`, `location`) al elegir desde la
  grilla; enlaces con `data-cta` (`home_combinaciones`, `home_empresas_b2b`, …).
- **No se agregó a propósito**: precio, cuotas, descuentos (decisión del dueño, 25/11/2026),
  estrellas, popups ni fotos de personas o lugares que el taller no tiene.
- **CPA**: el "B1502IFU" del PR #37 no corresponde a San Martín; el sitio dice CP 1650 y el
  CPA completo sigue pendiente (`docs/tareas-pendientes.md` §3).
- **react-doctor** (16/12/2026): 97/100; el único aviso, `no-giant-component` en
  `SillonBKF.jsx`, ya estaba en `main`.

## 5q. Origen de cada consulta en el WhatsApp (PR #39, 18/12/2026)

- **`lib/origin.js`**: `rememberOrigin()` (en `Layout`, al montar) guarda en `sessionStorage`
  el origen de la primera página de la sesión: UTM o referrer (Instagram, Google, Perfil de
  Google con `utm_campaign=perfil-empresa`, Google Ads con `utm_medium=cpc`, Facebook, asistentes de IA, WhatsApp). `withOrigin(url)`
  agrega «Llegué desde: Instagram (r05)» al `text` de un enlace `wa.me`. Se aplica **en el
  clic** (`trackClicks` en `lib/analytics.js`) y en el formulario de `Contacto.jsx`, nunca en
  el render: el HTML prerenderizado no cambia y no hay riesgo de hidratación. Las visitas
  directas no agregan nada; la línea va una sola vez aunque se haga clic dos veces.
  Pruebas: `tests/unit/origin.test.mjs`.
- **Para qué**: el dueño pega cada mensaje en el Centro de consultas
  (`marketing/herramienta-dueno/centro-consultas.html`, rama `growth/instagram-reels-dic-2026`)
  y ve consultas y ventas por canal y por Reel. Para que un Reel o una historia se atribuya,
  su enlace tiene que llevar `utm_source=instagram&utm_content=<id del Reel>`.
- **GA4 no ve el mensaje**: el parámetro `text` está oculto en el flujo desde el 25/11/2026
  (`docs/growth/ga4-configuracion.md` §3 A), así que la línea nueva tampoco llega.
- **Ficha del sillón**: «Se pide en …» rota los acabados hasta que la persona elige; después
  muestra la combinación elegida (estado `picked`, arranca en `false` en servidor y cliente).
- **Search Console ↔ GA4**: vinculados el 18/12/2026 (`sc-domain:tallerkappa.com.ar` ↔ flujo
  TallerKappa). Informes → colección «Search Console»: consultas y páginas de destino de Google
  con su interacción y eventos clave.

## 5r. Más consultas por WhatsApp (21/12/2026)

Punto de partida: el 6 % de los usuarios escribe y la mayoría de las consultas sale de páginas para locales.

- **Cotizador** en `/mobiliario-comercial/` (`B2BQuote.jsx`): cantidades, rubro, zona y pedido a medida; el mensaje lo arma
  `b2bQuoteMessage()` (`data/contact.js`). Sin datos, lleva la plantilla `B2B_QUOTE_MESSAGE`. No guarda nada. Se mide con
  `whatsapp_click` y `location: mc_cotizador`.
- **`ClientsStrip.jsx`**: la franja de clientes, compartida por la home, mobiliario comercial y Nosotros. **Muestra los nombres, no los
  logos** (decisión del dueño, 22/12/2026), igual que `/proyectos/`. Los archivos quedaron en `react-app/assets-src/logos-clientes/`, que no
  se publica. No volver a mostrarlos sin su OK.
- **Fichas**: «Consultar precio» (WhatsApp, verde) es la acción principal y «Agregar al presupuesto», la secundaria, también
  en la barra fija. `priceQuestion(p, variant)` nombra la combinación si la persona la eligió y pide cantidad y zona.
- **Home**: la salida para empresas es una tarjeta tocable, en el celular justo después de los botones.
- **`ProductTable` en el celular**: una ficha por producto (`data-label` en cada celda, traducido por `translate.js`).
- **Solo la estructura BKF** (Google sugiere «estructura bkf»): enlace propio en la ficha del sillón (`sillon-bkf_estructura`,
  `FRAME_ONLY_MESSAGE`) y pregunta en la ficha y en `/faq/`. No promete compatibilidad con fundas de terceros. Sin página
  aparte: es la misma intención que `/sillon-bkf/` (§5e).
- **Dependencias**: `websocket-driver` actualizado (`npm audit fix`; no llega al navegador). Quedan avisos de react-router
  6 (redirecciones abiertas y SSR con datos externos) que piden pasar a la 7: el sitio solo usa rutas fijas, va aparte.
- **Sin promesas de plazo ni de exterior** (decisión del dueño, 22/12/2026): no decir «en el día» ni «resistente a intemperie».
  De la tapa de la Base Flat se dice: «Consultanos por la medida y el peso de tu tapa».
- **Sin afirmar resistencia al uso intensivo** (decisión del dueño, 22/12/2026), tampoco con otras palabras: «soportan el uso…», «indeformable
  ante…», «24/7», «resiste rayos UV». Sí se puede decir para qué se usa (residencial, gastronómico) y de qué está hecho. Lo controla
  `tests/content-rules.mjs`, junto con el resto de la política de contenido (§5s).
- **Revisión pre-release, rollback y riesgos**: `docs/pre-release-ventas-dic-2026.md`.
- **Qué comparar**: `whatsapp_click` por `location` (`mc_hero`, `mc_cotizador`, `ficha_barra`, `sillon-bkf_actions`) contra los
  15 clics de 13 personas del 18/11 al 15/12. Con ~250 sesiones por mes, mirar al menos 4 semanas.

## 5s. Política de contenido y revisión integral (22/12/2026)

- **Qué puede decir el sitio** (decisión del dueño): solo datos vigentes de esta lista. Quién es (Taller Kappa S.R.L., taller propio en
  San Martín, más de 15 años, showroom con turno, retiro con coordinación, lunes a viernes de 9 a 18); qué hace (sillón y banco
  BKF y Base de Mesa Flat en hierro, con asiento de cuero en los BKF; estructuras por encargo con plano, boceto o foto; la estructura del BKF
  sola); medidas del sillón (77 x 87 x 102 cm); cinco acabados y tres cueros; medios de pago; envío cotizado por zona; uso en
  interiores o bajo techo; y los trabajos para clientes, contados como hechos («fabricó y entregó»), sin decir cómo se usan hoy.
- **Qué temas no toca**: `tests/content-rules.mjs`, en español y en inglés. Lo revisan `test:unit` (código) y `test:dist` (lo que se
  publica: HTML, JavaScript, datos estructurados y `llms.txt`). Para volver a publicar uno hace falta la confirmación del
  dueño y sacarlo de esa lista en el mismo cambio. Un texto nuevo no se deduce de documentos viejos del repo.
- **`/garantia/`** conserva la URL (enlazada e indexada) y hoy es la guía de cuidados.
- **`en.js` se sirve al público** aunque nadie abra el inglés: al sacar un texto en español hay que borrar su clave.
- **Presupuesto** (`lib/cart.js`): de lo guardado en la sesión se toman producto (slug), color y cantidad; el resto sale del
  catálogo. Cantidad editable, de 1 a 999.
- **Deploy con visitas adentro** (`lib/loadPage.js`, `PageErrorBoundary.jsx`): cada deploy borra los archivos anteriores. Si una página
  no baja, se recarga la URL una vez; si sigue sin bajar, queda el HTML prerenderizado o un aviso con WhatsApp. Antes la
  pantalla quedaba en blanco. Toda página nueva se importa con `loadPage` en `App.jsx`.
- **WhatsApp**: usar siempre `whatsappUrlFor(texto, ruta)`, para que el mensaje diga qué necesita la persona y desde dónde
  escribe. `whatsappUrl` solo en `presupuesto_chat` (chat vacío a propósito) y en el presupuesto, que arma su texto.
- **Home**: los trabajos para locales van antes que el 3D, porque de ahí sale la mayoría de las consultas.
- **Pruebas**: hoy se corren a mano antes del merge (§7). `docs/propuestas/tests.yml` las haría correr solas en cada PR; falta activarlo.

## 6. Problemas conocidos / pendientes (a la fecha de este archivo)

### 🔴 Crítico — Firebase con credenciales placeholder
`src/lib/firebaseConfig.js` todavía tiene valores tipo
`'REEMPLAZAR_CON_TU_API_KEY'` en vez de credenciales reales de un proyecto
Firebase. Los pasos para configurarlo están en `docs/firebase-puesta-en-marcha.md`.
Esto significa:
- El panel `/admin` **no funciona**: desde el 15/11/2026 lo dice en pantalla
  ("Firebase todavía no está configurado") y no descarga el SDK. Antes mostraba
  un login que siempre respondía "Usuario o contraseña incorrectos".
- El formulario de contacto (`Contacto.jsx`) abre WhatsApp y después
  intenta guardar el lead en Firestore en segundo plano; mientras Firebase
  no esté configurado **no se guarda**. Cada lead no guardado se registra
  en GA4 como `contacto_save_failed` con `reason: 'firebase_sin_configurar'`.
- **Para arreglarlo**: hay que crear un proyecto real en
  https://console.firebase.google.com, habilitar Authentication (email/
  password) y Firestore, reemplazar los valores en `firebaseConfig.js` por
  los reales del proyecto (`apiKey`, `authDomain`, `projectId`, etc.) y
  **publicar `firestore.rules`** (el deploy de GitHub Pages no las sube).

### 🟡 Pendiente — Admin panel incompleto
Desde el 15/11/2026 `src/pages/Admin.jsx` lista las consultas del formulario de
contacto (colección `contactos`) y permite marcarlas como leídas. **No se probó
contra un proyecto real** (no hay credenciales): al configurarlo, seguir la
lista de verificación de `docs/firebase-puesta-en-marcha.md`. Las pestañas
Pedidos/Clientes/Stats del `admin.html` viejo no se migraron a propósito: el
sitio actual no tiene pedidos online ni cuentas de clientes, y `firedb.js` ya
no trae funciones para `orders`/`users`. Tampoco hay edición de productos desde
el panel: la fuente de verdad sigue siendo `data/products.js` (de ahí salen el
prerender, el sitemap y el JSON-LD).

### 🟡 Pendiente — Fotos de producto con fondo editado con IA
Desde el 31/10/2026 el sillón (`bkf1.jpg`) y el banco (`bkfapoyapies.jpg`) están
sin la marca ✦ de Gemini y con aviso en el pie. `mesa.jpeg` (base) nunca la tuvo.
Conviene reemplazarlas por fotos reales del taller (mismo nombre de archivo en
`assets-src/fotos/`, correr `build-images.sh` y `build-social-images.sh`; en
Windows sin ImageMagick se regeneraron con Pillow, mismos parámetros).
Si se purga Cloudflare, las fotos nuevas se ven al instante.

### 🟢 Afirmaciones del sitio
Lo vigente es la lista de §5s (22/12/2026), que reemplaza la confirmación general del 1/10/2026. Si algo deja de ser
cierto, hay que corregirlo en todas las páginas que lo repiten y en `en.js`.

Sigue abierto: si se venden tapas de mesa (hoy el catálogo solo tiene la base y
`CATEGORIES.mesas.difference` lo dice así) y los datos que el sitio no publica
(Facebook, CUIT, año de fundación), por eso no figuran en el schema
(`taxID`, `foundingDate`). Instagram sí: `@tallerkappa` (verificada el 1/11/2026,
`BUSINESS.instagram`) va en el footer, en `sameAs` y en `llms.txt`.

### 🟡 Pendiente — Google Business Profile y medición
Search Console está verificado (17/10/2026, propiedad de dominio) y tiene línea
base y primera medición en `docs/seo/linea-base-search-console.md`; la medición
del 24/11/2026 está en `docs/growth/investigacion-seo-y-competencia.md`. El Perfil
de Empresa figura **verificado** el 24/11/2026, pero tiene el teléfono viejo, otro
horario, 2 reseñas y el enlace al sitio sin UTM (`docs/growth/perfil-google.md`). GA4 no tiene dimensiones personalizadas registradas (`docs/growth/medicion.md`
§3). Lo que depende del dueño está en `docs/tareas-pendientes.md`.

### 🟢 Ya resuelto recientemente (por si aparece en el historial de git)
- Modales migrados a `<dialog>` nativo (`components/Modal.jsx`): carrito,
  detalle de producto y lightbox. Foco atrapado, fondo inerte, el foco
  vuelve al botón que abrió el modal, y el scroll de la página se bloquea
  en CSS (`html:has(dialog[open])`). El `display` de cada modal va en
  `[open]`, nunca en la clase base (ver sección 9 de `global.css`). El
  toast es un `popover` para quedar encima de los modales (top layer).
- Rediseño completo (sept. 2026): paleta clara basada en las fotos,
  tipografía Archivo, `global.css` reescrito, sin animaciones de scroll.
- La hidratación fallaba en TODAS las páginas (errores React #418/#423):
  el `<Suspense>` estaba solo en el cliente, así que React descartaba el
  HTML prerenderizado y re-renderizaba todo. Movido a `Layout.jsx`.
- El contenido de las páginas internas saltaba 68px al cargar JS (CLS):
  el espacio bajo el navbar dependía de una clase en `<body>` puesta por JS.
- Nosotros mostraba "0+ años" en el HTML prerenderizado (contador animado
  que arrancaba en 0): ahora los números son fijos.
- Catálogo, FAQ, Nosotros y Contacto descargaban el SDK de Firebase
  (~105 kB gzip) en cada visita para pedidos que fallaban siempre.
- Contacto abría WhatsApp después de un `await` a Firestore (Safari/iOS
  bloqueaba la ventana y con Firestore colgado el botón no hacía nada).
- `firestore.rules`: `/contactos` aceptaba cualquier documento; ahora valida
  campos y largo.
- Bug real: `Layout.jsx` llamaba a `trackEvent(...)` en el botón flotante
  de WhatsApp sin importarlo → `ReferenceError` en cada click. Arreglado.
- Acordeón de FAQ se cortaba en mobile (`max-height: 200px` insuficiente
  para textos largos en columna angosta). Arreglado a `600px`.
- Varios tap-targets táctiles por debajo de 44px recomendados (hamburger,
  botones +/- del carrito, selectores de color). Agrandados.
- Import muerto (`deleteDoc`) en `firedb.js` generaba warning de build.
  Eliminado.

## 7. Comandos útiles

Todo se ejecuta desde `react-app/` (no desde la raíz del repo):

```bash
cd react-app
npm install          # instalar dependencias
npm run dev           # servidor de desarrollo (Vite, hot reload)
npm run build         # build completo: cliente + SSR + prerender
                       #   -> genera react-app/dist/ listo para deployar
npm run preview       # sirve dist/ localmente para probar el build de producción

npm run test:unit            # lógica, traducciones y política de contenido
npm run test:dist            # después del build: contenido, enlaces, metadatos y datos estructurados de dist/
npm run test:e2e:conversion  # después del build, con CHROME_PATH: presupuesto, WhatsApp, contacto y GA4 en un navegador
npm run test:e2e:mock        # panel de administración con un backend simulado
```

Después de `npm run build`, el contenido de `dist/` es lo que se publica
en GitHub Pages (verificar el flujo de deploy / GitHub Actions del repo
para saber si es automático al pushear a `main` o si requiere un paso
manual).

## 8. Cómo seguir trabajando en este proyecto

1. Antes de tocar algo, buscá si ya existe (grep en `global.css` para
   estilos, en `routes.js` para rutas, en `data/products.js` para
   productos).
2. Cualquier cambio visual o de UI: validar mobile Y desktop (hay muchos
   breakpoints, ver sección 5).
3. Cualquier cambio de código: `get_errors` + `npm run build` completo
   antes de dar por terminado.
4. Los commits en este repo llevan mensajes largos y explicativos
   (qué se rompió, por qué, cómo se arregló, cómo se validó) — mantené
   ese estilo para que el historial de git siga siendo útil como
   documentación.
5. Si tu Copilot no tiene el historial de conversación previo, decile que
   lea este archivo primero (`CONTEXTO_PROYECTO.md`) antes de sugerir
   cambios.
