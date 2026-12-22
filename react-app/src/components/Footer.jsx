import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';
import LogoMark from './LogoMark';
import { CONTACT_EMAIL, GENERAL_MESSAGE, WHATSAPP_DISPLAY, whatsappUrlFor } from '../data/contact';
import { BUSINESS, addressLine } from '../data/business';

// Enlaces del pie, agrupados como en los sitios de referencia (antes era una sola lista de 13): las mismas páginas.
const FOOTER_GROUPS = [
  { title: 'Productos', links: [
    { to: '/catalogo/', label: 'Catálogo' },
    { to: '/sillon-bkf/', label: 'Sillón BKF' },
    { to: '/catalogo/asientos/', label: 'Sillones y bancos BKF' },
    { to: '/catalogo/mesas/', label: 'Bases de mesa' },
  ] },
  { title: 'Empresas', links: [
    { to: '/mobiliario-comercial/', label: 'Mobiliario comercial' },
    { to: '/proyectos/', label: 'Proyectos y clientes' },
  ] },
  { title: 'Ayuda', links: [
    { to: '/envios/', label: 'Envíos' },
    { to: '/garantia/', label: 'Cuidados de los muebles' },
    { to: '/faq/', label: 'Preguntas frecuentes' },
    { to: '/bkf/', label: 'Qué es el sillón BKF' },
  ] },
  { title: 'Taller Kappa', links: [
    { to: '/', label: 'Inicio' },
    { to: '/nosotros/', label: 'Nosotros' },
    { to: '/contacto/', label: 'Contacto' },
  ] },
];

/**
 * Mapa de Google Maps que se monta recién cuando el footer entra en pantalla.
 * Antes el <iframe> (aun con loading="lazy") se descargaba en casi cualquier
 * página —son cortas, el footer queda dentro de la distancia de precarga— y
 * traía ~360 kB de JS de Google que competían con el render inicial. El estado
 * arranca en false igual en el prerender y en el cliente, así que la
 * hidratación no cambia; el contenedor ya tiene alto fijo (sin CLS).
 */
function LazyMap() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setShow(true); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShow(true); io.disconnect(); }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="footer-map" ref={ref}>
      <a className="footer-map-link" href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer">
        <span>Abrir en Google Maps</span>
      </a>
      {show && (
        <iframe
          src={`https://maps.google.com/maps?q=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
          title="Ubicación Taller Kappa en Google Maps"
          sandbox="allow-scripts allow-popups"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer id="contacto" aria-label="Información de contacto">
      <div className="footer-content">
        <div className="footer-col">
          <span className="footer-logo"><LogoMark /> Taller Kappa</span>
          <address className="footer-info">
            <p><strong>Fábrica &amp; Showroom</strong></p>
            <p><Icon name="map-marker-alt" /> {addressLine()}</p>
            <p><Icon name="clock" /> <span>{BUSINESS.hours.label}. Showroom: {BUSINESS.showroom.short}. {BUSINESS.pickup.short}.</span></p>
            <p><Icon name="truck" /> <span>Entregas en San Martín, Capital Federal, Gran Buenos Aires y todo el país. <Link to="/envios/">Zonas de envío</Link></span></p>
            <p><Icon name="whatsapp" /> <a href={whatsappUrlFor(GENERAL_MESSAGE, pathname)} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY}</a></p>
            <p><Icon name="envelope" /> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p><Icon name="instagram" /> <a href={BUSINESS.instagram.url} target="_blank" rel="me noopener noreferrer" aria-label={`Instagram de Taller Kappa: ${BUSINESS.instagram.handle}`}>{BUSINESS.instagram.handle}</a></p>
          </address>
        </div>
        <div className="footer-col">
          <LazyMap />
        </div>
      </div>
      <nav className="footer-nav" aria-label="Páginas del sitio">
        {FOOTER_GROUPS.map((g) => (
          <div key={g.title} className="footer-nav-group">
            <p className="footer-nav-title">{g.title}</p>
            {g.links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>)}
          </div>
        ))}
      </nav>
      <p className="footer-copy">© {__BUILD_YEAR__} {BUSINESS.legalName} Todos los derechos reservados. Fotos de producto ilustrativas: el fondo fue editado digitalmente.</p>
    </footer>
  );
}
