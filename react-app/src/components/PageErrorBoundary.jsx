import { Component } from 'react';
import Icon from './Icon';
import { GENERAL_MESSAGE, whatsappUrlFor } from '../data/contact';
import { trackEvent } from '../lib/analytics';

/**
 * Si una página no se puede mostrar (no bajó su archivo o falló al dibujarse), el menú y el pie siguen y acá aparece una
 * salida para recargar o escribir. Sin esto, React desmonta el sitio entero y queda la pantalla en blanco.
 * `path` es la ruta actual: al ir a otra página, el error se limpia (no se usa `key`, que volvería a mostrar el fallback
 * del Suspense en cada navegación).
 */
export default class PageErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    trackEvent('page_error', { page_path: window.location.pathname, reason: String(error?.message ?? error).slice(0, 100) });
  }

  componentDidUpdate(previous) {
    if (this.state.failed && previous.path !== this.props.path) this.setState({ failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="section-padding" style={{ minHeight: '60vh' }}>
        <h1>No pudimos cargar esta página</h1>
        <p className="section-subtitle">Revisá la conexión y probá de nuevo. Si sigue igual, escribinos por WhatsApp.</p>
        <div className="cta-btns" style={{ marginTop: 24 }}>
          <button type="button" className="btn-main" onClick={() => window.location.reload()}>Volver a cargar</button>
          <a href={whatsappUrlFor(GENERAL_MESSAGE, window.location.pathname)} target="_blank" rel="noopener noreferrer" className="btn-outline" data-cta="error_pagina">
            <Icon name="whatsapp" /> Escribir por WhatsApp
          </a>
        </div>
      </section>
    );
  }
}
