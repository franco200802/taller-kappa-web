import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../components/Icon';
import { useCart } from '../context/CartContext';
import Seo from '../components/Seo';
import { Breadcrumb } from '../components/PageHero';
import { BuyBar, TrustList } from '../components/ProductBuy';
import Picture from '../components/Picture';
import ScrollText from '../components/ScrollText';
import ShimmerText from '../components/ShimmerText';
import TypeWriter from '../components/TypeWriter';
import Testimonials from '../components/Testimonials';
import VariantWall from '../components/VariantWall';
import { Product3DOptions, Product3DPanel, Product3DViewer } from '../components/Product3D';
import { loadProduct3d } from '../lib/loadProduct3d';
import { trackEvent } from '../lib/analytics';
import { FRAME_ONLY_MESSAGE, whatsappUrlFor } from '../data/contact';
import { PRODUCT_3D, initialValues } from '../data/product3d';
import { variantImage } from '../data/variants';
import { SOCIAL_IMAGE_SIZE, factOf, formatPrice, getProductBySlug, priceQuestion, productHref, relatedProducts, socialImage } from '../data/products';
import { BUSINESS } from '../data/business';
import { faqNode, productId, productNode } from '../lib/schema';
import { assetUrl } from '../lib/site';

// Las respuestas tienen que coincidir con /envios/ y /garantia/ (los cuidados) y con la ficha
// de data/products.js (acá viven las preguntas que antes estaban en la ficha del producto).
const FAQ_ITEMS = [
  { q: '¿Quién fabrica sillones BKF en Buenos Aires y cómo se compran?', a: 'Taller Kappa S.R.L. fabrica sillones BKF en su taller de Villa Chacabuco, San Martín, provincia de Buenos Aires, y los vende directo de fábrica. No se compran por la web: se pide el presupuesto por WhatsApp, se confirma el precio final y el plazo, y se retira en el taller (con coordinación previa) o se recibe por envío.' },
  { q: '¿Cuánto cuesta el sillón BKF?', a: `Se cotiza por WhatsApp al ${BUSINESS.phoneDisplay}: mandanos el color, la cantidad y la zona de entrega, y te respondemos con el precio final. El sitio no publica precios de lista, y los que figuraron en versiones anteriores pueden no estar vigentes.` },
  { q: '¿Se puede pagar el sillón BKF en cuotas?', a: 'No. Por ahora Taller Kappa no ofrece pago en cuotas. El medio de pago se acuerda directamente con el taller al confirmar el presupuesto por WhatsApp.' },
  { q: '¿Qué medidas tiene el Sillón BKF Premium?', a: 'Mide 77 cm de ancho, 87 cm de profundidad y 102 cm de alto. Si necesitás otra medida, consultanos por WhatsApp.' },
  { q: '¿De qué está hecho el Sillón BKF Premium?', a: 'Tiene estructura de hierro y funda de cuero. La estructura se pide en negro mate, blanco crema, cromado o colores a pedido, y el cuero en negro, marrón o natural.' },
  // «Solo la estructura»: confirmado por el dueño el 25/11/2026; las estructuras BKF, el 21/12/2026.
  { q: '¿Venden la estructura del sillón BKF sola, sin el cuero?', a: 'Sí. Se puede pedir solo la estructura de hierro, en el acabado que elijas. Se cotiza por WhatsApp según la cantidad, el acabado y la zona de entrega. Si ya tenés una funda, mandanos una foto y sus medidas.' },
  { q: '¿El sillón BKF de Taller Kappa sigue el diseño original?', a: 'Sí. Lo fabricamos en nuestro taller de San Martín, en hierro y cuero, siguiendo el diseño creado en 1938 por Antonio Bonet, Juan Kurchan y Jorge Ferrari Hardoy.' },
  { q: '¿Cuánto tarda en fabricarse y entregarse un sillón BKF?', a: 'El plazo de entrega depende de la disponibilidad de stock. Consultanos por WhatsApp con el color, la cantidad y la zona de entrega.' },
  { q: '¿El BKF de cuero y el BKF Premium son el mismo sillón?', a: 'Sí. El Sillón BKF Premium de Taller Kappa es el sillón BKF de hierro y cuero. Es el mismo modelo, no dos productos distintos.' },
  { q: '¿Se puede visitar el showroom para ver el sillón BKF?', a: `Sí, con turno previo. ${BUSINESS.showroom.text}` },
  { q: '¿Se puede usar el sillón BKF en exterior?', a: 'Recomendamos usarlo en interiores o bajo techo: conviene que ni la estructura ni el cuero queden expuestos a la lluvia o al sol directo.' },
  { q: '¿Cómo se cuida el cuero del sillón BKF?', a: 'Se limpia con un paño seco o apenas húmedo. Conviene no usar alcohol ni solventes y no dejarlo al sol directo por mucho tiempo. La estructura pintada se limpia con un paño húmedo y se seca después.' },
  { q: '¿Puedo elegir el color del sillón BKF?', a: 'Sí. Ofrecemos el sillón BKF en negro mate, blanco crema, cromado y colores a pedido, como verde oliva o rojo Kappa. También podés elegir el color del cuero: negro, marrón o natural.' },
];

// Los acabados que se escriben junto a las muestras de color (la primera es la que ve quien no ejecuta JavaScript).
const FINISHES = ['negro mate', 'blanco crema', 'cromado', 'verde oliva', 'rojo Kappa'];

// De qué está hecho: los mismos datos de la ficha técnica, uno por renglón.
const MADE_OF = [
  { title: 'Estructura de hierro', text: 'Hecha en nuestro taller de San Martín, siguiendo el diseño de 1938. También la vendemos sola, sin el cuero.' },
  { title: 'Funda de cuero', text: 'En negro, marrón o natural: combinás el color del cuero con el de la estructura.' },
  { title: 'Cinco acabados', text: 'Negro mate, blanco crema o cromado. Verde oliva y rojo Kappa, a pedido.' },
  { title: '77 x 87 x 102 cm', text: 'Ancho, profundidad y alto. Si necesitás otra medida, consultanos por WhatsApp.' },
];

const PRODUCT = getProductBySlug('sillon-bkf-premium');
// Opciones, cotas y pie de foto del modelo 3D de la galería (data/product3d.js).
const CONFIG_3D = PRODUCT_3D[PRODUCT.slug];

// Fotos de la galería. La primera es la del producto (la que usan el og:image y el JSON-LD) y es la
// que sale en el HTML prerenderizado; la segunda es una foto sin editar del sillón en una casa.
const SHOTS = [
  { src: '/images/sillon-bkf-hierro-cuero.jpg', alt: PRODUCT.alt, width: 1600, height: 1600, label: 'Foto de producto', caption: 'Foto de producto, fondo editado' },
  { src: '/images/sillon-bkf-cuero-en-casa.jpg', alt: 'Sillón BKF de hierro negro y cuero marrón en el living de una casa, junto a un ventanal', width: 960, height: 1200, label: 'Foto en una casa', caption: 'Foto sin editar, en una casa', position: '50% 75%' },
];

export default function SillonBKF() {
  const { addToCart } = useCart();
  const related = relatedProducts(PRODUCT);
  // `shot` es el índice de la foto, 'variant' para el render de la combinación elegida o '3d' para el modelo (que solo
  // existe en el cliente). Arranca siempre en la foto 0, igual que el HTML prerenderizado.
  const [shot, setShot] = useState(0);
  const is3d = shot === '3d';
  const isVariant = shot === 'variant';
  const current = typeof shot === 'number' ? SHOTS[shot] : SHOTS[0];
  const [values3d, setValues3d] = useState(() => initialValues(CONFIG_3D));
  const [measures, setMeasures] = useState(true);
  // Hasta que la persona elige, el texto animado muestra los colores posibles; después, lo elegido (antes seguía
  // rotando y podía leerse «negro mate» con Cromado seleccionado). Arranca en false en el servidor y el cliente.
  const [picked, setPicked] = useState(false);
  const actionsRef = useRef(null);
  const galleryRef = useRef(null);
  const variant = CONFIG_3D.describe(values3d);
  const waPrice = whatsappUrlFor(priceQuestion(PRODUCT, picked && variant), '/sillon-bkf');
  const location = useLocation();

  // Desde la grilla de combinaciones de la home se llega con la combinación en el estado de la navegación. Se aplica
  // después de montar (no en el estado inicial), así el HTML prerenderizado y la hidratación no cambian.
  useEffect(() => {
    const fromHome = location.state?.variant;
    if (!fromHome) return;
    setValues3d((v) => ({ ...v, ...fromHome }));
    setPicked(true);
    setShot('variant');
  }, [location.state]);

  // Mismo objeto (y mismo id) que usa el catálogo: si no, el sillón aparecía en dos líneas del presupuesto.
  const handleAdd = () => addToCart(PRODUCT, variant);

  const open3d = () => {
    if (!is3d) trackEvent('view_3d', { item_name: PRODUCT.name, location: 'ficha_galeria', page_path: '/sillon-bkf/' });
    setShot('3d');
  };
  // Elegir una opción la muestra al instante: la galería pasa al render de esa combinación (una imagen, sin descargar
  // three.js) y, si el 3D ya estaba abierto, el modelo cambia de color. Antes pasaba siempre al 3D.
  const pickOption = (update) => {
    setValues3d(update);
    setPicked(true);
    if (!is3d) setShot('variant');
  };
  // Elegir desde la grilla de combinaciones: la misma elección, y la galería sube a la vista.
  const pickFromWall = (names) => {
    pickOption((v) => ({ ...v, ...names }));
    trackEvent('pick_variant', { item_name: PRODUCT.name, color: CONFIG_3D.describe({ ...values3d, ...names }), location: 'ficha_combinaciones', page_path: '/sillon-bkf/' });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    galleryRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  };

  return (
    <>
      <Seo
        title="Sillón BKF de Cuero en Buenos Aires | Fábrica Taller Kappa"
        description="Sillón BKF de hierro y cuero, directo de fábrica en San Martín, Buenos Aires. Cinco acabados, tres colores de cuero, showroom con turno y envíos a todo el país."
        path="/sillon-bkf"
        image={assetUrl(socialImage(PRODUCT))}
        imageWidth={SOCIAL_IMAGE_SIZE.width}
        imageHeight={SOCIAL_IMAGE_SIZE.height}
        imageAlt={PRODUCT.alt}
        type="product"
        about={[productId(PRODUCT.slug)]}
        mainEntity={productId(PRODUCT.slug)}
        breadcrumb={[
          { name: 'Inicio', path: '/' },
          { name: 'Catálogo', path: '/catalogo' },
          { name: 'Asientos', path: '/catalogo/asientos' },
          { name: 'Sillón BKF', path: '/sillon-bkf' },
        ]}
        jsonLd={[
          // Es LA página del producto (ya no hay ficha aparte): el @id y la url del Product son esta URL.
          productNode(PRODUCT, { color: 'Negro mate' }),
          faqNode(FAQ_ITEMS, '/sillon-bkf'),
        ]}
      />
      {/* Caja de compra: galería a la izquierda y, a la derecha, título, precio, opciones y botón, todo en la primera
          pantalla (antes la foto empezaba en y = 655 px y "Agregar al presupuesto" quedaba en y = 1.477 px en 1440 x 900). */}
      <section className="bkf-product-section section-padding pdp" aria-labelledby="pdp-title">
        <Breadcrumb current="Sillón BKF" trail={[{ to: '/catalogo/', label: 'Catálogo' }, { to: '/catalogo/asientos/', label: 'Asientos' }]} />
        <div className="bkf-product-grid pdp-grid">
          <header className="pdp-head">
            <p className="eyebrow">Asientos · Diseño icónico</p>
            <h1 id="pdp-title">Sillón BKF de hierro y cuero, fabricado en Buenos Aires</h1>
            <p className="bkf-tagline">Diseño argentino de 1938, fabricado en hierro y cuero en nuestro taller de San Martín.</p>
          </header>
          <div className="bkf-img-col pdp-media" ref={galleryRef}>
            <figure className="bkf-gallery-main">
              {is3d && <Product3DViewer slug={PRODUCT.slug} values={values3d} measures={measures} />}
              {isVariant && (
                <img className="gallery-render" src={variantImage(PRODUCT.slug, values3d, 1080)} alt={`${PRODUCT.name}: ${variant} (render 3D)`} width="1080" height="1080" />
              )}
              {!is3d && !isVariant && (
                <Picture src={current.src} alt={current.alt} width={current.width} height={current.height} loading="eager" fetchPriority="high" sizes="(max-width: 860px) calc(100vw - 32px), 640px" style={current.position ? { objectPosition: current.position } : undefined} />
              )}
              <figcaption>{is3d ? CONFIG_3D.caption : isVariant ? `Render 3D: ${variant}` : current.caption}</figcaption>
            </figure>
            <div className="bkf-gallery-thumbs" role="group" aria-label="Fotos del sillón BKF">
              {SHOTS.map((s, i) => (
                <button key={s.src} type="button" className={`bkf-gallery-thumb${i === shot ? ' active' : ''}`} aria-label={s.label} aria-pressed={i === shot} onClick={() => setShot(i)}>
                  <Picture src={s.src} alt="" width={s.width} height={s.height} loading="lazy" sizes="88px" />
                </button>
              ))}
              <button type="button" className={`bkf-gallery-thumb bkf-gallery-thumb-render${isVariant ? ' active' : ''}`} aria-label="Color elegido" aria-pressed={isVariant} onClick={() => setShot('variant')}>
                <img src={variantImage(PRODUCT.slug, values3d, 480)} alt="" width="480" height="480" loading="lazy" />
              </button>
              <button type="button" className={`bkf-gallery-thumb bkf-gallery-thumb-3d${is3d ? ' active' : ''}`} aria-label="Ver el sillón en 3D" aria-pressed={is3d}
                onClick={open3d} onPointerEnter={loadProduct3d} onFocus={loadProduct3d}>
                <Icon name="cube" /> <span>3D</span>
              </button>
            </div>
            {is3d && <Product3DPanel slug={PRODUCT.slug} values={values3d} measures={measures} onMeasures={setMeasures} />}
          </div>
          <div className="bkf-info-col pdp-buy">
            <div className="bkf-price-box">
              <span className="bkf-price-name">Sillón BKF Premium</span>
              <span className="bkf-price">{formatPrice(PRODUCT) ?? 'Precio a consultar'}</span>
              <span className="bkf-price-note">{PRODUCT.price?.note ?? 'Te lo pasamos por WhatsApp según acabado, cantidad y zona de entrega'}</span>
            </div>
            {/* Un solo selector (antes había otro en el panel 3D y estas muestras agregaban al presupuesto con un
                toque): las opciones cambian el 3D y el botón agrega exactamente lo elegido. */}
            <div className="bkf-choose">
              <p className="bkf-typed">
                Se pide en{' '}
                {picked
                  ? <span className="typewriter-text" aria-live="polite">{variant}</span>
                  : <TypeWriter sequences={FINISHES} srText="negro mate, blanco crema, cromado, verde oliva o rojo Kappa" />}
              </p>
              <Product3DOptions slug={PRODUCT.slug} values={values3d} onChange={pickOption} />
            </div>
            <div className="bkf-actions" data-cta="sillon-bkf_actions" ref={actionsRef}>
              <a href={waPrice} target="_blank" rel="noopener noreferrer" className="btn-main btn-wa">
                <Icon name="whatsapp" /> Consultar precio
              </a>
              <button type="button" className="btn-outline" onClick={handleAdd}>
                <Icon name="plus" /> Agregar al presupuesto
              </button>
            </div>
            <TrustList />
            <p className="pdp-frame-only" data-cta="sillon-bkf_estructura">
              ¿Necesitás solo la estructura, sin el cuero?{' '}
              <a href={whatsappUrlFor(FRAME_ONLY_MESSAGE, '/sillon-bkf')} target="_blank" rel="noopener noreferrer">Cotizar la estructura BKF</a>
            </p>
          </div>
          <div className="pdp-details">
            <p>
              Taller Kappa fabrica y vende el sillón BKF, la clásica silla mariposa argentina, en hierro y cuero, en su taller de San Martín, Buenos Aires.{' '}
              <ShimmerText>Consultá la disponibilidad y pedí el presupuesto por WhatsApp</ShimmerText>, coordiná una visita al showroom (con turno) o retirá en el taller con coordinación previa; también enviamos a Capital Federal, GBA y todo el país.
            </p>
            <ul className="bkf-specs">
              {['Tapizado', 'Colores', 'Medidas', 'Uso'].map((label) => (
                <li key={label}><Icon name="check" /> <strong>{label}:</strong> {factOf(PRODUCT, label)}</li>
              ))}
            </ul>
          </div>
        </div>
        <BuyBar targetRef={actionsRef} name="Sillón BKF Premium" detail={variant} onAdd={handleAdd} waHref={waPrice} />
      </section>

      <VariantWall
        slug={PRODUCT.slug}
        selected={values3d}
        onPick={pickFromWall}
        cta="sillon-bkf_combinaciones"
        title="Las combinaciones del sillón BKF"
        lead="Cinco acabados de estructura y tres colores de cuero. Tocá una combinación para verla arriba y agregarla al presupuesto."
      />

      <section className="section-padding about-facts section-fade" aria-labelledby="como-comprar">
        <div>
          <h2 className="section-title" id="como-comprar">Cómo comprar un sillón BKF en Buenos Aires</h2>
          <p>
            {BUSINESS.legalName} fabrica el sillón BKF en su taller de {BUSINESS.address.street}, {BUSINESS.address.neighborhood}, {BUSINESS.address.locality} (provincia
            de Buenos Aires) y lo vende directo de fábrica a particulares y empresas. En el sitio no se compra ni se paga nada: se pide un presupuesto y el pedido se
            acuerda con el taller.
          </p>
          <ol className="buy-steps">
            <li><strong>Elegí el color de la estructura y del cuero</strong> y agregá el sillón al presupuesto.</li>
            <li><strong>Enviá el presupuesto por WhatsApp</strong>; podés sumar tu nombre y la zona de entrega.</li>
            <li><strong>Te respondemos con el precio final</strong> y el plazo de entrega.</li>
            <li><strong>Retirás el sillón en el taller</strong> (coordinando antes) o lo recibís por envío.</li>
          </ol>
          <p>
            Si es para un local o una empresa, mirá el <Link to="/mobiliario-comercial/">mobiliario comercial de hierro a medida</Link>. También podés
            escribirnos por el <Link to="/contacto/">formulario de contacto</Link> o conocer a la empresa en <Link to="/nosotros/">quiénes somos</Link>.
          </p>
        </div>
        <dl className="facts">
          <div><dt>Fabricante</dt><dd>{BUSINESS.legalName}</dd></div>
          <div><dt>Dónde se fabrica</dt><dd>{BUSINESS.address.neighborhood}, {BUSINESS.address.locality}, Buenos Aires</dd></div>
          <div><dt>Cómo se compra</dt><dd>Presupuesto por WhatsApp, sin pago online</dd></div>
          <div><dt>Showroom</dt><dd>{BUSINESS.showroom.short}</dd></div>
          <div><dt>Retiro en el taller</dt><dd>{BUSINESS.pickup.short}; {BUSINESS.hours.label}</dd></div>
          <div><dt>Plazo de entrega</dt><dd>Depende de la disponibilidad de stock; consultá por WhatsApp</dd></div>
        </dl>
      </section>

      <section className="bkf-about section-fade">
        <div className="bkf-about-inner">
          <h2>Sillón BKF de hierro y cuero hecho en San Martín</h2>
          <p>
            El <strong>sillón BKF</strong> (también llamado silla BKF, silla paleta, sillón mariposa o <em>butterfly chair</em>) es un diseño argentino de 1938:
            una estructura de hierro y un asiento de cuero tensado. El de Taller Kappa se fabrica en San Martín, Buenos Aires, siguiendo ese diseño.
          </p>
          <p>
            Va en un living, en una oficina o en un local, en interiores o bajo techo. Taller Kappa también hizo trabajos para
            YPF Full, McDonald&apos;s y Sandro: mirá el <Link to="/mobiliario-comercial/">mobiliario comercial de hierro a medida</Link> y los{' '}
            <Link to="/proyectos/">proyectos que hicimos</Link>.
          </p>
          <p>
            Para conocer el origen del diseño y cómo elegir uno, leé <Link to="/bkf/">qué es el sillón BKF: historia y características</Link>. Los
            cuidados de cada material están en <Link to="/garantia/">cuidados de los muebles</Link>.
          </p>

          <div className="bkf-history-grid">
            <div className="bkf-history-card">
              <Icon name="calendar-alt" />
              <h3>Diseño de 1938</h3>
              <p>Año de creación por Bonet, Kurchan y Ferrari Hardoy en Buenos Aires</p>
            </div>
            <div className="bkf-history-card">
              <Icon name="globe-americas" />
              <h3>En el MoMA</h3>
              <p>Incluido en la colección permanente del MoMA de Nueva York</p>
            </div>
            <div className="bkf-history-card">
              <Icon name="industry" />
              <h3>Fabricación propia</h3>
              <p>Fabricado en nuestro taller de San Martín, Bs. As.</p>
            </div>
            <div className="bkf-history-card">
              <Icon name="store" />
              <h3>Showroom con turno</h3>
              <p>Podés verlo antes de comprar, en el mismo taller</p>
            </div>
          </div>
        </div>
      </section>

      <section className="why-section section-fade" aria-labelledby="de-que-esta-hecho">
        <h2 className="section-title" id="de-que-esta-hecho">De qué está hecho el sillón BKF</h2>
        <ScrollText items={MADE_OF} />
      </section>

      <section className="bkf-comparison section-fade">
        <div className="bkf-about-inner">
          <h2>Ficha técnica del Sillón BKF Premium</h2>
          <p className="section-subtitle">Materiales, colores y medidas del sillón que fabrica Taller Kappa.</p>
          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <caption className="visually-hidden">Ficha técnica del Sillón BKF Premium</caption>
              <tbody>
                {PRODUCT.facts.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td className="our-col"><strong>{label === 'Precio' ? (formatPrice(PRODUCT) ?? value) : value}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Testimonials slug={PRODUCT.slug} id="sillon-bkf_testimonios" />

      <section className="section-padding section-fade">
        <div className="bkf-about-inner">
          <h2>Preguntas frecuentes sobre el Sillón BKF</h2>
          {/* <details> nativo: la respuesta está siempre en el HTML (la leen buscadores y asistentes) y no hace falta JS. */}
          {FAQ_ITEMS.map((f, i) => (
            <details key={f.q} className="bkf-faq-item" open={i === 0}>
              <summary><h3>{f.q}</h3><Icon name="chevron-down" className="faq-icon-right" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
          <p>
            Ver todas las <Link to="/faq/">preguntas frecuentes de Taller Kappa</Link>, conocé los{' '}
            <Link to="/garantia/">cuidados de los muebles</Link> o las{' '}
            <Link to="/envios/">zonas de envío</Link>.
          </p>
        </div>
      </section>

      <aside className="section-padding section-fade" aria-label="Otros productos de Taller Kappa">
        <div className="bkf-about-inner">
          <h2>Más productos BKF y bases de mesa</h2>
          <p>
            Del mismo diseño fabricamos el <Link to="/catalogo/banco-bkf/">Banco BKF</Link> y, para locales gastronómicos, la{' '}
            <Link to="/catalogo/base-de-mesa-flat/">Base de Mesa Flat</Link>. Todo el catálogo está en{' '}
            <Link to="/catalogo/asientos/">sillones y bancos BKF</Link> y <Link to="/catalogo/mesas/">bases de mesa de hierro</Link>.
          </p>
          <ul className="related-list">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={productHref(r)}>{r.name}</Link>
                <span>{r.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿Querés un sillón BKF?</h2>
          <p>Escribinos por WhatsApp con el color, la cantidad y la zona de entrega, y te respondemos con el precio y el plazo. Directo de fábrica, envíos a todo el país.</p>
          <div className="cta-btns" data-cta="sillon-bkf_cta_final">
            <a href={waPrice}
              target="_blank" rel="noopener noreferrer" className="btn-main">
              <Icon name="whatsapp" /> Pedir presupuesto por WhatsApp
            </a>
            <Link to="/catalogo/" className="btn-outline">
              <Icon name="th-large" /> Ver todos los productos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
