"""Portadas de destacados (1080x1920; Instagram muestra solo el círculo central). Estilo: papel, trazo hierro, aro rojo."""
from tk import *

OUT_D = ROOT.parent / "portadas" / "destacados"


def base(draw_icon, name):
    c = Image.new("RGB", (W, H), CAL)
    dr = ImageDraw.Draw(c)
    cx, cy, R = W // 2, H // 2, 470
    dr.ellipse((cx - R, cy - R, cx + R, cy + R), outline=KAPPA, width=14)
    draw_icon(c, dr, cx, cy)
    OUT_D.mkdir(parents=True, exist_ok=True)
    c.save(OUT_D / f"{name}.jpg", quality=92)
    return c


def lines_icon(photo, zoom, fx, fy, lo=110, hi=230):
    def f(c, dr, cx, cy):
        box = (cx - 380, cy - 380, cx + 380, cy + 380)
        draw_lines(c, photo, 1.0, box=box, color=HIERRO, width=7, zoom=zoom, fx=fx, fy=fy, lo=lo, hi=hi)
    return f


def bkf(c, dr, cx, cy):
    im = img("variantes/sillon-bkf-premium-negro-mate-natural-1080.webp", "RGBA")
    im = im.crop(im.getbbox())
    k = 680 / max(im.size)
    paste_rgba(c, im, (cx, cy + 20), k, shadow=False)


def steps(c, dr, cx, cy):
    f = font("anton", 230)
    for i, n in enumerate("123"):
        x = cx - 260 + i * 260
        dr.ellipse((x - 100, cy - 100, x + 100, cy + 100), fill=HIERRO if i < 2 else KAPPA)
        dr.text((x, cy + 6), n, font=font("anton", 150), fill=BLANCO, anchor="mm")


def shield(c, dr, cx, cy):
    pts = [(cx, cy - 300), (cx + 250, cy - 200), (cx + 230, cy + 60), (cx, cy + 300), (cx - 230, cy + 60), (cx - 250, cy - 200)]
    dr.line(pts + [pts[0]], fill=HIERRO, width=26, joint="curve")
    dr.line([(cx - 110, cy), (cx - 20, cy + 95), (cx + 130, cy - 90)], fill=KAPPA, width=30, joint="curve")


def store(c, dr, cx, cy):
    dr.rectangle((cx - 280, cy - 90, cx + 280, cy + 260), outline=HIERRO, width=24)
    dr.rectangle((cx - 320, cy - 230, cx + 320, cy - 130), fill=KAPPA)  # toldo
    for i in range(5):
        x0 = cx - 320 + i * 128
        dr.pieslice((x0, cy - 190, x0 + 128, cy - 70), 0, 180, fill=KAPPA)
    dr.rectangle((cx - 70, cy + 60, cx + 70, cy + 260), fill=HIERRO)


if __name__ == "__main__":
    base(bkf, "1-bkf")
    base(lines_icon("base-mesa-flat-hierro.jpg", 1.25, .5, .55), "2-bares")
    base(store, "3-clientes")
    base(steps, "4-como-pedir")
    base(shield, "5-garantia")
    imgs = [Image.open(OUT_D / f).resize((270, 480)) for f in sorted(p.name for p in OUT_D.glob("*.jpg"))]
    sheet = Image.new("RGB", (270 * len(imgs), 480))
    for i, im in enumerate(imgs):
        sheet.paste(im, (270 * i, 0))
    sheet.save(ROOT.parent / "resultados" / "hoja-destacados.jpg")
    print("ok", len(imgs))
