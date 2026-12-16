// Capturas del sitio real (build de producción servido en local) para el Reel R09 «Cómo pedir en 3 pasos».
// Uso: npm run build; CHROME_PATH=... node scripts/capture-reel-r09.mjs <carpeta de salida>
// No sale a internet: se bloquea todo pedido que no sea al servidor local, y WhatsApp no se abre.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

const out = process.argv[2] ?? 'capturas-r09';
mkdirSync(out, { recursive: true });
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
try {
  const page = await browser.newPage();
  // 390 x 844 a 2,77x = 1080 px de ancho, como un celular en el Reel
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1080 / 390, isMobile: true, hasTouch: true });
  await page.evaluateOnNewDocument(() => {
    window.open = () => null;
    document.addEventListener('click', (e) => {
      const a = e.target.closest?.('a[href^="https://wa.me/"]');
      if (a) { e.preventDefault(); window.clickedWhatsApp = a.href; }
    });
  });
  await page.setRequestInterception(true);
  page.on('request', (r) => (r.url().startsWith(origin + '/') ? r.continue() : r.abort()));
  const shot = (name) => page.screenshot({ path: join(out, name) });
  const ficha = '.bkf-product-section';
  const choose = (group, option) => page.click(`${ficha} [aria-label="${group}"] [role="radio"]${option}`);

  // Llega desde un Reel (así el mensaje sale con la línea de origen, como en la vida real)
  await page.goto(`${origin}/sillon-bkf/?utm_source=instagram&utm_medium=social&utm_content=r09`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));
  await shot('1-ficha.png');

  await page.$eval(ficha, (el) => el.scrollIntoView({ block: 'start' }));
  await choose('Acabado de la estructura', '[aria-label="Cromado"]');
  await choose('Color del cuero', '[aria-label="Natural"]');
  await new Promise((r) => setTimeout(r, 700));
  // La selección arriba de todo (sin la nota de precio de más arriba)
  await page.$eval(`${ficha} [aria-label="Acabado de la estructura"]`, (el) => el.scrollIntoView({ block: 'start' }));
  await page.evaluate(() => window.scrollBy(0, -110));
  await new Promise((r) => setTimeout(r, 300));
  await shot('2-elegir-color.png');

  await page.click(`${ficha} .bkf-actions .btn-main`);
  await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart') || '[]').length === 1);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click('.cart-icon-container');
  const drawer = '.cart-overlay[open]';
  await page.waitForSelector(drawer, { visible: true });
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.cart-sidebar')).transform === 'none');
  await page.type('#quote-zone', 'San Martín');
  await new Promise((r) => setTimeout(r, 300));
  await shot('3-presupuesto.png');

  await page.click(`${drawer} .btn-whatsapp-checkout`);
  const href = await page.evaluate(() => window.clickedWhatsApp);
  const text = new URL(href).searchParams.get('text');
  writeFileSync(join(out, '4-mensaje.txt'), text, 'utf8');
  console.log(text);
} finally {
  await browser.close();
  server.httpServer.close();
}
