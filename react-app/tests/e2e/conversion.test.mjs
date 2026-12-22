// Requiere npm run build. Usar CHROME_PATH si Chromium no está en la ruta habitual.
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import test from 'node:test';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

test('contacto y presupuesto en el build de producción', async (t) => {
  const executablePath = process.env.CHROME_PATH ?? [
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].find(existsSync);
  assert.ok(executablePath, 'Definí CHROME_PATH con la ruta a Chromium o Chrome');

  const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  t.after(() => new Promise((resolve, reject) =>
    server.httpServer.close((err) => err ? reject(err) : resolve())));
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
  const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  await page.evaluateOnNewDocument(() => {
    window.open = (url) => {
      if (url === '') {
        return { document: { write: (html) => { window.printedQuote = html; }, close() {} } };
      }
      window.attemptedWhatsApp = url;
      return null;
    };
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        async writeText(text) {
          if (window.denyClipboard) throw new Error('Portapapeles denegado');
          window.copiedQuote = text;
        },
      },
    });
    document.addEventListener('click', (event) => {
      const link = event.target.closest?.('a[href^="https://wa.me/"]');
      if (link) {
        event.preventDefault();
        window.clickedWhatsApp = link.href;
      }
    });
  });
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    if (request.url().startsWith(origin + '/')) request.continue();
    else request.abort();
  });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  const go = (path) => page.goto(origin + path, { waitUntil: 'networkidle0' });
  const messageIn = (href) => new URL(href).searchParams.get('text');
  const contactForm = '#contact-form';
  const drawer = '.cart-overlay[open]';
  const catalogModal = '.modal[open]';
  const ficha = '.bkf-product-section';
  const choose = (scope, group, option) => page.click(`${scope} [aria-label="${group}"] [role="radio"]${option}`);

  await t.test('el contacto conserva los campos si se bloquea WhatsApp y ofrece un enlace equivalente', async () => {
    await go('/contacto/');
    await page.type('#contact-name', 'Ana Prueba');
    await page.select('#contact-interest', 'Base de Mesa');
    await page.type('#contact-zone', 'San Martín');
    await page.type('#contact-message', '¿Pueden cotizar 2 bases?');
    await page.click(`${contactForm} button[type="submit"]`);
    const retry = `${contactForm} [data-cta="contacto_form_enlace"]`;
    await page.waitForSelector(retry, { visible: true });
    const href = await page.$eval(retry, (link) => link.href);
    assert.equal(href, await page.evaluate(() => window.attemptedWhatsApp));
    assert.equal(messageIn(href), 'Hola, soy Ana Prueba.\nMe interesa: Base de Mesa\nZona de entrega: San Martín\n\n¿Pueden cotizar 2 bases?\n\nhttps://tallerkappa.com.ar/contacto/');
    assert.equal(await page.$eval('#contact-name', (input) => input.value), 'Ana Prueba');
    assert.equal(await page.$eval('#contact-interest', (input) => input.value), 'Base de Mesa');
    assert.equal(await page.$eval('#contact-zone', (input) => input.value), 'San Martín');
    assert.equal(await page.$eval('#contact-message', (input) => input.value), '¿Pueden cotizar 2 bases?');
    assert.doesNotMatch(await page.$eval('body', (body) => body.innerText), /Se abrió WhatsApp/);
    await page.click(retry);
    assert.equal(await page.evaluate(() => window.clickedWhatsApp), href);
    await page.type('#contact-message', ' Gracias.');
    await page.waitForSelector(retry, { hidden: true });
  });

  await t.test('la Base Flat se agrega por acabado y cada variante conserva su renglón al recargar', async () => {
    await page.evaluate(() => sessionStorage.clear());
    await go('/catalogo/');
    assert.equal(await page.$eval('.cart-icon-container', (button) => button.getAttribute('aria-label')), 'Abrir presupuesto');
    await page.click('[aria-label="Vista rápida en 3D: Base de Mesa Flat"]');
    const catalogAdd = `${catalogModal} .modal-info > .btn-main`;
    await page.waitForSelector(catalogAdd, { visible: true });
    await choose(catalogModal, 'Acabado de la estructura', '[aria-label="Verde Oliva"]');
    await page.click(catalogAdd);
    await page.waitForSelector(catalogModal, { hidden: true });
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart')).length === 1);

    await go('/catalogo/base-de-mesa-flat/');
    const fichaAdd = `${ficha} .bkf-actions button`;
    await page.click(fichaAdd);
    await page.click(fichaAdd);
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart'))[1]?.qty === 2);
    await choose(ficha, 'Acabado de la estructura', '[aria-label="Cromado"]');
    // El modelo 3D de la base es ilustrativo: ni la leyenda ni las cotas publican medidas.
    assert.match(await page.$eval(`${ficha} figcaption`, (caption) => caption.textContent), /Modelo 3D ilustrativo/);
    await page.click(fichaAdd);
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart')).length === 3);
    await page.reload({ waitUntil: 'networkidle0' });
    await page.click('.cart-icon-container');
    await page.waitForSelector(drawer, { visible: true });
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.cart-sidebar')).transform === 'none');
    assert.equal((await page.$$(`${drawer} .cart-item`)).length, 3);
    await page.type('#quote-zone', 'San Martín');
    const checkout = `${drawer} .btn-whatsapp-checkout`;
    const whatsappMessage = messageIn(await page.$eval(checkout, (link) => link.href));
    assert.match(whatsappMessage, /1 unidad - Acabado: Verde Oliva · Altura y tapa a definir/);
    assert.match(whatsappMessage, /2 unidades - Acabado: Negro Mate · Altura y tapa a definir/);
    assert.match(whatsappMessage, /1 unidad - Acabado: Cromado · Altura y tapa a definir/);
    assert.match(whatsappMessage, /Zona de entrega: San Martín/);

    const copy = `${drawer} .cart-secondary-actions button:first-child`;
    await page.click(copy);
    await page.waitForFunction(() => window.copiedQuote);
    assert.equal(await page.evaluate(() => window.copiedQuote), whatsappMessage);
    await page.evaluate(() => { window.denyClipboard = true; });
    await page.click(copy);
    await page.waitForSelector('#quote-message', { visible: true });
    assert.equal(await page.$eval('#quote-message', (field) => field.value), whatsappMessage);
    assert.equal(await page.$eval('#quote-message', (field) => field.selectionEnd - field.selectionStart), whatsappMessage.length);
    assert.equal(messageIn(await page.$eval('[data-cta="presupuesto_chat"]', (link) => link.href)), null);
    await page.click(checkout);
    assert.equal(messageIn(await page.evaluate(() => window.clickedWhatsApp)), whatsappMessage);
    assert.equal((await page.$$(`${drawer} .cart-item`)).length, 3);
    await page.click(`${drawer} .cart-secondary-actions button:last-child`);
    const pdf = await page.evaluate(() => window.printedQuote);
    assert.match(pdf, /Verde Oliva · Altura y tapa a definir/);
    assert.match(pdf, /Negro Mate · Altura y tapa a definir/);
    const layout = await page.$eval(drawer, (dialog) =>
      [dialog, ...dialog.querySelectorAll('.cart-sidebar, .cart-items, #cart-footer, .cart-secondary-actions')]
        .map((element) => ({ element: element.id || element.className, width: element.clientWidth, content: element.scrollWidth })));
    for (const { element, width, content } of layout) {
      assert.ok(content <= width, `${element}: ${content}px de contenido en ${width}px disponibles`);
    }
    await page.setViewport({ width: 320, height: 568, isMobile: true, hasTouch: true });
    await page.click(copy);
    await page.waitForFunction(() => {
      const field = document.querySelector('#quote-message');
      const header = document.querySelector('.cart-header').getBoundingClientRect();
      const bounds = field.getBoundingClientRect();
      return document.activeElement === field && bounds.top >= header.bottom && bounds.bottom <= innerHeight;
    });
    await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  });

  await t.test('el showroom 3D agrega el acabado elegido', async () => {
    await page.evaluate(() => sessionStorage.clear());
    await go('/catalogo/base-de-mesa-flat/');
    const showroom = 'section[aria-labelledby="base-3d"]';
    await choose(showroom, 'Acabado de la estructura', '[aria-label="Rojo Kappa"]');
    await page.click(`${showroom} .bkf-stage-actions .btn-main`);
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart') || '[]')
      .some((line) => line.color === 'Rojo Kappa'));
  });

  await t.test('la cantidad se escribe a mano y llega al mensaje', async () => {
    await page.evaluate(() => sessionStorage.clear());
    await go('/catalogo/');
    await page.click('.product-card[data-item="Banco BKF"] .btn-add-cart');
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart') || '[]').length === 1);
    await page.click('.cart-icon-container');
    const qty = `${drawer} .qty-value`;
    await page.waitForSelector(qty, { visible: true });
    const qtySaved = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('kappa-cart'))[0].qty);
    const write = async (text) => {
      await page.focus(qty);
      await page.$eval(qty, (input) => input.select());
      await page.keyboard.press('Backspace');
      if (text) await page.keyboard.type(text);
      await page.keyboard.press('Tab');
    };
    await write('40');
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart'))[0].qty === 40);
    assert.match(messageIn(await page.$eval(`${drawer} .btn-whatsapp-checkout`, (link) => link.href)), /Banco BKF - 40 unidades[\s\S]*Total: 40 unidades/);
    await write(''); // vacío: vuelve la cantidad que había
    assert.equal(await page.$eval(qty, (input) => input.value), '40');
    assert.equal(await qtySaved(), 40);
    await page.keyboard.press('Escape');
    await page.waitForSelector(drawer, { hidden: true });
  });

  await t.test('un presupuesto guardado con otra forma no rompe la página', async () => {
    for (const saved of ['no es json', '{}', '[null,{"product":null},{"product":{"slug":"banco-bkf"},"qty":2}]']) {
      await page.evaluate((value) => sessionStorage.setItem('kappa-cart', value), saved);
      await go('/catalogo/');
      assert.ok(await page.$('h1'), saved);
      await page.click('.cart-icon-container');
      await page.waitForSelector(drawer, { visible: true });
      assert.equal((await page.$$(`${drawer} .cart-item`)).length, 0, saved);
      await page.keyboard.press('Escape');
      await page.waitForSelector(drawer, { hidden: true });
    }
    await page.evaluate(() => sessionStorage.clear());
  });

  await t.test('si falta el archivo de una página (sitio recién actualizado), se recarga una vez; si sigue faltando, queda el aviso', async () => {
    const chunk = readdirSync(new URL('../../dist/assets/', import.meta.url)).find((f) => /^Contacto-.*\.js$/.test(f));
    assert.ok(chunk, 'no se encontró el archivo de /contacto/');
    // Pestaña aparte: los errores de descarga de esta prueba son a propósito.
    const visitor = await browser.newPage();
    let failures = 1;
    let asked = 0;
    await visitor.setCacheEnabled(false);
    await visitor.setRequestInterception(true);
    visitor.on('request', (request) => {
      if (!request.url().startsWith(origin + '/')) return request.abort();
      if (!request.url().endsWith(chunk)) return request.continue();
      asked += 1;
      return asked <= failures ? request.respond({ status: 404, body: '' }) : request.continue();
    });
    const toContact = async () => {
      await visitor.goto(`${origin}/`, { waitUntil: 'load' });
      await visitor.waitForFunction(() => document.querySelector('.cart-icon-container'));
      asked = 0;
      await visitor.$eval('footer a[href="/contacto/"]', (link) => link.click());
    };
    await toContact();
    await visitor.waitForSelector('#contact-form', { timeout: 15000 });
    assert.equal(new URL(visitor.url()).pathname, '/contacto/');
    // El formulario ya está en el HTML prerenderizado: se espera a que el archivo se vuelva a pedir.
    for (let i = 0; i < 50 && asked < 2; i += 1) await new Promise((resolve) => setTimeout(resolve, 100));
    assert.equal(asked, 2, 'el archivo se pide de nuevo una sola vez, después de recargar');
    // React tomó la página: el campo responde y su valor queda.
    await visitor.type('#contact-name', 'Ana');
    assert.equal(await visitor.$eval('#contact-name', (input) => input.value), 'Ana');

    await visitor.evaluate(() => sessionStorage.clear());
    failures = Infinity;
    await toContact();
    // Al recargar queda la página prerenderizada: se lee y sus enlaces a WhatsApp andan.
    await visitor.waitForFunction(() => location.pathname === '/contacto/' && document.readyState === 'complete' && document.querySelector('h1'), { timeout: 15000 });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    assert.match(await visitor.$eval('h1', (h1) => h1.textContent), /Contacto|Contact/i);
    assert.ok((await visitor.$$('main a[href^="https://wa.me/"]')).length > 0);
    await visitor.close();
  });

  await t.test('la tarjeta del catálogo agrega el sillón con acabado y cuero, y el aviso abre el presupuesto', async () => {
    await page.evaluate(() => sessionStorage.clear());
    await go('/catalogo/');
    await page.click('.product-card[data-item="Sillón BKF Premium"] .btn-add-cart');
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart') || '[]')
      .some((line) => line.color === 'Negro Mate, cuero marrón'));
    const action = '#toast.show .toast-action';
    await page.waitForSelector(action, { visible: true });
    await page.click(action);
    await page.waitForSelector(drawer, { visible: true });
    await page.type('#quote-comment', 'Necesito 2, uno de 80 cm de ancho');
    const message = messageIn(await page.$eval(`${drawer} .btn-whatsapp-checkout`, (link) => link.href));
    assert.match(message, /1\. Sillón BKF Premium - 1 unidad - Acabado: Negro Mate, cuero marrón/);
    assert.match(message, /Comentarios o medidas: Necesito 2, uno de 80 cm de ancho/);
    await page.click(`${drawer} .cart-secondary-actions button:last-child`);
    const pdf = await page.evaluate(() => window.printedQuote);
    assert.match(pdf, /Negro Mate, cuero marrón/);
    assert.match(pdf, /Necesito 2, uno de 80 cm de ancho/);
    await page.keyboard.press('Escape');
    await page.waitForSelector(drawer, { hidden: true });
  });

  await t.test('la grilla de combinaciones muestra el render elegido y lo agrega tal cual', async () => {
    await page.evaluate(() => sessionStorage.clear());
    await go('/sillon-bkf/');
    const tile = '.variant-wall .variant-tile[aria-label="Verde Oliva, cuero negro"]';
    await page.$eval(tile, (el) => el.scrollIntoView({ block: 'center' }));
    await page.click(tile);
    await page.waitForFunction(() => /Render 3D: Verde Oliva, cuero negro/.test(document.querySelector('.bkf-product-section figcaption')?.textContent ?? ''));
    assert.equal(await page.$eval(tile, (el) => el.getAttribute('aria-pressed')), 'true');
    // El WhatsApp de la ficha nombra la combinación elegida y deja los datos para cotizar.
    assert.match(messageIn(await page.$eval(`${ficha} .bkf-actions a`, (link) => link.href)), /precio del Sillón BKF Premium \(Verde Oliva, cuero negro\)\.\nCantidad: \nZona de entrega: /);
    await page.$eval(`${ficha} .bkf-actions button`, (el) => el.scrollIntoView({ block: 'center' }));
    await page.click(`${ficha} .bkf-actions button`);
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart') || '[]')
      .some((line) => line.color === 'Verde Oliva, cuero negro'));
  });

  await t.test('en la ficha el botón está a mano: barra fija en el celular y caja de compra en escritorio', async () => {
    await page.evaluate(() => sessionStorage.clear());
    await go('/sillon-bkf/');
    const bar = '.buy-bar.is-visible';
    await page.waitForSelector(bar, { visible: true });
    assert.ok(await page.$eval(bar, (el) => el.getBoundingClientRect().bottom <= innerHeight));
    await choose(ficha, 'Color del cuero', '[aria-label="Negro"]');
    await page.evaluate(() => window.scrollTo(0, 0));
    // La barra vuelve a entrar deslizándose (transform .4s): se hace clic cuando terminó de llegar, no a mitad de camino.
    await page.waitForFunction((sel) => {
      const el = document.querySelector(sel);
      return el && el.getAnimations().length === 0 && el.getBoundingClientRect().bottom <= innerHeight;
    }, {}, bar);
    await page.click(`${bar} button`);
    await page.waitForFunction(() => JSON.parse(sessionStorage.getItem('kappa-cart') || '[]')
      .some((line) => line.color === 'Negro Mate, cuero negro'));

    await page.setViewport({ width: 1440, height: 900 });
    await go('/sillon-bkf/');
    const bottom = await page.$eval(`${ficha} .bkf-actions button`, (button) => button.getBoundingClientRect().bottom);
    assert.ok(bottom <= 900, `"Agregar al presupuesto" termina en y = ${bottom}, fuera de la primera pantalla`);
    await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  });

  await t.test('la ficha del sillón deja cotizar solo la estructura', async () => {
    await go('/sillon-bkf/');
    const message = messageIn(await page.$eval('[data-cta="sillon-bkf_estructura"] a', (link) => link.href));
    assert.match(message, /^Hola, quiero cotizar solo la estructura del sillón BKF, sin el cuero\.\n\nCantidad: \nAcabado o color: \nZona de entrega: \nhttps:/);
    assert.match(await page.$eval('body', (body) => body.textContent), /¿Venden la estructura del sillón BKF sola, sin el cuero\?/);
  });

  await t.test('mobiliario comercial ofrece la cotización arriba, con los datos para cotizar escritos', async () => {
    await go('/mobiliario-comercial/');
    const cta = '[data-cta="mc_hero"] a[href^="https://wa.me/"]';
    const top = await page.$eval(cta, (link) => link.getBoundingClientRect().top);
    assert.ok(top < 740, `el botón empieza en y = ${top}`);
    assert.match(messageIn(await page.$eval(cta, (link) => link.href)), /Rubro del local: \nProductos y cantidades: /);
    assert.match(messageIn(await page.$eval(cta, (link) => link.href)), /https:\/\/tallerkappa\.com\.ar\/mobiliario-comercial\/$/);

    // Cotizador: sin datos lleva la plantilla; con datos, el pedido escrito.
    const quote = '[data-cta="mc_cotizador"] a[href^="https://wa.me/"]';
    assert.match(messageIn(await page.$eval(quote, (link) => link.href)), /Productos y cantidades: /);
    await page.type('#b2b-base-de-mesa-flat', '12');
    await page.type('#b2b-banco-bkf', '1');
    await page.select('#b2b-sector', 'Bar, café o restaurante');
    await page.type('#b2b-zone', 'Villa Ballester');
    assert.equal(messageIn(await page.$eval(quote, (link) => link.href)),
      'Hola, quiero cotizar mobiliario para mi local.\n\n- Base de Mesa Flat: 12 unidades\n- Banco BKF: 1 unidad\n\nRubro del local: Bar, café o restaurante\nZona de entrega: Villa Ballester\nhttps://tallerkappa.com.ar/mobiliario-comercial/');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'la página desborda a 360 px');

    // Mueblerías, fabricantes y estudios: su propio mensaje, con la URL de la página para saber de dónde vino.
    const structures = '[data-cta="mc_estructuras"] a[href^="https://wa.me/"]';
    const message = messageIn(await page.$eval(structures, (link) => link.href));
    assert.match(message, /^Hola, quiero cotizar estructuras de hierro por encargo\./);
    assert.match(message, /Medidas o plano: \nCantidad: /);
    assert.match(message, /https:\/\/tallerkappa\.com\.ar\/mobiliario-comercial\/$/);
  });

  await t.test('la base de mesa se cotiza por cantidad desde la ficha y la categoría pide bases, no mesas', async () => {
    await go('/catalogo/base-de-mesa-flat/');
    const block = '[data-cta="ficha_empresas"]';
    const message = messageIn(await page.$eval(`${block} a[href^="https://wa.me/"]`, (link) => link.href));
    assert.match(message, /^Hola, quiero cotizar bases de mesa Flat para un local\./);
    assert.match(message, /Cantidad: \nAltura que necesito: \nMedida y peso de la tapa: /);
    assert.match(message, /https:\/\/tallerkappa\.com\.ar\/catalogo\/base-de-mesa-flat\/$/);
    assert.match(await page.$eval(block, (el) => el.closest('section').innerText), /YPF Full/);
    // Con esos botones a la vista, la barra fija de compra se esconde (no se superponen en el celular).
    await page.$eval(block, (el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForSelector('.buy-bar:not(.is-visible)');

    await go('/catalogo/mesas/');
    const categoryLink = await page.$$eval('a[href^="https://wa.me/"]', (links) => links.map((link) => link.href)
      .find((href) => href.includes('consultar%20precios')));
    assert.match(messageIn(categoryLink), /^Hola, quiero consultar precios de bases de mesa\./);
  });

  await t.test('proyectos ofrece cotizar arriba y en cada caso, con el cliente en el mensaje', async () => {
    await go('/proyectos/');
    const hero = '[data-cta="proyectos_hero"] a[href^="https://wa.me/"]';
    const top = await page.$eval(hero, (link) => link.getBoundingClientRect().top);
    assert.ok(top < 740, `el botón empieza en y = ${top}`);
    assert.match(messageIn(await page.$eval(hero, (link) => link.href)), /Rubro del local: [\s\S]*https:\/\/tallerkappa\.com\.ar\/proyectos\/$/);
    const ypf = messageIn(await page.$eval('[data-cta="proyecto_ypf-full"] a[href^="https://wa.me/"]', (link) => link.href));
    assert.match(ypf, /^Hola, vi en la web el trabajo para YPF Full y quiero cotizar algo similar para mi local\./);
    assert.match(ypf, /https:\/\/tallerkappa\.com\.ar\/proyectos\/$/);
    assert.equal(await page.$eval('[data-cta="proyecto_ypf-full"] a[href^="/"]', (link) => link.getAttribute('href')), '/catalogo/base-de-mesa-flat/');
    assert.equal((await page.$$('.project-actions a[href^="https://wa.me/"]')).length, 5);
  });

  assert.deepEqual(pageErrors, []);
});
