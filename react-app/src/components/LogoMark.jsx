/**
 * Isotipo de Taller Kappa: la base de mesa (disco, columna y pie) con los dos trazos, rojo y negro, que la rodean.
 * Redibujado en SVG desde public/images/logo-taller-kappa.jpg, el logo que usa el Perfil de Empresa de Google: así el
 * sitio y la ficha de Google muestran la misma marca.
 *
 * Los trazos tienen grosor fijo en pantalla (vector-effect: non-scaling-stroke, grosor en `--logo-stroke`): escalados
 * con el dibujo, a 40 px de alto medían 0,6 px y desaparecían. Decorativo: el nombre de la marca va siempre al lado,
 * como texto.
 */
export default function LogoMark({ className }) {
  return (
    <svg className={`logo-mark${className ? ` ${className}` : ''}`} viewBox="60 95 900 815" aria-hidden="true" focusable="false">
      <ellipse className="logo-mark-fill" cx="397" cy="190" rx="172" ry="31" />
      <ellipse className="logo-mark-fill" cx="655" cy="866" rx="285" ry="46" />
      <path className="logo-mark-line" d="M356 852V268a47 47 0 0 1 94 0v570" />
      <path className="logo-mark-line" d="M85 293c245 49 605 43 777-25 38-16 38-46-10-57-162-43-432-61-632-53" />
      <path className="logo-mark-line logo-mark-red" d="M100 267c240 47 590 39 760-29 36-16 33-44-12-54-158-42-418-64-610-59" />
    </svg>
  );
}
