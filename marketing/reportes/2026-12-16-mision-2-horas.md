# Informe · misión de 2 horas (16/12/2026)

Rama `growth/instagram-reels-dic-2026` (desde `origin/main` 6029588). **Sin push y sin deploy.** No se tocó Firebase, hosting, reglas ni el perfil de Instagram.

## A. Resumen ejecutivo
- **10 Reels terminados** (1080×1920, 14-21 s, con sonido; 8 en la misión y 2 más en la continuación) + portada, ficha y caption de cada uno; 12 conceptos y 12 guiones en total. Mitad para particulares (BKF) y mitad para empresas (bases, clientes, a medida).
- **La web ahora dice de dónde vino cada consulta**: el WhatsApp llega con «Llegué desde: Instagram (r05)», «Google», «Perfil de Google»… Antes ninguna venta se podía atribuir a un canal. Esto es lo que permite saber qué Reel vende.
- **Centro de consultas** para el dueño: registro de consultas → presupuestos → ventas por canal, producto y Reel, y generador de enlaces con origen. Un HTML local, sin servidor ni cuentas.
- **Claude Duet**: briefing y encargo completos en un documento de Claude Docs; **no respondió todavía** (no se puede abrir su chat desde Chrome). Ver C.
- Impacto esperado: el perfil pasa de 0 a 3 Reels por semana durante 3 semanas, con CTA a WhatsApp y medición por pieza. Sin datos reales todavía: no se estiman cifras.

## B. Instagram
- **Estado inicial:** 5 publicaciones, todas del 31/10/2026 (46 días sin publicar), 5 seguidores, 0 destacados, 1 sola pieza en formato Reel. Detalle y propuesta de bio, nombre y destacados: `marketing/instagram/auditoria-perfil.md`.
- **Reels producidos** (`marketing/instagram/reels/`, portada en `portadas/`, caption en `captions/rNN.txt`, ficha en `guiones/rNN.md`):

| # | Reel | Público | Duración |
|---|---|---|---|
| R01 | Por qué se llama BKF (88 años, tres apellidos) | Particulares, alcance | 16,4 s |
| R02 | ¿Cuál es tu BKF? 15 combinaciones | Particulares | 18,3 s |
| R03 | De varilla a sillón (+ garantía de por vida) | Ambos | 18,0 s |
| R04 | Detalles de cerca (cuero, hierro, pintura) | Particulares | 17,4 s |
| R05 | ¿Las mesas de tu bar bailan? (Base Flat, YPF Full) | Bares y restaurantes | 14,8 s |
| R06 | ¿Dónde ya están nuestros muebles? (5 clientes + a medida) | Empresas, arquitectos | 18,7 s |
| R07 | 3 preguntas antes de comprar un BKF | Particulares | 19,4 s |
| R08 | El hermano menor del BKF (banco, a escala real) | Particulares, venta cruzada | 14,4 s |
| R09 | ¿Cuánto sale un BKF? Cómo pedir en 3 pasos (capturas reales del sitio) | Particulares que preguntan precio | 21,2 s |
| R11 | Solo la estructura (fabricantes, mueblerías) | Fabricantes, tapiceros, estudios | 20,0 s |

- **3 Reels con voz en off** (pedido en la continuación), con subtítulos palabra por palabra sincronizados con la voz:

| # | Reel | Voz | Público | Duración |
|---|---|---|---|---|
| V1 | ¿Dónde queda lindo un BKF? (living, rincón, dormitorio) | Santiago (porteño) | Particulares | 19,5 s |
| V2 | Base Flat para tu bar (10 mm, 73/105 cm, YPF Full) | Franco (publicitaria) | Bares | 20,9 s |
| V3 | ¿Para qué sirve el banco BKF? (pie de cama, apoyapiés, visitas, medidas) | Santiago | Particulares | 18,7 s |

  Voces generadas con ElevenLabs (cuenta conectada, plan gratis): 1.734 créditos de los ~3.000 que quedaban este mes, 2 tomas por guion (la B queda en `_motor/voz/` como alternativa). Volumen −14 LUFS; earshot confirma la voz en primer plano y sin cortes.
  **Antes de publicar V1-V3 — licencia:** el plan gratis de ElevenLabs no da licencia comercial (pide atribución y uso no comercial; verificalo en tu cuenta). Opciones: (a) pasar la cuenta a un plan pago (Starter es el más barato con licencia comercial) y regenerar o conservar estas tomas según lo que diga la licencia; (b) **grabar vos la voz** con el celular leyendo el mismo texto (está en cada ficha): suena más auténtico para una fábrica y el motor la monta igual (`python voz.py`, cambiando el archivo y recalculando tiempos); (c) publicar solo los 10 Reels sin voz. CONFIRMAR.
- **Tanda 2 (pedida después):** R13 «4 mitos del sillón BKF» (21,6 s), R14 «Hierro macizo o tubo: qué preguntar» (16,4 s), y en inglés para arquitectos e interioristas E1 «The BKF chair, still made in Buenos Aires» (16,4 s) y E2 «Custom iron frames from your drawing» (20,8 s). Se sacaron antes de renderizar dos frases sin respaldo: «el 3 lo escuchamos todas las semanas» y «respondemos en inglés». Volumen −14,6 a −15,1 LUFS.
- Guiones sin producir: R10 un día en el taller (necesita video real) y R12 del boceto al mueble (necesita un boceto real y la foto del trabajo, con permiso).
- **Portadas de destacados** (BKF, Bares, Clientes, Cómo pedir, Garantía): `portadas/destacados/`.
- **Honestidad del material:** todo dato en pantalla sale de la web publicada y confirmada. Fotos con fondo editado rotuladas «fondo editado digitalmente», renders rotulados «Render 3D», animación de R03 rotulada «Animación ilustrativa». Audio: efectos y cama generados localmente con earshot (libres de uso), mezcla en dos pasadas: los 10 quedan entre −14,6 y −15,3 LUFS con picos de −1,0 dBTP o menos (medido sobre el MP4 final).
- **Borradores:** Instagram en el navegador de escritorio no permite guardar Reels como borrador (solo la app), y la misión prohíbe publicar. Quedan listos para subir desde el celular: pasá los MP4 al teléfono y usá la portada y el caption de cada uno.
- **CONFIRMAR antes de publicar:** R06 usa logos de clientes (ya están en la web; confirmá que también van en Instagram). R05 dice «Casi nunca es la tapa: es la base» (retórica de gancho, confirmá que la compartís).
- Calendario: `marketing/instagram/calendario-contenido.md` (desde el jueves 17/12, lunes-miércoles-viernes).

## C. Claude Duet
- **Cómo:** el chat de Duet (`claude.ai/duet`) sigue bloqueado para Claude in Chrome («Claude cannot access this site», probado hoy). Se usó el canal que ya funcionó en Turno Noche: un documento de Claude Docs, **«Taller Kappa — Mesa de trabajo con Claude Duet»** (https://claude.ai/artifact/N7mgNhfMdwYGaUerUJa5aK). Entre los agentes de esta PC no aparece ninguna sesión de Duet (solo dos sesiones de Claude Code sin conexión).
- **Qué se le preguntó:** briefing completo (empresa, productos, clientes, web, reglas comerciales, estado de Instagram, objetivo) y el encargo textual, con los puntos D-1 a D-7.
- **Qué respondió:** nada todavía. Duet solo lee el documento cuando vos se lo pedís en su chat. **No se simuló ninguna respuesta.**
- **Qué se implementó igual:** el origen de la consulta en WhatsApp y el Centro de consultas (las dos cosas que el encargo pide en D-5, D-6 y D-7); quedó anotado en la sección 8 del documento.
- **Pendiente:** abrí Duet, pedile que lea el documento y responda en la sección 7. La próxima sesión contrasta su respuesta con el repo.

## D. Web
- **Problema encontrado:** el recorrido Instagram → web → WhatsApp se cortaba en el último paso: GA4 sabe la fuente de la sesión, la conversación de WhatsApp no.
- **Mejora:** `react-app/src/lib/origin.js` (nuevo): guarda el origen de la primera página de la sesión (UTM o referrer) y agrega «Llegué desde: …» al mensaje en el momento del clic. El HTML prerenderizado no cambia (sin riesgo de hidratación); visitas directas no agregan nada; la persona ve la línea y la puede borrar.
- **Archivos:** `src/lib/origin.js` (nuevo), `src/lib/analytics.js` (completa el enlace en el clic), `src/components/Layout.jsx` (guarda el origen al montar), `src/pages/Contacto.jsx` (formulario), `tests/unit/origin.test.mjs` (nuevo), `package.json` (suma la prueba).
- **SEO/GEO:** el build valida canonical, h1, títulos, JSON-LD y enlaces en cada compilación; no se agregó schema porque no hay datos nuevos confirmados (agregar reseñas o precios sería inventar). Estado y pendientes: `marketing/seo-geo/estado-y-cambios-2026-12-16.md`.
- **Pruebas:** `npm run test:unit` 29/29 (7 nuevas); `npm run build` → 15 rutas + 404, sitemap 15 URLs, sin errores; `vite preview` con `?utm_source=instagram&utm_content=r05`: el enlace de la ficha de la Base Flat sale con la línea, una sola vez aunque se haga clic dos veces, y sin errores de consola en la ficha y en `/sillon-bkf/`. En la continuación: `test:e2e:conversion` 13/13 (GA4 solo en el dominio publicado, contacto, presupuesto, ficha, mobiliario comercial, proyectos) y la captura del R09 confirmó el recorrido completo: el presupuesto armado en el carrito sale con «Llegué desde: Instagram (r09)». No se corrió Lighthouse: el cambio no toca el render.

## E. Herramienta del dueño
- **Qué es:** `marketing/herramienta-dueno/centro-consultas.html`. Se abre con doble clic.
- **Para qué:** pegás el mensaje de WhatsApp y completa canal, Reel, página y producto solo; marcás si se presupuestó y si se vendió. Muestra consultas reales, presupuestos, ventas, monto y presupuestos sin respuesta, por canal, producto y Reel. Genera enlaces con origen para historias y mensajes.
- **Datos:** quedan en ese navegador; exporta e importa el mismo formato de `docs/growth/registro-consultas.csv`. Probado con una consulta de ejemplo (borrada después).
- **Qué falta para usarla de verdad:** que se publique la rama (para que los mensajes lleguen con el origen) y anotar cada consulta durante 3-4 semanas. Ampliación posible: pasarlo al panel `/admin` cuando Firebase tenga credenciales reales.

## F. Git
- Rama: `growth/instagram-reels-dic-2026`. Commits: `f9b707c` (web: origen de la consulta) y uno de `marketing/` (documentos, motor, fichas, portadas; los MP4 y WAV quedan fuera del repo por `.gitignore` porque el repo es público).
- **No se hizo push ni deploy.** La rama `mejora/benchmark-dic-2026` quedó intacta.

## F1. Cambios aplicados en cuentas (16/12/2026, con OK del dueño en el chat)
- **Instagram:** nombre `Taller Kappa | Sillón BKF y bases de mesa` y bio nueva (verificados). Destacados pendientes: hacen falta historias publicadas.
- **Perfil de Empresa de Google:**
  - Servicio «Mobiliario comercial a medida»: se agregó «Hicimos mobiliario para YPF Full, McDonald's y Sandro.»
  - Servicio «Bases de mesa para bares y restaurantes»: se agregó «Las usan las tiendas YPF Full.»
  - **Primera novedad** (sin imagen: el cargador no acepta archivos desde la extensión) sobre el Sillón BKF, con botón «Más información» a `/sillon-bkf/?utm_source=google&utm_medium=organic&utm_campaign=perfil-empresa&utm_content=novedad-bkf`. Quedó **pendiente de revisión de Google**. Conviene agregarle una foto desde el celular.
  - Observación: el Administrador muestra la dirección con el código **B1602IFU**; el sitio usa 1650 y el CPA completo sigue sin confirmar (ver PR #37). CONFIRMAR cuál es el correcto.

## F2. Observaciones de conversión para confirmar (no se tocó el sitio)
- **«Te lo pasamos por WhatsApp en el día»** (ficha del sillón y fichas de producto) y **«Cotizamos por WhatsApp en el día»** (home) prometen respuesta en el día, y no figura entre los datos confirmados. Si se cumple, queda; si no, conviene cambiarlo por «Te lo pasamos por WhatsApp según acabado, cantidad y zona». CONFIRMAR.
- En la ficha del sillón, el texto animado «Se pide en negro mate / blanco crema / …» va rotando justo arriba del selector: en una captura (y para quien lo mira medio segundo) puede leerse «negro mate» con Cromado elegido. Sugerencia: que muestre el color elegido cuando hay uno.

## F3. Mientras volvías (16/12/2026, a la tarde)
- **Datos:** `reportes/2026-12-16-datos-ga4-search-console.md`. 15 clics a WhatsApp en 28 días; los asistentes de IA convierten mejor que nada (17,6 %); Instagram no trae visitas todavía; la ficha del sillón retiene solo 10 s y la del banco, 1 s; «fabrica de sillones en san martín» está en la posición 10.
- **Ficha del sillón** (esta rama, commit `7190447`): el texto «Se pide en…» muestra el color elegido en lugar de seguir rotando. Pruebas 29/29 unitarias y 13/13 de conversión.
- **Prospectos:** `investigacion/prospectos-gastronomia-zona-2026-12.md`, 18 bares y cafeterías de Villa Ballester y San Martín con mensajes listos (no se contactó a nadie).
- **Rama `mejora/benchmark-dic-2026`** (carpeta aparte `C:/Users/franc/tk-benchmark`, commits `7d66a43` y `bf7328d`, sin push): inglés completo de lo nuevo (31 textos + 2 reglas), prueba de la grilla de combinaciones y un arreglo de rendimiento: la ficha del sillón había bajado de 94 a 83-86 en Lighthouse móvil y ahora da 91-92. Le falta `react-doctor` y el PR.

## G. Próximos pasos (en orden)
1. Mirar los 10 Reels + 3 con voz y decir cuáles van (y elegir la opción de licencia para los de voz) (y confirmar logos en R06 y la frase de R05).
2. Aprobar la bio y el nombre nuevos (`auditoria-perfil.md`) y crear los destacados.
3. Publicar R01 y R05 esta semana (calendario).
4. Pedirle a Duet que lea y responda el documento.
5. OK para push + PR de esta rama y, con tu OK, merge (publica el origen en WhatsApp). Antes conviene correr `test:e2e:conversion`.
6. Grabar las 12 tomas del taller (`estrategia.md` §5): con eso salen R10 y versiones reales de R03 y R05.
7. Anotar cada consulta en el Centro de consultas; revisar a las 3 semanas qué Reel trajo consultas reales.
