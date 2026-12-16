"""Motor de Reels de Taller Kappa: 1080x1920, 30 fps, H.264 + AAC.

Cada Reel es un módulo en reels/ con una lista de escenas. Una escena es una función draw(canvas, t, d) que pinta
sobre un PIL.Image RGB de 1080x1920; t es el tiempo local (s) y d la duración de la escena. Las escenas se encadenan
con transiciones (corte, barrido, flash). El audio es una cama + efectos en tiempos exactos, mezclado con FFmpeg.

Reglas de contenido (ver ../estrategia.md): sin precios, sin datos no confirmados; toda foto con fondo editado lleva el
rótulo FONDO_EDITADO y todo render 3D el rótulo RENDER. Zona segura de Instagram: texto entre y=260 y y=1480.
"""
import math, pathlib, subprocess, sys, functools
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent
ASSETS, FONTS, SFX = ROOT / "assets", ROOT / "fonts", ROOT / "sfx"
OUT = ROOT.parent / "reels"
W, H, FPS = 1080, 1920, 30

# Paleta del sitio (global.css)
CAL, BLANCO, ARENA = (242, 239, 233), (251, 250, 247), (233, 228, 218)
HIERRO, GRAFITO, KAPPA, CUERO, LINEA = (25, 24, 23), (92, 88, 82), (183, 28, 28), (138, 74, 36), (217, 211, 199)
WA = (30, 127, 71)

FONDO_EDITADO = "Foto del producto · fondo editado digitalmente"
RENDER = "Render 3D de la combinación"
WHATSAPP = "11 6124-2498"
WEB = "tallerkappa.com.ar"


# ------------------------------------------------------------------ utilidades
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease(x):  # ease-out cúbico
    x = clamp(x)
    return 1 - (1 - x) ** 3


def ease_io(x):
    x = clamp(x)
    return 4 * x ** 3 if x < .5 else 1 - (-2 * x + 2) ** 3 / 2


def prog(t, start, dur):
    return clamp((t - start) / dur) if dur > 0 else float(t >= start)


@functools.lru_cache(None)
def font(kind, size, weight=700):
    path = {"anton": FONTS / "Anton-Regular.ttf", "archivo": FONTS / "archivo-latin-v2.ttf",
            "serif": FONTS / "instrument-serif-latin.ttf"}[kind]
    f = ImageFont.truetype(str(path), size)
    if kind == "archivo":
        f.set_variation_by_axes([weight])
    return f


@functools.lru_cache(None)
def img(name, mode="RGB"):
    p = ASSETS / name
    im = Image.open(p)
    if mode == "RGBA" or im.mode in ("RGBA", "LA", "P"):
        return im.convert("RGBA")
    return im.convert("RGB")


def cover(im, box_w, box_h, zoom=1.0, fx=0.5, fy=0.5):
    """Recorta im para cubrir box con zoom y punto focal (fx, fy en 0..1 de la imagen)."""
    iw, ih = im.size
    scale = max(box_w / iw, box_h / ih) * zoom
    cw, ch = box_w / scale, box_h / scale
    x0 = clamp(fx * iw - cw / 2, 0, iw - cw)
    y0 = clamp(fy * ih - ch / 2, 0, ih - ch)
    return im.resize((box_w, box_h), Image.LANCZOS, box=(x0, y0, x0 + cw, y0 + ch))


def kenburns(canvas, name, t, d, z=(1.0, 1.15), f0=(.5, .5), f1=(.5, .5), box=(0, 0, W, H), dim=0.0, blur=0):
    p = ease_io(t / d) if d else 0
    zoom = z[0] + (z[1] - z[0]) * p
    fx, fy = f0[0] + (f1[0] - f0[0]) * p, f0[1] + (f1[1] - f0[1]) * p
    x, y, bw, bh = box[0], box[1], box[2] - box[0], box[3] - box[1]
    tile = cover(img(name), bw, bh, zoom, fx, fy)
    if blur:
        tile = tile.filter(ImageFilter.GaussianBlur(blur))
    if dim:
        tile = Image.blend(tile, Image.new("RGB", tile.size, (0, 0, 0)), dim)
    canvas.paste(tile, (x, y))


def paste_rgba(canvas, im, center, scale=1.0, alpha=1.0, shadow=True):
    if scale != 1.0:
        im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.LANCZOS)
    x, y = int(center[0] - im.width / 2), int(center[1] - im.height / 2)
    if alpha < 1:
        a = im.getchannel("A").point(lambda v: int(v * alpha))
        im = im.copy(); im.putalpha(a)
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
        sh.putalpha(im.getchannel("A").point(lambda v: int(v * .28)))
        sh = sh.filter(ImageFilter.GaussianBlur(18))
        canvas.paste((0, 0, 0), (x + 10, y + 26), sh)
    canvas.paste(im, (x, y), im)


def wrap(text, f, max_w):
    lines = []
    for para in text.split("\n"):
        cur = ""
        for w in para.split(" "):
            test = (cur + " " + w).strip()
            if f.getlength(test) <= max_w or not cur:
                cur = test
            else:
                lines.append(cur); cur = w
        lines.append(cur)
    return lines


def text(canvas, s, kind, size, xy, color=HIERRO, p=1.0, max_w=900, align="left", weight=700, lh=1.08,
         stagger=0.18, rise=60, bg=None):
    """Texto con entrada por línea (sube y aparece). p = progreso 0..1 de la animación de entrada."""
    f = font(kind, size, weight)
    lines = wrap(s, f, max_w)
    n = len(lines)
    x0, y = xy
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(layer)
    step = int(size * lh)
    for i, ln in enumerate(lines):
        li = ease(clamp((p - i * stagger / max(n, 1)) / max(1e-6, 1 - stagger * (n - 1) / max(n, 1))))
        if li <= 0:
            y += step; continue
        lw = f.getlength(ln)
        x = x0 - lw / 2 if align == "center" else x0
        yy = y + (1 - li) * rise
        if bg:
            pad = int(size * .18)
            bb = dr.textbbox((x, yy), ln, font=f)
            dr.rectangle((bb[0] - pad, bb[1] - pad, bb[2] + pad, bb[3] + pad), fill=bg + (int(255 * li),))
        dr.text((x, yy), ln, font=f, fill=color + (int(255 * li),))
        y += step
    canvas.paste(layer, (0, 0), layer)
    return y


def pill(canvas, s, xy, fg=BLANCO, bg=HIERRO, size=30, p=1.0, center=False, weight=600):
    if p <= 0:
        return
    f = font("archivo", size, weight)
    tw = f.getlength(s)
    padx, pady = int(size * .8), int(size * .45)
    w, h = int(tw + 2 * padx), int(size * 1.2 + 2 * pady)
    x, y = (xy[0] - w // 2 if center else xy[0]), xy[1] + int((1 - ease(p)) * 30)
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(layer)
    a = int(255 * ease(p))
    dr.rounded_rectangle((x, y, x + w, y + h), radius=h // 2, fill=bg + (a,))
    dr.text((x + padx, y + pady - size * .08), s, font=f, fill=fg + (a,))
    canvas.paste(layer, (0, 0), layer)


def disclaimer(canvas, s, p=1.0):
    """Rótulo obligatorio (foto editada / render) arriba de la zona del caption de Instagram."""
    pill(canvas, s, (W // 2, 1500), fg=BLANCO, bg=(25, 24, 23), size=24, p=p, center=True, weight=500)


def rule(canvas, xy, length, p=1.0, color=KAPPA, width=8):
    if p <= 0:
        return
    dr = ImageDraw.Draw(canvas)
    dr.rectangle((xy[0], xy[1], xy[0] + int(length * ease(p)), xy[1] + width), fill=color)


def brand_tag(canvas, p=1.0, dark=False):
    """Firma chica arriba: TALLER KAPPA."""
    pill(canvas, "TALLER KAPPA · San Martín, Bs. As.", (80, 250), fg=(HIERRO if not dark else BLANCO),
         bg=(BLANCO if not dark else HIERRO), size=26, p=p, weight=700)


def logo_mark(canvas, center, size=260, p=1.0):
    lg = img("logo-taller-kappa.jpg").convert("RGB").resize((size, size), Image.LANCZOS)
    m = Image.new("L", (size, size), 0)
    ImageDraw.Draw(m).ellipse((0, 0, size, size), fill=int(255 * ease(p)))
    canvas.paste(lg, (center[0] - size // 2, center[1] - size // 2 + int((1 - ease(p)) * 30)), m)


# ------------------------------------------------------------------ dibujo de líneas (efecto "plano")
@functools.lru_cache(None)
def contours_of(name, box_w, box_h, zoom=1.0, fx=.5, fy=.5, lo=60, hi=160):
    im = np.array(cover(img(name), box_w, box_h, zoom, fx, fy).convert("L"))
    im = cv2.GaussianBlur(im, (5, 5), 0)
    edges = cv2.Canny(im, lo, hi)
    cs, _ = cv2.findContours(edges, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
    cs = [c for c in cs if cv2.arcLength(c, False) > 140]
    cs.sort(key=lambda c: -cv2.arcLength(c, False))
    return cs


def draw_lines(canvas, name, p, box=(0, 0, W, H), color=HIERRO, width=3, **kw):
    """Dibuja los contornos de la foto progresivamente (p 0..1): parece un plano trazándose."""
    x, y = box[0], box[1]
    cs = contours_of(name, box[2] - box[0], box[3] - box[1], **kw)
    total = sum(len(c) for c in cs)
    budget = int(total * ease_io(p))
    arr = np.array(canvas)
    for c in cs:
        if budget <= 0:
            break
        pts = c[:min(len(c), budget)].reshape(-1, 2) + [x, y]
        budget -= len(c)
        cv2.polylines(arr, [pts.astype(np.int32)], False, color, width, cv2.LINE_AA)
    canvas.paste(Image.fromarray(arr))


# ------------------------------------------------------------------ cierre común
def end_card(canvas, t, d, cta="Pedí tu presupuesto por WhatsApp", sub=None, en=False):
    canvas.paste(HIERRO, (0, 0, W, H))
    logo_mark(canvas, (W // 2, 520), 240, prog(t, 0, .4))
    text(canvas, cta, "serif", 92, (W // 2, 720), BLANCO, prog(t, .15, .6), max_w=900, align="center", lh=1.05)
    if sub:
        text(canvas, sub, "archivo", 40, (W // 2, 1000), LINEA, prog(t, .35, .5), max_w=860, align="center", weight=500)
    pill(canvas, "WhatsApp " + ("+54 11 6124-2498" if en else WHATSAPP), (W // 2, 1150), BLANCO, WA, 42, prog(t, .5, .4),
         center=True, weight=700)
    text(canvas, WEB + ("  ·  link in bio" if en else "  ·  link en la bio"), "archivo", 34, (W // 2, 1290), LINEA, prog(t, .7, .4),
         align="center", weight=500)


# ------------------------------------------------------------------ render
TARGET_LUFS, PEAK_DB = -14.0, -2.5  # nivel habitual de Instagram/Reels; pico real máximo


def measure_lufs(path):
    import json, re
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    return float(json.loads(re.search(r"\{[^{}]*\}", r.stderr).group(0))["input_i"])


class Reel:
    def __init__(self, slug, scenes, sfx=(), bed="bed.wav", bed_gain=-11.0, cover_t=None):
        """scenes: [(dur, draw, transition_in)] con transition_in en {"cut", "wipe", "flash", "fade", "slide"}."""
        self.slug, self.scenes, self.sfx, self.bed, self.bed_gain = slug, scenes, list(sfx), bed, bed_gain
        self.dur = sum(s[0] for s in scenes)
        self.cover_t = cover_t

    def starts(self):
        acc, out = 0.0, []
        for s in self.scenes:
            out.append(acc); acc += s[0]
        return out

    def frame(self, T):
        st = self.starts()
        i = max(k for k, s in enumerate(st) if s <= T + 1e-9)
        d, draw, tr = self.scenes[i][:3]
        t = T - st[i]
        cv = Image.new("RGB", (W, H), CAL)
        draw(cv, t, d)
        TR = .28
        if i > 0 and t < TR and tr != "cut":
            pd, pdraw = self.scenes[i - 1][:2]
            prev = Image.new("RGB", (W, H), CAL)
            pdraw(prev, pd + t, pd)  # la escena anterior sigue un poco
            q = ease_io(t / TR)
            if tr == "fade":
                cv = Image.blend(prev, cv, q)
            elif tr == "wipe":  # barrido vertical con borde rojo
                yy = int(H * (1 - q))
                prev.paste(cv.crop((0, yy, W, H)), (0, yy))
                ImageDraw.Draw(prev).rectangle((0, yy - 10, W, yy), fill=KAPPA)
                cv = prev
            elif tr == "slide":
                xx = int(W * (1 - q))
                out = Image.new("RGB", (W, H))
                out.paste(prev, (xx - W, 0)); out.paste(cv, (xx, 0))
                cv = out
            elif tr == "flash":
                cv = Image.blend(Image.new("RGB", (W, H), (255, 255, 255)), cv, q)
        return cv

    def audio(self, wav):
        inputs, filt = [], []
        k = 0
        if self.bed:
            inputs += ["-stream_loop", "-1", "-i", str(SFX / self.bed)]
            filt.append(f"[0:a]atrim=0:{self.dur},volume={self.bed_gain}dB,afade=t=in:d=0.6,"
                        f"afade=t=out:st={self.dur - 1.2}:d=1.2[b0]")
            k = 1
        labels = ["[b0]"] if self.bed else []
        for j, (tt, name, g) in enumerate(self.sfx):
            inputs += ["-i", str(SFX / f"{name}.wav")]
            ms = int(tt * 1000)
            filt.append(f"[{k}:a]volume={g}dB,adelay={ms}|{ms}[s{j}]")
            labels.append(f"[s{j}]"); k += 1
        filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,"
                    f"apad,atrim=0:{self.dur},acompressor=threshold=-20dB:ratio=4:attack=5:release=120:makeup=4,"
                    f"aformat=sample_rates=48000:channel_layouts=stereo[a]")
        raw = wav.with_name(wav.stem + ".raw.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(filt),
                        "-map", "[a]", "-ar", "48000", str(raw)], check=True)
        # Dos pasadas: se mide el nivel integrado y se aplica la ganancia exacta hacia TARGET_LUFS, con un limitador
        # de picos (loudnorm de una pasada en clips de 15 s quedaba 5-7 dB por debajo).
        I = measure_lufs(raw)
        gain = TARGET_LUFS - I
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                        f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={10 ** (PEAK_DB / 20):.3f}:attack=0.5:release=60:level=false,"
                        "aresample=48000",
                        "-ar", "48000", str(wav)], check=True)
        raw.unlink(missing_ok=True)

    def render(self, preview=False):
        OUT.mkdir(parents=True, exist_ok=True)
        mp4 = OUT / f"{self.slug}.mp4"
        wav = OUT / f"_{self.slug}.wav"
        self.audio(wav)
        n = int(round(self.dur * FPS))
        step = 6 if preview else 1
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                               "-r", str(FPS / step), "-i", "-", "-i", str(wav), "-map", "0:v", "-map", "1:a",
                               "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
                               "-r", str(FPS), "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", "-shortest",
                               str(mp4)], stdin=subprocess.PIPE)
        for i in range(0, n, step):
            ff.stdin.write(self.frame(i / FPS).tobytes())
        ff.stdin.close(); ff.wait()
        wav.unlink(missing_ok=True)
        cov = ROOT.parent / "portadas" / f"{self.slug}.jpg"
        cov.parent.mkdir(exist_ok=True)
        self.frame(self.cover_t if self.cover_t is not None else 0.9).save(cov, quality=92)
        return mp4

    def remux_audio(self):
        """Rehace solo el audio de un MP4 ya renderizado (copia la imagen)."""
        mp4 = OUT / f"{self.slug}.mp4"
        wav, tmp = OUT / f"_{self.slug}.wav", OUT / f"_{self.slug}.tmp.mp4"
        self.audio(wav)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp4), "-i", str(wav), "-map", "0:v", "-map", "1:a",
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", "-shortest", str(tmp)],
                       check=True)
        tmp.replace(mp4); wav.unlink(missing_ok=True)
        return mp4

    def sheet(self, path, times):
        ims = [self.frame(t).resize((270, 480)) for t in times]
        out = Image.new("RGB", (270 * len(ims), 480))
        for i, im in enumerate(ims):
            out.paste(im, (270 * i, 0))
        out.save(path)
