# Revisión pre-release: `mejora/ventas-dic-2026` (22/12/2026)

> Nada de esto está publicado. Publicar es mergear a `main` (el deploy corre solo) y lo autoriza el dueño.

## 1. Qué se revisó

| Rama | Commit | Qué es |
|---|---|---|
| `main` (producción) | `3c7bb66` | Lo publicado |
| `mejora/ventas-dic-2026` | `53420c6`, `1b18284` | Las mejoras auditadas. No se tocó durante la revisión |
| `revision/pre-release-dic-2026` | sale de `1b18284` | Lo mismo, más las correcciones de texto de la sección 2 y este documento |

**La rama que conviene publicar es `revision/pre-release-dic-2026`**: incluye los dos commits auditados.

## 2. Correcciones por decisión del dueño (22/12/2026)

| Dónde | Antes | Ahora |
|---|---|---|
| Home, primera pantalla | Cotizamos por WhatsApp en el día. | Cotizamos por WhatsApp. |
| Fichas, debajo de «Precio a consultar» | Te lo pasamos por WhatsApp en el día, según acabado, cantidad y zona de entrega | Te lo pasamos por WhatsApp según acabado, cantidad y zona de entrega |
| Proyectos, Shell Select | Resistente a intemperie | Se saca |
| Base de Mesa Flat: ficha, catálogo, categoría mesas, preguntas y 3D (7 textos y su traducción al inglés) | Admite tapas grandes / Apta tapas grandes | Consultanos por la medida y el peso de tu tapa |
| Proyectos, home, Nosotros, catálogo, mobiliario comercial y fichas | «Resistente al uso intensivo» y equivalentes: «soportan el uso gastronómico intensivo sin deformarse», «indeformable ante el uso intensivo», «24/7» | Se saca. Quedan el uso (residencial, gastronómico) y los materiales |
| Catálogo, pintura epoxi | Resiste humedad, rayones y rayos UV | Para interiores o bajo techo |
| Ficha del sillón | Nuestros sillones equipan locales de YPF, McDonald's… | Nuestros muebles equipan locales de YPF, McDonald's… |
| Home, Nosotros, Proyectos y mobiliario comercial | Logos de clientes | Los nombres. Los archivos pasan a `react-app/assets-src/logos-clientes/`, que no se publica |

Todo venía de antes y **sigue publicado** hasta que se mergee (salvo los logos en mobiliario comercial, que eran nuevos de esta rama).
No volver a prometer un plazo de respuesta ni resistencia sin confirmación: lo controla `tests/unit/claims.test.mjs`. La recomendación de uso bajo techo de la ficha del sillón y `/garantia/` no cambió.

## 3. React Router: se planifica, no bloquea

Instalado: 6.30.6 (la última 6.x). Los cuatro avisos se corrigen recién en la 7.18.3.

| Aviso | Gravedad | ¿Afecta a este sitio? |
|---|---|---|
| GHSA-wrjc-x8rr-h8h6, redirección abierta en `<Link>` | media | No: ningún enlace sale de datos de la visita; todas las rutas están en el código |
| GHSA-7m2v-44vx-v55w, redirección en `redirect()` | media | No: el sitio usa el modo declarativo, no afectado, y no llama a `redirect()` |
| GHSA-337j-9hxr-rhxg, `deserializeErrors()` | media | No: el aviso excluye el modo declarativo |
| GHSA-x8j4-g9rr-8j87, demora al comparar rutas | alta | Alcanzable pero sin efecto: 8.000 barras seguidas tardan 69 ms en la pestaña de quien abre ese enlace. No hay servidor propio que atacar |

**Plan:** migrar a la 7.18.3 o posterior en un PR propio (cambia el import de `StaticRouter`, los `future` flags de `App.jsx`
y hay que repetir la prueba de hidratación). **Pasa a urgente** si se activan productos desde Firestore, si algún enlace
empieza a salir de un parámetro de la URL o si se usa renderizado en un servidor.

## 4. Cómo publicar

1. PR de `revision/pre-release-dic-2026` a `main` y merge **con merge commit** (no squash), para que el rollback sea un solo paso.
2. Esperar el workflow «Deploy React App to GitHub Pages» (unos 2 minutos) y hasta 10 más por la caché del HTML.
3. Control: abrir la home, `/sillon-bkf/` y `/mobiliario-comercial/` en un celular y mandar **un WhatsApp real** desde el cotizador.

## 5. Rollback

Ensayado el 22/12/2026 en una copia local: el resultado queda idéntico a `3c7bb66`.

**Normal** (`<merge>` es el commit que creó el PR):

```bash
git fetch origin
git switch -c rollback/ventas-dic-2026 origin/main
git revert -m 1 <merge>
# PR a main y merge: el deploy vuelve a publicar la versión anterior
```

**Urgente**, sin tocar `main`: en GitHub → Actions, abrir la corrida **50413096486** (18/12, la última publicada) → «Re-run all
jobs». Vuelve a publicar `27c8d11`, que tiene el mismo código del sitio que `3c7bb66` (después solo cambiaron documentos). GitHub
permite repetirla hasta 30 días después: vence cerca del 17/1/2027. Después hacer igual el revert: si no, el próximo deploy
vuelve a publicar los cambios.

- No hay datos que restaurar: el cambio no toca base de datos, dominio ni Cloudflare. Los logos cambian de carpeta y el revert los devuelve.
- Para volver a publicar después de un revert hay que revertir el revert; mergear la misma rama de nuevo no trae los cambios.
- **Cuándo usarlo:** un botón de WhatsApp que no abre, una página en blanco o errores de consola. Una baja de consultas de pocos
  días no alcanza: son unos 15 clics por mes.

## 6. Riesgos pendientes

| Riesgo | Nivel | Qué hacer |
|---|---|---|
| Los Reels originales R05 y V2 no siguen estos criterios; R05, V2, R06 y E2 muestran logos de clientes | Medio | No publicarlos así. De R05 y V2 hay versiones corregidas, sin publicar, fuera del repositorio |
| «Entrega en plazos ajustados» (McDonald's) y «Reposición rápida» (Burger King) en Proyectos | Bajo | Confirmados en general el 1/10/2026; revisar si se quieren mantener |
| El envío real de WhatsApp no se puede probar desde el navegador automático | Medio | Paso 3 de «Cómo publicar». El número es el mismo que en producción |
| Las pruebas no corren solas en GitHub y `main` no está protegida: un merge con errores se publica igual | Medio | Sumar las pruebas al workflow en un PR aparte |
| `/mobiliario-comercial/` muestra el contenido principal en 2,6 s en el celular (LCP de laboratorio, tres corridas, rendimiento 95-96). Con los logos eran 3,0 s; en `main`, medido en otra tanda, 2,5 s | Bajo | Nada: la diferencia que queda son las fotos del cotizador. Si molesta, cargarlas recién al acercarse, como hace `VariantWall` |
| 24 de los 73 enlaces de WhatsApp (pie, contacto, envíos, garantía, guía BKF) no llevan la página de origen en el mensaje, y 17 de ellos tampoco un texto escrito. Abren bien y están igual en producción | Bajo | Mejora de medición, PR aparte |
| Avisos de accesibilidad que ya están en producción: la tarjeta del catálogo no incluye su texto visible en la etiqueta, y el WhatsApp flotante está fuera de las regiones de la página | Bajo | PR aparte |
| El efecto en ventas no está medido | — | Comparar `whatsapp_click` por `location` a las 4 semanas |
