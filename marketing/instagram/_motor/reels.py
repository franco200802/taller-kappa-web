"""Los Reels de Taller Kappa (tanda 1, diciembre 2026). Uso:

    python reels.py                 # renderiza todos
    python reels.py R03 R05         # solo esos
    python reels.py R03 --sheet     # hoja de contacto (control rápido) en ../resultados/

Cada dato que aparece en pantalla sale de react-app/src/data/products.js, projects.js o business.js (ya publicados y
confirmados por el dueño). Ver la ficha de cada Reel en ../guiones/.
"""
import sys, random
from tk import *
RENDERS = "Renders 3D de las combinaciones"

V = "variantes/"
FIN = [("negro-mate", "Negro mate"), ("blanco-crema", "Blanco crema"), ("cromado", "Cromado"),
       ("verde-oliva", "Verde oliva"), ("rojo-kappa", "Rojo Kappa")]
LEA = [("marron", "cuero marrón"), ("natural", "cuero natural"), ("negro", "cuero negro")]
COMBOS = [(f, fl, l, ll) for f, fl in FIN for l, ll in LEA]


def sillon(f, l):
    return img(f"{V}sillon-bkf-premium-{f}-{l}-1080.webp", "RGBA")


def banco(f, l):
    return img(f"{V}banco-bkf-{f}-{l}-1080.webp", "RGBA")


def S(d, fn, tr="cut"):
    return (d, fn, tr)


def end(cta, sub=None):
    return lambda c, t, d: end_card(c, t, d, cta, sub)


# =============================================================== R01 · Por qué se llama BKF (curiosidad / educativo)
def r01():
    def hook(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        draw_lines(c, "FOTOLINDABKF.jpeg", prog(t, 0, d * 1.6), box=(0, 560, W, 1500), color=(120, 116, 110), width=3,
                   zoom=1.25, fx=.42, fy=.62)
        text(c, "Este sillón tiene 88 años", "anton", 150, (80, 270), BLANCO, prog(t, 0, .35), max_w=920, lh=1.0)

    def letters(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        draw_lines(c, "FOTOLINDABKF.jpeg", .62 + .38 * prog(t, 0, d), box=(0, 560, W, 1500), color=(80, 77, 73),
                   width=3, zoom=1.25, fx=.42, fy=.62)
        text(c, "y tres apellidos", "anton", 150, (80, 270), KAPPA, prog(t, 0, .3), max_w=920)
        for i, ch in enumerate("BKF"):
            p = prog(t, .45 + i * .45, .18)
            if p > 0:
                f = font("anton", int(330 + (1 - ease(p)) * 160))
                ImageDraw.Draw(c).text((140 + i * 290, 780), ch, font=f, fill=BLANCO)

    def names(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        rows = [("B", "Antonio Bonet"), ("K", "Juan Kurchan"), ("F", "Jorge Ferrari Hardoy")]
        for i, (ch, nm) in enumerate(rows):
            y = 360 + i * 270
            p = prog(t, i * .35, .35)
            ImageDraw.Draw(c).text((90, y - 40), ch, font=font("anton", 230), fill=KAPPA if p > 0 else (60, 58, 55))
            text(c, nm, "serif", 84, (330, y + 40), BLANCO, p, max_w=700)
        text(c, "Arquitectos. Buenos Aires, 1938.", "archivo", 46, (90, 1220), LINEA, prog(t, 1.3, .5), weight=500)
        text(c, "El nombre del sillón sale de sus iniciales.",
             "archivo", 36, (90, 1300), (160, 155, 148), prog(t, 1.7, .5), weight=400, max_w=880)

    def today(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(1.18, 1.0), f0=(.45, .6), f1=(.45, .55))
        grad = Image.linear_gradient("L").resize((W, 760)).transpose(Image.FLIP_TOP_BOTTOM).point(lambda v: int(v * .8))
        c.paste((20, 19, 18), (0, 0), grad)
        text(c, "Hoy lo seguimos fabricando en San Martín", "serif", 92, (80, 260), BLANCO, prog(t, .1, .6), max_w=900)
        pill(c, "Hierro redondo macizo de 12 mm", (80, 560), HIERRO, BLANCO, 34, prog(t, .7, .4))
        pill(c, "Cuero vacuno curtido al vegetal", (80, 650), HIERRO, BLANCO, 34, prog(t, 1.0, .4))

    return Reel("R01-por-que-se-llama-bkf", [
        S(2.4, hook), S(2.8, letters, "cut"), S(4.2, names, "wipe"), S(3.6, today, "wipe"),
        S(3.4, end("¿Lo querés en tu living?", "Elegí estructura y cuero en la web y pedí presupuesto"), "fade")],
        sfx=[(0, "hit", -3), (2.4 + .45, "hit", -4), (2.4 + .9, "hit", -4), (2.4 + 1.35, "hit", -2), (5.2, "whoosh", -4),
             (9.4, "whoosh", -4), (13.0, "pop", -2)], cover_t=1.6)


# =============================================================== R02 · 15 combinaciones (impacto visual / decoración)
BGS = [CAL, ARENA, (226, 219, 206), BLANCO, (214, 205, 190)]


def r02():
    order = COMBOS[:]
    random.Random(7).shuffle(order)

    def hook(c, t, d):
        k = int(t / .22) % 3
        f, fl, l, ll = order[k]
        c.paste(BGS[k], (0, 0, W, H))
        paste_rgba(c, sillon(f, l), (W // 2, 1120), .8)
        text(c, "¿Cuál es tu BKF?", "anton", 170, (W // 2, 280), HIERRO, prog(t, 0, .25), align="center", max_w=980)
        disclaimer(c, RENDERS)

    def carousel(c, t, d):
        k = min(int(t / (d / 15)), 14)
        f, fl, l, ll = COMBOS[k]
        c.paste(BGS[k % 5], (0, 0, W, H))
        lt = t - k * (d / 15)
        paste_rgba(c, sillon(f, l), (W // 2, 1000), .9 + .05 * ease(lt / (d / 15)))
        ImageDraw.Draw(c).text((80, 250), f"{k + 1:02d}", font=font("anton", 200), fill=KAPPA)
        ImageDraw.Draw(c).text((330, 300), "/15", font=font("anton", 90), fill=GRAFITO)
        text(c, fl, "serif", 80, (80, 480), HIERRO, 1, max_w=900)
        text(c, "con " + ll, "archivo", 44, (80, 575), GRAFITO, 1, weight=500)
        disclaimer(c, RENDER)

    def grid(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        for i, (f, fl, l, ll) in enumerate(COMBOS):
            r, col = i // 3, i % 3
            p = prog(t, i * .05, .3)
            if p > 0:
                paste_rgba(c, sillon(f, l), (200 + col * 340, 640 + r * 175), .22 * (.6 + .4 * ease(p)), shadow=False)
        text(c, "5 acabados × 3 cueros", "anton", 120, (80, 260), HIERRO, prog(t, 0, .4))
        disclaimer(c, RENDERS)

    def ask(c, t, d):
        c.paste(KAPPA, (0, 0, W, H))
        text(c, "Comentá el número de tu favorito", "anton", 150, (80, 380), BLANCO, prog(t, 0, .4), max_w=920)
        text(c, "Y si lo querés en otra medida, también: se fabrica a medida sin costo adicional.", "archivo", 44,
             (80, 1020), BLANCO, prog(t, .5, .5), max_w=900, weight=500)

    return Reel("R02-15-combinaciones", [
        S(1.8, hook), S(7.5, carousel, "flash"), S(3.0, grid, "wipe"), S(2.8, ask, "slide"),
        S(3.2, end("Armá el tuyo y pedí presupuesto", "Elegí estructura y cuero en tallerkappa.com.ar"), "fade")],
        sfx=[(0, "hit", -3)] + [(1.8 + i * .5, "tick", -9) for i in range(15)] + [(9.3, "whoosh", -4), (12.3, "hit", -4),
                                                                                (15.1, "pop", -2)],
        cover_t=1.0)


# =============================================================== R03 · De varilla a sillón (transformación / proceso)
def r03():
    def rod(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        L = int(880 * ease(prog(t, 0, .6)))
        ImageDraw.Draw(c).rounded_rectangle((100, 960, 100 + max(L, 24), 984), 12, fill=HIERRO)
        text(c, "Una varilla de hierro macizo", "anton", 140, (80, 280), HIERRO, prog(t, 0, .3), max_w=920)
        text(c, "12 mm", "anton", 120, (100, 1040), KAPPA, prog(t, .6, .3))

    def drawing(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        for gy in range(0, H, 60):
            ImageDraw.Draw(c).line((0, gy, W, gy), fill=(230, 225, 216), width=1)
        draw_lines(c, "sillon-bkf-hierro-cuero.jpg", prog(t, 0, d * .6), box=(0, 520, W, 1600), color=HIERRO, width=3,
                   zoom=1.05, fx=.5, fy=.55, lo=110, hi=230)
        text(c, "se dobla y se suelda hasta ser esto", "serif", 84, (80, 280), HIERRO, prog(t, 0, .5), max_w=920)
        pill(c, "Animación ilustrativa", (W // 2, 1500), BLANCO, GRAFITO, 24, 1, center=True, weight=500)

    def photo(c, t, d):
        kenburns(c, "sillon-bkf-hierro-cuero.jpg", t, d, z=(1.0, 1.12), f0=(.5, .5), f1=(.5, .45))
        text(c, "Sillón BKF Premium", "anton", 120, (80, 270), HIERRO, prog(t, .1, .4), max_w=920, bg=CAL)
        disclaimer(c, FONDO_EDITADO)

    def detail(c, t, d):
        kenburns(c, "sillon-bkf-hierro-cuero.jpg", t, d, z=(2.6, 2.9), f0=(.3, .83), f1=(.34, .8))
        pill(c, "Hierro redondo macizo de 12 mm", (80, 300), BLANCO, HIERRO, 38, prog(t, .1, .3))
        pill(c, "Pintura epoxi anticorrosiva de doble capa", (80, 400), BLANCO, HIERRO, 38, prog(t, .5, .3))
        pill(c, "o cromado", (80, 500), BLANCO, KAPPA, 38, prog(t, .9, .3))
        disclaimer(c, FONDO_EDITADO)

    def warranty(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "Por eso la estructura tiene garantía", "serif", 96, (80, 330), BLANCO, prog(t, 0, .4), max_w=920)
        text(c, "de por vida", "anton", 200, (80, 620), KAPPA, prog(t, .4, .3))
        text(c, "Pintura epoxi: 2 años · Cuero: 1 año", "archivo", 42, (80, 900), LINEA, prog(t, .9, .4), weight=500)

    return Reel("R03-de-varilla-a-sillon", [
        S(2.2, rod), S(4.0, drawing, "wipe"), S(2.6, photo, "flash"), S(3.0, detail, "cut"), S(3.0, warranty, "wipe"),
        S(3.2, end("Pedí el tuyo por WhatsApp", "Fabricado en San Martín, Buenos Aires"), "fade")],
        sfx=[(0, "metal", -4), (.6, "hit", -6), (2.2, "whoosh", -4), (2.5, "riser", -10), (6.2, "hit", -3),
             (8.8, "whoosh", -6), (11.8, "whoosh", -4), (12.3, "metal", -6), (14.8, "pop", -2)], cover_t=4.5)


# =============================================================== R04 · Detalles de cerca (terminaciones)
def r04():
    def hook(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(3.2, 2.6), f0=(.43, .5), f1=(.43, .5))
        text(c, "Lo que no se ve en una foto de catálogo", "anton", 130, (80, 270), BLANCO, prog(t, 0, .3), max_w=920,
             bg=HIERRO)

    def macro(name, z, f, label, sub):
        def fn(c, t, d):
            c.paste(HIERRO, (0, 0, W, H))
            p = ease(prog(t, 0, .35))
            r = int(440 * p)
            if r > 4:
                tile = cover(img(name), 900, 900, z + .25 * prog(t, 0, d), f[0], f[1])
                m = Image.new("L", (900, 900), 0)
                ImageDraw.Draw(m).ellipse((450 - r, 450 - r, 450 + r, 450 + r), fill=255)
                c.paste(tile, (90, 520), m)
                ImageDraw.Draw(c).ellipse((540 - r - 6, 970 - r - 6, 540 + r + 6, 970 + r + 6), outline=KAPPA, width=6)
            text(c, label, "serif", 82, (80, 270), BLANCO, prog(t, .2, .4), max_w=920)
            text(c, sub, "archivo", 40, (80, 1450 - 40), LINEA, prog(t, .6, .4), weight=500, max_w=900)
            if name != "FOTOLINDABKF.jpeg":
                disclaimer(c, FONDO_EDITADO)
        return fn

    def full(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(1.5, 1.0), f0=(.43, .55), f1=(.45, .55))
        text(c, "Sillón BKF Premium", "anton", 104, (80, 270), BLANCO, prog(t, .3, .4), bg=HIERRO, max_w=950)
        pill(c, "77 × 87 × 102 cm · o a medida", (80, 540), HIERRO, BLANCO, 38, prog(t, .7, .4))

    return Reel("R04-detalles-de-cerca", [
        S(2.2, hook), S(3.0, macro("FOTOLINDABKF.jpeg", 2.2, (.44, .62), "El cuero",
                                   "Vacuno de primera selección, curtido al vegetal"), "flash"),
        S(3.0, macro("FOTOLINDABKF.jpeg", 3.0, (.36, .82), "La estructura",
                     "Hierro redondo macizo de 12 mm, no tubo"), "slide"),
        S(3.0, macro("sillon-bkf-hierro-cuero.jpg", 3.0, (.7, .83), "La terminación",
                     "Pintura epoxi anticorrosiva de doble capa, o cromado"), "slide"),
        S(3.0, full, "wipe"),
        S(3.2, end("Pedí el tuyo por WhatsApp", "Se cotiza por WhatsApp, con el color que elijas"), "fade")],
        sfx=[(0, "hit", -3), (2.2, "whoosh", -4), (5.2, "whoosh", -4), (8.2, "whoosh", -4), (11.2, "riser", -12),
             (14.2, "pop", -2)], cover_t=1.2)


# =============================================================== R05 · ¿Tu mesa baila? (bares y restaurantes)
def r05():
    def hook(c, t, d):
        c.paste(ARENA, (0, 0, W, H))
        a = math.sin(t * 38) * 3.5 * (1 - prog(t, 1.4, .5))
        base = cover(img("base-mesa-flat-hierro.jpg"), 900, 1350, 1.0, .5, .5).rotate(a, Image.BICUBIC,
                                                                                    fillcolor=ARENA)
        c.paste(base, (90, 420))
        text(c, "¿Las mesas de tu bar bailan?", "anton", 140, (80, 260), HIERRO, prog(t, 0, .25), max_w=920, bg=ARENA)
        disclaimer(c, FONDO_EDITADO)

    def problem(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "Casi nunca es la tapa.", "serif", 100, (80, 520), LINEA, prog(t, 0, .4), max_w=920)
        text(c, "Es la base.", "anton", 230, (80, 760), KAPPA, prog(t, .7, .3), max_w=920)

    def specs(c, t, d):
        kenburns(c, "base-mesa-flat-hierro.jpg", t, d, z=(1.0, 1.1), f0=(.5, .6), f1=(.5, .55))
        text(c, "Base de Mesa Flat", "anton", 120, (80, 260), HIERRO, prog(t, 0, .3), bg=CAL)
        items = ["Chapa torneada de 10 mm", "Columna central de 77 o 101 mm", "Mesa 73 cm · Barra 105 cm",
                 "Pesada: evita el balanceo"]
        for i, s in enumerate(items):
            pill(c, s, (80, 470 + i * 100), BLANCO, HIERRO, 38, prog(t, .4 + i * .45, .3))
        disclaimer(c, FONDO_EDITADO)

    def proof(c, t, d):
        c.paste(BLANCO, (0, 0, W, H))
        text(c, "Ya equipamos las tiendas", "serif", 90, (80, 300), HIERRO, prog(t, 0, .4), max_w=920)
        lg = img("logoypf.png", "RGBA")
        paste_rgba(c, lg, (W // 2, 820), 3.2 * (.85 + .15 * ease(prog(t, .3, .4))), alpha=ease(prog(t, .3, .4)),
                   shadow=False)
        text(c, "con bases de mesa Flat y bancos de hierro", "archivo", 44, (W // 2, 1080), GRAFITO, prog(t, .8, .4),
             align="center", weight=500, max_w=900)

    return Reel("R05-mesa-que-baila-bares", [
        S(2.2, hook), S(2.4, problem, "flash"), S(3.8, specs, "wipe"), S(3.0, proof, "slide"),
        S(3.4, end("Cotizá bases por cantidad", "Mandanos cantidad, altura y zona de entrega"), "fade")],
        sfx=[(0, "hit", -3), (2.2, "whoosh", -4), (2.9, "hit", -2), (4.6, "whoosh", -4)] +
            [(5.0 + .4 + i * .45, "tick", 0) for i in range(4)] + [(8.4, "whoosh", -4), (8.7, "pop", -1),
                                                                  (11.4, "pop", -2)], cover_t=1.6)


# =============================================================== R06 · Dónde ya están nuestros muebles (B2B, prueba)
CLIENTS = [("logoypf.png", "YPF Full", "Bases de mesa Flat y bancos de hierro", 3.4),
           ("mcdonaldslogo.png", "McDonald's", "Estructuras metálicas para mobiliario de salón", 2.2),
           ("burguerlogo.png", "Burger King", "Sillas y bancos de hierro", 2.0),
           ("shelllogo.png", "Shell Select", "Bases de mesa y sillas de hierro", 2.0),
           ("sandrologo.png", "Sandro Paris", "Mobiliario exhibidor de hierro", 3.4)]


def r06():
    def hook(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "¿Dónde ya están nuestros muebles?", "anton", 150, (80, 420), BLANCO, prog(t, 0, .3), max_w=920)
        text(c, "Spoiler: en lugares por los que pasás todos los días.", "archivo", 46, (80, 1050), LINEA,
             prog(t, .8, .4), weight=500, max_w=900)

    def client(k):
        lg, nm, what, sc = CLIENTS[k]

        def fn(c, t, d):
            c.paste(BLANCO, (0, 0, W, H))
            ImageDraw.Draw(c).text((80, 250), f"{k + 1}/5", font=font("anton", 90), fill=KAPPA)
            p = ease(prog(t, 0, .3))
            paste_rgba(c, img(lg, "RGBA"), (W // 2, 760), sc * (1.25 - .25 * p), alpha=p, shadow=False)
            text(c, what, "serif", 76, (W // 2, 1120), HIERRO, prog(t, .3, .4), align="center", max_w=900)
        return fn

    def custom(c, t, d):
        c.paste(KAPPA, (0, 0, W, H))
        text(c, "Y fabricamos lo tuyo", "anton", 150, (80, 330), BLANCO, prog(t, 0, .3), max_w=920)
        text(c, "desde un plano, un boceto o una foto. Si necesitás solo la estructura, también.", "serif", 72,
             (80, 700), BLANCO, prog(t, .5, .5), max_w=920)

    return Reel("R06-donde-estan-nuestros-muebles", [
        S(2.6, hook)] + [S(1.9, client(k), "slide" if k else "flash") for k in range(5)] + [
        S(3.2, custom, "wipe"),
        S(3.4, end("¿Equipás un local?", "Pedí presupuesto por WhatsApp: cantidad, medidas y zona"), "fade")],
        sfx=[(0, "hit", -3)] + [(2.6 + k * 1.9, "whoosh", -5) for k in range(5)] +
            [(2.6 + k * 1.9 + .1, "pop", 0) for k in range(5)] + [(12.1, "hit", -3), (15.3, "pop", -2)], cover_t=1.4)


# =============================================================== R07 · 3 preguntas antes de comprar un BKF (FAQ)
def r07():
    def hook(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        paste_rgba(c, sillon("negro-mate", "natural"), (W // 2, 1180), .72)
        text(c, "3 preguntas antes de comprar un BKF", "anton", 140, (80, 260), HIERRO, prog(t, 0, .3), max_w=920)
        disclaimer(c, RENDER)

    def q(n, question):
        def fn(c, t, d):
            c.paste(HIERRO, (0, 0, W, H))
            ImageDraw.Draw(c).text((80, 360), f"{n}", font=font("anton", 300), fill=KAPPA)
            text(c, question, "serif", 110, (80, 760), BLANCO, prog(t, 0, .4), max_w=920)
        return fn

    def a1(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        paste_rgba(c, sillon("cromado", "marron"), (W // 2 + 200, 1080), .7)
        for i, (v, lab) in enumerate([(77, "de ancho"), (87, "de profundidad"), (102, "de alto")]):
            p = prog(t, i * .35, .5)
            if p > 0:
                ImageDraw.Draw(c).text((80, 330 + i * 230), f"{int(v * ease(p))} cm", font=font("anton", 150),
                                       fill=HIERRO)
                text(c, lab, "archivo", 40, (80, 510 + i * 230), GRAFITO, p, weight=500)
        pill(c, "Y a medida, sin costo adicional", (80, 1060), BLANCO, KAPPA, 38, prog(t, 1.3, .4))
        disclaimer(c, RENDER)

    def a2(c, t, d):
        k = int(t / .3) % 15
        f, fl, l, ll = COMBOS[k]
        c.paste(BGS[k % 5], (0, 0, W, H))
        paste_rgba(c, sillon(f, l), (W // 2, 1060), .85)
        text(c, "5 acabados de estructura y 3 colores de cuero", "serif", 84, (80, 260), HIERRO, prog(t, 0, .4),
             max_w=920)
        pill(c, f"{fl} · {ll}", (80, 560), BLANCO, HIERRO, 34, 1)
        disclaimer(c, RENDER)

    def a3(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        rows = [("Estructura", "de por vida"), ("Pintura epoxi", "2 años"), ("Cuero", "1 año")]
        for i, (k, v) in enumerate(rows):
            p = prog(t, i * .4, .4)
            text(c, k, "archivo", 46, (80, 360 + i * 300), GRAFITO, p, weight=600)
            text(c, v, "anton", 150, (80, 420 + i * 300), KAPPA if i == 0 else HIERRO, p)

    return Reel("R07-3-preguntas-bkf", [
        S(2.2, hook), S(1.6, q(1, "¿Qué medidas tiene?"), "flash"), S(3.0, a1, "wipe"),
        S(1.6, q(2, "¿En qué colores viene?"), "flash"), S(3.0, a2, "wipe"),
        S(1.6, q(3, "¿Qué garantía tiene?"), "flash"), S(3.0, a3, "wipe"),
        S(3.4, end("¿Otra pregunta? Escribinos", "Respondemos por WhatsApp de lunes a viernes de 9 a 18"), "fade")],
        sfx=[(0, "hit", -3), (2.2, "hit", -3), (3.8, "whoosh", -5), (6.8, "hit", -3), (8.4, "whoosh", -5),
             (11.4, "hit", -3), (13.0, "whoosh", -5), (16.0, "pop", -2)], cover_t=1.2)


# =============================================================== R08 · El hermano menor del BKF (banco, decoración)
def r08():
    def hook(c, t, d):
        c.paste(ARENA, (0, 0, W, H))
        p = ease(prog(t, .4, .8))
        paste_rgba(c, sillon("negro-mate", "marron"), (W // 2 - int(220 * p), 1080), .8)
        if p > 0:
            paste_rgba(c, banco("negro-mate", "marron"), (W // 2 + 260, 1220), .55 * p)
        text(c, "El BKF tiene un hermano menor", "anton", 140, (80, 260), HIERRO, prog(t, 0, .3), max_w=920)
        disclaimer(c, RENDERS)

    def compare(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        # proporción real de alturas: 102 cm vs 45 cm (renders recortados a su contorno)
        base_y, unit = 1400, 7.0
        dr = ImageDraw.Draw(c)
        dr.line((60, base_y, W - 60, base_y), fill=LINEA, width=4)
        for x, h, im, lab, st in [(330, 102, sillon("negro-mate", "marron"), "Sillón · 102 cm", 0),
                                  (810, 45, banco("negro-mate", "marron"), "Banco · 45 cm", .35)]:
            im = im.crop(im.getbbox())
            p = ease(prog(t, st, .5))
            if p <= 0:
                continue
            hh = int(h * unit)
            im = im.resize((int(im.width * hh / im.height), hh), Image.LANCZOS)
            paste_rgba(c, im, (x, base_y - hh // 2 + int((1 - p) * 60)), alpha=p, shadow=False)
            text(c, lab, "archivo", 40, (x, base_y + 30), HIERRO, prog(t, st + .3, .4), align="center", weight=600)
        text(c, "La misma línea, en 38 × 38 × 45 cm", "serif", 80, (80, 260), HIERRO, prog(t, 0, .4), max_w=920)
        disclaimer(c, RENDERS)

    def uses(c, t, d):
        kenburns(c, "banco-bkf-hierro-cuero.jpg", t, d, z=(1.0, 1.15), f0=(.5, .65), f1=(.5, .6))
        pill(c, "Pie de cama", (80, 300), BLANCO, HIERRO, 44, prog(t, .2, .3))
        pill(c, "Asiento auxiliar", (80, 420), BLANCO, HIERRO, 44, prog(t, .7, .3))
        pill(c, "Hierro macizo de 12 mm + cuero", (80, 540), HIERRO, BLANCO, 36, prog(t, 1.2, .3))
        disclaimer(c, FONDO_EDITADO)

    def colors(c, t, d):
        k = int(t / .25) % 15
        f, fl, l, ll = COMBOS[(k * 4) % 15]
        c.paste(BGS[k % 5], (0, 0, W, H))
        paste_rgba(c, banco(f, l), (W // 2, 1000), 1.0)
        text(c, "También en 15 combinaciones", "anton", 120, (80, 260), HIERRO, prog(t, 0, .3), max_w=920)
        disclaimer(c, RENDER)

    return Reel("R08-el-hermano-menor-banco-bkf", [
        S(2.4, hook), S(3.0, compare, "wipe"), S(3.2, uses, "slide"), S(2.6, colors, "flash"),
        S(3.2, end("Sumalo al presupuesto del sillón", "O pedilo solo: se cotiza por WhatsApp"), "fade")],
        sfx=[(0, "hit", -3), (.5, "whoosh", -6), (2.4, "whoosh", -4), (5.4, "whoosh", -4), (8.6, "hit", -4),
             (11.2, "pop", -2)], cover_t=1.6)


# =============================================================== R09 · Cómo pedir en 3 pasos (capturas reales del sitio)
CAPS = "r09/"
PH_X, PH_Y, PH_W, PH_H = 170, 560, 740, 1180  # pantalla del celular en el Reel


def phone(c, shot, off, hl=None, t=0.0):
    """Marco de celular con una captura real (1080 px de ancho) desplazada `off` px; hl = (x, y) a resaltar."""
    s = PH_W / 1080
    im = img(CAPS + shot)
    crop = im.crop((0, int(off), 1080, int(off + PH_H / s))).resize((PH_W, PH_H), Image.LANCZOS)
    dr = ImageDraw.Draw(c)
    dr.rounded_rectangle((PH_X - 22, PH_Y - 22, PH_X + PH_W + 22, PH_Y + PH_H + 22), 70, fill=HIERRO)
    m = Image.new("L", (PH_W, PH_H), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, PH_W, PH_H), 50, fill=255)
    c.paste(crop, (PH_X, PH_Y), m)
    for hx, hy in (hl or []):
        x, y = PH_X + hx * s, PH_Y + (hy - off) * s
        r = 58 + 8 * math.sin(t * 8)
        dr.ellipse((x - r, y - r, x + r, y + r), outline=KAPPA, width=8)


def r09():
    msg = (ASSETS / CAPS / "4-mensaje.txt").read_text(encoding="utf-8").split("\n\nLlegué desde")[0]

    def hook(c, t, d):
        c.paste(KAPPA, (0, 0, W, H))
        text(c, "¿Cuánto sale un BKF?", "anton", 170, (80, 420), BLANCO, prog(t, 0, .3), max_w=920)
        text(c, "Te mostramos cómo pedir el precio en 3 pasos", "serif", 80, (80, 900), BLANCO, prog(t, .6, .5),
             max_w=920)

    def step(n, title, shot, off0, off1, hl=None):
        def fn(c, t, d):
            c.paste(CAL, (0, 0, W, H))
            ImageDraw.Draw(c).text((80, 250), str(n), font=font("anton", 200), fill=KAPPA)
            text(c, title, "serif", 74, (230, 290), HIERRO, prog(t, 0, .4), max_w=780)
            phone(c, shot, off0 + (off1 - off0) * ease_io(prog(t, .3, d - .8)), hl if t > d - 1.2 else None, t)
            pill(c, "Captura real de tallerkappa.com.ar", (W // 2, 1790), BLANCO, GRAFITO, 24, 1, center=True, weight=500)
        return fn

    def message(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "Y te llega así, con todo el detalle", "serif", 84, (80, 260), BLANCO, prog(t, 0, .4), max_w=920)
        shown = msg[:int(len(msg) * ease(prog(t, .5, d - 1.4)))]
        f = font("archivo", 36, 450)
        lines = []
        for para in shown.split("\n"):
            lines += wrap(para, f, 760) if para else [""]
        y0 = 560
        h = max(140, 52 * len(lines) + 60)
        ImageDraw.Draw(c).rounded_rectangle((100, y0, 980, y0 + h), 36, fill=BLANCO)
        for i, ln in enumerate(lines):
            ImageDraw.Draw(c).text((140, y0 + 30 + 52 * i), ln, font=f, fill=HIERRO)
        pill(c, "Mensaje real que arma la web", (W // 2, 1790), HIERRO, LINEA, 24, 1, center=True, weight=500)

    return Reel("R09-como-pedir-en-3-pasos", [
        S(2.4, hook),
        S(3.6, step(1, "Entrá al Sillón BKF desde el link de la bio", "1-ficha.png", 0, 260), "wipe"),
        S(3.8, step(2, "Elegí estructura y cuero", "2-elegir-color.png", 0, 160, [(405, 609), (255, 858)]), "slide"),
        S(3.8, step(3, "Agregalo y tocá «Pedir presupuesto»", "3-presupuesto.png", 250, 600, [(540, 1917)]), "slide"),
        S(4.4, message, "wipe"),
        S(3.2, end("Armá el tuyo en la web", "Elegí, agregá y pedí: te respondemos por WhatsApp"), "fade")],
        sfx=[(0, "hit", -3), (2.4, "whoosh", -4), (6.0, "whoosh", -4), (9.8, "whoosh", -4), (13.6, "whoosh", -4),
             (17.6, "hit", -4), (18.0, "pop", -2)], cover_t=1.4)


# =============================================================== R11 · Solo la estructura (fabricantes, mueblerías, tapiceros)
def r11():
    def hook(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "¿Hacés muebles y te falta la parte de hierro?", "anton", 140, (80, 380), BLANCO, prog(t, 0, .35),
             max_w=920)

    def draw(photo, label, zoom, fx, fy):
        def fn(c, t, d):
            c.paste(CAL, (0, 0, W, H))
            for gy in range(0, H, 60):
                ImageDraw.Draw(c).line((0, gy, W, gy), fill=(230, 225, 216), width=1)
            draw_lines(c, photo, prog(t, 0, d * .55), box=(40, 520, W - 40, 1480), color=HIERRO, width=4,
                       zoom=zoom, fx=fx, fy=fy, lo=110, hi=230)
            text(c, label, "serif", 84, (80, 280), HIERRO, prog(t, 0, .4), max_w=920)
            pill(c, "Ilustración", (W // 2, 1560), BLANCO, GRAFITO, 24, 1, center=True, weight=500)
        return fn

    def how(c, t, d):
        c.paste(KAPPA, (0, 0, W, H))
        text(c, "Te hacemos solo la estructura", "anton", 140, (80, 300), BLANCO, prog(t, 0, .3), max_w=920)
        text(c, "desde un plano, un boceto o una foto", "serif", 80, (80, 880), BLANCO, prog(t, .5, .4), max_w=920)

    def need(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        text(c, "Para cotizar, mandanos:", "serif", 90, (80, 280), HIERRO, prog(t, 0, .4), max_w=920)
        for i, s_ in enumerate(["Qué pieza es", "Medidas o plano", "Cantidad", "Acabado o color", "Zona de entrega"]):
            p = prog(t, .4 + i * .3, .3)
            pill(c, f"{i + 1}. {s_}", (80, 480 + i * 130), BLANCO, HIERRO, 46, p)

    return Reel("R11-solo-la-estructura", [
        S(2.4, hook),
        S(2.6, draw("sillon-bkf-hierro-cuero.jpg", "Estructuras de asientos", 1.05, .5, .55), "wipe"),
        S(2.6, draw("base-mesa-flat-hierro.jpg", "Bases de mesa", 1.25, .5, .55), "slide"),
        S(2.6, draw("banco-bkf-hierro-cuero.jpg", "Bancos", 1.1, .55, .6), "slide"),
        S(3.0, how, "flash"), S(3.6, need, "wipe"),
        S(3.2, end("Cotizá estructuras por encargo", "Hierro macizo, fabricado en San Martín"), "fade")],
        sfx=[(0, "hit", -3), (2.4, "whoosh", -4), (5.0, "whoosh", -4), (7.6, "whoosh", -4), (10.2, "hit", -3)] +
            [(13.2 + .4 + i * .3, "tick", -6) for i in range(5)] + [(16.8, "pop", -2)], cover_t=1.6)


ALL = {"R01": r01, "R02": r02, "R03": r03, "R04": r04, "R05": r05, "R06": r06, "R07": r07, "R08": r08, "R09": r09, "R11": r11}

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    keys = args or list(ALL)
    for k in keys:
        r = ALL[k]()
        if "--audio" in sys.argv:
            print("audio", r.remux_audio())
        elif "--sheet" in sys.argv:
            ts = [min(r.dur - .05, x) for x in [i * r.dur / 8 + .7 for i in range(8)]]
            p = ROOT.parent / "resultados" / f"hoja-{r.slug}.jpg"
            p.parent.mkdir(exist_ok=True)
            r.sheet(p, ts); print("hoja", p)
        else:
            print("ok", r.render(), f"{r.dur:.1f}s")
