"""Muted black-and-white grade for the hero photograph.

Lifted blacks, softened highlights and fine grain, so the photo reads as a quiet
grey ground under white type.

Usage: python3 scripts/mono.py IN OUT [width] [crop_top_fraction] [aspect]
  crop_top_fraction: where a 16:10 (or given aspect) crop starts, 0..1 of the spare height.
"""
import random
import sys

from PIL import Image, ImageFilter, ImageOps

BLACK, WHITE = 46, 222  # muted range: no true black, no paper white


def grade(src, dst, width=1920, top=0.5, aspect=1.6):
    im = Image.open(src).convert('RGB')
    w, h = im.size
    ch = min(h, round(w / aspect))
    y = round((h - ch) * top)
    im = im.crop((0, y, w, y + ch))
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)

    g = ImageOps.grayscale(im)
    g = ImageOps.autocontrast(g, cutoff=1)
    # gentle S-curve, then squeeze into the muted range
    lut = []
    for i in range(256):
        x = i / 255
        s = x * x * (3 - 2 * x)
        v = 0.55 * x + 0.45 * s
        lut.append(round(BLACK + (WHITE - BLACK) * v))
    g = g.point(lut).filter(ImageFilter.GaussianBlur(0.4))

    rnd = random.Random(7)
    noise = Image.new('L', g.size)
    noise.putdata([rnd.randint(0, 255) for _ in range(g.width * g.height)])
    g = Image.blend(g, noise.filter(ImageFilter.GaussianBlur(0.5)), 0.05)
    g.convert('RGB').save(dst, quality=80, optimize=True, progressive=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    grade(a[0], a[1], int(a[2]) if len(a) > 2 else 1920,
          float(a[3]) if len(a) > 3 else 0.5, float(a[4]) if len(a) > 4 else 1.6)
