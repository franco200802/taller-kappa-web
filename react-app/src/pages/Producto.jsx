import { useRef, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { useCart } from '../context/CartContext';
import Seo from '../components/Seo';
import { Breadcrumb } from '../components/PageHero';
import Picture from '../components/Picture';
import { BuyBar, TrustList, focusMissingOption } from '../components/ProductBuy';
import { Product3DOptions, Product3DPanel, Product3DViewer } from '../components/Product3D';
import Showroom3D from '../components/Showroom3D';
import VariantWall from '../components/VariantWall';
import { SOCIAL_IMAGE_SIZE, formatPrice, getCategory, getProductBySlug, ofName, priceQuestion, productHref, relatedProducts, socialImage, theName } from '../data/products';
import { PRODUCT_3D, canQuote, initialValues } from '../data/product3d';
import { hasVariantImages, variantImage } from '../data/variants';
import { whatsappUrlFor } from '../data/contact';
import { assetUrl } from '../lib/site';
import { trackEvent } from '../lib/analytics';
import { loadProduct3d } from '../lib/loadProduct3d';
import { faqNode, productId, productNode } from '../lib/schema';

/**
 * Foto del producto y, si tiene modelo 3D (data/product3d.js), la miniatura "3D" con el visor. Si además tiene imágenes
 * por combinación (data/variants.js), la miniatura del color elegido. Arranca en la foto, igual que el HTML
 * prerenderizado. El estado lo maneja FichaMain (las opciones se eligen en la columna de datos).
 * `view`: 'photo', 'variant' (render de la combinación elegida) o '3d'.
 */
function FichaGallery({ product, cfg, view, values, measures, onView, onMeasures }) {
  // Las fotos verticales (la base de mesa es 2:3) van en una caja 3:4 para que no se vean recortadas (ver global.css).
  const photo = (
    <Picture src={product.image} alt={product.alt} width={product.imageWidth} height={product.imageHeight} loading="eager" fetchPriority="high" sizes="(max-width: 860px) calc(100vw - 32px), 640px"
      className={product.imageHeight > product.imageWidth ? 'is-portrait' : undefined} />
  );
  if (!cfg) return photo;
  const renders = hasVariantImages(product.slug);
  const is3d = view === '3d';
  const isVariant = renders && view === 'variant';
  const variant = cfg.describe(values);
  let main = photo;
  if (is3d) main = <Product3DViewer slug={product.slug} values={values} measures={measures} />;
  else if (isVariant) main = <img className="gallery-render" src={variantImage(product.slug, values, 1080)} alt={`${product.name}: ${variant} (render 3D)`} width="1080" height="1080" />;
  return (
    <>
      <figure className="bkf-gallery-main">
        {main}
        {is3d && <figcaption>{cfg.caption(values)}</figcaption>}
        {isVariant && <figcaption>{`Render 3D: ${variant}`}</figcaption>}
      </figure>
      <div className="bkf-gallery-thumbs" role="group" aria-label="Foto y modelo 3D">
        <button type="button" className={`bkf-gallery-thumb${!is3d && !isVariant ? ' active' : ''}`} aria-label="Foto del producto" aria-pressed={!is3d && !isVariant} onClick={() => onView('photo')}>
          <Picture src={product.image} alt="" width={product.imageWidth} height={product.imageHeight} loading="lazy" sizes="88px" />
        </button>
        {renders && (
          <button type="button" className={`bkf-gallery-thumb bkf-gallery-thumb-render${isVariant ? ' active' : ''}`} aria-label="Color elegido" aria-pressed={isVariant} onClick={() => onView('variant')}>
            <img src={variantImage(product.slug, values, 480)} alt="" width="480" height="480" loading="lazy" />
          </button>
        )}
        <button type="button" className={`bkf-gallery-thumb bkf-gallery-thumb-3d${is3d ? ' active' : ''}`} aria-label="Ver en 3D" aria-pressed={is3d}
          onClick={() => onView('3d')} onPointerEnter={loadProduct3d} onFocus={loadProduct3d}>
          <Icon name="cube" /> <span>3D</span>
        </button>
      </div>
      {is3d && <Product3DPanel measures={measures} onMeasures={onMeasures} />}
    </>
  );
}

/**
 * Parte de arriba de la ficha: la caja de compra. Galería a la izquierda (fija en escritorio) y, a la derecha, el
 * título, el precio, las opciones y "Agregar al presupuesto", todo en la primera pantalla (antes el h1 y la
 * definición empujaban el botón a y = 1.258 px en 1440 x 900). La definición del producto (la frase citable) y las
 * especificaciones siguen en el HTML, debajo de los botones.
 *
 * Si el producto tiene 3D, sus opciones (acabado, cuero, altura…) son un solo selector, junto a "Agregar al
 * presupuesto": cambian el 3D (con la foto a la vista, pasa al 3D) y el botón agrega exactamente lo elegido. Va con
 * `key={slug}`: al pasar a otro producto vuelve a la foto y a las opciones iniciales.
 */
function FichaMain({ product, path, category }) {
  const { addToCart } = useCart();
  const cfg = PRODUCT_3D[product.slug];
  const sectionRef = useRef(null);
  const actionsRef = useRef(null);
  const [view, setView] = useState('photo');
  const [values, setValues] = useState(() => (cfg ? initialValues(cfg) : {}));
  const [measures, setMeasures] = useState(true);
  const [picked, setPicked] = useState(false); // eligió una opción: el WhatsApp la nombra
  const galleryRef = useRef(null);
  const quoteReady = !cfg || canQuote(cfg, values);
  const variant = cfg ? cfg.describe(values) : 'Negro Mate';
  const renders = hasVariantImages(product.slug);
  const add = () => addToCart(product, variant);
  const waPrice = whatsappUrlFor(priceQuestion(product, picked && quoteReady && variant), path);
  const onView = (to) => {
    if (to === '3d' && view !== '3d') trackEvent('view_3d', { item_name: product.name, location: 'ficha_galeria', page_path: `${path}/` });
    setView(to);
  };
  // Elegir una opción la muestra: con imágenes por combinación, el render (al instante, sin three.js); si no (la base,
  // cuyas opciones son medidas), el 3D. Si el 3D ya está abierto, el modelo cambia ahí mismo.
  const pickOption = (update) => {
    setValues(update);
    setPicked(true);
    if (view !== '3d') onView(renders ? 'variant' : '3d');
  };
  const pickFromWall = (names) => {
    pickOption((v) => ({ ...v, ...names }));
    trackEvent('pick_variant', { item_name: product.name, color: cfg.describe({ ...values, ...names }), location: 'ficha_combinaciones', page_path: `${path}/` });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    galleryRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  };
  return (
    <>
    <section ref={sectionRef} className="bkf-product-section section-padding pdp" aria-labelledby="pdp-title">
      <Breadcrumb current={product.name} trail={[{ to: '/catalogo/', label: 'Catálogo' }, { to: `/catalogo/${category.slug}/`, label: category.name }]} />
      <div className="bkf-product-grid pdp-grid">
        <header className="pdp-head">
          <p className="eyebrow">{category.name}{product.badge && <> · {product.badge}</>}</p>
          <h1 id="pdp-title">{product.heading ?? product.name}</h1>
          <p className="bkf-tagline">{product.desc}</p>
        </header>
        <div className="bkf-img-col pdp-media" ref={galleryRef}>
          <FichaGallery product={product} cfg={cfg} view={view} values={values} measures={measures} onView={onView} onMeasures={setMeasures} />
        </div>
        <div className="bkf-info-col pdp-buy">
          <div className="bkf-price-box">
            <span className="bkf-price-name">{product.name}</span>
            <span className="bkf-price">{formatPrice(product) ?? 'Precio a consultar'}</span>
            <span className="bkf-price-note">{product.price?.note ?? 'Te lo pasamos por WhatsApp en el día, según acabado, cantidad y zona de entrega'}</span>
          </div>
          {cfg && <Product3DOptions slug={product.slug} values={values} onChange={pickOption} />}
          <div className="bkf-actions" data-cta="ficha_actions" ref={actionsRef}>
            <a href={waPrice} target="_blank" rel="noopener noreferrer" className="btn-main btn-wa">
              <Icon name="whatsapp" /> Consultar precio
            </a>
            <button type="button" className="btn-outline" disabled={!quoteReady} onClick={add}>
              <Icon name="plus" /> {quoteReady ? 'Agregar al presupuesto' : 'Elegí la altura y el diámetro'}
            </button>
          </div>
          <TrustList />
        </div>
        <div className="pdp-details">
          <p>{product.definition}</p>
          {product.specs?.length > 0 && (
            <ul className="bkf-specs">
              {product.specs.map((s) => (
                <li key={s}><Icon name="check" /> {s}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <BuyBar targetRef={actionsRef} name={product.name} detail={quoteReady ? variant : 'Elegí la altura y la columna'} ready={quoteReady}
        onAdd={add} onChoose={() => focusMissingOption(sectionRef.current)} waHref={waPrice} />
    </section>
    {renders && (
      <VariantWall
        slug={product.slug}
        selected={values}
        onPick={pickFromWall}
        cta="ficha_combinaciones"
        title={`Las combinaciones ${ofName(product)}`}
        lead="Cinco acabados de estructura y tres colores de cuero. Tocá una combinación para verla arriba y agregarla al presupuesto."
      />
    )}
    </>
  );
}

/**
 * Para locales y empresas: la prueba de un cliente real, las condiciones por cantidad y un WhatsApp que deja
 * escritos los datos para cotizar. Solo en los productos con `business` (data/products.js). Las consultas por
 * WhatsApp del sitio salen sobre todo de las páginas para locales, y la ficha no lo decía. `data-cta` mide el botón
 * (whatsapp_click con location 'ficha_empresas').
 */
function ProductBusiness({ product, path }) {
  const { heading, proof, terms, cta, message } = product.business;
  return (
    <section className="section-padding section-fade" aria-labelledby="ficha-empresas">
      <div className="bkf-about-inner">
        <h2 id="ficha-empresas">{heading}</h2>
        <p>{proof} {terms}</p>
        <p>
          Para equipar todo el local, mirá el <Link to="/mobiliario-comercial/">mobiliario comercial de hierro a medida</Link>.
        </p>
        <div className="cta-btns" data-cta="ficha_empresas">
          <a href={whatsappUrlFor(message, path)} target="_blank" rel="noopener noreferrer" className="btn-main btn-wa">
            <Icon name="whatsapp" /> {cta}
          </a>
          <Link to="/proyectos/" className="btn-outline">Ver proyectos y clientes</Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Página individual de producto — URL propia, indexable y prerenderizada
 * en /catalogo/:slug. Reutiliza la misma fuente de datos que Catalogo.jsx
 * para no duplicar contenido.
 */
export default function Producto() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  // Un producto con URL propia (el Sillón BKF vive en su landing) no tiene ficha acá.
  if (product?.path) return <Navigate to={productHref(product)} replace />;

  if (!product) {
    return (
      <section className="section-padding" style={{ minHeight: '60vh' }}>
        <Seo
          title="Producto no encontrado | Taller Kappa"
          description="El producto que buscás no existe o ya no está disponible."
          path={`/catalogo/${slug ?? ''}`}
          noindex
        />
        <h1>Producto no encontrado</h1>
        <p>El producto que buscás no existe o ya no está disponible.</p>
        <p><Link to="/catalogo/">Ver catálogo completo</Link></p>
      </section>
    );
  }

  const category = getCategory(product.category);
  const path = `/catalogo/${product.slug}`;
  const related = relatedProducts(product);
  const faq = faqNode(product.faq ?? [], path);
  const waPrice = whatsappUrlFor(priceQuestion(product), path);

  return (
    <>
      <Seo
        title={product.seoTitle}
        description={product.seoDescription}
        path={path}
        image={assetUrl(socialImage(product))}
        imageWidth={SOCIAL_IMAGE_SIZE.width}
        imageHeight={SOCIAL_IMAGE_SIZE.height}
        imageAlt={product.alt}
        type="product"
        mainEntity={productId(product.slug)}
        about={[productId(product.slug)]}
        breadcrumb={[
          { name: 'Inicio', path: '/' },
          { name: 'Catálogo', path: '/catalogo' },
          { name: category.name, path: `/catalogo/${category.slug}` },
          { name: product.name, path },
        ]}
        jsonLd={[productNode(product), ...(product.faq?.length ? [faq] : [])]}
      />
      <article aria-label={`Ficha de ${product.name}`}>
      <FichaMain key={product.slug} product={product} path={path} category={category} />

      {/* El producto en 3D que cambia con el scroll (three.js se descarga recién al acercarse a esta sección). */}
      {PRODUCT_3D[product.slug] && <Showroom3D key={product.slug} slug={product.slug} location="ficha_showroom" cta="ficha_3d_showroom" />}

      <section className="bkf-comparison section-fade">
        <div className="bkf-about-inner">
          <h2>Ficha técnica {ofName(product)}</h2>
          <p className="section-subtitle">Datos del producto tal como los fabrica Taller Kappa en San Martín, Buenos Aires.</p>
          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <caption className="visually-hidden">Ficha técnica {ofName(product)}</caption>
              <tbody>
                {product.facts.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td className="our-col"><strong>{label === 'Precio' ? (formatPrice(product) ?? value) : value}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {product.business && <ProductBusiness product={product} path={path} />}

      {product.faq?.length > 0 && (
        <section className="section-padding section-fade">
          <div className="bkf-about-inner">
            <h2>Preguntas sobre {theName(product)}</h2>
            {product.faq.map(({ q, a }) => (
              <div key={q} className="bkf-faq-item">
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
            <p>
              Más preguntas en las <Link to="/faq/">preguntas frecuentes de Taller Kappa</Link>
              {product.category === 'asientos' && <>, el <Link to="/sillon-bkf/">Sillón BKF Premium</Link> o la guía <Link to="/bkf/">qué es el sillón BKF: historia y cómo elegir uno</Link></>}.
            </p>
          </div>
        </section>
      )}
      </article>

      <aside className="section-padding section-fade" aria-label="Otros productos de Taller Kappa">
        <div className="bkf-about-inner">
          <h2>Otros productos de Taller Kappa</h2>
          <ul className="related-list">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={productHref(r)}>{r.name}</Link>
                <span>{r.desc}</span>
              </li>
            ))}
          </ul>
          <p>
            Ver todos los productos de la categoría <Link to={`/catalogo/${category.slug}/`}>{category.heading.charAt(0).toLowerCase() + category.heading.slice(1)}</Link> o
            el <Link to="/catalogo/">catálogo completo de sillones, bancos y bases de mesa</Link>.
          </p>
        </div>
      </aside>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿Querés cotizar {theName(product)}?</h2>
          <p>Escribinos por WhatsApp con la cantidad, el color y la zona de entrega, y te enviamos el presupuesto.</p>
          <div className="cta-btns" data-cta="ficha_cta_final">
            <a href={waPrice} target="_blank" rel="noopener noreferrer" className="btn-main">
              <Icon name="whatsapp" /> Consultar precio
            </a>
            <Link to="/envios/" className="btn-outline">
              <Icon name="truck" /> Zonas y tiempos de envío
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
