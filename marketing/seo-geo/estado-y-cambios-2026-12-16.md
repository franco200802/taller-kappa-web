# SEO, GEO y conversión · 16/12/2026

## Qué se verificó
- Build de producción con el validador propio (`scripts/prerender.js`): **15 rutas + 404, sitemap con 15 URLs, llms.txt y 9 redirecciones**, sin errores. El validador ya controla canonical, un solo h1, títulos y descripciones únicos, JSON-LD parseable con `@id` resueltos, enlaces internos rotos, páginas huérfanas e imágenes sin `alt`.
- El grafo Schema.org (LocalBusiness + Brand + WebSite + Product sin precio + FAQPage solo con preguntas visibles + BreadcrumbList) ya estaba hecho en fases anteriores (`CONTEXTO_PROYECTO.md` §5b-5e). No se agregó schema nuevo: no había datos nuevos confirmados que sumar, y agregar `Review`, `AggregateRating` u `Offer` sin datos reales viola las reglas del proyecto.
- No se repitió la auditoría completa: está en `docs/seo/` y `docs/growth/investigacion-seo-y-competencia.md` (keywords locales, competencia BKF, bases de mesa).

## Qué se cambió (conversión)
**El mensaje de WhatsApp dice de dónde vino la persona** (`react-app/src/lib/origin.js`). Era el hueco más caro del recorrido Instagram → web → WhatsApp: GA4 sabía la fuente de la sesión pero la conversación no, así que ninguna venta se podía atribuir a un Reel, a Google o al Perfil de Empresa. Detalle y pruebas en el commit `f9b707c`.

## Pendiente recomendado (por impacto)
1. **Perfil de Empresa de Google**: subir el logo y fotos reales del taller (el uploader no funciona desde la extensión; lo tiene que hacer el dueño) y pedir reseñas a los últimos clientes. Es lo que más mueve «fábrica de muebles de hierro San Martín» y el mapa.
2. **Fotos reales** del taller y del producto para reemplazar las de fondo editado (web, Perfil y Reels a la vez).
3. Terminar y publicar la rama `mejora/benchmark-dic-2026` (testimonios en la home, grilla de 15 combinaciones): ya está casi lista.
4. Un post de Instagram por mes con enlace a `/bkf/` (la guía informativa) para que la marca aparezca asociada a «BKF» también fuera del sitio, que es lo que leen los asistentes de IA.
