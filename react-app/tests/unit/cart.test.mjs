// Cantidades del presupuesto y recuperación de lo guardado en la sesión (lib/cart.js).
// Correr: npm run test:unit
import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, getProductBySlug } from '../../src/data/products.js';
import { MAX_QTY, itemKey, parseQty, restoreCart } from '../../src/lib/cart.js';

const sillon = getProductBySlug('sillon-bkf-premium');

test('parseQty acepta lo que se escribe a mano y rechaza lo que no es un número', () => {
  assert.equal(parseQty('40'), 40);
  assert.equal(parseQty(' 12 u.'), 12);
  assert.equal(parseQty(3), 3);
  assert.equal(parseQty('0'), 1);
  assert.equal(parseQty('5000'), MAX_QTY);
  for (const nothing of ['', '  ', 'abc', null, undefined]) assert.equal(parseQty(nothing), null);
});

test('restoreCart recupera lo guardado con los datos del catálogo actual', () => {
  const saved = [{ product: { ...sillon, name: 'Nombre viejo', desc: 'Texto viejo' }, color: 'Cromado, cuero negro', qty: 4 }];
  const [item, ...rest] = restoreCart(JSON.parse(JSON.stringify(saved)));
  assert.equal(rest.length, 0);
  assert.equal(item.product, sillon, 'el producto es el del catálogo, no la copia guardada');
  assert.equal(item.qty, 4);
  assert.equal(item.key, itemKey(sillon, 'Cromado, cuero negro'));
});

test('restoreCart descarta lo que no reconoce en lugar de romper la página', () => {
  for (const saved of [null, undefined, 'x', 7, {}, { items: [] }]) assert.deepEqual(restoreCart(saved), []);
  assert.deepEqual(restoreCart([
    null, 'x', {}, { product: null, color: 'Cromado', qty: 1 }, { product: { slug: 'no-existe' }, color: 'Cromado', qty: 1 },
    { product: { slug: sillon.slug }, qty: 2 }, { product: { slug: sillon.slug }, color: { name: 'Cromado' }, qty: 2 },
  ]), []);
});

test('restoreCart no deja cantidades inválidas ni renglones repetidos', () => {
  const line = (qty) => ({ product: { slug: sillon.slug }, color: 'Cromado', qty });
  assert.equal(restoreCart([line('x')])[0].qty, 1);
  assert.equal(restoreCart([line(1e9)])[0].qty, MAX_QTY);
  assert.equal(restoreCart([line(2), line(5)]).length, 1);
});

test('cada producto y acabado tiene su propio renglón', () => {
  const keys = PRODUCTS.flatMap((p) => [itemKey(p, 'Cromado'), itemKey(p, 'Negro Mate')]);
  assert.equal(new Set(keys).size, keys.length);
});
