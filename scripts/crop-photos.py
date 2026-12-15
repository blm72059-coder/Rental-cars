"""Crop car photos to the same 16:10 frame and save optimised JPGs in public/cars/.

Usage:  python3 scripts/crop-photos.py
Edit JOBS below: source file, output name, and the horizontal/vertical centre
of the car in the photo (0.0 = left/top, 1.0 = right/bottom).
Photos are never enlarged. Next.js then serves them as AVIF/WebP at the right size.
"""
from PIL import Image, ImageOps

RATIO = 16 / 10
MAX_W = 1600
JOBS = [
    # (source, output, centre_x, centre_y)
    ("photos-originals/cars/logan-diesel-manual.jpg", "public/cars/dacia-logan-diesel-manual.jpg", 0.50, 0.55),
    ("photos-originals/cars/peugeot-208.jpg", "public/cars/peugeot-208-style.jpg", 0.50, 0.50),
    ("photos-originals/cars/clio-5.jpg", "public/cars/renault-clio-5.jpg", 0.50, 0.50),
]

for src, out, cx, cy in JOBS:
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    w, h = im.size
    if w / h > RATIO:  # too wide: crop the sides
        nw, nh = round(h * RATIO), h
    else:  # too tall: crop top and bottom
        nw, nh = w, round(w / RATIO)
    left = min(max(round(cx * w - nw / 2), 0), w - nw)
    top = min(max(round(cy * h - nh / 2), 0), h - nh)
    im = im.crop((left, top, left + nw, top + nh))
    if nw > MAX_W:
        im = im.resize((MAX_W, round(MAX_W / RATIO)), Image.LANCZOS)
    im.save(out, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"{out}: {im.size[0]}x{im.size[1]}")
