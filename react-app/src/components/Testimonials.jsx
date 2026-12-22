import { googleReviewUrl } from '../data/business';
import { testimonialsFor } from '../data/testimonials';

/**
 * Testimonios de clientes (data/testimonials.js) como citas grandes, con el del producto de la página primero. Antes
 * solo estaban en /nosotros/; todos los sitios de referencia muestran la prueba social cerca de la decisión de compra.
 * Sin estrellas ni puntaje: los clientes escribieron por WhatsApp, no calificaron. El enlace a la reseña de Google
 * se mide solo (review_click) con `location` = `${id}_review`.
 */
export default function Testimonials({ slug, id = 'testimonios' }) {
  const testimonials = testimonialsFor(slug);
  if (testimonials.length === 0) return null;
  return (
    <section className="quotes section-padding" aria-labelledby={`${id}-title`}>
      <h2 className="section-title" id={`${id}-title`}>Lo que dicen quienes nos eligen</h2>
      <p className="section-subtitle">Testimonios de clientes recibidos por WhatsApp.</p>
      <ul className="quotes-grid" role="list">
        {testimonials.map((t) => (
          <li key={t.id}>
            <figure className="quote">
              <blockquote><p>{t.text}</p></blockquote>
              <figcaption>{t.author}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="quotes-review">
        ¿Ya nos compraste? <a href={googleReviewUrl()} target="_blank" rel="noopener noreferrer" data-cta={`${id}_review`}>Dejanos tu reseña en Google</a>. Nos ayuda a que más gente nos encuentre.
      </p>
    </section>
  );
}
