"""Puts Marley's Africa art kits (ChatGPT, 2026-12-25) into the game.

    python3 art-bible/africakits.py <kit 1 folder> <kit 2 folder> <kit 3 folder> <kit 4 folder>

The folders are the unpacked zips: 1 The Scorched Savannah, 2 Africa Shared, 3 The Crooked Nile, 4 The Golden Kingdom. Run africa.py
first if its stand-ins have to be made again: this script takes them out and puts the kit pictures in their place.
Run africafinish.py after it for the touch-ups from Marley's review.

Pictures are copied pixel for pixel. Only the 256px mutation icons are made smaller (nearest neighbour, to the 32px the game uses).
The animals are drawn from genes, so they are code, not pictures: africaparts.js holds the two part functions from the kits' cast.js.
"""
import json, os, re, shutil, sys
from PIL import Image

K1, K2, K3, K4 = (os.path.abspath(p) for p in sys.argv[1:5])
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
out = lambda *p: os.path.join(ROOT, *p)
load = lambda *p: Image.open(os.path.join(*p)).convert('RGBA')


def copy(kit, source, *target):
    shutil.copyfile(os.path.join(kit, source), out(*target))


def pack(name, pictures, width=1024):
    """pictures: {game name: (image, anchor)} -> one sheet and its entries"""
    entries, x, y, height, placed = {}, 0, 0, 0, []
    for key, (image, anchor) in sorted(pictures.items(), key=lambda kv: -kv[1][0].height):
        if x + image.width > width:
            x, y, height = 0, y + height, 0
        placed.append((image, x, y))
        entries[key] = [x, y, image.width, image.height, *anchor]
        x += image.width
        height = max(height, image.height)
    sheet = Image.new('RGBA', (width, y + height))
    for image, x, y in placed:
        sheet.paste(image, (x, y))
    sheet.save(out('sprites', 'iso', name + '.png'), optimize=True)
    return entries


# ---- ground and scenery
path = out('africakit.js')
text = open(path).read()
kit = json.loads(text[text.index('{'):text.rindex('}') + 1])
KEEP = re.compile(r'savannah-reeds\d|(savannah|nile|kingdom)-edge-|africa-|junk')   # what the kits do not have
assets = {k: v for k, v in kit['assets'].items() if v[0] < 2 and KEEP.match(k)}
sheets = ['africa-tiles', 'africa-scenery', 'savannah-kit', 'nile-kit', 'kingdom-kit']
for index, prefix, folder in ((2, 'savannah-', K1), (3, 'nile-', K3), (4, 'kingdom-', K4)):
    pictures = {}
    for key, item in json.load(open(os.path.join(folder, 'atlas.json'))).items():
        file = item['file']
        if not re.match(r'(tiles|scenery)/', file) or key.startswith('water-bank') or key == 'wind-arrow':
            continue
        pictures[prefix + key] = (load(folder, file), item['anchor'])
    entries = pack(sheets[index], pictures)
    assets.update({k: [index, *v] for k, v in entries.items()})
alias = lambda new, old: assets.__setitem__(new, assets[old])
for n in range(4):
    alias(f'nile-reeds{n}', 'nile-reeds')
    for other in ('nile', 'kingdom'):
        alias(f'{other}-burnt{n}', f'savannah-burnt{n}')
        for frame in range(4):
            alias(f'{other}-fire{n}-{frame}', f'savannah-fire{n}-{frame}')
alias('savannah-puddle-used', 'savannah-puddle-dry')
with open(path, 'w') as f:
    f.write("/* Africa's tiles and scenery, in the same sheet format as isokit.js. Marley's kits, put in by\n"
            '   art-bible/africakits.py; the board edges, tall grass and junk are by art-bible/africa.py. Written by those scripts. */\n')
    f.write('window.AFRICAKIT=' + json.dumps({'sheets': sheets, 'assets': assets}, separators=(',', ':')) + '\n')

# ---- maps
maps = []
for folder, names in ((K1, ['long-grass', 'last-puddle', 'broken-down-safari', 'brendas-watering-hole']),
                      (K3, ['papyrus-swamp', 'drowned-temple', 'ferry-crossing', 'church-of-the-open-jaw']),
                      (K4, ['royal-gardens', 'tombs', 'treasury', 'throne-room'])):
    for name in names:
        m = json.load(open(os.path.join(folder, 'maps', name + '.json')))
        one = {'title': m['title'], 'cells': [c[:2] for c in m['cells']],   # the game works the banks out itself, because water moves
               'props': m['props'] + [[f['key'], f['x'], f['y']] for f in m['features']]}
        if 'shrinkRings' in m:
            one['rings'] = m['shrinkRings']
        if 'floodFirst' in m:
            one['floods'] = [m['floodFirst'], m['floodSecond'], m['floodThird']]
        maps.append(one)
with open(out('africamaps.js'), 'w') as f:
    f.write("/* Africa's twelve maps from Marley's kits (2026-12-25), written by art-bible/africakits.py.\n"
            '   cells: 400 of [land f, water s or bridge b, tile] in y*20+x order. props: [picture, x, y], -1 is the back wall. */\n')
    f.write('window.AFRICAMAPS=[\n' + ',\n'.join(json.dumps(m, separators=(',', ':'), ensure_ascii=False) for m in maps) + ']\n')

# ---- the animals' parts
source = open(os.path.join(K3, 'cast.js')).read()
sav = source[source.index('function savPart('):source.index('function nilePart(')].strip()
nile = source[source.index('function nilePart('):].strip()
gold = open(os.path.join(K4, 'cast.js')).read()
gold = gold[gold.index('function goldPart('):].strip()
clip = lambda code, old, new: code.replace(old, new) if code.count(old) == 1 else sys.exit('kit code changed: ' + old)
# mixed-up animals can push a part over the edge of its 48px cell: cut it off there instead of failing
sav = clip(sav, 'throw Error(JSON.stringify({g,row,t,form,u,j,L}));', 'continue;')
nile, gold = (clip(code, 'throw Error(JSON.stringify({g,j,l,r,t,x,y}));', 'return;') for code in (nile, gold))
with open(out('africaparts.js'), 'w') as f:
    f.write("/* The body parts of Africa's eighteen animals, from the cast.js in Marley's kits (2026-12-25). Written by\n"
            '   art-bible/africakits.py. cast.js calls these: savPart for the first six animals in africacast.js, nilePart for the next six, goldPart for the last six. */\n'
            '(function(){\nlet coats\n' + sav + '\n' + nile + '\n' + gold + '\n'
            'window.AFPARTS={count:18,draw(g,j,l,row,t,colours){coats=colours;return j<6?savPart(g,j,l,row,t):j<12?nilePart(g,j-6,l,row,t):goldPart(g,j-12,l,row,t)}}\n})()\n')

# ---- characters
copy(K1, 'named/Brenda.png', 'sprites', 'Brenda.png')
copy(K1, 'named/LyinBrian.png', 'sprites', 'LyinBrian.png')
copy(K3, 'named/ReverendSnaps.png', 'sprites', 'Snaps.png')
copy(K3, 'named/IbizaDave.png', 'sprites', 'IbizaDave.png')
copy(K4, 'named/GeraldIV.png', 'sprites', 'Gerald.png')
copy(K4, 'named/MissStamp.png', 'sprites', 'MissStamp.png')
# Gerald in his bed: the kit's two rows (sitting, giving an order) spread over the six rows every character has
bed, sheet = load(K4, 'named/GeraldIV-bed.png'), Image.new('RGBA', (384, 384))
for row in range(6):
    order = row in (2, 3)
    sheet.paste(bed.crop((0, 64 * order, 384, 64 * order + 64)), (0, row * 64))
sheet.save(out('sprites', 'GeraldBed.png'), optimize=True)
for source, name in ((load(K2, 'allies/Nigel.png'), 'Nigel'), (load(K2, 'allies/DrMalcolm.png'), 'Malcolm'), (load(K4, 'extras/lioness.png'), 'Lioness')):   # 48px cells with feet at (24,43), moved into the 64px cells with feet at (32,56) that named characters use
    sheet = Image.new('RGBA', (384, 384))
    for n in range(36):
        x, y = n % 6, n // 6
        sheet.paste(source.crop((x * 48, y * 48, x * 48 + 48, y * 48 + 48)), (x * 64 + 8, y * 64 + 13))
    sheet.save(out('sprites', name + '.png'), optimize=True)
copy(K3, 'extras/small-frog.png', 'sprites', 'SmallFrog.png')
for kind in ('bird', 'frog', 'rat'):   # the kit has kneeling and hurt rows only: kneeling fills every other row
    strip, sheet = load(K3, f'extras/worshipper-{kind}.png'), Image.new('RGBA', (288, 288))
    for row in range(6):
        sheet.paste(strip.crop((0, 48 * (row > 3), 288, 48 * (row > 3) + 48)), (0, row * 48))
    sheet.save(out('sprites', f'Worshipper{kind.title()}.png'), optimize=True)
copy(K1, 'stampede/wildebeest.png', 'sprites', 'Wildebeest.png')
copy(K1, 'stampede/dust-cloud.png', 'sprites', 'Dust.png')

# Gerald after the pub's clippers: the kit has only his bald head, so it goes on the body of his ordinary sheet.
# He only stands about after that, so the standing row fills every row
king, bald = load(K4, 'named/GeraldIV.png'), load(K4, 'extras/gerald-bald.png')
bald = bald.crop((2, 8, 60, 58)).resize((29, 25), Image.NEAREST)
MANE = {(189, 81, 53), (120, 67, 68)}
sheet = Image.new('RGBA', (384, 384))
for n in range(36):
    x, y = n % 6 * 64, 0
    cell = king.crop((x, y, x + 64, y + 64))
    top = cell.crop((14, 0, 50, 64)).getbbox()[1]   # the tip of the crown follows his head
    px = cell.load()
    for v in range(64):
        for u in range(64):
            if u > 11 and v < top + 37 and px[u, v][3]:
                px[u, v] = (0, 0, 0, 0)
            elif u > 11 and px[u, v][:3] in MANE:
                px[u, v] = (238, 186, 98, 255) if u < 43 else (0, 0, 0, 0)
    # and the outline the mane leaves behind on its own
    ink = lambda u, v: px[u, v][3] and px[u, v][:3] == (48, 24, 50)
    loose = [(u, v) for v in range(1, 63) for u in range(12, 63) if v < top + 46 and ink(u, v)
             and not any(px[u + a, v + b][3] and not ink(u + a, v + b) for a, b in ((-1, 0), (1, 0), (0, -1), (0, 1)))]
    for u, v in loose:
        px[u, v] = (0, 0, 0, 0)
    cell.alpha_composite(bald, (17, top + 13))
    sheet.paste(cell, (x, n // 6 * 64))
sheet.save(out('sprites', 'GeraldBald.png'), optimize=True)

# ---- places, encounters
for kit_folder, names in ((K1, {'back-room': 'brendas-back-room', 'border-checkpoint': 0, 'brendas-watering-hole': 'brendas-pub', 'broken-down-safari': 'broken-safari',
                                'burrow-casino': 0, 'last-puddle': 0, 'long-grass': 0, 'pub-wrecked': 0, 'zebra-crossing': 0}),
                          (K2, {'british-bathroom': 0, 'garden-night': 'nigels-landing', 'palace-aftermath': 'throne-wrecked'}),
                          (K3, {'church-of-the-open-jaw': 'open-jaw', 'church-wrecked': 0, 'drowned-temple': 0, 'ferry-crossing': 0, 'jungle-courtroom': 0,
                                'market-jetty': 0, 'papyrus-swamp': 0, 'temple-door': 0}),
                          (K4, {'royal-gardens': 0, 'tombs': 0, 'treasury': 0, 'throne-room': 0, 'royal-dining-room': 0, 'pyramid-sales-office': 0, 'retirement-picket': 0})):
    for name, game in names.items():
        copy(kit_folder, f'backdrops/{name}.png', 'art', 'places', (game or name) + '.png')
for folder, names in ((K1, ['quarantine', 'underground-casino', 'zebra-crossing']), (K3, ['paternity-dispute', 'counterfeit-gm', 'riddle-of-the-sphynx']),
                      (K4, ['pyramid-scheme', 'retirement-union', 'food-taster'])):
    for name in names:
        game = 'riddle' if name.startswith('riddle') else name
        copy(folder, f'encounters/{name}.png', 'art', 'encounters', game + '.png')
        copy(folder, f'encounters/{name}-head.png', 'art', 'encounters', 'icons', game + '.png')
        copy(folder, f'encounters/{name}-choice.png', 'art', 'comms', 'pic', game + '.png')

# ---- icons, trophies, menus, garden
path = out('art', 'menus', 'dispenser-africa.png')
sheet = Image.open(path).convert('RGBA')
order = re.findall(r"mut\('(sv|nl|gk)_(\w+)'", open(out('africa.js')).read())
assert len(order) == 30, order
for n, (region, name) in enumerate(order):
    icon = load({'sv': K1, 'nl': K3, 'gk': K4}[region], 'mutations', name.replace('_', '-') + '.png').resize((32, 32), Image.NEAREST)
    sheet.paste(icon, (n % 8 * 32, n // 8 * 32))
sheet.save(path, optimize=True)
copy(K1, 'extras/clip-on-mane.png', 'art', 'victory', 'mane.png')
copy(K3, 'extras/vip-wristband.png', 'art', 'victory', 'wristband.png')
copy(K4, 'extras/rubber-stamp.png', 'art', 'victory', 'rubberstamp.png')
copy(K1, 'brenda-trophy.png', 'art', 'museum', 'v2', 'gold3.png')
copy(K3, 'snaps-trophy.png', 'art', 'museum', 'v2', 'gold4.png')
copy(K4, 'gerald-trophy.png', 'art', 'museum', 'v2', 'gold5.png')
copy(K1, 'route-screen.png', 'art', 'menus', 'savannah-terminal.png')
copy(K3, 'route-screen.png', 'art', 'menus', 'nile-terminal.png')
copy(K4, 'route-screen.png', 'art', 'menus', 'kingdom-terminal.png')
copy(K2, 'continent-map/map-africa.png', 'art', 'campaign', 'map-africa.png')
copy(K2, 'continent-map/frame-africa.png', 'art', 'campaign', 'frame-africa.png')
copy(K2, 'garden/nigels-transport-station.png', 'art', 'garden', 'station.png')
copy(K2, 'garden/malcolms-surgery.png', 'art', 'garden', 'surgery.png')
copy(K2, 'surgery.png', 'art', 'menus', 'surgery.png')
copy(K2, 'machine-piece-2.png', 'art', 'forest', 'machine-piece-2.png')
# the kits have no picture for a won run, so it is the wrecked pub, church and palace, twice their size
for folder, name, game in ((K1, 'pub-wrecked', 'savannah'), (K3, 'church-wrecked', 'nile'), (K2, 'palace-aftermath', 'kingdom')):
    load(folder, f'backdrops/{name}.png').convert('RGB').crop((40, 180, 360, 340)).resize((640, 320), Image.NEAREST).save(out('art', 'menus', game + '-win.png'), optimize=True)
arrow = load(K1, 'scenery/wind-arrow.png')
arrow.crop(arrow.getbbox()).save(out('art', 'hud', 'wind.png'))
# Gerald's mane is design 60 in Sid's garden list, the first in row 7 of both sheets
mat = load(K2, 'garden/bath-mat.png')
mat = mat.crop(mat.getbbox())
for file, cell, middle in (('lawn.png', 136, (55, 62)), ('catalogue.png', 84, (42, 42))):
    p = out('art', 'shed', file)
    sheet = Image.open(p).convert('RGBA')
    x, y = 0, 6 * cell
    sheet.paste((0, 0, 0, 0), (x, y, x + cell, y + cell))
    sheet.paste(mat, (x + middle[0] - mat.width // 2, y + middle[1] - mat.height // 2))
    sheet.save(p, optimize=True)

# ---- music
for folder, prefix, names in ((K1, 'savannah-', {'route': 'route', 'fight': 'battle', 'tough-fight': 'tough', 'boss': 'boss'}),
                              (K3, 'nile-', {'route': 'route', 'fight': 'battle', 'tough-fight': 'tough', 'boss': 'boss'}),
                              (K4, 'kingdom-', {'route': 'route', 'fight': 'battle', 'tough-fight': 'tough', 'boss': 'boss'}),
                              (K2, '', {'conquering-africa': 'africa'})):
    for name, game in names.items():
        copy(folder, f'music/{name}.mp3', 'music', prefix + game + '.mp3')
