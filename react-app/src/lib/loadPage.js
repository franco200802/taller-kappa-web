/**
 * Descarga de las páginas (chunks) cuando el sitio se actualiza con visitas adentro.
 *
 * Cada deploy cambia el nombre de los archivos y GitHub Pages borra los anteriores: a quien ya tenía el sitio abierto, la
 * página siguiente le daba 404, React desmontaba todo y quedaba la pantalla en blanco. Acá, si el archivo no baja, se
 * recarga la URL (que ya es la de la página pedida) una sola vez: llega el HTML nuevo con sus archivos y el presupuesto
 * sigue, porque está en sessionStorage. Si después de recargar vuelve a fallar (sin conexión), el error llega a
 * components/PageErrorBoundary.jsx.
 */
const KEY = 'kappa-page-reload';

export const loadPage = (loader) => () => loader().then(
  (page) => {
    try { sessionStorage.removeItem(KEY); } catch { /* storage bloqueado */ }
    return page;
  },
  (error) => {
    try {
      const { pathname } = window.location;
      if (sessionStorage.getItem(KEY) !== pathname) {
        sessionStorage.setItem(KEY, pathname);
        window.location.reload();
        return new Promise(() => {}); // la página se está recargando: no se resuelve ni se muestra el error
      }
    } catch { /* storage bloqueado: sin forma de saber si ya se recargó, se muestra el aviso */ }
    throw error;
  },
);
