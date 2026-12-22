// Revisa lo que se publica (dist/), después de `npm run build`: el HTML de cada página, el JavaScript que baja el
// navegador (incluida la traducción al inglés), llms.txt y los datos estructurados.
// Correr: npm run test:dist
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { LOGO_FILE, EXCLUDED } from '../content-rules.mjs';

const DIST = new URL('../../dist/', import.meta.url);
assert.ok(existsSync(new URL('index.html', DIST)), 'Falta dist/: correr npm run build');
const SITE = 'https://tallerkappa.com.ar';
const WHATSAPP = '541161242498';

const all = readdirSync(DIST, { recursive: true }).map((f) => f.replaceAll('\\', '/'));
const read = (f) => readFileSync(new URL(f, DIST), 'utf8');
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const html = new Map(all.filter((f) => f.endsWith('.html')).map((f) => [f, read(f)]));
// Las páginas de verdad: sin la 404 ni las redirecciones de URLs que cambiaron de lugar.
const pages = new Map([...html].filter(([f, body]) => f !== '404.html' && !/http-equiv="refresh"/i.test(body)));
const urlOf = (f) => `${SITE}/${f.replace(/index\.html$/, '')}`;
const pageUrls = new Set([...pages.keys()].map(urlOf));
const PRODUCT_URL = /\/(sillon-bkf|catalogo\/(banco-bkf|base-de-mesa-flat))\/$/;
const published = new Map(all.filter((f) => /\.(html|js|txt|xml|json|webmanifest)$/.test(f)).map((f) => [f, decode(read(f))]));
// Licencias de las tipografías y SDK de Firebase: dicen «without warranty» y no son textos del taller.
const THIRD_PARTY = /^fonts\/OFL-|^assets\/firebase-/;
const where = (re, { thirdParty = false } = {}) => [...published].flatMap(([f, body]) => {
  if (!thirdParty && THIRD_PARTY.test(f)) return [];
  const m = body.match(re);
  return m ? [`${f}: …${body.slice(Math.max(0, m.index - 40), m.index + 60).replace(/\s+/g, ' ')}…`] : [];
});

for (const [claim, re] of Object.entries(EXCLUDED)) {
  test(`en lo publicado no aparece: ${claim}`, () => assert.deepEqual(where(re), []));
}

test('no se publican logos de clientes', () => assert.deepEqual(all.filter((f) => LOGO_FILE.test(f)), []));

test('están las 15 páginas y el sitemap las lista todas', () => {
  assert.equal(pages.size, 15);
  const inSitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual([...inSitemap].sort(), [...pages.keys()].map(urlOf).sort());
});

test('cada página tiene un H1, su canonical y una imagen y un título propios para compartir', () => {
  for (const [f, body] of pages) {
    assert.equal((body.match(/<h1[\s>]/g) ?? []).length, 1, `${f}: H1`);
    const meta = (key) => decode(body.match(new RegExp(`<meta[^>]*(?:name|property)="${key}"[^>]*>`))?.[0].match(/content="([^"]*)"/)?.[1] ?? '');
    assert.equal(body.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0].match(/href="([^"]*)"/)?.[1], urlOf(f), `${f}: canonical`);
    assert.equal(meta('og:url'), urlOf(f), `${f}: og:url`);
    assert.ok(meta('description').length >= 70 && meta('description').length <= 160, `${f}: description de ${meta('description').length} caracteres`);
    for (const key of ['og:title', 'og:description', 'og:image', 'twitter:card']) assert.ok(meta(key), `${f}: falta ${key}`);
    const image = meta('og:image');
    assert.ok(image.startsWith(`${SITE}/`) && existsSync(new URL(image.slice(SITE.length + 1), DIST)), `${f}: no existe ${image}`);
    assert.doesNotMatch(body.match(/<meta[^>]*name="robots"[^>]*>/)?.[0] ?? '', /noindex/, `${f}: noindex`);
  }
});

test('todos los enlaces de WhatsApp van al número del taller y dicen la página o el producto', () => {
  let count = 0;
  for (const [f, body] of [...pages, ['404.html', html.get('404.html')]]) {
    for (const [tag] of body.matchAll(/<a\s[^>]*wa\.me[^>]*>/g)) {
      const url = new URL(decode(tag.match(/href="([^"]*)"/)[1]));
      count += 1;
      assert.equal(url.origin + url.pathname, `https://wa.me/${WHATSAPP}`, f);
      const text = url.searchParams.get('text');
      assert.ok(text, `${f}: chat vacío`);
      assert.match(text, /^Hola/, `${f}: ${text}`);
      // La URL es la de la página o, en las tarjetas de producto, la de la ficha (el taller ve qué producto es).
      const from = text.split('\n').at(-1);
      assert.ok(pageUrls.has(from), `${f}: el mensaje no termina con una URL del sitio: ${text}`);
      if (from !== urlOf(f)) assert.match(from, PRODUCT_URL, `${f}: el mensaje lleva la URL de otra página: ${text}`);
      assert.match(tag, /rel="[^"]*noopener/, `${f}: enlace sin noopener`);
    }
  }
  assert.ok(count > 40, `solo se encontraron ${count} enlaces`);
});

test('no hay otro teléfono de WhatsApp en ningún archivo', () => {
  for (const [f, body] of published) for (const [, n] of body.matchAll(/wa\.me\/(\d+)/g)) assert.equal(n, WHATSAPP, f);
});

test('no se publican precios, stock ni datos de prueba', () => {
  for (const [f, body] of html) {
    const text = decode(body);
    assert.doesNotMatch(text, /(US?\$|\$|ARS|AR\$)\s?\d/, `${f}: precio`);
    assert.doesNotMatch(text, /"(price|lowPrice|highPrice|priceCurrency|priceSpecification|availability|aggregateRating|reviewRating|inventoryLevel)"/, `${f}: oferta en los datos estructurados`);
    assert.doesNotMatch(text, /en stock|unidades disponibles|lorem ipsum|\bdemo\b/i, `${f}: stock o prueba`);
  }
  assert.deepEqual(where(/demo:\s*(true|!0)/), []);
});

test('no se publican claves, mapas de código ni archivos de configuración', () => {
  assert.deepEqual(where(/-----BEGIN [A-Z ]*PRIVATE KEY|\bAIza[\w-]{35}\b|\bgh[pousr]_\w{30,}|\bAKIA[0-9A-Z]{16}\b|\bsk-[\w-]{20,}/, { thirdParty: true }), []);
  assert.deepEqual(all.filter((f) => /\.map$|(^|\/)\.env|firestore\.rules|serviceAccount/i.test(f)), []);
});

test('los datos estructurados de cada página son JSON válido y nombran a la misma empresa', () => {
  for (const [f, body] of pages) {
    const blocks = [...body.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    assert.ok(blocks.length, `${f}: sin datos estructurados`);
    const nodes = blocks.flatMap((b) => b['@graph'] ?? [b]);
    const company = nodes.find((n) => [n['@type']].flat().some((t) => /Organization|LocalBusiness|Store/.test(t)));
    assert.match(company?.name ?? '', /^Taller Kappa/, `${f}: empresa`);
    assert.ok(!nodes.some((n) => ['Review', 'AggregateRating'].includes(n['@type'])), `${f}: reseñas marcadas`);
  }
});
