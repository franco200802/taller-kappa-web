"""Tanda 2: R13 (mitos del BKF), R14 (hierro macizo vs. tubo), E1 y E2 (en inglés, para arquitectos e interioristas).

    python reels2.py            # todos
    python reels2.py R14 --sheet

Datos: products.js (definición, FAQ «¿Existe una mesa BKF?»), GuiaBKF.jsx («si es de hierro macizo redondo o de tubo, y
qué diámetro tiene»), faq.js («sin tubos ni rellenos»), projects.js. Nada de afirmaciones sobre la competencia.
"""
import sys
from tk import *
from reels import sillon, banco, S, end, COMBOS, BGS, RENDER, RENDERS


def end_en(cta, sub=None):
    return lambda c, t, d: end_card(c, t, d, cta, sub, en=True)


# =============================================================== R13 · 4 mitos del BKF
def r13():
    def hook(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "4 mitos del sillón BKF", "anton", 170, (80, 380), BLANCO, prog(t, 0, .3), max_w=920)
        text(c, "¿Cuál creías vos?", "serif", 64, (80, 800), LINEA, prog(t, .7, .4), max_w=900)

    def myth(n, mito, real, visual):
        def fn(c, t, d):
            visual(c, t, d)
            ov = Image.new("RGBA", c.size, (0, 0, 0, 0))
            ImageDraw.Draw(ov).rectangle((0, 0, W, 900), fill=(25, 24, 23, 225))
            c.paste(ov, (0, 0), ov)
            ImageDraw.Draw(c).text((80, 230), f"MITO {n}", font=font("anton", 70), fill=KAPPA)
            q = prog(t, 0, .3)
            text(c, mito, "serif", 76, (80, 330), BLANCO, q, max_w=920)
            if t > 1.4:  # tachado y realidad
                p = ease(prog(t, 1.4, .35))
                ImageDraw.Draw(c).line((70, 380, 70 + int(930 * p), 380), fill=KAPPA, width=10)
                text(c, real, "archivo", 46, (80, 560), BLANCO, prog(t, 1.6, .4), max_w=920, weight=600)
        return fn

    def v_render(f, l, bg=CAL):
        def v(c, t, d):
            c.paste(bg, (0, 0, W, H))
            paste_rgba(c, sillon(f, l), (W // 2, 1300), .75)
            disclaimer(c, RENDER)
        return v

    def v_colors(c, t, d):
        k = int(t / .25) % 15
        f, fl, l, ll = COMBOS[k]
        c.paste(BGS[k % 5], (0, 0, W, H))
        paste_rgba(c, sillon(f, l), (W // 2, 1300), .75)
        disclaimer(c, RENDERS)

    def v_photo(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(2.6, 2.9), f0=(.36, .82), f1=(.38, .8))

    def v_table(c, t, d):
        kenburns(c, "base-mesa-flat-hierro.jpg", t, d, z=(1.0, 1.1), f0=(.5, .7), f1=(.5, .75))
        disclaimer(c, FONDO_EDITADO)

    return Reel("R13-4-mitos-del-bkf", [
        S(2.4, hook),
        S(4.0, myth(1, "«BKF es una marca»", "Son las iniciales de Bonet, Kurchan y Ferrari Hardoy, los arquitectos que lo diseñaron en Buenos Aires en 1938.", v_render("negro-mate", "marron")), "wipe"),
        S(4.0, myth(2, "«Existe la mesa BKF»", "BKF es el nombre de un sillón. Para mesas, nosotros hacemos bases, como la Base Flat.", v_table), "slide"),
        S(4.0, myth(3, "«Viene en negro o marrón y listo»", "Lo hacemos en 5 acabados de estructura y 3 colores de cuero, y a medida sin costo adicional.", v_colors), "slide"),
        S(4.0, myth(4, "«Son todos iguales»", "Preguntá de qué es la estructura y qué diámetro tiene. El nuestro: hierro redondo macizo de 12 mm.", v_photo), "slide"),
        S(3.2, end("¿Lo querés en tu casa?", "Elegí estructura y cuero en la web"), "fade")],
        sfx=[(0, "hit", -3)] + [(2.4 + 4 * i, "whoosh", -6) for i in range(4)] +
            [(2.4 + 4 * i + 1.4, "hit", -8) for i in range(4)] + [(18.4, "pop", -2)], cover_t=1.2)


# =============================================================== R14 · Hierro macizo vs. tubo (educativo)
def r14():
    def section(c, cx, cy, r, solid, label, p):
        dr = ImageDraw.Draw(c)
        rr = int(r * ease(p))
        if rr < 2:
            return
        dr.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=HIERRO)
        if not solid:
            ri = int(rr * .72)
            dr.ellipse((cx - ri, cy - ri, cx + ri, cy + ri), fill=CAL)
        text(c, label, "archivo", 46, (cx, cy + r + 50), HIERRO, p, align="center", weight=700)

    def hook(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        text(c, "Dos sillones pueden verse iguales…", "anton", 130, (80, 260), HIERRO, prog(t, 0, .3), max_w=920)
        a = sillon("negro-mate", "marron")
        paste_rgba(c, a, (300, 1150), .5 * ease(prog(t, .5, .4)) + .01)
        paste_rgba(c, a, (780, 1150), .5 * ease(prog(t, .7, .4)) + .01)
        disclaimer(c, RENDERS)

    def cut(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        text(c, "…y ser muy distintos por dentro", "anton", 120, (80, 260), HIERRO, prog(t, 0, .3), max_w=920)
        section(c, 300, 900, 180, False, "Tubo (hueco)", prog(t, .5, .5))
        section(c, 780, 900, 180, True, "Macizo", prog(t, 1.0, .5))
        pill(c, "Corte ilustrativo, no a escala", (W // 2, 1500), BLANCO, GRAFITO, 24, 1, center=True, weight=500)

    def ask(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "Antes de comprar, preguntá:", "serif", 88, (80, 300), BLANCO, prog(t, 0, .4), max_w=920)
        pill(c, "¿Es de hierro macizo o de tubo?", (80, 560), HIERRO, BLANCO, 44, prog(t, .6, .3))
        pill(c, "¿Qué diámetro tiene?", (80, 680), HIERRO, BLANCO, 44, prog(t, 1.2, .3))

    def ours(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(2.6, 2.3), f0=(.36, .82), f1=(.38, .78))
        text(c, "El nuestro", "anton", 120, (80, 250), BLANCO, prog(t, 0, .3), bg=HIERRO)
        pill(c, "Hierro redondo macizo de 12 mm", (80, 460), BLANCO, KAPPA, 42, prog(t, .4, .3))
        pill(c, "Sin tubos ni rellenos", (80, 570), HIERRO, BLANCO, 42, prog(t, .8, .3))
        pill(c, "Estructura con garantía de por vida", (80, 680), HIERRO, BLANCO, 42, prog(t, 1.2, .3))

    return Reel("R14-hierro-macizo-o-tubo", [
        S(2.6, hook), S(3.6, cut, "wipe"), S(3.2, ask, "flash"), S(3.8, ours, "wipe"),
        S(3.2, end("Preguntanos lo que quieras", "Te respondemos por WhatsApp"), "fade")],
        sfx=[(0, "hit", -3), (2.6, "whoosh", -5), (3.1, "metal", -8), (3.6, "metal", -6), (6.2, "hit", -4),
             (9.4, "whoosh", -5), (13.2, "pop", -2)], cover_t=4.0)


# =============================================================== E1 · The BKF chair, still made in Buenos Aires (EN)
def e1():
    def hook(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        draw_lines(c, "FOTOLINDABKF.jpeg", prog(t, 0, d * 1.4), box=(0, 600, W, 1500), color=(120, 116, 110), width=3,
                   zoom=1.25, fx=.42, fy=.62)
        text(c, "Designed in Buenos Aires, 1938", "anton", 140, (80, 260), BLANCO, prog(t, 0, .3), max_w=920)

    def names(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        for i, (ch, nm) in enumerate([("B", "Antonio Bonet"), ("K", "Juan Kurchan"), ("F", "Jorge Ferrari Hardoy")]):
            y = 360 + i * 270
            ImageDraw.Draw(c).text((90, y - 40), ch, font=font("anton", 230), fill=KAPPA)
            text(c, nm, "serif", 84, (330, y + 40), BLANCO, prog(t, i * .35, .35), max_w=700)
        text(c, "Three architects. Their initials named the chair.", "archivo", 44, (90, 1220), LINEA, prog(t, 1.2, .5),
             weight=500, max_w=900)

    def made(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(1.15, 1.0), f0=(.45, .6), f1=(.45, .55))
        text(c, "Still made in Buenos Aires", "anton", 120, (80, 250), BLANCO, prog(t, 0, .3), bg=HIERRO, max_w=920)
        pill(c, "Solid 12 mm round iron frame", (80, 600), HIERRO, BLANCO, 40, prog(t, .6, .3))
        pill(c, "Vegetable-tanned cowhide", (80, 700), HIERRO, BLANCO, 40, prog(t, 1.0, .3))

    def options(c, t, d):
        k = int(t / .25) % 15
        f, fl, l, ll = COMBOS[k]
        c.paste(BGS[k % 5], (0, 0, W, H))
        paste_rgba(c, sillon(f, l), (W // 2, 1050), .85)
        text(c, "5 frame finishes × 3 leathers. Custom sizes at no extra cost.", "serif", 76, (80, 260), HIERRO,
             prog(t, 0, .4), max_w=920)
        pill(c, "3D renders of each combination", (W // 2, 1500), BLANCO, HIERRO, 24, 1, center=True, weight=500)

    return Reel("E1-bkf-chair-made-in-buenos-aires", [
        S(2.6, hook), S(3.6, names, "wipe"), S(3.4, made, "wipe"), S(3.4, options, "flash"),
        S(3.4, end_en("Specifying furniture for a project?", "Quotes by WhatsApp"), "fade")],
        sfx=[(0, "hit", -8), (2.6, "whoosh", -6), (6.2, "whoosh", -6), (9.6, "hit", -9), (13.0, "pop", -4)],
        cover_t=1.6)


# =============================================================== E2 · Custom iron frames from your drawing (EN)
def e2():
    def hook(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        text(c, "Architects & interior designers:", "serif", 80, (80, 300), LINEA, prog(t, 0, .3), max_w=920)
        text(c, "send us the drawing", "anton", 170, (80, 480), BLANCO, prog(t, .4, .3), max_w=920)

    def draw(photo, label, zoom, fx, fy):
        def fn(c, t, d):
            c.paste(CAL, (0, 0, W, H))
            for gy in range(0, H, 60):
                ImageDraw.Draw(c).line((0, gy, W, gy), fill=(230, 225, 216), width=1)
            draw_lines(c, photo, prog(t, 0, d * .55), box=(40, 520, W - 40, 1480), color=HIERRO, width=4,
                       zoom=zoom, fx=fx, fy=fy, lo=110, hi=230)
            text(c, label, "serif", 84, (80, 280), HIERRO, prog(t, 0, .4), max_w=920)
            pill(c, "Illustration", (W // 2, 1560), BLANCO, GRAFITO, 24, 1, center=True, weight=500)
        return fn

    def how(c, t, d):
        c.paste(KAPPA, (0, 0, W, H))
        text(c, "We build the iron frame", "anton", 140, (80, 300), BLANCO, prog(t, 0, .3), max_w=920)
        text(c, "from a plan, a sketch or a photo. Frame only is fine too.", "serif", 76, (80, 880), BLANCO,
             prog(t, .5, .4), max_w=920)

    def proof(c, t, d):
        c.paste(BLANCO, (0, 0, W, H))
        text(c, "Our iron furniture is in", "serif", 84, (80, 280), HIERRO, prog(t, 0, .4), max_w=920)
        logos = [("logoypf.png", 2.4), ("mcdonaldslogo.png", 1.6), ("sandrologo.png", 2.4)]
        for i, (lg, sc) in enumerate(logos):
            p = ease(prog(t, .3 + i * .3, .3))
            paste_rgba(c, img(lg, "RGBA"), (W // 2, 620 + i * 300), sc * (.9 + .1 * p), alpha=p, shadow=False)

    def need(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        text(c, "To quote, send us:", "serif", 90, (80, 280), HIERRO, prog(t, 0, .4), max_w=920)
        for i, s_ in enumerate(["The piece", "Sizes or drawing", "Quantity", "Finish or colour", "Delivery area"]):
            pill(c, f"{i + 1}. {s_}", (80, 480 + i * 130), BLANCO, HIERRO, 46, prog(t, .4 + i * .3, .3))

    return Reel("E2-custom-iron-frames-for-architects", [
        S(2.6, hook),
        S(2.6, draw("sillon-bkf-hierro-cuero.jpg", "Chair frames", 1.05, .5, .55), "wipe"),
        S(2.6, draw("base-mesa-flat-hierro.jpg", "Table bases", 1.25, .5, .55), "slide"),
        S(3.0, how, "flash"), S(3.0, proof, "wipe"), S(3.6, need, "wipe"),
        S(3.4, end_en("Get a quote", "Made in San Martín, Buenos Aires"), "fade")],
        sfx=[(0, "hit", -3), (2.6, "whoosh", -5), (5.2, "whoosh", -5), (7.8, "hit", -4), (10.8, "whoosh", -5)] +
            [(13.8 + .4 + i * .3, "tick", -8) for i in range(5)] + [(17.4, "pop", -2)], cover_t=1.4)


ALL = {"R13": r13, "R14": r14, "E1": e1, "E2": e2}
if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    for k in args or list(ALL):
        r = ALL[k]()
        if "--sheet" in sys.argv:
            ts = [min(r.dur - .05, i * r.dur / 8 + .9) for i in range(8)]
            p = ROOT.parent / "resultados" / f"hoja-{r.slug}.jpg"
            r.sheet(p, ts); print("hoja", p)
        else:
            print("ok", r.render(), f"{r.dur:.1f}s")
