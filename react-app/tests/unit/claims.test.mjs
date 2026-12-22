// Política de contenido: temas que los textos del sitio y su traducción no tocan (CONTEXTO_PROYECTO.md §5r).
// Revisa el código fuente; `dist.test.mjs` hace lo mismo sobre lo que se publica.
// Correr: npm run test:unit
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { LOGO_FILE, EXCLUDED } from '../content-rules.mjs';

const SRC = new URL('../../src/', import.meta.url);
const files = readdirSync(SRC, { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => /\.jsx?$/.test(f));
// Sin comentarios (pueden nombrar lo que se sacó) ni las proporciones con las que se dibuja el modelo 3D.
const textOf = (f) => readFileSync(new URL(f, SRC), 'utf8')
  .replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$|\s\/\/ .*$/gm, '')
  .replace(/geometry: \{[^}]*\}/g, '');
const texts = new Map(files.map((f) => [f, textOf(f)]));
const filesWith = (re) => files.filter((f) => re.test(texts.get(f)));

for (const [claim, re] of Object.entries(EXCLUDED)) {
  test(`no se publica: ${claim}`, () => assert.deepEqual(filesWith(re), []));
}

test('la lista reconoce cada tema, en los dos idiomas', () => {
  const samples = {
    garantía: ['Garantía de por vida', 'La pintura tiene garantía', 'lifetime warranty'],
    'espesores y medidas del banco y la base': ['Hierro de 12 mm', '10mm', '73 cm', '105 cm', '77/101 mm', '38 x 38 x 45 cm'],
    'tipo de hierro o de cuero': ['hierro macizo', 'solid iron', 'cuero vacuno', 'curtido al vegetal', 'vegetable-tanned leather', 'cuero suela', 'de primera selección'],
    'servicios sin cargo': ['A medida, sin costo adicional', 'Retiro sin cargo', 'Envío bonificado', 'at no extra cost', 'free pickup'],
    'prestaciones': ['Indeformable', 'anticorrosiva', 'corrosion-resistant', 'muy resistente', 'evita que la mesa se balancee', 'doble capa'],
    'plazos': ['Entrega en plazos ajustados', 'Reposición rápida', 'te cotizamos en el momento', 'cotización en el día', 'same-day quote'],
  };
  for (const [claim, list] of Object.entries(samples)) {
    for (const text of list) assert.match(text, EXCLUDED[claim], `${claim}: «${text}»`);
  }
});

test('no se publican logos de clientes', () => {
  assert.deepEqual(filesWith(LOGO_FILE), []);
  assert.deepEqual(readdirSync(new URL('../../public/', import.meta.url), { recursive: true }).filter((f) => LOGO_FILE.test(f)), []);
});

test('no hay testimonios sin autorización escrita', async () => {
  const { TESTIMONIALS } = await import('../../src/data/testimonials.js');
  for (const item of TESTIMONIALS) assert.ok(item.authorization, `falta la autorización de «${item.author}»`);
});
