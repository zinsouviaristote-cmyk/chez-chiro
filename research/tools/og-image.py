"""Open Graph image, 1200 x 630 (R2): the hero's photo of the ground-floor room
under a night tint from the left, the white logo, the hero's H1 word for word,
and the hero's orange proof band along the bottom edge.
Usage: python3 -I research/tools/og-image.py <InstrumentSans.ttf> src/app/opengraph-image.jpg
"""
import sys
from PIL import Image, ImageDraw, ImageFont

font_path, out = sys.argv[1], sys.argv[2]
W, H = 1200, 630
photo = Image.open("public/media/photos/salle-arches.jpg").convert("RGB")
pw, ph = photo.size
scale = max(W / pw, H / ph)
photo = photo.resize((round(pw * scale), round(ph * scale)), Image.LANCZOS)
x0 = min((photo.width - W) // 2 + 60, photo.width - W)
photo = photo.crop((x0, (photo.height - H) // 2, x0 + W, (photo.height - H) // 2 + H))

# Night tint, stronger on the left where the text sits.
tint = Image.new("RGBA", (W, H))
d = ImageDraw.Draw(tint)
for x in range(W):
    a = 0.88 - 0.4 * max(0.0, min(1.0, (x - 380) / 700))
    d.line([(x, 0), (x, H)], fill=(16, 18, 17, round(a * 255)))
img = Image.alpha_composite(photo.convert("RGBA"), tint)

logo = Image.open("src/assets/images/logo-white.png").convert("RGBA")
lw = 230
logo = logo.resize((lw, round(logo.height * lw / logo.width)), Image.LANCZOS)
img.alpha_composite(logo, (64, 56))

def font(size, weight):
    f = ImageFont.truetype(font_path, size)
    f.set_variation_by_axes([100, weight])
    return f

draw = ImageDraw.Draw(img)
h1 = font(84, 600)
draw.text((60, 230), "Du virtuel au réel.", font=h1, fill=(255, 255, 255))
draw.text((60, 320), "Chez Chiro vous reçoit", font=h1, fill=(181, 184, 182))
draw.text((60, 410), "à Calavi.", font=h1, fill=(181, 184, 182))

# The hero's proof band: orange, near-black text (#101211), the bold figure first.
band_h = 86
draw.rectangle([(0, H - band_h), (W, H)], fill=(231, 100, 27))
facts = [("2,8 M", " abonnés TikTok"), ("4,4/5", " Google, 58 avis"), ("Calavi Tankpè", "")]
bold, reg = font(30, 700), font(30, 450)
x, y = 64, H - band_h + 26
for i, (b, r) in enumerate(facts):
    if i:
        draw.line([(x, H - band_h + 22), (x, H - 22)], fill=(16, 18, 17, 70), width=1)
        x += 28
    draw.text((x, y), b, font=bold, fill=(16, 18, 17))
    x += draw.textlength(b, font=bold)
    if r:
        draw.text((x, y), r, font=reg, fill=(16, 18, 17))
        x += draw.textlength(r, font=reg)
    x += 28
img.convert("RGB").save(out, quality=86, optimize=True, progressive=True)
print(out)
