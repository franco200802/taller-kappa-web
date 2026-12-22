import { useState } from 'react';
import Icon from './Icon';
import Picture from './Picture';
import { PRODUCTS } from '../data/products';
import { B2B_SECTORS, b2bQuoteMessage, whatsappUrlFor } from '../data/contact';

// La base primero: es lo que más piden los locales (docs/growth/estrategia-comercial.md §1).
const ITEMS = [...PRODUCTS].reverse();
const MAX_QTY = 9999;

/**
 * Cotizador para locales: cantidades, rubro y zona, y el mensaje de WhatsApp sale escrito. Antes la persona recibía una
 * plantilla vacía para completar a mano dentro del chat. Todo es opcional: sin datos, el enlace lleva la plantilla
 * (B2B_QUOTE_MESSAGE). No guarda nada ni manda los datos a GA4 (el clic lo mide trackClicks con `data-cta`).
 */
export default function B2BQuote({ path }) {
  const [qty, setQty] = useState({});
  const [custom, setCustom] = useState('');
  const [sector, setSector] = useState('');
  const [zone, setZone] = useState('');

  const setItem = (slug) => (e) => {
    const n = Math.min(MAX_QTY, Number(e.target.value.replace(/\D/g, '')));
    setQty({ ...qty, [slug]: n || undefined });
  };
  const message = b2bQuoteMessage({
    items: ITEMS.filter((p) => qty[p.slug]).map((p) => ({ name: p.name, qty: qty[p.slug] })),
    custom, sector, zone,
  });

  return (
    <section className="b2b-quote section-padding" aria-labelledby="cotizador">
      <h2 className="section-title" id="cotizador">Armá tu cotización</h2>
      <p className="section-subtitle">Poné las cantidades y te abrimos WhatsApp con el pedido escrito. Completá solo lo que sepas.</p>
      <ul className="b2b-items" role="list">
        {ITEMS.map((p) => (
          <li key={p.slug} className={`b2b-item${qty[p.slug] ? ' is-on' : ''}`}>
            <Picture src={p.image} alt="" width={p.imageWidth} height={p.imageHeight} loading="lazy" sizes="(max-width: 760px) 88px, 360px" />
            <div className="b2b-item-text">
              <h3>{p.name}</h3>
              <p>{p.specs[0]}</p>
            </div>
            <div className="form-group b2b-item-qty">
              <label htmlFor={`b2b-${p.slug}`}>Cantidad</label>
              <input id={`b2b-${p.slug}`} aria-label={`Cantidad: ${p.name}`} inputMode="numeric" autoComplete="off" placeholder="0" value={qty[p.slug] ?? ''} onChange={setItem(p.slug)} />
            </div>
          </li>
        ))}
      </ul>
      <div className="b2b-fields">
        <div className="form-group">
          <label htmlFor="b2b-custom">¿Algo a medida?</label>
          <input id="b2b-custom" maxLength={200} placeholder="Ej.: percheros, medidas o color" value={custom} onChange={(e) => setCustom(e.target.value)} />
        </div>
        <div className="form-group">
          <label htmlFor="b2b-sector">Rubro del local</label>
          <select id="b2b-sector" value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">Elegí una opción…</option>
            {B2B_SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="b2b-zone">Zona de entrega</label>
          <input id="b2b-zone" autoComplete="address-level2" maxLength={80} placeholder="Barrio o localidad" value={zone} onChange={(e) => setZone(e.target.value)} />
        </div>
      </div>
      <div className="cta-btns" data-cta="mc_cotizador">
        <a href={whatsappUrlFor(message, path)} target="_blank" rel="noopener noreferrer" className="btn-main btn-wa">
          <Icon name="whatsapp" /> Enviar pedido por WhatsApp
        </a>
      </div>
    </section>
  );
}
