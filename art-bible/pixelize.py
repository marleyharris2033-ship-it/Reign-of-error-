"""Reign of Error art converter: shrink any image to game pixel size,
snap it to the art-bible palette and force dark outlines.

Usage: python3 pixelize.py input.png output.png [width] [max_colours] [preview_scale]
  width          target width in game pixels (128 for cutscene panels, 48 for sprites)
  max_colours    colours allowed in this one image (default 26)
  preview_scale  whole-number upscale for the saved file (default 1 = true size)
Needs Pillow and numpy.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

PALETTE = (
    # Ink
    "120e21 20142d 301832 372943 2a1838 "
    # Plum grey
    "493055 53435d 736985 987289 "
    # Blue grey
    "565689 969acc a99bc0 c2bbe2 c8caeb "
    # Cream and skin
    "784344 af7557 dcb39d e3967e fff3d8 "
    # Gold
    "ee9b30 ef843e ffb632 eeba62 ffe593 efe345 "
    # Crimson
    "601938 6e203e a62a4f c45169 ea5058 bd5135 "
    # Pink, accents
    "ad6086 dc779d ff999c 46c7ac 9658b9 "
    # Proposed: green, lab blue, wood, violet
    "173d33 2b6b45 4fa04a 9bd34e 1d2447 2c4f7a 5fd3e8 3d2433 6b3f2f 9c6a43 "
    "3b1f5c 5a2e6e 6a3a9a 7d4596 c48ce0 f2d0f5 "
    # Teal (added 2026-12-20, Marley: "I don't mind adding colours to the palette where they make sense"): terminal glass and buttons
    "064749 0a9190 "
    "da2028 900d29 375bd2 003c8c "   # item red and blue, added 2026-12-20 for the gear icons
    # Ice blues and hot pink, added 2026-12-24 for Onyx's Diamond and Cyber looks (faces.py only uses them there)
    "a9d6ff 6a9ff5 e0246f "
    # Moss, sewer stone and bright sewage, same day, for Big Keith's court behind the chat scenes
    "4a4a1c 7f8a2a 75486b 22b492"
).split()
ALWAYS_KEEP = ("120e21", "301832", "ffe593", "ffb632", "ee9b30", "fff3d8", "4fa04a", "2b6b45")
INK = PALETTE.index("120e21")

RGB = np.array([[int(h[i:i + 2], 16) for i in (0, 2, 4)] for h in PALETTE], float)


def oklab(rgb):
    c = rgb / 255.0
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    m1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929],
                   [0.2119034982, 0.6806995451, 0.1073969566],
                   [0.0883024619, 0.2817188376, 0.6299787005]])
    m2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468],
                   [1.9779984951, -2.4285922050, 0.4505937099],
                   [0.0259040371, 0.7827717662, -0.8086757660]])
    return np.cbrt(c @ m1.T) @ m2.T


LAB = oklab(RGB)


def nearest(lab, allowed):
    allowed = np.array(allowed)
    d = ((lab[:, None, :] - LAB[allowed][None]) ** 2).sum(-1)
    return allowed[d.argmin(1)]


def tidy(idx):
    """Replace pixels that fewer than 3 of their 3x3 neighbours share with the local majority."""
    h, w = idx.shape
    p = np.pad(idx, 1, mode="edge")
    counts = np.zeros((h, w, len(PALETTE)), np.int16)
    rows, cols = np.arange(h)[:, None], np.arange(w)[None, :]
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            np.add.at(counts, (rows, cols, p[1 + dy:1 + dy + h, 1 + dx:1 + dx + w]), 1)
    own = np.take_along_axis(counts, idx[..., None], -1)[..., 0]
    return np.where(own >= 3, idx, counts.argmax(-1))


def pixelize(img, width=128, max_colours=26, ink_threshold=0.45):
    img = img.convert("RGB")
    height = round(img.height * width / img.width)
    smooth = img.filter(ImageFilter.MedianFilter(5))
    small = np.array(smooth.resize((width, height), Image.BOX), float)
    lab = oklab(small.reshape(-1, 3))
    idx = nearest(lab, range(len(PALETTE)))
    values, counts = np.unique(idx, return_counts=True)
    keep = list(values[np.argsort(-counts)][:max_colours])
    keep += [PALETTE.index(h) for h in ALWAYS_KEEP if PALETTE.index(h) not in keep]
    idx = tidy(nearest(lab, keep).reshape(height, width))
    # Force outlines where the source had dark ink lines.
    dark = (np.array(img.convert("L")) < 35).astype(np.uint8) * 255
    frac = np.array(Image.fromarray(dark).resize((width, height), Image.BOX), float) / 255
    idx[frac > ink_threshold] = INK
    return Image.fromarray(RGB[idx].astype(np.uint8))


if __name__ == "__main__":
    src, out = sys.argv[1], sys.argv[2]
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 128
    max_colours = int(sys.argv[4]) if len(sys.argv) > 4 else 26
    scale = int(sys.argv[5]) if len(sys.argv) > 5 else 1
    result = pixelize(Image.open(src), width, max_colours)
    if scale > 1:
        result = result.resize((result.width * scale, result.height * scale), Image.NEAREST)
    result.save(out)
