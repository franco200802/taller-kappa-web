"""Genera guiones/<id>.md (ficha + guion) y captions/<id>.txt. Fuente única de los textos de cada Reel."""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
UTM = "tallerkappa.com.ar{path}?utm_source=instagram&utm_medium=social&utm_content={id}"
R = [
 dict(id="r01", file="R01-por-que-se-llama-bkf", titulo="Por qué se llama BKF", formato="Curiosidad / educativo",
  publico="Particulares (decoración, diseño argentino) y curiosos: alcance amplio, se guarda y se comparte",
  objetivo="Alcance y seguidores nuevos; posicionar a Taller Kappa como fabricante del clásico argentino", producto="Sillón BKF Premium", path="/sillon-bkf/",
  hook="«Este sillón tiene 88 años» (0-2,4 s) sobre el dibujo del sillón trazándose en vivo",
  cta="¿Lo querés en tu living? Elegí estructura y cuero en la web y pedí presupuesto por WhatsApp",
  guion=[("0,0-2,4","Fondo hierro; el contorno del sillón se dibuja solo","Este sillón tiene 88 años","golpe"),
         ("2,4-5,2","Caen B, K y F, una por golpe","y tres apellidos","3 golpes"),
         ("5,2-9,4","Barrido; las tres letras con su nombre","Antonio Bonet · Juan Kurchan · Jorge Ferrari Hardoy. Arquitectos. Buenos Aires, 1938. El nombre sale de sus iniciales.","whoosh"),
         ("9,4-13,0","Foto real del sillón en casa, acercamiento lento","Hoy lo seguimos fabricando en San Martín · Hierro redondo macizo de 12 mm · Cuero vacuno curtido al vegetal","whoosh"),
         ("13,0-16,4","Cierre","¿Lo querés en tu living? WhatsApp 11 6124-2498 · link en la bio","pop")],
  fuentes="1938 y los tres nombres: definición del producto en products.js. Materiales: ficha técnica.",
  caption="""Este sillón tiene 88 años y tres apellidos 👇

B de Antonio Bonet, K de Juan Kurchan y F de Jorge Ferrari Hardoy: tres arquitectos que lo diseñaron en Buenos Aires en 1938. Por eso le decimos BKF.

Nosotros lo seguimos fabricando en nuestro taller de San Martín: estructura de hierro redondo macizo de 12 mm y funda de cuero vacuno curtido al vegetal.

¿Lo querés en tu living? Elegí estructura y cuero en la web (link en la bio) o escribinos por WhatsApp al 11 6124-2498.

#sillonbkf #bkf #disenoargentino #mueblesdediseno #decoracion #livingmoderno #cuero #hierro #sanmartin #buenosaires"""),
 dict(id="r02", file="R02-15-combinaciones", titulo="¿Cuál es tu BKF? 15 combinaciones", formato="Impacto visual / decoración / participación",
  publico="Particulares que están eligiendo (decoración, regalo)", objetivo="Comentarios (el número favorito) y visitas a /sillon-bkf/ para elegir color",
  producto="Sillón BKF Premium", path="/sillon-bkf/", hook="«¿Cuál es tu BKF?» con el sillón cambiando de color cada 0,2 s",
  cta="Comentá el número de tu favorito · Armá el tuyo y pedí presupuesto",
  guion=[("0,0-1,8","Sillón cambiando de color muy rápido","¿Cuál es tu BKF?","golpe"),
         ("1,8-9,3","Las 15 combinaciones, una cada 0,5 s, con número 01/15…15/15 y nombre","Negro mate con cuero marrón… (las 15)","tick por cambio"),
         ("9,3-12,3","Grilla con las 15","5 acabados × 3 cueros","whoosh"),
         ("12,3-15,1","Placa roja","Comentá el número de tu favorito. También se fabrica a medida sin costo adicional.","golpe"),
         ("15,1-18,3","Cierre","Armá el tuyo y pedí presupuesto · WhatsApp","pop")],
  fuentes="Acabados y cueros: data/products.js (verde oliva y rojo Kappa son «a pedido»). Imágenes: renders 3D (rotuladas en pantalla).",
  caption="""¿Cuál es tu BKF? Comentá el número 👇

5 acabados de estructura (negro mate, blanco crema, cromado, verde oliva y rojo Kappa) × 3 colores de cuero (marrón, natural y negro). Y si lo necesitás en otra medida, se fabrica a medida sin costo adicional.

Las imágenes son renders 3D de cada combinación: en la web podés elegir la tuya y verla en 3D antes de pedir presupuesto (link en la bio).

#sillonbkf #bkf #decoracion #disenodeinteriores #mueblesdediseno #cuero #hierro #hechoenargentina"""),
 dict(id="r03", file="R03-de-varilla-a-sillon", titulo="De varilla a sillón", formato="Transformación / proceso",
  publico="Particulares que comparan calidad; también arquitectos", objetivo="Justificar el valor (hierro macizo, garantía de por vida) antes de cotizar",
  producto="Sillón BKF Premium", path="/sillon-bkf/", hook="«Una varilla de hierro macizo» con la varilla apareciendo + golpe metálico",
  cta="Pedí el tuyo por WhatsApp · Fabricado en San Martín",
  guion=[("0,0-2,2","Una varilla negra se extiende sobre papel","Una varilla de hierro macizo · 12 mm","golpe metálico"),
         ("2,2-6,2","Animación: el contorno del sillón se traza (rotulada «Animación ilustrativa»)","se dobla y se suelda hasta ser esto","riser"),
         ("6,2-8,8","Flash a la foto del producto","Sillón BKF Premium","golpe"),
         ("8,8-11,8","Primer plano de las patas","Hierro redondo macizo de 12 mm · Pintura epoxi anticorrosiva de doble capa · o cromado","whoosh"),
         ("11,8-14,8","Placa","Por eso la estructura tiene garantía de por vida. Pintura epoxi: 2 años · Cuero: 1 año","metal"),
         ("14,8-18,0","Cierre","Pedí el tuyo por WhatsApp","pop")],
  fuentes="Ficha técnica y garantía (products.js, /garantia/). «Se suelda»: /garantia/ cubre defectos de soldadura. La animación no es un video del taller y lo dice.",
  caption="""Una varilla de hierro redondo macizo de 12 mm. Sin tubos ni rellenos.

Se dobla y se suelda hasta ser un Sillón BKF, se pinta con epoxi anticorrosiva de doble capa (o se croma) y se le pone la funda de cuero vacuno.

Por eso la estructura tiene garantía de por vida (pintura epoxi: 2 años; cuero: 1 año).

Pedí el tuyo por WhatsApp: 11 6124-2498 · tallerkappa.com.ar (link en la bio)

#sillonbkf #hierro #fabricademuebles #mueblesdehierro #hechoamano #disenoargentino #sanmartin"""),
 dict(id="r04", file="R04-detalles-de-cerca", titulo="Detalles de cerca", formato="Detalles y terminaciones",
  publico="Particulares en etapa de decisión", objetivo="Confianza en la calidad; guardados", producto="Sillón BKF Premium", path="/sillon-bkf/",
  hook="«Lo que no se ve en una foto de catálogo» sobre un primer plano del cuero",
  cta="Pedí el tuyo por WhatsApp con el color que elijas",
  guion=[("0,0-2,2","Primer plano extremo del cuero","Lo que no se ve en una foto de catálogo","golpe"),
         ("2,2-5,2","Círculo-lupa sobre el cuero","El cuero · Vacuno de primera selección, curtido al vegetal","whoosh"),
         ("5,2-8,2","Lupa sobre el cruce de varillas","La estructura · Hierro redondo macizo de 12 mm, no tubo","whoosh"),
         ("8,2-11,2","Lupa sobre la pata","La terminación · Pintura epoxi anticorrosiva de doble capa, o cromado","whoosh"),
         ("11,2-14,2","Se abre a la foto completa","Sillón BKF Premium · 77 × 87 × 102 cm · o a medida","riser"),
         ("14,2-17,4","Cierre","Pedí el tuyo por WhatsApp","pop")],
  fuentes="Ficha técnica (products.js) y FAQ («sin tubos ni rellenos»).",
  caption="""Lo que no se ve en una foto de catálogo 🔍

▪️ Cuero vacuno de primera selección, curtido al vegetal
▪️ Estructura de hierro redondo macizo de 12 mm (no es tubo)
▪️ Pintura epoxi anticorrosiva de doble capa, o cromado
▪️ 77 × 87 × 102 cm, o a medida sin costo adicional

Lo fabricamos en San Martín, Buenos Aires. Cotizá por WhatsApp: 11 6124-2498 (link en la bio).

#sillonbkf #cuero #detalles #mueblesdecalidad #decoracion #disenoargentino"""),
 dict(id="r05", file="R05-mesa-que-baila-bares", titulo="¿Las mesas de tu bar bailan?", formato="B2B gastronomía / problema-solución",
  publico="Dueños y encargados de bares, restaurantes, cafeterías y franquicias", objetivo="Consultas por cantidad de Base de Mesa Flat",
  producto="Base de Mesa Flat", path="/catalogo/base-de-mesa-flat/", hook="«¿Las mesas de tu bar bailan?» con la base temblando",
  cta="Cotizá bases por cantidad: mandanos cantidad, altura y zona",
  guion=[("0,0-2,2","La base tiembla","¿Las mesas de tu bar bailan?","golpe"),
         ("2,2-4,6","Placa negra","Casi nunca es la tapa. Es la base.","golpe"),
         ("4,6-8,4","Foto de la base con datos","Base de Mesa Flat · Chapa torneada de 10 mm · Columna central de 77 o 101 mm · Mesa 73 cm · Barra 105 cm · Pesada: evita el balanceo","ticks"),
         ("8,4-11,4","Logo YPF","Ya equipamos las tiendas YPF Full con bases de mesa Flat y bancos de hierro","pop"),
         ("11,4-14,8","Cierre","Cotizá bases por cantidad · WhatsApp","pop")],
  fuentes="Ficha y FAQ de la Base Flat (products.js: «evita el balanceo»); proyecto YPF Full (projects.js, nombrable desde el 25/11/2026). La frase «casi nunca es la tapa» es retórica de gancho: CONFIRMAR con el dueño que la comparte.",
  caption="""¿Las mesas de tu bar bailan? Casi nunca es la tapa: es la base.

Base de Mesa Flat de Taller Kappa:
▪️ Chapa torneada de 10 mm, pesada, que evita el balanceo
▪️ Columna central de 77 o 101 mm
▪️ Altura de mesa (73 cm) o de barra (105 cm)
▪️ Admite tapas grandes

Ya equipamos las tiendas YPF Full. Cotizamos por cantidad: escribinos al 11 6124-2498 con cantidad, altura y zona de entrega.

#basesdemesa #mobiliariogastronomico #bares #restaurantes #cafeterias #equipamientogastronomico #hierro #buenosaires"""),
 dict(id="r06", file="R06-donde-estan-nuestros-muebles", titulo="¿Dónde ya están nuestros muebles?", formato="Prueba social B2B",
  publico="Franquicias, cadenas, arquitectos e interioristas que equipan locales", objetivo="Confianza B2B y consultas de mobiliario comercial y estructuras a medida",
  producto="Mobiliario comercial y estructuras a medida", path="/mobiliario-comercial/", hook="«¿Dónde ya están nuestros muebles?»",
  cta="¿Equipás un local? Pedí presupuesto: cantidad, medidas y zona",
  guion=[("0,0-2,6","Placa negra","¿Dónde ya están nuestros muebles? Spoiler: en lugares por los que pasás todos los días.","golpe"),
         ("2,6-12,1","Cinco logos, uno cada 1,9 s","YPF Full: bases de mesa Flat y bancos · McDonald's: estructuras metálicas para mobiliario de salón · Burger King: sillas y bancos · Shell Select: bases de mesa y sillas · Sandro Paris: mobiliario exhibidor","whoosh + pop"),
         ("12,1-15,3","Placa roja","Y fabricamos lo tuyo, desde un plano, un boceto o una foto. Si necesitás solo la estructura, también.","golpe"),
         ("15,3-18,7","Cierre","¿Equipás un local? WhatsApp","pop")],
  fuentes="projects.js (clientes confirmados el 1/10/2026; nombrables YPF Full, McDonald's y Sandro desde el 25/11/2026). Burger King y Shell figuran en /proyectos/ publicado. CONFIRMAR que el dueño acepta usar los logos en Instagram (en la web ya están).",
  caption="""¿Dónde ya están nuestros muebles? 👇

▪️ YPF Full: bases de mesa Flat y bancos de hierro
▪️ McDonald's: estructuras metálicas para mobiliario de salón
▪️ Burger King: sillas y bancos de hierro
▪️ Shell Select: bases de mesa y sillas de hierro
▪️ Sandro Paris: mobiliario exhibidor de hierro

Y fabricamos lo tuyo: desde un plano, un boceto o una foto. Si necesitás solo la estructura, también.

¿Equipás un local? Escribinos al 11 6124-2498 con qué necesitás, cantidades y zona.

#mobiliariocomercial #equipamientogastronomico #franquicias #arquitectura #interiorismo #estructurasmetalicas #hierro"""),
 dict(id="r07", file="R07-3-preguntas-bkf", titulo="3 preguntas antes de comprar un BKF", formato="Preguntas frecuentes",
  publico="Particulares con intención de compra", objetivo="Responder objeciones y llevar a WhatsApp", producto="Sillón BKF Premium", path="/sillon-bkf/",
  hook="«3 preguntas antes de comprar un BKF»", cta="¿Otra pregunta? Escribinos (lunes a viernes de 9 a 18)",
  guion=[("0,0-2,2","Render del sillón","3 preguntas antes de comprar un BKF","golpe"),
         ("2,2-6,8","1 · Contador animado","¿Qué medidas tiene? 77 cm de ancho, 87 de profundidad, 102 de alto. Y a medida, sin costo adicional.","golpe + whoosh"),
         ("6,8-11,4","2 · Colores rotando","¿En qué colores viene? 5 acabados de estructura y 3 colores de cuero","golpe + whoosh"),
         ("11,4-16,0","3 · Tabla","¿Qué garantía tiene? Estructura de por vida · Pintura epoxi 2 años · Cuero 1 año","golpe + whoosh"),
         ("16,0-19,4","Cierre","¿Otra pregunta? Escribinos","pop")],
  fuentes="FAQ y ficha del Sillón BKF; horario de business.js.", caption="""3 preguntas antes de comprar un sillón BKF:

1️⃣ ¿Qué medidas tiene? 77 cm de ancho × 87 de profundidad × 102 de alto. También a medida, sin costo adicional.
2️⃣ ¿En qué colores viene? 5 acabados de estructura y 3 colores de cuero.
3️⃣ ¿Qué garantía tiene? Estructura de por vida, pintura epoxi 2 años y cuero 1 año.

¿Tenés otra? Escribinos por WhatsApp al 11 6124-2498, de lunes a viernes de 9 a 18.

#sillonbkf #bkf #preguntasfrecuentes #decoracion #mueblesdediseno"""),
 dict(id="r08", file="R08-el-hermano-menor-banco-bkf", titulo="El hermano menor del BKF", formato="Decoración / producto complementario",
  publico="Particulares que ya miran el sillón (venta cruzada) y quienes buscan pie de cama", objetivo="Sumar el Banco BKF al presupuesto",
  producto="Banco BKF", path="/catalogo/banco-bkf/", hook="«El BKF tiene un hermano menor» con el banco entrando al lado del sillón",
  cta="Sumalo al presupuesto del sillón, o pedilo solo",
  guion=[("0,0-2,4","Sillón y banco aparecen juntos (renders)","El BKF tiene un hermano menor","golpe"),
         ("2,4-5,4","Comparación a escala real (102 cm vs 45 cm)","La misma línea, en 38 × 38 × 45 cm","whoosh"),
         ("5,4-8,6","Foto del banco con usos","Pie de cama · Asiento auxiliar · Hierro macizo de 12 mm + cuero","whoosh"),
         ("8,6-11,2","Colores rotando","También en 15 combinaciones","golpe"),
         ("11,2-14,4","Cierre","Sumalo al presupuesto del sillón · WhatsApp","pop")],
  fuentes="Ficha del Banco BKF (products.js). Renders 3D rotulados.", caption="""El sillón BKF tiene un hermano menor 🪑

El Banco BKF sigue la misma línea en 38 × 38 × 45 cm: hierro macizo de 12 mm y asiento de cuero (negro, marrón o natural). Va como pie de cama o como asiento auxiliar.

Sumalo al presupuesto del sillón o pedilo solo: escribinos al 11 6124-2498 o armá el presupuesto en la web (link en la bio).

#bancobkf #sillonbkf #piedecama #decoracion #dormitorio #disenoargentino #cuero"""),
dict(id="r09", file="R09-como-pedir-en-3-pasos", titulo="¿Cuánto sale un BKF? Cómo pedir en 3 pasos", formato="Comercial / proceso (capturas reales)",
  publico="Particulares que preguntan precio y no avanzan", objetivo="Bajar la fricción: que armen el presupuesto en la web y lo manden por WhatsApp",
  producto="Sillón BKF Premium", path="/sillon-bkf/", hook="«¿Cuánto sale un BKF?» (la pregunta que más llega)",
  cta="Armá el tuyo en la web: elegí, agregá y pedí",
  guion=[("0,0-2,4","Placa roja","¿Cuánto sale un BKF? Te mostramos cómo pedir el precio en 3 pasos","golpe"),
         ("2,4-6,0","Celular con la ficha real, se desplaza","1 · Entrá al Sillón BKF desde el link de la bio","whoosh"),
         ("6,0-9,8","Celular: selector de colores, círculos sobre Cromado y Natural","2 · Elegí estructura y cuero","whoosh"),
         ("9,8-13,6","Celular: presupuesto con la zona escrita, círculo sobre el botón verde","3 · Agregalo y tocá «Pedir presupuesto»","whoosh"),
         ("13,6-18,0","El mensaje real que arma la web, escribiéndose","Y te llega así, con todo el detalle","golpe"),
         ("18,0-21,2","Cierre","Armá el tuyo en la web · WhatsApp","pop")],
  fuentes="Capturas reales del build de producción servido en local (`react-app/scripts/capture-reel-r09.mjs`), rotuladas «Captura real». El mensaje es el que genera la web. No se promete tiempo de respuesta: «Te lo pasamos por WhatsApp en el día» está publicado en la web pero no figura como confirmado (CONFIRMAR); se dejó fuera de cuadro.",
  caption="""¿Cuánto sale un sillón BKF? Depende de la estructura, el cuero, la cantidad y la zona de entrega, así que lo cotizamos a medida. Pedirlo es así:

1️⃣ Entrá al Sillón BKF desde el link de la bio
2️⃣ Elegí estructura y cuero
3️⃣ Agregalo al presupuesto y tocá «Pedir presupuesto por WhatsApp»

Te llega el mensaje armado con todo el detalle y te respondemos con la cotización.

#sillonbkf #bkf #presupuesto #decoracion #mueblesdediseno #hechoenargentina"""),
 dict(id="r11", file="R11-solo-la-estructura", titulo="Solo la estructura", formato="B2B fabricantes / mueblerías",
  publico="Fabricantes de muebles, mueblerías, tapiceros, estudios", objetivo="Consultas de estructuras de hierro por encargo",
  producto="Estructuras a medida", path="/mobiliario-comercial/", hook="«¿Hacés muebles y te falta la parte de hierro?»",
  cta="Cotizá estructuras por encargo: pieza, medidas o plano, cantidad, acabado y zona",
  guion=[("0,0-2,4","Placa negra","¿Hacés muebles y te falta la parte de hierro?","golpe"),
         ("2,4-10,2","Tres dibujos de línea que se trazan (rotulados «Ilustración»)","Estructuras de asientos · Bases de mesa · Bancos","whoosh x3"),
         ("10,2-13,2","Placa roja","Te hacemos solo la estructura, desde un plano, un boceto o una foto","golpe"),
         ("13,2-16,8","Lista","Para cotizar, mandanos: qué pieza es, medidas o plano, cantidad, acabado o color, zona de entrega","ticks"),
         ("16,8-20,0","Cierre","Cotizá estructuras por encargo · WhatsApp","pop")],
  fuentes="Confirmado por el dueño el 25/11/2026 (estructuras a medida desde plano, boceto o foto; «solo la estructura»). La lista es la misma que pide el mensaje de WhatsApp de /mobiliario-comercial/ (STRUCTURES_QUOTE_MESSAGE).",
  caption="""¿Hacés muebles y te falta la parte de hierro? 🔩

Te hacemos solo la estructura: de sillas, mesas, bancos y bases de mesa, desde un plano, un boceto o una foto.

Para cotizar, mandanos por WhatsApp (11 6124-2498):
1. Qué pieza es
2. Medidas o plano
3. Cantidad
4. Acabado o color
5. Zona de entrega

Fabricamos en San Martín, Buenos Aires.

#estructurasmetalicas #herreria #fabricantesdemuebles #muebleria #tapiceria #hierro #mueblesamedida #buenosaires"""),
]
EXTRA = [
 ("r10", "Un día en el taller (POV)", "Proceso real", "Todos", "Mostrar fábrica real: el formato que más confianza genera",
  "«POV: pediste un BKF y esto pasa en el taller»", "Planos de 1-2 s grabados con el celular: varilla, corte, doblado, soldadura (chispas), pintura, cuero, armado, embalaje. Texto en pantalla por paso. Sonido real del taller.",
  "REQUIERE VIDEO REAL del taller (no existe todavía). Lista de tomas en estrategia.md §5."),
 ("r12", "Del boceto al mueble (arquitectos)", "B2B arquitectos e interioristas", "Estudios de arquitectura e interiorismo", "Que manden planos para cotizar",
  "«Mandanos el boceto. Te devolvemos el mueble.»", "Boceto a mano (dibujo real del dueño o del cliente, con permiso) que se transforma en la foto del producto terminado. Datos: hierro macizo 12 mm, acabados epoxi o cromado, medidas a pedido.",
  "Necesita un boceto real y la foto del trabajo terminado (con permiso del cliente)."),
]

def ficha(r):
    rows = "\n".join(f"| {t} | {v} | {tx} | {s} |" for t, v, tx, s in r["guion"])
    return f"""# {r['id'].upper()} · {r['titulo']}

Archivo: `../reels/{r['file']}.mp4` · Portada: `../portadas/{r['file']}.jpg` · Caption: `../captions/{r['id']}.txt`

| | |
|---|---|
| Formato | {r['formato']} |
| Público objetivo | {r['publico']} |
| Objetivo comercial | {r['objetivo']} |
| Producto | {r['producto']} |
| Hook | {r['hook']} |
| CTA | {r['cta']} |
| Enlace para historia/sticker | `{UTM.format(path=r['path'], id=r['id'])}` |

## Guion (versión muda primero: todo se entiende sin sonido)

| Tiempo (s) | Imagen | Texto en pantalla | Sonido |
|---|---|---|---|
{rows}

Audio: cama musical y efectos generados localmente con earshot (libres de uso). En la app se puede reemplazar por un audio en tendencia (bajarle volumen a la pista original).

## De dónde sale cada dato
{r['fuentes']}

Rótulos en pantalla: «Foto del producto · fondo editado digitalmente» sobre las fotos con fondo editado y «Render 3D…» sobre los renders.
"""

if __name__ == "__main__":
    (ROOT / "guiones").mkdir(exist_ok=True); (ROOT / "captions").mkdir(exist_ok=True)
    for r in R:
        (ROOT / "guiones" / f"{r['id']}.md").write_text(ficha(r), encoding="utf-8", newline="\n")
        (ROOT / "captions" / f"{r['id']}.txt").write_text(r["caption"] + "\n", encoding="utf-8", newline="\n")
    for i, t, fmt, pub, obj, hook, g, nota in EXTRA:
        (ROOT / "guiones" / f"{i}.md").write_text(f"""# {i.upper()} · {t} (guion, sin producir)

| | |
|---|---|
| Formato | {fmt} |
| Público objetivo | {pub} |
| Objetivo comercial | {obj} |
| Hook | {hook} |
| CTA | Pedí presupuesto por WhatsApp · link en la bio |

## Guion
{g}

## Qué hace falta
{nota}
""", encoding="utf-8", newline="\n")
    print("ok", len(R), "fichas +", len(EXTRA), "guiones")
