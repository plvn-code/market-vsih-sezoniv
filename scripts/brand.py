"""Favicon, apple icon and the link preview (OG) image: the line mountain mark + wordmark.
~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "src/app")
FONT = "/System/Library/Fonts/HelveticaNeue.ttc"
INK = (13, 13, 13)


def peaks(draw, x, y, w, width):
    s = w / 64
    P = lambda pts: [(x + a * s, y + b * s) for a, b in pts]
    draw.line(P([(2, 28), (20, 6), (29, 17), (36, 9), (62, 28)]), fill=INK, width=width, joint="curve")
    draw.line(P([(14.6, 12.6), (18, 15.2), (20, 12.2), (22.6, 15.4), (24.9, 14)]), fill=INK, width=max(1, int(width * 0.8)), joint="curve")
    draw.line(P([(32.6, 13), (34.7, 14.8), (36.2, 13), (38.2, 14.6)]), fill=INK, width=max(1, int(width * 0.8)), joint="curve")


def icon(size, path, pad=0.14):
    big = size * 4
    im = Image.new("RGB", (big, big), "white")
    d = ImageDraw.Draw(im)
    w = big * (1 - 2 * pad)
    peaks(d, big * pad, big / 2 - w * 15 / 64, w, int(big * 0.045))
    im.resize((size, size), Image.LANCZOS).save(path)


icon(512, os.path.join(APP, "icon.png"))
icon(180, os.path.join(APP, "apple-icon.png"), pad=0.18)

# OG 1200×630: photo on the left, mark + name on the right
og = Image.new("RGB", (1200, 630), "white")
photo = Image.open(os.path.join(ROOT, "public/images/ed/DgDGIx_iP0t_0.webp")).convert("RGB")
pw = 520
ph = int(photo.height * pw / photo.width)
photo = photo.resize((pw, ph), Image.LANCZOS).crop((0, 40, pw, 670))
og.paste(photo, (0, 0))
d = ImageDraw.Draw(og)
peaks(d, 600, 150, 120, 4)
f_small = ImageFont.truetype(FONT, 22, index=1)
f_big = ImageFont.truetype(FONT, 64, index=1)
f_text = ImageFont.truetype(FONT, 24)
d.text((600, 220), "M A R K E T", font=f_small, fill=(90, 90, 90))
d.text((596, 252), "ВСІХ СЕЗОНІВ", font=f_big, fill=INK)
d.text((600, 352), "Лижний одяг — новий і люкс б/у", font=f_text, fill=(70, 70, 70))
d.text((600, 388), "Батали до 8XL · термо-аксесуари", font=f_text, fill=(70, 70, 70))
d.text((600, 470), "Україна та Європа  ·  @market.vsih.sezoniv", font=f_small, fill=(120, 120, 120))
og.save(os.path.join(APP, "opengraph-image.jpg"), quality=86)
print("ok")
