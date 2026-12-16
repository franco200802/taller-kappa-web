# Qué dicen los datos · GA4 y Search Console (16/12/2026)

Lectura sola (no se cambió ninguna configuración). Período: últimos 28 días (GA4: 18/11 al 15/12; Search Console: 17/11 al 14/12). Ojo: el 25/11 se publicó el PR #34 y se apagó el page_view duplicado, así que hay un corte en la serie de vistas ese día.

## 1. GA4: de dónde vienen y quién escribe

| Canal | Sesiones | Con interacción | Interacción media | Eventos clave | Tasa |
|---|---|---|---|---|---|
| Directo | 145 | 14 % | 11 s | 5 | 2,8 % |
| Búsqueda orgánica (Google) | 81 | 68 % | 55 s | 7 | 7,4 % |
| **Asistentes de IA** | **17** | **82 %** | 25 s | **3** | **17,6 %** |
| Redes (Instagram) | 1 | 0 % | — | 0 | — |
| Referencia | 1 | 100 % | 4 min | 0 | — |
| **Total** | **246** | 37 % | 27 s | **15** | 5,3 % |

- **15 clics a WhatsApp de 13 personas** (el 6,4 % de los usuarios). Es la conversión del sitio.
- **Los asistentes de IA (ChatGPT, Perplexity, etc.) son el canal que mejor convierte**: 17 sesiones y 3 consultas. El trabajo de GEO (llms.txt, datos estructurados, respuestas citables) está rindiendo. Seguir cuidando que las respuestas de la web sean claras y verificables.
- **Instagram hoy no trae nada** (1 sesión en 28 días). Es el punto de partida para medir los Reels.
- **«Directo» tiene 145 sesiones con 14 % de interacción y 11 s**: buena parte son bots, pruebas o gente que entra y se va. Ahí pesa poco.
- `add_to_cart`: 54 eventos de solo 5 personas (10,8 cada una). Parecen pruebas o una misma persona armando un presupuesto grande. CONFIRMAR si alguien del taller estuvo probando el carrito.

### Páginas más vistas

| Página | Vistas | Usuarios | Interacción media |
|---|---|---|---|
| / (inicio) | 188 | 90 | 22 s |
| /catalogo/ | 147 | 52 | 43 s |
| **/sillon-bkf/** | 105 | 45 | **10 s** |
| /mobiliario-comercial/ | 66 | 38 | 11 s |
| /nosotros/ | 26 | 10 | 30 s |
| /faq/ | 24 | 9 | 41 s |
| **/catalogo/banco-bkf/** | 23 | 20 | **1 s** |
| /catalogo/base-de-mesa-flat/ | 21 | 11 | 17 s |
| /catalogo/mesas/ | 18 | 11 | 13 s |
| /bkf/ | 14 | 8 | 43 s |

**Lo que más llama la atención:** la ficha del producto estrella retiene 10 segundos en promedio y la del banco, 1 segundo. GA4 avisa además que /catalogo/ y /mobiliario-comercial/ cayeron fuerte en la semana del 29/11 (de 23 a 2 y de 14 a 1 vistas). Hipótesis a revisar en la próxima sesión, en este orden:
1. ¿Cuánto tarda en verse la ficha en un celular con 4G? (el 3D pesa ~145 kB y la galería trae varias fotos).
2. ¿Llegan desde Imágenes de Google (rebote inmediato natural)? En GA4: Adquisición → página de destino + fuente.
3. ¿La caída del 29/11 coincide con algún cambio (Cloudflare, robots, deploy)? En Search Console: Indexación de páginas.

## 2. Search Console: qué búsquedas casi llegan

Totales: **32 clics, 1.740 impresiones, CTR 1,8 %, posición media 7,8**.

- **«kappa» (326 impresiones) y «kappa argentina» (72)**: es la marca deportiva. No sirven y bajan el CTR promedio; ignorarlas al leer el informe.
- **Búsquedas de producto con impresiones y 0 clics** (posición media):

| Búsqueda | Impresiones | Posición | Qué haría |
|---|---|---|---|
| bkf | 43 | ~7-15 | Ya está la guía /bkf/; sube con reseñas y enlaces |
| silla bkf / sillones bkf / sillon bkf / bkf sillon | 9 c/u | 7-20 | La ficha ya dice «silla BKF, silla paleta, sillón mariposa» |
| banco bkf | 7 | 18 | Página del banco: retiene 1 s, revisar primero |
| **fabrica de sillones en san martín** | 6 | **10,2** | **Borde de la primera página**: reseñas en Google + menciones locales |
| fábrica de bases de hierro para mesas | 7 | — | Novedad en el Perfil sobre la Base Flat + Reel V2/R05 |
| sillón bkf historia | 2 | 18 | R01/E1 enlazados a /bkf/ |
| mobiliario para comercios / fabrica de muebles comerciales | 2 c/u | 12-15 | R06/R11 enlazados a /mobiliario-comercial/ |

**Conclusión:** el sitio ya está bien armado para esas búsquedas (títulos, sinónimos, preguntas frecuentes). Lo que le falta es **autoridad**: reseñas en Google (hay 2), menciones en otros sitios y clics desde redes. Por eso los Reels con enlace y el Perfil de Google son la palanca, no más cambios de código.

## 3. Qué medir a partir de ahora
- Cuando se publique la rama: la línea «Llegué desde: …» en cada WhatsApp → Centro de consultas.
- GA4, cada lunes: sesiones `instagram` y `whatsapp_click` por página.
- Search Console, cada 2 semanas: «fabrica de sillones en san martín», «sillon bkf», «bases de mesa» (posición y clics).
- Perfil de Google: clics de la novedad (`utm_content=novedad-bkf`).
