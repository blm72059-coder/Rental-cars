"""Make the website logos from photos-originals/brand/logo.png.

Usage:  python3 scripts/make-logo.py   (needs Pillow and numpy)

The original logo has white letters on a transparent background, which would
disappear on the light website. This turns the white parts dark (ink colour),
keeps the blue, and saves:
  public/brand/logo-header.png  name and car, for the top bar
  public/brand/logo-full.png    full logo with the Arabic name, for the footer
"""
import os
import numpy as np
from PIL import Image

INK = (18, 48, 58)  # same dark colour as the website text
SRC = "photos-originals/brand/logo.png"
os.makedirs("public/brand", exist_ok=True)

im = Image.open(SRC).convert("RGBA")
a = np.array(im).astype(np.int16)
rgb, alpha = a[:, :, :3], a[:, :, 3]
# White / light grey pixels (low saturation, bright) become ink.
mx, mn = rgb.max(2), rgb.min(2)
light = (mn > 150) & (mx - mn < 40)
a[light, 0], a[light, 1], a[light, 2] = INK
out = Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGBA")

# Find the three parts: name, car drawing, Arabic name.
rows = np.where((alpha > 20).any(1))[0]
cols = np.where((alpha > 20).any(0))[0]
bands, start = [], None
on = (alpha > 20).any(1)
for y, v in enumerate(on):
    if v and start is None:
        start = y
    if not v and start is not None:
        bands.append((start, y))
        start = None
if start is not None:
    bands.append((start, len(on)))
pad = 30
x0, x1 = cols.min() - pad, cols.max() + pad


def save(img, path, height):
    w = round(img.width * height / img.height)
    img.resize((w, height), Image.LANCZOS).save(path, optimize=True)
    print(path, f"{w}x{height}", os.path.getsize(path) // 1024, "KB")


save(out.crop((x0, bands[0][0] - pad, x1, bands[1][1] + pad)), "public/brand/logo-header.png", 112)
save(out.crop((x0, rows.min() - pad, x1, rows.max() + pad)), "public/brand/logo-full.png", 300)
