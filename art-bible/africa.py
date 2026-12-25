"""Africa's stand-in art, drawn by Claude in code on 2026-12-25 so the continent could be built before Marley's ChatGPT kits arrived.
The kits for the Savannah, the Nile and the shared pictures are in (africakits.py): running this whole script again puts the stand-ins back over
them, so run africakits.py after it. Only the Golden Kingdom still needs what is drawn here.
Everything it writes is a plain PNG in the game's own sizes, so a kit picture dropped in under the same name replaces it.

  python3 art-bible/africa.py            writes everything
  python3 art-bible/africa.py sprites    only the named part: tiles props sprites places people icons maps busts

Palette: the art bible's, plus a few dry-grass, sand and khaki shades that Africa needed (Marley: "I don't mind adding colours where they make sense").
"""
import json, math, os, random, sys
from PIL import Image, ImageDraw, ImageChops
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = lambda *p: os.path.join(ROOT, *p)
INK = '#120e21'
C = dict(ink=INK, night='#20142d', plum='#301832', dusk='#372943', bruise='#493055', stone='#53435d', ash='#736985', fog='#987289', slate='#565689', steel='#969acc', lilac='#c2bbe2',
         brown='#784344', tan='#af7557', skin='#dcb39d', peach='#e3967e', cream='#fff3d8', amber='#ee9b30', orange='#ef843e', gold='#ffb632', sand='#eeba62', lemon='#ffe593', yellow='#efe345',
         wine='#601938', blood='#a62a4f', rose='#c45169', red='#ea5058', rust='#bd5135', pink='#dc779d', salmon='#ff999c', mint='#46c7ac', purple='#9658b9',
         pine='#173d33', moss='#2b6b45', green='#4fa04a', lime='#9bd34e', navy='#1d2447', blue='#2c4f7a', sky='#5fd3e8', bark='#3d2433', wood='#6b3f2f', plank='#9c6a43', teal='#0a9190', deep='#064749',
         olive='#4a4a1c', khaki='#7f8a2a', dry='#c9943f', dryd='#9a6a30', dune='#d8a55c', duned='#b8824a', earth='#a5623c', earthd='#83492f', water='#2f7fa8', waterl='#5fb3cf', waterd='#1f5a85')
rgb = lambda c: tuple(int(C.get(c, c).lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)) + (255,)


class P:
    """A small canvas with hard edges, an ink outline and a light from the top left."""
    def __init__(s, w, h, bg=None):
        s.w, s.h = w, h
        s.im = Image.new('RGBA', (w, h), rgb(bg) if bg else (0, 0, 0, 0))
        s.d = ImageDraw.Draw(s.im)
    def poly(s, pts, c, light=None, dark=None): s._shape(lambda d, f: d.polygon([(round(x), round(y)) for x, y in pts], fill=f), c, light, dark)
    def ell(s, x, y, rx, ry, c, light=None, dark=None): s._shape(lambda d, f: d.ellipse([round(x - rx), round(y - ry), round(x + rx), round(y + ry)], fill=f), c, light, dark)
    def rect(s, x, y, w, h, c, light=None, dark=None): s._shape(lambda d, f: d.rectangle([round(x), round(y), round(x + w - 1), round(y + h - 1)], fill=f), c, light, dark)
    def _shape(s, draw, c, light, dark):
        if not light and not dark: draw(s.d, rgb(c)); return
        m = Image.new('L', s.im.size, 0); draw(ImageDraw.Draw(m), 255)
        s.im.paste(rgb(c), (0, 0), m)
        if dark: s.im.paste(rgb(dark), (0, 0), ImageChops.subtract(m, ImageChops.offset(m, -2, -2)))
        if light: s.im.paste(rgb(light), (0, 0), ImageChops.subtract(m, ImageChops.offset(m, 2, 2)))
    def line(s, x0, y0, x1, y1, c, w=1): s.d.line([(round(x0), round(y0)), (round(x1), round(y1))], fill=rgb(c), width=w)
    def dot(s, x, y, c):
        if 0 <= x < s.w and 0 <= y < s.h: s.im.putpixel((int(x), int(y)), rgb(c))
    def arc(s, x, y, rx, ry, a, b, c, w=1): s.d.arc([x - rx, y - ry, x + rx, y + ry], a, b, fill=rgb(c), width=w)
    def outline(s, c=INK):
        a = s.im.getchannel('A'); g = Image.new('L', a.size, 0)
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            t = Image.new('L', a.size, 0); t.paste(a, (dx, dy)); g = ImageChops.lighter(g, t)
        out = Image.new('RGBA', a.size, (0, 0, 0, 0)); out.paste(rgb(c), (0, 0), g); out.alpha_composite(s.im); s.im = out; s.d = ImageDraw.Draw(out); return s
    def put(s, o, x, y): s.im.alpha_composite(o.im if isinstance(o, P) else o, (int(x), int(y))) if x >= 0 and y >= 0 else s.im.paste(o.im if isinstance(o, P) else o, (int(x), int(y)), o.im if isinstance(o, P) else o)
    def specks(s, r, n, cs, box=None, only=None):
        x0, y0, x1, y1 = box or (0, 0, s.w, s.h)
        for _ in range(n):
            x, y = r.randrange(int(x0), int(x1)), r.randrange(int(y0), int(y1)); q = s.im.getpixel((x, y))
            if q[3] and (not only or q in only): s.dot(x, y, r.choice(cs))


def save(im, *p):
    os.makedirs(os.path.dirname(OUT(*p)), exist_ok=True); (im.im if isinstance(im, P) else im).save(OUT(*p))


# ---------------------------------------------------------------- tiles
def tile_mask():
    m = Image.new('L', (64, 32), 0); d = ImageDraw.Draw(m)
    for y in range(32):
        w = 2 * (y + 1) if y < 16 else 2 * (32 - y); d.line([(32 - w, y), (31 + w, y)], fill=255)
    return m
MASK = tile_mask()
def diamond(base, r, spk=(), n=70):
    p = P(64, 32, base); p.specks(r, n, spk or [base]); return p
def cut(p): p.im.putalpha(MASK); return p
def iso_line(p, u0, v0, u1, v1, c):          # tile space 0..1 to the diamond
    f = lambda u, v: (32 + 32 * (u - v), 16 * (u + v)); a, b = f(u0, v0), f(u1, v1); p.line(*a, *b, c)

def tiles():
    out = {}
    def four(name, fn):
        for i in range(4): out[f'{name}{i}'] = cut(fn(random.Random(name + str(i)), i))
    def earth(r, i):
        p = diamond('earth', r, ['earthd', 'rust', 'tan'], 60)
        for _ in range(3 + i): x, y = r.randrange(8, 52), r.randrange(6, 26); p.line(x, y, x + r.randrange(3, 9), y + r.randrange(-1, 2), 'earthd')
        return p
    def dry(r, i):
        p = diamond('dry', r, ['dryd', 'sand', 'lemon'], 90)
        for _ in range(26): x, y = r.randrange(2, 60), r.randrange(4, 31); p.line(x, y, x + r.randrange(-1, 2), y - r.randrange(2, 5), r.choice(['sand', 'dryd', 'lemon', 'dry']))
        return p
    def water(r, i, base='water', lt='waterl', dk='waterd'):
        p = diamond(base, r, [dk], 30); q = random.Random(base)
        for k in range(9): x, y = q.randrange(4, 52), q.randrange(3, 29); s = [0, 2, 4, 2][(i + k) % 4]; p.line(x + s, y, x + s + 5, y, lt if k % 3 else dk)
        return p
    four('savannah-earth', earth); four('savannah-dry', dry); four('savannah-water', water)
    def burnt(r, i):
        p = diamond('plum', r, ['ink', 'bark', 'stone'], 110); p.specks(r, 3, ['orange']); return p
    four('savannah-burnt', burnt); four('nile-burnt', burnt); four('kingdom-burnt', burnt)
    def planks(base, dk, lt):
        def f(r, i):
            p = diamond(base, r, [lt, dk], 24)
            for k in range(1, 4): iso_line(p, 0, k / 4, 1, k / 4, dk)
            for k in range(4): u = r.random(); iso_line(p, u, k / 4, u, (k + 1) / 4, dk)
            iso_line(p, 0, 0, 1, 0, dk); return p
        return f
    four('savannah-plank', planks('plank', 'wood', 'tan')); four('nile-bridge', planks('tan', 'brown', 'skin'))
    def mud(r, i):
        p = diamond('brown', r, ['wood', 'tan', 'bark'], 70)
        for _ in range(2): x, y = r.randrange(16, 44), r.randrange(8, 22); p.ell(x, y, 4, 1.5, 'wood'); p.dot(x - 1, y - 1, 'tan')
        return p
    def swamp(r, i):
        p = diamond('khaki', r, ['olive', 'moss', 'lime'], 80)
        for _ in range(16): x, y = r.randrange(4, 58), r.randrange(4, 30); p.line(x, y, x, y - r.randrange(2, 4), r.choice(['green', 'olive', 'moss']))
        return p
    four('nile-mud', mud); four('nile-swamp', swamp); four('nile-river', lambda r, i: water(r, i, 'teal', 'mint', 'deep'))
    def slab(base, lt, dk, big=2):
        def f(r, i):
            p = diamond(base, r, [lt, dk], 40)
            for k in range(big): iso_line(p, k / big, 0, k / big, 1, dk); iso_line(p, 0, k / big, 1, k / big, dk)
            if i % 2: iso_line(p, .2, .6, .45, .75, dk); iso_line(p, .45, .75, .4, .95, dk)
            return p
        return f
    four('nile-slab', slab('sand', 'lemon', 'dryd', 1))
    def bank(r, i):
        p = diamond('wood', r, ['bark', 'brown', 'deep'], 90)
        for k in range(3): iso_line(p, 0, .2 + k * .3, 1, .28 + k * .3, 'bark')
        return p
    four('nile-bank', bank)
    four('kingdom-sand', lambda r, i: (lambda p: ([p.line(x, y, x + 7, y, 'duned') for x, y in [(r.randrange(8, 48), r.randrange(6, 26)) for _ in range(4)]], p)[1])(diamond('dune', r, ['duned', 'sand', 'lemon'], 60)))
    def lawn(r, i):
        p = diamond('green', r, ['moss', 'lime'], 60)
        if i % 2: p.poly([(32, 0), (64, 16), (48, 24), (16, 8)], '#5aae50'); p.specks(r, 30, ['moss', 'lime'])
        return p
    four('kingdom-lawn', lawn); four('kingdom-pool', lambda r, i: water(r, i, 'sky', 'cream', 'water'))
    def gold(r, i):
        p = diamond('gold', r, ['amber'], 14); iso_line(p, 0, 0, 1, 0, 'orange'); iso_line(p, 0, 0, 0, 1, 'orange')
        iso_line(p, .15 + i * .1, .1, .75, .7 - i * .1, 'lemon'); iso_line(p, .22 + i * .1, .1, .82, .7 - i * .1, 'lemon'); iso_line(p, .5, .15, .8, .45, 'cream'); return p
    four('kingdom-gold', gold)
    def carpet(r, i):
        p = diamond('blood', r, ['wine', 'rose'], 50); iso_line(p, .06, 0, .06, 1, 'gold'); iso_line(p, .94, 0, .94, 1, 'gold'); return p
    four('kingdom-carpet', carpet)
    for k in range(2):
        p = P(64, 32)
        for u, v in [(.25, .3), (.6, .2), (.7, .6), (.35, .7), (.5, .45)]: x, y = 32 + 32 * (u - v), 16 * (u + v); p.ell(x, y, 7 - k, 3, ['purple', 'mint'][k]); p.dot(x - 2, y - 1, 'cream')
        out[f'africa-paint{k}'] = cut_soft(p)
    # the next tiles to go under, and the dust that marks a stampede
    p = P(64, 32)
    for k in range(3): p.arc(32, 16, 24 - k * 8, 12 - k * 4, 0, 360, 'waterl')
    out['africa-ripple'] = p
    # edges of the slab of ground, one for each region: left, right and corner in one piece each
    return out
def cut_soft(p): p.im.putalpha(ImageChops.multiply(p.im.getchannel('A'), MASK)); return p


# ---------------------------------------------------------------- props: 96 x 112, feet at (48, 96)
def pr(fn, *a, sh=16):
    p = P(96, 112); fn(p, *a); p.outline(); q = P(96, 112)
    if sh: q.ell(50, 97, sh, sh * .38, (C['plum'])); q.im.putalpha(q.im.getchannel('A').point(lambda v: v // 2))
    q.im.alpha_composite(p.im); return q
def props():
    o = {}; R = random.Random(7)
    def termite(p, used=False):
        if used: p.ell(48, 94, 17, 7, 'rust', 'tan', 'brown'); [p.ell(48 + x, 92 - y, 4, 3, 'rust', 'tan', 'brown') for x, y in ((-12, 2), (2, 6), (11, 0))]; return
        p.poly([(31, 97), (36, 74), (41, 78), (44, 54), (49, 48), (53, 60), (57, 57), (61, 78), (66, 97)], 'rust', 'peach', 'brown')
        for x, y in ((42, 84), (50, 70), (55, 86), (47, 60)): p.ell(x, y, 2, 2, 'bark')
    o['savannah-termite'] = pr(termite, sh=20); o['savannah-termite-used'] = pr(termite, True)
    def acacia(p, used=False, k=0):
        if used: p.rect(44, 86, 8, 11, 'wood', 'plank', 'bark'); p.ell(48, 86, 4, 2, 'skin'); return
        p.poly([(45, 97), (46, 72), (34, 48), (38, 47), (49, 66), (60, 44), (64, 45), (53, 74), (53, 97)], 'wood', 'plank', 'bark')
        for x, y, rx in ((32, 42, 20), (62, 38, 22), (47, 32, 24)):
            p.ell(x, y, rx, 7, 'moss', 'green', 'pine')
            for _ in range(22): p.dot(x + R.randrange(-rx + 3, rx - 2), y + R.randrange(-4, 4), R.choice(['lime', 'green', 'pine', 'khaki']))
    o['savannah-acacia'] = pr(acacia, sh=18); o['savannah-acacia-used'] = pr(acacia, True, sh=10)
    def jeep(p, used=False):
        c = ('khaki', 'yellow', 'olive') if not used else ('stone', 'ash', 'bruise')
        p.poly([(10, 84), (14, 72), (34, 70), (40, 56), (68, 56), (74, 70), (88, 74), (88, 88), (12, 90)], *c)
        p.poly([(38, 70), (43, 59), (53, 59), (53, 70)], 'waterl', 'cream'); p.poly([(56, 70), (56, 59), (66, 59), (70, 70)], 'waterl')
        for x in (24, 74): p.ell(x, 90, 8, 8, 'night', 'stone'); p.ell(x, 90, 3, 3, 'ash')
        p.rect(12, 78, 4, 4, 'lemon'); [p.rect(48 + 9 * i, 74, 3, 8, 'cream') for i in range(3)]; p.line(28, 70, 30, 62, 'ash')
        if used: p.line(20, 70, 18, 58, 'ash'); p.ell(19, 52, 5, 4, 'ash'); p.ell(24, 44, 4, 3, 'fog')
    o['savannah-jeep'] = pr(jeep, sh=36); o['savannah-jeep-used'] = pr(jeep, True, sh=36)
    def luggage(p, used=False):
        p.rect(34, 80, 28, 17, 'blood', 'rose', 'wine'); p.rect(34, 87, 28, 2, 'gold')
        if used: p.poly([(34, 80), (30, 66), (58, 64), (62, 80)], 'wine', 'blood'); p.rect(38, 76, 20, 5, 'cream'); p.poly([(42, 77), (50, 72), (56, 78)], 'pink')
        else: p.rect(44, 76, 8, 4, 'wood'); p.rect(42, 70, 22, 10, 'blue', 'steel', 'navy'); p.rect(50, 66, 7, 4, 'navy')
    o['savannah-luggage'] = pr(luggage); o['savannah-luggage-used'] = pr(luggage, True)
    def dung(p, used=False):
        if used: p.ell(48, 95, 14, 4, 'wood', None, 'bark'); return
        for y, r in ((92, 15), (84, 12), (76, 8), (70, 4)): p.ell(48, y, r, 6, 'wood', 'plank', 'bark')
        for x, y in ((38, 66), (58, 70), (62, 82)): p.dot(x, y, 'cream'); p.dot(x + 1, y, 'ink')
    o['savannah-dung'] = pr(dung); o['savannah-dung-used'] = pr(dung, True, sh=0)
    def rock(p):
        p.poly([(28, 96), (32, 80), (44, 72), (58, 76), (68, 90), (66, 97)], 'fog', 'skin', 'stone'); p.line(44, 76, 48, 88, 'stone'); p.line(48, 88, 44, 95, 'stone')
    o['savannah-rock'] = o['nile-rock'] = pr(rock, sh=20)
    def tent(p): p.poly([(20, 92), (42, 60), (74, 84), (58, 98)], 'dune', 'lemon', 'duned'); p.poly([(20, 92), (42, 60), (46, 97)], 'dryd', 'dry', 'wood'); p.poly([(32, 94), (40, 72), (42, 96)], 'plum'); p.line(42, 60, 42, 54, 'wood', 2)
    o['savannah-tent'] = pr(tent, sh=26)
    def barrel(p, used=False):
        if used: [p.poly([(30 + i * 9, 96), (34 + i * 9, 80 + i % 2 * 5), (38 + i * 9, 96)], 'plank', 'tan', 'wood') for i in range(4)]; return
        p.ell(48, 94, 12, 4, 'plank'); p.rect(36, 72, 25, 22, 'plank', 'tan', 'wood'); p.ell(48, 72, 12, 4, 'tan', 'skin'); p.rect(35, 77, 27, 2, 'ash'); p.rect(35, 88, 27, 2, 'ash'); p.rect(46, 82, 5, 4, 'gold')
    o['savannah-barrel'] = pr(barrel); o['savannah-barrel-used'] = pr(barrel, True)
    def stool(p): [p.line(48 + a, 82, 48 + b, 97, 'wood', 2) for a, b in ((-6, -9), (5, 8), (0, 0))]; p.ell(48, 80, 10, 4, 'blood', 'rose', 'wine')
    o['savannah-stool'] = pr(stool, sh=10)
    def pooltable(p):
        for x, y in ((16, 80), (48, 98), (80, 82)): p.rect(x - 2, y - 8, 5, 10, 'wood')
        p.poly([(10, 76), (46, 94), (46, 87), (10, 70)], 'wood'); p.poly([(46, 94), (88, 76), (88, 69), (46, 87)], 'bark'); p.poly([(10, 70), (52, 52), (88, 69), (46, 88)], 'plank'); p.poly([(18, 70), (52, 56), (80, 69), (46, 83)], 'green', 'lime', 'moss')
        for x, y, c in ((44, 66, 'red'), (48, 68, 'yellow'), (52, 64, 'blue'), (60, 72, 'cream')): p.ell(x, y, 1, 1, c)
    o['savannah-pooltable'] = pr(pooltable, sh=34)
    def bar(p): p.poly([(16, 80), (48, 96), (80, 80), (80, 64), (48, 80), (16, 64)], 'wood', None, 'bark'); p.poly([(16, 64), (48, 48), (80, 64), (48, 80)], 'plank', 'tan'); [p.rect(38 + i * 8, 52 + i * 3, 3, 9, c) for i, c in enumerate(('green', 'amber', 'mint'))]
    o['savannah-bar'] = pr(bar, sh=0)
    def trough(p, used=False): p.poly([(28, 84), (68, 84), (64, 97), (32, 97)], 'ash', 'steel', 'stone'); p.ell(48, 84, 20, 5, 'steel'); p.ell(48, 84, 17, 3, 'stone' if used else 'waterl')
    o['savannah-trough'] = pr(trough); o['savannah-trough-used'] = pr(trough, True)
    # the Nile
    def log(p, used=False):
        p.poly([(22, 94), (28, 84), (66, 78), (72, 86), (66, 94), (30, 99)], 'moss' if used else 'wood', 'green' if used else 'plank', 'pine' if used else 'bark')
        if used: [p.poly([(60 - i * 7, 80 + i), (63 - i * 7, 74 + i), (66 - i * 7, 80 + i)], 'moss') for i in range(5)]
        p.dot(64, 82, 'yellow'); p.dot(65, 82, 'ink'); p.ell(26, 91, 4, 5, 'skin' if not used else 'moss')
    o['nile-log'] = pr(log, sh=24); o['nile-log-used'] = pr(log, True, sh=24)
    def bell(p, used=False):
        p.rect(30, 54, 4, 43, 'wood', 'plank'); p.rect(64, 54, 4, 43, 'wood', 'plank'); p.rect(28, 50, 42, 5, 'plank', 'tan'); s = 4 if used else 0
        p.poly([(40 + s, 78), (43 + s, 62), (49, 56), (55 + s, 62), (59 + s, 78)], 'gold', 'lemon', 'amber'); p.ell(49 + s, 80, 3, 2, 'amber')
    o['nile-bell'] = pr(bell, sh=24); o['nile-bell-used'] = pr(bell, True, sh=24)
    def jar(c, l, d, lid):
        def f(p, used=False):
            if used: [p.poly([(x, 96), (x + 5, 88 - i), (x + 9, 97)], c, l, d) for i, x in enumerate((32, 42, 53))]; return
            p.poly([(38, 96), (34, 82), (39, 70), (57, 70), (62, 82), (58, 96)], c, l, d); p.rect(36, 82, 25, 2, 'blood'); p.ell(48, 66, 8, 7, lid, 'cream'); p.poly([(41, 62), (42, 54), (46, 60)], lid); p.poly([(50, 60), (54, 54), (55, 62)], lid); p.dot(45, 65, 'ink'); p.dot(51, 65, 'ink')
        return f
    f = jar('dune', 'lemon', 'duned', 'sand'); o['nile-jar'] = pr(f); o['nile-jar-used'] = pr(f, True)
    f = jar('mint', 'cream', 'teal', 'gold'); o['kingdom-vase'] = pr(f); o['kingdom-vase-used'] = pr(f, True)
    def pillar(p, used=False, c=('dune', 'lemon', 'duned')):
        if used: p.rect(38, 84, 21, 13, *c); p.poly([(38, 84), (42, 78), (48, 83), (54, 79), (59, 84)], *c); return
        p.rect(34, 90, 29, 7, *c); p.rect(38, 40, 21, 50, *c); p.rect(33, 34, 31, 7, *c)
        for x in (43, 48, 53): p.line(x, 42, x, 88, c[2])
        p.rect(38, 60, 21, 3, 'blood'); p.rect(38, 64, 21, 2, 'mint')
    for k in ('nile', 'kingdom'): o[k + '-pillar'] = pr(pillar, sh=20); o[k + '-pillar-used'] = pr(pillar, True, sh=18)
    def pew(p, used=False):
        p.poly([(18, 78), (60, 98), (76, 90), (34, 70)], 'plank', 'tan', 'wood')
        if not used: p.poly([(34, 70), (76, 90), (76, 72), (34, 53)], 'wood', 'plank', 'bark')
        p.rect(20, 80, 3, 10, 'bark'); p.rect(58, 96, 3, 6, 'bark')
    o['nile-pew'] = pr(pew, sh=26); o['nile-pew-used'] = pr(pew, True, sh=26)
    def pulpit(p): p.poly([(32, 97), (35, 66), (62, 66), (65, 97)], 'wood', 'plank', 'bark'); p.poly([(28, 66), (34, 54), (68, 58), (68, 67)], 'plank', 'tan', 'wood'); p.poly([(38, 58), (48, 54), (60, 58), (50, 62)], 'cream'); p.rect(46, 74, 5, 16, 'gold'); p.rect(41, 78, 15, 4, 'gold')
    o['nile-pulpit'] = pr(pulpit, sh=20)
    def raft(p, used=False): [p.poly([(16 + i * 10, 88 - i * 4 + 4), (22 + i * 10, 84 - i * 4 + 4), (50 + i * 10, 98 - i * 4 + 2), (44 + i * 10, 102 - i * 4 + 2)], 'plank', 'tan', 'wood') for i in range(4)]; p.line(24, 88, 60, 74, 'cream', 2)
    o['nile-raft'] = pr(raft, sh=0); o['nile-raft-used'] = pr(raft, True, sh=0)
    def idol(p): p.rect(28, 84, 41, 13, 'dune', 'lemon', 'duned'); p.poly([(34, 84), (34, 52), (40, 40), (42, 48), (54, 48), (57, 40), (62, 52), (62, 84)], 'dune', 'lemon', 'duned'); p.rect(42, 56, 4, 2, 'mint'); p.rect(51, 56, 4, 2, 'mint'); p.poly([(46, 61), (51, 61), (48, 64)], 'blood'); [p.line(36, 62 + i * 3, 42, 63 + i * 3, 'duned') for i in range(2)]; p.line(36, 74, 60, 74, 'gold', 2)
    o['nile-idol'] = pr(idol, sh=24)
    # the Kingdom
    def hedge(p): p.poly([(18, 82), (48, 97), (78, 82), (78, 60), (48, 75), (18, 60)], 'moss', None, 'pine'); p.poly([(18, 60), (48, 45), (78, 60), (48, 75)], 'green', 'lime', 'moss'); [p.dot(R.randrange(22, 76), R.randrange(52, 88), R.choice(['lime', 'pine', 'green', 'pink'])) for _ in range(60)]
    o['kingdom-hedge'] = pr(hedge, sh=0)
    def wall(p):
        p.poly([(16, 80), (48, 96), (80, 80), (80, 54), (48, 70), (16, 54)], 'duned', None, 'dryd'); p.poly([(48, 96), (80, 80), (80, 54), (48, 70)], 'dryd'); p.poly([(16, 54), (48, 38), (80, 54), (48, 70)], 'dune', 'lemon')
        for y in (62, 71): p.line(16, y, 48, y + 16, 'dryd'); p.line(48, y + 16, 80, y, 'wood')
        p.ell(32, 74, 3, 4, 'blood'); p.dot(32, 73, 'gold')
    o['kingdom-wall'] = pr(wall, sh=0)
    def statue(p, used=False):
        g = ('gold', 'lemon', 'amber'); p.rect(32, 86, 33, 11, 'fog', 'lilac', 'stone')
        if used: p.poly([(38, 86), (40, 74), (46, 79), (52, 72), (58, 86)], *g); p.ell(68, 93, 5, 4, *g); return
        p.poly([(38, 86), (36, 66), (48, 58), (60, 66), (60, 86)], *g); p.ell(48, 54, 14, 12, 'amber', 'gold', 'orange'); p.ell(48, 56, 9, 8, *g); p.dot(44, 55, 'ink'); p.dot(52, 55, 'ink'); p.line(45, 60, 51, 60, 'ink'); p.poly([(40, 44), (40, 34), (44, 39), (48, 33), (52, 39), (56, 34), (56, 44)], *g); p.dot(48, 41, 'red')
    o['kingdom-statue'] = pr(statue, sh=20); o['kingdom-statue-used'] = pr(statue, True, sh=20)
    def gong(p, used=False): p.rect(28, 52, 4, 45, 'blood', 'rose'); p.rect(64, 52, 4, 45, 'blood', 'rose'); p.rect(26, 48, 44, 5, 'blood', 'rose'); p.ell(48 + (3 if used else 0), 74, 14, 15, 'gold', 'lemon', 'amber'); p.ell(48 + (3 if used else 0), 74, 5, 5, 'amber')
    o['kingdom-gong'] = pr(gong, sh=24); o['kingdom-gong-used'] = pr(gong, True, sh=24)
    def coffin(p, used=False):
        p.poly([(24, 86), (36, 74), (72, 82), (74, 90), (60, 98), (30, 95)], 'gold', 'lemon', 'amber')
        if used: p.poly([(30, 86), (38, 78), (66, 84), (58, 93)], 'ink'); p.poly([(50, 74), (62, 60), (78, 72), (72, 82)], 'mint', 'cream', 'teal')
        else: [p.line(40 + i * 8, 76 + i * 2, 34 + i * 8, 94 + i, 'blue', 2) for i in range(4)]; p.ell(33, 86, 4, 4, 'sand')
    o['kingdom-coffin'] = pr(coffin, sh=26); o['kingdom-coffin-used'] = pr(coffin, True, sh=26)
    def catnip(p, used=False): p.poly([(36, 97), (33, 84), (63, 84), (60, 97)], 'purple', 'lilac', 'bruise'); p.rect(31, 81, 34, 4, 'purple', 'lilac'); [p.poly([(48, 82), (40 + i * 5, 62 + abs(i - 1.5) * 4), (46 + i * 3, 80)], 'green', 'lime', 'moss') for i in range(4)] if not used else p.line(48, 81, 48, 76, 'moss', 2)
    o['kingdom-catnip'] = pr(catnip); o['kingdom-catnip-used'] = pr(catnip, True)
    def darts(p, used=False): p.poly([(48, 86), (66, 95), (48, 104), (30, 95)], 'rust' if not used else 'stone', 'peach', 'wine'); p.ell(48, 95, 5, 2, 'gold')
    o['kingdom-darts'] = pr(darts, sh=0)
    def fountain(p, used=False): p.ell(48, 92, 24, 9, 'fog', 'lilac', 'stone'); p.ell(48, 90, 19, 6, 'sky' if not used else 'stone'); p.rect(45, 70, 7, 20, 'fog', 'lilac'); p.ell(48, 70, 11, 4, 'fog', 'lilac'); p.ell(48, 62, 6, 6, 'gold', 'lemon', 'amber'); None if used else [p.line(48 + s, 60, 48 + s * 8, 84, 'cream') for s in (-2, 2)]
    o['kingdom-fountain'] = pr(fountain, sh=26); o['kingdom-fountain-used'] = pr(fountain, True, sh=26)
    def coins(p): p.ell(48, 90, 22, 8, 'gold', 'lemon', 'amber'); p.ell(48, 80, 14, 8, 'gold', 'lemon', 'amber'); [p.dot(R.randrange(32, 64), R.randrange(74, 96), R.choice(['cream', 'orange', 'lemon'])) for _ in range(40)]; p.ell(58, 76, 3, 3, 'red', 'salmon')
    o['kingdom-coins'] = pr(coins, sh=26)
    def junk(p): p.rect(30, 78, 20, 19, 'plank', 'tan', 'wood'); p.line(30, 78, 50, 96, 'wood', 2); p.ell(58, 88, 10, 10, 'night', 'stone'); p.ell(58, 88, 4, 4, 'ash'); p.poly([(34, 78), (42, 62), (66, 66), (60, 78)], 'steel', 'lilac', 'slate')
    o['junk'] = pr(junk, sh=22)
    # tall grass and reeds: three nodding frames
    for pre, cs in (('savannah', ('dry', 'sand', 'dryd', 'lemon')), ('nile', ('green', 'lime', 'moss', 'khaki')), ('kingdom', ('green', 'lime', 'moss', 'lime'))):
        for f in range(4):
            r = random.Random(pre); p = P(96, 112)
            for k in range(34):
                x = 48 + r.randrange(-24, 25); lim = 13 - abs(x - 48) // 2; y = 96 + r.randrange(-max(1, lim), max(2, lim)); h = r.randrange(18, 31); s = [0, 1, 2, 1][(f + k) % 4]
                p.line(x, y, x + s + r.randrange(-3, 4), y - h, r.choice(cs), 2 if k % 3 == 0 else 1)
                if pre == 'nile' and k % 5 == 0: p.ell(x + s, y - h, 3, 2, 'khaki', 'lime')
            o[f'{pre}-reeds{f}'] = p.outline('dryd' if pre == 'savannah' else 'pine')
    # what stands along the back edge: low and tall pieces
    def grassback(p, c): [p.line(48 + x, 97 - abs(x) // 2, 48 + x + R.randrange(-3, 4), 74 - R.randrange(0, 10) + abs(x) // 3, R.choice(c), 2) for x in range(-30, 31, 2)]
    o['savannah-back0'] = pr(grassback, ('dry', 'sand', 'dryd'), sh=0); o['savannah-back1'] = pr(rock, sh=0); o['savannah-tall0'] = o['savannah-acacia']; o['savannah-tall1'] = pr(termite, sh=0)
    o['nile-back0'] = pr(grassback, ('green', 'moss', 'khaki'), sh=0); o['nile-back1'] = pr(grassback, ('green', 'lime', 'moss'), sh=0)
    def palm(p):
        p.poly([(44, 97), (47, 70), (44, 44), (48, 44), (53, 70), (52, 97)], 'plank', 'tan', 'wood')
        for i in range(5): p.line(45, 54 + i * 9, 51, 53 + i * 9, 'wood')
        for a in (200, 235, 270, 305, 340, 20, 160): x, y = math.cos(math.radians(a)), math.sin(math.radians(a)); p.poly([(46, 42), (46 + x * 18 - y * 3, 40 + y * 18), (46 + x * 32, 44 + y * 22 + 8), (46 + x * 18 + y * 3, 46 + y * 14)], 'moss', 'green', 'pine')
        p.ell(45, 47, 3, 3, 'wood'); p.ell(50, 48, 3, 3, 'wood')
    o['nile-tall0'] = o['nile-tall1'] = pr(palm); o['kingdom-back0'] = o['kingdom-back1'] = o['kingdom-wall']; o['kingdom-tall0'] = pr(pillar, sh=0); o['kingdom-tall1'] = pr(palm, sh=0)
    # Gerald's bed is four tiles wide and three deep, drawn as one piece on its own sheet
    return o
def bed():
    p = P(256, 208); z = lambda x, y, h=0: (128 + 32 * (x - y), 48 + 16 * (x + y) - h)
    box = lambda x0, y0, x1, y1, h, c, l, d, b=0: (p.poly([z(x0, y1, b), z(x1, y1, b), z(x1, y1, b + h), z(x0, y1, b + h)], c, None, d), p.poly([z(x1, y1, b), z(x1, y0, b), z(x1, y0, b + h), z(x1, y1, b + h)], d), p.poly([z(x0, y0, b + h), z(x1, y0, b + h), z(x1, y1, b + h), z(x0, y1, b + h)], l))
    box(0, 0, 4, 3, 14, 'dune', 'sand', 'duned'); box(.4, .4, 3.6, 2.7, 10, 'blood', 'rose', 'wine', 14); box(0, 0, 4, .4, 44, 'dune', 'sand', 'duned', 14)
    x, y = z(2, .4, 40); p.ell(x, y, 13, 12, 'gold', 'lemon', 'amber'); p.poly([(x - 12, y - 6), (x - 10, y - 20), (x - 3, y - 11)], 'gold'); p.poly([(x + 3, y - 11), (x + 10, y - 20), (x + 12, y - 6)], 'gold'); p.rect(x - 6, y - 2, 3, 3, 'ink'); p.rect(x + 4, y - 2, 3, 3, 'ink')
    x, y = z(.9, 1.2, 26); p.ell(x, y, 14, 7, 'gold', 'lemon', 'amber'); x, y = z(2.9, 1.1, 26); p.ell(x, y, 14, 7, 'purple', 'lilac', 'bruise')
    return p.outline()


def kit():
    T, S = tiles(), props(); W = 1024
    ts = Image.new('RGBA', (W, 32 * math.ceil(len(T) / 16)), (0, 0, 0, 0)); A = {}
    for i, (k, p) in enumerate(T.items()): x, y = i % 16 * 64, i // 16 * 32; ts.paste(p.im, (x, y)); A[k] = [0, x, y, 64, 32, 32, 16]
    uniq = {}; ids = {}
    for k, p in S.items(): ids[k] = uniq.setdefault(p.im.tobytes(), (len(uniq), p))
    rows = math.ceil(len(uniq) / 10); ss = Image.new('RGBA', (W, 112 * rows + 208), (0, 0, 0, 0))
    for n, p in uniq.values(): ss.paste(p.im, (n % 10 * 96, n // 10 * 112))
    for k, (n, _) in ids.items(): A[k] = [1, n % 10 * 96, n // 10 * 112, 96, 112, 48, 96]
    ss.paste(bed().im, (0, 112 * rows)); A['kingdom-bed'] = [1, 0, 112 * rows, 256, 208, 128, 48]
    # the two cut faces of the ground
    for n, (pre, a, b, c) in enumerate((('savannah', 'earth', 'earthd', 'wood'), ('nile', 'brown', 'wood', 'bark'), ('kingdom', 'dune', 'duned', 'dryd'))):
        for m, side in enumerate(('left', 'right', 'corner')):
            p = P(64, 64); r = random.Random(pre)
            if side != 'right': p.poly([(0, 16), (32, 32), (32, 62), (0, 46)], b); p.poly([(0, 16), (32, 32), (32, 37), (0, 21)], a)
            if side != 'left': p.poly([(63, 16), (32, 32), (32, 62), (63, 46)], c); p.poly([(63, 16), (32, 32), (32, 37), (63, 21)], b)
            p.specks(r, 60, [a, c, 'ink'], (0, 26, 64, 62)); x, y = 300 + (n * 3 + m) * 66, 112 * rows; ss.paste(p.im, (x, y)); A[f'{pre}-edge-{side}'] = [1, x, y, 64, 64, 32, 16]
    save(ts, 'sprites/iso/africa-tiles.png'); save(ss, 'sprites/iso/africa-scenery.png')
    open(OUT('africakit.js'), 'w').write('/* Africa: stand-in tiles and scenery by art-bible/africa.py (Claude, 2026-12-25), in the same sheet format as isokit.js. Written by that script. */\nwindow.AFRICAKIT=' + json.dumps(dict(sheets=['africa-tiles', 'africa-scenery'], assets=A), separators=(',', ':')) + ';\n')


# ---------------------------------------------------------------- bosses and elites: 6 x 6 cells of 64, feet near (32, 56)
def beast(k, row, f, bald=False):
    """One 64 x 64 frame. row: idle, move, attack, special, hurt, faint."""
    p = P(64, 64); t = [0, 0, 1, 1, 1, 0][f]; blink = row == 0 and f == 4; hurt = row == 4 or row == 5
    b = {0: [0, 0, 1, 1, 0, 0], 1: [0, -1, 0, 0, -1, 0], 2: [0, 0, 0, 1, 0, 0], 3: [0, -1, -1, -1, 0, 0], 4: [0, 1, 1, 1, 0, 0], 5: [0, 1, 2, 3, 4, 4]}[row][f]
    lean = {2: [0, -2, 3, 6, 3, 0], 4: [0, -3, -4, -3, -1, 0]}.get(row, [0] * 6)[f]; step = [0, 2, 3, 0, -2, -3][f] if row == 1 else 0; act = row in (2, 3) and f in (2, 3, 4)
    def eyes(x, y, dx=8, w=4, c='yellow'):
        for e in (0, dx):
            if hurt: p.line(x + e, y, x + e + w - 1, y + 2, 'ink'); p.line(x + e, y + 2, x + e + w - 1, y, 'ink')
            elif blink: p.line(x + e, y + 1, x + e + w - 1, y + 1, 'ink')
            else: p.rect(x + e, y, w, 3, c); p.rect(x + e + w - 2, y, 2, 3, 'ink'); p.line(x + e, y - 1, x + e + w - 1, y - 1 + (1 if e else -0), 'ink')
    if k == 'Brenda':   # a hyena who runs a pub: spotted, apron, beehive, tea towel
        y = b; x = lean
        p.poly([(12 + x, 44 + y), (6 + x, 36 + y), (9 + x, 34 + y), (17 + x, 40 + y)], 'wood')
        for a, s in ((20, step), (38, -step)): p.rect(a + s, 47, 8, 9, 'tan', 'skin', 'brown'); p.rect(a + s - 1, 54, 11, 3, 'brown')
        p.ell(32 + x, 40 + y, 18, 14, 'tan', 'skin', 'brown'); [p.ell(a + x, c + y, 2, 2, 'brown') for a, c in ((17, 36), (18, 43), (22, 31), (47, 42), (46, 36))]
        p.poly([(22 + x, 32 + y), (44 + x, 32 + y), (48 + x, 52 + y), (20 + x, 52 + y)], 'blood', 'rose', 'wine'); p.rect(28 + x, 42 + y, 10, 7, 'rose'); p.rect(30 + x, 40 + y, 2, 5, 'lemon')
        p.rect(44 + x, 36 + y - (6 if act else 0), 11, 5, 'tan', 'skin'); q = 54 + x; w = 34 + y - (10 if act else 0)
        if row == 3 and act: p.rect(q - 2, w - 8, 6, 14, 'amber', 'lemon', 'rust'); p.rect(q - 1, w - 13, 4, 5, 'cream'); p.poly([(q - 2, w - 13), (q + 1, w - 21), (q + 4, w - 13)], 'orange', 'yellow')
        else: p.poly([(q - 4, w), (q + 4, w), (q + 5, w + 13), (q - 2, w + 11)], 'cream', None, 'lilac'); p.line(q - 3, w + 4, q + 4, w + 4, 'blue')
        p.ell(18 + x, 15 + y, 5, 6, 'tan', None, 'brown'); p.ell(45 + x, 15 + y, 5, 6, 'tan', None, 'brown'); p.ell(18 + x, 15 + y, 2, 3, 'rose'); p.ell(45 + x, 15 + y, 2, 3, 'rose')
        p.ell(32 + x, 21 + y, 14, 11, 'tan', 'skin', 'brown'); p.ell(31 + x, 8 + y, 11, 8, 'orange', 'gold', 'rust'); p.arc(31 + x, 8 + y, 7, 5, 180, 360, 'rust'); p.arc(31 + x, 9 + y, 3, 3, 180, 360, 'rust')
        p.ell(38 + x, 26 + y, 11, 7, 'brown', 'tan', 'wood'); p.rect(45 + x, 21 + y, 5, 4, 'ink'); p.rect(33 + x, 28 + y, 14, 2 + (3 if act or row == 0 and f in (2, 3) else 0), 'wine'); [p.rect(34 + x + i * 3, 28 + y, 2, 2, 'cream') for i in range(5)]
        eyes(24 + x, 17 + y); p.rect(23 + x, 14 + y, 5, 2, 'mint'); p.rect(32 + x, 14 + y, 5, 2, 'mint'); p.dot(46 + x, 21 + y, 'cream'); p.dot(17 + x, 22 + y, 'gold'); p.dot(17 + x, 23 + y, 'gold')
    elif k == 'LyinBrian':   # a thin cheetah in a wig on an elastic
        y = b; x = lean
        p.line(12 + x, 42 + y, 5, 34 + y, 'sand', 3); p.rect(3, 31 + y, 4, 5, 'wood')
        for a, s in ((20, step), (26, -step), (38, step), (43, -step)): p.rect(a + s, 42, 4, 14, 'sand', 'lemon', 'dryd'); p.rect(a + s, 54, 6, 3, 'cream')
        p.ell(31 + x, 38 + y, 17, 8, 'sand', 'lemon', 'dryd'); p.ell(31 + x, 43 + y, 12, 3, 'cream'); [p.rect(a + x, c + y, 2, 2, 'wood') for a, c in ((18, 35), (22, 38), (26, 34), (30, 38), (35, 35), (20, 41), (38, 40))]
        p.ell(43 + x, 23 + y, 15, 15, 'rust', 'orange', 'brown'); [p.line(43 + x, 23 + y, 43 + x + 16 * math.cos(a / 5), 23 + y + 16 * math.sin(a / 5), 'orange' if a % 2 else 'rust', 2) for a in range(0, 32, 2)]
        p.ell(35 + x, 13 + y, 3, 3, 'sand'); p.ell(50 + x, 13 + y, 3, 3, 'sand'); p.ell(43 + x, 24 + y, 10, 9, 'sand', 'lemon', 'dryd'); p.ell(47 + x, 28 + y, 6, 4, 'cream'); p.rect(49 + x, 25 + y, 3, 2, 'ink'); p.rect(45 + x, 30 + y, 7, 1 + (3 if act else 0), 'wine')
        eyes(38 + x, 21 + y, 7, 4); p.line(38 + x, 25 + y, 38 + x, 30 + y, 'wood'); p.line(45 + x, 25 + y, 44 + x, 29 + y, 'wood'); p.line(32 + x, 22 + y, 36 + x, 31 + y, 'cream')
        if row == 3 and act: p.ell(43 + x, 4 + y, 10, 4, 'rust', 'orange', 'brown')
    elif k == 'Snaps':   # a crocodile in a dog collar with a collection plate
        y = b; x = lean
        p.poly([(18 + x, 52), (2, 56), (0, 50), (14 + x, 40 + y)], 'moss', 'green', 'pine')
        for a, s in ((18, step), (36, -step)): p.rect(a + s, 48, 9, 8, 'moss', 'green', 'pine'); p.rect(a + s - 1, 54, 12, 3, 'pine')
        p.poly([(15 + x, 53), (18 + x, 28 + y), (44 + x, 28 + y), (48 + x, 53)], 'plum', 'bruise', 'ink'); p.poly([(26 + x, 30 + y), (38 + x, 30 + y), (36 + x, 53), (28 + x, 53)], 'wine', 'blood')
        p.rect(24 + x, 27 + y, 16, 5, 'ink'); p.rect(30 + x, 28 + y, 5, 3, 'cream'); p.rect(31 + x, 38 + y, 3, 9, 'gold'); p.rect(28 + x, 40 + y, 9, 3, 'gold')
        h = -12 if act and row == 3 else 0; p.rect(43 + x, 36 + y + h, 10, 5, 'moss', 'green'); p.ell(56 + x, 37 + y + h, 7, 3, 'gold', 'lemon', 'amber'); p.dot(54 + x, 35 + y + h, 'cream'); p.dot(57 + x, 35 + y + h, 'mint')
        p.ell(26 + x, 18 + y, 13, 10, 'moss', 'green', 'pine'); o = 5 if act else 0
        p.poly([(30 + x, 22 + y + o), (56 + x, 24 + y + o), (54 + x, 28 + y + o), (28 + x, 28 + y + o)], 'green', None, 'moss'); 
        if o: p.poly([(32 + x, 21 + y), (55 + x, 21 + y), (55 + x, 24 + y + o), (32 + x, 23 + y + o)], 'wine')
        p.poly([(24 + x, 12 + y), (54 + x, 15 + y), (58 + x, 19 + y), (56 + x, 22 + y), (28 + x, 22 + y)], 'moss', 'green', 'pine'); [p.poly([(34 + x + i * 5, 22 + y), (36 + x + i * 5, 25 + y), (38 + x + i * 5, 22 + y)], 'cream') for i in range(5)]
        p.rect(53 + x, 14 + y, 3, 2, 'pine'); p.ell(22 + x, 9 + y, 5, 4, 'moss', 'green'); p.ell(32 + x, 10 + y, 5, 4, 'moss', 'green'); eyes(20 + x, 8 + y, 10, 4); [p.poly([(10 + x + i * 2, 24 + y + i * -6), (13 + x + i * 2, 18 + y - i * 6), (16 + x + i * 2, 24 + y - i * 6)], 'pine') for i in range(2)]
    elif k == 'IbizaDave':   # a sacred ibis two weeks into a season
        y = b; x = lean
        for a, s in ((27, step), (36, -step)): p.line(a, 46 + y, a + s, 55, 'ink', 2); p.line(a + s, 56, a + s + 5, 56, 'ink', 2)
        p.poly([(12 + x, 48 + y), (8, 36 + y), (22 + x, 34 + y)], 'plum', 'bruise'); p.ell(31 + x, 38 + y, 15, 11, 'cream', None, 'lilac'); p.poly([(20 + x, 30 + y), (44 + x, 30 + y), (46 + x, 46 + y), (18 + x, 47 + y)], 'pink', 'salmon', 'rose'); [p.ell(a + x, c + y, 2, 2, d) for a, c, d in ((24, 35, 'yellow'), (32, 40, 'mint'), (39, 34, 'yellow'), (26, 43, 'mint'), (40, 43, 'yellow'))]
        p.poly([(36 + x, 34 + y), (42 + x, 14 + y), (48 + x, 16 + y), (44 + x, 36 + y)], 'plum', 'bruise', 'ink'); p.ell(46 + x, 13 + y, 7, 6, 'plum', 'bruise', 'ink'); p.arc(48 + x, 26 + y, 12, 12, 270, 350, 'stone', 3); p.rect(41 + x, 10 + y, 13, 4, 'yellow'); p.rect(42 + x, 11 + y, 5, 3, 'ink'); p.rect(49 + x, 11 + y, 5, 3, 'ink'); p.poly([(38 + x, 9 + y), (46 + x, 3 + y), (53 + x, 7 + y)], 'mint', 'cream')
        h = -16 if act else 0; p.poly([(20 + x, 34 + y), (30 + x, 34 + y), (24 + x, 45 + y + h), (15 + x, 44 + y + h)], 'cream', None, 'lilac'); p.rect(13 + x, 36 + y + h, 8, 9, 'sky', 'cream'); p.rect(13 + x, 38 + y + h, 8, 6, 'lime'); p.line(18 + x, 37 + y + h, 22 + x, 31 + y + h, 'red')
        if hurt: p.line(43 + x, 11 + y, 46 + x, 13 + y, 'cream')
    elif k == 'MissStamp':   # a secretary bird, and the king's secretary
        y = b; x = lean; kick = act and row == 2
        p.line(27 + x, 40 + y, 26 - step, 55, 'salmon', 3); p.rect(24 - step, 54, 7, 3, 'peach')
        if kick: p.line(35 + x, 40 + y, 54, 42, 'salmon', 3); p.rect(52, 38, 4, 8, 'peach')
        else: p.line(35 + x, 40 + y, 36 + step, 55, 'salmon', 3); p.rect(34 + step, 54, 7, 3, 'peach')
        p.poly([(16 + x, 40 + y), (3, 46 + y), (4, 42 + y), (18 + x, 32 + y)], 'plum', 'bruise'); p.ell(29 + x, 34 + y, 13, 9, 'steel', 'lilac', 'slate'); p.poly([(20 + x, 36 + y), (42 + x, 36 + y), (40 + x, 46 + y), (22 + x, 46 + y)], 'ink', 'stone')
        p.poly([(36 + x, 32 + y), (39 + x, 16 + y), (47 + x, 16 + y), (43 + x, 34 + y)], 'steel', 'lilac', 'slate'); p.ell(43 + x, 13 + y, 7, 6, 'steel', 'lilac', 'slate'); [p.line(38 + x, 11 + y, 28 + x - i * 2, 4 + y + i * 4, 'ink', 2) for i in range(4)]
        p.ell(46 + x, 13 + y, 4, 3, 'orange'); p.poly([(49 + x, 12 + y), (57 + x, 16 + y), (50 + x, 17 + y)], 'gold', 'lemon'); p.arc(46 + x, 13 + y, 3, 3, 0, 360, 'ink'); p.dot(46 + x, 13 + y, 'ink'); p.line(39 + x, 12 + y, 43 + x, 13 + y, 'ink'); p.rect(37 + x, 25 + y, 7, 2, 'gold')
        h = -10 if act and row == 3 else 0; p.poly([(32 + x, 30 + y), (46 + x, 34 + y + h), (44 + x, 39 + y + h), (30 + x, 37 + y)], 'steel', 'lilac'); p.rect(45 + x, 28 + y + h, 4, 7, 'wood', 'plank'); p.rect(42 + x, 35 + y + h, 10, 4, 'blood', 'rose')
        if hurt: p.line(44 + x, 11 + y, 48 + x, 15 + y, 'red')
    elif k in ('Gerald', 'Lioness'):
        y = b; x = lean; g = k == 'Gerald'; m = ('sand', 'lemon', 'dryd')
        p.line(12 + x, 46 + y, 4, 34 + y, 'sand', 3); p.ell(4, 32 + y, 3, 4, 'rust' if not bald else 'sand')
        for a, s in ((16, step), (38, -step)) if g else ((18, step), (25, -step), (36, step), (42, -step)): p.rect(a + s, 46, 9 if g else 6, 10, *m); p.rect(a + s, 54, 12 if g else 8, 3, 'cream')
        if g: p.poly([(8 + x, 55), (16 + x, 28 + y), (44 + x, 28 + y), (52 + x, 55)], 'blood', 'rose', 'wine'); p.rect(9 + x, 51, 43, 4, 'cream'); [p.dot(12 + x + i * 6, 53, 'ink') for i in range(7)]; p.ell(32 + x, 42 + y, 15, 12, *m); p.ell(32 + x, 45 + y, 10, 8, 'cream')
        else: p.ell(29 + x, 40 + y, 17, 9, *m); p.rect(38 + x, 33 + y, 9, 3, 'gold')
        cx, cy = (33 + x, 21 + y) if g else (43 + x, 24 + y)
        if g and not bald: [p.ell(cx + 14 * math.cos(a), cy + 1 + 12 * math.sin(a), 6, 6, 'rust', 'orange', 'brown') for a in [i * math.pi / 6 for i in range(12)]]; p.ell(cx, cy, 14, 12, 'rust')
        p.ell(cx - 8, cy - 9, 4, 4, 'sand', None, 'dryd'); p.ell(cx + 7, cy - 9, 4, 4, 'sand', None, 'dryd'); p.ell(cx, cy, 11, 10, *m); p.ell(cx + 4, cy + 5, 7, 4, 'cream'); p.poly([(cx + 2, cy + 1), (cx + 8, cy + 1), (cx + 5, cy + 4)], 'brown'); p.rect(cx - 1, cy + 7, 10, 1 + (4 if act else 0), 'wine')
        if act: p.rect(cx, cy + 7, 2, 3, 'cream'); p.rect(cx + 6, cy + 7, 2, 3, 'cream')
        eyes(cx - 6, cy - 3, 8, 4, 'lime' if g else 'yellow')
        if g and not bald: p.poly([(cx - 9, cy - 9), (cx - 10, cy - 19), (cx - 5, cy - 14), (cx, cy - 20), (cx + 5, cy - 14), (cx + 10, cy - 19), (cx + 9, cy - 9)], 'gold', 'lemon', 'amber'); p.dot(cx, cy - 12, 'red'); p.dot(cx + 1, cy - 12, 'red')
        if g: h = -8 if act else 0; p.rect(47 + x, 36 + y + h, 8, 6, *m); p.line(54 + x, 26 + y + h, 54 + x, 52 + y + h, 'gold', 2); p.ell(54 + x, 25 + y + h, 3, 3, 'red', 'salmon')
        if g and bald: p.rect(cx - 8, cy - 11, 3, 1, 'rose'); p.rect(cx + 2, cy - 12, 3, 1, 'rose')
    p.outline(); im = p.im
    if row == 5 and f:
        big = Image.new('RGBA', (128, 128), (0, 0, 0, 0)); big.paste(im, (32, 32)); big = big.rotate([0, 12, 35, 65, 88, 88][f], Image.NEAREST); x0, _, x1, y1 = big.getbbox()
        x = round((x0 + x1) / 2) - 32; im = big.crop((x, y1 - 58, x + 64, y1 + 6))
    return im
def sprites():
    for k in ('Brenda', 'LyinBrian', 'Snaps', 'IbizaDave', 'Gerald', 'MissStamp', 'Lioness'):
        s = Image.new('RGBA', (384, 384), (0, 0, 0, 0))
        for r in range(6):
            for f in range(6): s.paste(beast(k, r, f), (f * 64, r * 64))
        save(s, 'sprites', k + '.png')
    s = Image.new('RGBA', (384, 384), (0, 0, 0, 0))
    for r in range(6):
        for f in range(6): s.paste(beast('Gerald', r, f, True), (f * 64, r * 64))
    save(s, 'sprites', 'GeraldBald.png')
    for k in ('Nigel', 'Malcolm'):
        s = Image.new('RGBA', (384, 384), (0, 0, 0, 0))
        for r in range(6):
            for f in range(6): s.paste(ally(k, r, f), (f * 64, r * 64))
        save(s, 'sprites', k + '.png')
def ally(k, row, f):
    p = P(64, 64); y = [0, 0, 1, 1, 0, 0][f]; blink = f == 4; act = row in (2, 3) and f in (2, 3, 4)
    if k == 'Nigel':   # a racing pigeon in goggles and a flying jacket that is not his
        for a in (26, 36): p.line(a, 48, a, 56, 'salmon', 2); p.rect(a - 2, 55, 7, 2, 'salmon')
        p.poly([(14, 46 + y), (4, 50 + y), (8, 40 + y), (18, 36 + y)], 'slate', 'steel'); p.ell(31, 38 + y, 16, 13, 'steel', 'lilac', 'slate'); p.poly([(16, 34 + y), (24, 26 + y), (44, 28 + y), (47, 44 + y), (18, 46 + y)], 'wood', 'plank', 'bark'); p.poly([(28, 26 + y), (42, 26 + y), (38, 36 + y), (32, 36 + y)], 'cream', None, 'lilac')
        h = -10 if act else 0; p.poly([(40, 32 + y), (52, 30 + y + h), (54, 36 + y + h), (42, 40 + y)], 'wood', 'plank'); p.ell(36, 17 + y, 11, 11, 'steel', 'lilac', 'slate'); p.poly([(28, 24 + y), (45, 24 + y), (42, 29 + y), (30, 29 + y)], 'mint', None, 'purple')
        p.ell(35, 9 + y, 11, 6, 'wood', 'plank', 'bark'); p.rect(26, 11 + y, 5, 10, 'wood'); p.ell(33, 9 + y, 4, 4, 'gold'); p.ell(43, 9 + y, 4, 4, 'gold'); p.ell(33, 9 + y, 2, 2, 'sky', 'cream'); p.ell(43, 9 + y, 2, 2, 'sky', 'cream')
        p.poly([(45, 16 + y), (54, 19 + y), (45, 22 + y)], 'amber', 'lemon'); p.ell(45, 15 + y, 2, 2, 'cream')
        for ex in (35, 42): p.rect(ex, 16 + y, 4, 1 if blink else 4, 'ink' if blink else 'orange'); None if blink else p.rect(ex + 2, 17 + y, 2, 2, 'ink')
        p.rect(20, 36 + y, 4, 3, 'gold'); p.rect(20, 39 + y, 2, 3, 'red')
    else:   # a honey badger with a coat, a stethoscope and no licence
        for a in (22, 36): p.rect(a, 48, 8, 8, 'plum', 'bruise'); p.rect(a - 1, 54, 11, 3, 'ink')
        p.ell(32, 39 + y, 17, 13, 'plum', 'bruise', 'ink'); p.poly([(16, 30 + y), (48, 30 + y), (52, 53), (13, 53)], 'cream', None, 'lilac'); p.poly([(28, 30 + y), (38, 30 + y), (36, 53), (30, 53)], 'plum'); [p.ell(a, c + y, r, r, 'blood') for a, c, r in ((21, 42, 3), (43, 46, 2), (18, 48, 1), (45, 36, 1))]
        p.arc(33, 32 + y, 7, 9, 0, 180, 'mint', 2); p.ell(33, 42 + y, 2, 2, 'steel'); h = -12 if act else 0; p.poly([(46, 32 + y), (54, 38 + y + h), (52, 42 + y + h), (44, 40 + y)], 'cream', None, 'lilac'); p.rect(52, 34 + y + h, 4, 9, 'lime', 'cream'); p.line(54, 28 + y + h, 54, 34 + y + h, 'steel'); p.line(52, 44 + y + h, 57, 44 + y + h, 'steel')
        p.ell(32, 19 + y, 14, 11, 'plum', 'bruise', 'ink'); p.poly([(18, 18 + y), (20, 8 + y), (32, 5 + y), (44, 8 + y), (46, 16 + y), (32, 13 + y)], 'cream', None, 'lilac'); p.ell(38, 25 + y, 9, 5, 'bruise', 'stone'); p.rect(43, 21 + y, 5, 3, 'ink'); p.rect(33, 28 + y, 12, 2 + (2 if act else 0), 'cream'); [p.line(35 + i * 3, 28 + y, 35 + i * 3, 30 + y, 'ink') for i in range(3)]
        for ex, w in ((25, 5), (35, 4)): p.rect(ex, 17 + y, w, 1 if blink else 4, 'ink' if blink else 'cream'); None if blink else p.rect(ex + 2, 18 + y, 2, 2, 'red')
        p.ell(27, 9 + y, 5, 4, 'steel', 'lilac'); p.ell(27, 9 + y, 2, 2, 'cream')
    return p.outline().im


# ---------------------------------------------------------------- backdrops: 400 x 400, drawn at half size and doubled so they sit at the same grain
def scape(name, fn, w=200, h=200):
    p = P(w, h, 'night'); fn(p, random.Random(name)); return p
def bands(p, y0, y1, cs):
    n = len(cs); h = (y1 - y0) / n
    for i, c in enumerate(cs):
        p.rect(0, y0 + i * h, p.w, h + 1, c)
        if i:
            for x in range(p.w):
                if (x * 7 + i * 3) % 4 < 2: p.dot(x, y0 + i * h - 1, c)
                if (x * 5 + i) % 7 == 0: p.dot(x, y0 + i * h - 3, c)
def grassline(p, r, y, h, cs, n=None):
    for _ in range(n or p.w): x = r.randrange(-2, p.w + 2); k = r.randrange(h // 2, h); p.line(x, y + r.randrange(0, 4), x + r.randrange(-2, 3), y - k, r.choice(cs))
def ground(p, r, y, c, cs, n=500): p.rect(0, y, p.w, p.h - y, c); [p.line(x, q, x + r.randrange(2, 8), q, r.choice(cs)) for x, q in ((r.randrange(-3, p.w), r.randrange(y, p.h)) for _ in range(n))]
SUN = ['wine', 'blood', 'rust', 'orange', 'gold', 'lemon']; DUSK = ['night', 'plum', 'bruise', 'wine', 'blood', 'rust', 'orange']
def acacia_sil(p, x, y, s, c='plum'):
    p.poly([(x - s * .06, y), (x - s * .05, y - s * .5), (x - s * .4, y - s * .85), (x, y - s * .6), (x + s * .4, y - s * .9), (x + s * .05, y - s * .45), (x + s * .08, y)], c)
    for dx, dy, rx in ((-.38, -.9, .35), (.38, -.95, .4), (0, -1.05, .5)): p.ell(x + dx * s, y + dy * s, rx * s, .11 * s, c)
def hut_pub(p, r, bare=False):
    p.rect(20, 62, 160, 70, 'wood', 'plank', 'bark'); [p.line(20, 62 + i * 8, 179, 62 + i * 8, 'bark') for i in range(9)]
    p.poly([(8, 66), (30, 34), (170, 34), (192, 66)], 'dry', 'sand', 'dryd'); [p.line(12 + i * 6, 66 + r.randrange(0, 6), 34 + i * 4.6, 36, r.choice(['dryd', 'sand', 'lemon'])) for i in range(30)]
def places():
    def longgrass(p, r):
        bands(p, 0, 90, SUN); p.ell(140, 66, 20, 20, 'lemon', 'cream'); [p.poly([(x, 92), (x + 26, 74), (x + 60, 92)], 'rust') for x in (-10, 40, 150)]; acacia_sil(p, 46, 100, 48); acacia_sil(p, 168, 96, 24)
        ground(p, r, 92, 'dryd', ['dry', 'wood']); 
        for i, y in enumerate((104, 120, 142, 170, 204)): grassline(p, r, y, 18 + i * 9, [['dryd', 'dry', 'wood'], ['dry', 'dryd', 'sand'], ['dry', 'sand', 'dryd'], ['sand', 'dry', 'lemon'], ['dryd', 'wood', 'dry']][i], 260)
        for x, y in ((70, 118), (118, 128), (30, 136)): p.rect(x, y, 3, 2, 'yellow'); p.rect(x + 7, y, 3, 2, 'yellow')
    def puddle(p, r):
        bands(p, 0, 80, ['sky', 'waterl', 'lilac', 'cream', 'lemon']); p.ell(50, 26, 13, 13, 'cream'); acacia_sil(p, 160, 86, 44, 'moss'); ground(p, r, 80, 'dune', ['duned', 'sand', 'lemon', 'dryd'], 600)
        for _ in range(60): x, y = r.randrange(0, 200), r.randrange(95, 200); p.line(x, y, x + r.randrange(-9, 9), y + r.randrange(3, 9), 'duned')
        p.ell(100, 128, 62, 20, 'duned'); p.ell(100, 128, 54, 16, 'water', 'waterl', 'waterd'); [p.line(x, y, x + 9, y, 'waterl') for x, y in ((70, 124), (110, 130), (88, 136), (122, 120))]; p.ell(78, 126, 7, 3, 'stone', 'fog'); p.rect(74, 122, 2, 2, 'stone'); p.rect(81, 122, 2, 2, 'stone')
        [p.poly([(x, 172), (x + 5, 158), (x + 12, 170)], 'cream', None, 'skin') for x in (22, 32, 42)]; p.ell(16, 168, 9, 7, 'cream', None, 'skin'); p.rect(12, 166, 3, 3, 'ink')
    def safari(p, r):
        bands(p, 0, 84, ['orange', 'gold', 'sand', 'lemon', 'cream']); acacia_sil(p, 26, 92, 40, 'wood'); ground(p, r, 84, 'earth', ['earthd', 'rust', 'tan'], 500); K = props(); 
        for n, x, y in (('savannah-tent', 118, 50), ('savannah-jeep', 34, 42), ('savannah-luggage', 100, 82), ('savannah-luggage-used', 14, 86), ('savannah-rock', 146, 90)): p.put(K[n], x, y)
        grassline(p, r, 200, 24, ['dry', 'dryd', 'sand'], 160); p.line(120, 150, 150, 146, 'cream'); p.rect(150, 143, 12, 7, 'steel', 'lilac'); p.ell(164, 146, 3, 3, 'ink')
    def pub(p, r):
        bands(p, 0, 70, DUSK); hut_pub(p, r); p.rect(48, 40, 104, 17, 'bark', None, 'ink'); [p.rect(56 + i * 11, 44, 7, 9, c) for i, c in enumerate(['gold', 'red', 'gold', 'mint', 'gold', 'red', 'gold', 'mint'])]
        [p.rect(34 + i * 12, 78, 5, 15, c, 'cream') for i, c in enumerate(['green', 'amber', 'mint', 'blood', 'amber', 'purple', 'green', 'amber', 'mint', 'rust', 'green'])]; p.rect(28, 93, 144, 3, 'plank'); [p.line(4 + i * 24, 58, 28 + i * 24, 58 + 5, 'ink') or p.ell(16 + i * 24, 64, 2, 2, ['gold', 'red', 'mint'][i % 3]) for i in range(8)]
        ground(p, r, 130, 'wood', ['bark', 'brown', 'plank'], 260); p.rect(20, 112, 160, 26, 'plank', 'tan', 'wood'); p.rect(16, 108, 168, 6, 'tan', 'skin'); [p.rect(x, 97, 6, 11, 'amber', 'cream') for x in (60, 72, 138)]; K = props(); p.put(K['savannah-stool'], 0, 62); p.put(K['savannah-barrel'], 128, 84); p.put(K['savannah-stool'], 60, 66)
    def backroom(p, r):
        p.rect(0, 0, 200, 130, 'bruise'); [p.line(0, i * 11, 200, i * 11, 'plum') for i in range(12)]; [p.line(x * 20 + (y % 2) * 10, y * 11, x * 20 + (y % 2) * 10, y * 11 + 11, 'plum') for y in range(12) for x in range(11)]
        ground(p, r, 130, 'bark', ['plum', 'wood'], 200); p.line(100, 0, 100, 30, 'ink'); p.poly([(84, 42), (92, 30), (108, 30), (116, 42)], 'green', 'lime'); p.poly([(86, 43), (114, 43), (150, 118), (50, 118)], '#5e4163')
        p.poly([(30, 122), (170, 122), (184, 150), (16, 150)], 'plank', 'tan', 'wood'); p.poly([(38, 125), (162, 125), (173, 145), (27, 145)], 'green', 'lime', 'moss'); p.rect(22, 150, 12, 30, 'wood'); p.rect(166, 150, 12, 30, 'wood'); p.poly([(60, 138), (68, 118), (96, 112), (130, 118), (142, 138)], 'cream', None, 'lilac'); [p.ell(x, y, 4, 3, 'blood') for x, y in ((90, 126), (112, 130), (100, 140), (150, 140))]
        p.rect(8, 60, 34, 46, 'steel', 'lilac', 'slate'); [p.rect(12 + i * 9, 66 + j * 13, 6, 9, ['lime', 'pink', 'amber'][(i + j) % 3], 'cream') for i in range(3) for j in range(3)]; [p.line(164 + i * 7, 60, 164 + i * 7, 86 + i * 3, 'steel', 2) for i in range(4)]
    def swamp(p, r):
        bands(p, 0, 90, ['deep', 'teal', 'mint', 'lime', 'lemon']); [p.poly([(x, 92), (x + 3, 30 + x % 17), (x + 7, 92)], 'pine') for x in range(4, 200, 23)]; ground(p, r, 90, 'teal', ['deep', 'mint', 'pine'], 420); p.ell(100, 150, 66, 20, 'khaki', 'lime', 'olive'); p.ell(30, 112, 26, 8, 'khaki', 'lime', 'olive')
        for x0, x1, y in ((0, 44, 160), (156, 200, 168), (0, 200, 206)): 
            for _ in range(90 if x1 < 200 or x0 else 120): x = r.randrange(x0, x1); h = r.randrange(20, 60); p.line(x, y, x + r.randrange(-3, 4), y - h, r.choice(['moss', 'green', 'pine'])); (r.random() < .3) and p.ell(x, y - h, 4, 3, 'khaki', 'lime')
    def temple(p, r):
        bands(p, 0, 100, ['orange', 'gold', 'sand', 'lemon']); [p.poly([(x, 104), (x + w / 2, 104 - w * .55), (x + w, 104)], 'dryd', 'dune', 'wood') for x, w in ((-20, 90), (120, 110))]; ground(p, r, 104, 'teal', ['deep', 'mint'], 420); K = props()
        for x, y in ((-4, 12), (28, 24), (76, 24), (108, 12)): p.put(K['nile-pillar'], x, y)
        p.poly([(56, 128), (144, 128), (160, 160), (40, 160)], 'sand', 'lemon', 'dryd'); p.put(K['nile-idol'], 52, 40); [p.rect(40 - i * 6, 160 + i * 8, 120 + i * 12, 8, 'dune', 'lemon', 'duned') for i in range(5)]
    def ferry(p, r):
        bands(p, 0, 74, ['sky', 'waterl', 'cream', 'lemon']); [p.ell(x, 78, 34, 15, 'moss', 'green', 'pine') for x in range(0, 220, 36)]; ground(p, r, 80, 'teal', ['deep', 'mint', 'waterl'], 520); p.poly([(0, 150), (40, 140), (0, 118)], 'brown'); 
        p.line(0, 100, 100, 122, 'wood', 2); p.line(100, 122, 200, 98, 'wood', 2); [p.rect(i * 10, 112 + 22 * math.sin(i / 20 * math.pi), 8, 6, 'plank', 'tan', 'wood') for i in range(20)]; [p.line(i * 10, 100 + 22 * math.sin(i / 20 * math.pi), i * 10, 114 + 22 * math.sin(i / 20 * math.pi), 'wood') for i in range(20)]
        for x, y in ((60, 160), (140, 172), (104, 150)): p.ell(x, y, 13, 3, 'moss', 'green'); p.rect(x + 6, y - 4, 3, 3, 'yellow'); p.rect(x + 11, y - 4, 3, 3, 'yellow')
    def church(p, r):
        p.rect(0, 0, 200, 120, 'plum'); [p.rect(x, 0, 14, 124, 'dryd', 'dune', 'wood') for x in (6, 44, 142, 180)]; 
        for x in (24, 160): p.poly([(x - 2, 90), (x - 2, 40), (x + 8, 24), (x + 18, 40), (x + 18, 90)], 'sky', 'cream'); [p.rect(x + a, b, 7, 11, c) for a, b, c in ((0, 44, 'red'), (9, 44, 'gold'), (0, 58, 'mint'), (9, 58, 'purple'), (0, 72, 'gold'), (9, 72, 'red'))]
        p.ell(100, 58, 34, 34, 'moss', 'green', 'pine'); p.ell(100, 64, 26, 22, 'wine'); [p.poly([(78 + i * 8, 44), (82 + i * 8, 54), (86 + i * 8, 44)], 'cream') for i in range(6)]; [p.poly([(78 + i * 8, 84), (82 + i * 8, 74), (86 + i * 8, 84)], 'cream') for i in range(6)]; p.rect(74, 26, 7, 5, 'yellow'); p.rect(120, 26, 7, 5, 'yellow')
        ground(p, r, 120, 'teal', ['deep', 'mint'], 300); p.poly([(76, 120), (124, 120), (160, 200), (40, 200)], 'sand', 'lemon', 'dryd'); K = props(); p.put(K['nile-pulpit'], 52, 44); [p.put(K['nile-pew'], x, y) for x, y in ((-14, 62), (-24, 92), (124, 62), (134, 92))]
    def gardens(p, r):
        bands(p, 0, 80, ['sky', 'waterl', 'cream']); p.rect(50, 34, 100, 50, 'dune', 'lemon', 'duned'); p.ell(100, 34, 22, 18, 'gold', 'lemon', 'amber'); [p.rect(60 + i * 18, 52, 8, 32, 'bruise') for i in range(5)]; ground(p, r, 84, 'green', ['moss', 'lime'], 520); p.poly([(88, 84), (112, 84), (150, 200), (50, 200)], 'gold', 'lemon', 'amber'); K = props()
        for i in range(4): p.put(K['kingdom-hedge'], -34 + i * -8, 16 + i * 26); p.put(K['kingdom-hedge'], 138 + i * 8, 16 + i * 26)
        [p.put(K['kingdom-statue'], x, y) for x, y in ((16, 6), (88, 6), (0, 62), (104, 62))]
    def tombs(p, r):
        p.rect(0, 0, 200, 200, 'wood'); [p.line(0, i * 13, 200, i * 13, 'bark') for i in range(10)]; ground(p, r, 126, 'dryd', ['wood', 'dry'], 300); p.poly([(70, 126), (70, 60), (100, 40), (130, 60), (130, 126)], 'ink'); K = props(); [p.put(K['kingdom-pillar'], x, 34) for x in (-24, 26, 78, 130)]; [p.put(K['kingdom-coffin'], x, y) for x, y in ((0, 66), (104, 66))]
        for x in (50, 150): p.rect(x - 2, 70, 4, 16, 'bark'); p.poly([(x - 6, 70), (x, 52), (x + 6, 70)], 'orange', 'yellow')
        for x in range(10, 200, 24): p.poly([(x, 30), (x + 4, 16), (x + 8, 30)], 'gold'); p.ell(x + 4, 14, 3, 3, 'mint')
    def treasury(p, r):
        p.rect(0, 0, 200, 110, 'rust'); [p.rect(x, 0, 16, 112, 'gold', 'lemon', 'amber') for x in (10, 60, 124, 174)]; ground(p, r, 108, 'gold', ['amber', 'lemon', 'orange'], 300); K = props(); [p.put(K['kingdom-coins'], x, y) for x, y in ((-10, 24), (50, 18), (110, 24), (-26, 60), (124, 62), (60, 86))]; p.put(K['kingdom-vase'], 20, 40); p.put(K['kingdom-statue'], 84, 30)
        for _ in range(50): x, y = r.randrange(200), r.randrange(200); p.dot(x, y, 'cream'); p.dot(x + 1, y, 'cream') if x < 198 else 0
    def throne(p, r, wreck=False):
        p.rect(0, 0, 200, 110, 'wine'); [p.rect(x, 0, 18, 112, 'dune', 'lemon', 'duned') for x in (4, 42, 140, 178)]; p.ell(100, 30, 26, 24, 'gold', 'lemon', 'amber'); p.poly([(76, 22), (80, -4), (94, 10)], 'gold'); p.poly([(106, 10), (120, -4), (124, 22)], 'gold'); p.rect(88, 26, 6, 6, 'ink'); p.rect(106, 26, 6, 6, 'ink'); p.poly([(97, 37), (103, 37), (100, 41)], 'blood')
        ground(p, r, 110, 'gold', ['amber', 'lemon', 'orange'], 220); p.poly([(84, 110), (116, 110), (150, 200), (50, 200)], 'blood', 'rose', 'wine'); p.rect(44, 74, 112, 40, 'dune', 'lemon', 'duned'); p.rect(50, 66, 100, 20, 'blood', 'rose', 'wine'); p.ell(72, 66, 16, 7, 'gold', 'lemon'); p.ell(128, 66, 16, 7, 'purple', 'lilac')
        if wreck:
            K = props(); p.put(K['kingdom-pillar-used'], -10, 50); p.put(K['kingdom-statue-used'], 110, 66); p.ell(160, 176, 20, 16, 'plum', 'bruise', 'ink'); p.rect(155, 156, 10, 8, 'plum', 'bruise'); [p.ell(150 + i * 5, 158 - i % 2 * 3, 5, 5, 'rust', 'orange', 'brown') for i in range(5)]; [p.line(60 + i * 9, 170 + i % 3 * 8, 66 + i * 9, 166 + i % 3 * 8, 'rust', 2) for i in range(9)]
            p.rect(18, 90, 10, 60, 'sand', 'lemon', 'dryd'); p.rect(10, 146, 26, 7, 'mint', 'cream'); p.rect(10, 86, 26, 7, 'mint', 'cream'); p.ell(23, 78, 5, 5, 'lime', 'cream')
    L = locals()
    for f, n in (('longgrass', 'long-grass'), ('puddle', 'last-puddle'), ('safari', 'broken-safari'), ('pub', 'brendas-pub'), ('backroom', 'brendas-back-room'), ('swamp', 'papyrus-swamp'), ('temple', 'drowned-temple'), ('ferry', 'ferry-crossing'), ('church', 'open-jaw'),
                 ('gardens', 'royal-gardens'), ('tombs', 'tombs'), ('treasury', 'treasury'), ('throne', 'throne-room')):
        p = scape(n, L[f]); save(p.im.convert('RGB').resize((400, 400), Image.NEAREST), 'art/places', n + '.png')
    save(scape('throne-wrecked', lambda p, r: throne(p, r, True)).im.convert('RGB').resize((400, 400), Image.NEAREST), 'art/places/throne-wrecked.png')
    # the route screens keep the forest terminal's metalwork; its picture and trees change
    base = Image.open(OUT('art/menus/forest-terminal.png')).convert('RGBA'); base = base
    for reg, n in (('savannah', 'long-grass'), ('nile', 'papyrus-swamp'), ('kingdom', 'royal-gardens')):
        t = base.copy(); q = P(218, 256); r = random.Random(reg)
        if reg == 'savannah': bands(q, 0, 60, DUSK); q.ell(108, 34, 18, 18, 'gold', 'lemon'); q.rect(0, 60, 218, 196, 'bark'); q.specks(r, 900, ['wood', 'plum', 'brown'], (0, 60, 218, 256)); acacia_sil(q, 40, 66, 34); acacia_sil(q, 178, 70, 44); sides = ['dryd', 'wood', 'dry']
        elif reg == 'nile': bands(q, 0, 60, ['night', 'navy', 'deep', 'teal']); q.ell(108, 30, 15, 15, 'cream'); q.rect(0, 60, 218, 196, 'pine'); q.specks(r, 900, ['deep', 'night', 'moss'], (0, 60, 218, 256)); [q.poly([(x, 62), (x + 26, 34), (x + 52, 62)], 'plum') for x in (10, 150)]; sides = ['moss', 'green', 'pine']
        else: bands(q, 0, 60, ['plum', 'wine', 'rust', 'amber']); q.rect(64, 26, 90, 36, 'wood', 'dryd'); q.ell(108, 26, 18, 14, 'amber', 'gold'); q.rect(0, 60, 218, 196, 'bark'); q.specks(r, 900, ['wood', 'plum', 'dryd'], (0, 60, 218, 256)); sides = ['dryd', 'moss', 'wood']
        pts = [(108 + 34 * math.sin(i / 7), 62 + i * 5) for i in range(40)]
        for i, (x, y) in enumerate(pts): q.ell(x, y, 3 + i * .28, 3, {'savannah': 'brown', 'nile': 'deep', 'kingdom': 'dryd'}[reg])
        for side in (0, 1):
            for _ in range(420): x = int(abs(r.gauss(0, 15))); x = x if side == 0 else 217 - x; y = r.randrange(80, 262); q.line(x, y, x + r.randrange(-3, 4), y - r.randrange(8, 26), r.choice(sides))
        m = q.im; t.paste(m, (3, 20)); fr = base.copy(); k = Image.new('L', base.size, 0); ImageDraw.Draw(k).rectangle([5, 21, 218, 273], fill=255); t2 = base.copy(); t2.paste(t, (0, 0), k); save(t2, f'art/menus/{reg}-terminal.png')


# ---------------------------------------------------------------- people who stand opposite Onyx at ? stops (160 px and a 64 px head), and Field Comms pictures
def people():
    def big(im, n):
        a = im.resize((im.width * 2, im.height * 2), Image.NEAREST); box = a.getbbox(); a = a.crop(box); s = Image.new('RGBA', (160, 160), (0, 0, 0, 0)); s.alpha_composite(a.crop((0, 0, min(160, a.width), min(160, a.height))), ((160 - min(160, a.width)) // 2, max(0, 158 - a.height))); save(s, 'art/encounters', n + '.png')
        h = im.crop((14, 0, 62, 48)).resize((64, 64), Image.NEAREST); save(h, 'art/encounters/icons', n + '.png')
    def body(c, l, d):
        p = P(80, 80); p.rect(28, 64, 9, 13, c, l, d); p.rect(46, 64, 9, 13, c, l, d); p.ell(41, 52, 19, 17, c, l, d); return p
    def face(p, y=24, eye='yellow', dx=8):
        for x in (34, 34 + dx): p.rect(x, y, 5, 4, eye); p.rect(x + 3, y + 1, 2, 3, 'ink'); p.line(x, y - 1, x + 4, y - 1, 'ink')
    o = {}
    p = body('fog', 'lilac', 'stone'); p.rect(26, 40, 32, 28, 'blue', 'steel', 'navy'); p.rect(38, 42, 7, 3, 'gold'); p.ell(41, 24, 16, 13, 'fog', 'lilac', 'stone'); p.ell(24, 14, 6, 7, 'fog', 'lilac'); p.ell(57, 14, 6, 7, 'fog', 'lilac'); p.ell(47, 30, 8, 5, 'cream'); p.rect(50, 26, 5, 4, 'ink'); p.rect(28, 6, 26, 6, 'navy', 'blue'); p.rect(26, 11, 32, 3, 'ink'); p.rect(38, 7, 6, 4, 'gold'); face(p); p.rect(60, 38, 14, 20, 'cream', None, 'lilac'); [p.line(62, 42 + i * 4, 71, 42 + i * 4, 'stone') for i in range(4)]; o['quarantine'] = p.outline().im
    p = body('tan', 'skin', 'brown'); p.poly([(24, 40), (58, 40), (60, 68), (22, 68)], 'ink', 'stone'); p.poly([(36, 40), (46, 40), (41, 56)], 'cream'); p.poly([(36, 42), (41, 45), (46, 42), (46, 48), (41, 45), (36, 48)], 'red'); p.ell(41, 26, 14, 13, 'tan', 'skin', 'brown'); p.ell(47, 31, 8, 6, 'skin'); p.rect(52, 28, 4, 3, 'ink'); p.rect(30, 12, 24, 5, 'green', 'lime'); p.rect(26, 16, 34, 3, 'moss'); face(p, 22); [p.poly([(60 + i * 5, 46 - i * 2), (68 + i * 5, 44 - i * 2), (69 + i * 5, 56 - i * 2), (61 + i * 5, 58 - i * 2)], 'cream', None, 'lilac') for i in range(2)]; p.rect(64, 48, 3, 3, 'red'); o['underground-casino'] = p.outline().im
    p = body('cream', None, 'lilac'); [p.line(24 + i * 6, 40, 27 + i * 6, 68, 'ink', 2) for i in range(6)]; p.poly([(26, 40), (56, 40), (60, 66), (22, 66)], 'yellow', None, 'amber'); p.rect(23, 52, 36, 4, 'lilac'); p.poly([(32, 34), (34, 12), (44, 8), (56, 26), (58, 34), (48, 38)], 'cream', None, 'lilac'); [p.line(34, 14 + i * 6, 44, 16 + i * 6, 'ink', 2) for i in range(4)]; p.ell(54, 32, 6, 5, 'stone'); p.poly([(32, 14), (28, 4), (38, 8)], 'cream'); face(p, 20, 'lemon', 9); p.line(70, 20, 70, 76, 'cream', 3); p.ell(70, 16, 9, 9, 'red', 'salmon', 'blood'); p.rect(65, 14, 11, 4, 'cream'); o['zebra-crossing'] = p.outline().im
    p = body('green', 'lime', 'moss'); p.ell(41, 26, 15, 12, 'green', 'lime', 'moss'); p.poly([(40, 24), (70, 28), (70, 34), (40, 36)], 'green', 'lime', 'moss'); [p.poly([(48 + i * 5, 34), (50 + i * 5, 38), (52 + i * 5, 34)], 'cream') for i in range(4)]; p.ell(34, 14, 6, 5, 'green', 'lime'); p.ell(46, 14, 6, 5, 'green', 'lime'); face(p, 13, 'cream', 11); p.poly([(20, 44), (60, 44), (54, 60), (26, 60)], 'pink', 'salmon', 'rose'); p.ell(41, 46, 8, 8, 'steel', 'lilac', 'slate'); p.poly([(48, 46), (54, 48), (48, 50)], 'amber'); p.rect(38, 43, 3, 3, 'orange'); p.rect(44, 43, 3, 3, 'orange'); o['paternity-dispute'] = p.outline().im
    p = body('wood', 'plank', 'bark'); p.poly([(22, 38), (60, 38), (66, 72), (18, 72)], 'dry', 'sand', 'dryd'); p.poly([(22, 40), (34, 42), (30, 70), (20, 70)], 'plum'); [p.rect(23, 46 + i * 8, 5, 5, c, 'cream') for i, c in enumerate(('lime', 'mint', 'pink'))]; p.ell(41, 26, 14, 12, 'wood', 'plank', 'bark'); p.ell(48, 31, 9, 5, 'plank', 'tan'); p.rect(54, 27, 4, 4, 'ink'); p.rect(26, 14, 32, 4, 'dryd'); p.rect(31, 6, 21, 9, 'dry', 'sand', 'dryd'); face(p, 22); p.rect(62, 44, 8, 13, 'lime', 'cream'); p.rect(64, 40, 4, 4, 'wood'); o['counterfeit-gm'] = p.outline().im
    p = P(80, 80); p.rect(12, 66, 60, 12, 'dune', 'lemon', 'duned'); p.ell(42, 56, 22, 12, 'peach', 'skin', 'tan'); p.rect(28, 58, 9, 10, 'peach', 'skin'); p.rect(46, 58, 9, 10, 'peach', 'skin'); p.poly([(26, 48), (28, 24), (56, 24), (58, 48)], 'blue', 'steel', 'navy'); [p.line(28, 28 + i * 5, 56, 28 + i * 5, 'gold') for i in range(4)]; p.ell(42, 32, 12, 13, 'peach', 'skin', 'tan'); p.poly([(28, 26), (24, 6), (38, 20)], 'peach', 'skin'); p.poly([(46, 20), (60, 6), (56, 26)], 'peach', 'skin'); face(p, 30, 'lime', 9); p.line(38, 40, 46, 40, 'brown'); p.line(34, 24, 38, 22, 'tan'); p.line(44, 22, 50, 24, 'tan'); o['riddle'] = p.outline().im
    p = body('sand', 'lemon', 'dryd'); p.poly([(24, 40), (58, 40), (60, 70), (22, 70)], 'purple', 'lilac', 'bruise'); p.poly([(37, 40), (45, 40), (43, 60), (39, 60)], 'yellow', 'cream'); p.ell(41, 25, 14, 13, 'sand', 'lemon', 'dryd'); p.ell(28, 12, 5, 6, 'sand'); p.ell(54, 12, 5, 6, 'sand'); p.ell(48, 31, 7, 5, 'cream'); p.rect(52, 27, 4, 3, 'ink'); p.rect(43, 33, 9, 3, 'cream'); face(p); p.poly([(60, 60), (68, 40), (78, 60)], 'gold', 'lemon', 'amber'); p.line(63, 53, 74, 53, 'orange'); p.line(66, 46, 71, 46, 'orange'); o['pyramid-scheme'] = p.outline().im
    p = P(80, 80); p.rect(20, 66, 10, 11, 'khaki', 'lime', 'olive'); p.rect(48, 66, 10, 11, 'khaki', 'lime', 'olive'); p.ell(38, 54, 25, 18, 'moss', 'green', 'pine'); [p.ell(x, y, 5, 5, 'khaki', 'lime') for x, y in ((24, 52), (38, 46), (50, 54), (36, 60))]; p.poly([(48, 48), (50, 26), (62, 26), (60, 52)], 'khaki', 'lime', 'olive'); p.ell(58, 22, 11, 10, 'khaki', 'lime', 'olive'); p.ell(50, 12, 13, 5, 'stone', 'ash'); face(p, 18, 'cream', 0); p.rect(56, 28, 11, 2, 'ink'); p.line(8, 14, 8, 72, 'wood', 2); p.rect(0, 8, 26, 16, 'cream', None, 'lilac'); [p.line(3, 12 + i * 4, 21, 12 + i * 4, 'red') for i in range(3)]; o['retirement-union'] = p.outline().im
    p = body('fog', 'lilac', 'stone'); p.poly([(28, 42), (54, 42), (56, 68), (26, 68)], 'cream', None, 'lilac'); p.ell(41, 26, 14, 12, 'lime', None, 'green'); p.ell(28, 12, 6, 6, 'lime', None, 'green'); p.ell(54, 12, 6, 6, 'lime', None, 'green'); p.ell(48, 31, 8, 5, 'yellow'); p.rect(54, 28, 3, 3, 'pink'); face(p, 22, 'cream'); p.poly([(44, 35), (52, 35), (50, 44), (46, 44)], 'pink'); p.ell(66, 52, 12, 4, 'gold', 'lemon', 'amber'); p.ell(66, 47, 7, 5, 'rust', 'peach'); p.line(64, 40, 62, 34, 'lime'); p.line(69, 40, 71, 34, 'lime'); o['food-taster'] = p.outline().im
    for n, im in o.items(): big(im, n)
    where = {'quarantine': 'broken-safari', 'underground-casino': 'brendas-back-room', 'zebra-crossing': 'last-puddle', 'paternity-dispute': 'papyrus-swamp', 'counterfeit-gm': 'ferry-crossing', 'riddle': 'drowned-temple', 'pyramid-scheme': 'tombs', 'retirement-union': 'royal-gardens', 'food-taster': 'treasury'}
    for n, w in where.items():
        b = Image.open(OUT('art/places', w + '.png')).convert('RGBA').resize((288, 288), Image.NEAREST).crop((0, 72, 288, 216)); b.alpha_composite(Image.new('RGBA', b.size, rgb('night')[:3] + (70,))); b.alpha_composite(o[n], (104, 62)); save(b.convert('RGB'), 'art/comms/pic', n + '.png')
    for k, n in (('Brenda', 'brenda'), ('LyinBrian', 'brian'), ('Snaps', 'snaps'), ('IbizaDave', 'dave'), ('Gerald', 'gerald'), ('MissStamp', 'stamp')): pass


def icons():
    """Thirty mutation icons, 32 px, on their own strip: art/menus/dispenser-africa.png, in the order of AFRICA.mut."""
    s = Image.new('RGBA', (256, 128), (0, 0, 0, 0))
    def laugh(p): p.ell(16, 16, 11, 11, 'yellow', 'cream', 'amber'); p.poly([(9, 17), (23, 17), (20, 25), (12, 25)], 'wine'); p.line(9, 11, 13, 13, 'ink', 2); p.line(23, 11, 19, 13, 'ink', 2); p.rect(6, 14, 2, 5, 'sky')
    def arse(p): p.ell(11, 17, 8, 9, 'red', 'salmon', 'blood'); p.ell(21, 17, 8, 9, 'red', 'salmon', 'blood'); p.line(16, 11, 16, 25, 'blood'); p.ell(26, 5, 3, 3, 'yellow')
    def stripes(p): p.rect(6, 5, 20, 22, 'cream', None, 'lilac'); [p.poly([(6, 7 + i * 6), (18, 9 + i * 6), (6, 10 + i * 6)], 'ink') for i in range(4)]; [p.poly([(25, 9 + i * 6), (14, 12 + i * 6), (25, 12 + i * 6)], 'ink') for i in range(3)]
    def stomach(p): p.poly([(10, 4), (15, 4), (16, 11), (26, 13), (27, 24), (18, 28), (8, 25), (7, 15)], 'salmon', 'cream', 'rose'); p.ell(18, 21, 6, 4, 'lime'); p.rect(15, 18, 7, 2, 'cream')
    def termites(p): p.poly([(5, 28), (10, 12), (16, 5), (21, 14), (27, 28)], 'rust', 'peach', 'brown'); [p.ell(x, y, 2, 1, 'cream') for x, y in ((12, 18), (18, 23), (16, 12), (23, 26))]
    def dust(p): [p.ell(x, y, r, r - 1, 'dune', 'lemon', 'duned') for x, y, r in ((10, 20, 6), (20, 21, 7), (15, 13, 6), (24, 12, 4))]
    def hump(p): p.ell(16, 20, 11, 12, 'dry', 'lemon', 'dryd'); p.rect(4, 24, 25, 5, 'dryd'); p.line(12, 14, 14, 11, 'cream', 2)
    def flush(p): p.poly([(16, 2), (25, 15), (22, 28), (10, 28), (6, 16), (11, 12)], 'orange', 'yellow', 'red'); p.poly([(16, 14), (20, 21), (17, 28), (13, 27), (12, 20)], 'lemon')
    def neck(p): p.rect(12, 9, 8, 20, 'sand', 'lemon', 'dryd'); [p.rect(13 + i % 2 * 4, 12 + i * 4, 3, 2, 'rust') for i in range(4)]; p.ell(18, 7, 8, 5, 'sand', 'lemon', 'dryd'); p.dot(20, 6, 'ink')
    def fur(p): p.poly([(5, 8), (12, 4), (20, 4), (27, 8), (24, 16), (26, 28), (6, 28), (8, 16)], 'rust', 'orange', 'brown'); p.rect(12, 5, 8, 5, 'cream'); p.poly([(20, 20), (28, 18), (28, 25), (21, 26)], 'lime', 'cream'); p.line(16, 11, 16, 27, 'brown')
    def tears(p): p.ell(16, 14, 11, 9, 'green', 'lime', 'moss'); p.rect(9, 9, 6, 5, 'cream'); p.rect(18, 9, 6, 5, 'cream'); p.rect(12, 11, 2, 3, 'ink'); p.rect(21, 11, 2, 3, 'ink'); [p.ell(x, y, 2, 3, 'sky', 'cream') for x, y in ((10, 21), (22, 20), (12, 28), (21, 27))]
    def leech(p): p.poly([(7, 5), (13, 5), (16, 10), (19, 5), (25, 5), (24, 28), (8, 28)], 'cream', None, 'lilac'); [p.ell(x, y, 2, 4, 'wine', 'rose') for x, y in ((11, 14), (20, 17), (13, 23), (22, 25))]
    def mouth(p): p.poly([(4, 13), (16, 3), (28, 13)], 'fog', 'lilac', 'stone'); p.poly([(4, 13), (28, 13), (27, 23), (5, 23)], 'rose', None, 'wine'); p.poly([(3, 22), (29, 22), (25, 29), (7, 29)], 'fog', 'lilac', 'stone'); [p.rect(x, y, 3, 5, 'cream') for x, y in ((6, 13), (23, 13), (9, 18), (20, 18))]
    def swampa(p): p.ell(11, 14, 7, 8, 'khaki', 'lime', 'olive'); p.ell(21, 14, 7, 8, 'khaki', 'lime', 'olive'); p.ell(16, 26, 12, 3, 'wood', 'plank'); [p.rect(x, 21, 2, 4, 'wood') for x in (11, 16, 21)]
    def horn(p): p.poly([(4, 13), (12, 13), (27, 4), (27, 27), (12, 19), (4, 19)], 'red', 'salmon', 'blood'); p.rect(8, 19, 5, 8, 'blood')
    def water(p): p.poly([(16, 2), (26, 17), (24, 26), (16, 30), (8, 26), (6, 17)], 'water', 'sky', 'waterd'); p.rect(11, 17, 3, 5, 'cream')
    def bapt(p): p.poly([(5, 14), (27, 14), (22, 23), (10, 23)], 'fog', 'lilac', 'stone'); p.rect(13, 23, 7, 6, 'fog', 'lilac'); p.rect(7, 13, 19, 2, 'sky'); p.rect(15, 2, 3, 10, 'gold'); p.rect(12, 5, 9, 3, 'gold')
    def eyes(p): p.ell(16, 23, 12, 7, 'moss', 'green', 'pine'); [(p.ell(x, 10, 6, 6, 'cream', None, 'lilac'), p.rect(x, 8, 3, 5, 'ink')) for x in (9, 22)]; p.rect(4, 26, 25, 3, 'teal')
    def lung(p): p.rect(15, 3, 3, 11, 'salmon'); p.ell(9, 19, 6, 9, 'salmon', 'cream', 'rose'); p.ell(23, 19, 6, 9, 'teal', 'mint', 'deep'); p.dot(24, 15, 'ink')
    def frogs(p): [(p.ell(x, y, 6, 5, 'green', 'lime', 'moss'), p.rect(x - 5, y - 6, 3, 3, 'yellow'), p.rect(x + 3, y - 6, 3, 3, 'yellow'), p.line(x - 3, y + 1, x + 3, y + 1, 'ink')) for x, y in ((16, 10), (9, 24), (23, 24))]
    def royal(p): p.poly([(16, 9), (24, 20), (22, 28), (10, 28), (8, 20)], 'purple', 'lilac', 'bruise'); p.poly([(7, 10), (6, 1), (11, 6), (16, 1), (21, 6), (26, 1), (25, 10)], 'gold', 'lemon', 'amber')
    def teeth(p): p.poly([(4, 8), (28, 8), (26, 25), (6, 25)], 'wine'); [p.rect(6 + i * 5, 8, 4, 6, 'gold', 'lemon') for i in range(4)]; [p.rect(6 + i * 5, 19, 4, 6, 'gold' if i != 2 else 'cream', 'lemon') for i in range(4)]
    def mummy(p): p.ell(16, 16, 10, 13, 'cream', None, 'skin'); [p.line(6, 7 + i * 5, 26, 9 + i * 5 - i % 2 * 4, 'tan') for i in range(5)]; p.rect(10, 13, 12, 5, 'ink'); p.rect(12, 14, 3, 2, 'yellow'); p.rect(18, 14, 3, 2, 'yellow')
    def curse(p): p.poly([(4, 16), (16, 8), (28, 16), (16, 24)], 'cream', None, 'lilac'); p.ell(16, 16, 5, 5, 'purple'); p.rect(15, 14, 3, 5, 'ink'); p.line(10, 24, 8, 30, 'purple', 2); p.line(20, 24, 26, 29, 'purple', 2)
    def foot(p): p.rect(8, 3, 16, 22, 'ash', 'lilac', 'stone'); p.ell(16, 25, 11, 5, 'ash', 'lilac', 'stone'); [p.ell(8 + i * 5, 27, 2, 2, 'cream') for i in range(4)]
    def scarab(p): p.ell(16, 18, 9, 10, 'teal', 'mint', 'deep'); p.line(16, 10, 16, 28, 'deep'); p.ell(16, 7, 5, 4, 'gold', 'lemon'); [(p.line(8, 13 + i * 6, 3, 11 + i * 7, 'ink', 2), p.line(24, 13 + i * 6, 29, 11 + i * 7, 'ink', 2)) for i in range(3)]
    def trunk(p): p.ell(16, 8, 11, 6, 'ash', 'lilac', 'stone'); p.arc(18, 16, 8, 11, 60, 200, 'ash', 6); p.ell(23, 25, 3, 3, 'ash', 'lilac'); p.dot(24, 25, 'rose')
    def seethru(p): p.arc(16, 16, 11, 12, 0, 360, 'sky', 2); p.rect(13, 10, 6, 12, 'cream'); [p.line(9, 11 + i * 4, 23, 11 + i * 4, 'cream', 2) for i in range(3)]
    def grand(p): p.rect(6, 6, 20, 24, 'gold', 'lemon', 'amber'); p.rect(9, 9, 14, 18, 'waterl', 'cream'); p.ell(16, 20, 4, 5, 'rust'); p.poly([(11, 15), (11, 10), (14, 12), (16, 9), (18, 12), (21, 10), (21, 15)], 'gold')
    def gout(p): p.poly([(9, 3), (18, 3), (18, 17), (28, 22), (27, 28), (9, 28)], 'skin', 'cream', 'tan'); p.ell(25, 23, 5, 5, 'red', 'salmon', 'blood'); p.line(26, 13, 24, 16, 'yellow', 2); p.line(30, 16, 28, 18, 'yellow', 2)
    for i, f in enumerate([laugh, arse, stripes, stomach, termites, dust, hump, flush, neck, fur, tears, leech, mouth, swampa, horn, water, bapt, eyes, lung, frogs, royal, teeth, mummy, curse, foot, scarab, trunk, seethru, grand, gout]):
        p = P(32, 32); f(p); s.paste(p.outline().im, (i % 8 * 32, i // 8 * 32))
    save(s, 'art/menus/dispenser-africa.png')


# ---------------------------------------------------------------- the campaign's map of Africa, 292 x 208
AF = [(14, 1), (20, 0), (30, 1), (37, 0), (39, 4), (45, 5), (50, 8), (56, 6), (64, 7), (70, 8), (75, 14), (79, 23), (84, 32), (89, 36), (99, 34), (97, 41), (90, 50), (82, 57), (79, 65), (81, 74), (79, 80), (71, 87), (70, 95), (63, 103), (55, 111), (47, 113), (44, 108), (40, 95), (37, 84), (39, 74), (37, 67), (31, 59), (32, 52), (28, 49), (20, 50), (11, 51), (4, 44), (-1, 36), (1, 29), (0, 24), (5, 14), (9, 9)]
def maps():
    W, H = 292, 208; p = P(W, H, '#15183a'); r = random.Random(4)
    for x in range(0, W, 26): p.line(x, 0, x, H, 'navy')
    for y in range(0, H, 26): p.line(0, y, W, y, 'navy')
    f = lambda x, y: (76 + x * 1.75, 3 + y * 1.75)
    def rough(pts, k=2):
        out = []
        for (a, b), (c, d) in zip(pts, pts[1:] + pts[:1]):
            for i in range(4): t = i / 4; out.append((a + (c - a) * t + (r.uniform(-k, k) if i else 0), b + (d - b) * t + (r.uniform(-k, k) if i else 0)))
        return out
    land = rough([f(*q) for q in AF]); mad = [f(*q) for q in ((97, 79), (102, 76), (103, 82), (98, 98), (93, 97), (93, 88))]; m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m); d.polygon(land, fill=255); d.polygon(mad, fill=255)
    for k, c in ((4, 'navy'), (2, 'blue')):
        g = m
        for _ in range(k): g = ImageChops.lighter(ImageChops.lighter(ImageChops.offset(g, 1, 0), ImageChops.offset(g, -1, 0)), ImageChops.lighter(ImageChops.offset(g, 0, 1), ImageChops.offset(g, 0, -1)))
        p.im.paste(rgb(c), (0, 0), g)
    q = P(W, H); px = m.load()
    for y in range(H):
        for x in range(W):
            if not px[x, y]: continue
            n = r.random(); v = y + r.randrange(-7, 8)
            c = r.choice(['dune', 'sand', 'sand', 'duned', 'lemon']) if v < 74 else r.choice(['dry', 'dry', 'khaki', 'dryd']) if v < 92 else r.choice(['moss', 'green', 'pine', 'moss']) if v < 132 and x < 200 + r.randrange(-9, 9) else r.choice(['dry', 'khaki', 'dryd', 'dry']) if v < 166 else r.choice(['duned', 'dryd', 'khaki', 'tan'])
            q.dot(x, y, c)
    for _ in range(70): x, y = r.randrange(90, 230), r.randrange(16, 66); (px[x, y] and px[min(W - 1, x + 6), y]) and q.line(x, y, x + 5, y, 'duned')
    for _ in range(90):
        x, y = r.randrange(120, 214), r.randrange(94, 136)
        if px[x, y] and px[min(W - 1, x + 4), y]: q.poly([(x - 3, y + 2), (x, y - 4), (x + 3, y + 2)], 'pine'); q.line(x - 1, y - 2, x - 2, y + 1, 'green')
    for x, y in ((214, 92), (208, 100), (216, 84), (206, 114), (196, 176), (188, 186)): q.poly([(x - 6, y + 4), (x, y - 6), (x + 7, y + 4)], 'stone', 'fog', 'bruise'); q.poly([(x - 2, y - 3), (x, y - 6), (x + 2, y - 3)], 'cream')
    nile = [f(*z) for z in ((69, 8), (70, 14), (73, 20), (71, 26), (74, 31), (72, 38), (73, 46), (74, 54), (75, 60))]
    for (a, b), (c, e) in zip(nile, nile[1:]): q.line(a, b, c, e, 'water', 3); q.line(a, b, c, e, 'waterl', 1)
    x, y = nile[-1]; q.ell(x, y + 3, 6, 5, 'water', 'waterl'); q.im.putalpha(m); p.im.alpha_composite(q.im)
    edge = ImageChops.subtract(m, ImageChops.offset(m, 1, 1)); p.im.paste(rgb('lemon'), (0, 0), edge); edge = ImageChops.subtract(m, ImageChops.offset(m, -1, -1)); p.im.paste(rgb('bark'), (0, 0), edge)
    for _ in range(40):
        x, y = r.randrange(2, W - 8), r.randrange(2, H - 2)
        if not px[x, y] and not px[x + 5, y]: p.line(x, y, x + 3, y, 'blue')
    save(p.im.convert('RGB'), 'art/campaign/map-africa.png'); Image.open(OUT('art/campaign/frame-europe.png')).save(OUT('art/campaign/frame-africa.png'))


# ---------------------------------------------------------------- the museum's gold busts
def busts():
    ramp = ['#3a1a14', '#6b2f16', '#a4541c', '#d9862a', '#ffb632', '#ffe07a', '#fff6cf']
    for n, k in ((3, 'Brenda'), (4, 'Snaps'), (5, 'Gerald')):
        b = beast(k, 0, 0).crop((0, 0, 64, 36)); b = b.crop(b.getbbox()); s = 156 / max(b.width, 1); s = min(s, 140 / b.height); s = 3 if s > 3 else 2; b = b.resize((b.width * s, b.height * s), Image.NEAREST); q = Image.new('RGBA', (171, 180), (0, 0, 0, 0)); g = b.load()
        for y in range(b.height):
            for x in range(b.width):
                R, G, B, a = g[x, y]
                if a: v = (R * .5 + G * .4 + B * .1) / 255; v = v + .06 * ((x + y) % 4 == 0); g[x, y] = rgb(ramp[max(0, min(6, int(v * 7)))])
        p = P(171, 180); p.ell(85, 168, 38, 8, ramp[2], ramp[4], ramp[1]); p.rect(52, 156, 67, 12, ramp[3], ramp[5], ramp[1]); p.ell(85, 156, 33, 6, ramp[4], ramp[5], ramp[2]); p.poly([(66, 154), (72, 134), (98, 134), (105, 154)], ramp[3], ramp[5], ramp[1]); p.outline(); q.alpha_composite(p.im); q.alpha_composite(b, ((171 - b.width) // 2, max(0, 142 - b.height))); save(q, 'art/museum/v2', f'gold{n}.png')


# ---------------------------------------------------------------- the garden: Nigel's station, Malcolm's ambulance, the bath mat
def garden():
    def iso(p, cx, by, w, d, h, left, right, top, dk):     # a box standing on the lawn: by = its nearest corner
        a, b, c, e = (cx, by), (cx - w, by - w / 2), (cx + d, by - d / 2), (cx + d - w, by - (w + d) / 2)
        up = lambda q: (q[0], q[1] - h)
        p.poly([a, b, up(b), up(a)], left, None, dk); p.poly([a, c, up(c), up(a)], right, None, dk); p.poly([up(a), up(b), up(e), up(c)], top, None, dk)
    # the loft: a pigeon loft on stilts, a runway with a painted line, a wheelie bin for first class and a windsock
    p = P(224, 224); r = random.Random(12)
    p.poly([(20, 176), (92, 212), (210, 153), (138, 117)], 'stone', 'fog', 'bruise'); p.specks(r, 260, ['bruise', 'fog'], (20, 118, 210, 212), [rgb('stone')])
    for i in range(6): x, y = 58 + i * 21, 190 - i * 10.5; p.poly([(x, y), (x + 10, y - 5), (x + 14, y - 3), (x + 4, y + 2)], 'cream')
    for x, y in ((38, 172), (74, 190), (110, 208 - 18), (182, 162), (150, 126)): p.rect(x, y - 3, 4, 4, 'amber'); p.dot(x + 1, y - 3, 'lemon')
    for x, y in ((74, 118), (112, 136), (150, 118)): p.rect(x, y - 24, 6, 32, 'wood', 'plank', 'bark')
    iso(p, 114, 118, 44, 42, 46, 'wood', 'plank', 'bark', 'bark')
    for i in range(1, 5): p.line(114 - i * 9, 118 - i * 4.5, 114 - i * 9, 73 - i * 4.5, 'bark'); p.line(114 + i * 9, 118 - i * 4.5, 114 + i * 9, 73 - i * 4.5, 'wood')
    for j in range(2):
        for i in range(3): x, y = 78 + i * 12, 78 + i * 6 + j * 16 - 2; p.ell(x, y, 4, 5, 'ink'); (i + j) % 3 == 1 and (p.ell(x, y + 1, 3, 3, 'fog'), p.dot(x + 1, y, 'orange'))
    p.poly([(114, 76), (64, 51), (92, 22), (114, 32)], 'blood', 'rose', 'wine'); p.poly([(114, 76), (162, 52), (134, 20), (114, 32)], 'rust', 'orange', 'wine')
    for i in range(1, 5): p.line(114 - i * 10, 76 - i * 5, 110 - i * 4, 34 - i * 2, 'wine'); p.line(114 + i * 10, 76 - i * 5, 116 + i * 4, 33 - i * 2, 'blood')
    p.rect(126, 84, 34, 14, 'cream', None, 'tan')
    for i, h in enumerate((8, 6, 8, 5, 8, 6)): p.rect(130 + i * 5, 87, 3, h, 'ruby' if 'ruby' in globals() else 'blood')
    p.rect(186, 92, 3, 60, 'steel', 'lilac', 'slate'); p.poly([(189, 92), (212, 97), (212, 104), (189, 108)], 'orange', 'amber', 'rust'); p.poly([(196, 94), (202, 95), (202, 106), (196, 107)], 'cream')
    p.rect(30, 150, 18, 22, 'green', 'lime', 'moss'); p.rect(27, 146, 24, 5, 'moss', 'green', 'pine'); p.ell(33, 174, 3, 3, 'ink'); p.rect(34, 157, 10, 6, 'cream')
    save(p.outline(), 'art/garden/station.png')
    # the surgery: a second-hand ambulance on bricks, a drip stand, a bucket nobody looks in
    p = P(224, 224); r = random.Random(13)
    for x, y in ((62, 176), (108, 198), (150, 180), (184, 162)): iso(p, x, y, 10, 10, 9, 'rust', 'blood', 'orange', 'wine')
    iso(p, 106, 190, 58, 62, 64, 'cream', 'skin', 'cream', 'tan')
    p.poly([(168, 159), (194, 146), (194, 116), (180, 100), (168, 106)], 'skin', 'cream', 'tan'); p.poly([(172, 124), (190, 115), (180, 104), (172, 108)], 'sky', 'cream', 'blue')
    p.poly([(48, 143), (106, 172), (106, 164), (48, 135)], 'red'); p.poly([(106, 172), (194, 128), (194, 120), (106, 164)], 'blood')
    p.poly([(56, 152), (76, 162), (76, 122), (56, 112)], 'fog', 'cream', 'lilac'); p.poly([(80, 164), (100, 174), (100, 134), (80, 124)], 'fog', 'cream', 'lilac')
    for x, y in ((66, 128), (90, 140)): p.poly([(x - 6, y - 5), (x + 6, y + 1), (x + 6, y + 9), (x - 6, y + 3)], 'navy', 'blue')
    x, y = 138, 138; p.poly([(x - 5, y - 13), (x + 5, y - 18), (x + 5, y + 10), (x - 5, y + 15)], 'red'); p.poly([(x - 15, y + 3), (x + 15, y - 12), (x + 15, y - 3), (x - 15, y + 12)], 'red')
    p.rect(104, 62, 14, 8, 'blue', 'sky', 'navy'); p.rect(121, 58, 14, 8, 'red', 'rose', 'blood'); p.specks(r, 90, ['rust', 'tan', 'orange'], (50, 140, 190, 188), [rgb('cream'), rgb('skin')])
    for x, y in ((140, 176), (180, 156)): p.ell(x, y, 9, 11, 'ink'); p.ell(x, y, 5, 6, 'stone', 'fog', 'bruise')
    p.rect(30, 110, 3, 74, 'steel', 'lilac', 'slate'); p.rect(22, 110, 18, 3, 'steel'); p.rect(20, 114, 10, 15, 'red', 'rose', 'blood'); p.line(25, 129, 34, 170, 'blood'); p.rect(22, 182, 19, 3, 'slate')
    p.poly([(62, 196), (80, 196), (77, 212), (65, 212)], 'steel', 'lilac', 'slate'); p.ell(71, 196, 9, 3, 'blood'); p.rect(70, 184, 4, 12, 'skin', 'cream', 'tan')
    save(p.outline(), 'art/garden/surgery.png')
    # Gerald's mane, a bath mat: added to Sid's two sheets as design 60
    def mat(s):
        p = P(s, s); r = random.Random(60); cx, cy = s / 2, s * .55; rx, ry = s * .42, s * .24
        for a in range(0, 360, 7): t = math.radians(a); k = 1 + .13 * (a // 7 % 2); p.poly([(cx + rx * k * math.cos(t), cy + ry * k * math.sin(t)), (cx + rx * .7 * math.cos(t - .14), cy + ry * .7 * math.sin(t - .14)), (cx + rx * .7 * math.cos(t + .14), cy + ry * .7 * math.sin(t + .14))], r.choice(['rust', 'orange', 'brown']))
        p.ell(cx, cy, rx * .86, ry * .86, 'orange', 'amber', 'rust'); p.ell(cx, cy, rx * .5, ry * .5, 'amber', 'lemon', 'orange')
        for _ in range(int(s * 1.3)): t, q = r.random() * 6.28, r.uniform(.45, .85); x, y = cx + rx * q * math.cos(t), cy + ry * q * math.sin(t); p.line(x, y, x + 3 * math.cos(t), y + 2 * math.sin(t), r.choice(['rust', 'amber', 'brown', 'lemon']))
        p.poly([(cx - 5, cy - 4), (cx - 5, cy - 9), (cx - 2, cy - 6), (cx + 2, cy - 6), (cx + 5, cy - 9), (cx + 5, cy - 4)], 'lemon', None, 'rust'); return p.outline()
    for f, c, s in (('lawn', 136, 111), ('catalogue', 84, 76)):
        im = Image.open(OUT('art/shed', f + '.png')).convert('RGBA'); w = Image.new('RGBA', (im.width, c * 7), (0, 0, 0, 0)); w.paste(im.crop((0, 0, im.width, c * 6)), (0, 0)); m = mat(s).im
        w.paste(m, (0, 0 + c * 6) if f == 'lawn' else ((c - s) // 2, c * 6 + (c - s) // 2)); w.save(OUT('art/shed', f + '.png'))


# ---------------------------------------------------------------- won-run pictures and Africa lit up on the world map
def wins():
    for n, f, y in (('savannah', 'last-puddle', 150), ('nile', 'ferry-crossing', 130), ('kingdom', 'royal-gardens', 130)):
        save(Image.open(OUT('art/places', f + '.png')).convert('RGB').crop((40, y, 360, y + 160)).resize((640, 320), Image.NEAREST), 'art/menus', n + '-win.png')
    im = Image.open(OUT('art/campaign/map-world.png')).convert('RGB'); m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m)
    for q in ([(130, 160), (170, 128), (230, 114), (302, 110), (305, 150), (375, 180), (450, 165), (488, 185), (484, 240), (520, 290), (545, 340), (612, 332), (602, 390), (525, 480), (525, 610), (480, 670), (474, 740), (444, 790), (412, 850), (330, 876), (288, 780), (260, 640), (270, 500), (240, 410), (130, 410), (75, 330), (88, 200)], [(590, 572), (605, 630), (540, 758), (515, 700), (535, 640)]): d.polygon([(100 + x / 8, 60 + y / 8) for x, y in q], fill=255)
    out = Image.new('RGBA', im.size, (0, 0, 0, 0)); a, b, o = im.load(), m.load(), out.load(); sea = {rgb(c)[:3] for c in ('ink', 'navy')} | {im.getpixel((100 + 60, 60 + 80)), im.getpixel((101, 119))}
    ramp = ['rust', 'orange', 'orange', 'amber', 'amber', 'lemon']
    for y in range(im.height):
        for x in range(im.width):
            if b[x, y] and a[x, y] not in sea: v = (a[x, y][0] * .3 + a[x, y][1] * .59 + a[x, y][2] * .11) / 256; o[x, y] = rgb(ramp[min(5, int(v * 7))])
    save(out, 'art/campaign/world-africa.png')


# ---------------------------------------------------------------- the three heirlooms, 64 px like the rest of the gear
def heirlooms():
    p = P(64, 64)
    p.ell(32, 33, 26, 25, 'rust', 'orange', 'brown')
    for i in range(18):
        t = i / 18 * 6.283; x, y = 32 + 24 * math.cos(t), 33 + 23 * math.sin(t)
        p.poly([(x - 4 * math.sin(t), y + 4 * math.cos(t)), (x + 4 * math.sin(t), y - 4 * math.cos(t)), (32 + 30 * math.cos(t + .12), 33 + 29 * math.sin(t + .12))], 'rust' if i % 2 else 'orange')
        p.line(32 + 14 * math.cos(t), 33 + 14 * math.sin(t), 32 + 22 * math.cos(t + .1), 33 + 21 * math.sin(t + .1), 'amber' if i % 2 else 'brown', 2)
    m = Image.new('L', p.im.size, 255); ImageDraw.Draw(m).ellipse([20, 21, 44, 47], fill=0); p.im.putalpha(ImageChops.multiply(p.im.getchannel('A'), m)); p.d = ImageDraw.Draw(p.im)
    for x in (12, 45): p.rect(x, 47, 8, 6, 'sky', 'cream', 'steel'); p.rect(x + 2, 49, 4, 2, 'steel')
    save(p.outline(), 'art/victory/mane.png')
    p = P(64, 64)
    p.ell(32, 34, 27, 19, 'pink', 'salmon', 'purple'); m = Image.new('L', p.im.size, 255); ImageDraw.Draw(m).ellipse([13, 19, 51, 41], fill=0)
    p.im.putalpha(ImageChops.multiply(p.im.getchannel('A'), m)); p.d = ImageDraw.Draw(p.im)
    p.rect(19, 38, 27, 17, 'gold', 'lemon', 'amber')
    for x, L in ((22, ((0, 0, 2, 5), (4, 0, 2, 5), (1, 5, 4, 2), (2, 7, 2, 2))), (31, ((0, 0, 2, 9),)), (36, ((0, 0, 2, 9), (2, 0, 3, 2), (4, 1, 2, 4), (2, 4, 3, 2)))):
        for a, b, w, h in L: p.rect(x + a, 42 + b, w, h, 'wine')
    for x, y in ((9, 40), (54, 40), (14, 47), (50, 47)): p.rect(x, y, 2, 2, 'lemon')
    save(p.outline(), 'art/victory/wristband.png')
    p = P(64, 64)
    p.ell(32, 12, 10, 9, 'red', 'salmon', 'blood'); p.rect(28, 19, 8, 13, 'red', 'salmon', 'blood'); p.poly([(20, 32), (44, 32), (50, 42), (14, 42)], 'plank', 'tan', 'wood')
    p.rect(12, 42, 40, 6, 'dusk', 'ash', 'plum'); p.rect(10, 52, 44, 8, 'cream', None, 'skin'); p.rect(14, 54, 36, 3, 'red'); [p.rect(x, 54, 2, 3, 'cream') for x in (20, 27, 35, 42)]
    save(p.outline(), 'art/victory/rubberstamp.png')


if __name__ == '__main__':
    want = sys.argv[1:] or ['kit', 'sprites', 'places', 'people', 'icons', 'maps', 'busts', 'garden', 'wins', 'heirlooms']
    for n in want: globals()[{'tiles': 'kit', 'props': 'kit'}.get(n, n)]()
