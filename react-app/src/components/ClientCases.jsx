import { Link } from 'react-router-dom';
import Icon from './Icon';
import { PROJECTS } from '../data/projects';
import { B2B_QUOTE_MESSAGE, whatsappUrlFor } from '../data/contact';

/**
 * Bloque para empresas: qué se fabricó para cada cliente (data/projects.js) y la salida para cotizar. Es la versión
 * corta de /proyectos/ (allá está el detalle). Los logos ya están en la franja de arriba de la home: acá va el texto,
 * para no repetirlos.
 */
export default function ClientCases({ path, id = 'empresas' }) {
  return (
    <section className="cases section-padding" aria-labelledby={`${id}-title`}>
      <div className="cases-head">
        <div>
          <p className="eyebrow">Para locales y empresas</p>
          <h2 className="section-title" id={`${id}-title`}>Qué fabricamos para cada cliente</h2>
          <p>
            Bases de mesa, sillas, bancos y estructuras de hierro para franquicias, locales gastronómicos y tiendas. Si tenés
            un proyecto, te pasamos la cotización por WhatsApp.
          </p>
        </div>
        <div className="cases-actions" data-cta={`${id}_b2b`}>
          <a href={whatsappUrlFor(B2B_QUOTE_MESSAGE, path)} target="_blank" rel="noopener noreferrer" className="btn-main btn-wa">
            <Icon name="whatsapp" /> Cotizar mobiliario comercial
          </a>
          <Link to="/proyectos/" className="btn-outline">Ver proyectos y clientes</Link>
        </div>
      </div>
      <ul className="cases-list" role="list">
        {PROJECTS.map((p) => (
          <li key={p.slug} className="case">
            <h3>{p.brand}</h3>
            <p className="case-what">{p.summary}</p>
            <p className="case-where">{p.where}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
