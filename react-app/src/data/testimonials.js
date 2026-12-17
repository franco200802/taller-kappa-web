/**
 * Testimonios de clientes recibidos por WhatsApp (el dueño confirmó que son reales el 1/10/2026). Fuente única: los usan
 * /nosotros/, la home y las fichas. No se marcan como `Review` en el JSON-LD ni llevan puntaje: nadie puso estrellas.
 *
 * Los textos van tal cual se muestran (sin comillas: las tipográficas las pone el CSS; con el guion del autor): en.js
 * los traduce por texto exacto.
 * `product` (opcional) es el slug del producto del que habla, para ordenarlos según la página.
 */
export const TESTIMONIALS = [
  { id: '1', text: 'Equipamos nuestro local de YPF Full con las Bases Flat de Taller Kappa. Soportan el alto tránsito sin problemas.', author: '— Franquicia YPF Full', product: 'base-de-mesa-flat' },
  { id: '2', text: 'La calidad del hierro es excelente y cumplieron con los tiempos pactados.', author: '— Local Gastronómico (Shell Select)' },
  { id: '3', text: 'Excelente atención de Francisco. Me asesoró con las medidas para mi mesa.', author: '— Ricardo L. (Particular)' },
];

/** Los testimonios con el del producto de la página primero (si la página es de un producto). */
export const testimonialsFor = (slug) => (slug
  ? [...TESTIMONIALS].sort((a, b) => (b.product === slug) - (a.product === slug))
  : TESTIMONIALS);
