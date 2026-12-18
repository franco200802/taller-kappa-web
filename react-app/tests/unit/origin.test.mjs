// Pruebas del origen de la consulta (lib/origin.js): qué canal se anota al final del mensaje de WhatsApp.
// Correr: npm run test:unit
import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyOrigin, originNote, withOrigin } from '../../src/lib/origin.js';

const HOST = 'tallerkappa.com.ar';

test('un Reel con UTM queda como Instagram y la pieza', () => {
  const o = classifyOrigin({ search: '?utm_source=instagram&utm_medium=social&utm_content=r03', host: HOST });
  assert.deepEqual(o, { label: 'Instagram', detail: 'r03' });
  assert.equal(originNote(o), 'Llegué desde: Instagram (r03)');
});

test('el enlace de la bio de Instagram sin UTM se reconoce por el referrer', () => {
  assert.deepEqual(classifyOrigin({ referrer: 'https://l.instagram.com/', host: HOST }), { label: 'Instagram' });
});

test('Google orgánico, Perfil de Empresa y Google Ads se distinguen', () => {
  assert.deepEqual(classifyOrigin({ referrer: 'https://www.google.com.ar/', host: HOST }), { label: 'Google' });
  assert.deepEqual(classifyOrigin({ search: '?utm_source=google&utm_medium=organic&utm_campaign=perfil-empresa', host: HOST }),
    { label: 'Perfil de Google' });
  assert.equal(classifyOrigin({ search: '?utm_source=google&utm_medium=cpc&utm_campaign=bkf', host: HOST }).label, 'Google Ads');
});

test('asistentes de IA y contacto directo por WhatsApp', () => {
  assert.equal(classifyOrigin({ search: '?utm_source=chatgpt.com', host: HOST }).label, 'ChatGPT');
  assert.equal(classifyOrigin({ referrer: 'https://www.perplexity.ai/', host: HOST }).label, 'Perplexity');
  assert.deepEqual(classifyOrigin({ search: '?utm_source=whatsapp&utm_medium=contacto-directo&utm_campaign=b2b-gastronomia', host: HOST }),
    { label: 'WhatsApp', detail: 'b2b-gastronomia' });
});

test('visita directa o navegación interna no agregan nada', () => {
  assert.equal(classifyOrigin({ host: HOST }), null);
  assert.equal(classifyOrigin({ referrer: 'https://tallerkappa.com.ar/catalogo/', host: HOST }), null);
  assert.equal(classifyOrigin({ referrer: 'https://www.tallerkappa.com.ar/', host: HOST }), null);
  assert.equal(originNote(null), '');
});

test('withOrigin agrega una sola línea al mensaje y respeta los enlaces que no son de WhatsApp', () => {
  const o = { label: 'Instagram', detail: 'r05' };
  const url = 'https://wa.me/541161242498?text=' + encodeURIComponent('Hola, quiero cotizar bases.\nhttps://tallerkappa.com.ar/catalogo/base-de-mesa-flat/');
  const out = withOrigin(url, o);
  const text = new URL(out).searchParams.get('text');
  assert.equal(text, 'Hola, quiero cotizar bases.\nhttps://tallerkappa.com.ar/catalogo/base-de-mesa-flat/\n\nLlegué desde: Instagram (r05)');
  assert.ok(!out.includes('+'), 'los espacios van como %20 (WhatsApp muestra + literales en algunos clientes)');
  assert.equal(withOrigin(out, o), out, 'no se duplica en un segundo clic');
  assert.equal(new URL(withOrigin('https://wa.me/541161242498', o)).searchParams.get('text'),
    'Hola, quiero hacer una consulta.\n\nLlegué desde: Instagram (r05)');
  assert.equal(withOrigin(url, null), url);
  assert.equal(withOrigin('mailto:x@y.z', o), 'mailto:x@y.z');
});

test('valores raros de UTM no rompen ni inyectan texto', () => {
  const o = classifyOrigin({ search: '?utm_source=<script>&utm_content=a%0Ab c', host: HOST });
  assert.deepEqual(o, { label: 'script', detail: 'abc' });
});
