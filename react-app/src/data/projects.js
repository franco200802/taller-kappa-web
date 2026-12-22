/**
 * Clientes y proyectos. Fuente única: los usan /proyectos/ (el detalle), la franja de clientes y el bloque para empresas
 * de la home. Cada texto dice solo qué se fabricó, con los datos confirmados por el dueño (CONTEXTO_PROYECTO.md §6): sin
 * sucursales, rendimiento ni uso actual. `kind` es el rubro de la marca y `offer`, lo que puede pedir quien lee.
 * Se muestran los nombres, no los logos: decisión del dueño, 22/12/2026 (CONTEXTO_PROYECTO.md §5r).
 */
export const PROJECTS = [
  {
    slug: 'ypf-full', related: { to: '/catalogo/base-de-mesa-flat/', label: 'Ver la Base de Mesa Flat' },
    brand: 'YPF Full', kind: 'Tiendas de estaciones de servicio',
    summary: 'Bases de mesa Flat',
    desc: 'Fabricamos y entregamos bases de mesa Flat para las tiendas YPF Full, con acabado epoxi negro mate.',
    offer: 'Bases Flat por cantidad, en el acabado que elijas.',
  },
  {
    slug: 'mcdonalds', related: { to: '/mobiliario-comercial/', label: 'Ver estructuras y mobiliario a medida' },
    brand: "McDonald's", kind: 'Locales gastronómicos',
    summary: 'Estructuras metálicas para mobiliario de salón',
    desc: "Fabricamos estructuras metálicas para el mobiliario de salón de McDonald's.",
    offer: 'Estructuras para sillas, bancos y mesas, con tu plano, un boceto o una foto con medidas.',
  },
  {
    slug: 'sandro', related: { to: '/mobiliario-comercial/', label: 'Ver mobiliario exhibidor a medida' },
    brand: 'Sandro Paris', kind: 'Locales de indumentaria',
    summary: 'Mobiliario exhibidor cromado',
    desc: 'Fabricamos mobiliario exhibidor cromado para los locales de Sandro.',
    offer: 'Exhibidores de hierro por encargo, cromados o con el acabado de tu proyecto.',
  },
  {
    slug: 'burger-king', related: { to: '/mobiliario-comercial/', label: 'Ver mobiliario comercial a medida' },
    brand: 'Burger King', kind: 'Locales gastronómicos',
    summary: 'Mobiliario de hierro',
    desc: 'Fabricamos mobiliario de hierro para locales de Burger King.',
    offer: 'Bases de mesa, bancos y sillones, cotizados por cantidad.',
  },
  {
    slug: 'shell-select', related: { to: '/catalogo/mesas/', label: 'Ver bases de mesa' },
    brand: 'Shell Select', kind: 'Tiendas de estaciones de servicio',
    summary: 'Mobiliario de hierro',
    desc: 'Fabricamos mobiliario de hierro para tiendas Shell Select.',
    offer: 'Bases de mesa y bancos por cantidad, con el envío cotizado según la zona.',
  },
];
