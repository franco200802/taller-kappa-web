// Lo que el dueño no confirmó no puede volver a los textos del sitio ni a su traducción (CONTEXTO_PROYECTO.md §5r).
// Correr: npm run test:unit
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const SRC = new URL('../../src/', import.meta.url);
// Afuera los testimonios (son citas textuales de clientes) y los comentarios (pueden nombrar lo que se sacó).
const files = readdirSync(SRC, { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => /\.jsx?$/.test(f) && !f.endsWith('testimonials.js'));
const textOf = (f) => readFileSync(new URL(f, SRC), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
const filesWith = (re) => files.filter((f) => re.test(textOf(f)));

const UNCONFIRMED = {
  'cotización en el día': /en el día|same[- ]day/i,
  'resistencia al exterior': /intemperie|rayos UV|UV rays|weather[- ]?(proof|resist)/i,
  'tapas grandes en la Base Flat': /tapas grandes|large (table)?tops/i,
  'resistencia al uso intensivo': /uso (diario |gastronómico )?inten(sivo|so)|heavy (daily |restaurant |24\/7 )?use/i,
};

for (const [claim, re] of Object.entries(UNCONFIRMED)) {
  test(`sin confirmar, no se publica: ${claim}`, () => assert.deepEqual(filesWith(re), []));
}

test('no se publican logos de clientes', () => {
  const logo = /(ypf|mcdonald|bur(ger|guer)|shell|sandro)[\w-]*\.(png|jpe?g|webp|avif|svg)/i;
  assert.deepEqual(filesWith(logo), []);
  assert.deepEqual(readdirSync(new URL('../../public/', import.meta.url), { recursive: true }).filter((f) => logo.test(f)), []);
});
