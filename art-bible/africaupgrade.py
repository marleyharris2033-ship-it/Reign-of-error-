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
