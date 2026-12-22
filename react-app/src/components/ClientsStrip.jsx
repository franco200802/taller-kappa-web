import { Link } from 'react-router-dom';
import Icon from './Icon';
import Picture from './Picture';

const CLIENTS = [
  { src: '/images/logoypf.png', alt: 'YPF', w: 213, h: 60, wide: true },
  { src: '/images/mcdonaldslogo.png', alt: "McDonald's", w: 246, h: 205 },
  { src: '/images/burguerlogo.png', alt: 'Burger King', w: 215, h: 234 },
  { src: '/images/shelllogo.png', alt: 'Shell', w: 245, h: 206 },
  { src: '/images/sandrologo.png', alt: 'Sandro Paris', w: 211, h: 63, wide: true },
];

/** Franja de logos de clientes (confirmados por el dueño, data/projects.js). La usan la home y /mobiliario-comercial/. */
export default function ClientsStrip() {
  return (
    <section className="clients-strip" aria-label="Empresas que equipamos">
      <div className="clients-strip-inner">
        <p>Equipamos locales de estas marcas</p>
        <div className="clients-strip-logos">
          {CLIENTS.map((c) => (
            <Picture key={c.src} src={c.src} alt={c.alt} width={c.w} height={c.h} loading="lazy" className={c.wide ? 'logo-wide' : undefined} />
          ))}
        </div>
        <Link to="/proyectos/" className="clients-strip-link">Ver proyectos <Icon name="chevron-right" /></Link>
      </div>
    </section>
  );
}
