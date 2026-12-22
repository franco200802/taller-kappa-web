/**
 * Imágenes de cada combinación de color (acabado de la estructura x color del cuero) de los productos con modelo 3D.
 * No son fotos: las genera `scripts/render-variants.mjs` con el mismo motor del visor 3D (lib/product3d.js), con el
 * mismo modelo, la misma cámara y los mismos materiales, y se rotulan siempre como "render 3D".
 *
 * Sirven para ver un color sin descargar three.js (la ficha muestra la imagen al elegir una opción y el 3D queda a un
 * toque) y para la grilla de combinaciones. Si cambia un color en data/products.js o el modelo, hay que volver a
 * generarlas (`npm run render:variants`): el build falla si falta alguna imagen que el HTML usa.
 */
import { PRODUCT_3D } from './product3d';

/** Productos con imágenes por combinación. La base de mesa no: al elegir un acabado, su ficha lo muestra en el 3D. */
export const VARIANT_PRODUCTS = ['sillon-bkf-premium', 'banco-bkf'];

/** Lados de las imágenes generadas (px, cuadradas): la chica para la grilla y las miniaturas, la grande para la galería. */
export const VARIANT_SIZES = [480, 1080];

export const hasVariantImages = (slug) => VARIANT_PRODUCTS.includes(slug);

/** "Negro Mate" → "negro-mate", "Marrón" → "marron". */
export const slugifyOption = (name) => name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');

/** Opciones de color (las de tipo swatch) en el orden de data/product3d.js: acabado y, si tiene, cuero. */
const colorOptions = (slug) => (PRODUCT_3D[slug]?.options ?? []).filter((o) => o.type === 'swatch');

/**
 * Ruta de la imagen de una combinación. `values` es lo que maneja la ficha ({ finish: item, leather: item }) o un
 * objeto con los nombres ({ finish: 'Negro Mate', leather: 'Marrón' }).
 */
export function variantImage(slug, values, size = VARIANT_SIZES[0]) {
  const parts = colorOptions(slug).map((o) => {
    const v = values[o.key];
    return slugifyOption(typeof v === 'string' ? v : v?.name ?? o.initial);
  });
  return `/images/variantes/${slug}-${parts.join('-')}-${size}.webp`;
}

/**
 * Todas las combinaciones de un producto, agrupadas por la última opción (el cuero): una fila por color de cuero y,
 * en cada fila, un acabado por columna. Cada combinación trae los ítems elegidos (`picks`) listos para la ficha.
 */
export function variantRows(slug) {
  const opts = colorOptions(slug);
  if (opts.length === 0) return [];
  const [first, ...rest] = opts;
  const last = rest[rest.length - 1];
  if (!last) return [{ key: 'all', label: null, combos: first.items.map((it) => ({ picks: { [first.key]: it } })) }];
  return last.items.map((rowItem) => ({
    key: slugifyOption(rowItem.name),
    item: rowItem,
    combos: first.items.map((it) => ({ picks: { [first.key]: it, [last.key]: rowItem } })),
  }));
}

/** Todas las combinaciones en una lista (las usa el generador de imágenes). */
export const variantCombos = (slug) => variantRows(slug).flatMap((r) => r.combos);
