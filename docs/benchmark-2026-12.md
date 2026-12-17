# Relevamiento de sitios del rubro y mejoras (diciembre 2026)

> Rama `mejora/benchmark-dic-2026` (desde `main` 6029588, 4/12/2026). **En curso**: sin PR, sin merge,
> sin deploy. Lo que falta está en la sección 4.

## 1. Qué se revisó

22 sitios capturados en escritorio (1440 x 900) y celular (390 x 844), home y una ficha, con datos de cada
página (títulos, menú, botones, tipografías, precio, cuotas, reseñas, WhatsApp, garantía, showroom):

- **Competencia local:** ProyectoBKF, Calmachicha, El Grito BKF, Enecueros, Pueblo Muebles, Gastromesas.
- **BKF / butterfly afuera:** Cuero Design (Suecia), Airborne (Francia, sillón AA), Knoll (la ficha del
  Hardoy Butterfly da 404).
- **Fabricantes de muebles de metal:** Fermob, Emu, Blu Dot, Industry West (vende a cotización y tiene programa
  para empresas, el modelo más parecido a Taller Kappa). Tolix no respondió.
- **Diseño premium:** Carl Hansen & Søn, &Tradition, Gubi, Audo, Sika Design, Fritz Hansen. Vitra y Kave Home
  muestran un selector de país antes del contenido.

## 2. Patrones y qué le faltaba a Taller Kappa

| Patrón (quién lo usa) | Taller Kappa antes | Qué se hizo |
|---|---|---|
| Los colores se ven sin entrar a la ficha: puntos de color con la cantidad en cada tarjeta (Fermob, Blu Dot, Cuero, Industry West) o el producto en cada color (ProyectoBKF, Calmachicha, Carl Hansen) | Solo en la ficha, como muestras | Puntos de color y "5 acabados y 3 colores de cuero" en las tarjetas (home, catálogo, categorías). Grilla con las 15 combinaciones del sillón (home y ficha) y del banco (ficha), con imágenes generadas con el modelo 3D |
| Prueba social cerca de la decisión: testimonios grandes, clientes, lugares donde está el producto (Cuero, Pueblo, Industry West, Airborne) | Logos en gris (el de McDonald's casi invisible) y testimonios solo en /nosotros/ | Logos en color con enlace a proyectos; testimonios en la home, la ficha del sillón y /nosotros/ (componente único, sin estrellas: nadie calificó); bloque "Qué fabricamos para cada cliente" en la home |
| Una barra de confianza al pie del hero (Cuero: "Artesanía sueca · +400 distribuidores · desde 1986") | Cuatro datos en lista chica bajo los botones | Barra con íconos a todo el ancho, dentro de la primera pantalla en 1440 x 900 |
| Marca reconocible: isotipo en la barra (Cuero, Industry West, Blu Dot) | Nombre tipeado en la serif; el logo real (la base de mesa con los dos trazos) solo en el Perfil de Google | Isotipo redibujado en SVG (`LogoMark.jsx`) en la barra y en el pie |
| Elegir un color y verlo al instante (Carl Hansen, Cuero) | Elegir un color abría el 3D (descarga three.js, ~145 kB) | La galería muestra al instante la imagen de esa combinación; el 3D sigue a un toque y, si está abierto, cambia de color ahí |
| Pie con enlaces agrupados (todos) | Lista de 13 enlaces y un hueco bajo el mapa | Cuatro grupos (Productos, Empresas, Ayuda, Taller Kappa) a todo el ancho; el mapa acompaña el alto |

Lo que **no** se copió a propósito: precio, cuotas y descuentos (decisión del dueño, 25/11/2026), estrellas o
puntajes (no hay reseñas con puntaje), popups de newsletter y fotos de personas o lugares que el taller no tiene.

## 3. Cómo están hechas las piezas nuevas

- **Imágenes por combinación:** `npm run render:variants` (con `CHROME_PATH`) genera `public/images/variantes/`
  con el mismo motor del visor 3D (`scripts/render-variants.mjs` + `.html`). 60 WebP con fondo transparente
  (sillón y banco, 15 combinaciones, 480 y 1080 px; 3,2 MB en total, se cargan diferidas). Los nombres salen de
  `data/variants.js`. Si cambia un color o el modelo, hay que volver a generarlas: el build avisa si falta una.
  Se rotulan siempre como render 3D.
- **Fuentes únicas nuevas:** `data/testimonials.js` y `data/projects.js` (antes copiados dentro de cada página).
- **Componentes nuevos:** `LogoMark`, `ProductSwatches`, `VariantWall`, `Testimonials`, `ClientCases`.
- **Estilos:** sección 25 de `global.css` y ajustes en las secciones 5, 12, 13 y 21.
- **Medición:** evento nuevo `pick_variant` (con `item_name`, `color`, `location`) al elegir desde la grilla.
  Los enlaces usan `data-cta` (`home_combinaciones`, `home_empresas_b2b`, `home_testimonios_review`, …).

Verificado hasta acá: build "15 rutas + 404.html" sin avisos; 15 páginas x 6 anchos (320 a 1440) sin desbordes,
errores de consola ni imágenes rotas; elegir color, grilla, "Agregar al presupuesto" con la combinación exacta,
3D y llegada desde la home con la combinación elegida.

## 4. Pendiente para terminar la rama

**Avance del 16/12/2026:** (1) inglés hecho: 31 textos nuevos en `en.js` y dos reglas en `translate.js` («Render 3D: …» y «… (render 3D)»), con `tests/unit/i18n.test.mjs`; un barrido con Chrome por las 15 páginas en inglés no encontró textos sueltos en castellano. (2) pruebas: `test:unit` 25/25 y `test:e2e:conversion` 14/14 con una prueba nueva de la grilla de combinaciones; build 15 rutas sin avisos. Lighthouse móvil (punto 3), comparado contra la versión publicada en la misma máquina y corridas intercaladas: la ficha del sillón había bajado de 94 a 83-86 (LCP 4,0 s, 573 kB) porque Chrome bajaba las 15 imágenes de la grilla con la foto principal, y el hilo principal pasaba de 1,1 a 1,6 s por ~120 nodos más. Arreglos: la grilla pide sus imágenes recién a 600 px de la pantalla (`VariantWall`, IntersectionObserver) y la grilla, los testimonios y los casos usan `content-visibility: auto`. Resultado: ficha 91-92 (publicada: 94-95), home 89-93 (publicada: 93), 275 kB, CLS 0. Después: `react-doctor` 97/100 (el único aviso, `no-giant-component` en `SillonBKF.jsx`, ya estaba en `main`) y punto 4 hecho (`CONTEXTO_PROYECTO.md` §5p y `tareas-pendientes.md`). Falta solo el punto 5.


1. **Inglés:** agregar a `i18n/en.js` los textos nuevos (títulos y textos de la grilla, testimonios sin comillas ya
   están, bloque de empresas, barra del hero ya estaba, tarjetas "Para elegir y pedir", grupos del pie, "Color
   elegido", "Ver proyectos") y reglas en `translate.js` para "Render 3D: …", "X: … (render 3D)" y "N acabados".
2. **Pruebas:** correr `npm run test:unit` y `test:e2e:conversion` (con `CHROME_PATH`) y sumar una prueba de la
   grilla de combinaciones; `npx react-doctor@latest --verbose --scope changed`.
3. **Lighthouse** en home y `/sillon-bkf/` (la home creció de 11.200 a ~14.000 px de alto en escritorio).
4. `CONTEXTO_PROYECTO.md` (§5p) y `tareas-pendientes.md`: el CPA "B1502IFU" del PR #37 no corresponde a San
   Martín; se dejó 1650 y sigue pendiente el CPA completo.
5. PR y, con el OK del dueño, merge (publica el sitio).

## 5. Lo que más subiría la calidad y depende del dueño

1. **Fotos reales** del taller (soldadura, varilla, costuras del cuero), del producto en varios ángulos y de
   locales equipados (YPF Full, Shell Select): todos los referentes premium se apoyan en eso.
2. **Fotos de clientes** con el sillón en su casa (como "Cuero en la vida real") y pedir reseñas en Google.
3. Confirmar si `FOTOCONMEDIDAS.png` se puede publicar en la galería (sin la cota de 73 cm, que no está publicada).
