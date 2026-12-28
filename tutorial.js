/* Onyx teaches the game (Marley 2026-12-27: "I need an extended tutorial that helps you through every aspect of the game even with a mock battle the
   help you, and then a small tutorial when you first open up every menu just to make it obvious where everything is and how to use it").
   Three parts:
     the coach   a box with Onyx in it and a gold frame round the thing he is on about (#coach)
     TIPS        a few short steps for every screen, shown once per save the first time it opens: tutor(key) at the end of each screen
     LESSONS     the full training, six lessons (and one more for the tower once it is open) on the real screens with a pretend save, so nothing done in one touches the player's own
   The words are Claude's. BANK.tut holds what has been seen: {v:2, <tip key>:1, off:1 when tips are switched off, asked:1, school:{<lesson>:1}, cov:1 once finished lessons have
   ticked off the tips they cover}.

   A step is {at, say, till, on, if}: at is what the frame goes round (a selector, a function giving an element or a box, or nothing); say is the
   words; till makes it a "you do it" step, where only what is inside the frame can be tapped and the step ends when till() is true; on() runs as
   the step begins; if() false leaves the step out. */
window.reignTutorial=function(G){
const $=s=>document.querySelector(s),val=v=>typeof v==='function'?v():v
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------------- where things are ---------------- */
/* A box on a drawn screen, given in that picture's own units (W wide, H tall). Sideways the picture is shown as two panes (wide.js). */
function art(sel,x,y,w,h,W,H){const cv=$(sel);if(!cv)return null
 if(cv._pane&&Wide.on){const k=cv._pane.w/W;return cv._pane(x*k,y*k,w*k,h*k)}
 const r=cv.getBoundingClientRect();return r.width?{left:r.left+x*r.width/W,top:r.top+y*r.height/H,width:w*r.width/W,height:h*r.height/H}:null}
const peek=()=>G.menuScreen.peek()
const menu=(x,y,w,h)=>()=>art('#menu',val(x),val(y),val(w),val(h),224,peek().H)
const camp=(...b)=>()=>art('#campcv',...b,320,620),comms=(...b)=>()=>art('#commscv',...b,320,620),van=(...b)=>()=>art('#sidc',...b,911,1726)
const mus=(...b)=>()=>art('#mus',...b,360,656),acad=(...b)=>()=>art('#acadcv',...b,340,650)
/* the War Room, the trap and the records stretch on a tall phone */
const wr=k=>()=>{const ex=peek().ex,cy=Math.floor(ex/4),low=2*cy+Math.floor((ex-2*cy)/2);return{low,cy,map:392+ex-(ex>12?4:0)}[k]}
const more=n=>()=>n+peek().E,low=n=>()=>n+wr('low')()
const within=(host,sel)=>()=>{const h=$(host);return h&&h.shadowRoot&&h.shadowRoot.querySelector(sel)}
const spoils=sel=>within('dialog[aria-label="Battle victory and loot"]>div',sel),locker=sel=>within('#locker>div',sel),debrief=sel=>within('#debrief',sel)
const key=n=>`.roeHUD [aria-label="${n}"], #gardenHome [aria-label="${n}"]`
const dock=()=>{const a=$(key('War Room')),b=$(key('Sleep'));if(!a||a.hidden||!b)return null;const p=a.getBoundingClientRect(),q=b.getBoundingClientRect();return{left:p.left,top:p.top,width:q.right-p.left,height:p.height}}
const spot=id=>()=>{const c=$('#garden');return c&&c._spot(id)}
const routeMap=()=>Wide.on?art('#rtc',2,30,220,242,454,277):art('#rtc',2,30,220,242,224,425)
/* .cell is the square itself: neighbouring squares show inside the frame, and a tap on one of those must not walk the animal to the wrong place */
const tile=(x,y)=>Object.assign(()=>G.tileBox(x,y),{cell:()=>[x,y]}),beast=u=>Object.assign(()=>u.dead?null:G.unitBox(u),{cell:()=>[u.x,u.y]})

/* ---------------- the coach ---------------- */
let cur=null
/* The part of the screen to be framed, kept on the screen, or null */
function boxOf(at){const v=val(at),el=typeof v==='string'?$(v):v;if(!el)return null
 let r=el.getBoundingClientRect?el.getBoundingClientRect():el
 /* the battle keys sit in a box with no size of its own on a phone: frame the keys instead */
 if(el.children&&!r.height&&el.children.length){const k=[...el.children].map(c=>c.getBoundingClientRect()).filter(q=>q.width),lo=f=>Math.min(...k.map(f)),hi=f=>Math.max(...k.map(f))
  if(k.length)r={left:lo(q=>q.left),top:lo(q=>q.top),width:hi(q=>q.right)-lo(q=>q.left),height:hi(q=>q.bottom)-lo(q=>q.top)}}
 if(!r.width||!r.height)return null
 /* dialogs are enlarged on a tablet, and older Safaris give sizes inside them as if they were not */
 if(el.closest&&!('currentCSSZoom' in el)){const d=el.closest('dialog.sheet'),z=d&&parseFloat(getComputedStyle(d).zoom)||1;if(z!==1)r={left:r.left*z,top:r.top*z,width:r.width*z,height:r.height*z}}
 const l=Math.max(3,r.left-4),t=Math.max(3,r.top-4),R=Math.min(innerWidth-3,r.left+r.width+4),b=Math.min(innerHeight-3,r.top+r.height+4)
 return R-l<8||b-t<8?null:{l,t,r:R,b}}
/* An open dialog covers the page and everything outside it is dead to taps, so the coach goes inside the newest one. */
const home=()=>[...document.querySelectorAll('dialog[open]')].pop()||document.body
function build(){const ov=document.createElement('div');ov.id='coach'
 ov.innerHTML='<i class="cshade"></i><i class="cshade"></i><i class="cshade"></i><i class="cshade"></i><i class="chole"></i><div id="coachring"></div><div id="coachbox" role="dialog" aria-label="Tutorial"><div id="coachcat"></div><div class="cwords"><b class="px" id="coachwho"></b><p id="coachtext" aria-live="polite"></p><div class="coachrow"><button type="button" class="ab" id="coachskip"></button><span id="coachn"></span><button type="button" class="ab tog" id="coachnext"></button><span id="coachgo">Your go</span></div></div></div>'
 const q=s=>ov.querySelector(s);q('#coachcat').appendChild(G.bigOnyx(1.2,3));q('#coachwho').textContent=G.CAT+':'
 for(const e of ['click','pointerdown','pointerup'])ov.addEventListener(e,x=>x.stopPropagation())   // a tap on the words is not a tap on what is behind them
 return ov}
/* Plays the steps in order. o: {skip: the words on the way-out button, tip: true when it belongs to one screen and goes when that screen does} */
function play(steps,o={}){if(cur)cur.stop('gone')
 return new Promise(res=>{const list=steps.filter(s=>!s.if||s.if()),ov=build(),q=s=>ov.querySelector(s);let i=-1,timer=0,over=false
  const me=cur={key:o.key,stop(how){if(over)return;over=true;clearInterval(timer);if(G.B)G.B.pin=null;removeEventListener('resize',place);ov.remove();if(cur===me)cur=null;res(how)}}
  if(!list.length){me.stop('done');return}
  function place(){if(over)return
   const s=list[i],b=boxOf(s.at),W=innerWidth,H=innerHeight,sh=ov.querySelectorAll('.cshade'),ring=q('#coachring'),box=q('#coachbox'),hole=q('.chole')
   const put=(e,l,t,w,h)=>{e.style.cssText=`left:${l}px;top:${t}px;width:${Math.max(0,w)}px;height:${Math.max(0,h)}px`}
   ov.classList.toggle('yours',!!s.till);ov.classList.toggle('open',!!s.till&&!b)
   if(b){put(sh[0],0,0,W,b.t);put(sh[1],0,b.b,W,H-b.b);put(sh[2],0,b.t,b.l,b.b-b.t);put(sh[3],b.r,b.t,W-b.r,b.b-b.t);put(ring,b.l,b.t,b.r-b.l,b.b-b.t);put(hole,b.l,b.t,b.r-b.l,b.b-b.t);if(s.till)hole.style.display='none';ring.hidden=false}
   else{put(sh[0],0,0,s.till?0:W,s.till?0:H);for(const k of [1,2,3])put(sh[k],0,0,0,0);hole.style.display='none';ring.hidden=true}
   /* the box: under the frame, or over it, or beside it; failing that, wherever it hides least of it */
   const bw=box.offsetWidth,bh=box.offsetHeight,top=parseFloat(getComputedStyle(ov).paddingTop)+6,end=H-parseFloat(getComputedStyle(ov).paddingBottom)-6,mid=(W-bw)/2,fit=(v,a,z)=>Math.max(a,Math.min(z,v))
   if(!b){box.style.left=mid+'px';box.style.top=(s.high?top:end-bh)+'px';return}
   const cx=fit((b.l+b.r-bw)/2,6,W-bw-6),cy=fit((b.t+b.b-bh)/2,top,end-bh)
   const spots=[[cx,b.b+8],[cx,b.t-8-bh],[b.r+8,cy],[b.l-8-bw,cy],[mid,end-bh],[mid,top]].map(([x,y])=>[fit(x,6,W-bw-6),fit(y,top,Math.max(top,end-bh))])
   const lap=([x,y])=>Math.max(0,Math.min(x+bw,b.r)-Math.max(x,b.l))*Math.max(0,Math.min(y+bh,b.b)-Math.max(y,b.t))
   const [x,y]=spots.reduce((p,c)=>lap(c)<lap(p)?c:p);box.style.left=Math.round(x)+'px';box.style.top=Math.round(y)+'px'}
  function next(){if(over)return;if(++i>=list.length){me.stop('done');return}
   const s=list[i];if(s.on)s.on()
   if(G.B&&G.B.mock)G.B.pin=s.till&&s.at&&s.at.cell||null
   const el=typeof s.at==='string'&&$(s.at);if(el&&(el.closest('dialog')||!el.closest('#gardenHome')))el.scrollIntoView({block:'center'})
   q('#coachtext').textContent=val(s.say);q('#coachn').textContent=(i+1)+' of '+list.length
   const n=q('#coachnext'),k=q('#coachskip');n.hidden=!!s.till;q('#coachgo').hidden=!s.till;n.textContent=i===list.length-1?o.last||'Got it':'Next';k.textContent=o.skip||'Skip'
   place()}
  q('#coachnext').onclick=next;q('#coachskip').onclick=()=>me.stop('skip')
  const live=o.tip?home():null
  timer=setInterval(()=>{const h=home()
   if(o.tip&&(!ov.isConnected||h!==live&&(!live.isConnected||h!==document.body))){me.stop('gone');return}   // its screen has gone, or something opened over it
   if(ov.parentNode!==h)h.append(ov)
   if(o.safe)q('#coachskip').hidden=!o.safe()
   const s=list[i];if(s.till&&s.till())next();else place()},90)
  home().append(ov);addEventListener('resize',place);next()})}

/* ---------------- first-time tips ---------------- */
const TIPS={
 garden:[
  {at:'#gardenViewport',say:'My back garden. The army lives out here, shits out here, and occasionally walks into the fence. Drag the grass to look around. Pinch, or use + and -, to zoom.'},
  {at:'#gardenFunds',say:'What we have got. £ buys garden tat and gear. GM is Genetic Material, which pays for strays and breeding. Both come from going on runs and hurting things.'},
  {at:dock,say:'The big keys. War Room sends a team out. Gene Lab breeds. Records has a file on everybody. Recruit is the stray trap. Sid sells garden tat and gear. Sleep starts a new day.'},
  {at:spot('run'),say:'You can tap the buildings too. My house goes to the war room. Tap any animal to open its file.'},
  {at:key('Settings'),say:'Sound, battle speed and moving the buildings about are in here. So is the full training, if you want me to hold your hand. I will not enjoy it.'}],
 kennel:[
  {at:spot('kennel'),say:'The kennel. Drag one animal onto it, then a second. You get a report on the odds first, so nobody is committed to anything yet. It needs one male and one female.'},
  {at:spot('den'),say:'The rest home, where the old and the dead-ish retire. They can still breed, bless their filthy hearts. It holds six.'}],
 settings:[
  {at:'#gardenMusic',say:'Sound is these three: music, fight sounds, and the birds and drains in the background.'},
  {at:'#gardenSpeed',say:'Battle speed. 2x is for people with somewhere to be.'},
  {at:'#gardenMove',say:'Shove the buildings and decorations about.'},
  {at:'#r-tut',say:'The full training, one lesson at a time, mock battle included. You can also bring these tips back, or shut me up for good.'}],
 arrange:[
  {at:'#gardenViewport',say:'Drag a building or the gate to move it. Tap a decoration to pick it up.'},
  {at:'#arrange',say:'Your Stuff holds everything you own from Sid. Done puts it all down and lets the animals back to their business.'}],
 war:[
  {at:menu(4,197,216,()=>104+2*wr('cy')()),say:'Your team, up to four. Each card shows the class, the level, the chance of it going feral, and a mark for every run it has been on. Three runs and it retires.'},
  {at:menu(4,low(340),216,30),say:'Tap a card, then use these. Class changes its job. Swap brings in somebody else. Remove sends it back to the garden.'},
  {at:menu(4,wr('map'),216,30),say:'When you are happy, or bored, this goes to the map to pick somewhere to ruin.'}],
 warclass:[
  {at:menu(4,205,216,()=>Math.min(5,G.clsKeys().length)*36+2),say:'The jobs. Brawler hits up close, Slinger throws from a distance, Stalker is a fast little murderer, Witch Doctor heals. The small print is what each does to the stats.'},
  {at:menu(4,205,216,()=>Math.min(5,G.clsKeys().length)*36+2),say:'Affinity marks the job that species is naturally good at. It is worth an extra point. Changing class is free, so mess about.'}],
 warbench:[{at:menu(4,205,216,182),say:'Everybody who is at home and fit to go. Tap one to put it in the team. Risk is the chance it comes back from this run feral.'}],
 trap:[
  {at:menu(24,140,176,76),say:'Free food, no catch, apart from the catch. Three strays turn up every day. Tap one to look it over.'},
  {at:menu(6,more(252),212,64),say:'Name, stars, species, class and stats. Stars are how good it was born: one is normal, two is lucky, three is fucking rare.'},
  {at:menu(18,more(318),188,34),say:'This keeps it, for Genetic Material. You get one a day and the other two leave. Sleep for three more. New species turn up here once you have met them on a run.'}],
 records:[
  {at:menu(28,53,168,104),say:'A file on every animal you own, living, retired or stupid. The arrows at the sides go through them.'},
  {at:menu(8,188,208,64),say:'Its stats, how many of its three runs it has used, and how likely it is to go feral. Feral ones sometimes ignore you and bite whoever is closest.'},
  {at:menu(28,286,170,66),say:'Change its class, or open the full dossier for genes and gear. The last key destroys it for Genetic Material. That one is for good, and it asks twice.'},
  {at:menu(7,358,210,26),say:'Elites is the trophy cabinet for local bastards you have beaten. Looks is my wardrobe. It is mostly the wardrobe that matters.'}],
 dossier:[
  {at:menu(6,170,212,34),say:'The full file on one animal. Four tabs: its stats, its genes and mutations, its gear, and its quirks, which are the things wrong with its personality.'},
  {at:menu(8,217,208,130),say:'Whatever the tab says is printed here. If there is more than one page, tap the paper.'},
  {at:menu(16,355,192,66),say:'Change its class here, or send it to the kennel to meet somebody.'},
  {at:menu(0,0,36,34),say:'And this is the way out.'}],
 locker:[
  {at:locker('.rack'),say:'Gear slots. One star gets one slot, two stars two, three stars three. Life is unfair.'},
  {at:locker('.grid'),say:'Your gear box. Tap something to read it. The numbers above change to show what it would do.'},
  {at:locker('footer'),say:'This puts it on. Tap a filled slot to take something off. Gear comes off for free at home, so try things.'}],
 lab:[
  {at:menu(2,214,220,48),say:'The two parents. The arrows change who is in each tank. One male, one female. I do not make the rules. Biology does, and I will be having words with it.'},
  {at:menu(18,281,188,68),say:'The odds of a baby, the chance of it coming out wrong, how long it takes and what it costs. Same species is safest. Mixing them is worse odds and better stories.'},
  {at:menu(4,362,216,37),say:'The kennel report compares their stats side by side.'},
  {at:menu(4,398,216,43),say:'Breed sends them to the kennel. Your first litter is free and always works. After that you pay either way.'}],
 petsheet:[
  {at:'#petsheet .oddsrow, #petsheet .gen',say:'The kennel report. The chance of a baby, the chance of a bad mutation, and how long they will be in there.'},
  {at:'#kids, #petsheet .gen',say:'Guesses at what might come out. Each body part comes from one parent or the other, so read the list at the bottom.'},
  {at:'#psgo, #psx',say:'The gold button shuts the door on them. The other one lets them back out, no harm done.'}],
 nursery:[
  {at:'#nursery canvas',say:'Something has been born. It has a class, stars, stats, and bits of both parents, including any mutations they were daft enough to pass on. It goes straight in the garden.'}],
 world:[
  {at:camp(12,59,296,220),say:'The world. Every padlock is a continent that has not met me yet.'},
  {at:camp(12,282,296,34),say:'How much of it is mine so far. Do not laugh.'},
  {at:camp(15,550,290,56),say:'Tap this, or the continent itself, to see its regions.'}],
 land:[
  {at:camp(10,316,300,142),say:'The three regions, in order. Beat the boss of one to open the next. A black shape is a boss you have not met.'},
  {at:camp(10,458,300,86),say:'Who is going. If somebody looks wrong, the arrow at the top goes back.'},
  {at:camp(15,550,290,56),say:'This starts the run. A run is eight stops and the last one is the boss.'}],
 route:[
  {at:()=>routeMap(),say:'The way through, bottom to top. Every time it forks you choose. You cannot go back, so do not come crying.'},
  {at:()=>routeMap(),say:'Tap any stop to read about it. Crossed bones is a fight, a skull is a harder one that pays better, a heart is a rest, £ is a shop, ? could be anything, a star is a local elite and the crown is the boss.'},
  {at:'#stopinfo',say:'What is waiting at the stop you tapped, and what it pays.'},
  {at:'#sq',say:'Your squad. Damage carries over from one fight to the next. They get about half back when they win.'},
  {at:'#fight',say:'Send them in. The game saves at every stop, so you can close it and come back.'}],
 battle:[
  {at:'#queue',say:'Who goes next, left to right. Fast animals go first, theirs and yours mixed together.'},
  {at:'#boardwrap',say:'On your turn, blue tiles are where it can walk. Tap an enemy to see where it can walk and who it can bite. Tap anything else to find out what it is.'},
  {at:'#zoom',say:'Drag the ground to look around and use these, or a pinch, to zoom. The round one goes back to whoever is up.'},
  {at:'#btns',say:'Tap a move once to read it, then tap a lit target. The numbers on a target are the chance to hit and the damage. A move with no target wants a second tap. If there is a More Moves button, it shows the other moves. Undo takes back a step. End turn passes.'},
  {at:'#ucard',say:'Whoever is up, and how much blood is left in them. Tap it for stats, quirks and mutations.'},
  {at:'#boardwrap',say:'Cars, hydrants, trolleys, mowers and barbecues all do something if you hit them. And you can eat the dead to heal. I insist.'}],
 spoils:[
  {at:spoils('.pay'),say:'What you took: £ for this run, Genetic Material, and experience for me.'},
  {at:spoils('.team'),say:'How everybody is. Winners heal half their health. Anybody who fell is out of the run and will retire.'},
  {at:spoils('footer'),say:'On you go. Level-ups first, then a mutation.'}],
 levelup:[
  {at:acad(10,268,320,250),say:'Somebody has learned something. Pick one of three moves. It says what each does and how many turns it needs between goes.'},
  {at:acad(12,522,316,50),say:'Tap a move, then this. An animal remembers four extra moves. After that, a new one pushes an old one out.'},
  {at:acad(56,570,228,34),say:'Or learn nothing, which is how most of them got here.'}],
 mutation:[
  {at:menu(14,104,196,112),say:'A little gift for winning. Tap a tube to choose a mutation. It lasts for life.'},
  {at:menu(16,218,193,44),say:'What it does is written here. Read it. Some of them have opinions.'},
  {at:menu(6,268,212,79),say:'Then tap who gets it.'},
  {at:menu(34,344,156,43),say:'And inject.'},
  {at:menu(93,388,129,48),say:'Or skip the science and take snacks, which heals the whole squad to full.'}],
 shop:[
  {at:van(115,700,680,520),say:'Sid. Do not ask him where it came from. Tap a thing to read about it.'},
  {at:van(60,600,790,90),say:'The £ from this run. Whatever you do not spend comes home with you.'},
  {at:van(45,1470,818,140),say:'Choose Animal buys it, once you have said who it is for. Snacks work straight away. Gear is kept after the run.'},
  {at:van(45,1610,818,106),say:'Leave when he starts talking about his van.'}],
 event:[
  {at:comms(12,220,296,80),say:'What they have found. Tap here if there is more to read.'},
  {at:comms(11,328,298,206),say:'What you can do about it. Tap one to choose it, then tap it again to go through with it. There is no undoing a bad idea.'},
  {at:comms(16,544,290,58),say:'The squad and the money. Some choices cost one or the other.'}],
 rest:[{at:'#restCanvas',say:'A rest stop. Everybody heals to full, nobody learns a thing. Let them talk shit for a minute, then press Back to Map.',cv:[2,2,220,406,224,410]}],
 nigel:[
  {at:'#rhl',say:'Nigel flies one animal home and brings a fresh one out. Pick one of each. It uses up a run for both of them.'},
  {at:'#rhgo',say:'£20 a go, once a run. Or say no thanks and keep your dignity.'}],
 defeat:[
  {at:debrief('.team'),say:'That went badly. Anybody who fell is carried home and retires, but they can still breed. The survivors come back with a run on the clock.'},
  {at:debrief('.money'),say:'You keep the £, the Genetic Material and the experience. Losing still pays. Do not tell the others.'}],
 victory:[
  {at:'#debrief',say:'A whole region, mine. The £, the Genetic Material and the experience all go in the bank, and any new species you met can now turn up at the trap.'}],
 resume:[
  {at:'#fight',say:'You left in the middle of a run. This carries on from the last stop. If it was a fight, it starts again.'},
  {at:'#calloff',say:'Or give up. Everybody still standing comes home, but the run counts and the takings are lost.'}],
 tower:[
  {at:'#research .iv-bar',say:'Tech Points and £. A project costs both. I earn a point with every level, because I am the one doing the work.'},
  {at:'#research .iv-level',say:'My level, and how far to the next one. Winning, new species and new allies all count.'},
  {at:'#research .iv-row',say:'Six branches. Tap one to see what is in it.'}],
 tree:[
  {at:'#rtree',say:'Tap a project to read it. A padlock means something above it comes first. It scrolls.'},
  {at:'#research .iv-card',say:'What it does and what it costs. Everything here works for the whole army, for good.'},
  {at:'#rfund',say:'And this pays for it.'}],
 museum:[
  {at:mus(8,44,344,54),say:'The Baron\'s museum. One side for bosses, the other for the dear departed.'},
  {at:mus(8,100,344,308),say:'Beat a boss five times and he gets stuffed. The arrows go along the plinths.'},
  {at:mus(8,452,344,200),say:'The plaque says who they were and how they went. Animals from the rest home can stand here for good.'}],
 shed:[
  {at:'#shed .sh-tabs',say:'Sid\'s Garden Clearance. Decorations for the garden, sorted by what they help with.'},
  {at:'#shed .sh-grid',say:'Tap one to read it. Most of them have a perk, like better breeding odds or cash at the start of a run. You buy a design once and can put down as many as you like.'},
  {at:'#shed [data-k=perks]',say:'Six perks can be on at a time, two of each kind. Switch them here.'},
  {at:'#shed [data-k=arrange]',say:'Arrange moves things about. My Storage is what you already own.'},
  {at:'#shed [data-k=bins]',say:'And his bins, which have gear in them. And bin juice.'}],
 sheditem:[
  {at:'#shed .sh-sheet',say:'What it is, how much lawn it needs, and what its perk changes.'},
  {at:'#shed [data-k=buy], #shed [data-k=place], #shed .sh-sheet .y',say:'Buy it here and it goes straight into the garden for you to place. The perk only works while it is on the lawn and switched on.'}],
 perks:[{at:'#shed .sh-list',say:'Every perk you have on the lawn. Six on at once, two from each kind. Extra copies of the same thing add nothing but clutter.'},
  {at:'#shed .sh-box',say:'What they add up to.'}],
 bins:[
  {at:'#shed .bn-row',say:'Three bins. Each opens for one piece of gear, and the dearer the bin, the better the chance of rare or legendary.'},
  {at:'#shed .bn-in',say:'What could be in there today. Tap a piece to see all three grades of it. The stock changes every few runs.'},
  {at:'#shed .bn-line, #shed .sh-none',say:'Three the same make one of the next grade up. They have to be in the gear box, not on somebody.'}],
 elites:[{at:'#cabinet canvas',say:'The Elite Collection. Every region has a local bastard near the end. Beat one for the first time and you get to keep something of theirs. Tap a shelf to read it.'}],
 looks:[
  {at:'#faces .grid',say:'Every version of me. Tap one to see how it is earned.'},
  {at:'#faces section',say:'Once you have it, put it on me here. It changes nothing except morale. Mine.'}],
 resthome:[
  {at:'#rhl',say:'The rest home is full. Pick who goes. Each one says what it is worth in Genetic Material.'},
  {at:'#rhgo',say:'This does the deed. There is no undoing it, and they do look at you.'}],
 station:[{at:'#rhgo',say:'Nigel\'s Transport. Once a run, at a rest stop, he will fly one animal home and a fresh one out. For Africa, start from the war room.'}],
 surgery:[
  {at:'#surg .sg-text',say:'Dr. Malcolm. One operation in five goes wrong, and the patient misses the next run. He says that is quite good.'},
  {at:'#surg .sg-desk',say:'He can move a mutation to somebody else, swap one for a surprise, or fit a body part from the rest home. The price is on each button.'}]
}
TIPS.rest[0].at=()=>art('#restCanvas',2,2,220,406,224,410)
TIPS.nursery[0].at=()=>art('#nursery canvas',2,2,236,428,240,432)

const seen=()=>{const b=G.BANK;return b.tut=b.tut||{v:2}}
let due=0,dueKey=''
/* Called at the end of every screen. It waits a moment, so the screen is drawn before anything on it is pointed at. */
function tutor(key){const b=G.BANK,old=b.tut
 if(!b.mock&&old&&old.school&&!old.cov){old.cov=1;for(const i in old.school)taught(old,i);G.saveTut()}   // lessons finished before 2026-12-28 count too
 if(!TIPS[key]||b.mock||b.tut&&(b.tut.off||b.tut[key])||cur&&cur.key===key)return
 if(dueKey===key&&due)return
 clearTimeout(due);dueKey=key;due=setTimeout(function look(tries){due=0
  if(G.BANK!==b||b.tut&&(b.tut.off||b.tut[key])||cur)return
  if(!boxOf(TIPS[key][0].at)){if((tries||0)<8){dueKey=key;due=setTimeout(look,250,(tries||0)+1)}return}
  play(TIPS[key],{tip:true,key}).then(how=>{if(how==='gone'||G.BANK!==b)return;seen()[key]=1;G.saveTut()})},260)}
const hush=()=>{clearTimeout(due);due=0;if(cur&&cur.key)cur.stop('gone')}

/* ---------------- the training: a pretend save ---------------- */
/* While a lesson runs, BANK is a made-up save marked mock. saveBank, keepRun and checkFaces in index.html leave a mock save alone, so the phone
   keeps the player's own exactly as it was: closing the game in the middle of a lesson loses nothing. */
let real=null
const LEFT={left:true}   // thrown to get out of a lesson from anywhere
function pretend(){const pets=[['dog','M','brawler'],['rat','F','slinger'],['cat','F','quack'],['pigeon','M','stalker'],['dog','F','brawler']].map(([sp,sex,cls])=>{
  const a=G.recruit(sp);return Object.assign(a,{sex,cls,quirks:[],muts:[],flags:{},gear:[],age:undefined,runs:0})})
 pets.forEach(a=>{delete a.age;G.giveAge(a)})
 return Object.assign(G.freshBank(),{mock:true,cat:G.CAT,day:3,pounds:120,gm:60,seen:['raccoon','hedgehog'].filter(k=>G.SP[k]),den:pets,tut:{v:2,off:1},places:[0,1,2,3],avatars:JSON.parse(JSON.stringify(G.BANK.avatars||null))||undefined})}
function enter(){hush();if(!veil){veil=document.createElement('div');veil.id='coachveil';document.body.append(veil)}cover(true);if(!real)real={bank:G.BANK,region:window.ROE_REGION};window.ROE_REGION=0;G.gardenOpen=true;G.BANK=pretend();G.RUN=null;G.syncNames()}
function leave(){if(!real)return;const r=real;real=null;cover(false);if(cur)cur.stop('gone');document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 G.BANK=r.bank;window.ROE_REGION=r.region;G.RUN=null;G.B=null;G.score.regionSound(null);G.syncNames()}
/* It is safe to walk out at any point except in the middle of a fight's own business. */
const settled=()=>!$('#board')||!G.B||!!(G.B.turn&&!G.B.turn.busy)
/* Between one explanation and the next the screen is covered by a clear sheet, so a stray tap can't take a turn or open a door behind Onyx's back. */
let veil=null
const cover=on=>{if(veil)veil.hidden=!on}
async function show(...steps){const bank=G.BANK;cover(false);const how=await play(steps.flat(),{skip:'Leave',last:'Right',safe:settled});if(real)cover(true);if(how!=='done'||G.BANK!==bank)throw LEFT}
function till(fn,ms=60000){const bank=G.BANK,t0=performance.now();return new Promise((ok,no)=>{const t=setInterval(()=>{
  if(G.BANK!==bank){clearInterval(t);no(LEFT)}else if(fn()){clearInterval(t);ok()}else if(performance.now()-t0>ms){clearInterval(t);no(Error('The lesson got stuck'))}},80)})}
const nap=ms=>{const t=performance.now();return till(()=>performance.now()-t>ms)}
const inRoom=n=>()=>!!$('#menu')&&peek().room===n,atHome=()=>!!$('#garden')
const say=(text,at,o)=>({say:text,at,...o}),go=(text,at,done,o)=>({say:text,at,till:done,...o})
const pushed=k=>()=>G.B&&G.B.turn&&G.B.turn.ab===k

const LESSONS=[
 {n:'The garden',tips:'garden settings dossier',d:'Getting about, files and sleeping',async run(){
  G.homeScreen();await till(atHome);await nap(400)
  const v0=$('#garden')._view(),still=()=>{const v=$('#garden')?._view();return!v||Math.hypot(v.x-v0.x,v.y-v0.y)<25&&Math.abs(v.w-v0.w)<4}
  const day=G.BANK.day
  await show(
   say('Right, sit down. This is practice. None of it is real and none of it counts. Your own garden is exactly where you left it.'),
   say('This is where the army lives when it is not dying for me.','#gardenViewport'),
   Wide.roomy?say('You can drag the grass to look around, and pinch to zoom.','#gardenViewport'):go('Drag the grass to have a look around.','#gardenViewport',()=>!still()),
   say('£ and GM. Money, and Genetic Material, which is what is left when you squeeze something. You earn both on runs. You will never have enough of either.','#gardenFunds'),
   go('Tap an animal. Any of them. They love it.','#gardenViewport',inRoom(4)))
  await nap(300)
  await show(
   say('Its file. Health is how much it can take. Attack and Defence are what you think. Speed is who goes first, Move is how far it walks, and Luck is how often it hits something soft.',menu(8,217,208,130)),
   go('The tabs along the middle have the rest. Tap Genes.',menu(61,170,54,34),()=>peek().tab===1),
   say('Its body parts and mutations. Heads, legs and tails all do something, so a dog with a pigeon\'s arse is not just for show.',menu(8,217,208,130)),
   go('Now get out of here with the arrow in the corner.',menu(0,0,36,34),atHome))
  await nap(500)
  await show(
   go('Everything else is on the big keys. Try the War Room.',key('War Room'),inRoom(0)),
   say('This is where every run starts. You will be back here in lesson three. Try not to touch anything.'),
   go('Back is always up in this corner.',menu(0,0,60,26),atHome))
  await nap(500)
  await show(
   go('Sleep starts a new day. New strays turn up and everybody gets a day older. Go on.',key('Sleep'),()=>$('#gardenSleep')?.open),
   go('Say good night.','#confirmSleep',()=>!$('#gardenSleep')?.open))
  await till(()=>G.BANK.day>day&&atHome(),40000);await nap(600)
  await show(
   say('Morning. That is day '+G.BANK.day+', and there are three new idiots at the gate.','#gardenViewport'),
   say('The cog has the sound, the battle speed, moving buildings about, and all of this training again.',key('Settings')),
   say('The game saves itself as you go. That is the garden. You may now consider yourself a gardener.'))}},

 {n:'The mock battle',tips:'battle spoils levelup mutation',d:'A pretend fight, one step at a time',async run(){await mockBattle()}},

 {n:'Going on a run',tips:'war warclass world land route shop event rest',d:'Picking a team, the map, shops and strange things',async run(){
  G.menuScreen(0);await till(inRoom(0));await nap(300)
  await show(
   say('The War Room. A run starts with up to four animals. These are yours.',menu(4,197,216,()=>104+2*wr('cy')())),
   go('Tap the second card.',menu(113,197,107,()=>52+wr('cy')()),()=>peek().slot===1),
   go('Everybody needs a job. Have a look with Class.',menu(4,low(340),74,30),()=>peek().view==='class'),
   say('Four to start with. You will meet others out there, and not politely. Affinity is the one it was born for.',menu(4,205,216,146)),
   go('Keep what it has. Close this.',menu(157,175,63,30),()=>peek().view!=='class'),
   say('An animal can go on three runs, then it retires. After the first, each one risks it going feral, and a feral animal bites whoever is nearest. Friends included.',menu(4,197,216,()=>104+2*wr('cy')())),
   go('Off we go. Open the map.',menu(4,wr('map'),216,30),()=>!!$('#campcv')))
  await nap(500)
  await show(
   say('Planet Earth, currently under the wrong management. We start with Europe, because it is nearest.',camp(12,59,296,220)),
   go('Have a closer look.',camp(15,550,290,56),()=>G.campView()==='europe'),
   say('Three regions, each with a boss. Beat one and the next opens.',camp(10,316,300,142)),
   go('The Suburbs, then. Go in.',camp(15,550,290,56),()=>!!$('#routemap')))
  plainRoute();G.RUN.pounds=40;G.routeScreen();await nap(400)
  await show(
   say('A run is eight stops, bottom to top. When the path forks you choose, and you never go back.',()=>routeMap()),
   say('This says what is at the stop and what it pays. Tap other stops on the map to read about those too.','#stopinfo'),
   say('Out there you will find fights, skulls, which are harder fights with better loot, hearts for a rest, £ for a shop and ? for God knows what. Stop seven is an elite. Stop eight is the boss.','#rtLegend'),
   say('Your squad. They keep their injuries from one stop to the next, so keep an eye on this.','#sq'),
   go('This time I have put a shop first. Go shopping.','#fight',()=>!!$('#sidc')))
  await nap(700);const cash=G.RUN.pounds
  await show(
   say('Sid\'s Corner Shop, which is a van. He sells snacks, tonics and gear.',van(115,700,680,520)),
   say('You spend the £ you picked up on this run. I have given you forty. I want it noted that it hurt.',van(60,600,790,90)),
   go('The one with the yellow corners is chosen. Buy it.',van(45,1470,818,140),()=>!!$('#sidkeys [data-k=animal0]')||G.RUN.pounds<cash),
   go('And who is it for?',van(118,712,676,416),()=>G.RUN.pounds<cash),
   say('Lovely. Snacks and tonics are used at once. Gear stays on after the run.',van(115,700,680,520)),
   go('Leave before he shows you his rash.',van(45,1610,818,106),()=>!!$('#routemap')))
  await nap(400)
  await show(
   go('Next is a question mark. It could be anything. Go and look.','#fight',()=>!$('#routemap')),
   go('Tap to go through what they say.',null,()=>!!$('#commscv'),{high:true}))
  await nap(400)
  await show(
   say('Field Comms. What they have found is at the top.',comms(12,178,296,122)),
   go('And here is what you can do about it. Tap one to choose it, then again to go through with it.',comms(11,328,298,206),()=>!!$('#pickA button, #pa .card')),
   go(()=>$('#pa .card')?'They have found something. Tap who gets it.':'And that is what happened. Carry on.',comms(11,328,298,206),()=>!$('#pa .card')&&!$('#commscv')||!!$('#pickA button')&&!$('#pa .card'),{at:()=>$('#pa .card')?art('#commscv',16,544,192,56,320,620):art('#commscv',11,328,298,206,320,620)}),
   go('Carry on.',comms(11,468,298,60),()=>!$('#commscv')))
  await till(()=>!!$('#routemap'));await nap(400)
  await show(go('A heart, at last. That is a rest stop. Everybody heals to full.','#fight',()=>!!$('#restCanvas')))
  await nap(1200)
  await show(
   say('Listen to them. Heroes. Tap what they say to hurry them up.',()=>art('#restCanvas',7,194,210,65,224,410)),
   go('Then back to the map.',()=>art('#restCanvas',9,372,206,30,224,410),()=>!$('#restCanvas')))
  await till(()=>!!$('#routemap'));await nap(400)
  await show(
   say('From here it is fighting, which you did in lesson two. After each win somebody gets a mutation, and sometimes a new move.',()=>routeMap()),
   say('The run ends when you beat the boss or lose everybody. Either way the £ and Genetic Material come home. The fallen retire. The rest have used one of their three runs.'),
   say('It saves at every stop, so you can close the game in the middle and carry on later. That is a run.'))}},

 {n:'Building an army',tips:'trap records dossier locker',d:'Strays, files, classes and gear',async run(){
  G.BANK.gm=90;G.BANK.gearBox=G.GEAR.filter(x=>x.id&&!x.heir).slice(0,2).map(x=>x.id)
  G.menuScreen(1);await till(inRoom(1));await nap(2200)
  const n=G.BANK.den.length
  await show(
   say('The Free Food gate. Hungry strays walk in, shutters come down. It is technically a gift.',menu(24,140,176,76)),
   go('Three a day. Tap the one on the right to have a look at it.',menu(141,140,60,84),()=>peek().gate===2),
   say('Its stars, species, class and stats. More stars, better stats and more room for gear. Most have one.',menu(6,more(252),212,64)),
   go('You may keep one a day. Take it. I am paying.',menu(18,more(318),188,34),()=>G.BANK.den.length>n))
  await nap(3400)
  await show(say('Welcome to the war, you poor bastard. It goes straight in the garden, which holds twelve.',menu(6,28,212,()=>peek().H-34)))
  G.menuScreen(2);await nap(400)
  const f=peek().file
  await show(
   say('Records. Every animal has a file. This is where you go to find out who the hell somebody is.',menu(28,53,168,104)),
   go('The arrows go through them. Try the right one.',menu(196,84,28,48),()=>peek().file!==f),
   say('Change Class gives it another job. It is free, so try things. Destroy turns it into Genetic Material, for good. It asks twice, because some of you are soft.',menu(28,286,170,66)),
   go('Open the full dossier.',menu(28,309,170,22),inRoom(4)))
  await nap(400)
  await show(go('This time tap Gear.',menu(112,170,52,34),()=>!!$('#locker')))
  await nap(400);const pet=peek().a
  await show(
   say('Its gear slots. One per star.',locker('.rack')),
   say('Your gear box. You find gear in tough fights, at Sid\'s van and in his bins. The one with the bright edge is chosen, and what it does is written underneath.',locker('.grid')),
   go('Put it on.',locker('footer'),()=>(pet.gear||[]).length>0),
   say('Very fetching. Tap a filled slot to take it off again. If the animal dies or retires, its gear comes back to the box.',locker('.rack')),
   go('Shut the locker.',locker('.exit'),()=>!$('#locker')))
  await nap(300)
  await show(
   say('Quirks is what is wrong with its personality. Some help, some very much do not.',menu(164,170,54,34)),
   say('So: strays from the trap, a job for each, gear on their backs. That is an army. A shit one, but we all start somewhere.'))}},

 {n:'Breeding',tips:'kennel lab petsheet nursery',d:'The gene lab, the kennel and what comes out',async run(){
  G.homeScreen();await till(atHome);await nap(500)
  await show(
   say('The kennel. You can drag two animals onto it, one after the other, and it will tell you the odds.',spot('kennel')),
   go('Or do it properly. Open the Gene Lab.',key('Gene Lab'),inRoom(3)))
  await nap(400)
  await show(
   say('One in each tank. You need a male and a female. The arrows on these plates change who is in there. Retired animals can breed too.',menu(2,214,220,48)),
   say('The odds. Same species is safest. Same family, two mammals for example, is worse. A mammal with a pigeon is a long shot with a good chance of something extra growing on it.',menu(18,281,188,68)),
   go('The report compares their stats. Have a look.',menu(4,362,216,37),()=>peek().report),
   say('The young take each body part from one parent or the other, and can inherit moves and mutations. So breed your best, and keep the ones with the good legs.',menu(18,281,188,68)),
   go('Back to the odds.',menu(4,362,216,37),()=>!peek().report),
   go('The first litter is free and always works. After that you pay, whether anything comes out or not. Go on, dim the lights.',menu(4,398,216,43),()=>!!G.BANK.kennel))
  G.BANK.kennel.until=Date.now()+7000
  if(!atHome())G.homeScreen();await till(atHome)
  await show(say('If the kennel is rocking, do not come knocking. It is usually about half a minute. I have hurried them along.',spot('kennel')))
  await till(()=>!!$('#nursery')||$('#petsheet')?.open,30000);await nap(3200)
  await show(
   say('It is alive. It has a class, stars and stats like any other, and a lot of your fluff on it.',()=>$('#nursery')&&TIPS.nursery[0].at()),
   say('This button shows which bit came from which parent.',()=>art('#nursery canvas',6,393,112,33,240,432)),
   go('Continue, before it wants feeding.',()=>art('#nursery canvas',123,393,111,33,240,432),()=>!$('#nursery')&&!$('#petsheet')?.open))
  await till(atHome);await nap(400)
  await show(
   say('Animals get old. They retire after three runs, or when they fall in battle, and live at the rest home, where they can still breed. It holds six, then you have to choose who goes.',spot('den')),
   say('So the trick is this. Send them out, bring them home, breed the good ones, and send the children out instead. I believe it is called parenting.'))}},

 {n:'Sid\'s garden shop',tips:'shed sheditem perks bins arrange',d:'Decorations, perks and gear bins',async run(){
  Object.assign(G.BANK,{pounds:600,gearBox:[]})
  G.homeScreen();await till(atHome);await nap(500)
  await show(go('Now Sid. This is his garden shop, not the van.',key('Sid\'s'),()=>!!$('#shed')))
  await nap(400)
  await show(
   say('Decorations. Most have a perk: better odds in the kennel, cash at the start of a run, a bit of healing. The tabs sort them by what they help with.','#shed .sh-grid'),
   go('Tap the first one.','#shed .sh-card',()=>!!$('#shed .sh-sheet')),
   go('Read it, then buy it.','#shed [data-k=buy]',()=>!!$('#arrange')&&!$('#arrange').hidden,{if:()=>true}))
  await nap(500)
  await show(
   go('It goes straight in the garden. Tap or drag on the grass to choose a place, then press Place.',()=>null,()=>$('#garden')?._ed.ED.ghost==null,{high:true}),
   go('Lovely. Done puts everything down.','#arrange [data-k=done]',()=>!$('#arrange')||$('#arrange').hidden))
  await nap(300);G.shedScreen();await nap(300)
  await show(
   say('Perks lists what is on the lawn. Six can be switched on at once, two of each kind.','#shed [data-k=perks]'),
   go('Now the good bit. Open his bins.','#shed [data-k=bins]',()=>!!$('#shed .bn-row')),
   say('Each bin has one piece of gear in it. The dearer the bin, the better the odds. Blue is rare, gold is legendary.','#shed .bn-row'),
   go('Kick the cheap one open. It is not your money.','#shed [data-k=bin0]',()=>!!$('#shed .bn-open')),
   go('Watch. Or tap it if you have no patience.','#shed .bn-open',()=>!!$('#shed [data-k=binsback]')),
   say('Straight in the gear box. Three of the same piece can be combined into the next grade up.','#shed .sh-sheet'))
  G.homeScreen();await till(atHome);await nap(500)
  await show(
   say('There are other things to unlock. I will explain each one when you get it, and not a moment before.','#gardenViewport'),
   say('That is all you need to know. Go and take the world. I will be here, in a warm patch.'))}},

 /* Only on the list once the Landlord has been beaten and the tower is open (Marley 2026-12-27: nothing is explained before it is unlocked). */
 {n:'The Ivory Tower',tips:'tower tree',d:'Research projects',need:'landlord',async run(){
  Object.assign(G.BANK,{allies:['landlord'],instSeen:true,xp:4000,pounds:600})
  G.researchScreen();await till(()=>!!$('#research'));await nap(400)
  const has=()=>Object.keys(G.BANK.tech||{}).length
  await show(
   say('The Ivory Tower. The Landlord works for me now, and this is what he does all day.','#research .iv-pad'),
   say('A project costs Tech Points and £. I earn a point every time I gain a level, from winning, meeting new species and making allies.','#research .iv-bar'),
   go('Six branches. Open the first.','#research .iv-row',()=>!!$('#rtree')),
   say('The top ones come first and unlock the ones below. Everything works for the whole army, for good.','#rtree'),
   say('What it does, and what it costs.','#research .iv-card'),
   go('Fund it.','#rfund',()=>has()>0,{if:()=>true}),
   go('Science. Now go back.','#rback',()=>!$('#rtree')),
   go('And back to the garden.','#rback',atHome))}}]

/* Lesson three's route: a shop, then a ?, then a rest, whichever way it forks */
function plainRoute(){const m=G.RUN.map,ev=G.EVENTS.find(e=>e.id==='picnic')||G.EVENTS.find(e=>e.rg==null)
 m.slice(0,3).forEach((row,r)=>row.forEach(nd=>{for(const k of ['F','foes','foes2','goal','rare','lootN'])delete nd[k]
  if(r===0)Object.assign(nd,{type:'shop',title:'The corner shop',stock:['kebab','tonic','wrap'].filter(id=>G.SUPPLY.some(x=>x.id===id)),gear:G.GEAR[0].id})
  else if(r===1)Object.assign(nd,{type:'event',title:'Something odd',ev:ev.id})
  else Object.assign(nd,{type:'rest',title:'Rest stop'})}))}

/* ---------------- the mock battle ---------------- */
/* Three of the pretend animals against three volunteers in the back garden, on fixed squares with fixed speeds. B.mock (index.html) makes your
   attacks always hit, keeps your animals from dying, and stops the enemy using the scenery. */
async function mockBattle(){
 const [dog,rat,cat]=G.BANK.den,sq=[dog,rat,cat];dog.sp='dog'
 G.beginRun(sq,false,0);const nd=G.RUN.map[0][0]
 for(const k of ['goal','foes2','rare','lootN'])delete nd[k]
 Object.assign(nd,{type:'fight',place:0,variant:0,title:'The back garden',foes:[['rat',12,14],['pigeon',16,13],['rat',14,14]]})
 Object.assign(nd.F,{boss:false,elite:null,tough:false});G.RUN.node=nd;nd.visited=true
 G.startBattle(nd)
 const B=G.B;B.mock=true
 const [D,R,C]=B.units.filter(u=>u.side==='p'),[barry,sandra,colin]=B.units.filter(u=>u.side!=='p')
 const set=(u,x,y,spd,mov)=>{Object.assign(u,{x,y,dx:x,dy:y});Object.assign(u.s,{spd,mov,luck:0})}
 set(D,9,14,20,4);set(R,9,15,17,5);set(C,9,13,11,4);set(barry,12,14,14,3);set(sandra,17,13,8,5);set(colin,14,14,3,3)
 for(const [u,n] of [[barry,'Barry'],[sandra,'Sandra'],[colin,'Colin']]){u.name=n;u.xm=[];u.sm=null;u.s.atk=1;u.s.def=0;u.flags={};u.gim=null}
 sandra.s.hp=sandra.hp=9;colin.s.hp=colin.hp=4
 D.s.hp=Math.max(D.s.hp,16);D.hp=D.s.hp-9
 const nod=()=>{colin.skip=1;colin.skipWhy='snoring'};nod()
 /* Barry has just enough health to live through one bite and not a brick as well */
 {const at=[D.x,D.y];D.x=11;const g=G.guess(D,barry,'attack');[D.x,D.y]=at;barry.s.hp=barry.hp=g.hi+2}
 const turn=u=>()=>B.turn&&B.turn.u===u&&!B.turn.busy,look=(x,y)=>{const [cx,cy]=G.isoMid(x,y);Object.assign(B.cam,{x:cx,y:cy,free:true})}
 const move=k=>()=>$(`#btns [data-ab="${k}"]`)||$('#btns [data-ab=more]')
 await till(turn(D));look(11,14);await nap(500)
 await show(
  say('Your first fight. Three volunteers have agreed to be beaten up. I did not tell them that bit.'),
  say('The order everybody goes in, left to right. Speed decides it. '+D.name+' is up first.','#queue'),
  say('Theirs. Barry is nearest. Sandra is behind him. Colin is asleep by the lawn mower.',beast(barry)),
  go('Tap Barry to see what he can do.',beast(barry),()=>B.inspect===barry),
  say('Red tiles are where he can walk next turn. Outlined tiles are what he can bite. Do that with every enemy, before you stand somewhere stupid.','#boardwrap'),
  go('Now this card. It shows whoever is up, or whoever you tapped. Tap it for the small print.','#ucard',()=>!$('#udetail').hidden),
  go('Stats, quirks, mutations, the lot. Tap it to shut it.','#udetail',()=>$('#udetail').hidden),
  say('Drag the ground to look around. Pinch, or use + and -, to zoom. The round button goes back to whoever is up.','#zoom'),
  go('Blue tiles are where '+D.name+' can walk. Tap this one, right next to Barry.',tile(11,14),()=>D.x===11&&D.y===14&&turn(D)()),
  go('Changed your mind? You can take a step back, as long as you have not hit anybody yet. Tap Undo.',move('undo'),()=>D.x===9),
  go('Good. Now go back in there like you mean it.',tile(11,14),()=>D.x===11&&turn(D)()),
  say('Its moves. The first is a plain bite. The others come from its species and its class. Tap one and it tells you what it does.','#btns'),
  go('Tap a move to read it. Start with the first.',move('attack'),pushed('attack')),
  say('The numbers on Barry are the chance to hit and the damage. Red means it would finish him off. In here you never miss, because I have nailed their feet down.',beast(barry)),
  go('Bite him.',beast(barry),()=>barry.hp<barry.s.hp||barry.dead))
 await till(turn(R));look(10,15);await nap(500)
 await show(
  say('Every turn is one walk and one action, in whichever order you like. When both are done, the turn ends by itself.'),
  say(R.name+' next. A Slinger, so it throws things from up to four tiles away and need not go near anybody.',beast(R)),
  go(()=>$('#btns [data-ab=lob]')?'Tap Lob.':'This one knows more moves than there are buttons. Tap More Moves until you see Lob, then tap that.',move('lob'),pushed('lob')),
  go('And throw it at Barry\'s stupid face.',beast(barry),()=>barry.dead))
 await till(()=>turn(R)());look(11,16);await nap(400)
 await show(
  say('Barry is down. Leave him there. Bodies are useful.',tile(12,14)),
  go(R.name+' still has a walk left. Put it here. I have an idea.',tile(12,17),()=>R.x===12&&R.y===17))
 await till(turn(C));look(10,14);await nap(500)
 await show(
  say(C.name+' is a Witch Doctor. It can bite, but mostly it keeps the others alive by being sick on them.',beast(C)),
  say(D.name+' was hurt before we started. It fell off a shed. You have to stand next to somebody to heal them.',beast(D)),
  go('So walk here.',tile(11,13),()=>C.x===11&&C.y===13&&turn(C)()),
  go('Tap Regurgitate.',move('regurg'),pushed('regurg')),
  go('And treat '+D.name+' to a warm meal.',beast(D),()=>B.turn?.u!==C||B.turn.acted))
 await till(()=>B.cur===sandra||B.round>1);look(13,13)
 await till(turn(D),30000);nod();look(11,14);await nap(400)
 await show(
  say('That was their go. Sandra came over and took a nibble. When the queue runs out, a new round starts and everybody goes again.','#queue'),
  ...(G.targetsFor(D,'eat').length?[
   go('Now. Barry is right there, going cold. Tap Eat.',move('eat'),pushed('eat')),
   go('And eat him. It heals. It also sends a message.',()=>{const t=B.turn&&B.turn.targets[0];return t?G.tileBox(t.x,t.y):null},()=>!B.turn||B.turn.acted||B.turn.u!==D)]:[]),
  go('You do not have to use everything. End Turn passes to the next in the queue.',move('end'),()=>!B.turn||B.turn.u!==D))
 await till(turn(R),30000);look(14,15);await nap(500)
 await show(
  say('Remember '+R.name+'? That is a lawn mower. And that is Colin, dreaming about cheese.',tile(14,16)),
  go('Tap the mower to read what it does.',tile(14,16),()=>/mower/i.test(B.log||'')),
  go('Things roll away from whoever hits them, so stand on the far side of it, here.',tile(14,17),()=>R.x===14&&R.y===17&&turn(R)()),
  go('Tap the plain attack.',move('attack'),pushed('attack')),
  go('Then the mower. Good night, Colin.',tile(14,16),()=>colin.dead||B.turn?.acted||B.turn?.u!==R))
 B.cam.free=false;await till(()=>turn(C)()||turn(D)()||B.over,30000);await nap(300)
 if(!B.over)await show(
  say('Hydrants, trolleys, parked cars and barbecues all do something. Tap anything that looks fun.'),
  say('That leaves Sandra, and I have a nap booked. Finish her off yourself. Use whoever you like, however you like.',beast(sandra)))
 cover(false);await till(()=>B.over,900000);cover(true)
 await till(()=>!!$('dialog[aria-label="Battle victory and loot"]'),20000);await nap(1500)
 for(const a of G.RUN.squad)a.pend=a===dog?1:0
 await show(
  say('Victory. £ for this run, Genetic Material, and experience for me.',spoils('.pay')),
  say('Everybody who won gets half their health back. In a real fight, anybody who falls is out for the rest of the run and retires.',spoils('.team')),
  go('Carry on.',spoils('footer'),()=>!$('dialog[aria-label="Battle victory and loot"]')))
 await till(()=>!!$('#acadcv'));await nap(400)
 await show(
  say(dog.name+' has gone up a level, so it learns a move. Fighting is how they get experience, and finishing somebody off gets them more.',acad(10,108,320,62)),
  go('Pick one, then press the gold button. Or learn nothing. I would.',acad(10,268,320,338),()=>!$('#acadcv')))
 await till(()=>!!$('#menu')&&peek().room===5);await nap(400)
 await show(
  say('And after every win, a mutation. There are dozens, and they last for life.',menu(14,104,196,112)),
  go('Tap a tube.',menu(14,104,196,112),()=>peek().disp?.choice>=0),
  say('This is what it does to them.',menu(16,218,193,44)),
  go('Now tap somebody.',menu(6,268,212,79),()=>peek().disp?.pad>=0),
  go('And inject. The Snacks button skips the science and heals everybody instead.',menu(4,344,216,94),()=>!$('#menu')||peek().room!==5||!peek().disp))
 await till(()=>!!$('#routemap'));await nap(300)
 await show(say('Then it is on to the next stop, a bit tougher and a lot uglier. That is a fight. The real ones hit back.',()=>routeMap()))}

/* ---------------- choosing a lesson ---------------- */
const doneOf=()=>seen().school||{}
/* A finished lesson has already explained these screens, so their first-time tips are not shown as well (Marley 2026-12-28). */
const taught=(t,i)=>LESSONS[i]&&LESSONS[i].tips.split(' ').forEach(k=>t[k]=1)
/* a lesson about something locked stays off the list until the player has it */
const has=i=>!LESSONS[i].need||(G.BANK.allies||[]).includes(LESSONS[i].need),after=i=>LESSONS.findIndex((_,k)=>k>i&&has(k))
/* A pop-up in the garden's own style. rows: [label, small print, what it does, class] */
function sheet(title,words,rows){const dlg=document.createElement('dialog');dlg.className='sheet';dlg.id='school'
 dlg.innerHTML='<div class="card on"><div class="shead"><span></span><div class="nm title"></div></div><p></p><div class="srows"></div></div>'
 dlg.querySelector('.shead span').appendChild(G.bigOnyx(1.3,1));dlg.querySelector('.title').textContent=title;dlg.querySelector('p').textContent=words
 rows.forEach(([n,d,fn,c])=>{const b=document.createElement('button');b.type='button';b.className='ab '+(c||'');b.textContent=n;if(d){const s=document.createElement('small');s.textContent=d;b.append(s)}
  b.onclick=()=>{dlg.close();dlg.remove();fn()};dlg.querySelector('.srows').append(b)})
 dlg.oncancel=e=>e.preventDefault();($('#gardenHome')||document.body).append(dlg);dlg.showModal();dlg.scrollTop=0;if(document.activeElement)document.activeElement.blur()}
function training(){hush();const d=doneOf(),off=!!seen().off,next=LESSONS.findIndex((_,i)=>!d[i]&&has(i))
 sheet('TRAINING','Practice only. Nothing you do in a lesson touches your real garden.',[
  ...LESSONS.map((l,i)=>[(i+1)+'. '+l.n+(d[i]?' (done)':''),l.d,()=>teach(i),i===Math.max(0,next)?'tog':'']).filter((_,i)=>has(i)),
  ['Show every menu tip again','They come up the next time you open each screen',()=>{const t=seen();G.BANK.tut={v:2,asked:1,cov:1,...(t.school?{school:t.school}:{})};G.saveTut();G.homeScreen()},'quiet'],
  ...(off?[]:[['Switch menu tips off','',()=>{seen().off=1;G.saveTut()},'quiet']]),
  ['Back to garden','',()=>tutor('garden'),'quiet']])}
async function teach(i){let how='done';enter()
 try{await LESSONS[i].run()}catch(e){how=e===LEFT?'left':'broke';if(how==='broke')console.error('lesson '+(i+1),e)}
 leave();const t=seen();t.asked=1;if(how==='done'){(t.school=t.school||{})[i]=1;t.cov=1;taught(t,i)}G.saveTut();G.homeScreen();hush()
 if(how!=='done'){training();return}
 const n=after(i),next=LESSONS[n]
 if(next)sheet('LESSON '+(i+1)+' DONE','Not bad. I have seen worse, and I have eaten most of them. Next is '+next.n.replace(/^The /,'the ').replace(/^[A-Z]/,c=>c.toLowerCase())+'.',[['Next lesson',next.d,()=>teach(n),'tog'],['That is enough for now','The rest is under Training in the garden settings',()=>tutor('garden')]])
 else sheet('TRAINED','That was the last lesson. You are now almost qualified to clean my tray.',[['Back to garden','',()=>tutor('garden'),'tog']])}
/* A brand new save is offered the training once, before anything else is pointed at. True if the question is up. */
function offer(){const b=G.BANK,t=seen();if(b.mock||t.off||t.asked||b.runs>0||(b.day||1)>1)return false
 hush();setTimeout(()=>{if(G.BANK!==b||!$('#gardenHome')||$('#school'))return
  const answer=()=>{t.asked=1;G.saveTut()}
  sheet('FIRST DAY?','You are my new second in command. The last one was eaten. I can train you properly, with a pretend fight, or you can start now and I will point at things as you find them.',[
   ['Train me','Six short lessons. Stop whenever you like',()=>{answer();teach(0)},'tog'],
   ['Start with the mock battle','Straight to the violence',()=>{answer();teach(1)}],
   ['I will work it out','It is all in the garden settings if you change your mind',()=>{answer();tutor('garden')}]])},300);return true}

return{tutor,training,offer,LESSONS,TIPS,teach,coaching:()=>cur}
}
