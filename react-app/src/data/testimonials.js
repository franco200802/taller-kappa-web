/**
 * Testimonios de clientes: fuente única de la home, la ficha del sillón y /nosotros/. Se publican solo con la autorización
 * escrita de quien firma (decisión del dueño, 22/12/2026). Con la lista vacía la sección no se muestra.
 *
 * Cada uno: `{ id, text, author, authorization, product? }`. El texto va tal cual, sin comillas (las pone el CSS), con el guion del autor
 * y su traducción en i18n/en.js. `authorization` dice
 * dónde está guardado el permiso (los tests lo exigen; no poner datos personales). `product` es el slug del producto del que habla, para ordenarlos según la página. No se
 * marcan como `Review` en el JSON-LD ni llevan puntaje.
 */
export const TESTIMONIALS = [];

/** Los testimonios con el del producto de la página primero (si la página es de un producto). */
export const testimonialsFor = (slug) => (slug
  ? [...TESTIMONIALS].sort((a, b) => (b.product === slug) - (a.product === slug))
  : TESTIMONIALS);
