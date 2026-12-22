/**
 * Preguntas frecuentes generales — fuente única de /faq/ (lista visible y
 * FAQPage) y de la sección de preguntas de llms.txt (scripts/prerender.js).
 *
 * Cada respuesta usa datos que ya publica el sitio (ver data/business.js y
 * data/products.js). Van en texto plano porque son también el `text` del
 * FAQPage. La dirección, el horario, el showroom y el retiro salen de
 * data/business.js.
 */
import { BUSINESS, addressLine } from './business.js';

export const FAQS = [
  { id: '1', question: '¿Qué es Taller Kappa?', answer: 'Taller Kappa S.R.L. es una fábrica de muebles de hierro y cuero ubicada en Villa Chacabuco, San Martín, provincia de Buenos Aires, Argentina. Fabrica sillones BKF, bancos BKF y bases de mesa para particulares, empresas y locales gastronómicos.' },
  { id: '2', question: '¿Dónde está Taller Kappa?', answer: `En ${addressLine()}. Atendemos ${BUSINESS.hours.label}. ${BUSINESS.showroom.short}; ${BUSINESS.pickup.short.toLowerCase()}.` },
  { id: '3', question: '¿Qué es un sillón BKF?', answer: 'El sillón BKF (también conocido como silla paleta o butterfly chair) es un diseño de 1938 creado por Antonio Bonet, Juan Kurchan y Jorge Ferrari Hardoy. En Taller Kappa lo fabricamos con estructura de hierro y funda de cuero.' },
  { id: '3b', question: '¿Qué significa BKF y quién lo creó?', answer: 'BKF son las iniciales de los apellidos de sus creadores: los arquitectos Antonio Bonet, Juan Kurchan y Jorge Ferrari Hardoy, que lo crearon a fines de 1938 en Buenos Aires. También se lo conoce como silla mariposa o butterfly chair.' },
  { id: '4', question: '¿Dónde comprar un sillón BKF en Buenos Aires?', answer: `En Taller Kappa, fábrica ubicada en ${addressLine()}. Podés consultar stock y coordinar tu compra por WhatsApp o por teléfono al ${BUSINESS.phoneDisplay}. ${BUSINESS.showroom.text}` },
  { id: '4b', question: '¿Se puede visitar el showroom?', answer: `Sí. ${BUSINESS.showroom.text} Atendemos ${BUSINESS.hours.label}.` },
  { id: '4c', question: '¿Se puede retirar el pedido en el taller?', answer: `Sí. ${BUSINESS.pickup.text}` },
  { id: '5', question: '¿Taller Kappa fabrica sus propios sillones BKF?', answer: 'Sí. Taller Kappa fabrica los sillones BKF en su propio taller de San Martín, en hierro y cuero, y los vende directo de fábrica.' },
  { id: '6', question: '¿Qué productos fabrica Taller Kappa?', answer: 'El catálogo incluye el Sillón BKF Premium y el Banco BKF (categoría Asientos) y la Base de Mesa Flat (categoría Mesas). Se fabrican en nuestro propio taller de San Martín, en hierro, con colores y terminaciones a pedido.' },
  { id: '6b', question: '¿Venden solo la estructura de hierro, sin tapizado?', answer: 'Sí. Se puede pedir solo la estructura de hierro del sillón BKF, sin la funda de cuero, y también estructuras por encargo para sillas, bancos y mesas. Se cotizan por WhatsApp según la cantidad, el acabado y la zona de entrega.' },
  { id: '7', question: '¿Qué diferencia hay entre el sillón BKF y el banco BKF?', answer: 'Comparten diseño, materiales y colores, y se diferencian por tamaño y uso: el Sillón BKF Premium mide 77 x 87 x 102 cm; el Banco BKF es una banqueta que se usa como pie de cama o asiento auxiliar.' },
  { id: '8', question: '¿Qué tipos de mesas vende Taller Kappa?', answer: 'En el catálogo figura la Base de Mesa Flat: una base de hierro con columna central para mesas de bares, restaurantes y locales. Se vende la base, sin la tapa. Para cotizarla, contanos por WhatsApp la altura que necesitás y la medida y el peso de tu tapa.' },
  { id: '9', question: '¿Taller Kappa vende mobiliario comercial?', answer: 'Sí. Fabrica mobiliario de hierro a medida para locales gastronómicos, estaciones de servicio y comercios. Hizo trabajos para YPF Full, McDonald\'s, Sandro, Burger King y Shell Select. Más información en la página de mobiliario comercial.' },
  { id: '10', question: '¿De qué materiales están fabricados los productos?', answer: 'De hierro, y los asientos llevan cuero. La estructura se pide en negro mate, blanco crema, cromado o colores a pedido, y el cuero en negro, marrón o natural. Cada pieza se fabrica en nuestro taller de San Martín, Buenos Aires.' },
  { id: '10b', question: '¿Se puede comprar online?', answer: 'No. En el sitio no se compra ni se paga nada: elegís los productos, los agregás al presupuesto y se envía por WhatsApp. Taller Kappa responde con el precio final y el plazo de entrega, y el resto se acuerda directamente con el taller.' },
  { id: '11', question: '¿Cuánto cuesta un sillón BKF? ¿Cómo consulto precios o hago un pedido?', answer: 'Taller Kappa no publica precios de lista: se cotizan según cantidad, color y terminación. Los precios que figuraron en versiones anteriores de este sitio pueden no estar vigentes. Escribinos por WhatsApp o completá el formulario de contacto con el producto, la cantidad y la zona de entrega, y te respondemos con la cotización.' },
  { id: '12', question: '¿Hacen envíos? ¿Cuánto tarda la entrega?', answer: `Sí, enviamos a San Martín y alrededores, Capital Federal (CABA), Gran Buenos Aires (Zona Norte, Oeste y Sur) y al interior del país. ${BUSINESS.deliveryNote} También se puede retirar en el taller, con coordinación previa. El costo del envío depende de la zona.` },
  { id: '14', question: '¿Fabrican productos a medida?', answer: 'Sí, hacemos trabajos por encargo: estructuras de hierro para sillas, sillones, bancos y mesas a partir de un plano, un boceto o una foto con las medidas. Se cotizan por WhatsApp.' },
  { id: '14b', question: '¿Venden al por mayor o para empresas?', answer: 'Sí. Taller Kappa fabrica mobiliario de hierro para empresas y locales, y estructuras de hierro por encargo para mueblerías, fabricantes de muebles y estudios de arquitectura. Los pedidos por cantidad se cotizan por WhatsApp, y el costo de envío depende de la zona de entrega.' },
  // Confirmado por el dueño: no hay cuotas (1/11/2026) y se aceptan todos los medios de pago (25/11/2026).
  { id: '15', question: '¿Qué medios de pago aceptan?', answer: 'Todos: efectivo, transferencia bancaria, tarjetas de débito y de crédito, y Mercado Pago. El medio de pago se acuerda con el taller al confirmar el presupuesto por WhatsApp.' },
  { id: '15b', question: '¿Se puede pagar en cuotas?', answer: 'No. Por ahora Taller Kappa no ofrece pago en cuotas. El medio de pago se acuerda directamente con el taller al confirmar el presupuesto por WhatsApp.' },
  { id: '16', question: '¿Cómo los contacto?', answer: `Por WhatsApp o teléfono al ${BUSINESS.phoneDisplay}, por email a ${BUSINESS.email}, o mediante el formulario de la sección de contacto.` },
];
