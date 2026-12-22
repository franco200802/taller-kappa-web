/**
 * El 3D de cada producto: qué se puede elegir (acabado, cuero…), las etiquetas de las cotas, cómo se escribe la
 * elección en el presupuesto y los textos del showroom (4 capítulos, uno por keyframe de STAGE_KF en
 * lib/product3d.js). Todo sale de data/products.js y de lo que ya publica cada ficha: no agregar datos nuevos acá.
 *
 * Opciones: `items` con `name` (lo que se ve y viaja en el presupuesto) y, según el tipo, `swatch` (color) o `value`.
 * `geometry`: con qué proporciones se dibuja el modelo. Las del sillón son sus medidas publicadas; las del banco y la
 * base son solo de dibujo: no van en ninguna etiqueta ni en ningún texto.
 */
import { BASE_FLAT_SLUG, FINISH_COLORS, LEATHER_COLORS, getProductBySlug } from './products';

const SILLON = getProductBySlug('sillon-bkf-premium');
const BANCO = getProductBySlug('banco-bkf');
const BASE = getProductBySlug(BASE_FLAT_SLUG);

// Acabados de la estructura: los mismos en los tres productos.
const FINISH_OPTION = { key: 'finish', type: 'swatch', label: 'Estructura', ariaLabel: 'Acabado de la estructura', items: FINISH_COLORS, initial: 'Negro Mate' };
// Cuero negro, marrón o natural: lo publica la FAQ del sillón; para el banco, confirmado por el dueño el 19/11/2026.
const leatherOption = (initial) => ({ key: 'leather', type: 'swatch', label: 'Cuero', ariaLabel: 'Color del cuero', items: LEATHER_COLORS, initial });
// "Negro Mate, cuero marrón": en inglés lo traduce la regla COLOR_WITH_OPTIONS de i18n/translate.js.
const finishWithLeather = (v) => `${v.finish}, cuero ${v.leather.toLowerCase()}`;

const boxLabels = ({ width, depth, height }) => [
  { key: 'width', text: 'Ancho', value: width, unit: 'cm' },
  { key: 'depth', text: 'Profundidad', value: depth, unit: 'cm' },
  { key: 'height', text: 'Alto', value: height, unit: 'cm' },
];
const boxSize = ({ width, depth, height }) => `${width} x ${depth} x ${height} cm`;

export const PRODUCT_3D = {
  'sillon-bkf-premium': {
    options: [FINISH_OPTION, leatherOption('Marrón')],
    geometry: SILLON.dimensions,
    labels: () => boxLabels(SILLON.dimensions),
    describe: finishWithLeather,
    caption: `Modelo 3D con las medidas del sillón: ${boxSize(SILLON.dimensions)}`,
    fallback: { src: '/images/sillon-bkf-cuero-en-casa.jpg', width: 960, height: 1200 },
    showroom: {
      id: 'bkf-3d',
      word: 'BKF',
      eyebrow: 'Sillón BKF en 3D',
      link: { to: '/sillon-bkf/', label: 'Ver el sillón BKF' },
      chapters: [
        { title: 'Así es el sillón BKF, pieza por pieza', text: 'Es un diseño argentino de 1938, creado por Antonio Bonet, Juan Kurchan y Jorge Ferrari Hardoy. Lo fabricamos en nuestro taller de San Martín siguiendo ese diseño.' },
        { eyebrow: 'Estructura', title: 'Estructura de hierro', text: 'Se pide en negro mate, blanco crema o cromado, y en verde oliva o rojo Kappa a pedido. También la vendemos sola, sin el cuero.' },
        { eyebrow: 'Tapizado', title: 'Funda de cuero en tres colores', text: 'Negro, marrón o natural. Con los cinco acabados de la estructura son quince combinaciones del mismo sillón.' },
        { eyebrow: 'Medidas y acabados', title: `${boxSize(SILLON.dimensions)}, en el acabado que elijas`, text: 'Ancho, profundidad y alto. Elegí la combinación y pedí el precio por WhatsApp. Si necesitás otra medida, consultanos.' },
      ],
    },
  },

  'banco-bkf': {
    // Arranca en cuero natural, el de la foto del banco.
    options: [FINISH_OPTION, leatherOption('Natural')],
    geometry: { width: 38, depth: 38, height: 45 },
    labels: () => [],
    describe: finishWithLeather,
    caption: 'Modelo 3D ilustrativo',
    fallback: { src: BANCO.image, width: BANCO.imageWidth, height: BANCO.imageHeight },
    showroom: {
      id: 'banco-3d',
      word: 'BKF',
      eyebrow: 'Banco BKF en 3D',
      chapters: [
        { title: 'El banco BKF, pieza por pieza', text: 'Sigue la línea del sillón BKF en formato de banqueta. Se usa como pie de cama o como asiento auxiliar.' },
        { eyebrow: 'Estructura', title: 'Estructura de hierro', text: 'La fabricamos en nuestro taller de San Martín, en los mismos acabados que el sillón.' },
        { eyebrow: 'Tapizado', title: 'Asiento de cuero', text: 'El asiento cuelga de las cuatro puntas, como el cuero del sillón. Se pide en negro, marrón o natural.' },
        { eyebrow: 'Colores', title: 'En la combinación que elijas', text: 'Cinco acabados para la estructura y tres colores de cuero, los mismos del sillón: podés pedir los dos haciendo juego.' },
      ],
    },
  },

  [BASE_FLAT_SLUG]: {
    // Acabado: los mismos que el sillón, a pedido del dueño (19/11/2026); la ficha los publica en "Colores".
    options: [FINISH_OPTION],
    geometry: { height: 73, columnMm: 77, plateMm: 10 },
    labels: () => [],
    describe: (v) => v.finish,
    caption: 'Modelo 3D ilustrativo',
    fallback: { src: BASE.image, width: BASE.imageWidth, height: BASE.imageHeight },
    showroom: {
      id: 'base-3d',
      word: 'FLAT',
      eyebrow: 'Base de Mesa Flat en 3D',
      chapters: [
        { title: 'La Base de Mesa Flat, pieza por pieza', text: 'Una base de hierro para mesas de bares, restaurantes y locales, fabricada en nuestro taller de San Martín.' },
        { eyebrow: 'Apoyo', title: 'Apoyo circular de hierro', text: 'Un solo apoyo en el centro de la mesa, sin patas en las esquinas.' },
        { eyebrow: 'Columna', title: 'Columna central y soporte para la tapa', text: 'La tapa la elegís vos. Consultanos por la medida y el peso de tu tapa.' },
        { eyebrow: 'Colores', title: 'En el acabado que elijas', text: 'Negro mate, blanco crema o cromado, y verde oliva o rojo Kappa a pedido. Decinos cuántas necesitás y a qué altura, y te las cotizamos.' },
      ],
    },
  },
};

/** Con qué opciones arrancan la ficha, la vista rápida y la tarjeta. */
export const initialValues = (cfg) => Object.fromEntries(cfg.options.map((o) => [o.key, o.initial]));

/** De nombres elegidos a los ítems completos que necesita el 3D: { finish: { name, swatch }, … }. */
export const selectedItems = (cfg, values) =>
  Object.fromEntries(cfg.options.map((o) => [o.key, o.items.find((i) => i.name === (values[o.key] ?? o.initial))]));
