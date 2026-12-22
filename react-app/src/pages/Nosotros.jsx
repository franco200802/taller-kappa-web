import { useState } from 'react';
import Icon from '../components/Icon';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Picture from '../components/Picture';
import Modal from '../components/Modal';
import { PRODUCTS, productHref } from '../data/products';
import { BUSINESS, addressLine } from '../data/business';
import { CONTACT_EMAIL, GENERAL_MESSAGE, QUOTE_MESSAGE, whatsappUrlFor } from '../data/contact';
import { ORG_ID } from '../lib/schema';
import ClientsStrip from '../components/ClientsStrip';
import Testimonials from '../components/Testimonials';

const WHY = [
  { title: 'Directo de fábrica', desc: 'Sin intermediarios: comprás al productor, con cotización directa por WhatsApp.' },
  { title: 'Colores a elección', desc: 'Estructura en negro mate, blanco crema, cromado o colores a pedido, y cuero negro, marrón o natural.' },
  { title: 'Trabajos por encargo', desc: 'Hacemos estructuras de hierro para muebles con tu plano, un boceto o una foto con las medidas.' },
  { title: 'Envíos a todo el país', desc: 'Entregamos en Capital Federal y GBA, y enviamos al interior. El costo se cotiza según la zona.' },
];

const NUMBERS = [
  { target: 15, suffix: '+', label: 'Años de experiencia' },
  { target: 5, suffix: '', label: 'Acabados de estructura' },
  { target: 3, suffix: '', label: 'Colores de cuero' },
];

// Los tres productos y la foto sin editar del sillón en una casa (la misma de la home y la ficha).
const GALLERY = [
  { src: PRODUCTS[0].image, alt: PRODUCTS[0].alt, label: PRODUCTS[0].name, tall: true, w: PRODUCTS[0].imageWidth, h: PRODUCTS[0].imageHeight },
  { src: PRODUCTS[1].image, alt: PRODUCTS[1].alt, label: PRODUCTS[1].name, w: PRODUCTS[1].imageWidth, h: PRODUCTS[1].imageHeight },
  { src: PRODUCTS[2].image, alt: PRODUCTS[2].alt, label: PRODUCTS[2].name, w: PRODUCTS[2].imageWidth, h: PRODUCTS[2].imageHeight },
  { src: '/images/sillon-bkf-cuero-en-casa.jpg', alt: 'Sillón BKF de hierro negro y cuero marrón en el living de una casa, junto a un ventanal', label: 'Foto sin editar, en una casa', wide: true, w: 960, h: 1200 },
];

export default function Nosotros() {
  const [lightbox, setLightbox] = useState(null);

  const shiftLightbox = (dir) => {
    setLightbox((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length));
  };

  // Escape ya lo maneja el <dialog>; acá solo las flechas.
  const onLightboxKey = (e) => {
    if (e.key === 'ArrowLeft') shiftLightbox(-1);
    if (e.key === 'ArrowRight') shiftLightbox(1);
  };

  return (
    <>
      <Seo
        title="Fábrica de Muebles de Hierro, San Martín, Buenos Aires | Taller Kappa"
        description="Taller Kappa S.R.L. es una fábrica de muebles de hierro y cuero en Villa Chacabuco, San Martín, Buenos Aires. Qué fabrica, para quién y cómo contactarla."
        path="/nosotros"
        pageType="AboutPage"
        about={[ORG_ID]}
        mainEntity={ORG_ID}
        breadcrumb={[{ name: 'Inicio', path: '/' }, { name: 'Nosotros', path: '/nosotros' }]}
      />
      <PageHero
        title="Una fábrica de muebles de hierro en San Martín"
        lead="Taller Kappa S.R.L. fabrica sillones BKF, bancos y bases de mesa de hierro y cuero en Villa Chacabuco, San Martín, Buenos Aires."
        current="Nosotros"
      />

      <section className="about-section section-padding section-fade">
        <div className="about-grid">
          <div className="about-text">
            <h2 className="section-title">Nuestra historia</h2>
            <p>Taller Kappa nació hace más de <strong>15 años</strong> en San Martín, Buenos Aires, con el objetivo de fabricar mobiliario de hierro y cuero para locales, empresas y particulares.</p>
            <p>En nuestro taller fabricamos el sillón y el banco BKF y la Base de Mesa Flat, y hacemos estructuras de hierro por encargo para mueblerías, fabricantes de muebles y estudios de arquitectura.</p>
            <p>Hicimos trabajos para <strong>YPF Full, McDonald's, Sandro, Burger King y Shell Select</strong>. Conocé nuestro <Link to="/sillon-bkf/">Sillón BKF</Link> o mirá el <Link to="/catalogo/">catálogo de sillones, bancos y bases de mesa</Link>.</p>
            <Link to="/contacto/" className="btn-main" style={{ marginTop: 8 }}>
              Contactarnos
            </Link>
          </div>
          <div className="about-img-wrap">
            <Picture src="/images/sillon-bkf-hierro-cuero.jpg" alt={PRODUCTS[0].alt} width={1600} height={1600} loading="lazy" sizes="(max-width: 860px) calc(100vw - 32px), 50vw" />
          </div>
        </div>
      </section>

      <section className="section-padding about-facts section-fade" aria-labelledby="datos-empresa">
        <div>
          <h2 className="section-title" id="datos-empresa">Datos de la empresa</h2>
          <p>{BUSINESS.summary}</p>
          <p>
            Fabricamos en nuestro propio taller y vendemos directo de fábrica. Los productos se cotizan por WhatsApp, y se puede pagar con
            efectivo, transferencia, tarjeta o Mercado Pago. Para pedidos de locales y franquicias, mirá el <Link to="/mobiliario-comercial/">mobiliario comercial a medida</Link> y los <Link to="/proyectos/">proyectos que hicimos</Link>.
          </p>
        </div>
        <dl className="facts">
          <div><dt>Razón social</dt><dd>{BUSINESS.legalName}</dd></div>
          <div><dt>Ubicación</dt><dd>{addressLine()}</dd></div>
          <div>
            <dt>Productos</dt>
            <dd>
              {PRODUCTS.map((p, i) => (
                <span key={p.slug}>{i > 0 && ', '}<Link to={productHref(p)}>{p.name}</Link></span>
              ))}
            </dd>
          </div>
          <div><dt>Atiende a</dt><dd>Particulares, empresas, locales gastronómicos, estaciones de servicio, comercios, hoteles y oficinas</dd></div>
          <div><dt>Showroom</dt><dd>{BUSINESS.showroom.short}</dd></div>
          <div><dt>Retiro en el taller</dt><dd>{BUSINESS.pickup.short}; {BUSINESS.hours.label}</dd></div>
          <div>
            <dt>Contacto</dt>
            <dd>
              <a href={whatsappUrlFor(GENERAL_MESSAGE, '/nosotros')} target="_blank" rel="noopener noreferrer">WhatsApp {BUSINESS.phoneDisplay}</a>
              {' · '}<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="why-section section-fade" aria-label="Por qué elegirnos">
        <h2 className="section-title">¿Por qué elegirnos?</h2>
        <p className="section-subtitle">Lo que ofrece Taller Kappa a particulares, empresas y locales.</p>
        <div className="why-grid">
          {WHY.map((w) => (
            <div className="why-card" key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="numbers-section section-fade" aria-label="Números de Taller Kappa">
        <div className="numbers-grid">
          {NUMBERS.map((n) => (
            <div className="number-item" key={n.label}>
              <span className="number-value">{n.target}</span><span className="number-suffix">{n.suffix}</span>
              <p className="number-label">{n.label}</p>
            </div>
          ))}
        </div>
      </section>

      <ClientsStrip />

      {/* Testimonios: el componente compartido con la home y las fichas. El enlace a la reseña sigue midiéndose como
          location "nosotros_review". */}
      <Testimonials id="nosotros" />

      <section className="gallery-section section-fade" aria-label="Galería de productos">
        <h2 className="section-title">Lo que fabricamos</h2>
        <p className="section-subtitle">Tocá una foto para verla más grande.</p>
        <div className="gallery-grid">
          {GALLERY.map((g, i) => (
            <div className={`gallery-item ${g.tall ? 'gallery-tall' : ''} ${g.wide ? 'gallery-wide' : ''}`}
              key={g.src} role="button" tabIndex={0} aria-label={`Ampliar: ${g.label}`}
              onClick={() => setLightbox(i)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setLightbox(i); } }}>
              <Picture src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" sizes="(max-width: 760px) 50vw, 400px" />
              <div className="gallery-overlay">{g.label}</div>
            </div>
          ))}
        </div>
      </section>

      <Modal className="lightbox" label="Galería de productos" open={lightbox !== null}
        onClose={() => setLightbox(null)} onKeyDown={onLightboxKey}>
        {lightbox !== null && (
          <>
            <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Cerrar">×</button>
            <button className="lightbox-prev" onClick={() => shiftLightbox(-1)} aria-label="Anterior"><Icon name="chevron-left" /></button>
            <img className="lightbox-img" src={GALLERY[lightbox].src} alt={GALLERY[lightbox].alt} />
            <button className="lightbox-next" onClick={() => shiftLightbox(1)} aria-label="Siguiente"><Icon name="chevron-right" /></button>
            <p className="lightbox-caption">{GALLERY[lightbox].label}</p>
          </>
        )}
      </Modal>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿Querés conocer el taller o pedir un presupuesto?</h2>
          <p>El showroom atiende con turno. Escribinos por WhatsApp con lo que necesitás, la cantidad y la zona de entrega.</p>
          <div className="cta-btns" data-cta="nosotros_cta_final">
            <a href={whatsappUrlFor(QUOTE_MESSAGE, '/nosotros')} target="_blank" rel="noopener noreferrer" className="btn-main">
              <Icon name="whatsapp" /> Pedir presupuesto por WhatsApp
            </a>
            <Link to="/catalogo/" className="btn-outline">Ver catálogo completo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
