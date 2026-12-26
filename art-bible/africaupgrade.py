"""Puts Marley's Africa visual upgrade (ChatGPT, 2026-12-26) into the game.

    python3 art-bible/africaupgrade.py <unpacked upgrade folder>

Run it last, after africakits.py and africafinish.py: its sheets were drawn over theirs. It only copies pictures and the animals' part
code. The game code it needs (africa-art.js and its calls) is already in the repository.
"""
import json, os, re, shutil, sys
from PIL import Image

KIT = os.path.abspath(sys.argv[1])
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def copy(source, target=None):
    target = os.path.join(ROOT, target or source)
    os.makedirs(os.path.dirname(target), exist_ok=True)
    shutil.copyfile(os.path.join(KIT, source), target)


copy('africaparts.js')
for folder in ('sprites', 'sprites/iso', 'art/ambient', 'art/fx', 'art/hazards', 'art/regions', 'art/route'):
    for name in os.listdir(os.path.join(KIT, folder)):
        if name.endswith('.png'):
            copy(f'{folder}/{name}')
# only what stands round the outside of the boards is drawn from its own file, the rest is in the sheets
for name in sorted({p[0] for board in json.load(open(os.path.join(KIT, 'perimeter.json'))) for p in board}):
    copy(f'art/scenery/{name}.png')
for name in os.listdir(os.path.join(KIT, 'art/encounters')):
    if name.startswith('riddle-of'):   # the game calls it riddle
        continue
    if name.endswith('-head.png'):
        copy('art/encounters/' + name, 'art/encounters/icons/' + name.replace('-head', ''))
    else:
        copy('art/encounters/' + name)
for name in os.listdir(os.path.join(KIT, 'art/results')):
    if name == 'africa-win.png' or re.match(r'(savannah|nile|kingdom)-(win|loss)-stage', name):
        copy('art/results/' + name)

# the opened coffin and the broken urn came as "undefined-..." and were left out of the kit's sheet
text = open(os.path.join(ROOT, 'africakit.js')).read()
assets = json.loads(text[text.index('{'):text.rindex('}') + 1])['assets']
path = os.path.join(ROOT, 'sprites', 'iso', 'kingdom-kit.png')
sheet = Image.open(path).convert('RGBA')
for name in ('coffin', 'urn'):
    sheet.paste(Image.open(os.path.join(KIT, f'art/scenery/undefined-{name}-used.png')).convert('RGBA'), tuple(assets[f'kingdom-{name}-used'][1:3]))
sheet.save(path, optimize=True)

# The kit's scenery stops 4px below the middle of its tile whatever its size, so anything with a wide base hangs in the air. An
# isometric base reaches a quarter of its width past the middle: move each picture down until it does. (Marley, 2026-12-26: "most stuff
# looks like it's floating".) Worked out from the picture, so running it again changes nothing.
sheets = {n: Image.open(os.path.join(ROOT, 'sprites', 'iso', n + '.png')).convert('RGBA') for n in ('savannah-kit', 'nile-kit', 'kingdom-kit')}
kit = json.loads(text[text.index('{'):text.rindex('}') + 1])
drawn = {n[:-4] for n in os.listdir(os.path.join(KIT, 'art', 'scenery'))} | {f'nile-reeds{n}' for n in range(4)} | {'kingdom-coffin-used', 'kingdom-urn-used'}
for name, a in kit['assets'].items():
    if name not in drawn or a[3:5] != [96, 112]:
        continue
    picture = sheets[kit['sheets'][a[0]]].crop((a[1], a[2], a[1] + 96, a[2] + 112)).getchannel('A').point(lambda v: 255 if v > 99 else 0)
    bottom = picture.getbbox()[3]
    base = picture.crop((0, bottom - 12, 96, bottom)).getbbox()
    a[6] = bottom - max(4, min(16, round((base[2] - base[0]) / 4)))
open(os.path.join(ROOT, 'africakit.js'), 'w').write(text[:text.index('window.')] + 'window.AFRICAKIT=' + json.dumps(kit, separators=(',', ':')) + '\n')
