/* Africa, the second continent (plan approved by Marley 2026-12-25; "use your own reasoning and recommendations and implement them as you see fit", 10:20 the same day).
   Everything that is only data: animals, moves, mutations, elites, maps and dialogue. index.html spreads these into its own tables; the rules they
   need live there too, under "Africa". The Savannah's stats and moves are the plan's; the Nile's and the Kingdom's, and every wait between uses, are Claude's.
   Animals are in the same order as africacast.js, which draws them. Regions: 3 the Savannah, 4 the Nile, 5 the Golden Kingdom. */
(()=>{
const A=window.AFRICA={}
/* sp, name, wild name, group, size, health, attack, defence, move, speed, luck, body perk, class it leans to, front legs, hind legs, tail, ears, head, bite, predator, stray price, years lived */
const ANIMALS=[
 ['meerkat','Meerkat','Wild meerkat','Mammal',1,7,4,2,4,9,7,'spot','stalker','Digging mitts','Tiptoes','Prop tail','Tiny ears','Meerkat head','Nip',false,9,10],
 ['zebra','Zebra','Wild zebra','Mammal',3,13,6,3,5,8,4,'stripes','brawler','Striped forelegs','Striped hooves','Tufted tail','Mule ears','Zebra head','Bite',false,12,25],
 ['warthog','Warthog','Wild warthog','Mammal',3,13,6,4,4,6,3,'runup','vandal','Knobbly knees','Hog trotters','Aerial tail','Hairy ears','Warthog head','Tusk',false,12,9],
 ['vulture','Vulture','Wild vulture','Bird',2,10,5,3,4,5,6,'carrion','quack','Vulture wings','Scaly shins','Ragged tail','Bald patch','Vulture head','Peck',true,12,40],
 ['cheetah','Cheetah','Wild cheetah','Mammal',3,11,6,2,6,10,4,'hunter','stalker','Sprinter paws','Sprinter legs','Ringed rudder','Round ears','Cheetah head','Bite',true,14,12],
 ['molerat','Naked mole-rat','Wild naked mole-rat','Mammal',1,8,4,3,3,5,6,'unbothered','quack','Bare claws','Bare feet','Bare nub','Ear holes','Mole-rat head','Teeth',false,9,30],
 ['hippo','Hippo','Wild hippo','Mammal',3,17,7,5,2,3,2,'balance','brawler','Tree-trunk legs','Mud stumps','Muck spreader','Twirly ears','Hippo head','Chomp',false,14,45],
 ['flamingo','Flamingo','Wild flamingo','Bird',2,9,4,2,4,7,6,'wade','quack','Pink wings','Long pink legs','Pink bustle','Smooth crown','Flamingo head','Peck',false,10,40],
 ['monitor','Nile monitor','Wild Nile monitor','Reptile',2,12,5,4,4,7,4,'thief','slinger','Lizard claws','Lizard legs','Whip tail','No ears','Monitor head','Bite',true,12,15],
 ['bullfrog','African bullfrog','Wild bullfrog','Amphibian',2,11,6,3,3,4,4,'gulp','brawler','Stubby arms','Bullfrog haunches','No tail','Eardrums','Bullfrog head','Gob',true,10,35],
 ['ibis','Sacred ibis','Wild sacred ibis','Bird',2,9,4,2,4,8,6,'flock','quack','Ibis wings','Ibis legs','Black plumes','Bald crown','Ibis head','Prod',false,12,20],
 ['shoebill','Shoebill','Wild shoebill','Bird',3,13,7,3,3,4,5,'hunter','stalker','Great grey wings','Stilts','Grey fan','Quiff','Shoebill head','Clog',true,15,35],
 ['elephant','Elephant','Wild elephant','Mammal',3,19,7,5,3,3,4,'quake','bouncer','Pillar legs','Pillar stumps','Fly swat','Map-sized ears','Elephant head','Trunk',false,15,65],
 ['rhino','Rhino','Wild rhino','Mammal',3,17,7,6,4,4,2,'bulldoze','brawler','Armoured legs','Armoured stumps','Short whip','Tube ears','Rhino head','Horn',false,15,45],
 ['baboon','Baboon','Wild baboon','Mammal',2,12,6,3,4,7,6,'handy','vandal','Grabby hands','Bow legs','Hooked tail','Baboon ears','Baboon head','Bite',true,12,30],
 ['chameleon','Chameleon','Wild chameleon','Reptile',1,8,5,2,3,5,7,'still','slinger','Mitten feet','Pincer feet','Curly tail','Casque','Chameleon head','Lick',false,10,6],
 ['secretary','Secretary bird','Wild secretary bird','Bird',3,12,7,3,5,7,4,'balance','stalker','Office wings','Stamping legs','Long quills','Pen crest','Secretary bird head','Stab',true,14,15],
 ['okapi','Okapi','Wild okapi','Mammal',3,14,6,3,5,8,7,'slippery','stalker','Stripy socks','Stripy backside','Plain tail','Velvet ears','Okapi head','Nibble',false,15,25]]
const MOVES={meerkat:['everybodydown','scorpionlunch','gossip'],zebra:['bothbarrels','migraine','barcode'],warthog:['reverseparking','tuskup','onitsknees'],vulture:['projectilelunch','circling','droppedbone'],
 cheetah:['sprint','tripup','catchbreath'],molerat:['thumbteeth','digunder','feelsnothing'],hippo:['openwide','muckspreader','bellyflop'],flamingo:['oneleg','strut','prawncocktail'],
 monitor:['forktongue','eggthief','tailwhip'],bullfrog:['gulpdown','leapfrog','badparent'],ibis:['binchicken','freeshots','longbeak'],shoebill:['stare','fallonlunch','clatter'],
 elephant:['trunkslap','hose','neverforgets'],rhino:['rhinocharge','thickskin','shortsighted'],baboon:['mooning','poothrow','nitpick'],chameleon:['tonguesnipe','blendin','swiveleye'],
 secretary:['stampdown','paperwork','highkick'],okapi:['lickear','hindkick','doesnotexist']}
const SWIMS=['hippo','monitor','bullfrog'],FLIES=['vulture','ibis'],BASE=window.AFCAST?AFCAST.base:[23,22,22,23,23,22,21,35,22]
A.names=ANIMALS.map(a=>a[0])
A.body=ANIMALS.map(a=>({sp:a[0],n:a[1],wild:a[2],g:a[3],size:a[4],hp:a[5],def:a[7],perk:a[11],aff:a[12]}))
A.arm=ANIMALS.map(a=>({n:a[13],atk:a[6],...(FLIES.includes(a[0])?{perk:'fly'}:{})}))
A.leg=ANIMALS.map(a=>({n:a[14],mov:a[8],spd:a[9],...(SWIMS.includes(a[0])?{perk:'swim'}:{})}))
A.tail=ANIMALS.map(a=>({n:a[15]}))
A.ear=ANIMALS.map(a=>({n:a[16],luck:a[10]}))
A.head=ANIMALS.map(a=>({n:a[17],move:MOVES[a[0]][0],bite:a[18],...(a[19]?{pred:true}:{})}))
A.pool=ANIMALS.map(a=>MOVES[a[0]])
A.genes=Object.fromEntries(ANIMALS.map((a,j)=>[a[0],[BASE.map(b=>b+j)]]))
A.cost=Object.fromEntries(ANIMALS.map(a=>[a[0],a[20]]))
A.years=Object.fromEntries(ANIMALS.map(a=>[a[0],a[21]]))
A.group=Object.fromEntries(ANIMALS.map(a=>[a[0],a[3].toLowerCase()]))
A.cry={vulture:'bird',flamingo:'bird',ibis:'bird',shoebill:'bird',secretary:'bird',monitor:'lizard',chameleon:'lizard',snaps:'lizard',bullfrog:'frog',cheetah:'cat',gerald:'cat',brian:'cat',lioness:'cat',meerkat:'rat',molerat:'rat',dave:'bird',stamp:'bird'}
A.perks={spot:'Lookout: enemies within 3 tiles of it cannot hide',stripes:'Stripes: attacks from 3 tiles or more miss half the time',runup:'Run-up: +2 damage after moving 3 tiles or more in its turn',
 carrion:'Carrion: can eat a body from 2 tiles away',wade:'Wader: stands in deep water without being hurt',thief:'Thief: its first hit each fight steals a snack, which heals it 4',
 gulp:'Big mouth: a tiny enemy it hits is swallowed and misses its next turn. Once a fight',quake:'Heavy: its basic attack also does 1 to everything else next to the target',
 bulldoze:'Bulldozer: walks straight through fences, crates, hedges and anything else flimsy, and wrecks it',handy:'Thumbs: can use scenery from 2 tiles away',still:'Camouflage: cannot be targeted from range after a turn spent standing still'}
/* ---- moves ---- [name, wait, words, what it does]. The effects are the ones SPX already has, plus the few explained in index.html. */
const n1=f=>(n,t)=>f(n,t)
const M={
 everybodydown:['Everybody Down',3,'It and allies within 3 tiles duck. Half the attacks on them miss until its next turn.',{tg:'self',allies:3,allySt:{duck:1},selfSt:{duck:2},allyTxt:'ducks',txt:'GET DOWN',log:n=>`${n} shouts. Everybody hits the floor.`}],
 scorpionlunch:['Scorpion Lunch',2,'Full damage to an enemy next to it, and poison for 2 turns.',{tg:'adj',mult:1,st:{poison:2},txt:'SCORPION',log:(n,t)=>`${n} has just eaten a scorpion. ${t} gets the rest.`}],
 gossip:['Neighbourhood Gossip',3,'Points at an enemy within 4 tiles. The next hit on it is always critical.',{tg:'rng',r:4,nodmg:1,st:{gossip:2},col:'#ffb632',txt:'HAVE YOU HEARD',log:(n,t)=>`${n} tells everyone about ${t}. Everyone knows where to aim.`}],
 bothbarrels:['Both Barrels',2,'Kicks an enemy next to it twice, for 60% damage each time.',{tg:'adj',mult:.6,twice:1,txt:'KICK',log:(n,t)=>`${n} gives ${t} both barrels.`}],
 migraine:['Migraine',3,'Runs on the spot until the stripes blur. Enemies within 2 tiles aim worse for 2 turns.',{tg:'self',area:2,st:{splat:2},txt:'MIGRAINE',log:n=>`${n} is very hard to look at.`}],
 barcode:['Barcode',2,'Three-quarters damage to an enemy next to it. If that finishes it off, it scans for £5.',{tg:'adj',mult:.75,scan:5,txt:'BEEP',log:(n,t)=>`${n} scans ${t}. Unexpected item in the bagging area.`}],
 reverseparking:['Reverse Parking',3,'Backs into a hole. +4 Defence until its next turn, and anything that hits it takes 1, but it cannot move next turn.',{tg:'self',brace:1,rootSelf:1,txt:'BEEP BEEP',log:n=>`${n} reverses into a hole, arse first.`}],
 tuskup:['Tusk Up',3,'Full damage to an enemy next to it, which is thrown 2 tiles.',{tg:'adj',mult:1,push:2,txt:'TUSK UP',log:(n,t)=>`${n} puts ${t} in the air.`}],
 onitsknees:['On Its Knees',2,'Kneels and eats the grass it is standing on. Heals 4 and clears the tile.',{tg:'self',onGrass:1,heal:4,txt:'MUNCH',log:n=>`${n} gets on its knees and eats the lawn.`}],
 projectilelunch:['Projectile Lunch',2,'Throws up on an enemy up to 3 tiles away. 2 damage, and it stinks for 2 turns (-2 Attack).',{tg:'rng',r:3,flat:2,ranged:1,st:{stink:2},col:'#9bd34e',txt:'BLEURGH',log:(n,t)=>`${n} shares its lunch with ${t}. At speed.`}],
 circling:['Circling',2,'Marks an enemy below half health within 5 tiles. The next hit on it does 3 extra.',{tg:'rng',r:5,weak:1,nodmg:1,st:{mark:1},col:'#493055',txt:'CIRCLING',log:(n,t)=>`${n} circles over ${t}, checking its watch.`}],
 droppedbone:['Dropped Bone',3,'Uses up a body within 2 tiles to drop a bone on an enemy within 4 tiles for 4 damage.',{tg:'rng',r:4,corpse:1,flat:4,ranged:1,col:'#fff3d8',txt:'BONK',log:(n,t)=>`${n} drops somebody's leg on ${t}.`}],
 sprint:['Sprint',3,'Runs up to 5 tiles in a straight line and hits for 1.25x damage.',{tg:'line',r:5,mult:1.25,dash:1,txt:'ZOOM',log:(n,t)=>`${n} arrives at ${t} before the noise does.`}],
 tripup:['Trip Up',2,'Three-quarters damage to an enemy next to it, which cannot move next turn.',{tg:'adj',mult:.75,root:1,txt:'TRIP',log:(n,t)=>`${n} clips ${t}'s ankles. It goes down like a footballer.`}],
 catchbreath:['Catch Breath',4,'Lies down for a bit. Heals 4.',{tg:'self',heal:4,txt:'PUFF',log:n=>`${n} needs a minute.`}],
 thumbteeth:['Thumb With Teeth',2,'Full damage to an enemy next to it, and it bleeds for 2 turns.',{tg:'adj',mult:1,st:{bleed:2},txt:'TEETH',log:(n,t)=>`${n} bites ${t}. It is like being bitten by a thumb.`}],
 feelsnothing:['Feels Nothing',3,'+4 Defence until its next turn, and it stops being poisoned or bleeding. Anything that hits it takes 1.',{tg:'self',brace:1,cure:1,txt:'NOTHING',log:n=>`${n} feels nothing. It has never felt anything.`}],
 openwide:['Open Wide',3,'1.5x damage to an enemy next to it.',{tg:'adj',mult:1.5,txt:'OPEN WIDE',log:(n,t)=>`${n} opens its mouth. ${t} can see all the way down.`}],
 muckspreader:['Muck Spreader',3,'Spins its tail. Every enemy next to it stinks (-2 Attack) and aims worse for 2 turns.',{tg:'self',area:1,st:{stink:2,splat:2},txt:'MUCK',log:n=>`${n} spreads the news. The news is shit.`}],
 bellyflop:['Belly Flop',3,'Jumps to a free tile up to 3 tiles away. Every enemy next to where it lands takes 2.',{tg:'tile',r:3,land:2,txt:'FLOP',log:n=>`${n} goes for a dip. There is no water.`}],
 oneleg:['One Leg',3,'Stands on one leg. Heals 2 and gets +4 Defence until its next turn. Anything that hits it takes 1.',{tg:'self',heal:2,brace:1,txt:'ONE LEG',log:n=>`${n} stands on one leg and dares anyone to mention it.`}],
 strut:['Strut',3,'It and allies within 2 tiles get +1 Attack for 2 turns.',{tg:'self',allies:2,allySt:{pep:2},selfSt:{pep:2},txt:'STRUT',log:n=>`${n} struts about. Morale improves, somehow.`}],
 prawncocktail:['Prawn Cocktail',2,'Spits prawns at an enemy up to 3 tiles away. 2 damage, and it aims worse for 2 turns.',{tg:'rng',r:3,flat:2,ranged:1,st:{splat:2},col:'#ff85a3',txt:'SPLAT',log:(n,t)=>`${n} serves ${t} a prawn cocktail. In the eyes.`}],
 forktongue:['Mucky Bite',2,'Three-quarters damage to an enemy next to it, and poison for 3 turns.',{tg:'adj',mult:.75,st:{poison:3},txt:'MUCKY',log:(n,t)=>`${n} has never brushed its teeth. ${t} can tell.`}],
 eggthief:['Egg Thief',3,'Three-quarters damage to an enemy next to it. Heals 3 and pockets £5.',{tg:'adj',mult:.75,heal:3,pounds:5,txt:'YOINK',log:(n,t)=>`${n} steals ${t}'s breakfast and its future.`}],
 tailwhip:['Tail Whip',3,'Every enemy next to it takes 1 damage and is shoved back a tile.',{tg:'self',area:1,flat:1,push:1,txt:'WHIP',log:n=>`${n} clears the area with its tail.`}],
 gulpdown:['Gulp',3,'Tries to swallow a tiny or small enemy next to it. Full damage, and heals as much as it hurt.',{tg:'adj',small:1,mult:1,drain:1,txt:'GULP',log:(n,t)=>`${n} has ${t} halfway down before it changes its mind.`}],
 leapfrog:['Leapfrog',3,'Jumps to a free tile up to 4 tiles away. Every enemy next to where it lands takes 1.',{tg:'tile',r:4,land:1,txt:'BOING',log:n=>`${n} leaves, violently.`}],
 badparent:['Bad Parent',4,'Eats a couple of its own tadpoles. Heals 5.',{tg:'self',heal:5,txt:'SORRY KIDS',log:n=>`${n} eats two of its own children. There are thousands more.`}],
 binchicken:['Bin Chicken',4,'Goes through the bins. Heals 4.',{tg:'self',heal:4,txt:'RUMMAGE',log:n=>`${n} finds a kebab older than you.`}],
 freeshots:['Free Shots',3,'It and allies within 2 tiles heal 2. Enemies next to it aim worse for 2 turns.',{tg:'self',allies:2,allyHeal:2,heal:2,splatNear:1,txt:'FREE SHOTS',log:n=>`${n} hands out free shots. Nobody asks what is in them.`}],
 longbeak:['Long Beak',2,'Prods an enemy up to 2 tiles away for 1.25x damage.',{tg:'rng',r:2,mult:1.25,ranged:1,noproj:1,txt:'PROD',log:(n,t)=>`${n} prods ${t} somewhere private.`}],
 stare:['Stare',3,'Stares at an enemy within 3 tiles. It cannot move on its next turn and loses 1 Attack for 2 turns.',{tg:'rng',r:3,nodmg:1,root:1,st:{hiss:2},col:'#c2bbe2',txt:'...',log:(n,t)=>`${n} stares at ${t} like it owes money.`}],
 fallonlunch:['Fall On Lunch',3,'Falls on an enemy next to it for 1.5x damage.',{tg:'adj',mult:1.5,txt:'TIMBER',log:(n,t)=>`${n} falls over. ${t} was underneath. It was not an accident.`}],
 clatter:['Clatter',3,'Clatters its beak. Enemies within 2 tiles lose 1 Attack and aim worse for 2 turns.',{tg:'self',area:2,st:{hiss:2},txt:'CLATTER',log:n=>`${n} makes a noise like a machine gun full of clogs.`}],
 trunkslap:['Trunk Slap',2,'Full damage to an enemy next to it, which is thrown 2 tiles.',{tg:'adj',mult:1,push:2,txt:'SLAP',log:(n,t)=>`${n} slaps ${t} with its face.`}],
 hose:['Hose',2,'Sprays an enemy up to 3 tiles away. 1 damage, a shove, and it puts out fires around the target.',{tg:'rng',r:3,flat:1,push:1,ranged:1,wet:1,col:'#8cc6ea',txt:'PSSSHT',log:(n,t)=>`${n} hoses ${t} down. It may not be water.`}],
 neverforgets:['Never Forgets',3,'Remembers what somebody said in 2009. +3 Attack and -2 Defence for 2 turns.',{tg:'self',selfSt:{roid:2},txt:'2009',log:n=>`${n} has just remembered something somebody said in 2009.`}],
 rhinocharge:['No Brakes',3,'Runs up to 5 tiles in a straight line, hits for 1.25x damage and shoves the target 2 tiles.',{tg:'line',r:5,mult:1.25,push:2,dash:1,txt:'NO BRAKES',log:(n,t)=>`${n} cannot stop. ${t} can.`}],
 thickskin:['Thick Skin',3,'+4 Defence until its next turn. Anything that hits it takes 1.',{tg:'self',brace:1,txt:'THICK SKIN',log:n=>`${n} has been called worse.`}],
 shortsighted:['Short-Sighted',3,'Swings at whatever is next to it. Everything takes 2 and is shoved back a tile, friends included.',{tg:'self',area:1,all:1,flat:2,push:1,txt:'WHO IS THAT',log:n=>`${n} cannot see who anybody is and is not taking chances.`}],
 mooning:['Mooning',3,'Shows its arse. Enemies within 2 tiles lose 1 Attack and aim worse for 2 turns.',{tg:'self',area:2,st:{hiss:2},txt:'MOONING',log:n=>`${n} turns round and bends over. It cannot be unseen.`}],
 poothrow:['Poo Throw',2,'Throws something warm at an enemy up to 4 tiles away. 2 damage, and it stinks for 2 turns (-2 Attack).',{tg:'rng',r:4,flat:2,ranged:1,st:{stink:2},col:'#6b4a2a',txt:'SPLAT',log:(n,t)=>`${n} makes its own ammunition. ${t} finds out.`}],
 nitpick:['Nitpick',3,'Picks the fleas off itself and allies next to it, and eats them. They heal 3, it heals 2.',{tg:'self',allies:1,allyHeal:3,heal:2,txt:'NITPICK',log:n=>`${n} grooms everyone and eats what it finds.`}],
 tonguesnipe:['Tongue Snipe',2,'Its tongue hits an enemy up to 4 tiles away for three-quarters damage.',{tg:'rng',r:4,mult:.75,ranged:1,col:'#ff85a3',txt:'THWIP',log:(n,t)=>`${n}'s tongue hits ${t} from over there.`}],
 blendin:['Blend In',4,'Goes the colour of the floor. Enemies cannot pick it while anyone else is in view, until its next turn.',{tg:'self',hide:1,txt:'WHERE',log:n=>`${n} is still there. Probably.`}],
 swiveleye:['Swivel Eye',3,'Keeps one eye on an enemy within 5 tiles. The next hit on it is always critical.',{tg:'rng',r:5,nodmg:1,st:{gossip:2},col:'#9bd34e',txt:'SWIVEL',log:(n,t)=>`${n} looks at ${t} and at something else entirely.`}],
 stampdown:['Stamp',3,'Stamps on an enemy next to it for 1.25x damage. It cannot move on its next turn.',{tg:'adj',mult:1.25,root:1,txt:'STAMP',log:(n,t)=>`${n} stamps on ${t} until it is official.`}],
 paperwork:['Paperwork',2,'Hands an enemy within 3 tiles a form. It loses 1 Attack and aims worse for 2 turns.',{tg:'rng',r:3,nodmg:1,st:{hiss:2,splat:2},col:'#fff3d8',txt:'IN TRIPLICATE',log:(n,t)=>`${n} needs ${t} to fill this in. In triplicate.`}],
 highkick:['High Kick',2,'Three-quarters damage to an enemy next to it, which flies 3 tiles.',{tg:'adj',mult:.75,push:3,txt:'HIGH KICK',log:(n,t)=>`${n} kicks ${t} out of the office.`}],
 lickear:['Lick The Ear',3,'Cleans the inside of its own ear with its tongue. Heals 3 and cures poison and bleeding.',{tg:'self',heal:3,cure:1,txt:'LICK',log:n=>`${n} licks its own ear. On the inside.`}],
 hindkick:['Hind Kick',2,'Three-quarters damage to an enemy next to it, and the target flies 3 tiles.',{tg:'adj',mult:.75,push:3,txt:'KICK',log:(n,t)=>`${n} kicks ${t}. ${t} did not believe in it until now.`}],
 doesnotexist:['Does Not Exist',4,'Enemies cannot pick it while anyone else is in view, until its next turn.',{tg:'self',hide:1,txt:'NO SUCH THING',log:n=>`There is no such thing as ${n}. Ask anyone.`}]}
A.ab={};A.spx={};for(const k in M){const [n,cd,d,x]=M[k];A.ab[k]={n,cd,d};A.spx[k]=x}
/* The Vandal: class seven, met through wild warthogs (design and moves approved by Marley 2026-12-25; the waits are Claude's) */
Object.assign(A.ab,{
 bootit:{n:'Boot It',cd:2,d:'Kick a piece of scenery next to you up to 3 tiles. Whatever it hits takes 4, plus 2 for Criminal Damage.'},
 smashup:{n:'Smash Up',cd:3,d:'Set off or break any scenery up to 3 tiles away. It does 2 extra damage.'},
 domino:{n:'Domino Effect',cd:3,d:'Knock an enemy next to you into the next one behind it, up to three in a row. 3 damage each.'},
 graffiti:{n:'Graffiti',cd:2,d:'Spray an enemy within 3 tiles. Hits on it do 2 extra for 2 turns.'},
 barricade:{n:'Barricade',cd:3,d:'Drop a junk wall on an empty tile within 2. Hide behind it, or boot it at somebody.'},
 wetpaint:{n:'Wet Paint',cd:3,d:'Paint a line of 4 tiles. Anything that steps on one slides to the end.'},
 insurancejob:{n:'Insurance Job',cd:4,d:'Set fire to everything around you, then leg it 2 tiles.'},
 housedown:{n:'Bring the House Down',cd:0,d:'Once a fight. Set off or break all the scenery within 3 tiles at once.'}})
A.vandal={n:'Vandal',role:'Wrecks the scenery',col:'#d46c34',tw:{atk:2,mov:1,def:-1},abs:['bootit','smashup'],key:'atk',locked:true,blurb:'Criminal Damage: scenery it breaks, throws or sets off does 2 extra damage.'}
A.vandalMoves=['domino','graffiti','barricade','wetpaint','insurancejob','housedown']
A.vandalIcon='M5 15L12 8M9 5L15 11M12 8L15 5'
/* ---- thirty mutations (all approved by Marley 2026-12-25), ten to a region ---- */
const mut=(id,rg,n,d,flag,tw)=>({id,rg,n,d,flag,...(tw?{tw}:{})})
A.mut=[
 mut('sv_laughing_fit',3,'Laughing Fit','When it downs an enemy, others within 2 tiles lose 1 Attack for 2 turns.','laugh'),
 mut('sv_sunburnt_arse',3,'Sunburnt Arse','+2 Speed. Takes double fire damage.','sunburn',{spd:2}),
 mut('sv_second_hand_stripes',3,'Second-Hand Stripes','The first attack on it each fight always misses.','stripes2'),
 mut('sv_vulture_stomach',3,'Vulture Stomach','Bodies heal it double and cure poison. Supplies do nothing for it.','vstomach'),
 mut('sv_termites_downstairs',3,'Termites Downstairs','When it breaks or uses a piece of scenery next to it, it eats a bit and heals 2.','termites'),
 mut('sv_dust_bath',3,'Dust Bath','If it does not attack on its turn, half the attacks on it miss until its next one.','dust'),
 mut('sv_somebodys_hump',3,"Somebody's Hump",'Heals 6 the first time it drops below half health each fight. -1 Speed.','hump',{spd:-1}),
 mut('sv_hot_flushes',3,'Hot Flushes',"When it is hit, the attacker's tile catches fire. Fire never hurts it.",'hotflush'),
 mut('sv_too_much_neck',3,'Too Much Neck','Basic attacks reach 2 tiles. Takes 1 extra from every hit.','neck'),
 mut('sv_knock_off_fur',3,'Knock-Off Fur','+3 Defence until it has been hit three times in a fight. Then it falls off and leaves -1.','fur'),
 mut('nl_crocodile_tears',4,'Crocodile Tears','Once a fight, when it drops below half health, enemies cannot bring themselves to attack it for a turn.','tears'),
 mut('nl_leech_vest',4,'Leech Vest','Heals 2 whenever it lands a hit. Loses 1 health on any turn it does not.','leech'),
 mut('nl_mouth_like_a_hippo',4,'Mouth Like a Hippo','Once a fight, its attack swallows a tiny enemy below half health whole.','bigmouth'),
 mut('nl_swamp_arse',4,'Swamp Arse','Leaves mud behind it. Anything stepping in it loses 1 Move.','swamp'),
 mut('nl_foghorn_throat',4,'Foghorn Throat','Its basic attacks shove the target 1 tile. -1 Attack.','foghorn',{atk:-1}),
 mut('nl_water_retention',4,'Water Retention','+6 health, -1 Speed. Hits on it put out nearby fires.','retention',{hp:6,spd:-1}),
 mut('nl_badly_baptised',4,'Badly Baptised','Once a run it comes back from the dead on 1 health, with a bad mutation.','baptised'),
 mut('nl_eyes_on_top',4,'Eyes on Top','Critical hits never land on it, and it never lands one either.','eyestop'),
 mut('nl_lungfish_lung',4,'Lungfish Lung','Swims. Hidden while it is under deep water, but -2 Attack on the turn it comes up.','lungfish'),
 mut('nl_plague_of_frogs',4,'Plague of Frogs','When it is downed, three small frogs climb out and fight on.','frogs'),
 mut('gk_royal_blood',5,'Royal Blood','+1 Attack, Defence and Speed while it is on full health.','royal'),
 mut('gk_gold_teeth',5,'Gold Teeth','Each basic attack that lands pays £1, up to £5 a fight.','goldteeth'),
 mut('gk_mummified',5,'Mummified','+2 Defence and cannot bleed. Takes double fire damage.','mummy',{def:2}),
 mut('gk_ancient_curse',5,'Ancient Curse','Whatever downs it loses half its remaining health. Bosses lose 5.','curse'),
 mut('gk_elephants_foot',5,"Elephant's Foot",'Basic attacks also do 1 to everything beside the target, friends included.','elefoot'),
 mut('gk_scarab_infestation',5,'Scarab Infestation','At the start of its turn, a body within 2 tiles is eaten by beetles to heal it 3.','scarab'),
 mut('gk_trunk_in_the_wrong_place',5,'Trunk in the Wrong Place','Basic attacks throw small animals 2 tiles. Nobody mentions it.','trunk'),
 mut('gk_see_through_bits',5,'See-Through Bits','Cannot be targeted from range on any turn after it stayed still.','seethru'),
 mut('gk_delusions_of_grandeur',5,'Delusions of Grandeur','+3 Attack while it has the most health in the squad, otherwise -1.','grandeur'),
 mut('gk_gout',5,'Gout','+4 health and +2 Attack. Takes 1 damage if it moves more than 2 tiles.','gout',{hp:4,atk:2})]
/* ---- elites, heirlooms and named characters ---- */
A.elites={
 brian:{n:"Lyin' Brian",scene:'long-grass',sp:'brian',region:3,item:'mane',trap:'cheetah',intro:"Lyin' Brian. He tells everyone he is a lion. He is wearing a wig.",open:'I am a LION. Rawr. Do not touch the hair.'},
 dave:{n:'Ibiza Dave',scene:'ferry-crossing',sp:'dave',region:4,item:'wristband',trap:'ibis',intro:'Ibiza Dave. He used to be sacred. Then he did a season abroad.',open:'Oi oi! Two for one before ten, lads. Who wants a fight?'},
 stamp:{n:'Miss Stamp',scene:'treasury',sp:'stamp',region:5,item:'rubberstamp',trap:'secretary',intro:'Miss Stamp. She is a bird, she is a secretary, and she has killed for less than a missing form.',open:'You do not have an appointment.'}}
A.heirlooms=[
 {id:'mane',n:'Clip-On Mane',f:'mane',ab:'King For A Second',d:'The first enemy to attack the wearer each fight loses its nerve and misses.',say:'Do not touch the hair.'},
 {id:'wristband',n:'VIP Wristband',f:'vip',ab:'Straight To The Front',d:'The wearer always acts first in round one.',say:'She is with me. They are all with me.'},
 {id:'rubberstamp',n:'Rubber Stamp',f:'rubber',ab:'Denied',d:"The wearer's first hit each fight stops the target using its moves on its next turn.",say:'DENIED.'}]
/* sp: [display name, animal whose genes stand in, group, size, hp, atk, def, spd, mov, luck, elite, bite, sheet, extra] */
A.named={
 brenda:['Brenda','warthog','Mammal',4,38,8,4,6,4,4,0,'Bite','Brenda'],
 brian:["Lyin' Brian",'cheetah','Mammal',3,24,7,3,11,7,4,1,'Swipe','LyinBrian'],
 snaps:['Reverend Snaps','crocodile','Reptile',4,48,8,5,4,3,4,0,'Snap','Snaps',{swim:1}],
 dave:['Ibiza Dave','ibis','Bird',3,26,6,4,8,4,6,1,'Peck','IbizaDave'],
 gerald:['His Majesty Gerald IV','cheetah','Mammal',4,54,10,5,6,4,5,0,'Swipe','Gerald'],
 stamp:['Miss Stamp','secretary','Bird',3,30,8,4,8,4,4,1,'Stamp','MissStamp']}
/* ---- four maps to a region, 20 by 20 letters. index.html reads them through AFRICAMAPS. ---- */
const LEG={
 sv:{'.':['earth'],',':['dry',{dry:1}],T:['dry',{dry:1,tall:1}],w:['water',{water:1}],p:['plank'],
  M:'termite',A:'acacia',J:'jeep',L:'luggage',D:'dung',R:'rock',C:'tent',B:'barrel',S:'stool',P:'pooltable',K:'bar',H:'trough'},
 nl:{'.':['mud'],',':['swamp'],T:['swamp',{tall:1}],w:['river',{water:1}],'=':['bridge',{bridge:1}],s:['slab'],1:['bank',{flood:1}],2:['bank',{flood:2}],3:['bank',{flood:3}],4:['slab',{flood:4}],
  G:'log',E:'bell',U:'jar',I:'pillar',Q:'pew',K:'pulpit',F:'raft',R:'rock',O:'idol'},
 gk:{'.':['sand'],',':['lawn'],o:['gold',{gold:1}],w:['pool',{water:1}],r:['carpet'],
  '#':'hedge',W:'wall',S:'statue',N:'gong',I:'pillar',X:'coffin',K:'catnip',d:'darts',F:'fountain',C:'coins',B:'bed',V:'vase'}}
const MAPS=[
 ['sv','The Long Grass',`
TTTT,,..,TTTTT,,TTTT
TMTTT,..TTTTTTTT,TTT
TTTT,,..,TTTTATT,,TT
,TTTT,..,TTTTTTTT,,T
,,TTT,..,,TTTTTT,,,,
....................
,,,TT,..,,TTTT,R,TT,
TT,TTT,..,TTTTT,,TTT
TTATTT,..,TTTMTT,TTT
TTTTT,,..,,TTTTT,TTT
,TTT,,,,.,,TTTT,,,TT
,,TT,,,D..,,TT,,,,,,
....................
T,,TTTT,,..,,TTTTT,T
TT,TTTTT,..,TTTTTT,T
TT,,TMTT,,..,TTTATTT
TTT,TTTT,,..,TTTTTTT
,TT,,TT,,,..,,TTT,,T
,,,,,,,,,...,,,,,,,,
TTTT,,,,,...,,TTTTTT`],
 ['sv','The Last Puddle',`
TTT,,......,,,TTTTTT
TT,,........,,,TTMTT
T,,...A......,,,TTTT
,,............,,,TT,
,......R........,,,,
....................
..D......,,.........
.......,wwww,.......
,,....,wwwwww,....,,
T,...,wwwwwwww,...,T
TT,...,wwwwwwH....TT
T,......wwww......,T
,.....H..........A,,
....................
,,.......M..........
T,,.............,,,,
TTT,,..........,,TTT
TTTT,,...R...,,TTTTT
TTATT,,.....,,TTTTTT
TTTTT,,,,,,,,TTTTTTT`],
 ['sv','The Broken-Down Safari',`
TT,,,TTTT,,..,,TTTTT
T,,C,,TT,,..,,TT,,TT
,,,,,,,,,..,,,,,C,,T
,..............,,,,,
...L.....J..........
....................
,,....L......C....,,
TT,,.........,,,.,TT
TTTT,,..D....,TTT,TT
TTT,,,......,,TTTT,T
,,,,..........,,TT,,
....M......L.....,,,
....................
,,......C.......J...
TT,,..........,,...,
TTTT,,...L...,,TT,,T
TTATT,......,TTTT,,T
,TTT,,......,,TT,,,,
,,,,,........,,,,,,,
TTTT,,......,,TTTTTT`],
 ['sv',"Brenda's Watering Hole",`
TTTTTTTTTTTTTTTTTTTT
TTppppppppppppppppTT
TTpBpKKKKKpppBpBppTT
TTppppppppppppppppTT
TTpppSpSpSpppppBppTT
TTppppppppppppppppTT
T,pppppppppppPppppTT
,,ppppppppppppppp,,T
,,...............,,,
,......S.....S....,,
....................
..D..............B..
.....,,,......,,,...
,,..,,wwww...,,,,,..
T,..,wwwwwH....,,A,T
T,...,wwww......,,,T
TT,....H.......,,TTT
TTT,,........,,TTTTT
TTTTT,,,..,,,TTTTTTT
TTTTTT,,..,TTTTTTTTT`],
 ['nl','The Papyrus Swamp',`
TTTwwwwTTTT,,,wwwwTT
TT,,www,TTT,,,,www,T
T,...22,,,,.....2,,,
,..............1....
,....G........1..T..
....................
,TT.....TT........,,
TTT,1..,TTT,...1,TTT
wT,12..,,T,,..12wTTT
www2...........3wwww
ww3...R...G....2wwww
w3...............ww,
....................
,,T...........TT....
TTT,..1111...,TTT..,
TT,..2wwww2..,,TT,,T
T,,..2wwww2...,,,,TT
,....1.G..1.......,,
,,T...........U..,TT
TTTT,,......,,,TTTTT`],
 ['nl','The Drowned Temple',`
wwwwssssssssssswwwww
wwwIsssIsssIsssIwwww
ww3ssssssssssssss3ww
w3ssss..ss..sssss3ww
3sss..........sss2..
....................
..I...22..22...I....
......2wwww2........
..U...2wwww2...U....
......22..22........
2..I..........I....2
32.......O.........3
....................
3..G..............33
w3....I.....I....3ww
ww3.............3www
www3...1111....3wwww
www32..........3wwww
wwww3...U......wwwww
wwwwww......wwwwwwww`],
 ['nl','The Ferry Crossing',`
TTT,,.........,,,TTT
TT,.............,,TT
T,...R......G....,,T
,...............,,,,
.....11...11.....,,.
....................
..22222.....222222..
333333......33333333
wwwwwww=====wwwwwwww
wwwwwww=====wwwwwwww
wwwwwww=====wwwwwwww
33333.......33333333
.222............222.
....................
....11....G....11...
,,.......F........,,
TT,,.............TTT
TTT,...U.......R.,TT
TTTT,...........,,TT
TTTTTT,,.....,,TTTTT`],
 ['nl','The Church of the Open Jaw',`
wwwIssssssssssssIwww
wwsssssssKssssssswww
wsssssssssssssssssww
wssIssssssssssIsssww
wsssssssssssssssssss
ssssssssssssssssssss
3ssQQQssssssQQQsss33
3ssssssssssssssssss3
2ssQQQssssssQQQsss32
2ssssssssssssssssss2
1ssQQQssssssQQQsss21
1ssssssssssssssssss1
s4444444ss44444444ss
s4444444ss44444444ss
ssssssssssssssssssss
.1111....E...1111...
.2222........2222...
33333........33333ww
wwwwwU......Uwwwwwww
wwwwwww....wwwwwwwww`],
 ['gk','The Royal Gardens',`
,,##,,,,,rr,,,,,##,,
,,,,,,F,,rr,,F,,,,,,
#,,S,,,,,rr,,,,,S,,#
#,,,,oooorroooo,,,,#
,,,,,oooorroooo,,,,,
oooooooooooooooooooo
,##,,oo,,rr,,oo,,##,
,,,,,oo,,rr,,oo,,,,,
,,K,,oo,S.,,,oo,,K,,
,,,,,oo,,,,,,oo,,,,,
#,,##oo,,FF,,oo##,,#
#,,,,oo,,,,,,oo,,,,#
oooooooooooooooooooo
,,,,,oooorroooo,,,,,
,S,,,,,,,rr,,,,,,,S,
,,,##,,,,rr,,,,##,,,
,,,,,,V,,rr,,V,,,,,,
#,,,,,,,,rr,,,,,,,,#
##,,K,,,,rr,,,,,,,##
,,,,,,,,,rr,,,,,,,,,`],
 ['gk','The Tombs',`
WWWW....WWWW....WWWW
W......d....d......W
W.X..............X.W
W....W........W....W
.....W........W.....
....................
..WW....X..X....WW..
..W..............W..
......I......I......
W......d....d......W
W..X............X..W
W....WW......WW....W
....................
......I......I......
..WW............WW..
..W....V....V....W..
W........dd........W
W..X............X..W
W..................W
WWWW............WWWW`],
 ['gk','The Treasury',`
oooooooooooooooooooo
oCCooooooooooooooCCo
oCooooSooooooSooooCo
oooooooooooooooooooo
ooo..oooooooooo..ooo
oooooooooooooooooooo
ooooooCCooooCCoooooo
ooNoooooooooooooooNo
oooooooooIIooooooooo
oooCCoooooooooCCoooo
oooooooooooooooooooo
oooooooCooooCooooooo
oooooooooooooooooooo
ooIoooooooooooooooIo
oooooo..oooo..oooooo
oCCooooooooooooooCCo
oooooooVooooVooooooo
ooooooooooooooooooKo
oCooooooooooooooooCo
oooooooooooooooooooo`],
 ['gk','The Throne Room',`
IooooooooooooooooooI
ooooooooBBBBoooooooo
ooSoooooBBBBoooooSoo
oooooooooooooooooooo
oooooIooorrooooIoooo
ooooooooorrooooooooo
oooooooodrrdoooooooo
KoooooooorroooooooKo
oooIoooooorrooooIooo
ooooooooorrooooooooo
oooooooodrrdoooooooo
ooooooooorrooooooooo
oNoooIooorroooIoooNo
ooooooooorrooooooooo
oooooooodrrdoooooooo
ooooooooorrooooooooo
oooVoooooorrooooVooo
ooooooooorrooooooooo
oooooooooooooooooooo
IooooooooorrooooooooI`]]
const PRE={sv:'savannah-',nl:'nile-',gk:'kingdom-'},WIDE=new Set(['jeep','pooltable'])
A.maps=MAPS.map(([set,title,rows],n)=>{const L=LEG[set],cells=[],props=[];let bars=0
 rows.trim().split('\n').forEach((row,y)=>{for(let x=0;x<20;x++){let c=row[x]||'.',q=L[c],under=set==='sv'?(n===3&&y<8&&y>0&&x>1&&x<18?'plank':'earth'):set==='nl'?(n%4===1||n%4===3?'slab':'mud'):n%4===0?'lawn':n%4===1?'sand':'gold'
  if(typeof q==='string'){
   if(q==='bed'){if(x===8&&y===1)props.push(['bed',8,1]);else props.push(['solid',x,y])}
   else props.push([q,x,y])
   q=[under,under==='gold'?{gold:1}:{}]}
  cells.push([q[0],q[1]||{}])}})
 /* the back edge: a low wall or a row of growth, with a taller piece every few tiles */
 for(let j=0;j<20;j++)for(const side of [0,1])props.push([(j%5===2?'tall':'back')+(j*7+side*3)%2,side?-1:j,side?j:-1])
 return{title,pre:PRE[set],cells,props,spawn:null}})
A.maps[3].spawn={squad:[[8,17],[10,17],[7,15],[12,15]],brenda:[9,4],warthog:[9,9],vulture:[4,4]}
A.maps[7].spawn={squad:[[8,16],[10,16],[7,14],[12,14]],snaps:[9,4]}
A.maps[11].spawn={squad:[[8,17],[10,17],[6,16],[13,16]],gerald:[9,3],lioness:[6,7]}
/* what each piece of scenery is to the rules */
A.act={'savannah-termite':'termite','savannah-acacia':'acacia','savannah-jeep':'jeep','savannah-luggage':'luggage','savannah-dung':'dung','savannah-trough':'trough','savannah-barrel':'barrel',
 'nile-log':'log','nile-bell':'bell','nile-jar':'jar','nile-raft':'raft','nile-pew':'pew','kingdom-statue':'statue','kingdom-gong':'gong','kingdom-pillar':'pillar','kingdom-coffin':'coffin','kingdom-catnip':'catnip','kingdom-fountain':'fountain','kingdom-vase':'jar','junk':'junk'}
A.places=['long-grass','last-puddle','broken-safari',,'papyrus-swamp','drowned-temple','ferry-crossing',,'royal-gardens','tombs','treasury']
const sl=[[1,0],[5,0],[7,1],[3,1],[1,2],[8,2],[4,2],[6,2]]
A.fights=[
 ['The Long Grass','The Savannah. It is a lawn nobody has mown in four million years. Whoever hides in it is mine.'],['The Last Puddle','One puddle for five hundred miles, and it has things living in it. So does our kitchen sink.'],
 ['The Broken-Down Safari','Humans came here to look at animals. The animals looked back. I approve.'],["Brenda's Watering Hole",'Brenda. She runs the only pub for five hundred miles.'],
 ['The Papyrus Swamp','A swamp. It is a bath that nobody pulled the plug on. Do not splash me.'],['The Drowned Temple','A temple. They worshipped cats here. Finally, a civilisation with standards. It sank.'],
 ['The Ferry Crossing','A rope bridge over a river full of teeth. After you.'],['The Church of the Open Jaw','Reverend Snaps. He will save your soul for a small fee.'],
 ['The Royal Gardens','There are nine statues of him and not one of them is looking at me. Smash them.'],['The Tombs','They buried their kings with all their gold and all their cats. Idiots. You only need the one cat.'],
 ['The Treasury','Look at it. All that gold, and nobody has knocked it off a shelf.'],['The Throne Room','His Majesty Gerald the Fourth. A cat. Who is not me.']]
 .map(([name,intro],i)=>({name,intro,budget:i%4===3?0:6,slots:sl.map(s=>s.slice()),...(i%4===3?{bossAt:[4,0],boss:true}:{})}))
/* ---- dialogue (drafts approved by Marley as the story, 2026-12-25; {c} is the cat's name) ---- */
A.talk={
 nigel:{place:'Nigel',background:'garden-night',banner:'NEW ALLY',lines:[
  ['*','The garden. The barbecue is still smoking. Something lands in the pond, badly.'],['N','I can get you anywhere in Europe, mate. Apart from Belgium. They know what I did.'],['O','I want Africa.'],['N','Is that past Belgium?'],['L','It is a continent.'],
  ['N','I’ve done a continent. I was in the war.'],['O','Which war?'],['N','All of them.'],['L','You are four.'],['N','I lied about my age.'],['O','How does one fly an army to Africa?'],['N','First class or economy?'],['O','What is the difference?'],['N','In first class, we rinse the bin.'],
  ['!','Nigel has joined. His transport station is in the garden, and Africa is on the world map.']]},
 brendaIn:{place:"Brenda's Watering Hole",background:'brendas-pub',lines:[
  ['B','We’re closed.'],['O','It’s three in the afternoon.'],['B','We’re closed to you. What are you, a bin bag with a face?'],['O','I am the future ruler of Africa. I’ll have a saucer of milk.'],['*','Brenda laughs for quite a long time.'],
  ['O','What is so funny?'],['B','Nothing, love. It’s a medical condition.'],['O','I already own one landlord. He lives in a shed.'],['B','I’m the landlady, sweetheart. I’ll put you under it.']]},
 brendaOut:{place:'Barred For Life',background:'brendas-pub',banner:'BRENDA BEATEN',lines:[
  ['B','You’re barred.'],['O','I have just conquered your pub.'],['B','And you’re barred from it. For life. Get off my patio.'],['O','I want the river, the palace and the bastard who calls himself king.'],['B','River’s that way. Ask for the Reverend. Count your fingers after.'],
  ['O','And who is making that noise in the back?'],['B','That’s the doctor. Take him with you. He’s putting people off their pies.'],['!','The way to the river is open.']]},
 malcolm:{place:'The Back Room',background:'brendas-back-room',banner:'NEW ALLY',lines:[
  ['*','The back room of the pub. Something is on the pool table under a towel. The towel is moving.'],['M','Don’t mind the blood. Most of it’s mine.'],['O','You’re a doctor?'],['M','In nine countries.'],['L','You were struck off in nine countries.'],['M','You can’t be struck off unless somebody let you on.'],
  ['L','I should like to inspect your credentials.'],['*','Dr. Malcolm eats his credentials.'],['M','Technically, every operation I’ve performed has been a learning experience.'],['O','What did you learn?'],['M','Which ones were load-bearing.'],['O','You’re hired. You can have the ambulance.'],['M','You’ve got an ambulance?'],['O','I will have by tonight.'],
  ['!','Dr. Malcolm has joined. His surgery is open in the garden.']]},
 snapsIn:{place:'The Church of the Open Jaw',background:'open-jaw',lines:[
  ['S','Welcome, sinner. Leave your shoes, your wallet and any small children by the water.'],['O','I don’t do church. I once sat on an altar and they called the police.'],['S','I can wash away your sins.'],['O','With water?'],['S','It is a baptism, my child.'],['O','Absolutely fuck off.'],['S','Are you afraid of the Lord?'],['O','I’m afraid of getting damp. I AM the Lord.']]},
 snapsOut:{place:'Confession',background:'open-jaw',banner:'SNAPS BEATEN',lines:[
  ['*','The Reverend is weeping. He has not let go of the collection plate.'],['S','Forgive me, for I have sinned.'],['O','How much?'],['S','Four hundred and twelve pounds.'],['O','I meant the sin.'],['S','I crowned Gerald. He paid cash. There is no royal blood. There is barely a receipt.'],['O','You put a crown on a cat for MONEY?'],['S','I would have put one on a bucket.'],
  ['O','I want the key to his palace. And from now on this church prays to me.'],['S','Do you take a percentage?'],['O','I take all of it.'],['!','The palace gate is open. Donations now go to {c}.']]},
 geraldIn:{place:'The Throne Room',background:'throne-room',lines:[
  ['G','Kneel.'],['O','I’m a cat. This is as low as I go.'],['G','I am His Majesty Gerald the Fourth, King of the Beasts.'],['O','What happened to the first three?'],['G','I ate them.'],['O','Fine. That is quite good. I hate that that’s good.'],['G','And what are you king of?'],['O','Europe. And a shed.'],['G','Somebody remove this kitten.'],['O','I am going to shit in your crown.']]},
 ending:{place:'Africa Conquered',background:'throne-wrecked',banner:'AFRICA CONQUERED',lines:[
  ['*','The throne room. Gerald is completely bald from the neck up. There is a large bag by the door. It is mostly mane.'],['H','Do you have any idea who I am?'],['O','You’re a big ginger with a cold head.'],['H','Wait. Come here. That smell. You’ve had the serum.'],['O','I’ve had a pouch of tuna in jelly.'],
  ['H','It’s ours. The Authority made it. One bottle went missing, years ago.'],['*','The Landlord stops writing.'],['O','Went missing how?'],['H','Some thieving bastard walked out with it. If we ever find him, he’ll be a rug.'],['O','It’s been a bad day for rugs, mate.'],
  ['H','They brewed it in Asia. You’ll never get near the place. You’d have to go through Chairman Meow.'],['O','Chairman what?'],['L','He’s a cat, {c}.'],['O','ANOTHER ONE?'],
  ['*','{c} goes to look at the scratching post. It is the second piece of the machine. Gerald leans over to The Landlord.'],['H','I could use a royal adviser. Somebody with brains. Proper money.'],['L','I am spoken for.'],['*','The Landlord keeps the business card.'],
  ['*','Back home. The owner gets out of the bath and stands on something thick, golden and warm.'],['W','Ooh, that’s lovely. Did you bring me a present, Stinky Boy?'],['O','I scalped a king for that.'],['!','Africa conquered. Two pieces of seven. Next stop: Asia.']]}}
A.bossOpen={brenda:'Last orders, sweetheart. Yours.',snaps:'Let us prey.',gerald:'One does not fight. One has people for that.'}
})()
