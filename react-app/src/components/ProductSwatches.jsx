import { PRODUCT_3D } from '../data/product3d';

// Cómo se cuenta cada opción en la tarjeta ("5 acabados y 3 colores de cuero"). Plural siempre: todas tienen 2 o más.
const COUNT_WORDS = { finish: 'acabados', leather: 'colores de cuero', height: 'alturas', column: 'columnas' };

/**
 * Muestras de color en las tarjetas de producto (home, catálogo, categorías y relacionados), como en los catálogos de
 * Fermob, Cuero o Blu Dot: los acabados de la estructura como puntos y, al lado, cuántas variantes hay. Sale de las
 * mismas opciones de la ficha (data/product3d.js): si se agrega un color allá, aparece acá.
 *
 * Los puntos son decorativos (el texto dice lo mismo). Número y palabra van en nodos separados: en inglés i18n/en.js
 * traduce la palabra y el número queda.
 */
export default function ProductSwatches({ slug }) {
  const cfg = PRODUCT_3D[slug];
  if (!cfg) return null;
  const swatch = cfg.options.find((o) => o.type === 'swatch');
  const counts = cfg.options.filter((o) => COUNT_WORDS[o.key]);
  return (
    <div className="card-swatches">
      {swatch && (
        <span className="card-swatch-dots" aria-hidden="true">
          {swatch.items.map((it) => <span key={it.name} className="card-swatch-dot" style={{ background: it.swatch }} />)}
        </span>
      )}
      <span className="card-swatch-count">
        {counts.map((o, i) => (
          <span key={o.key}>
            {i > 0 && <span>{i === counts.length - 1 ? ' y ' : ', '}</span>}
            <span>{o.items.length}</span> <span>{COUNT_WORDS[o.key]}</span>
          </span>
        ))}
      </span>
    </div>
  );
}
