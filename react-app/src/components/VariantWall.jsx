import { Link } from 'react-router-dom';
import { getProductBySlug } from '../data/products';
import { PRODUCT_3D } from '../data/product3d';
import { variantImage, variantRows } from '../data/variants';

const namesOf = (picks) => Object.fromEntries(Object.entries(picks).map(([k, v]) => [k, v.name]));

/**
 * Todas las combinaciones de color de un producto en una grilla: una fila por color de cuero y un acabado por columna
 * (como las cartas de colores de ProyectoBKF, Calmachicha o Carl Hansen). Las imágenes son renders del modelo 3D a
 * escala (data/variants.js) y lo dice el texto de la sección.
 *
 * - En la ficha (`onPick`), cada combinación es un botón que la elige: la galería la muestra y "Agregar al
 *   presupuesto" agrega exactamente esa.
 * - En otra página (`to`), cada combinación lleva a la ficha con la combinación elegida (estado de la navegación:
 *   la ficha la aplica después de montar, así la hidratación no cambia).
 *
 * Todo el contenido está en el HTML prerenderizado; las imágenes cargan diferidas.
 */
export default function VariantWall({ slug, selected, onPick, to, id = 'combinaciones', title, lead, cta }) {
  const product = getProductBySlug(slug);
  const cfg = PRODUCT_3D[slug];
  const rows = variantRows(slug);
  if (!cfg || rows.length === 0) return null;
  return (
    <section className="variant-wall section-padding" aria-labelledby={`${id}-title`} id={id}>
      <div className="variant-wall-head">
        <h2 className="section-title" id={`${id}-title`}>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
      <div className="variant-rows" data-cta={cta} data-item={product.name}>
        {rows.map((row) => (
          <div className="variant-row" key={row.key}>
            {row.item && (
              <p className="variant-row-label">
                <span className="variant-row-dot" style={{ background: row.item.swatch }} aria-hidden="true" />
                {`Cuero ${row.item.name.toLowerCase()}`}
              </p>
            )}
            <ul className="variant-grid" role="list">
              {row.combos.map(({ picks }) => {
                const names = namesOf(picks);
                const variant = cfg.describe(names);
                const active = !!selected && Object.entries(names).every(([k, v]) => selected[k] === v);
                const body = (
                  <>
                    <span className="variant-img">
                      <img src={variantImage(slug, names, 480)} alt="" width="480" height="480" loading="lazy" decoding="async" />
                    </span>
                    <span className="variant-name">{picks.finish.name}</span>
                  </>
                );
                return (
                  <li key={variant}>
                    {onPick ? (
                      <button type="button" className={`variant-tile${active ? ' is-active' : ''}`} aria-pressed={active} aria-label={variant} onClick={() => onPick(names)}>
                        {body}
                      </button>
                    ) : (
                      <Link className="variant-tile" to={to} state={{ variant: names }} aria-label={variant}>{body}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="variant-note">
        Imágenes generadas con el modelo 3D a escala: el tono del cuero real puede variar. También fabricamos en el color que necesites.
      </p>
    </section>
  );
}
