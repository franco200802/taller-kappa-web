import { Outlet, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { Suspense, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { initGA, trackAiReferral, trackClicks, trackPageview } from '../lib/analytics';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import PageErrorBoundary from './PageErrorBoundary';
import Toast from './Toast';
import { GENERAL_MESSAGE, whatsappUrlFor } from '../data/contact';
import { priceQuestion, productByPath } from '../data/products';
import { siteNodes } from '../lib/schema';
import { rememberOrigin } from '../lib/origin';
import { useLang } from '../i18n/LangContext';

const productNameForPath = (pathname) => productByPath(pathname)?.name ?? null;

/**
 * Mensaje del WhatsApp flotante: en la página de un producto pide su precio; en
 * el resto, una consulta general. Siempre lleva la URL de la página.
 */
const floatWaUrl = (pathname) => {
  const product = productByPath(pathname);
  return whatsappUrlFor(product ? priceQuestion(product) : GENERAL_MESSAGE, pathname);
};

// Empresa + marca + sitio como un solo grafo enlazado por @id (ver lib/schema.js).
// Es constante: se calcula una vez al cargar el módulo.
const SITE_GRAPH = JSON.stringify({ '@context': 'https://schema.org', '@graph': siteNodes() });

/**
 * Esconde el WhatsApp flotante mientras hay un botón de acción a la vista
 * (hero, fichas, cierres, formulario) o el footer: en mobile el círculo
 * tapaba "Cotizar para empresas", el botón de enviar y los links del pie.
 * Va dentro del <Suspense>, después del <Outlet>, para que su efecto corra
 * cuando la página lazy ya montó. El estado arranca en false igual en el
 * prerender y en el cliente, así que la hidratación no cambia.
 */
const WA_HIDE_TARGETS = '.home-hero-actions, .page-hero-actions, .bkf-actions, .cta-btns, .project-actions, .form-submit, footer';
function FloatWaSentinel({ onChange }) {
  const { pathname } = useLocation();
  const { markReady } = useLang();
  // Este efecto corre recién cuando la página lazy terminó de hidratar: desde acá se puede traducir el DOM.
  useEffect(() => { markReady(); }, [markReady]);
  // GA4: el page_view sale cuando la página nueva ya montó (este componente está dentro del <Suspense>, después del
  // <Outlet>) y un cuadro después, cuando Helmet ya puso su <title>. En la primera carga, ese cuadro también le da
  // tiempo a Layout de correr initGA() (los efectos de los hijos corren antes que los del padre).
  useEffect(() => {
    let cancelled = false;
    const frame = requestAnimationFrame(() => setTimeout(() => { if (!cancelled) trackPageview(pathname); }, 0));
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }, [pathname]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      onChange(visible.size > 0);
    });
    document.querySelectorAll(WA_HIDE_TARGETS).forEach((el) => io.observe(el));
    return () => { io.disconnect(); onChange(false); };
  }, [pathname, onChange]);
  return null;
}

export default function Layout() {
  const { pathname } = useLocation();
  const [waHidden, setWaHidden] = useState(false);

  // Scroll al top en cada cambio de ruta (SPA no lo hace solo)
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // GA4: se inicializa una sola vez (no-op en desarrollo, en SSR y fuera del
  // dominio publicado). El pageview de cada ruta lo manda FloatWaSentinel, cuando
  // la página ya montó y tiene su título (ver trackPageview en lib/analytics.js).
  useEffect(() => { rememberOrigin(); initGA(); trackAiReferral(); trackClicks(productNameForPath); }, []);

  return (
    <div>
      <Helmet>
        <script type="application/ld+json">{SITE_GRAPH}</script>
      </Helmet>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <header>
        <Navbar />
      </header>
      <main id="contenido" tabIndex={-1}>
        {/* El Suspense de las páginas lazy vive acá y no en App.jsx: Layout
            se renderiza igual en el prerender y en el cliente, así los
            marcadores <!--$--> del HTML estático coinciden al hidratar.
            Con el boundary solo en el cliente, React descartaba todo el
            HTML prerenderizado (errores #418/#423) en cada página. */}
        <PageErrorBoundary path={pathname}>
          <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
            <Outlet />
            <FloatWaSentinel onChange={setWaHidden} />
          </Suspense>
        </PageErrorBoundary>
        {/* Dentro de <main>: los lectores de pantalla llegan a él navegando por zonas. */}
        <a href={floatWaUrl(pathname)} className={`float-wa${waHidden ? ' is-hidden' : ''}`} target="_blank" rel="noopener noreferrer" aria-label="Consultar por WhatsApp"
          data-cta="float_button">
          <Icon name="whatsapp" />
        </a>
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
    </div>
  );
}
