import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { useState } from 'react';
import Seo from '../components/Seo';
import { faqNode } from '../lib/schema';
import PageHero from '../components/PageHero';
import { FAQS } from '../data/faq';
import { BUSINESS } from '../data/business';
import { GENERAL_MESSAGE, whatsappUrlFor } from '../data/contact';

function FaqItem({ f }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button type="button" className="faq-question" aria-expanded={open} aria-controls={`faq-answer-${f.id}`}
        onClick={() => setOpen((o) => !o)}>
        <span>{f.question}</span>
        <Icon name="chevron-down" className="faq-icon-right" />
      </button>
      <div className="faq-answer" id={`faq-answer-${f.id}`}><p>{f.answer}</p></div>
    </div>
  );
}

export default function FAQ() {

  return (
    <>
      <Seo
        title="Preguntas Frecuentes: Sillón BKF, Precios y Envíos | Taller Kappa"
        description="Respuestas sobre Taller Kappa: qué fabrica, dónde está, sillón BKF, banco y base de mesa, mobiliario comercial, precios, envíos, medios de pago y contacto."
        path="/faq"
        breadcrumb={[{ name: 'Inicio', path: '/' }, { name: 'Preguntas Frecuentes', path: '/faq' }]}
        jsonLd={faqNode(FAQS.map((f) => ({ q: f.question, a: f.answer })), '/faq')}
      />
      <PageHero
        title="Preguntas frecuentes sobre Taller Kappa y los sillones BKF"
        lead="Quiénes somos, qué fabricamos, precios, envíos y medios de pago."
        current="Preguntas frecuentes"
      />
      <section className="section-padding">
        <div id="faq">
          {FAQS.map((f) => <FaqItem key={f.id} f={f} />)}
        </div>
        <p style={{ marginTop: 24 }}>
          Más información: <Link to="/bkf/">qué es el sillón BKF</Link>, <Link to="/sillon-bkf/">cómo comprar el sillón BKF</Link>, el{' '}
          <Link to="/catalogo/">catálogo de sillones, bancos y bases de mesa</Link> y el{' '}
          <Link to="/mobiliario-comercial/">mobiliario comercial a medida</Link>.
        </p>
      </section>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿No encontraste lo que buscabas?</h2>
          <p>Escribinos por WhatsApp con tu consulta. Atendemos {BUSINESS.hours.label}.</p>
          <div className="cta-btns" data-cta="faq_cta_final">
            <a href={whatsappUrlFor(GENERAL_MESSAGE, '/faq')} target="_blank" rel="noopener noreferrer" className="btn-main">
              <Icon name="whatsapp" /> Escribir por WhatsApp
            </a>
            <Link to="/contacto/" className="btn-outline">Contactanos</Link>
          </div>
        </div>
      </section>
    </>
  );
}
