import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import Picture from '../components/Picture';
import ScrollText from '../components/ScrollText';
import ShimmerText from '../components/ShimmerText';
import TypeWriter from '../components/TypeWriter';
import Showroom3D from '../components/Showroom3D';
import ProductSwatches from '../components/ProductSwatches';
import VariantWall from '../components/VariantWall';
import Testimonials from '../components/Testimonials';
import ClientsStrip from '../components/ClientsStrip';
import ClientCases from '../components/ClientCases';
import { PRODUCTS, factOf, priceQuestion, productHref } from '../data/products';
import { QUOTE_MESSAGE, whatsappUrlFor } from '../data/contact';
import { BUSINESS, addressLine } from '../data/business';
import { ORG_ID } from '../lib/schema';

const REASONS = [
  { title: 'Directo de fábrica', text: 'Sin intermediarios: comprás al productor, con cotización directa por WhatsApp.' },
  { title: 'Elegís la combinación', text: 'Cinco acabados de estructura y tres colores de cuero. Ves cada combinación en la web antes de pedir el precio.' },
  { title: 'Para tu casa o tu local', text: 'Vendemos a particulares y a empresas, y hacemos piezas de hierro por encargo con tu plano, un boceto o una foto.' },
  { title: 'Lo ves y lo retirás en el taller', text: 'El showroom de San Martín atiende con turno. También podés retirar tu pedido o recibirlo en tu zona.' },
];

// Lo que se escribe en el hero (la primera frase es la que ve quien no ejecuta JavaScript).
const HERO_PHRASES = ['sillones BKF', 'bancos BKF', 'bases de mesa de hierro', 'mobiliario comercial a medida'];

// Barra de confianza al pie del hero (como la de Cuero o Fermob): salen de /nosotros/, /contacto/ y /envios/.
const HERO_FACTS = [
  { icon: 'industry', text: 'Fábrica propia en San Martín' },
  { icon: 'calendar-alt', text: 'Más de 15 años de experiencia' },
  { icon: 'store', text: 'Showroom con turno' },
  { icon: 'truck', text: 'Envíos a todo el país' },
];

// Foto sin editar del sillón en una casa (assets-src/fotos/sillon-bkf-cuero-en-casa.jpg).
const REAL_PHOTO = {
  src: '/images/sillon-bkf-cuero-en-casa.jpg',
  alt: 'Sillón BKF de hierro negro y cuero marrón en el living de una casa, junto a un ventanal',
  width: 960,
  height: 1200,
};
const BKF = PRODUCTS[0];
// Filas de la ficha del sillón que se repiten junto a la foto (misma fuente: data/products.js).
const BKF_FACTS = ['Tapizado', 'Colores', 'Medidas', 'Uso'];

export default function Home() {
  return (
    <>
      <Seo
        title="Fábrica de Sillón BKF y Muebles de Hierro | Taller Kappa, Buenos Aires"
        description="Fábrica de sillones BKF, bancos y bases de mesa de hierro y cuero en San Martín, Buenos Aires. Fabricación propia, envíos y atención a empresas."
        path="/"
        about={[ORG_ID]}
      />

      <section className="home-hero">
        <div className="home-hero-text">
          <p className="eyebrow">Fábrica de muebles de hierro y cuero en San Martín</p>
          <h1>Sillones BKF y muebles de hierro en Buenos Aires</h1>
          <p className="home-hero-typed">
            Fabricamos{' '}
            <TypeWriter
              sequences={HERO_PHRASES}
              srText="sillones BKF, bancos BKF, bases de mesa de hierro y mobiliario comercial a medida"
            />
          </p>
          <p className="home-hero-lead">
            Directo de fábrica: muebles de hierro y cuero hechos en nuestro taller de
            San Martín. <ShimmerText>Cotizamos por WhatsApp.</ShimmerText>
          </p>
          <div className="home-hero-actions" data-cta="home_hero">
            <Link to="/sillon-bkf/" className="btn-main">Ver el sillón BKF</Link>
            <a
              href={whatsappUrlFor(priceQuestion(BKF), '/')}
              target="_blank" rel="noopener noreferrer" className="btn-outline"
            >
              <Icon name="whatsapp" /> Consultar precio
            </a>
          </div>
          <p className="home-hero-b2b">
            ¿Es para un local o una empresa? <Link to="/mobiliario-comercial/">Cotizá mobiliario comercial a medida</Link>
          </p>
        </div>
        <figure className="home-hero-media">
          <Picture
            src="/images/sillon-bkf-hierro-cuero.jpg"
            alt={PRODUCTS[0].alt}
            width={1600}
            height={1600}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 860px) 100vw, 52vw"
          />
          <figcaption className="home-hero-caption">Sillón BKF Premium</figcaption>
        </figure>
        <ul className="hero-facts" role="list">
          {HERO_FACTS.map((f) => <li key={f.text}><Icon name={f.icon} /> {f.text}</li>)}
        </ul>
      </section>

      <ClientsStrip />

      <section className="section-padding" aria-labelledby="lo-que-fabricamos">
        <div className="section-head">
          <div>
            <p className="eyebrow">Catálogo</p>
            <h2 className="section-title" id="lo-que-fabricamos">Lo que fabricamos</h2>
          </div>
          <Link to="/catalogo/" className="btn-outline">Ver catálogo completo</Link>
        </div>
        {/* Cada tarjeta dice para qué sirve el producto (fila "Uso" de su ficha): así se elige sin abrir las tres. */}
        <ul className="home-products">
          {PRODUCTS.map((p) => (
            <li className="home-product" key={p.slug}>
              <Link to={productHref(p)}>
                <div className="home-product-img">
                  <Picture src={p.image} alt={p.alt} width={p.imageWidth} height={p.imageHeight} loading="lazy" sizes="(max-width: 760px) 78vw, (max-width: 1240px) 32vw, 400px" />
                </div>
                {p.badge && <span className="home-product-tag">{p.badge}</span>}
                <h3>{p.name}</h3>
                <p>{p.specs[0]}</p>
                <p className="home-product-use">{factOf(p, 'Uso')}</p>
                <ProductSwatches slug={p.slug} />
                <span className="home-product-more" aria-hidden="true">Ver ficha <Icon name="chevron-right" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Los dos caminos: primero las empresas (sus páginas son las que más consultas traen) y después el sillón para la casa. */}
      <ClientCases path="/" id="home_empresas" />

      <section className="home-feature" aria-labelledby="bkf-en-casa">
        <figure className="home-feature-media">
          <Picture {...REAL_PHOTO} loading="lazy" sizes="(max-width: 860px) 100vw, 46vw" />
          <figcaption>Foto sin editar, en una casa</figcaption>
        </figure>
        <div className="home-feature-text">
          <p className="eyebrow">Para tu casa</p>
          <h2 className="section-title" id="bkf-en-casa">El sillón BKF, puesto en una casa</h2>
          <p>
            Estructura de hierro y funda de cuero, siguiendo el diseño argentino de 1938. Lo fabricamos en nuestro taller de San Martín y lo enviamos a todo el país.
          </p>
          <dl className="facts">
            {BKF_FACTS.map((label) => (
              <div key={label}><dt>{label}</dt><dd>{factOf(BKF, label)}</dd></div>
            ))}
          </dl>
          <div className="cta-btns" data-cta="home_feature" data-item={BKF.name}>
            <Link to="/sillon-bkf/" className="btn-main">Ver medidas y colores</Link>
            <a
              href={whatsappUrlFor(priceQuestion(BKF), '/')}
              target="_blank" rel="noopener noreferrer" className="btn-outline"
            >
              <Icon name="whatsapp" /> Pedir presupuesto
            </a>
          </div>
        </div>
      </section>

      {/* El sillón en 3D que se mueve con el scroll (three.js se descarga recién al acercarse a esta sección). */}
      <Showroom3D slug="sillon-bkf-premium" location="home_showroom" cta="home_3d" fadeFrom="var(--blanco)" />

      {/* Las 15 combinaciones del sillón (renders del modelo 3D): cada una lleva a la ficha con esa elegida. */}
      <VariantWall
        slug={BKF.slug}
        to="/sillon-bkf/"
        id="combinaciones-home"
        cta="home_combinaciones"
        title="Elegí la combinación de tu sillón BKF"
        lead="Cinco acabados de estructura y tres colores de cuero. Tocá la que te guste para verla en la ficha y agregarla al presupuesto."
      />

      <section className="section-padding how-section section-fade" aria-labelledby="como-comprar-home">
        <div className="how-head">
          <p className="eyebrow">Cómo se compra</p>
          <h2 className="section-title" id="como-comprar-home">Comprar en Taller Kappa: cómo funciona</h2>
          <p>
            Comprás directo a la fábrica, sin pagar nada en el sitio. Elegís lo que necesitás, pedís el presupuesto y el pedido se acuerda con el taller.
          </p>
        </div>
        <ol className="buy-steps buy-steps--cards">
          <li><strong>Elegí en el catálogo</strong> y agregá los productos al presupuesto.</li>
          <li><strong>Enviá el presupuesto por WhatsApp</strong> y te respondemos con el precio final y el plazo.</li>
          <li><strong>Acordás el pedido con el taller</strong> y coordinamos el envío o el retiro en San Martín (el plazo depende del stock).</li>
        </ol>
        <div className="how-notes">
          <p>
            Entregamos en San Martín y alrededores, en Capital Federal (CABA), en el Gran Buenos Aires (Zona Norte, Oeste y Sur) y en todo el país. Mirá las{' '}
            <Link to="/envios/">zonas de envío</Link>.
          </p>
          <p>
            ¿Querés comprar un sillón BKF? Conocé el <Link to="/sillon-bkf/">Sillón BKF Premium</Link>, con sus medidas, colores y envíos.
            Para locales y empresas, el <Link to="/mobiliario-comercial/">mobiliario comercial a medida</Link>.
          </p>
        </div>
      </section>

      <section className="why-section">
        <p className="eyebrow">Directo de fábrica</p>
        <h2 className="section-title">Por qué pedirle el presupuesto a la fábrica</h2>
        <ScrollText items={REASONS.map((r) => ({ title: r.title, text: r.text }))} />
      </section>

      <Testimonials id="home_testimonios" />

      <section className="section-padding about-facts" aria-labelledby="que-es-kappa">
        <div>
          <p className="eyebrow">La empresa</p>
          <h2 className="section-title" id="que-es-kappa">Qué es Taller Kappa</h2>
          <p>{BUSINESS.summary}</p>
          <p>
            {BUSINESS.salesModel} También hacemos piezas de hierro por encargo. Conocé la historia de la empresa en <Link to="/nosotros/">quiénes somos</Link>. Si es para un local o una empresa,
            mirá el <Link to="/mobiliario-comercial/">mobiliario comercial de hierro a medida para locales y franquicias</Link>.
          </p>
        </div>
        <dl className="facts">
          <div><dt>Empresa</dt><dd>{BUSINESS.legalName}</dd></div>
          <div><dt>Dónde está</dt><dd>{addressLine()}</dd></div>
          <div>
            <dt>Qué fabrica</dt>
            <dd>
              {PRODUCTS.map((p, i) => (
                <span key={p.slug}>{i > 0 && ', '}<Link to={productHref(p)}>{p.name}</Link></span>
              ))}
            </dd>
          </div>
          <div><dt>Para quién</dt><dd>Particulares, empresas y locales gastronómicos o comerciales</dd></div>
          <div><dt>Showroom</dt><dd>{BUSINESS.showroom.short}</dd></div>
          <div><dt>Retiro en el taller</dt><dd>{BUSINESS.pickup.short}; {BUSINESS.hours.label}</dd></div>
          <div><dt>Cómo consultar</dt><dd><Link to="/contacto/">WhatsApp {BUSINESS.phoneDisplay} o formulario de contacto</Link></dd></div>
        </dl>
      </section>

      {/* Antes eran tres párrafos llenos de enlaces; ahora, tres tarjetas con los mismos enlaces (los usan los buscadores
          para llegar a cada página y el prerender avisa si una queda huérfana). */}
      <section className="section-padding home-links" aria-labelledby="para-elegir">
        <p className="eyebrow">Antes de pedir</p>
        <h2 className="section-title" id="para-elegir">Para elegir y pedir</h2>
        <ul className="home-links-grid" role="list">
          <li className="home-link-card">
            <Icon name="chair" />
            <h3>Sillón BKF</h3>
            <p>
              Conocé el <Link to="/sillon-bkf/">sillón BKF de hierro y cuero fabricado en Buenos Aires</Link>, leé{' '}
              <Link to="/bkf/">qué es el sillón BKF, su historia y cómo elegir uno</Link> o mirá los{' '}
              <Link to="/catalogo/asientos/">sillones y bancos BKF</Link> del catálogo.
            </p>
          </li>
          <li className="home-link-card">
            <Icon name="store" />
            <h3>Mesas y locales</h3>
            <p>
              Las <Link to="/catalogo/mesas/">bases de mesa de hierro</Link> para bares y restaurantes, el{' '}
              <Link to="/mobiliario-comercial/">mobiliario comercial a medida</Link> y los <Link to="/proyectos/">proyectos que hicimos</Link> para YPF Full,
              McDonald&apos;s y Sandro.
            </p>
          </li>
          <li className="home-link-card">
            <Icon name="question-circle" />
            <h3>Antes de pedir tu presupuesto</h3>
            <p>
              Revisá las <Link to="/envios/">zonas de envío</Link> y los{' '}
              <Link to="/garantia/">cuidados de los muebles</Link>. Si te queda alguna duda, están las{' '}
              <Link to="/faq/">preguntas frecuentes</Link> o podés <Link to="/contacto/">escribirnos directamente</Link>.
            </p>
          </li>
        </ul>
      </section>

      <section className="cta-section">
        <div className="cta-box">
          <p className="eyebrow">Sin pagar nada en el sitio</p>
          <h2>¿Armamos tu presupuesto?</h2>
          <p>Contanos qué necesitás, la cantidad y la zona de entrega, y te respondemos por WhatsApp con el precio y el plazo.</p>
          <div className="cta-btns" data-cta="home_cta_final">
            <a
              href={whatsappUrlFor(QUOTE_MESSAGE, '/')}
              target="_blank" rel="noopener noreferrer" className="btn-main"
            >
              <Icon name="whatsapp" /> Pedir presupuesto por WhatsApp
            </a>
            <Link to="/catalogo/" className="btn-outline">Ver catálogo completo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
