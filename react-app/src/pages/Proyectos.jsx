import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import { B2B_QUOTE_MESSAGE, projectQuoteMessage, whatsappUrlFor } from '../data/contact';
import { ORG_ID } from '../lib/schema';
import { PROJECTS } from '../data/projects';

// Clientes y proyectos: fuente única en data/projects.js (también los muestra la home).

const PATH = '/proyectos';

export default function Proyectos() {
  return (
    <>
      <Seo
        title="Proyectos y Clientes: Mobiliario de Hierro para Locales | Taller Kappa"
        description="Proyectos de Taller Kappa: mobiliario de hierro fabricado para locales de YPF Full, McDonald's, Burger King, Shell Select y Sandro. Qué se entregó a cada cliente."
        path="/proyectos"
        about={[ORG_ID]}
        breadcrumb={[{ name: 'Inicio', path: '/' }, { name: 'Proyectos', path: '/proyectos' }]}
      />
      <PageHero
        title="Proyectos y clientes de Taller Kappa"
        lead="Mobiliario de hierro fabricado a medida para locales y franquicias de YPF Full, McDonald's, Burger King, Shell Select y Sandro."
        current="Proyectos"
      >
        {/* Antes el único botón para cotizar estaba al final de la página. Como en /mobiliario-comercial/, la salida va arriba
            y el mensaje termina con la URL, así el taller sabe de qué página vino la consulta. */}
        <div className="page-hero-actions" data-cta="proyectos_hero">
          <a href={whatsappUrlFor(B2B_QUOTE_MESSAGE, PATH)} target="_blank" rel="noopener noreferrer" className="btn-main btn-wa">
            <Icon name="whatsapp" /> Pedir cotización por WhatsApp
          </a>
          <Link to="/mobiliario-comercial/" className="btn-outline">Ver mobiliario comercial</Link>
        </div>
      </PageHero>

      <section className="projects-section section-padding section-fade">
        <h2 className="section-title">Clientes y proyectos</h2>
        <p style={{ marginBottom: 32 }}>
          Estos son los trabajos que Taller Kappa hizo para locales y franquicias. Si buscás qué fabricamos para empresas y cómo se pide, mirá el{' '}
          <Link to="/mobiliario-comercial/">mobiliario comercial de hierro a medida</Link>; si tenés un proyecto, <Link to="/contacto/">contactanos</Link> y te asesoramos.
        </p>

        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <article className="project-card" key={p.brand}>
              <div className="project-card-img">
                <img src={p.logo} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
              </div>
              <div className="project-card-body">
                <h3>{p.brand}</h3>
                <p className="project-tag"><Icon name="map-marker-alt" /> {p.where}</p>
                <p>{p.desc}</p>
                <ul className="project-specs">
                  {p.specs.map((s) => (
                    <li key={s}><Icon name="check" /> {s}</li>
                  ))}
                </ul>
                <div className="project-actions" data-cta={`proyecto_${p.slug}`}>
                  <a href={whatsappUrlFor(projectQuoteMessage(p.brand), PATH)} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    <Icon name="whatsapp" /> Cotizar algo similar
                  </a>
                  <Link to={p.related.to}>{p.related.label}</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿Querés equipar tu local o empresa?</h2>
          <p>Trabajamos con franquicias, restaurantes, bares, hoteles y oficinas. Pedí tu cotización sin compromiso.</p>
          <div className="cta-btns" data-cta="proyectos_cta_final">
            <a href={whatsappUrlFor(B2B_QUOTE_MESSAGE, PATH)}
              target="_blank" rel="noopener noreferrer" className="btn-main">
              <Icon name="whatsapp" /> Cotizar por WhatsApp
            </a>
            <Link to="/mobiliario-comercial/" className="btn-outline">
              <Icon name="th-large" /> Ver mobiliario comercial
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
