"""White version of the colour logo for dark grounds: the charcoal parts
("Restaurant", the mark's strokes) turn white, the orange stays orange.
Usage: python3 -I research/tools/logo-white.py src/assets/images/logo.png src/assets/images/logo-white.png
"""
import sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGBA")
px = im.load()
w, h = im.size
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if a == 0:
            continue
        sat = max(r, g, b) - min(r, g, b)
        # Neutral (charcoal) pixel -> white; partly orange edge pixels are
        # mixed by their saturation so the orange/charcoal seams stay clean.
        k = max(0.0, min(1.0, 1 - sat / 90))
        nr = round(r * (1 - k) + 255 * k)
        ng = round(g * (1 - k) + 255 * k)
        nb = round(b * (1 - k) + 255 * k)
        px[x, y] = (nr, ng, nb, a)
im.save(out, optimize=True)
