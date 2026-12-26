"""No drop shadows (Marley, 2026-12-26: "Fox this across the whole game them shadows ruin it").
Takes the ovals painted into the older scenery sheets out of the pictures, then stands the Black
Forest pieces on their tile by moving each anchor. Safe to run again. Run from the repo root after
any script that rewrites these sheets:  python3 art-bible/noshadows.py"""
import json, re
import numpy as np
from PIL import Image

FOREST = 'sprites/iso/forest-scenery.png'
FLAT = ('grave', 'ring', 'campfire', 'trap')                      # lie on the ground already
HUNG = ('asleep', 'awake', 'banner')                              # on a wall


def see_through(path, keep=lambda x, y: False):
    a = np.array(Image.open(path).convert('RGBA'))
    dark = (a[..., 3] > 15) & (a[..., 3] < 240) & (a[..., :3].astype(int).sum(2) < 260)
    for y, x in zip(*np.where(dark)):
        if not keep(x, y):
            a[y, x] = 0
    Image.fromarray(a).save(path)


see_through('sprites/iso/africa-scenery.png')
# the footprints and stains on the Suburbs sheet are meant to be there; the shadows are all lower down
see_through('sprites/Suburbs.png', lambda x, y: y < 288 or (y < 320 and x < 160))

src = open('forestkit.js').read()
head, body = src.split('window.FORESTKIT=', 1)
kit, end = json.JSONDecoder().raw_decode(body)
img = np.array(Image.open(FOREST).convert('RGBA'))
for name, spot in kit['assets'].items():
    if kit['sheets'][spot[0]] != 'forest-scenery' or name.endswith(HUNG) or 'grave' in name:
        continue
    x, y, w, h = spot[1:5]
    cell = img[y:y + h, x:x + w]
    colour = (0x37, 0x29, 0x43) if 'brazier' in name else (0x17, 0x3d, 0x33)
    yy, xx = np.mgrid[:h, :w]
    oval = ((xx - 48) / 19.5) ** 2 + ((yy - 96) / 7.5) ** 2 <= 1
    cell[oval & (cell[..., :3] == colour).all(2)] = 0
    # specks left on their own under the piece
    solid = cell[..., 3] > 0
    for r, c in zip(*np.where(solid & (yy > 92))):
        if solid[max(0, r - 1):r + 2, max(0, c - 1):c + 2].sum() <= 1:
            cell[r, c] = 0
    if 'brazier' in name:                                         # its post needs a stone foot to stand on
        ink, top, left, right = [(*bytes.fromhex(c), 255) for c in ('20142d', '9799cb', '565689', '372943')]
        for dx in range(-13, 14):
            edge = (13 - abs(dx)) // 2                            # half the height of the slab's top here
            for dy in range(-edge - 1, edge + 6):
                post = abs(dx + .5) < 5 and dy < 0
                if not post:
                    cell[93 + dy, 48 + dx] = ink if abs(dx) == 13 or dy in (-edge - 1, edge + 5) else \
                        top if dy <= edge else left if dx < 0 else right
    if any(k in name for k in FLAT) and not name.endswith('dead-tree-used'):
        continue
    solid = cell[..., 3] > 0
    bottom = int(np.where(solid.any(1))[0].max())
    foot = np.where(solid[bottom - 5:bottom + 1].any(0))[0]
    spot[6] = bottom - min(9, max(4, round((foot.max() - foot.min() + 1) / 5)))
    print(name, 'bottom', bottom, 'anchor', spot[6])
Image.fromarray(img).save(FOREST)
open('forestkit.js', 'w').write(head + 'window.FORESTKIT=' + json.dumps(kit, separators=(',', ':')) + body[end:])
