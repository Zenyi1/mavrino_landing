"""Turn a photo into the site's three-tone: orange shadows, cream mid-tones, white highlights, with fine grain.

Usage: python3 scripts/tritone.py IN.jpg OUT.jpg [width]
"""
import sys, random
from PIL import Image, ImageFilter, ImageOps

ORANGE = (232, 87, 42)   # shadows: #e8572a
CREAM = (247, 196, 160)  # mid-tones: #f7c4a0
WHITE = (255, 255, 255)  # highlights

def tritone(src, dst, width=2400):
    im = Image.open(src).convert('RGB')
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    g = ImageOps.grayscale(im)
    g = ImageOps.autocontrast(g, cutoff=1)
    # gentle S-curve so the sky stays luminous and the ground goes deep
    lut = [round(255 * ((i / 255) ** 1.15 * 0.55 + (3 * (i / 255) ** 2 - 2 * (i / 255) ** 3) * 0.45)) for i in range(256)]
    g = g.point(lut).filter(ImageFilter.GaussianBlur(0.6))
    out = ImageOps.colorize(g, black=ORANGE, white=WHITE, mid=CREAM, blackpoint=20, whitepoint=245, midpoint=140)
    # film grain
    rnd = random.Random(7)
    noise = Image.effect_noise(out.size, 22).point(lambda v: 128 + (v - 128) // 3)
    out = Image.blend(out, Image.merge('RGB', [noise] * 3), 0.06)
    out.save(dst, quality=84, optimize=True, progressive=True)

if __name__ == '__main__':
    tritone(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 2400)
