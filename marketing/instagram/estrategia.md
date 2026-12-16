# Estrategia de Instagram · Taller Kappa (diciembre 2026)

**Objetivo:** consultas por WhatsApp, no seguidores. Recorrido: Reel → perfil → web (enlace de la bio o sticker) → producto → presupuesto → WhatsApp. Cada consulta llega con «Llegué desde: Instagram (rNN)» (cambio en la web del 16/12/2026), así se sabe qué pieza vende.

## 1. Dos públicos, dos líneas de contenido

| | Particulares | Empresas y comercios |
|---|---|---|
| Producto de entrada | Sillón BKF (y Banco BKF como venta cruzada) | Base de Mesa Flat, estructuras a medida, mobiliario comercial |
| Qué los mueve | Diseño, historia, decoración, durabilidad, elegir color | Que no se rompa, cantidad, plazo, que ya lo usen otros, a medida |
| Formatos | Curiosidad (R01), color (R02), detalles (R04), FAQ (R07), banco (R08), cómo pedir (R09) | Problema-solución (R05), clientes (R06), solo la estructura (R11), del boceto al mueble (R12) |
| CTA | «Elegí estructura y cuero en la web» / «Comentá tu favorito» | «Cotizá por cantidad: cantidad, altura/medidas y zona» |
| Proporción | 60 % | 40 % (son menos, pero cada consulta vale varias unidades) |

## 2. Principios de retención (adaptados de los Reels narrativos que tomamos de referencia)

En los proyectos anteriores trabajamos la retención con una cuenta de relatos (@paralisisaldormir) como referencia. Lo que se traslada a una fábrica, sin copiar nada de su material:
- **Pregunta abierta en el segundo 0** («Este sillón tiene 88 años…», «¿Las mesas de tu bar bailan?») y la respuesta recién al final del bloque.
- **Un dato nuevo cada 2-3 s** (cambio de plano, número, golpe de sonido): nunca más de 3 s con la misma imagen quieta.
- **Escalada**: de lo general a lo concreto (varilla → dibujo → foto → detalle → garantía).
- **Versión muda primero**: todo el texto clave está en pantalla (la mayoría mira sin sonido).
- **Cierre con una sola acción**.
No se repasó la cuenta de referencia en esta sesión (no había notas guardadas de esa investigación en el disco): conviene guardar 3-5 ejemplos con lo que funciona en `../investigacion/`.

## 3. Reglas que no se rompen
Sin precios, plazos, stock, certificaciones ni clientes que no estén confirmados. Fotos con fondo editado rotuladas «fondo editado digitalmente»; renders rotulados «Render 3D»; la animación de R03 rotulada «Animación ilustrativa». Logos de clientes: ya están en la web; **CONFIRMAR** que el dueño está de acuerdo con usarlos en Instagram antes de publicar R06.

## 4. Producción (tanda 1, 16/12/2026)
10 Reels terminados en `reels/` (1080×1920, H.264/AAC, 14-21 s, −15 LUFS), con portada, ficha y caption. 12 conceptos: R01-R09 y R11 producidos; R10 y R12 con guion (necesitan video o boceto real). Portadas de destacados en `portadas/destacados/`. Motor reproducible: `_motor/reels.py` (Python + FFmpeg + efectos locales de earshot; sin servicios pagos ni GPU).

## 5. Lo que más subiría los resultados: 20 minutos de video real del taller
Todos los Reels de esta tanda salen de fotos y renders. Con el celular, en vertical, 3-5 s por toma y sin hablar:
1. Varilla en el banco de trabajo (antes de cortar). 2. Corte. 3. Doblado. 4. Soldadura (chispas, de cerca). 5. Amolado. 6. Pintura o pieza recién pintada. 7. Corte o costura del cuero. 8. Calzar la funda en la estructura. 9. Sentarse en el sillón terminado. 10. Bases Flat apiladas o cargándose para una entrega. 11. Embalaje. 12. La puerta del taller (sin mostrar la dirección exacta si no querés).
Con esas tomas el motor arma R10 (POV del taller) y nuevas versiones de R03 y R05 con imagen real.

## 6. Cómo se mide
- **Instagram (estadísticas de cada Reel):** reproducciones, % que mira hasta el final, compartidos, guardados, clics al enlace del perfil.
- **Web (GA4):** sesiones con fuente `instagram`; `whatsapp_click` por página.
- **WhatsApp → registro:** la línea «Llegué desde» → `marketing/herramienta-dueno/centro-consultas.html` (canal, producto, Reel, presupuesto, venta).
- Decisión a las 3 semanas: duplicar el formato con más consultas reales (no el de más vistas).
