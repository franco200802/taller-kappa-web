/**
 * De dónde vino la persona que escribe por WhatsApp (Instagram, Google, Facebook, un asistente de IA…).
 *
 * GA4 ya sabe la fuente de cada sesión, pero el dueño atiende en WhatsApp y ahí no la ve: no puede saber si una
 * consulta llegó por un Reel, por Google o por el Perfil de Empresa. Este módulo guarda el origen de la primera
 * página de la sesión y agrega una línea corta al final del mensaje de WhatsApp («Llegué desde: Instagram (r03)»).
 * La persona la ve antes de enviar y la puede borrar. Con eso, la columna `canal` de
 * docs/growth/registro-consultas.csv se completa sin adivinar.
 *
 * Reglas:
 *  - Solo se lee `window`/`sessionStorage` en el navegador y después de hidratar (desde un effect o un clic): el HTML
 *    prerenderizado no cambia (CONTEXTO_PROYECTO.md §5, hidratación).
 *  - Los enlaces a wa.me no se reescriben en el render: se completa el href en el momento del clic (`trackClicks` en
 *    analytics.js llama a `withOrigin`). Visitas directas o sin dato no agregan nada.
 *  - No se guarda nada personal: solo la etiqueta del canal y, si hay, la campaña o pieza (utm_campaign/utm_content).
 */

const KEY = 'tk_origin';
const NOTE_PREFIX = 'Llegué desde: ';

const SOURCES = [
  [/(^|\.)instagram\.com$|^ig$|^instagram$/, 'Instagram'],
  [/(^|\.)facebook\.com$|^fb$|^facebook$/, 'Facebook'],
  [/(^|\.)tiktok\.com$|^tiktok$/, 'TikTok'],
  [/(^|\.)youtube\.com$|^youtube$/, 'YouTube'],
  [/^(chatgpt\.com|chat\.openai\.com|chatgpt)$/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$|^perplexity$/, 'Perplexity'],
  [/^gemini\.google\.com$|^gemini$/, 'Gemini'],
  [/^copilot\.microsoft\.com$|^copilot$/, 'Copilot'],
  [/^claude\.ai$|^claude$/, 'Claude'],
  [/(^|\.)google\.[a-z.]+$|^google$/, 'Google'],
  [/(^|\.)bing\.com$|^bing$/, 'Bing'],
  [/(^|\.)mercadolibre\.com\.ar$/, 'Mercado Libre'],
  [/^whatsapp$|(^|\.)whatsapp\.com$/, 'WhatsApp'],
];

const clean = (v) => (v || '').toString().trim().toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 40);

function labelFor(source) {
  const s = clean(source);
  if (!s) return null;
  const hit = SOURCES.find(([re]) => re.test(s));
  return hit ? hit[1] : s;
}

/**
 * Origen de una visita a partir de la URL de llegada y el referrer. Función pura (se prueba sin navegador).
 * @returns {{ label: string, detail?: string } | null} null si es directa, interna o sin datos.
 */
export function classifyOrigin({ search = '', referrer = '', host = '' } = {}) {
  const q = new URLSearchParams(search);
  const utmSource = q.get('utm_source');
  const detail = clean(q.get('utm_content') || q.get('utm_campaign')) || undefined;
  if (utmSource) {
    let label = labelFor(utmSource);
    if (label === 'Google' && clean(q.get('utm_campaign')) === 'perfil-empresa') label = 'Perfil de Google';
    if (label === 'Google' && /^(cpc|ppc|paid)$/.test(clean(q.get('utm_medium')))) label = 'Google Ads';
    return label ? { label, ...(detail && label !== 'Perfil de Google' ? { detail } : {}) } : null;
  }
  let refHost = '';
  try { refHost = new URL(referrer).hostname.toLowerCase(); } catch { /* sin referrer */ }
  if (!refHost || refHost === clean(host) || refHost.replace(/^www\./, '') === clean(host).replace(/^www\./, '')) return null;
  const label = labelFor(refHost);
  return label ? { label } : null;
}

/** Texto de la línea que se agrega al mensaje, o '' si no hay origen. */
export function originNote(origin) {
  if (!origin?.label) return '';
  return `${NOTE_PREFIX}${origin.label}${origin.detail ? ` (${origin.detail})` : ''}`;
}

/** Guarda el origen de la primera página de la sesión. Llamar una vez, en el navegador, al montar. */
export function rememberOrigin() {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem(KEY)) return; // primera página de la sesión manda
    const origin = classifyOrigin({ search: window.location.search, referrer: document.referrer, host: window.location.hostname });
    sessionStorage.setItem(KEY, JSON.stringify(origin ?? {}));
  } catch { /* modo privado o storage bloqueado: sin origen, el sitio sigue igual */ }
}

function storedOrigin() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}

/**
 * Agrega la línea de origen al texto de un enlace de wa.me (si hay origen y todavía no la tiene). Devuelve el mismo
 * enlace si no hay nada que agregar, si no es de WhatsApp o si abre el chat vacío (la persona va a pegar un mensaje).
 */
export function withOrigin(url, origin = (typeof window !== 'undefined' ? storedOrigin() : null)) {
  const note = originNote(origin);
  if (!note || !url?.startsWith('https://wa.me/')) return url;
  const [base, query = ''] = url.split('?');
  const params = new URLSearchParams(query);
  const text = params.get('text');
  if (!text || text.includes(NOTE_PREFIX)) return url;
  params.set('text', `${text}\n\n${note}`);
  return `${base}?${params.toString().replace(/\+/g, '%20')}`;
}
