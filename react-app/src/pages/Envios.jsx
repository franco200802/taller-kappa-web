import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import { SHIPPING_QUOTE_MESSAGE, whatsappUrlFor } from '../data/contact';
import { BUSINESS, addressLine } from '../data/business';

const ZONES = [
  { icon: 'fa-motorcycle', title: 'San Martín y alrededores', desc: 'Entregamos en Villa Chacabuco, San Martín, Tres de Febrero, Caseros, Santos Lugares, Hurlingham y Ciudadela.', badge: 'Costo según zona' },
  { icon: 'fa-van-shuttle', title: 'Capital Federal (CABA)', desc: 'Entregamos en Devoto, Belgrano, Palermo, Caballito, Villa Urquiza, Recoleta, San Telmo, Núñez, Colegiales y otros barrios.', badge: 'Costo según zona' },
  { icon: 'fa-truck', title: 'Zona Norte', desc: 'Vicente López, Olivos, San Isidro, Martínez, Tigre, San Fernando, Pilar, Escobar y Don Torcuato.', badge: 'Costo según zona' },
  { icon: 'fa-truck', title: 'Zona Oeste', desc: 'Morón, Ituzaingó, Merlo, Moreno, Paso del Rey, Haedo, Ramos Mejía y La Matanza.', badge: 'Costo según zona' },
  { icon: 'fa-truck', title: 'Zona Sur', desc: 'Avellaneda, Lanús, Quilmes, Lomas de Zamora, Adrogué, Banfield, Temperley y Ezeiza.', badge: 'Costo según zona' },
  { icon: 'fa-plane', title: 'Interior del país', desc: 'Enviamos a todo el país. Decinos tu localidad y te pasamos el costo y cómo llega el pedido.', badge: 'Costo según zona', featured: true },
];

const INFO = [
  { icon: 'fa-store', title: 'Retiro en el taller', desc: `Retiro presencial, con coordinación previa por WhatsApp o teléfono: ${addressLine()}. ${BUSINESS.hours.label.charAt(0).toUpperCase()}${BUSINESS.hours.label.slice(1)}.` },
  { icon: 'fa-clock', title: 'Plazo de entrega', desc: BUSINESS.deliveryNote },
  { icon: 'fa-hand-holding-usd', title: 'Costo de envío', desc: 'Se cotiza según la zona de entrega. Escribinos por WhatsApp con tu barrio o localidad y te pasamos el costo.' },
];

export default function Envios() {
  return (
    <>
      <Seo
        title="Envíos de Muebles de Hierro: Zonas de Entrega y Retiro | Taller Kappa"
        description="Zonas de entrega de Taller Kappa: San Martín, CABA, GBA e interior del país. El costo se cotiza según la zona. También podés retirar en el taller."
        path="/envios"
        breadcrumb={[{ name: 'Inicio', path: '/' }, { name: 'Envíos', path: '/envios' }]}
      />
      <PageHero
        title="Envíos de muebles de hierro en Buenos Aires"
        lead="Entregamos en San Martín y alrededores, Capital Federal, Gran Buenos Aires y el interior del país. El costo se cotiza según la zona y el plazo de entrega depende de la disponibilidad de stock: consultanos por WhatsApp. También podés retirar en el taller, con coordinación previa."
        current="Envíos"
      />

      <section className="shipping-section section-padding section-fade">
        <h2 className="section-title">Zonas de entrega</h2>
        <p className="section-subtitle">Enviamos a tu zona o podés retirar en nuestro taller, con coordinación previa.</p>

        <div className="shipping-grid">
          {ZONES.map((z) => (
            <div className={`shipping-card ${z.featured ? 'featured' : ''}`} key={z.title}>
              <div className="shipping-icon"><Icon name={z.icon} /></div>
              <h3>{z.title}</h3>
              <p>{z.desc}</p>
              <span className="shipping-badge">{z.badge}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="shipping-info section-fade">
        <div className="info-grid">
          {INFO.map((i) => (
            <div className="info-card" key={i.title}>
              <h3>{i.title}</h3>
              <p>{i.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿Querés saber el costo de envío a tu zona?</h2>
          <p>Escribinos por WhatsApp con tu barrio o localidad y te pasamos el costo.</p>
          <div className="cta-btns">
            <a href={whatsappUrlFor(SHIPPING_QUOTE_MESSAGE, '/envios')}
              target="_blank" rel="noopener noreferrer" className="btn-main">
              <Icon name="whatsapp" /> Consultar envío
            </a>
            <Link to="/catalogo/" className="btn-outline">
              <Icon name="th-large" /> Ver catálogo
            </Link>
          </div>
          <p className="cta-links">
            Conocé también los <Link to="/garantia/">cuidados de los muebles</Link>,
            el <Link to="/sillon-bkf/">sillón BKF</Link> o el <Link to="/mobiliario-comercial/">mobiliario comercial a medida</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
