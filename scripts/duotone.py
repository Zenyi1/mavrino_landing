"""Turn a photo into the site's duotone: shadows in dusk, highlights in sand, with fine grain.

Usage: python3 scripts/duotone.py IN.jpg OUT.jpg [width]
"""
import sys, random
from PIL import Image, ImageFilter, ImageOps

DUSK = (36, 30, 58)     # shadow colour: dusk violet #241e3a
SAND = (247, 196, 160)  # highlight colour: apricot #f7c4a0

def duotone(src, dst, width=2400):
    im = Image.open(src).convert('RGB')
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    g = ImageOps.grayscale(im)
    g = ImageOps.autocontrast(g, cutoff=1)
    # gentle S-curve so the sky stays luminous and the ground goes deep
    lut = [round(255 * ((i / 255) ** 1.15 * 0.55 + (3 * (i / 255) ** 2 - 2 * (i / 255) ** 3) * 0.45)) for i in range(256)]
    g = g.point(lut).filter(ImageFilter.GaussianBlur(0.6))
    out = ImageOps.colorize(g, black=DUSK, white=SAND, mid=None)
    # film grain
    rnd = random.Random(7)
    noise = Image.effect_noise(out.size, 22).point(lambda v: 128 + (v - 128) // 3)
    out = Image.blend(out, Image.merge('RGB', [noise] * 3), 0.06)
    out.save(dst, quality=84, optimize=True, progressive=True)

if __name__ == '__main__':
    duotone(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 2400)
