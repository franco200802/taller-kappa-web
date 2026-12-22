import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import { whatsappUrlFor } from '../data/contact';

/**
 * /garantia/ — cuidados de cada material. La URL se conserva (está enlazada e indexada). Las condiciones de garantía se
 * publican solo con los términos exactos confirmados por el dueño (decisión del 22/12/2026, CONTEXTO_PROYECTO.md §5r).
 */
const CARE = [
  { n: 1, title: 'Hierro pintado', ok: ['Limpiar con un paño húmedo', 'Secar bien después de limpiar'], no: ['No usar productos abrasivos ni virulana', 'Evitar la lluvia directa'] },
  { n: 2, title: 'Hierro cromado', ok: ['Limpiar con un paño suave', 'Secar bien después de limpiar'], no: ['No usar productos ácidos', 'No dejar en exteriores húmedos'] },
  { n: 3, title: 'Cuero', ok: ['Limpiar con un paño seco o apenas húmedo'], no: ['No exponer al sol directo por períodos prolongados', 'No usar alcohol ni solventes'] },
];

export default function Garantia() {
  return (
    <>
      <Seo
        title="Cuidados de Muebles de Hierro y Cuero | Taller Kappa"
        description="Cómo cuidar los muebles de hierro y cuero de Taller Kappa: limpieza del hierro pintado, del cromado y del cuero, qué evitar y dónde conviene usarlos."
        path="/garantia"
        breadcrumb={[{ name: 'Inicio', path: '/' }, { name: 'Cuidados', path: '/garantia' }]}
      />
      <PageHero
        title="Cuidados de muebles de hierro y cuero"
        lead="Cómo limpiar el hierro pintado, el cromado y el cuero, y qué conviene evitar. Recomendamos usar los muebles en interiores o bajo techo."
        current="Cuidados"
      />

      <section className="care-section section-fade">
        <h2 className="section-title">Cuidados de cada material</h2>
        <p className="section-subtitle">Si tu mueble combina hierro y cuero, seguí los consejos de los dos.</p>

        <div className="care-grid">
          {CARE.map((c) => (
            <div className="care-card" key={c.title}>
              <div className="care-number">{c.n}</div>
              <h3>{c.title}</h3>
              <ul>
                {c.ok.map((t) => <li key={t}><Icon name="check-circle" /> {t}</li>)}
                {c.no.map((t) => <li key={t}><Icon name="times-circle" /> {t}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section section-fade">
        <div className="cta-box">
          <h2>¿Tenés una consulta sobre tu mueble?</h2>
          <p>Escribinos por WhatsApp y contanos qué producto es. Si podés, sumá una foto.</p>
          <div className="cta-btns">
            <a href={whatsappUrlFor('Hola, tengo una consulta sobre un mueble que compré.\nQué producto es: ', '/garantia')}
              target="_blank" rel="noopener noreferrer" className="btn-main">
              <Icon name="whatsapp" /> Escribir por WhatsApp
            </a>
            <Link to="/faq/" className="btn-outline">
              <Icon name="question-circle" /> Preguntas frecuentes
            </Link>
          </div>
          <p className="cta-links">
            Ver el <Link to="/catalogo/">catálogo completo</Link> o{' '}
            <Link to="/contacto/">contactanos</Link> por cualquier consulta.
          </p>
        </div>
      </section>
    </>
  );
}
