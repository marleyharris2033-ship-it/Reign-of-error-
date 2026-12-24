# Reign of Error art bible

Dec 18, 2026 · Marley Harris · Live, editable version: https://claude.ai/artifact/6spVK2M9pszuRPGzZcQZQ6

Every picture in the game follows these rules, so sprites, maps, menus and cutscenes look like one game. The rules are read off the sprites already in the game; anything marked Proposed still needs Marley’s yes.

## The look

Chunky, hand-placed pixel art with thick dark plum outlines, flat two-to-three-tone shading, and a moody purple-tinted world where gold eyes and red capes pop. It should read like a cosy cartoon that is about to do something horrible.

- **Chunky, not detailed.** Big readable shapes over fine texture. If a detail is under 2 pixels, cut it.
- **One dark outline for everything.** Every character and prop sits inside a plum outline, so nothing melts into the background.
- **Shadows go purple, highlights go warm.** Shade toward plum and blue-grey, never toward black or grey; light toward cream and gold.
- **Eyes are the joke.** Huge, bulging, yellow with an orange ring. They carry the comedy, so they are always the brightest thing on an animal.
- **Scruffy, never cute-polished.** Starters look like they lost a fight with a bin. Onyx looks smug and expensive.

## Palette

The game uses one shared palette of 54 colours (52 plus two teals added on 2026-12-20). 35 come straight from the current character sprites; the other 17 are scenery colours for grass, serum, lab glow and night skies, approved by Marley on 18 Dec 2026. All 52 are locked. No art may use a colour outside this list.

| Ramp | Colours (dark to light) | Used for |
| --- | --- | --- |
| Ink | #120e21 #20142d #301832 #372943 #2a1838 | Outlines (#301832 is the main outline), deepest shadow, Onyx’s fur |
| Plum grey | #493055 #53435d #736985 #987289 | Shading on light fur, stone, metal |
| Blue grey | #565689 #969acc #a99bc0 #c2bbe2 #c8caeb | Pigeon, rat, concrete, cool highlights |
| Cream and skin | #784344 #af7557 #dcb39d #e3967e #fff3d8 | Light fur, human skin, paper, the brightest lights |
| Gold | #ee9b30 #ef843e #ffb632 #eeba62 #ffe593 #efe345 | Eyes, monocle, coins, fire, sunset |
| Crimson | #601938 #6e203e #a62a4f #c45169 #ea5058 #bd5135 | Onyx’s cape, blood, danger, enemy markers |
| Pink | #ad6086 #dc779d #ff999c | Noses, tongues, paw pads, rat ears and tails |
| Accents | #46c7ac #9658b9 | Pigeon neck sheen, magic or gene effects |
| Green | #173d33 #2b6b45 #4fa04a #9bd34e | Grass, hedges, the intelligence serum |
| Lab blue | #1d2447 #2c4f7a #5fd3e8 | Night sky, lab tanks, screens |
| Wood | #3d2433 #6b3f2f #9c6a43 | Fences, floorboards, the kennel, furniture |
| Violet | #3b1f5c #5a2e6e #6a3a9a #7d4596 #c48ce0 #f2d0f5 | Lab walls, cosmic scenes, sparkles, shadows outdoors |
| Teal | #064749 #0a9190 | Terminal glass and buttons on menu screens (added 2026-12-20 for the Combat Academy kit) |
| Item red and blue | #da2028 #900d29 #375bd2 #003c8c | Bright plastic and paint on gear icons (added 2026-12-20 for the equipment icons) |
| Ice blue and hot pink | #a9d6ff #6a9ff5 #e0246f | Onyx’s Diamond and Cyber looks only (added 2026-12-24) |
| Sewer court | #4a4a1c #7f8a2a #75486b #22b492 | Moss, stone and sewage behind the Big Keith chat scenes (added 2026-12-24) |

![The full palette, dark to light by ramp](palette.png)

The palette file (a PNG swatch sheet any art tool can load) is [palette.png](palette.png); [palette-1px.png](palette-1px.png) is the same list as a 1-pixel-per-colour strip for palette import.

## Pixel rules

These are the hard rules. Art that breaks one gets fixed before it goes in.

| Thing | Rule |
| --- | --- |
| Character sprite | 64 x 64 pixel cell, one map tile wide, so an animal never spills onto the next square (Marley’s pick, 18 Dec, to fit the isometric kit). Feet on row 56, facing right (the game flips for left). 6 animation rows: Idle, Move, Attack, Special, Hurt, Faint; 6 frames each. Human bosses use a 64 x 128 cell. The current 48 x 48 sprites get redrawn at the new size. |
| Animal size in the cell | Measured against the map props (crates, BBQs and fences 35 to 37 pixels tall; wheelie bins and gnomes 47): rat and pigeon 26 to 32 pixels tall, cat 34 to 38, dog 38 to 44 (about crate height), Onyx and bosses up to 56, human bosses about 90. |
| Map tiles | Isometric 64 x 32 pixel diamonds with 16 pixel side walls, from Marley’s Overgrown Suburbs kit. Props sit in 96 x 112 frames anchored at (48, 92); landmarks span 3 x 3 tiles. |
| Outline | 1 pixel, #301832 on the outside of every character and prop. Inside lines (between legs, under a cape) use the darkest shade of that part, not the outline colour. |
| Shading | 2 to 3 tones per material: base, shadow, one highlight. Light comes from the top left. |
| Edges | No anti-aliasing, no soft brushes, no blur, no gradients. Every pixel is a solid palette colour. |
| Dithering | None on characters. Allowed sparingly in big sky or cosmic backgrounds only. |
| Scaling | Always whole-number scaling (x2, x3, x4) with nearest-neighbour. Never stretch to fit. |
| Banned | Colours outside the palette, mixed pixel sizes in one scene, photo textures, semi-transparent pixels (except shadow and glow effects drawn by the game). |

## Characters

Every animal is built from the same five parts (head, ears, body, legs, tail) and shares the same eyes, so any part can swap onto any body.

**Eyes (all animals).** Two huge round eyes, each about a quarter of the head’s width: #ffb632 iris, #ee9b30 ring, #120e21 pupil, a 2 x 2 #ffe593 glint. They bulge past the head outline. Mood comes from the lids and pupils, not new eye shapes. The tall pigeon’s white eye is a deliberate exception.

**Heads.** Big: about 40 to 50 percent of the animal’s height. Mouths open wide and show pink (#ff999c) for jokes.

**Onyx (model sheet).**

- Fat, round, smug black cat. Fur #120e21 and #20142d, with #372943 rim light. He is wider than he is tall when sitting.
- Half-closed, bored yellow eyes; left eye behind a gold monocle (#ffb632 ring, #ffe593 glint) on a thin gold chain.
- Red cape (#a62a4f with #601938 shadow, #c45169 edge light), gold clasp at the neck.
- Pink nose and mouth, whiskers drawn as 1 pixel cream lines.
- He always sits on or near his cushion in the lab. He never appears on a battle map.
- As a kitten (cutscenes only): same colours, no cape or monocle, eyes fully open and huge.

**Starters.** Stray dog, alley cat, rat and pigeon look scruffy: uneven fur patches, a chipped ear or bent tail, eyes slightly mismatched in size. Current models: dog in cream with black or orange patches, cat in grey tabby, rat in blue-grey with pink ears and tail, pigeon in blue-grey with teal neck sheen.

**Hybrids.** Parts keep their own species’ colours unless genes repaint them. Hybrids are born that way, so joins are seamless: no stitches or scars where parts meet (Marley’s decision).

**Classes.** Class shows as a colour badge or trim, never as a new body: Brawler red, Slinger blue, Stalker purple, Quack green.

**Humans (bosses).** Same outline and palette, drawn about twice an animal’s height, with skin in #dcb39d and #af7557. Faces stay simple: dot eyes, big expressions.

## Places

Battles use a full isometric view on 20 x 20 maps, and the garden is a full scene four times its old size (Marley’s picks). Scenery must always sit behind the animals in brightness, so the squad reads at a glance.

- **Value rule.** Ground and walls use the mid and dark steps of their ramp; only characters, pickups and hazards use the brightest steps and gold.
- **Tiles.** Every tile has a lit top face and a darker side face (one ramp step down), with a 1 pixel dark edge where it drops. Props (bins, gnomes, fences) get the full outline like characters.
- **Overgrown Suburbs.** Green ramp grass, wood fences, blue-grey paving, crimson-and-cream houses. Golden-hour light.
- **Garden (home base).** Same kit as the Suburbs, plus the kennel in wood with a hand-painted sign. Onyx is visible in the house window.
- **Lab.** Violet walls, lab-blue glowing tanks, ink shadows, gold brass fittings. Always night.
- **Per-area lighting, backdrops and weather.** Proposed only; Marley has not picked these yet, so they stay out until decided.

## Cutscenes and illustrations

Cutscene panels are pixel art at the same pixel size as the game, just framed closer. Your nine opening-scene panels were converted to these rules (128 pixels wide, palette-locked, outlines forced), shown below and saved in [opening-panels/](opening-panels/) at true size.

- **Size.** 128 pixels wide, any height up to 128; shown at x3 on phones.
- **Framing.** Close-ups are encouraged; a character’s head can be bigger than in-game, but colours, outline and eyes must match their sprite.
- **Text.** No text baked into the art. Captions and speech are drawn by the game.
- **Effects.** Glows, sparkles and impact stars use palette colours as solid pixels; a soft game-drawn glow may sit on top.
- **Off-model check.** In the converted set, panel 7’s dog is a fluffy brown terrier, not the cream stray dog with patches, and Onyx is slimmer than his fat model. Fix these when the panels are touched up.

![The nine opening-scene panels, converted to game pixel art and shown at x3](opening-panels-grid.png)

![Onyx's in-game sprite beside the converted close-up panel, both at x3: same colours and outline](onyx-sprite-vs-panel.png)

## Interface and text

Menus are dark plum panels with a 1 pixel gold or cream border, so they match the outlines.

- **Panels.** Background #20142d, border #301832 outside and #eeba62 inside.
- **Font.** Press Start 2P for everything (Marley’s pick, option A below), drawn at 8 pixels or a multiple of 8 so it stays crisp. It is wide, so keep lines short. Free to use under the SIL Open Font License; the font file is in the repo at art-bible/fonts/. Body text in cream #fff3d8, headings in gold #ffb632.
- **Name tags.** Never smaller than 12 real screen pixels on a phone; cream text on a dark tag with a 1 pixel outline.
- **Currency icons.** £ in gold, Genetic Material in teal #46c7ac.
- **Danger.** Crimson #ea5058 only for damage, warnings and enemies.

![Four font options shown in a game menu panel at x3: A Press Start 2P, B Silkscreen, C Pixelify Sans, D Jersey 10](font-options.png)

## Making new art

Every new asset goes through the same five checks, whether it is drawn by hand, made in ChatGPT, or converted.

1. Draw or generate it at the right size (a 64 x 64 cell for a sprite, 64 x 32 isometric tiles, 128 wide for a panel). If an AI tool makes it big, shrink it with nearest-neighbour to the target size first.
2. Snap every pixel to the palette. The converter script [pixelize.py](pixelize.py) does this (`python3 pixelize.py in.png out.png 128`) and forces outlines.
3. Check the outline: 1 pixel #301832, all the way round, no gaps.
4. Check the eyes and colours against the model sheet for that character.
5. Look at it at x3 next to an existing sprite. If it looks smoother, more detailed or a different colour family, it is not done.

When asking an AI image tool for art, include: “chunky pixel art, 64x64 sprite, 1 pixel dark plum outline, flat 2-3 tone shading, no anti-aliasing, limited purple-tinted palette, huge round yellow eyes with orange ring”.

## Open questions for Marley

- [ ] None right now. Every question so far is answered.
