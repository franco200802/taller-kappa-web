/**
 * Datos de contacto del negocio — fuente única.
 * Antes el número de WhatsApp estaba copiado en ~15 lugares; si cambia,
 * se cambia acá y listo.
 *
 * Los imports llevan extensión .js porque scripts/prerender.js carga este
 * archivo (vía business.js) directo con Node.
 */
import { absoluteUrl } from '../lib/site.js';

export const WHATSAPP_NUMBER = '541161242498';
export const WHATSAPP_DISPLAY = '11 6124-2498';
export const CONTACT_EMAIL = 'ing.franciscomarotta@gmail.com';

/**
 * Link de WhatsApp; `text` es opcional y se codifica acá (no pre-codificar). En las páginas usar siempre
 * `whatsappUrlFor`, que agrega de dónde salió la consulta. Sin texto, solo el chat donde la persona pega un mensaje ya
 * copiado (CartDrawer): lo controla tests/e2e/conversion.test.mjs.
 */
export function whatsappUrl(text) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Para quién es el presupuesto: la clave se guarda en el navegador, el texto va en el mensaje de WhatsApp. */
export const QUOTE_KINDS = { particular: 'Particular', empresa: 'Local o empresa' };

/**
 * Primer mensaje de una consulta de empresa o local. Deja escritos los datos que el taller
 * necesita para cotizar sin repreguntar (los mismos que pide /mobiliario-comercial/ en
 * "Cómo pedir"): la persona completa lo que sabe y envía.
 */
export const B2B_QUOTE_MESSAGE = [
  'Hola, soy de una empresa y necesito cotización de mobiliario comercial.',
  '',
  'Rubro del local: ',
  'Productos y cantidades: ',
  'Medidas o color (si es a medida): ',
  'Zona de entrega: ',
].join('\n');

/** Rubros del cotizador de /mobiliario-comercial/ (los mismos que detalla "Para qué tipo de negocio"). */
export const B2B_SECTORS = ['Bar, café o restaurante', 'Franquicia', 'Estación de servicio', 'Comercio o indumentaria', 'Hotel u oficina', 'Otro'];

/**
 * Mensaje del cotizador para locales (B2BQuote.jsx). Lo que la persona no completó queda como renglón vacío solo si
 * hace falta para cotizar (rubro y zona). Sin ningún dato, la plantilla de siempre.
 */
export function b2bQuoteMessage({ items = [], custom = '', sector = '', zone = '' } = {}) {
  const extra = custom.trim();
  if (!items.length && !extra && !sector && !zone.trim()) return B2B_QUOTE_MESSAGE;
  const lines = items.map(({ name, qty }) => `- ${name}: ${qty} ${qty === 1 ? 'unidad' : 'unidades'}`);
  if (extra) lines.push(`- A medida: ${extra}`);
  return [
    'Hola, quiero cotizar mobiliario para mi local.',
    '',
    ...(lines.length ? lines : ['Productos y cantidades: ']),
    '',
    `Rubro del local: ${sector}`,
    `Zona de entrega: ${zone.trim()}`,
  ].join('\n');
}

/**
 * Primer mensaje para pedir estructuras de hierro por encargo (mueblerías, fabricantes de muebles, estudios de
 * arquitectura e interioristas). Pide lo mismo que la sección de /mobiliario-comercial/: la pieza, las medidas o el
 * plano, la cantidad, el acabado y la zona.
 */
export const STRUCTURES_QUOTE_MESSAGE = [
  'Hola, quiero cotizar estructuras de hierro por encargo.',
  '',
  'Qué pieza es (silla, mesa, base u otra): ',
  'Medidas o plano: ',
  'Cantidad: ',
  'Acabado o color: ',
  'Zona de entrega: ',
].join('\n');

/** Consulta general: el primer mensaje de los enlaces que no son de un producto. */
export const GENERAL_MESSAGE = 'Hola, quiero hacer una consulta.';

/** Pedido de presupuesto sin un producto elegido (home y /nosotros/). */
export const QUOTE_MESSAGE = [
  'Hola, quiero pedir un presupuesto.',
  '',
  'Qué necesito: ',
  'Cantidad: ',
  'Zona de entrega: ',
].join('\n');

/** Costo de envío (/envios/): lo que el taller necesita para calcularlo sin repreguntar. */
export const SHIPPING_QUOTE_MESSAGE = [
  'Hola, quiero saber el costo de envío.',
  '',
  'Producto y cantidad: ',
  'Barrio o localidad: ',
].join('\n');

/** Pedido de la estructura del sillón BKF sin la funda de cuero (ficha del sillón). */
export const FRAME_ONLY_MESSAGE = [
  'Hola, quiero cotizar solo la estructura del sillón BKF, sin el cuero.',
  '',
  'Cantidad: ',
  'Acabado o color: ',
  'Zona de entrega: ',
].join('\n');

/**
 * Primer mensaje desde un caso de /proyectos/: dice qué trabajo vio la persona (el taller sabe qué le interesa) y
 * deja escritos los mismos datos que el mensaje de empresas.
 */
export function projectQuoteMessage(brand) {
  return [
    `Hola, vi en la web el trabajo para ${brand} y quiero cotizar algo similar para mi local.`,
    '',
    'Rubro del local: ',
    'Qué necesito y cantidades: ',
    'Zona de entrega: ',
  ].join('\n');
}

/**
 * Link de WhatsApp cuyo mensaje termina con la URL de la página. El taller ve
 * qué producto o página estaba mirando la persona (WhatsApp muestra la vista
 * previa con la foto) y puede contar qué páginas traen consultas.
 */
export function whatsappUrlFor(text, path) {
  return whatsappUrl(`${text}\n${absoluteUrl(path)}`);
}
