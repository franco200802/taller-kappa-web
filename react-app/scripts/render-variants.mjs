/**
 * Genera las imágenes de cada combinación de color de los productos con modelo 3D (data/variants.js) con el mismo
 * motor del visor (lib/product3d.js): mismo modelo a escala, misma cámara y mismos materiales. Salen en
 * public/images/variantes/ como WebP con fondo transparente, en los lados de VARIANT_SIZES.
 *
 * Se corre a mano cuando cambia un color (data/products.js) o el modelo:
 *   CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe" npm run render:variants
 *
 * Levanta el servidor de desarrollo de Vite en un puerto libre, abre scripts/render-variants.html en Chrome sin
 * ventana (WebGL por software, SwiftShader) y captura el visor de cada combinación.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'images', 'variantes');
const CHROME = process.env.CHROME_PATH;
if (!CHROME) {
  console.error('Definí CHROME_PATH con la ruta a Chrome o Chromium.');
  process.exit(1);
}

// px de CSS del visor en la página interna. El producto ocupa un recorte cuadrado de este cuadro y el lado final sale de
// deviceScaleFactor: con 720 el recorte del sillón mide unos 560 px y la imagen de 1080 se dibuja a 2x (el tope del visor).
const HOST_SIZE = 720;
const SETTLE_MS = 1200; // el visor dibuja en cada cuadro: con esto ya tiene los materiales y la sombra
const MARGIN = 1.2; // aire alrededor del contorno del producto y su sombra

await mkdir(outDir, { recursive: true });
const server = await createServer({ root, logLevel: 'error', server: { port: 0, strictPort: false } });
await server.listen();
const base = server.resolvedUrls.local[0];
// Con el módulo de Vite (los archivos de src/ importan sin extensión, como espera el bundler, no Node).
const { VARIANT_PRODUCTS, VARIANT_SIZES } = await server.ssrLoadModule('/src/data/variants.js');
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});

let total = 0;
try {
  const page = await browser.newPage();
  const open = async (dpr) => {
    await page.setViewport({ width: HOST_SIZE, height: HOST_SIZE, deviceScaleFactor: dpr });
    await page.goto(new URL('scripts/render-variants.html', base).href, { waitUntil: 'networkidle0' });
    await page.waitForFunction('window.ready === true');
  };
  const draw = async (slug, i) => {
    const stem = await page.evaluate((s, n) => window.renderVariant(s, n), slug, i);
    await new Promise((r) => setTimeout(r, SETTLE_MS));
    return stem;
  };
  for (const slug of VARIANT_PRODUCTS) {
    // Recorte del producto: se mide una vez (primera combinación) y vale para todas, así la escala es la misma en toda
    // la grilla. Cuadrado, centrado en el contorno y con un poco de aire.
    await open(1);
    await draw(slug, 0);
    const png = await page.screenshot({ type: 'png', omitBackground: true, encoding: 'base64' });
    const box = await page.evaluate((d) => window.alphaBox(d), `data:image/png;base64,${png}`);
    const side = Math.min(HOST_SIZE, Math.ceil(Math.max(box.x1 - box.x0, box.y1 - box.y0) * MARGIN));
    const clamp = (v) => Math.max(0, Math.min(HOST_SIZE - side, Math.round(v)));
    const clip = { x: clamp((box.x0 + box.x1 - side) / 2), y: clamp((box.y0 + box.y1 - side) / 2), width: side, height: side };
    console.log(`${slug}: recorte de ${side} px en (${clip.x}, ${clip.y})`);
    const count = await page.evaluate((s) => window.comboCount(s), slug);
    for (const size of VARIANT_SIZES) {
      await open(size / side);
      for (let i = 0; i < count; i++) {
        const stem = await draw(slug, i);
        const file = path.join(root, 'public', `${stem}-${size}.webp`);
        await page.screenshot({ path: file, type: 'webp', quality: 86, omitBackground: true, clip });
        total++;
        console.log(`  ${path.relative(root, file)}`);
      }
    }
  }
} finally {
  await browser.close();
  await server.close();
}
console.log(`${total} imágenes en ${path.relative(root, outDir)}`);
