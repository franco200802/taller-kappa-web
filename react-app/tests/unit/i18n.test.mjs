// Traducciones con datos variables (translate.js): rótulos de los renders de cada combinación.
// Correr: npm run test:unit
import test from 'node:test';
import assert from 'node:assert/strict';
import en from '../../src/i18n/en.js';
import { translateText } from '../../src/i18n/translate.js';

test('la leyenda y el alt de los renders se traducen con el color', () => {
  assert.equal(translateText('Render 3D: Negro Mate, cuero marrón', en), '3D render: Matte Black, brown leather');
  assert.equal(translateText('Sillón BKF Premium: Cromado, cuero natural (render 3D)', en), 'Premium BKF armchair: Chrome, natural leather (3D render)');
});

test('el color solo sigue saliendo como antes', () => {
  assert.equal(translateText('Negro Mate, cuero marrón', en), 'Matte Black, brown leather');
});

test('los textos nuevos de la grilla y del pie tienen traducción', () => {
  for (const s of ['Elegí la combinación de tu sillón BKF', 'Para locales y empresas', 'acabados', 'colores de cuero', 'Cuero negro', 'Empresas', 'Ayuda']) {
    assert.ok(en[s], s);
  }
});
