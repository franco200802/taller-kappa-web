/**
 * Fuente única de verdad de los productos del catálogo.
 *
 * La consumen: Catalogo.jsx (grid + modal), Categoria.jsx, Producto.jsx,
 * routes.js (para generar las URLs prerenderizables), lib/schema.js (JSON-LD)
 * y el llms.txt que genera scripts/prerender.js.
 *
 * Solo contiene datos confirmados por el dueño (CONTEXTO_PROYECTO.md §6). No
 * hay precio numérico, SKU, GTIN, stock exacto ni rating: el sitio funciona a
 * cotización por WhatsApp. Un dato que falta se consulta (`ASK`): no se deduce
 * de textos anteriores. Lo controla tests/unit/claims.test.mjs.
 *
 * `width`/`height` son las dimensiones reales del archivo en
 * public/images (verificadas con `file`), no valores inventados.
 *
 * Precio (opcional): si un producto lleva `price: { amount, currency: 'ARS',
 * validUntil?: 'AAAA-MM-DD', note?: '…' }`, la ficha lo muestra y el JSON-LD
 * emite price/priceCurrency (ver offerNode en lib/schema.js). Hoy ningún producto
 * lo tiene porque el sitio cotiza por WhatsApp: no se inventa.
 *
 * Campos de contenido:
 *  - definition: respuesta directa a "¿qué es?". Va arriba de la ficha, en el
 *    meta description del schema y es la frase citable del producto.
 *  - facts: filas de la tabla "Ficha técnica" (y additionalProperty del schema).
 *  - faq: preguntas que la ficha contesta con sus propios datos.
 *
 * Los imports llevan extensión .js: este archivo lo carga Node directo.
 */

/** Valor de una fila de `facts` que se responde por WhatsApp. Se ve en la ficha y no va al JSON-LD (lib/schema.js). */
export const ASK = 'Consultanos por WhatsApp';

const FINISHES_TEXT = 'Negro mate, blanco crema, cromado y colores a pedido (como verde oliva o rojo Kappa)';

/**
 * Categorías del catálogo. `key` coincide con `category` de cada producto.
 * Cada una tiene su propia página (/catalogo/<slug>/): antes los filtros
 * Asientos/Mesas eran solo estado de React, sin URL que un buscador o una IA
 * pudieran rastrear.
 */
export const CATEGORIES = [
  {
    key: 'asientos',
    slug: 'asientos',
    name: 'Asientos',
    /** Cómo se nombra la categoría en el mensaje de WhatsApp ("quiero consultar precios de …"). */
    quoteLabel: 'sillones y bancos BKF',
    heading: 'Sillones y bancos BKF de hierro y cuero',
    seoTitle: 'Sillones y Bancos BKF en Buenos Aires | Hierro y Cuero | Taller Kappa',
    seoDescription: 'Sillón y banco BKF de hierro y cuero, fabricados por Taller Kappa en San Martín, Buenos Aires. Cinco acabados, tres colores de cuero y cotización por WhatsApp.',
    definition: 'Los asientos de Taller Kappa son el sillón BKF y el banco BKF: piezas con estructura de hierro y asiento de cuero, fabricadas en San Martín, Buenos Aires.',
    faq: [
      { q: '¿Para qué espacios sirven los sillones y bancos BKF de Taller Kappa?', a: 'Para casas, oficinas y locales, en interiores o bajo techo. El banco BKF, además, se usa como pie de cama o asiento auxiliar.' },
      { q: '¿En qué colores se pueden pedir los sillones y bancos BKF?', a: 'La estructura, en negro mate, blanco crema o cromado, y en colores a pedido, como verde oliva o rojo Kappa. El cuero, en negro, marrón o natural.' },
    ],
    difference: 'Comparten diseño, materiales y colores, y se diferencian por tamaño y uso: el Sillón BKF Premium mide 77 x 87 x 102 cm y el Banco BKF es una banqueta, para usar como pie de cama o asiento auxiliar.',
  },
  {
    key: 'mesas',
    slug: 'mesas',
    name: 'Mesas',
    // Antes el mensaje decía "consultar precios de mesas", y el taller no vende mesas: vende la base.
    quoteLabel: 'bases de mesa',
    heading: 'Bases de mesa de hierro para bares y restaurantes',
    seoTitle: 'Bases de Mesa de Hierro en Buenos Aires | Taller Kappa',
    seoDescription: 'Bases de mesa de hierro para bares, restaurantes y locales, fabricadas por Taller Kappa en San Martín, Buenos Aires. Se cotizan por cantidad por WhatsApp.',
    definition: 'En mesas, Taller Kappa fabrica la Base de Mesa Flat: una base de hierro con columna central para mesas de bares, restaurantes y locales. Se vende la base, sin la tapa.',
    faq: [
      { q: '¿Existe una mesa BKF?', a: 'BKF es el nombre de un diseño de sillón, formado por las iniciales de Bonet, Kurchan y Ferrari Hardoy. Taller Kappa no vende una "mesa BKF": en mesas fabrica la Base de Mesa Flat, y del diseño BKF fabrica el sillón y el banco.' },
      { q: '¿La Base de Mesa Flat incluye la tapa de la mesa?', a: 'No: se vende la base. Consultanos por la medida y el peso de tu tapa. Para consultar por tapas u otras medidas de mesa, escribinos por WhatsApp.' },
      // 12 de las 17 consultas por WhatsApp del sitio salieron de páginas para locales (GA4, 28/10 al 24/11/2026).
      // Prueba ya publicada en /proyectos/ (YPF Full). Desde el 25/11/2026 el envío se cotiza siempre según la zona
      // y no se publica el tipo de factura (pedido del dueño).
      { q: '¿Venden bases de mesa por cantidad para locales gastronómicos?', a: 'Sí. Taller Kappa fabricó y entregó bases de mesa Flat para las tiendas YPF Full. Se cotizan por cantidad, y el costo de envío depende de la zona de entrega.' },
    ],
    difference: 'El catálogo incluye la base de mesa, sin la tapa. Decinos la altura que necesitás y la medida y el peso de tu tapa, y te la cotizamos por WhatsApp.',
  },
];

export const PRODUCTS = [
  {
    id: '1',
    slug: 'sillon-bkf-premium',
    // URL canónica propia: el Sillón BKF vive en la landing comercial y NO tiene ficha aparte, para que
    // una sola página compita por "sillón BKF" (antes había dos con casi el mismo contenido).
    // /catalogo/sillon-bkf-premium/ queda como redirección (ver LEGACY_PAGES en scripts/prerender.js).
    path: '/sillon-bkf',
    category: 'asientos',
    name: 'Sillón BKF Premium',
    alternateName: ['Sillón BKF', 'Sillón BKF de cuero', 'Silla BKF', 'Silla paleta', 'Butterfly chair'],
    seoTitle: 'Sillón BKF Premium de Hierro y Cuero | Taller Kappa',
    seoDescription: 'Sillón BKF Premium de hierro y cuero, 77 x 87 x 102 cm, en cinco acabados y tres colores de cuero. Fabricado por Taller Kappa en San Martín, Buenos Aires.',
    image: '/images/sillon-bkf-hierro-cuero.jpg',
    imageWidth: 1600,
    imageHeight: 1600,
    alt: 'Sillón BKF Premium de hierro negro y cuero, fabricado por Taller Kappa',
    badge: 'Diseño icónico',
    stock: true,
    desc: 'Ícono del diseño argentino, hecho en nuestro taller de San Martín. Estructura de hierro y funda de cuero, en el color que elijas.',
    definition: 'El Sillón BKF Premium es un sillón de estructura de hierro y funda de cuero que Taller Kappa fabrica en San Martín, Buenos Aires. Sigue el diseño BKF creado en 1938 por Antonio Bonet, Juan Kurchan y Jorge Ferrari Hardoy.',
    material: 'Estructura de hierro y funda de cuero',
    specs: ['Estructura de hierro y funda de cuero', 'Cinco acabados de estructura', 'Cuero negro, marrón o natural', '77 x 87 x 102 cm'],
    // Medidas en cm: las de FOTOCONMEDIDAS.png, confirmadas el 19/11/2026 como las reales. Las usa el
    // modelo 3D de /sillon-bkf/ para escalar la silla; si cambian, actualizar también los textos con "77 x 87 x 102".
    dimensions: { width: 77, depth: 87, height: 102 },
    facts: [
      ['Categoría', 'Asientos (sillones BKF)'],
      ['Estructura', 'Hierro'],
      ['Tapizado', 'Funda de cuero en negro, marrón o natural'],
      ['Colores', FINISHES_TEXT],
      ['Medidas', '77 cm de ancho x 87 cm de profundidad x 102 cm de alto'],
      ['Uso', 'Casas y locales, en interiores o bajo techo'],
      ['Precio', 'Cotización por WhatsApp'],
    ],
    faq: [
      { q: '¿Qué medidas tiene el Sillón BKF Premium?', a: 'Mide 77 cm de ancho, 87 cm de profundidad y 102 cm de alto. Si necesitás otra medida, consultanos por WhatsApp.' },
      { q: '¿De qué está hecho el Sillón BKF Premium?', a: 'Tiene estructura de hierro y funda de cuero. La estructura se pide en negro mate, blanco crema, cromado o colores a pedido, y el cuero en negro, marrón o natural.' },
    ],
  },
  {
    id: '2',
    slug: 'banco-bkf',
    category: 'asientos',
    name: 'Banco BKF',
    heading: 'Banco BKF de hierro y cuero, fabricado en Buenos Aires',
    alternateName: ['Banco BKF de hierro y cuero', 'Banqueta BKF'],
    seoTitle: 'Banco BKF de Hierro y Cuero en Buenos Aires | Taller Kappa',
    seoDescription: 'Banco BKF de hierro y asiento de cuero: pie de cama o asiento auxiliar en la línea del sillón BKF, en los mismos colores. Hecho en San Martín, Buenos Aires.',
    image: '/images/banco-bkf-hierro-cuero.jpg',
    imageWidth: 1024,
    imageHeight: 1024,
    alt: 'Dos bancos BKF de hierro negro y asiento de cuero, fabricados por Taller Kappa',
    badge: 'Ideal para regalo',
    stock: true,
    desc: 'El compañero del sillón BKF: una banqueta de hierro y cuero para el pie de la cama o como asiento auxiliar.',
    definition: 'El Banco BKF es una banqueta de hierro con asiento de cuero que sigue la línea del sillón BKF. Taller Kappa lo fabrica en San Martín, Buenos Aires, para usarlo como pie de cama o asiento auxiliar.',
    material: 'Estructura de hierro y asiento de cuero',
    specs: ['Estructura de hierro y asiento de cuero', 'Cinco acabados de estructura', 'Cuero negro, marrón o natural', 'Haciendo juego con el sillón BKF'],
    facts: [
      ['Categoría', 'Asientos (bancos BKF)'],
      ['Estructura', 'Hierro'],
      ['Tapizado', 'Asiento de cuero en negro, marrón o natural'],
      ['Colores', FINISHES_TEXT],
      ['Medidas', ASK],
      ['Uso', 'Pie de cama o asiento auxiliar, en interiores o bajo techo'],
      ['Precio', 'Cotización por WhatsApp'],
    ],
    faq: [
      { q: '¿Para qué se usa el Banco BKF?', a: 'Se usa como pie de cama o como asiento auxiliar, en interiores o bajo techo.' },
      { q: '¿Se puede pedir haciendo juego con el sillón BKF?', a: 'Sí. El banco y el sillón comparten los acabados de la estructura y los colores del cuero, así que podés pedir los dos en la misma combinación.' },
      { q: '¿En qué colores viene el Banco BKF?', a: 'La estructura, en negro mate, blanco crema, cromado y colores a pedido, como verde oliva o rojo Kappa. El cuero, en negro, marrón o natural.' },
    ],
  },
  {
    id: '3',
    slug: 'base-de-mesa-flat',
    category: 'mesas',
    name: 'Base de Mesa Flat',
    article: 'la',
    heading: 'Base de Mesa Flat de hierro, fabricada en Buenos Aires',
    alternateName: ['Base de mesa de hierro', 'Base Flat', 'Base de mesa para bar'],
    // Antes: "Base de Mesa Flat de Hierro en Buenos Aires", casi igual al de /catalogo/mesas/ y con el nombre del
    // modelo (que nadie busca) adelante. 29 impresiones y 0 clics en 28 días (Search Console, 26/10 al 22/11/2026).
    // Ahora dice el uso: "base de mesa de hierro" es la primera sugerencia de Google para "base de mesa" y "base para
    // mesa bar alta" / "base de metal para mesa de bar" aparecen al buscar "base para mesa de bar". La categoría sigue
    // apuntando a "bases de mesa de hierro" (y a "fábrica de bases", donde ya sale primera). Sin "| Taller Kappa" para
    // no pasar de 70 caracteres: Google muestra el nombre del sitio aparte.
    seoTitle: 'Base de Mesa de Hierro para Bar y Restaurante | Buenos Aires',
    seoDescription: 'Base de mesa de hierro para bares, restaurantes y franquicias, en cinco acabados. Hecha en San Martín, Buenos Aires. Cotizá por cantidad por WhatsApp.',
    image: '/images/base-mesa-flat-hierro.jpg',
    imageWidth: 1024,
    imageHeight: 1536,
    alt: 'Base de Mesa Flat de hierro negro con columna central y base circular, fabricada por Taller Kappa',
    badge: 'Para bares y restaurantes',
    stock: true,
    desc: 'Base de hierro con columna central para mesas de bares, restaurantes y locales. Contanos la altura y la tapa que necesitás y te la cotizamos.',
    definition: 'La Base de Mesa Flat es una base de hierro con apoyo circular y columna central que Taller Kappa fabrica en San Martín, Buenos Aires, para mesas de bares, restaurantes y locales. Se vende la base, sin la tapa. Consultanos por la medida y el peso de tu tapa.',
    material: 'Hierro, con apoyo circular y columna central',
    specs: ['Hierro, con apoyo circular y columna central', 'Cinco acabados para elegir', 'Se vende la base, sin la tapa', 'Consultanos por la medida y el peso de tu tapa'],
    /** Lo que hace falta para cotizarla, además de la cantidad y la zona: va escrito en el mensaje de WhatsApp. */
    quoteFields: ['Altura que necesito', 'Medida y peso de la tapa'],
    facts: [
      ['Categoría', 'Mesas (bases de mesa)'],
      ['Estructura', 'Hierro, con apoyo circular y columna central'],
      // Los mismos acabados que el sillón (confirmado por el dueño el 19/11/2026); el 3D los deja elegir.
      ['Colores', FINISHES_TEXT],
      ['Medidas', ASK],
      ['Tapa', 'No incluida. Consultanos por la medida y el peso de tu tapa'],
      ['Uso', 'Mesas de bares, restaurantes y locales, en interiores o bajo techo'],
      ['Precio', 'Cotización por WhatsApp'],
    ],
    faq: [
      { q: '¿Qué datos hacen falta para cotizar la Base de Mesa Flat?', a: 'La cantidad, la altura que necesitás, la medida y el peso de la tapa, el color y la zona de entrega. Con eso te respondemos por WhatsApp con el presupuesto.' },
      { q: '¿Para qué mesas es la Base de Mesa Flat?', a: 'La fabricamos para mesas de bares, restaurantes y locales. Taller Kappa fabricó y entregó bases de mesa Flat para las tiendas YPF Full.' },
      { q: '¿En qué colores viene la Base de Mesa Flat?', a: 'En negro mate, blanco crema, cromado y colores a pedido, como verde oliva o rojo Kappa.' },
      { q: '¿La base incluye la tapa?', a: 'No: se vende la base. Consultanos por la medida y el peso de tu tapa. Para consultar por tapas u otras medidas de mesa, escribinos por WhatsApp.' },
    ],
    /**
     * Bloque "para locales" de la ficha (Producto.jsx → ProductBusiness). La prueba es la de /proyectos/ (YPF Full,
     * confirmada por el dueño el 1/10/2026). El envío se cotiza según la zona, como en /envios/; el tipo de factura
     * no se publica (pedido del dueño, 25/11/2026). Si cambian allá, cambiarlas acá.
     */
    business: {
      heading: 'Bases de mesa por cantidad para bares, restaurantes y franquicias',
      proof: 'Taller Kappa fabricó y entregó bases de mesa Flat para las tiendas YPF Full, con acabado epoxi negro mate.',
      terms: 'Para equipar un local se cotizan por cantidad, en el color que elijas. El costo de envío depende de la zona de entrega.',
      cta: 'Cotizar bases por cantidad',
      message: [
        'Hola, quiero cotizar bases de mesa Flat para un local.',
        '',
        'Rubro del local: ',
        'Cantidad: ',
        'Altura que necesito: ',
        'Medida y peso de la tapa: ',
        'Color: ',
        'Zona de entrega: ',
      ].join('\n'),
    },
  },
];

export const BASE_FLAT_SLUG = 'base-de-mesa-flat';

/**
 * Acabados de la estructura que se pueden elegir al agregar al presupuesto (los mismos que
 * lista la ficha: negro mate, blanco crema, cromado y, a pedido, verde oliva o rojo Kappa).
 * `name` viaja tal cual en el mensaje de WhatsApp. Antes la lista estaba copiada en el
 * catálogo y en la landing del sillón.
 */
export const FINISH_COLORS = [
  { name: 'Negro Mate', swatch: '#1a1a1a' },
  { name: 'Blanco Crema', swatch: '#f5f0e8' },
  { name: 'Cromado', swatch: 'linear-gradient(135deg,#ccc,#fff,#aaa)' },
  { name: 'Verde Oliva', swatch: '#556b2f' },
  { name: 'Rojo Kappa', swatch: '#b71c1c' },
];

/**
 * Colores del cuero que publica la FAQ de /sillon-bkf/ ("negro, marrón, o cuero natural"). Los usa el modelo
 * 3D; `name` viaja en el mensaje del presupuesto junto con el acabado de la estructura.
 */
export const LEATHER_COLORS = [
  { name: 'Marrón', swatch: '#6e3a1f' },
  { name: 'Natural', swatch: '#b8783e' },
  { name: 'Negro', swatch: '#1e1c1b' },
];

/**
 * Variantes de la foto principal que genera scripts/build-social-images.sh:
 * 16:9 (1200x675, og:image y twitter:image) y 4:3 (1200x900). Junto con la
 * original (1:1), son las tres proporciones que Google pide para un Product.
 */
export const socialImage = (p) => p.image.replace(/\.jpg$/, '-16x9.jpg');
export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 675 };
export const productImages = (p) => [
  { path: p.image, width: p.imageWidth, height: p.imageHeight },
  { path: p.image.replace(/\.jpg$/, '-4x3.jpg'), width: 1200, height: 900 },
  { path: socialImage(p), ...SOCIAL_IMAGE_SIZE },
];

/** "$ 123.456" a partir de `product.price`, o null si el producto no publica precio. */
export function formatPrice(product) {
  const price = product.price;
  if (!price?.amount) return null;
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: price.currency ?? 'ARS', maximumFractionDigits: 0 }).format(price.amount);
}

/** Ruta canónica de un producto: la propia (`path`) o /catalogo/<slug>. */
export const productPath = (p) => p.path ?? `/catalogo/${p.slug}`;
/** Igual, con barra final: es la forma de los enlaces internos y de la URL canónica. */
export const productHref = (p) => `${productPath(p)}/`;

/** Producto cuya página es `pathname` (con o sin barra final), o null. */
export function productByPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return PRODUCTS.find((p) => productPath(p) === clean) ?? null;
}

/** "el Banco BKF" / "la Base de Mesa Flat" (`article` es opcional; por defecto "el"). */
export const theName = (p) => `${p.article ?? 'el'} ${p.name}`;
/** "del Banco BKF" / "de la Base de Mesa Flat". */
export const ofName = (p) => (p.article === 'la' ? `de la ${p.name}` : `del ${p.name}`);

/**
 * Primer mensaje de WhatsApp para pedir el precio de un producto, con la variante si la persona ya la eligió. Deja
 * escritos los datos que definen el precio (cantidad, zona y los `quoteFields` del producto), así se cotiza sin repreguntar.
 */
export const priceQuestion = (p, variant) => [
  `Hola, quiero consultar el precio ${ofName(p)}${variant ? ` (${variant})` : ''}.`,
  ...['Cantidad', ...(p.quoteFields ?? []), 'Zona de entrega'].map((field) => `${field}: `),
].join('\n');

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function getCategory(key) {
  return CATEGORIES.find((c) => c.key === key) ?? null;
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export function productsInCategory(key) {
  return PRODUCTS.filter((p) => p.category === key);
}

/** Valor de una fila de `facts` ("Medidas", "Uso"…), o null. */
export function factOf(product, label) {
  return product.facts?.find(([l]) => l === label)?.[1] ?? null;
}

/**
 * Productos relacionados: primero los de la misma categoría y después el
 * resto. Es el mismo orden que se usa en los enlaces y en `isRelatedTo`.
 */
export function relatedProducts(product) {
  const others = PRODUCTS.filter((p) => p.slug !== product.slug);
  return [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)];
}
