/**
 * Clientes y proyectos (confirmados por el dueño el 1/10/2026; nombrar a YPF Full, McDonald's y Sandro, el 25/11/2026).
 * Fuente única: los usan /proyectos/ (el detalle completo) y el bloque para empresas de la home.
 * Se muestran los nombres, no los logos: decisión del dueño, 22/12/2026 (CONTEXTO_PROYECTO.md §5r).
 * Si un dato deja de ser cierto, se corrige acá y en las páginas que lo repiten en texto (ver CONTEXTO_PROYECTO.md §6).
 */
export const PROJECTS = [
  {
    slug: 'ypf-full', related: { to: '/catalogo/base-de-mesa-flat/', label: 'Ver la Base de Mesa Flat' },
    brand: 'YPF Full', where: 'Estaciones de servicio en múltiples sucursales de Buenos Aires',
    summary: 'Bases de mesa Flat y bancos de hierro',
    desc: 'Fabricamos y entregamos bases de mesa Flat y bancos de hierro para las tiendas YPF Full, con acabado en pintura epoxi negra.',
    specs: ['Bases de mesa entregadas', 'Acabado epoxi negro mate'],
  },
  {
    slug: 'mcdonalds', related: { to: '/mobiliario-comercial/', label: 'Ver estructuras y mobiliario a medida' },
    brand: "McDonald's", where: 'Locales gastronómicos en Capital Federal y GBA',
    summary: 'Estructuras metálicas para mobiliario de salón',
    desc: 'Proveemos estructuras metálicas para mobiliario de salón: sillas y mesas para locales gastronómicos.',
    specs: ['Hierro macizo 12mm', 'Entrega en plazos ajustados', 'Uso gastronómico'],
  },
  {
    slug: 'burger-king', related: { to: '/mobiliario-comercial/', label: 'Ver mobiliario comercial a medida' },
    brand: 'Burger King', where: 'Franquicias en Buenos Aires',
    summary: 'Sillas y bancos de hierro',
    desc: 'Fabricamos sillas y bancos de hierro para locales Burger King. Diseño moderno y fácil de mantener para uso gastronómico diario.',
    specs: ['Diseño a medida del local', 'Pintura epoxi anticorrosiva', 'Reposición rápida'],
  },
  {
    slug: 'sandro', related: { to: '/mobiliario-comercial/', label: 'Ver mobiliario exhibidor a medida' },
    brand: 'Sandro Paris', where: 'Locales de indumentaria en Palermo, Buenos Aires',
    summary: 'Mobiliario exhibidor de hierro cromado',
    desc: 'Desarrollamos mobiliario exhibidor en hierro para los locales Sandro. Percheros, mesas de exhibición y estructuras decorativas con acabado cromado.',
    specs: ['Acabado cromado premium', 'Diseño exclusivo', 'Medidas personalizadas'],
  },
  {
    slug: 'shell-select', related: { to: '/catalogo/mesas/', label: 'Ver bases de mesa' },
    brand: 'Shell Select', where: 'Tiendas de conveniencia en Zona Norte, Buenos Aires',
    summary: 'Bases de mesa y sillas de hierro',
    desc: 'Equipamos el sector gastronómico de Shell Select con bases de mesa y sillas de hierro, con estética industrial moderna.',
    specs: ['Estética industrial', 'Entrega coordinada'],
  },
];
