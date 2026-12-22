/**
 * Renglones del presupuesto: cantidades y cómo se recupera lo guardado en sessionStorage. JavaScript puro, para probarlo
 * con `node --test` (tests/unit/cart.test.mjs). El estado y la interfaz están en context/CartContext.jsx.
 */
import { PRODUCTS } from '../data/products.js';

/** Unidades por renglón. Una franquicia puede pedir cientos; más de tres cifras es un error de tipeo. */
export const MAX_QTY = 999;

/** Lo que se escribe en la cantidad → entero de 1 a MAX_QTY, o null si no hay un número. */
export function parseQty(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (!digits) return null;
  return Math.min(MAX_QTY, Math.max(1, Number(digits)));
}

export const itemKey = (product, color) => `${product.id}-${color}`;

/**
 * Presupuesto guardado → renglones. De lo guardado solo se toman el producto (por su slug), el color y la cantidad: el
 * nombre, la foto y los textos salen siempre del catálogo actual. Lo que no se reconoce se descarta: antes, un renglón
 * con otra forma (guardado por otra versión del sitio) dejaba la página en blanco.
 */
export function restoreCart(saved) {
  if (!Array.isArray(saved)) return [];
  const items = new Map();
  for (const entry of saved) {
    const product = PRODUCTS.find((p) => p.slug === entry?.product?.slug);
    const color = typeof entry?.color === 'string' ? entry.color.trim() : '';
    if (!product || !color) continue;
    const key = itemKey(product, color);
    items.set(key, { key, product, color, qty: parseQty(entry.qty) ?? 1 });
  }
  return [...items.values()];
}
