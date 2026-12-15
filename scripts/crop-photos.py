"""Crop photos to a consistent frame and save optimised JPGs in /public.

Usage:  python3 scripts/crop-photos.py   (needs Pillow: pip install pillow)

Edit JOBS below. For each photo:
  source, output, ratio (width/height), centre_x, centre_y, mirror
  - centre_x / centre_y: where the subject is (0.0 = left/top, 1.0 = right/bottom)
  - mirror: True to flip a photo that was saved back to front (text reads backwards)
Car photos use 16:10. Page photos use 4:3. Pack photos use 3:2.
Photos are never enlarged. Next.js then serves them as AVIF/WebP at the right size.
"""
from PIL import Image, ImageOps

MAX_W = 1600
CAR = 16 / 10
PAGE = 4 / 3
PACK = 3 / 2
JOBS = [
    # Cars
    ("photos-originals/cars/logan-diesel-manual.jpg", "public/cars/dacia-logan-diesel-manual.jpg", CAR, 0.50, 0.55, False),
    ("photos-originals/cars/logan-petrol-automatic.jpg", "public/cars/dacia-logan-automatic.jpg", CAR, 0.50, 0.47, True),
    ("photos-originals/cars/sandero-stepway.jpg", "public/cars/dacia-sandero-stepway.jpg", CAR, 0.50, 0.55, False),
    ("photos-originals/cars/peugeot-208.jpg", "public/cars/peugeot-208-style.jpg", CAR, 0.50, 0.50, False),
    ("photos-originals/cars/clio-5.jpg", "public/cars/renault-clio-5.jpg", CAR, 0.50, 0.50, False),
    # Landing pages
    ("photos-originals/photos/taghazout-road-car.jpg", "public/photos/taghazout-road-car.jpg", PAGE, 0.50, 0.55, False),
    ("photos-originals/photos/airport-hero.jpg", "public/photos/airport-hero.jpg", PAGE, 0.50, 0.55, False),
    ("photos-originals/photos/automatic-hero.jpg", "public/photos/automatic-hero.jpg", PAGE, 0.50, 0.55, False),
    ("photos-originals/photos/no-deposit-hero.jpg", "public/photos/no-deposit-hero.jpg", PAGE, 0.50, 0.50, False),
    ("photos-originals/photos/taghazout-sandero.jpg", "public/photos/taghazout-sandero.jpg", PAGE, 0.50, 0.55, False),
    ("photos-originals/photos/taghazout-coast-road.jpg", "public/photos/taghazout-coast-road.jpg", PAGE, 0.62, 0.50, False),
    # Packs
    ("photos-originals/photos/taghazout-sandero.jpg", "public/photos/pack-surf.jpg", PACK, 0.50, 0.55, False),
    ("photos-originals/photos/family-pack.jpg", "public/photos/pack-family.jpg", PACK, 0.55, 0.50, False),
    ("photos-originals/photos/roadtrip-pack.jpg", "public/photos/pack-roadtrip.jpg", PACK, 0.52, 0.60, False),
]

for src, out, ratio, cx, cy, mirror in JOBS:
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if mirror:
        im = ImageOps.mirror(im)
    w, h = im.size
    if w / h > ratio:  # too wide: crop the sides
        nw, nh = round(h * ratio), h
    else:  # too tall: crop top and bottom
        nw, nh = w, round(w / ratio)
    left = min(max(round(cx * w - nw / 2), 0), w - nw)
    top = min(max(round(cy * h - nh / 2), 0), h - nh)
    im = im.crop((left, top, left + nw, top + nh))
    if nw > MAX_W:
        im = im.resize((MAX_W, round(MAX_W / ratio)), Image.LANCZOS)
    im.save(out, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"{out}: {im.size[0]}x{im.size[1]}")
