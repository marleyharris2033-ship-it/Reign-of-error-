# Reign of Error

An unhinged tactics roguelite. A smug genius cat, the first sentient animal, sends a gene-spliced animal army out to conquer the world one biome at a time. He does not fight personally.

Two continents are playable. Europe is the Overgrown Suburbs, the Filthy Underground and the Black Forest; Africa is the Scorched Savannah, the Crooked Nile and the Golden Kingdom. Every run is eight stops on a forking route and ends with a boss.

## Play

It is a plain web page with no build step. Serve the folder and open `index.html`:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. It is laid out for a phone held upright, a phone on its side, and tablets both ways (`wide.js`, `wide.css`).

The title screen has **Start** and **Settings**. Start opens the save screen (three save slots, each with its own cat, den and bank), and a save opens the lab (home base): the garden where your animals live between runs, and four animated menus drawn from Marley's menu kit (`menus.js`, art in `art/menus/`): the War room to pick a squad, the Gate for the daily recruits (pick one of three, rated 1 to 3 stars), Records for every animal's file and class, and the Gene lab to pick parents and breed them. Animals can go on three runs, with a rising risk of turning feral, and then retire. A run is saved at every stop and can be picked up again.

## Files

- `index.html` contains the game rules, screens, combat and AI.
- `title.js` and `title.css` draw and lay out the animated lab menu.
- The home screen is the back garden: your animals wander in it and can be tapped to inspect them and change class; the back door leads to the war room and the gate to the daily strays. Onyx gives a short tip the first time each screen is opened, and a new save is offered the full training: six practice lessons, one of them a mock battle (a seventh, on the Ivory Tower, appears once it is unlocked), on a pretend save that never touches the real one. Both live in `tutorial.js` and can be replayed under "Training and tips" in the garden settings.
- **Sid's Garden Clearance** (the Sid's key on the garden console, `shed.js`) sells 60 garden decorations for banked £. Buy one once and place it as often as you like; 50 of them carry a small perk for breeding, runs or fights, with six perks on at a time and two per category. The lawn is 30 by 30 cells (`LAST` in `shed.js`, layout in `gardenkit.js`). Arrange garden in Settings moves buildings and decorations and paints paths. Art comes from `art-bible/shed.py`.
- **Africa** (`africa.js`): the second continent. Regions 3 to 5 (Scorched Savannah, Crooked Nile, Golden Kingdom): 18 animals and their moves, 30 mutations, elites, heirlooms, the Vandal class and what each piece of scenery does. The rules are in `index.html` under "Africa" (`afHit`, `afHurt`, `afRound`, `useAfrica`, `AF_TURN` for bosses and elites). The pictures and music are Marley's four kits, put in by `art-bible/africakits.py`: `africaparts.js` has the body parts of the eighteen animals (put together in `cast.js`), `africamaps.js` the twelve maps (`kitTerrain` in `index.html` says what each piece does) and `africakit.js` the ground and scenery. `art-bible/africa.py` drew the stand-ins they replaced; only board edges, tall grass and junk are left of it.
- Nigel's Smuggling Station (`stationScreen`, `nigelSwap`) and Dr. Malcolm's surgery (`surgeryScreen`, `OPS`) are in `index.html`. Nigel joins after Europe Conquered, Malcolm after Brenda.
- `cinematic.js`: the opening cinematic (script rewritten and approved by Marley 2026-12-27), shown when a new save is created and replayable from the lab. Tap to advance, hold to skip. Nine full-screen stills (`art-bible/opening-panels/`), dynamic score and a drawn title card with a jingle finale.
- `music/player.js` and `sfx/`: music for every screen, and the 22 fight sounds. The words that make a noise in a fight are listed in `SHOUT` in `index.html`.
- `cabinet.js`: the Elite Collection in Records and the first-win reveal. Pictures in `art/cabinet/` and `art/victory/`.
- `museum.js`: the Baron's museum. A boss's gold trophy takes five wins (`TROPHY_WINS`, `bossWins` in `index.html`); the 12 memorial plinths are for animals the player picks from the Rest Home or that die of old age (`immortalise`, `mount`). A new region needs a bust and lines in `museumScreen`. Art in `art/museum/v2/`, made by `art-bible/museum.py`.
- `faces.js`, `faces.css`: Onyx's 30 unlockable looks (`LOOKS`), the collection screen (Records, or tap his face in the garden) and the tap-through conversations (`SCENES`; add one there and call `talkScreen(name, after)`). The running totals behind the challenges are kept in `BANK.avatars.tally` (`count`, `faceFacts` in `index.html`). Pictures in `art/faces/`, made by `art-bible/faces.py`.
- Who talks where: every story scene, elite, `?` stop and first visit to a battlefield is one of those conversations. `story()` in `index.html` turns a list of `[who, words]` lines into a scene. The 63 places are `art/places/<name>.png` (an encounter's place has the encounter's id), made by `art-bible/places.py`; `garden`, `gene-lab`, `war-room`, `institute`, `museum`, `rest-home`, `trap`, `sids-van`, `sids-shed`, `rest-stop`, `kitchen`, `serum` and `cosmos` are ready but nobody talks there yet.
- Who is there at a `?` stop: `art/encounters/<event id>.png` stands opposite Onyx and `art/encounters/icons/<event id>.png` goes beside the name, both made by `art-bible/encounters.py`. Things rather than characters are listed in `EVENT_THINGS` in `index.html` and get no picture, because their background already shows them. A new stop with a character needs both pictures.
- `wide.js`, `wide.css`: layouts for iPads and sideways screens. An upright picture opens like a book: `Wide.spread(canvas,{w,h,cut})` shows its top half on the left and its bottom half on the right and passes taps back, so a new canvas screen needs one line with the row to cut at. Fights and the garden fill the screen instead, with their controls in one slim bar along the bottom (`resize()` sets the fight bar's sizes, `Wide.dock` the garden's).
- `cast.js`: the sprite generator. It draws any animal from nine genes (tail, hind legs, body, front legs, ears, head, eyes, coat, markings), so hybrids are drawn live.
- `sprites/Flock.png`, `sprites/Onyx.png`: sheets for the pigeon flock and Onyx.
- `sprites/BigGaz.png`, `sprites/DraineRooney.png`, `sprites/Shweinstein.png`: the three elites.
- `sprites/Suburbs.png`: the Suburbs tile atlas (32 px cells). Tile names and the three battlefield layouts per fight are embedded in `index.html`.

## What is in

- Squad of up to four, random names, sexes and quirks, a class chosen per animal (Brawler, Slinger, Stalker or Witch Doctor to start with; Tank, Necromancer and Vandal are met later).
- Grid fights with a shared Speed turn queue, terrain that burns and breaks, eating downed enemies.
- Special fights with another way to win, about one ordinary fight in three and marked on the route map: Bin Raid, Last Orders, Mark Your Territory, Hot Potato and Three-Way Scrap. They pay 25% more £ than an ordinary fight (`GOAL_PAY`, `GOALS` and "special fights" in `index.html`).
- Every route ends elite (stop 7) then boss (stop 8). Beating an elite for the first time gives one permanent heirloom and puts an ordinary species in the Stray Trap: Big Gaz (chain, bulldog), Draine Rooney (hair transplant, crocodile), Shweinstein (hat, wild boar). See `ELITES` and `HEIRLOOM` in `index.html`.
- Secret regional animals (red squirrel, fen raft spider, lynx) turn up in 5% of ordinary fights and 10% of tough and elite fights and join for good when beaten (`SECRET`).
- Body parts decide stats, moves and perks. The Suburbs alone have dog, cat, rat, pigeon, raccoon, goose, newt and fox; every region adds its own.
- Daily recruits: three random animals from species already met, pick one, hybrids very rare.
- A permanent mutation after each win. £ and Genetic Material bank between runs.

The opening uses `Onyxs-Overture.mp3` for nine timed cues. The score follows scene changes and lowers under speech. The finale uses `Onyx-Royal-Blunder.mp3`.
