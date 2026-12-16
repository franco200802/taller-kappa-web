"""Reels con voz en off (V1-V3). Voz: ElevenLabs eleven_v4 (cuenta conectada, plan gratis), toma A de cada guion;
los tiempos de cada palabra vienen de la generación (palabras.py) y manejan los subtítulos y los cortes.

    python voz.py            # los tres
    python voz.py V2         # uno
    python voz.py V2 --sheet # hoja de control
"""
import sys
from tk import *
from tk import Reel
from reels import sillon, banco, S, end, COMBOS, BGS, RENDERS

VOZ = ROOT / "voz"
sys.path.insert(0, str(VOZ))
import palabras as P  # noqa: E402  (tiempos de cada palabra, en voz/)


def chunks(words, max_words=4):
    """Agrupa palabras en frases cortas para el subtítulo: corta en puntuación o cada `max_words`."""
    out, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) >= max_words or w[0][-1] in ".,:?":
            out.append(cur); cur = []
    if cur:
        out.append(cur)
    return out


def captions(c, T, words, until):
    """Subtítulo de la frase que suena; la palabra que suena, en rojo."""
    if T >= until:
        return
    for ch in chunks(words):
        a, b = ch[0][1], ch[-1][2] + .25
        if a - .05 <= T < b:
            f = font("archivo", 64, 800)
            texts = [w[0] for w in ch]
            space = f.getlength(" ")
            widths = [f.getlength(s) for s in texts]
            total = sum(widths) + space * (len(texts) - 1)
            if total > 940:  # frase larga: achica
                f = font("archivo", 52, 800); space = f.getlength(" ")
                widths = [f.getlength(s) for s in texts]; total = sum(widths) + space * (len(texts) - 1)
            x, y = (W - total) / 2, 1330
            layer = Image.new("RGBA", c.size, (0, 0, 0, 0))
            dr = ImageDraw.Draw(layer)
            dr.rounded_rectangle((x - 30, y - 18, x + total + 30, y + f.size + 26), 22, fill=(25, 24, 23, 215))
            for (s, ws, we), wdt in zip(ch, widths):
                active = ws - .03 <= T < we + .08
                if active:
                    dr.rounded_rectangle((x - 8, y - 6, x + wdt + 8, y + f.size + 12), 12, fill=KAPPA + (255,))
                dr.text((x, y), s, font=f, fill=BLANCO + (255,))
                x += wdt + space
            c.paste(layer, (0, 0), layer)
            return


class VoiceReel(Reel):
    def __init__(self, slug, scenes, voice, words, captions_until, sfx=(), cover_t=None):
        super().__init__(slug, scenes, sfx=sfx, bed="bed.wav", bed_gain=-24.0, cover_t=cover_t)
        self.voice, self.words, self.cap_until = voice, words, captions_until

    def frame(self, T):
        cv = super().frame(T)
        captions(cv, T, self.words, self.cap_until)
        return cv

    def audio(self, wav):
        # voz + cama baja + efectos suaves; después, la misma normalización en dos pasadas que el resto
        self.sfx = [(t, n, g) for t, n, g in self.sfx]
        inputs = ["-i", str(VOZ / self.voice), "-stream_loop", "-1", "-i", str(SFX / self.bed)]
        filt = ["[0:a]aresample=48000,highpass=f=80,acompressor=threshold=-18dB:ratio=3:attack=5:release=100,"
                "apad[v]",
                f"[1:a]atrim=0:{self.dur},volume={self.bed_gain}dB,afade=t=in:d=0.5,afade=t=out:st={self.dur - 1.2}:d=1.2[b]"]
        labels = ["[v]", "[b]"]
        for j, (tt, name, g) in enumerate(self.sfx):
            inputs += ["-i", str(SFX / f"{name}.wav")]
            ms = int(tt * 1000)
            filt.append(f"[{j + 2}:a]volume={g}dB,adelay={ms}|{ms}[s{j}]")
            labels.append(f"[s{j}]")
        filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,atrim=0:{self.dur},"
                    "aformat=sample_rates=48000:channel_layouts=stereo[a]")
        raw = wav.with_name(wav.stem + ".raw.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(filt), "-map", "[a]",
                        "-ar", "48000", str(raw)], check=True)
        from tk import measure_lufs, TARGET_LUFS, PEAK_DB
        gain = TARGET_LUFS - measure_lufs(raw)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                        f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={10 ** (PEAK_DB / 20):.3f}:attack=0.5:"
                        "release=60:level=false,aresample=48000", "-ar", "48000", str(wav)], check=True)
        raw.unlink(missing_ok=True)


def label(c, s, p, y=270, size=96):
    text(c, s, "serif", size, (80, y), BLANCO, p, max_w=920, bg=HIERRO)


# =============================================================== V1 · ¿Dónde queda lindo un BKF? (decoración)
def v1():
    def hook(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(1.35, 1.2), f0=(.45, .6), f1=(.45, .58))
        text(c, "¿Dónde queda lindo un BKF?", "anton", 140, (80, 260), BLANCO, prog(t, 0, .3), max_w=920, bg=HIERRO)

    def living(c, t, d):
        kenburns(c, "FOTOLINDABKF.jpeg", t, d, z=(1.0, 1.15), f0=(.5, .5), f1=(.62, .35))
        pill(c, "En el living, junto a la ventana", (80, 270), HIERRO, BLANCO, 40, prog(t, .1, .3))

    def corner(c, t, d):
        kenburns(c, "sillon-bkf-hierro-cuero.jpg", t, d, z=(1.15, 1.0), f0=(.5, .55), f1=(.5, .5))
        pill(c, "En ese rincón vacío", (80, 270), HIERRO, BLANCO, 40, prog(t, .1, .3))
        disclaimer(c, FONDO_EDITADO)

    def bedroom(c, t, d):
        c.paste(ARENA, (0, 0, W, H))
        # cama sugerida con líneas (ilustración) y el banco al pie
        dr = ImageDraw.Draw(c)
        dr.rounded_rectangle((140, 470, 940, 800), 30, outline=GRAFITO, width=6)
        dr.rounded_rectangle((180, 500, 480, 610), 30, outline=GRAFITO, width=5)
        dr.rounded_rectangle((600, 500, 900, 610), 30, outline=GRAFITO, width=5)
        dr.line((140, 800, 140, 900), fill=GRAFITO, width=6); dr.line((940, 800, 940, 900), fill=GRAFITO, width=6)
        p = ease(prog(t, .2, .6))
        im = banco("negro-mate", "natural")
        im = im.crop(im.getbbox())
        paste_rgba(c, im, (W // 2, 1120 + int((1 - p) * 80)), 300 / im.height, alpha=p)
        pill(c, "En el dormitorio, al pie de la cama", (80, 270), BLANCO, HIERRO, 40, prog(t, .1, .3))
        pill(c, "Banco BKF: render 3D · cama ilustrada", (W // 2, 1500), BLANCO, GRAFITO, 24, 1, center=True, weight=500)

    def materials(c, t, d):
        c.paste(HIERRO, (0, 0, W, H))
        top = cover(img("FOTOLINDABKF.jpeg"), W, 560, 2.4 + .2 * prog(t, 0, d), .44, .6)
        bot = cover(img("FOTOLINDABKF.jpeg"), W, 560, 3.0 + .2 * prog(t, 0, d), .36, .82)
        c.paste(top, (0, 560)); c.paste(bot, (0, 1130))
        ImageDraw.Draw(c).rectangle((0, 1120, W, 1130), fill=KAPPA)
        pill(c, "Hierro macizo de 12 mm", (80, 300), BLANCO, KAPPA, 42, prog(t, 0, .3))
        pill(c, "Cuero vacuno curtido al vegetal", (80, 410), HIERRO, BLANCO, 42, prog(t, .6, .3))

    return VoiceReel("V1-donde-queda-lindo-un-bkf", [
        S(2.55, hook), S(3.9, living, "wipe"), S(3.0, corner, "slide"), S(3.55, bedroom, "slide"),
        S(3.1, materials, "wipe"), S(3.4, end("Elegí el tuyo en la web", "Estructura, cuero y presupuesto por WhatsApp"), "fade")],
        voice="v1-donde-queda-lindo-a.mp3", words=P.V1, captions_until=16.1,
        sfx=[(2.55, "whoosh", -10), (6.45, "whoosh", -10), (9.45, "whoosh", -10), (13.0, "whoosh", -10),
             (16.1, "pop", -6)], cover_t=1.2)


# =============================================================== V2 · Base Flat para tu bar (gastronomía)
def v2():
    def hook(c, t, d):
        c.paste(ARENA, (0, 0, W, H))
        a = math.sin(t * 36) * 3 * (1 - prog(t, 1.2, .6))
        tile = cover(img("base-mesa-flat-hierro.jpg"), 900, 1250, 1.0, .5, .55).rotate(a, Image.BICUBIC, fillcolor=ARENA)
        c.paste(tile, (90, 440))
        text(c, "¿Tenés un bar?", "anton", 170, (80, 250), HIERRO, prog(t, 0, .25), max_w=920, bg=ARENA)
        disclaimer(c, FONDO_EDITADO)

    def spec(c, t, d):
        kenburns(c, "base-mesa-flat-hierro.jpg", t, d, z=(1.0, 1.2), f0=(.5, .5), f1=(.5, .8))
        text(c, "Base de Mesa Flat", "anton", 110, (80, 250), HIERRO, prog(t, 0, .3), bg=CAL)
        pill(c, "Chapa torneada de 10 mm", (80, 430), BLANCO, HIERRO, 40, prog(t, .9, .3))
        pill(c, "Pesada: la mesa no baila", (80, 540), BLANCO, KAPPA, 40, prog(t, 3.3, .3))
        disclaimer(c, FONDO_EDITADO)

    def heights(c, t, d):
        kenburns(c, "base-mesa-flat-hierro.jpg", t, d, z=(1.1, 1.1), blur=18, dim=.55)
        for i, (v, lab, st) in enumerate([(73, "cm · mesa", .2), (105, "cm · barra", 2.3)]):
            p = prog(t, st, .4)
            if p > 0:
                ImageDraw.Draw(c).text((80, 330 + i * 380), f"{int(v * ease(p))}", font=font("anton", 260), fill=BLANCO)
                text(c, lab, "archivo", 56, (80 + (300 if v < 100 else 420), 520 + i * 380), LINEA, p, weight=600)
        pill(c, "Admite tapas grandes", (80, 1110), HIERRO, BLANCO, 44, prog(t, 4.3, .3))

    def ypf(c, t, d):
        c.paste(BLANCO, (0, 0, W, H))
        lg = img("logoypf.png", "RGBA")
        p = ease(prog(t, 0, .4))
        paste_rgba(c, lg, (W // 2, 760), 3.4 * (.85 + .15 * p), alpha=p, shadow=False)
        text(c, "Ya la usan las tiendas YPF Full", "serif", 84, (W // 2, 330), HIERRO, prog(t, 0, .4), align="center",
             max_w=920)

    return VoiceReel("V2-base-flat-para-tu-bar", [
        S(2.5, hook), S(6.0, spec, "wipe"), S(6.2, heights, "flash"), S(2.6, ypf, "slide"),
        S(3.6, end("Pedí presupuesto por cantidad", "Cantidad, altura y zona de entrega por WhatsApp"), "fade")],
        voice="v2-base-flat-bares-a.mp3", words=P.V2, captions_until=17.3,
        sfx=[(2.5, "whoosh", -10), (8.5, "whoosh", -10), (14.7, "whoosh", -10), (17.3, "pop", -6)], cover_t=1.4)


# =============================================================== V3 · ¿Para qué sirve el banco BKF?
def v3():
    def hook(c, t, d):
        k = int(t / .35) % 15
        f, fl, l, ll = COMBOS[(k * 4) % 15]
        c.paste(BGS[k % 5], (0, 0, W, H))
        paste_rgba(c, banco(f, l), (W // 2, 1050), .9)
        text(c, "¿Para qué sirve el banco BKF?", "anton", 140, (80, 250), HIERRO, prog(t, 0, .3), max_w=920)
        disclaimer(c, RENDERS)

    def foot(c, t, d):
        c.paste(ARENA, (0, 0, W, H))
        dr = ImageDraw.Draw(c)
        dr.rounded_rectangle((140, 480, 940, 800), 30, outline=GRAFITO, width=6)
        dr.rounded_rectangle((180, 510, 480, 610), 30, outline=GRAFITO, width=5)
        dr.rounded_rectangle((600, 510, 900, 610), 30, outline=GRAFITO, width=5)
        im = banco("cromado", "marron"); im = im.crop(im.getbbox())
        paste_rgba(c, im, (W // 2, 1120), 300 / im.height)
        pill(c, "Al pie de la cama", (80, 270), BLANCO, HIERRO, 44, prog(t, 0, .3))
        pill(c, "para dejar la ropa o calzarte", (80, 380), HIERRO, BLANCO, 36, prog(t, 1.2, .3))
        pill(c, "Banco BKF: render 3D · cama ilustrada", (W // 2, 1500), BLANCO, GRAFITO, 24, 1, center=True, weight=500)

    def pair(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        base_y, unit = 1400, 7.0
        for x, h, im in [(360, 102, sillon("negro-mate", "marron")), (820, 45, banco("negro-mate", "marron"))]:
            im = im.crop(im.getbbox()); hh = int(h * unit)
            paste_rgba(c, im.resize((int(im.width * hh / im.height), hh), Image.LANCZOS), (x, base_y - hh // 2),
                       shadow=False)
        pill(c, "Al lado del sillón, para apoyar los pies", (80, 270), BLANCO, HIERRO, 40, prog(t, 0, .3))
        disclaimer(c, RENDERS)

    def guests(c, t, d):
        kenburns(c, "banco-bkf-hierro-cuero.jpg", t, d, z=(1.0, 1.15), f0=(.5, .6), f1=(.5, .55))
        pill(c, "O asiento extra cuando llegan visitas", (80, 270), BLANCO, HIERRO, 40, prog(t, 0, .3))
        disclaimer(c, FONDO_EDITADO)

    def size(c, t, d):
        c.paste(CAL, (0, 0, W, H))
        im = banco("negro-mate", "natural"); im = im.crop(im.getbbox())
        paste_rgba(c, im, (W // 2, 1020), 560 / im.height)
        for i, (v, lab) in enumerate([(38, "ancho"), (38, "profundidad"), (45, "alto")]):
            p = prog(t, i * .7, .4)
            if p > 0:
                pill(c, f"{v} cm de {lab}", (80 + i * 0, 270 + i * 100), BLANCO, KAPPA if i == 2 else HIERRO, 40, p)
        disclaimer(c, RENDER)

    return VoiceReel("V3-para-que-sirve-el-banco-bkf", [
        S(2.3, hook), S(3.95, foot, "wipe"), S(2.65, pair, "slide"), S(2.6, guests, "slide"), S(3.8, size, "wipe"),
        S(3.4, end("Pedilo solo o con el sillón", "Se cotiza por WhatsApp"), "fade")],
        voice="v3-para-que-sirve-banco-a.mp3", words=P.V3, captions_until=15.3,
        sfx=[(2.3, "whoosh", -10), (6.25, "whoosh", -10), (8.9, "whoosh", -10), (11.5, "whoosh", -10),
             (15.3, "pop", -6)], cover_t=1.0)


ALL = {"V1": v1, "V2": v2, "V3": v3}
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
