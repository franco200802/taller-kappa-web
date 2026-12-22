# Revisión integral antes de publicar: PR #41 (22/12/2026)

> Nada de esto está publicado. Publicar es mergear a `main` (el deploy corre solo) y lo autoriza el dueño.
> Las decisiones comerciales pendientes y los números del negocio no van en este repositorio, que es público.

## 1. Ramas

| Rama | Qué es |
|---|---|
| `main` (`3c7bb66`) | Lo publicado |
| `mejora/ventas-dic-2026` (`1b18284`) | Las mejoras auditadas de origen. No se tocó |
| `revision/pre-release-dic-2026` | **La del PR #41, la que conviene publicar.** Incluye la anterior más todo lo de este documento |
| `propuesta/dependencias-dic-2026` | Vite 6 y React Router 7, aparte (§5). Local, sin subir |

## 2. Contenido: qué cambió

Decisión del dueño del 22/12/2026: el sitio dice solo lo que está en la lista vigente (`CONTEXTO_PROYECTO.md` §5s).

| Dónde | Ahora |
|---|---|
| Fichas, catálogo, 3D, preguntas, datos estructurados, `llms.txt` | Hierro y cuero, cinco acabados, tres cueros, medidas del sillón, uso en interiores o bajo techo. Las medidas del banco y de la base se consultan |
| Base de Mesa Flat | Se cotiza con la altura y la tapa que diga la persona; el presupuesto agrega «Altura y tapa a definir» |
| `/garantia/` | Misma URL, ahora es la guía de cuidados del hierro, el cromado y el cuero |
| Proyectos | Qué se fabricó para cada cliente, sin cómo se usa hoy, y qué se puede pedir parecido |
| Testimonios | Se publican solo con autorización escrita de quien firma |
| Logos de clientes | Solo los nombres. Los archivos están en `react-app/assets-src/logos-clientes/`, que no se publica |
| Envíos | Zonas y costo según zona |
| Inglés (`src/i18n/en.js`) | Al día y sin claves en desuso: el archivo se sirve al público aunque nadie abra el inglés |
| Textos de venta y del perfil de Google en `docs/` | Iguales al sitio |

Los textos anteriores están en el historial (`git show 1b18284:react-app/src/data/products.js`, por ejemplo).

## 3. Problemas encontrados y resueltos

| Prioridad | Problema | Arreglo |
|---|---|---|
| P0 | La versión en inglés guardaba textos que ya no estaban en español | Traducción rehecha y prueba sobre los archivos publicados |
| P0 | Quien tenía el sitio abierto durante un deploy veía la pantalla en blanco al cambiar de página (reproducido) | `lib/loadPage.js` recarga una vez; si no alcanza, queda la página legible o un aviso con WhatsApp |
| P0 | Un presupuesto guardado con otra forma dejaba la página en blanco (reproducido) | `lib/cart.js` lo arma con el catálogo actual y descarta lo que no reconoce |
| P1 | 24 enlaces de WhatsApp no decían la página de origen y 17 abrían el chat vacío | Todos llevan texto y URL. Queda vacío solo `presupuesto_chat`, para pegar el mensaje copiado |
| P1 | GA4 recibía la visita sin los parámetros de campaña | `page_location` los conserva |
| P1 | Un doble clic contaba dos contactos, y el enlace de respaldo del formulario, otro | Se cuenta uno; el respaldo es `whatsapp_retry` |
| P1 | La cantidad se elegía de a una: pedir 40 eran 39 toques | Se puede escribir (1 a 999) |
| P1 | En la home, lo que busca un local aparecía en la pantalla 12 del celular | Está en la 3, antes del 3D; «Para tu casa» va aparte |
| P1 | Nosotros y Preguntas terminaban sin ninguna acción | Cierre con WhatsApp |
| P2 | Accesibilidad: nombre de las tarjetas distinto del texto visible, WhatsApp flotante fuera de las regiones, enlaces de 21 px de alto | Corregido |
| P2 | Descripciones de más de 160 caracteres; opciones obligatorias, estilos y claves sin uso | Corregido |

## 4. Pruebas

Corridas el 22/12/2026 sobre esta rama. Comandos en `CONTEXTO_PROYECTO.md` §7.

| Prueba | Resultado |
|---|---|
| Build | 15 rutas + 404, sin avisos |
| Unitarias, traducciones y contenido (`test:unit`) | 48 de 48 (antes 37) |
| Sitio construido (`test:dist`, nueva) | 15 de 15 |
| Conversión en Chrome | 14 de 14 (antes 11) |
| GA4 en Chrome, sin enviar datos | 7 de 7 (antes 4) |
| Panel de administración con backend simulado | 31 de 31 |
| 15 páginas en 4 anchos y en inglés | 75 vistas: sin errores de consola, desbordes ni imágenes rotas |
| Accesibilidad (axe, 49 vistas; incluye presupuesto y vista rápida abiertos) | Sin problemas. A veces marca contraste en «Qué fabricamos para cada cliente»: lee la sección antes de que se dibuje (`content-visibility`); a la vista da 0 |
| Lighthouse celular, 5 páginas | Accesibilidad, buenas prácticas y SEO 100. Rendimiento 83 a 97 sin compresión |
| LCP frente a `main`, con compresión, mediana de 3 | home 2,97 s (antes 3,02), sillón 3,02 (2,93), catálogo 2,47 (2,56), mobiliario 2,49 (2,16, por las fotos del cotizador). CLS 0 |

La lista de contenido se probó contra la versión anterior: falla en 7 de sus 7 temas y en los testimonios, como corresponde.

**Sin probar:** que el enlace de WhatsApp abra el chat del taller en un celular (§6, paso 1), el envío real de un mensaje, las reglas de
Firestore (no cambiaron) e INP, que solo se mide con visitas reales.

## 5. Seguridad y dependencias

- El navegador recibe solo archivos estáticos. No hay claves en el código, el historial revisado ni `dist` (`test:dist` lo controla).
- El único HTML armado a mano es la hoja imprimible del presupuesto, y escapa todo lo que escribe la persona.
- `npm audit`: 6 paquetes con avisos. **Ninguno bloquea la publicación:**

| Paquete | Dónde corre | Alcance |
|---|---|---|
| `vite` 5.4 (crítico, GHSA-p4f5-76q4-ffq7), `esbuild` | Solo en la computadora de quien desarrolla | El crítico pide el servidor de desarrollo abierto a la red, y el proyecto no lo abre. No usar `npm run dev -- --host` y no navegar por sitios desconocidos con el servidor prendido |
| `source-map-js`, `semver` | Solo al construir | Procesan archivos propios |
| `react-router` 6.30 (4 avisos, uno alto) | Sitio publicado | Las redirecciones necesitan enlaces armados con datos de la visita, y acá están todos en el código. La demora al comparar rutas afecta solo a la pestaña de quien abre una URL armada (8.000 barras: 69 ms) |

**Propuesta lista:** la rama `propuesta/dependencias-dic-2026` pasa a Vite 6.4.6 y React Router 7.18.8, deja `npm audit` en 0 y pasa las mismas
pruebas. Suma unos 19 KB de JavaScript sin comprimir. Conviene publicarla sola, un par de semanas después de este PR: si algo falla, se
sabe cuál de los dos cambios fue. **Pasa a urgente** si se activan productos desde Firestore o si algún enlace sale de la URL.

- Pendiente: GitHub Pages no permite cabeceras propias (CSP). Se podrían poner en Cloudflare, primero en modo informe.

## 6. Cómo publicar

1. **Antes del merge, comprobar el número de WhatsApp.** Desde un celular que no sea el del taller, entrar a
   `https://tallerkappa.com.ar` y tocar cualquier botón de WhatsApp: tiene que abrir el chat de Taller Kappa. No hace falta enviar nada.
   - Por qué: los enlaces usan `541161242498`, igual que en producción desde hace meses. La
     [ayuda de WhatsApp](https://faq.whatsapp.com/1294841057948784) pide un 9 después del 54 en los números de Argentina
     (`5491161242498`). Puede funcionar igual, pero sin una cuenta no se puede comprobar.
   - Si no abre el chat: cambiar `WHATSAPP_NUMBER` en `react-app/src/data/contact.js` y `WHATSAPP` en
     `react-app/tests/dist/dist.test.mjs`. Ensayado: cambian los 75 enlaces y pasan las unitarias, el build y las del sitio construido.
2. Merge del PR #41 **con merge commit** (no squash), para que el rollback sea un solo paso.
3. Esperar el workflow «Deploy React App to GitHub Pages» (unos 2 minutos) y hasta 10 más por la caché del HTML.

## 7. Validación después del deploy

1. Desde un celular con datos: home, `/sillon-bkf/`, `/catalogo/base-de-mesa-flat/`, `/mobiliario-comercial/`, `/garantia/` y el modo inglés.
2. **Una consulta real de punta a punta:** abrir `https://tallerkappa.com.ar/mobiliario-comercial/?utm_source=prueba&utm_medium=test&utm_campaign=validacion`,
   completar el cotizador, enviarlo por WhatsApp y ver que llegue con el producto, la cantidad, la URL y «Llegué desde: prueba (validacion)».
3. En GA4 → Tiempo real: un `page_view` por página, **un** `whatsapp_click` con `location: mc_cotizador` y ninguno antes del clic. Al día siguiente, la
   campaña `validacion` en Adquisición de tráfico.
4. Agregar un producto al presupuesto, escribir 40 en la cantidad y revisar el mensaje. Cerrar sin enviar.
5. Search Console: pedir la indexación de `/garantia/`, `/catalogo/base-de-mesa-flat/` y `/proyectos/`, que son las que más cambiaron.
6. A las 4 semanas: `whatsapp_click` por `location` y por página. Son pocos por mes: no sacar conclusiones antes.

## 8. Rollback

**Normal** (`<merge>` es el commit que creó el PR):

```bash
git fetch origin
git switch -c rollback/pr-41 origin/main
git revert -m 1 <merge>
# PR a main y merge: el deploy vuelve a publicar la versión anterior
```

**Urgente**, sin tocar `main`: en GitHub → Actions, abrir la corrida **50413096486** (18/12, la última publicada) → «Re-run all
jobs». Vuelve a publicar `27c8d11`, que tiene el mismo código del sitio que `3c7bb66`. GitHub permite repetirla hasta 30 días después: vence
cerca del 17/1/2027. Después hacer igual el revert: si no, el próximo deploy vuelve a publicar los cambios.

- No hay datos que restaurar: el cambio no toca base de datos, dominio ni Cloudflare. Un presupuesto a medio armar se conserva en los dos sentidos.
- Volver atrás también devuelve los textos anteriores: revisar con el dueño antes de dejarlos.
- Para volver a publicar después de un revert hay que revertir el revert; mergear la misma rama de nuevo no trae los cambios.
- **Cuándo usarlo:** un botón de WhatsApp que no abre, una página en blanco o errores de consola. Una baja de consultas de pocos días no alcanza.

## 9. Datos del producto por completar

Cuando el dueño los pase, se agregan a la ficha, al 3D, a los datos estructurados y a `content-rules.mjs` en el mismo cambio:

- Medidas del banco; alturas, columna y apoyo de la base; tapa recomendada.
- Descripción técnica del hierro, el cuero y la pintura.
- Condiciones posventa y de entrega.
- Material de clientes (testimonios, imágenes, fotos en locales), cada uno con su autorización escrita.

## 10. Riesgos pendientes

| Riesgo | Nivel | Qué hacer |
|---|---|---|
| El número de los enlaces de WhatsApp va sin el 9 que pide WhatsApp para Argentina, y no se comprobó con un celular | Alto hasta probarlo | §6, paso 1: diez segundos |
| Las fichas del banco y la base tienen menos datos: alguien puede irse sin preguntar | Medio | Completar §9. Mientras tanto, el botón de WhatsApp pide lo que hace falta |
| `/garantia/` cambió de tema: puede perder las búsquedas de garantía | Bajo | Mirar Search Console a las 4 semanas |
| Las pruebas no corren solas y `main` no está protegida | Medio | Activar `docs/propuestas/tests.yml` y pedirla antes del merge |
| Los perfiles externos (Google, directorios, redes) pueden decir otra cosa que el sitio | Medio | Actualizarlos el mismo día con `docs/growth/perfil-google.md` y `docs/seo/fichas-directorios.md` |
| El efecto en ventas no está medido | — | §7, punto 6 |

## 11. Siguiente etapa (P3)

| Idea | A favor | En contra | Esfuerzo | Cuándo |
|---|---|---|---|---|
| Fotos reales del taller, del proceso y de trabajos entregados | Es lo que más confianza suma; hoy las fotos tienen el fondo editado | Hay que producirlas y pedir permisos | Medio día de fotos | Ya |
| Página propia de estructuras por encargo | Mueblerías, fabricantes y estudios son otro público | Todavía no hay búsquedas medidas y sin fotos sería una página vacía | 1 día | Con 3 o 4 fotos de trabajos y búsquedas en Search Console |
| Precio «desde» o por cantidad | Filtra consultas y ordena las expectativas | Decisión comercial; hay que mantenerlo | Horas | Si el dueño lo decide |
| Vite 6 y React Router 7 | Cierra los avisos | Riesgo bajo, pero toca la base | Hecho, falta publicar | 2 semanas después |
| Repositorio privado | `docs/` tiene estrategia y métricas a la vista | GitHub Pages desde un repositorio privado pide un plan pago | Horas | Decisión del dueño |
| CSP en Cloudflare | Otra capa de protección | Mal puesta puede cortar GA4 o el mapa | Medio día | Después de actualizar |
