"""The touch-ups from Marley's visual review of Africa (2026-12-26: "Do all of these").

    python3 art-bible/africafinish.py

Run it after africakits.py, which puts the kit pictures back as they came. Running it twice changes nothing more.
It makes the Nile look like water, varies its ground, darkens the gold floors, redraws the snake, stands the back walls on the
edge of the board and gives Africa its detail on the world map.
"""
import json, os, random
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
out = lambda *p: os.path.join(ROOT, *p)
path = out('africakit.js')
text = open(path).read()
head, kit = text[:text.index('window.')], json.loads(text[text.index('{'):text.rindex('}') + 1])
A = kit['assets']
sheets = [Image.open(out('sprites', 'iso', s + '.png')).convert('RGBA') for s in kit['sheets']]


def put(name, image):
    s, x, y, w, h = A[name][:5]
    sheets[s].paste(image, (x, y))


def get(name):
    s, x, y, w, h = A[name][:5]
    return sheets[s].crop((x, y, x + w, y + h))


# ---- the back walls stand on the edge of the board: the foot of each picture runs from (32,66) to (64,82), or from (0,82) to (32,66)
for name, a in A.items():
    side = name.split('-')[1][:4] if '-' in name else ''
    if side in ('west', 'east') and name[-1].isdigit():
        a[5:7] = [64 if side == 'west' else 0, 66]

# ---- ground
DIAMOND = [(x, y) for y in range(32) for x in range(64) if get('nile-mud0').getpixel((x, y))[3]]
INSIDE = set(DIAMOND)
inset = lambda x, y: 1 - (abs(x - 31.5) / 32 + abs(y - 15.5) / 16)   # 1 in the middle of a tile, 0 at its edge


def tile(base):
    image = Image.new('RGBA', (64, 32))
    for q in DIAMOND:
        image.putpixel(q, (*base, 255))
    return image


def dash(image, x, y, n, colour):
    for k in range(n):
        if (x + k, y) in INSIDE:
            image.putpixel((x + k, y), (*colour, 255))


def water(seed, frame, base, dark, light, shine):
    """ripples that open, drift and close over four frames"""
    r, image = random.Random(seed), tile(base)
    for k in range(13):
        x, y, n, phase = r.randrange(4, 54), r.randrange(2, 30), r.randrange(4, 9), r.randrange(4)
        step = (frame + phase) % 4
        size = (n // 2, n, n + 2, n // 2)[step]
        colour = dark if k < 6 else light if k < 11 else shine
        dash(image, x + step - size // 2, y, size, colour)
        if k >= 6 and step in (1, 2):
            dash(image, x + step - size // 2 - 2, y + 1, 2, colour)
            dash(image, x + step + size - size // 2, y + 1, 2, colour)
    return image


for n in range(4):
    put(f'nile-shallow{n}', water(7, n, (63, 128, 116), (47, 103, 101), (98, 178, 150), (214, 240, 205)))
    for f in range(4):
        put(f'nile-deep{n}-{f}', water(20 + n, f, (25, 70, 86), (18, 52, 68), (46, 112, 118), (70, 199, 172)))

    # about to flood: water coming up through the ground, inside a warning line
    image = Image.new('RGBA', (64, 32))
    for x, y in DIAMOND:
        d = inset(x, y)
        if .1 < d < .2 and (x // 4 + n) % 3:
            image.putpixel((x, y), (255, 182, 50, 255))
        elif d >= .3 and (x // 2 + y) % 2 == 0 or d > .72:
            image.putpixel((x, y), (63, 128, 116, 255))
    for k in range(4):
        dash(image, 20 + (k * 7 + n * 5) % 20, 9 + k * 4, 5, (98, 178, 150))
    put(f'nile-warning{n}', image)

# wet mud: four different patches instead of one oval
PATCH = [[(22, 13, 9, 4), (31, 15, 8, 3)], [(42, 17, 7, 3), (25, 21, 4, 2)], [(33, 9, 6, 2), (18, 16, 5, 2), (38, 22, 8, 3)], [(30, 18, 13, 5), (40, 14, 8, 4)]]
for n, patches in enumerate(PATCH):
    image = get(f'nile-mud{n}')
    for grow, colour in ((1.0, (120, 67, 68)), (.72, (139, 86, 66))):
        for cx, cy, w, h in patches:
            for x, y in DIAMOND:
                if ((x - cx) / (w * grow)) ** 2 + ((y - cy) / (h * grow)) ** 2 <= 1:
                    image.putpixel((x, y), (*colour, 255))
    for cx, cy, w, h in patches:
        dash(image, cx - w // 3, cy - 1, max(2, w // 3), (220, 179, 157))
    put(f'nile-puddle{n}', image)

# the gold floors: dark bronze with the pattern laid in gold, so what stands on it can be seen
GOLD = {(255, 182, 50): (104, 64, 58), (209, 131, 71): (164, 104, 54), (255, 229, 147): (214, 150, 62)}
for n in range(4):
    image = get(f'kingdom-gold{n}')
    for x, y in DIAMOND:
        p = image.getpixel((x, y))[:3]
        image.putpixel((x, y), (*GOLD.get(p, p), 255))
    put(f'kingdom-gold{n}', image)

# ---- the snake: on its belly, patterned, with its tongue out
SNAKE = [(26, 90), (30, 86), (35, 85), (39, 88), (42, 93), (47, 97), (53, 97), (57, 93), (57, 88), (61, 84), (66, 83)]
line = []
for (a, b), (c, d) in zip(SNAKE, SNAKE[1:]):
    line += [(a + (c - a) * t / 8, b + (d - b) * t / 8) for t in range(8)]
mask = Image.new('L', (96, 112))
pen = ImageDraw.Draw(mask)
for k, (x, y) in enumerate(line):
    r = .6 + min(1, k / 26) * 2
    pen.ellipse((x - r - .5, y - r, x + r + .5, y + r), fill=255)
pen.ellipse((62, 78, 72, 85), fill=255)
image = Image.new('RGBA', (96, 112))
image.paste((48, 24, 50, 255), (0, 0), mask.filter(ImageFilter.MaxFilter(3)))
image.paste((79, 160, 74, 255), (0, 0), mask)
for y in range(111):
    for x in range(96):
        if mask.getpixel((x, y)) and not mask.getpixel((x, y + 1)):
            image.putpixel((x, y), (38, 92, 66, 255))
for k in range(12, len(line), 7):   # a zigzag of pale marks down its back
    x, y = map(round, line[k])
    for a, b in ((0, 0), (1, 0), (0, -1)):
        if mask.getpixel((x + a, y + b)):
            image.putpixel((x + a, y + b), (255, 229, 147, 255))
for q in ((67, 80), (68, 80), (67, 81), (68, 81)):
    image.putpixel(q, (255, 182, 50, 255))
image.putpixel((68, 81), (48, 24, 50, 255))
for q in ((73, 83), (74, 83), (75, 83), (76, 82), (77, 81), (76, 84), (77, 85)):
    image.putpixel(q, (229, 67, 75, 255))
put('savannah-snake', image)

for name, sheet in zip(kit['sheets'], sheets):
    if name.endswith('-kit'):
        sheet.save(out('sprites', 'iso', name + '.png'), optimize=True)
with open(path, 'w') as f:
    f.write(head + 'window.AFRICAKIT=' + json.dumps(kit, separators=(',', ':')) + '\n')

# ---- the world map: Africa lit up like Europe, with its deserts, forests and mountains still there
world = Image.open(out('art', 'campaign', 'map-world.png')).convert('RGB')
p = out('art', 'campaign', 'world-africa.png')
shape = Image.open(p).convert('RGBA').getchannel('A').point(lambda v: 255 if v else 0)
sea = shape.copy()   # fill in the pinholes: anything the sea can't reach is land
ImageDraw.floodfill(sea, (0, 0), 128)
shape = sea.point(lambda v: 0 if v == 128 else 255)
lit = Image.new('RGBA', world.size)
for y in range(world.height):
    for x in range(world.width):
        if not shape.getpixel((x, y)):
            continue
        r, g, b = world.getpixel((x, y))
        light = (r * 3 + g * 6 + b) / 10
        coast = any(not shape.getpixel((x + a, y + c)) for a, c in ((-1, 0), (1, 0), (0, -1), (0, 1)))
        if coast:
            c = (255, 229, 147)
        elif g > r + 14 and light < 135:             # forest
            c = (107, 98, 38) if light > 62 else (74, 66, 40)
        elif light > 165:                            # peaks
            c = (255, 240, 190)
        elif b > r + 12:                             # mountains and dunes
            c = (245, 190, 92) if light > 110 else (166, 88, 52)
        else:
            c = (232, 138, 48) if light > 60 else (150, 78, 48)
        lit.putpixel((x, y), (*c, 255))
lit.save(p, optimize=True)
