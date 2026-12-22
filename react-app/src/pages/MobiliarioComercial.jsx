import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import ScrollText from '../components/ScrollText';
import ShimmerText from '../components/ShimmerText';
import TypeWriter from '../components/TypeWriter';
import B2BQuote from '../components/B2BQuote';
import ClientsStrip from '../components/ClientsStrip';
import ProductTable from '../components/ProductTable';
import { PRODUCTS } from '../data/products';
import { B2B_QUOTE_MESSAGE, STRUCTURES_QUOTE_MESSAGE, whatsappUrlFor } from '../data/contact';
import { BUSINESS } from '../data/business';
import { ORG_ID, faqNode, serviceNode } from '../lib/schema';

/**
 * /mobiliario-comercial/ — página de servicio para empresas y locales.
 *
 * Intención comercial B2B ("mobiliario comercial", "muebles para comercios",
 * "fabricante de muebles"). /proyectos/ queda como portfolio de clientes y
 * acá se explica qué se fabrica, cómo se pide y qué condiciones hay.
 *
 * Todo lo que dice sale de lo que ya publican Proyectos, Envíos y la FAQ:
 * productos de catálogo, trabajos por encargo, pedidos por cantidad y plazos.
 * No se agregan promesas nuevas. Desde el 25/11/2026 no se publica el tipo de
 * factura ni envío bonificado (pedido del dueño): el envío se cotiza por zona.
 */
const PATH = '/mobiliario-comercial';

const FAQ = [
  { q: '¿Qué es el mobiliario comercial?', a: 'Es el mobiliario de locales abiertos al público: gastronomía, estaciones de servicio, comercios, hoteles u oficinas.' },
  { q: '¿Taller Kappa fabrica mobiliario comercial?', a: 'Sí. Fabrica en su taller de San Martín, Buenos Aires, mobiliario de hierro a medida para locales gastronómicos, estaciones de servicio y comercios: bases de mesa, bancos y sillones BKF, y mobiliario exhibidor.' },
  { q: '¿Se pueden pedir medidas, colores y acabados a medida?', a: 'Sí. Contanos las medidas, el color y el acabado que necesita tu local, o mandanos un plano, un boceto o una foto, y te lo cotizamos por WhatsApp.' },
  { q: '¿Fabrican estructuras de hierro para mueblerías o estudios de arquitectura?', a: "Sí. Además de los productos del catálogo, Taller Kappa fabrica por encargo estructuras de hierro para muebles, como las del mobiliario de salón de McDonald's, y bases de mesa, con las medidas y el acabado de cada proyecto. Se puede pedir solo la estructura." },
  { q: '¿Cómo se cotizan los pedidos por cantidad?', a: 'Por WhatsApp, según el producto, la cantidad, el acabado y la zona de entrega. El costo de envío depende de la zona.' },
  { q: '¿Cuánto tarda un pedido?', a: 'El plazo de entrega depende de la disponibilidad de stock. Consultanos por WhatsApp con el producto, la cantidad y la zona. Las zonas de entrega están en la página de envíos.' },
  { q: '¿Envían a negocios fuera de Buenos Aires?', a: 'Sí, enviamos a todo el país. El costo depende de la zona de entrega y el plazo, de la disponibilidad de stock: consultanos por WhatsApp.' },
];

const SECTORS = [
  ['Locales gastronómicos y franquicias', 'Bases de mesa, bancos y sillones para salones de restaurantes, bares y cadenas.'],
  ['Estaciones de servicio y tiendas', 'Bases de mesa, bancos y estructuras para el sector gastronómico de las tiendas de estaciones de servicio.'],
  ['Comercios y locales de indumentaria', 'Mobiliario exhibidor de hierro por encargo, cromado o con el acabado de tu proyecto.'],
  ['Hoteles y oficinas', 'Sillones y bancos BKF y bases de mesa, en negro mate, blanco crema, cromado o colores a pedido.'],
];

// Los rubros que escribe el hero son los de SECTORS: se detallan más abajo, en "Para qué tipo de negocio".
const lcFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const SECTOR_PHRASES = SECTORS.map(([name]) => lcFirst(name));

export default function MobiliarioComercial() {
  const description = 'Mobiliario comercial de hierro a medida, fabricado en San Martín, Buenos Aires: bases de mesa, estructuras, bancos y sillones BKF para locales y empresas.';
  const service = serviceNode({
    path: PATH,
    name: 'Fabricación de mobiliario comercial de hierro a medida',
    serviceType: 'Fabricación de mobiliario comercial y gastronómico',
    description: 'Taller Kappa fabrica mobiliario de hierro y cuero para locales gastronómicos, estaciones de servicio, comercios, hoteles y oficinas, y estructuras de hierro por encargo para mueblerías, fabricantes de muebles y estudios de arquitectura.',
    offers: PRODUCTS,
  });

  return (
    <>
      <Seo
        title="Mobiliario Comercial de Hierro en Buenos Aires | Taller Kappa"
        description={description}
        path={PATH}
        about={[ORG_ID]}
        mainEntity={service['@id']}
        breadcrumb={[{ name: 'Inicio', path: '/' }, { name: 'Mobiliario comercial', path: PATH }]}
        jsonLd={[service, faqNode(FAQ, PATH)]}
      />
      <PageHero
        title="Mobiliario comercial de hierro a medida"
        lead={(
          <>
            Taller Kappa fabrica en San Martín, Buenos Aires, mobiliario de hierro y cuero para locales y empresas: bases de mesa, bancos y sillones
            BKF, y piezas por encargo. <ShimmerText>Cotizamos por WhatsApp.</ShimmerText>
            <span className="page-typed">
              Mobiliario para{' '}
              <TypeWriter sequences={SECTOR_PHRASES} srText={SECTOR_PHRASES.join(', ')} />
            </span>
          </>
        )}
        current="Mobiliario comercial"
      >
        {/* Antes el primer botón de la página estaba al final (y = 4.272 px en escritorio, 5.483 px en el celular):
            quien llega a cotizar para un local tiene la salida arriba. El mensaje deja escritos los datos para cotizar. */}
        <div className="page-hero-actions" data-cta="mc_hero">
          <a href={whatsappUrlFor(B2B_QUOTE_MESSAGE, PATH)} target="_blank" rel="noopener noreferrer" className="btn-main btn-wa">
            <Icon name="whatsapp" /> Pedir cotización por WhatsApp
          </a>
          <Link to="/proyectos/" className="btn-outline">Ver proyectos y clientes</Link>
        </div>
      </PageHero>

      <ClientsStrip />
      <B2BQuote path={PATH} />

      <section className="section-padding about-facts section-fade" aria-labelledby="que-es-mc">
        <div>
          <h2 className="section-title" id="que-es-mc">Qué es el mobiliario comercial</h2>
          <p>
            Mobiliario comercial es el que se usa en locales abiertos al público: restaurantes, bares, tiendas, estaciones de servicio, hoteles u
            oficinas. A diferencia del mobiliario de un hogar, lo usan muchas personas todos los días.
          </p>
          <p>
            {BUSINESS.legalName} lo fabrica en su propio taller: los productos del <Link to="/catalogo/">catálogo</Link>, por cantidad, y piezas de hierro
            por encargo, con las medidas y el acabado de cada proyecto. Conocé a la empresa en <Link to="/nosotros/">quiénes somos</Link>.
          </p>
        </div>
        <dl className="facts">
          <div><dt>Fabricante</dt><dd>{BUSINESS.legalName}, Villa Chacabuco, San Martín</dd></div>
          <div><dt>Por encargo</dt><dd>Con tu plano, un boceto o una foto con las medidas</dd></div>
          <div><dt>Pedidos por cantidad</dt><dd>Se cotizan por WhatsApp; el envío, según la zona</dd></div>
          <div><dt>Acabados</dt><dd>Negro mate, blanco crema, cromado y colores a pedido</dd></div>
          <div><dt>Envíos</dt><dd>Capital Federal, GBA y todo el país</dd></div>
        </dl>
      </section>

      <section className="why-section section-fade">
        <h2 className="section-title">Qué fabricamos para locales y empresas</h2>
        <p className="section-subtitle">
          Tres productos de catálogo, que se cotizan por cantidad.
        </p>
        <ProductTable products={PRODUCTS} />
        <p style={{ marginTop: 24 }}>
          Ver la <Link to="/catalogo/base-de-mesa-flat/">Base de Mesa Flat</Link> para bares y restaurantes, el <Link to="/catalogo/banco-bkf/">Banco BKF</Link> y el{' '}
          <Link to="/sillon-bkf/">Sillón BKF Premium</Link>. Todo el catálogo está en{' '}
          <Link to="/catalogo/asientos/">sillones y bancos BKF</Link> y <Link to="/catalogo/mesas/">bases de mesa de hierro</Link>.
        </p>
      </section>

      <section className="section-padding section-fade">
        <h2 className="section-title">Para qué tipo de negocio</h2>
        <ScrollText items={SECTORS.map(([title, text]) => ({ title, text }))} />
        <p>
          Estos son algunos de los clientes y trabajos que ya hicimos: <Link to="/proyectos/">proyectos de mobiliario de hierro para YPF Full, McDonald&apos;s, Sandro, Burger King y Shell Select</Link>.
        </p>
      </section>

      {/* Mueblerías, fabricantes y estudios: un público B2B que el sitio no nombraba, aunque el taller ya hace estructuras
          metálicas para mobiliario (McDonald's, en /proyectos/) y el Perfil de Empresa lo presenta así. No va en SECTORS:
          esos rubros los escribe el hero después de "Mobiliario para", y a una mueblería se le proveen estructuras. */}
      <section className="section-padding section-fade" aria-labelledby="mc-estructuras">
        <div className="bkf-about-inner">
          <h2 id="mc-estructuras">Estructuras de hierro para mueblerías, fabricantes y estudios</h2>
          <p>
            Si fabricás o vendés muebles, o diseñás locales, Taller Kappa hace la parte de hierro por encargo: estructuras para sillas, sillones,
            bancos y mesas, y bases de mesa, con las medidas y el acabado de tu proyecto. Podés pedir solo la estructura, para terminarla con
            madera, tapizado o la tapa que elijas.
          </p>
          <p>
            Ya fabricamos estructuras metálicas para el mobiliario de salón de McDonald&apos;s y mobiliario exhibidor cromado para los locales de
            Sandro. Para cotizar, mandanos por WhatsApp un plano, un boceto o una foto de referencia con las medidas, la cantidad y la zona de
            entrega.
          </p>
          <div className="cta-btns" data-cta="mc_estructuras">
            <a href={whatsappUrlFor(STRUCTURES_QUOTE_MESSAGE, PATH)} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Icon name="whatsapp" /> Cotizar estructuras
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding section-fade">
        <h2 className="section-title">Cómo pedir mobiliario comercial</h2>
        <p>
          Escribinos por <a href={whatsappUrlFor(B2B_QUOTE_MESSAGE, PATH)} target="_blank" rel="noopener noreferrer">WhatsApp</a> o
          con el <Link to="/contacto/">formulario de contacto</Link> e indicá qué producto necesitás, la cantidad, las medidas o el color si son a medida, y la zona de
          entrega. Te respondemos con el presupuesto. Antes de pedir, mirá las <Link to="/envios/">zonas de envío</Link> y los{' '}
          <Link to="/garantia/">cuidados de cada material</Link>.
        </p>
        <h3 className="faq-heading">Preguntas frecuentes sobre mobiliario comercial</h3>
        <div className="bkf-about-inner">
          {FAQ.map(({ q, a }, i) => (
            <details key={q} className="bkf-faq-item" open={i === 0}>
              <summary><h3>{q}</h3><Icon name="chevron-down" className="faq-icon-right" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿Querés equipar tu local o empresa?</h2>
          <p>Contanos el rubro, las cantidades y la zona de entrega, y te pasamos la cotización por WhatsApp.</p>
          <div className="cta-btns" data-cta="mobiliario_cta_final">
            <a href={whatsappUrlFor(B2B_QUOTE_MESSAGE, PATH)} target="_blank" rel="noopener noreferrer" className="btn-main">Cotizar mobiliario comercial</a>
            <Link to="/proyectos/" className="btn-outline">Ver proyectos y clientes</Link>
          </div>
        </div>
      </section>
    </>
  );
}
