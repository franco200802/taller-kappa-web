// Requiere npm run build. Usar CHROME_PATH si Chromium no está en la ruta habitual.
// Comprueba que el build servido en local NO descarga Google Analytics (las pruebas y Lighthouse
// ensuciaban GA4) y que con el dominio publicado sí lo pide. Ningún pedido sale a Google: se aborta.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

const GA_SCRIPT = 'https://www.googletagmanager.com/gtag/js';

test('GA4 solo se carga en el dominio publicado', async (t) => {
  const executablePath = process.env.CHROME_PATH ?? [
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].find(existsSync);
  assert.ok(executablePath, 'Definí CHROME_PATH con la ruta a Chromium o Chrome');

  // allowedHosts: sin esto, vite preview responde 403 a un Host que no es local.
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, allowedHosts: ['tallerkappa.com.ar'] } });
  t.after(() => new Promise((resolve, reject) => {
    server.httpServer.closeAllConnections?.(); // si no, el keep-alive de Chrome demora el cierre ~2 min
    server.httpServer.close((err) => (err ? reject(err) : resolve()));
  }));
  const port = server.httpServer.address().port;

  // El dominio publicado resuelve al servidor local: la página cree estar en tallerkappa.com.ar.
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    // Sin HTTPS-First: el servidor local solo habla http.
    args: ['--no-sandbox', `--host-resolver-rules=MAP tallerkappa.com.ar 127.0.0.1:${port}`, '--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable'],
  });
  t.after(() => browser.close());

  // Abre una ficha y espera lo que tardaría gtag.js en pedirse sin interacción (3 s después del load).
  async function gaRequestsAt(origin) {
    const page = await browser.newPage();
    const asked = [];
    await page.setRequestInterception(true);
    page.on('request', (request) => {
      const url = request.url();
      if (url.startsWith(GA_SCRIPT)) asked.push(url);
      if (url.startsWith(origin + '/')) request.continue();
      else request.abort();
    });
    await page.goto(`${origin}/sillon-bkf/`, { waitUntil: 'load' });
    assert.ok(await page.$('h1'), `${origin} no sirvió la ficha`);
    const deadline = Date.now() + 5000;
    while (!asked.length && Date.now() < deadline) await new Promise((resolve) => setTimeout(resolve, 200));
    const hasQueue = await page.evaluate(() => typeof window.gtag === 'function');
    await page.close();
    return { asked, hasQueue };
  }

  await t.test('en 127.0.0.1 no se define gtag ni se pide el script', async () => {
    const { asked, hasQueue } = await gaRequestsAt(`http://127.0.0.1:${port}`);
    assert.equal(hasQueue, false);
    assert.deepEqual(asked, []);
  });

  await t.test('en tallerkappa.com.ar se define gtag y se pide el script', async () => {
    const { asked, hasQueue } = await gaRequestsAt('http://tallerkappa.com.ar');
    assert.equal(hasQueue, true);
    assert.equal(asked.length, 1);
    assert.match(asked[0], /id=G-2FDMN51XDY/);
  });

  // gtag.js está abortado, así que la cola (window.dataLayer) guarda todo lo que el sitio le pidió a GA4.
  await t.test('un page_view por navegación interna, con el título de la página nueva', async () => {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.setRequestInterception(true);
    page.on('request', (request) => (request.url().startsWith('http://tallerkappa.com.ar/') ? request.continue() : request.abort()));
    const pageviews = () => page.evaluate(() => (window.dataLayer || [])
      .filter((call) => call[0] === 'event' && call[1] === 'page_view')
      .map((call) => ({ path: call[2].page_path, title: call[2].page_title })));
    await page.goto('http://tallerkappa.com.ar/', { waitUntil: 'load' });
    await page.waitForFunction(() => (window.dataLayer || []).some((call) => call[0] === 'event' && call[1] === 'page_view'));
    await page.click('a[href="/mobiliario-comercial/"]');
    await page.waitForFunction(() => (window.dataLayer || []).filter((call) => call[0] === 'event' && call[1] === 'page_view').length >= 2);
    await new Promise((resolve) => setTimeout(resolve, 500)); // por si llegara un tercero
    const views = await pageviews();
    const title = await page.title();
    await page.close();
    assert.equal(views.length, 2, JSON.stringify(views));
    assert.equal(views[0].path, '/');
    assert.equal(views[1].path, '/mobiliario-comercial/');
    assert.match(title, /Mobiliario Comercial/);
    assert.equal(views[1].title, title, 'el page_view lleva el título de la página nueva, no el de la anterior');
  });

  // Todo lo que el sitio le pide a GA4, con los enlaces a WhatsApp frenados (no se abre ningún chat).
  async function openPage(path) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.setRequestInterception(true);
    page.on('request', (request) => (request.url().startsWith('http://tallerkappa.com.ar/') ? request.continue() : request.abort()));
    await page.evaluateOnNewDocument(() => {
      window.open = () => null;
      document.addEventListener('click', (event) => { if (event.target.closest?.('a[href^="https://wa.me/"]')) event.preventDefault(); });
    });
    await page.goto(`http://tallerkappa.com.ar${path}`, { waitUntil: 'load' });
    await page.waitForFunction(() => (window.dataLayer || []).some((call) => call[0] === 'event' && call[1] === 'page_view'));
    const events = (name) => page.evaluate((wanted) => (window.dataLayer || [])
      .filter((call) => call[0] === 'event' && call[1] === wanted).map((call) => ({ ...call[2] })), name);
    return { page, events };
  }
  const settle = () => new Promise((resolve) => setTimeout(resolve, 400));

  await t.test('la visita conserva la campaña y no cuenta como conversión', async () => {
    const query = '?utm_source=instagram&utm_medium=social&utm_campaign=reels&utm_content=r03';
    const { page, events } = await openPage(`/sillon-bkf/${query}`);
    await settle();
    const views = await events('page_view');
    assert.equal(views.length, 1);
    assert.equal(new URL(views[0].page_location).search, query);
    assert.equal(views[0].page_path, '/sillon-bkf/');
    for (const name of ['whatsapp_click', 'email_click', 'phone_click', 'contact_form_submit']) assert.deepEqual(await events(name), [], name);
    await page.close();
  });

  await t.test('un clic a WhatsApp cuenta una vez, también si es doble, con la página y el producto', async () => {
    const { page, events } = await openPage('/sillon-bkf/');
    const link = '[data-cta="sillon-bkf_actions"] a[href^="https://wa.me/"]';
    await page.$eval(link, (el) => el.scrollIntoView({ block: 'center' }));
    await settle();
    await page.click(link, { count: 2 });
    await settle();
    assert.deepEqual(await events('whatsapp_click'), [{ location: 'sillon-bkf_actions', page_path: '/sillon-bkf/', item_name: 'Sillón BKF Premium' }]);
    await page.close();
  });

  await t.test('el formulario cuenta un solo contacto aunque se envíe dos veces y se use el enlace de respaldo', async () => {
    const { page, events } = await openPage('/contacto/');
    await page.type('#contact-name', 'Ana Prueba');
    await page.type('#contact-message', 'Prueba automática, sin envío.');
    const submit = '#contact-form button[type="submit"]';
    await page.$eval(submit, (el) => el.scrollIntoView({ block: 'center' }));
    await settle();
    await page.click(submit, { count: 2 });
    const retry = '#contact-form [data-retry]';
    await page.waitForSelector(retry, { visible: true });
    await page.click(retry);
    await settle();
    const clicks = await events('whatsapp_click');
    assert.equal(clicks.length, 1, JSON.stringify(clicks));
    assert.equal(clicks[0].page_path, '/contacto/');
    assert.equal((await events('whatsapp_retry')).length, 1);
    await page.close();
  });
});
