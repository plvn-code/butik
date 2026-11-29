"""Favicon, apple icon and the link preview (OG) image: the BUTIK wordmark.
~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "src/app")
FONT = "/System/Library/Fonts/HelveticaNeue.ttc"  # index 1 = Bold
INK = (17, 17, 17)


def centered(d, box, text, font, fill):
    l, t, r, b = d.textbbox((0, 0), text, font=font)
    x0, y0, x1, y1 = box
    d.text((x0 + (x1 - x0 - (r - l)) / 2 - l, y0 + (y1 - y0 - (b - t)) / 2 - t), text, font=font, fill=fill)


def icon(size, path):
    big = size * 4
    im = Image.new("RGB", (big, big), INK)
    d = ImageDraw.Draw(im)
    centered(d, (0, 0, big, big), "B", ImageFont.truetype(FONT, int(big * 0.62), index=1), (255, 255, 255))
    im.resize((size, size), Image.LANCZOS).save(path)


icon(512, os.path.join(APP, "icon.png"))
icon(180, os.path.join(APP, "apple-icon.png"))

# OG 1200×630: photo on the left, wordmark on the right
og = Image.new("RGB", (1200, 630), "white")
photo = Image.open(os.path.join(ROOT, "public/images/ed/DfMk9brDu2X_0.webp")).convert("RGB")
pw = 520
ph = int(photo.height * pw / photo.width)
photo = photo.resize((pw, ph), Image.LANCZOS).crop((0, 30, pw, 660))
og.paste(photo, (0, 0))
d = ImageDraw.Draw(og)
centered(d, (520, 150, 1200, 300), "BUTIK", ImageFont.truetype(FONT, 118, index=1), INK)
f_text = ImageFont.truetype(FONT, 26)
f_small = ImageFont.truetype(FONT, 20)
centered(d, (520, 320, 1200, 360), "Жіночий одяг і весь образ в одному магазині", f_text, (70, 70, 70))
centered(d, (520, 365, 1200, 405), "Шуби · пальта · светри · сумки", f_text, (70, 70, 70))
centered(d, (520, 470, 1200, 500), "Луцьк · Рівне · Ковель  ·  @butikshopstyle", f_small, (120, 120, 120))
og.save(os.path.join(APP, "opengraph-image.jpg"), quality=86)
print("ok")
