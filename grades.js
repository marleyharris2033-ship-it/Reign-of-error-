/* Equipment grades and Sid's bins (Marley 2026-12-27; every number was in the plan they approved).
   Every piece in GEAR (index.html) is a common. Its rare and legendary versions are the same piece with an id ending in .2 or .3, so a save made before
   grades holds commons and needs no conversion. Effects that are not plain stats read the wearer's grade through gv() in index.html. */
(function(){
const NAMES=['','Common','Rare','Legendary'],COL=['','#987289','#375bd2','#ffb632'];
/* id: [rare, legendary], each [stats, words]. No stats: the grade works through gv() alone. */
const UP={
foil:[[{def:1},'The wearer cannot be startled, stunned or hissed at. +1 Defence.'],[{def:2},'The wearer and allies next to it cannot be startled, stunned or hissed at. +2 Defence.']],
collar:[[,'Anything that hits the wearer up close takes 2 damage.'],[,'Anything that hits the wearer up close takes 3 damage.']],
skate:[[{mov:3},'+3 Move. The wearer slides one extra tile whenever it is shoved.'],[{mov:3,spd:2},'+3 Move, +2 Speed. The wearer slides one extra tile whenever it is shoved.']],
wellies:[[{hp:2},'No damage from fire or from landing in a pond. +2 health.'],[{hp:4},'No damage from fire or from landing in a pond. +4 health.']],
squeaky:[[{def:3},'Enemies go for the wearer first. +3 Defence.'],[{def:4},'Enemies go for the wearer first. +4 Defence.']],
party:[[{luck:4},'+4 Luck.'],[{luck:6},'+6 Luck.']],
nail:[[,'Its attacks make the target bleed for 2 turns.'],[,'Its attacks make the target bleed for 3 turns.']],
apron:[[,'+3 damage to anything that is bleeding.'],[,'+4 damage to anything that is bleeding.']],
dkebab:[[,'Any poison the wearer causes lasts 2 turns longer.'],[,'Any poison the wearer causes lasts 3 turns longer.']],
marigolds:[[,'The wearer cannot be poisoned, and does 1 more damage to anything that is.'],[,'The wearer cannot be poisoned, and does 2 more damage to anything that is.']],
jerry:[[,'Fire the wearer starts burns 2 rounds longer.'],[,'Fire the wearer starts burns 3 rounds longer.']],
lighter:[[,'1 in 3 of its attacks set the target alight.'],[,'1 in 2 of its attacks set the target alight.']],
bib:[[,'Eating heals the wearer fully. Its first meal of every fight also gives +1 Attack until the fight ends.'],[,'Eating heals the wearer fully. Its first meal of every fight also gives +2 Attack until the fight ends.']],
doggy:[[,'When the wearer eats, allies next to it heal 5.'],[,'When the wearer eats, allies next to it heal 7.']],
scarf:[[,'+1 Attack for each ally next to the wearer, up to 3.'],[,'+1 Attack and +1 Defence for each ally next to the wearer, up to 3.']],
whistle:[[,'Call the Lads brings two lads, not one, and they have +1 Attack.'],[,'Call the Lads brings three lads, not one.']],
shin:[[{hp:2},'Every hit on the wearer does 1 less damage, but never less than 1. +2 health.'],[,'Every hit on the wearer does 2 less damage, but never less than 1.']],
brace:[[{hp:6,spd:-1},'+6 health, -1 Speed.'],[{hp:8},'+8 health.']],
duster:[[{atk:3},'+3 Attack.'],[{atk:4},'+4 Attack.']],
watch:[[{spd:3},'+3 Speed.'],[{spd:5},'+5 Speed.']],
shoe:[[{mov:1,spd:3},'+1 Move, +3 Speed.'],[{mov:2,spd:3},'+2 Move, +3 Speed.']],
alarm:[[,'The wearer goes first in the first two rounds of every fight.'],[,'The wearer goes first in the first three rounds of every fight.']],
bumbag:[[,'+£5 after every fight the squad wins.'],[,'+£8 after every fight the squad wins.']],
badge:[[,'The wearer earns three quarters more XP.'],[,'The wearer earns double XP.']],
pants:[[,'Once a fight, a hit that would kill the wearer leaves it on 4 health.'],[,'Once a fight, a hit that would kill the wearer leaves it on 8 health.']],
popper:[[,'Its first two attacks of every fight are critical hits.'],[,'Its first three attacks of every fight are critical hits.']],
tray:[[{def:4},'+4 Defence.'],[{def:6},'+6 Defence.']],
puffer:[[{hp:5},'+5 health.'],[{hp:7},'+7 health.']],
helmet:[[{def:2,hp:3},'+2 Defence, +3 health.'],[{def:3,hp:4},'+3 Defence, +4 health.']],
duvet:[[{hp:7,mov:-1},'+7 health, -1 Move.'],[{hp:8},'+8 health.']],
wheelie:[[{def:4,hp:4,spd:-2},'+4 Defence, +4 health, -2 Speed.'],[{def:5,hp:5,spd:-1},'+5 Defence, +5 health, -1 Speed.']],
toecaps:[[{def:3},'+3 Defence. The wearer cannot be shoved.'],[{def:4},'+4 Defence. The wearer cannot be shoved.']],
plasters:[[{hp:3},'+3 health. The wearer heals 1 at the start of each of its turns.'],[{hp:3},'+3 health. The wearer heals 2 at the start of each of its turns.']],
hotwater:[[{hp:3},'+3 health. +3 Defence while the wearer is below half health.'],[{hp:4},'+4 health. +4 Defence while the wearer is below half health.']],
mouthguard:[[{hp:4},'+4 health. The wearer cannot bleed.'],[{hp:6},'+6 health. The wearer cannot bleed.']],
box:[[{def:2},'+2 Defence. Critical hits on the wearer do normal damage.'],[{def:3},'+3 Defence. Critical hits on the wearer do normal damage.']],
hivis:[[{hp:4},'+4 health. Enemy ranged attacks on the wearer miss half the time.'],[{hp:4},'+4 health. Enemy ranged attacks on the wearer miss two times in three.']],
bubble:[[{hp:2},'The first hit on the wearer in every fight does nothing. +2 health.'],[,'The first two hits on the wearer in every fight do nothing.']],
razor:[[,'Bleeding the wearer causes does 2 more damage a turn.'],[,'Bleeding the wearer causes does 3 more damage a turn.']],
straw:[[,'The wearer heals 2 every time it hits something that is bleeding.'],[,'The wearer heals 3 every time it hits something that is bleeding.']],
yoghurt:[[,'When a poisoned enemy dies within 3 tiles of the wearer, the enemy nearest the body is poisoned for 3 turns.'],[,'When a poisoned enemy dies within 3 tiles of the wearer, the two enemies nearest the body are poisoned for 3 turns.']],
ratpoison:[[,'Poisoning an enemy that is already poisoned also does 3 damage.'],[,'Poisoning an enemy that is already poisoned also does 4 damage.']],
pyjamas:[[,'The wearer starts every fight on fire. +4 Attack while it is alight. It still hurts.'],[,'The wearer starts every fight on fire. +5 Attack while it is alight. It still hurts.']],
chippan:[[,'Enemies that die while alight explode for 3 damage to everything next to them, friends included.'],[,'Enemies that die while alight explode for 4 damage to every enemy next to them. Your squad is safe.']],
waistband:[[,'Eating can heal the wearer past full, by up to 6, until the fight ends.'],[,'Eating can heal the wearer past full, by up to 8, until the fight ends.']],
cutlery:[[,"Twice a fight, eating does not use up the wearer's action."],[,"Three times a fight, eating does not use up the wearer's action."]],
tracksuits:[[,'Lads the wearer calls get +3 health and +1 Attack.'],[,'Lads the wearer calls get +4 health and +2 Attack.']],
nextofkin:[[,'The first time an ally goes down in each fight, one of the lads turns up with +2 health and +1 Attack.'],[,'The first time an ally goes down in each fight, two of the lads turn up.']],
trafficcone:[[,'+1 Defence for each enemy next to the wearer, up to 4.'],[,'+2 Defence for each enemy next to the wearer, up to 6.']],
slippers:[[{def:2,mov:-1},'Basic attacks use Defence instead of Attack when it is higher. +2 Defence, -1 Move.'],[{def:3},'Basic attacks use Defence instead of Attack when it is higher. +3 Defence.']],
gymsock:[[,'Any stink the wearer causes lasts 2 turns longer.'],[,'Any stink the wearer causes lasts 3 turns longer.']],
clothespeg:[[,'The wearer cannot be made to stink, and does 3 more damage to anything that does.'],[,'The wearer cannot be made to stink, and does 4 more damage to anything that does.']],
betslip:[[,'+1 Luck for every attack that is not a critical hit, up to 7. A critical hit resets it.'],[,'+2 Luck for every attack that is not a critical hit, up to 10. A critical hit resets it.']],
fuzzydice:[[,'Critical hits do 4 more damage. Every miss costs the wearer 1 health.'],[,'Critical hits do 5 more damage. Misses cost nothing.']],
will:[[,'+1 Attack for every quarter of its health the wearer has lost, and 1 more below half health, up to 4.'],[,'+2 Attack for every quarter of its health the wearer has lost, up to 6.']],
dnr:[[{atk:4,luck:3},'+4 Attack, +3 Luck. Nothing can heal the wearer during a fight.'],[{atk:5,luck:4},'+5 Attack, +4 Luck. Nothing can heal the wearer during a fight.']],
babyoil:[[{mov:1},'The wearer can run straight through enemies. +1 Move.'],[{mov:2},'The wearer can run straight through enemies. +2 Move.']],
ankletag:[[,'After moving 4 tiles or more, the wearer has +3 Defence until its next turn.'],[,'After moving 4 tiles or more, the wearer has +4 Defence until its next turn.']]};
/* price, then the chance in 100 of a rare and of a legendary; the rest are commons */
/* odds are % for rare and legendary; frames and cue (when the prize shows) belong to art/bins/<k>-open.png at 20 a second */
const BINS=[
 {k:'common',n:'The Council Bin',price:100,odds:[11,1],frames:30,cue:20,line:"Someone's thrown this away. Presumably for a reason."},
 {k:'rare',n:'The Premium Bin',price:250,odds:[34,6],frames:46,cue:32,line:"Ooh. Someone's had a clear-out in a posh area."},
 {k:'legendary',n:'The Royal Shitcan',price:500,odds:[50,20],frames:72,cue:52,line:'Finally. A bin worthy of my fucking status.'}];
const STOCK=12,EVERY=5,NEED=3;   // pieces in the bins at once, runs until they change, how many make the next grade
const base=id=>String(id).split('.')[0],grade=id=>+String(id).split('.')[1]||1,at=(id,g)=>g>1?base(id)+'.'+g:base(id);
const roll=(bin,r=Math.random()*100)=>r<bin.odds[1]?3:r<bin.odds[1]+bin.odds[0]?2:1;
/* every grade of every piece: n carries the grade, bn is the plain name */
const all=list=>list.flatMap(it=>[1,2,3].map(g=>{const u=g>1&&UP[it.id][g-2];return Object.assign({},it,{id:at(it.id,g),base:it.id,g,bn:it.n},g>1?{n:NAMES[g]+' '+it.n,tw:u[0]||undefined,d:u[1]}:{})}));
/* What the bins hold now. Kept in the save, and new every EVERY runs; the next lot never repeats the last. */
function stock(bank,ids,shuffle){const b=bank.bins,runs=bank.runs||0;if(b&&runs-b.run<EVERY&&b.ids.every(i=>ids.includes(i)))return b;
 return bank.bins={run:b?runs-(runs-b.run)%EVERY:runs,ids:shuffle(ids.filter(i=>!b||!b.ids.includes(i))).slice(0,STOCK)}}
const left=bank=>EVERY-((bank.runs||0)-bank.bins.run);
/* pieces in the gear box that can be combined: worn ones never count */
function sets(box){const n={};(box||[]).forEach(id=>n[id]=(n[id]||0)+1);return n}
function combine(bank,id){const g=grade(id),box=(bank.gearBox||[]).slice();if(g>2||!UP[base(id)]||(sets(box)[id]||0)<NEED)return null;
 for(let i=0;i<NEED;i++)box.splice(box.indexOf(id),1);const out=at(id,g+1);box.push(out);bank.gearBox=box;return out}
window.Grades={NAMES,COL,UP,BINS,NEED,base,grade,at,roll,all,stock,left,sets,combine,frame:id=>UP[base(id)]?COL[grade(id)]:'#c2bbe2'};
})();
