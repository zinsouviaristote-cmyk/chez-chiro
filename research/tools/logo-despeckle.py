"""Remove isolated specks (connected opaque areas under 40 px) from a logo PNG, in place."""
import sys
from PIL import Image
for path in sys.argv[1:]:
    im = Image.open(path).convert("RGBA"); px = im.load(); w, h = im.size
    seen = set(); removed = 0
    for y in range(h):
        for x in range(w):
            if (x, y) in seen or px[x, y][3] < 30: continue
            stack = [(x, y)]; comp = []; seen.add((x, y))
            while stack:
                cx, cy = stack.pop(); comp.append((cx, cy))
                for nx, ny in ((cx+1,cy),(cx-1,cy),(cx,cy+1),(cx,cy-1)):
                    if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in seen and px[nx, ny][3] >= 30:
                        seen.add((nx, ny)); stack.append((nx, ny))
            if len(comp) < 40:
                for cx, cy in comp:
                    r, g, b, _ = px[cx, cy]; px[cx, cy] = (r, g, b, 0)
                removed += len(comp)
    im.save(path, optimize=True); print(path, "removed", removed, "px")
