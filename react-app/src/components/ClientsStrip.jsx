import { Link } from 'react-router-dom';
import Icon from './Icon';
import { PROJECTS } from '../data/projects';

/**
 * Franja de clientes (confirmados por el dueño, data/projects.js). La usan la home, /mobiliario-comercial/ y /nosotros/.
 * Van los nombres, no los logos: decisión del dueño, 22/12/2026 (CONTEXTO_PROYECTO.md §5r).
 */
export default function ClientsStrip() {
  return (
    <section className="clients-strip" aria-label="Clientes de Taller Kappa">
      <div className="clients-strip-inner">
        <p>Hicimos trabajos para estas marcas</p>
        <ul className="clients-strip-names" role="list">
          {PROJECTS.map((p) => <li key={p.slug}>{p.brand}</li>)}
        </ul>
        <Link to="/proyectos/" className="clients-strip-link">Ver proyectos <Icon name="chevron-right" /></Link>
      </div>
    </section>
  );
}
