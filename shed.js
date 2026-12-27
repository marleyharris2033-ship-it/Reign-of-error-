/* Sid's Garden Clearance (Marley's Sids-Garden-Shed kit, 2026-12-24): the permanent shop at home, its 60 designs and their perks.
   The top half is plain rules with no drawing. gardenShed(G) at the bottom makes the shop, storage and perks screens.
   Item ids are fixed for good: saves hold them. Never renumber, only add at the end.
   Save record, BANK.garden: owned [id], active [id] (at most 6, at most 2 a category, never 50+), targets {id: animal id},
   paths {'x,y': 50 or 51}, things [{id,x,y,r}], refund (the day the Spare Change Jar last paid). */
(function(){
const CATS=['Breeding','Nursery','Training','Welfare','Enterprise','Style'];
/* name, price, tiles wide, tiles deep, what it does, what you see */
const ITEMS=[
["Pound Shop Roses",150,1,1,"+2% offspring chance for every pair.","A single bee keeps circling the plastic petals."],
["Barry's Slow Jams",325,1,1,"+3% offspring chance for every pair.","The tape occasionally unspools."],
["Privacy Fence",550,2,1,"+5% offspring chance for two species from the same group.","Somebody is looking through the peephole."],
["Bus Stop Sofa",700,2,1,"+4% offspring chance for every pair.","Two animals fit on it if neither minds."],
["Questionable Incense",800,1,1,"+6% offspring chance for cross-group pairs.","The smoke has opinions."],
["Bridal Paddling Pool",1000,2,2,"+5% offspring chance for every pair.","The rubber duck has seen things."],
["The Love Shed",1350,2,2,"+6% offspring chance for every pair.","If it's rocking, it's occupied."],
["Matching Slippers",1500,2,1,"Twins go from 15% to 18%. Needs the Twins research and room in the garden.","They shuffle about when nobody is wearing them."],
["Caravan of Consent",1700,2,2,"+8% offspring chance for cross-group pairs.","The curtains snap shut."],
["Honeymoon Skip",2400,3,2,"+8% offspring chance for every pair.","Fairy lights flash above a mattress."],
["Hot Water Bottle",175,1,1,"Breeding takes 5% less time.","Steam puffs from the stopper."],
["Cotton Wool Fort",400,1,1,"New litters have a 1% lower chance of a bad mutation.","Loose fluff blows away."],
["Baby Monitor",275,1,1,"Keeps the kennel timer on screen wherever you look in the garden, and in Sid's.","The light means it's listening."],
["Pram With No Brakes",625,2,1,"Breeding takes 10% less time.","The wheels twitch ominously."],
["Spare Change Jar",550,1,1,"Pays back 1 GM the first time a paid pairing fails each day.","A coin rattles inside."],
["NHS Rejects Cabinet",925,2,1,"New litters have a 2% lower chance of a bad mutation.","The doors refuse to shut."],
["Hand-Me-Down Chest",1150,2,1,"+5% chance of inheriting a parent's species move when the head matches.","Something in the jumpers is moving."],
["Dodgy Incubator",1300,2,2,"Breeding takes 15% less time.","A heat bulb flickers."],
["Family Photo Booth",1550,2,2,"+5% chance of inheriting a learned move from each parent.","The flash goes off on its own."],
["Off-Brand Maternity Ward",1900,3,2,"New litters have a 3% lower chance of a bad mutation.","A tiny ambulance light blinks."],
["Bald Tennis Ball",150,1,1,"The first animal in the squad gets +1 Speed in round one of the first fight.","Dogs come over to look at it."],
["Stolen Traffic Cone",300,1,1,"The first animal in the squad gets +1 Move on its first turn of the run.","Pigeons are drawn to it."],
["Shopping Trolley",90,2,1,"Start each run with £3.","A bad wheel wobbles."],
["Punchbag Full of Gravy",550,1,1,"The first animal in the squad gets +1 Attack in the first fight.","Brown liquid drips out."],
["Bin Lid Range",550,2,1,"The first animal in the squad gets +1 Defence in the first fight.","The lids wobble."],
["Council Gym",950,2,2,"The whole squad gets +1 Speed in round one of the first fight.","The rust is load-bearing."],
["Five-a-Side Goal",1200,2,2,"The whole squad gets +1 Move on its first turn of the run.","The ball never goes in."],
["Bouncy Castle",1450,2,2,"Soaks up the first 2 damage your squad takes each run.","It keeps deflating."],
["Boxing Ring",1650,2,2,"The whole squad gets +1 Attack in round one of the first tough or elite fight.","The ropes spring back."],
["The Last Stand",1850,3,2,"The whole squad gets +1 Defence in round one of the boss fight.","Standing room only."],
["Chipped Water Bowl",100,1,1,"After the first win of a run, the worst hurt animal heals 1 HP.","Water ripples."],
["Knotted Rope",250,1,1,"One animal you choose has 1% less feral risk.","One end is always wet."],
["Sofa From the Tip",575,2,1,"One animal you choose has 2% less feral risk.","Cats head straight for it."],
["Emergency Biscuits",350,1,1,"After the first tough or elite win of a run, the worst hurt animal heals 2 HP.","The tin hops about by itself."],
["Heated Blanket",700,2,1,"The whole squad has 1% less feral risk.","A retired animal claims it."],
["Bird Bath",650,2,2,"After the first win of a run, your birds heal 2 HP.","Birds splash about."],
["Mud Spa",650,2,2,"After the first win of a run, your mammals heal 1 HP.","Mud bubbles pop."],
["Lily Pond",650,2,2,"After the first win of a run, your amphibians heal 2 HP.","Something is breathing down there."],
["Anger Management Shed",1200,2,2,"The whole squad has 2% less feral risk.","It shakes now and then."],
["All-Inclusive Benidorm",1900,3,2,"The whole squad has 3% less feral risk.","Two retired animals bagsy the sunbeds."],
["Bottle Bank",60,1,1,"Banks £2 after any run with at least one win.","Bottles clink into place."],
["Bent Aerial",650,1,1,"Once a run, shows what is at the next odd stop you can reach.","It picks up something. Badly."],
["Car Boot Table",90,2,1,"Your first buy at Sid's Corner Shop each run costs £3 less, but never under £1.","Everything on it was somebody's."],
["Charity Bucket",120,1,1,"Banks £4 after your first tough or elite win of a run.","The coins only go one way."],
["Compost Bin",575,1,1,"+1 GM from the first win of a run.","The lid breathes."],
["Fly-Tipping Permit",150,2,1,"The first loot crate you smash each run pays £5 extra.","The paperwork is in order. Apparently."],
["Knock-Off Cashpoint",240,2,1,"Start each run with £8.","A receipt trails onto the lawn."],
["Unlicensed Burger Van",750,2,2,"Your first visit to Sid's Corner Shop each run heals the worst hurt animal by 3 HP.","Smoke curls up from the grill."],
["Second-Hand Satellite",1400,2,2,"Once a day, swap one stray in the Stray Trap for a new one, free.","It gets four channels."],
["Tax Avoidance Office",360,3,2,"Banks £12 when you beat a boss.","Receipts keep blowing out."],
["Cracked Paving",40,1,1,"Paint as much paving as you like.","Animals walk over it."],
["Bare Earth",35,1,1,"Paint as much bare earth as you like.","Animals walk over it."],
["Dead Daffodils",65,1,1,"Looks sad. Does nothing.","Wilted yellow flowers bob in the breeze."],
["Gnome on Licence",100,1,1,"Looks shifty. Does nothing.","A tiny ankle tag flashes."],
["Wheelie Bin Duo",160,2,1,"Smells. Does nothing.","Something inside knocks."],
["Washing Line",225,3,1,"Dries pants. Does nothing.","The Y-fronts flap in the wind."],
["Garden Centre Fairy Lights",300,2,1,"Looks lovely. Does nothing.","Warm bulbs blink."],
["Big Keith's Barbecue",625,2,2,"Brings Big Keith to the garden.","He is here for the sausages."],
["The Landlord's Deckchair",625,2,1,"Gets the Landlord off his throne.","He counts his cash in it."],
["The Baron's Bird Table",625,2,2,"Gives the Baron somewhere to stand.","A dead pigeon keeps turning up."],
["Gerald's Mane",0,2,2,"A bath mat. It used to be a king. Does nothing.","It is always slightly damp."]
].map((q,id)=>({id,n:q[0],price:q[1],w:q[2],h:q[3],d:q[4],say:q[5],cat:Math.min(5,Math.floor(id/10)),gift:id>=60}));   // gift: never on sale, it is yours once you have earned it
const OWNER={57:'keith',58:'landlord',59:'baron'},PATHS=[50,51],TARGETED=[31,32],MAX=6,MAXCAT=2;
const DEFAULT=()=>({owned:[],active:[],targets:{},paths:{},things:[]});
/* All the capped totals for a list of active perks. who = an animal's id, for the perks that pick one. */
function perks(active=[],targets={},who){
 const on=i=>active.includes(i)?1:0,sum=o=>Object.keys(o).reduce((s,i)=>s+o[i]*on(+i),0);
 const all=sum({0:2,1:3,3:4,5:5,6:6,9:8}),raw=[all,all+5*on(2),all+sum({4:6,8:8})];
 return{raw,odds:raw.map(n=>Math.min(10,n)),twins:15+3*on(7),time:Math.min(20,sum({10:5,13:10,17:15})),bad:Math.min(3,sum({11:1,15:2,19:3})),
  feral:Math.min(3,sum({34:1,38:2,39:3})+TARGETED.reduce((s,i,k)=>s+(on(i)&&who!=null&&targets[i]===who?k+1:0),0)),
  cash:Math.min(8,sum({22:3,46:8})),head:5*on(16),learned:5*on(18)}}
/* What a run takes with it: moving or switching things at home later can't change it. */
const snapshot=g=>({active:g.active.slice(),targets:Object.assign({},g.targets),spent:{},shield:g.active.includes(27)?2:0,bank:0,fights:0,toughs:0});
const count=(g,id)=>g.things.filter(t=>t.id===id).length;
/* why a perk can't be switched on, or '' */
function blocked(g,id){if(id>=50||g.active.includes(id))return'';if(!count(g,id))return'PLACE IT FIRST';if(g.active.length>=MAX)return'ALL SIX PERKS IN USE';
 return g.active.filter(i=>ITEMS[i].cat===ITEMS[id].cat).length>=MAXCAT?'BOTH '+CATS[ITEMS[id].cat].toUpperCase()+' PERKS IN USE':''}
/* ---- the lawn grid: whole tiles 1 to LAST, 0 and LAST+1 are the fence and hedge ---- */
const LAST=28,SIDE=LAST+2;
const dims=o=>{const q=ITEMS[o.id];return o.r?[q.h,q.w]:[q.w,q.h]};
const cells=o=>{const [w,h]=dims(o),out=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)out.push([o.x+i-(w>>1),o.y+j-(h>>1)]);return out};
const middle=o=>{const [w,h]=dims(o);return[o.x-(w%2?0:.5),o.y-(h%2?0:.5)]};
/* A building stands on three tiles by three round its middle, which can sit on a half tile. */
const underBuilding=([bx,by],x,y)=>Math.abs(bx-x)<2&&Math.abs(by-y)<2;
const inside=(x,y)=>x>=1&&x<=LAST&&y>=1&&y<=LAST;
/* The tile in front of each building's door that can be walked to from the gate. */
function openDoors(buildings,things){const wall=new Set();things.filter(t=>!PATHS.includes(t.id)).forEach(t=>cells(t).forEach(c=>wall.add(c.join())));
 const shut=(x,y)=>!inside(x,y)||wall.has(x+','+y)||Object.values(buildings).some(b=>underBuilding(b,x,y));
 const [gx,gy]=buildings.gate,seen=new Set(),q=gx>LAST?[[gx-2,Math.floor(gy)],[gx-2,Math.ceil(gy)]]:[[Math.floor(gx),Math.ceil(gy-2)],[Math.ceil(gx),Math.ceil(gy-2)]];   // the gate can stand on either bottom edge
 for(let i=0;i<q.length;i++){const [x,y]=q[i],k=x+','+y;if(seen.has(k)||shut(x,y))continue;seen.add(k);q.push([x-1,y],[x+1,y],[x,y-1],[x,y+1])}
 const out={};for(const id in buildings)if(id!=='gate'){const [x,y]=buildings[id];out[id]=[Math.floor(x),Math.ceil(x)].some(a=>seen.has(a+','+Math.ceil(y+2)))}
 out.gate=seen.size>0;return out}
/* '' if a design can stand there. was = the piece being moved, if any. A door that was open before must stay open. */
function placeError(o,buildings,things,was){const rest=things.filter(t=>t!==was),mine=cells(o);
 if(mine.some(([x,y])=>!inside(x,y)))return'OFF THE LAWN';
 if(mine.some(([x,y])=>Object.values(buildings).some(b=>underBuilding(b,x,y))||rest.some(t=>cells(t).some(c=>c[0]===x&&c[1]===y))))return'SOMETHING IS IN THE WAY';
 const before=openDoors(buildings,rest),after=openDoors(buildings,rest.concat(o));return Object.keys(before).some(k=>before[k]&&!after[k])?'THAT BLOCKS A DOOR':''}
/* Switches a newly placed perk on if there is a slot, and off again once its last copy is stored. */
function settle(g,id){if(id>=50)return;if(!count(g,id))g.active=g.active.filter(i=>i!==id);else if(!blocked(g,id)&&!g.active.includes(id))g.active.push(id)}
/* Shortest walk between two tiles, round furniture and buildings. Returns [] if there is none. */
function walk(from,to,shut){const K=(x,y)=>x+y*SIDE,start=K(...from),goal=K(...to),prev=new Map([[start,-1]]),q=[start];
 for(let i=0;i<q.length&&!prev.has(goal);i++){const c=q[i],x=c%SIDE,y=(c-x)/SIDE;
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+a,Y=y+b,k=K(X,Y);if(!inside(X,Y)||prev.has(k)||shut(X,Y)||(a&&b&&(shut(X,y)||shut(x,Y))))continue;prev.set(k,c);q.push(k)}}
 if(!prev.has(goal))return[];const out=[];for(let c=goal;c!==start&&c!==-1;c=prev.get(c))out.unshift([c%SIDE,(c-c%SIDE)/SIDE]);return out}

const ART={shop:'art/shed/catalogue.png?v=3',lawn:new Image(),sid:new Image()};ART.lawn.src='art/shed/lawn.png?v=3';ART.sid.src='art/shed/sid.png';
const lawnSize=id=>id===20?27:id===23?76:{2:53,3:85,4:111,5:135}[ITEMS[id].w+ITEMS[id].h];
/* One design on the lawn, its middle at (u,v), with its little animation. t is 0 when motion is off. */
function drawThing(g,o,u,v,t){const id=o.id,s=lawnSize(id),img=ART.lawn;if(!img.complete||!img.naturalWidth)return;
 const sin=Math.sin,rnd=Math.round,cyc=(n,off=0)=>((t+off)%n)/n,burst=(every,long)=>t&&t%every<long;
 const sway=[13,22,24,38,54].includes(id)&&burst(5+id%4,.7)?rnd(sin(t*40)):id===7&&t?rnd(2*sin(t*1.5)):0,hop=[14,33,40,43].includes(id)&&burst(4+id%3,.5)?-rnd(3*sin((t%(4+id%3))*Math.PI*2)):0;
 const lift=[52,55].includes(id)&&t?rnd(sin(t*3)):0;
 g.save();g.translate(rnd(u)+sway,rnd(v)+hop);if(o.r)g.scale(-1,1);
 const top=-s+rnd(s*.2),squash=(id===27||id===44)&&t?rnd(1.5+1.5*sin(t*2)):0;
 g.drawImage(img,id%10*136,Math.floor(id/10)*136,s,s,-Math.floor(s/2),top+squash+lift,s,s-squash-lift);
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(rnd(x),rnd(y),w,h)},at=(x,y)=>[-s/2+x*s,top+y*s];   // at: a spot on the art, 0 to 1
 const puffs=(x,y,n,c)=>{for(let j=0;j<n;j++){const k=cyc(2.6,j*2.6/n),[a,b]=at(x,y);g.globalAlpha=k<.7?.8:.4;R(a+sin(k*7+j)*3-1,b-k*24,3,3,c)}g.globalAlpha=1};
 const blink=(x,y,c,every=1)=>{if(t%every<every/2){const [a,b]=at(x,y);R(a-1,b-1,3,3,c)}};
 const pops=(x,y,w,c)=>{for(let j=0;j<3;j++){const k=cyc(1.8,j*.6),[a,b]=at(x+(j-1)*w,y);if(k<.6){R(a-1,b-k*5,3,1,c);R(a-2,b+1-k*5,1,2,c);R(a+2,b+1-k*5,1,2,c)}}};
 const papers=(x,y,c)=>{for(let j=0;j<2;j++){const k=cyc(4,j*2),[a,b]=at(x,y);if(k<.8)R(a+k*20+sin(k*12)*2,b+k*18,4,2,c)}};
 if(t)switch(id){
  case 0:{const a=t*2.2;R(cosr(a)*s*.42,top+s*.35+sin(a*2)*4,3,2,'#ffb632');R(cosr(a)*s*.42+1,top+s*.35+sin(a*2)*4-2,1,2,'#fff3d8');break}
  case 1:for(let j=0;j<2;j++){const k=cyc(3,j*1.5),[a,b]=at(.55+j*.2,.25);if(k<.75){R(a+sin(k*8)*3,b-k*22,1,5,'#301832');R(a+sin(k*8)*3-2,b-k*22+4,3,2,'#301832')}}break;
  case 2:if(burst(6,1.6)){const [a,b]=at(.72,.31);R(a-1,b,3,1,'#ffe593')}break;
  case 4:case 47:case 57:puffs(id===4?.5:id===47?.72:.5,id===4?.12:id===47?.25:.12,3,'#c2bbe2');break;
  case 5:pops(.5,.55,.18,'#c8caeb');break;case 30:pops(.5,.3,.12,'#c8caeb');break;case 35:pops(.5,.17,.12,'#fff3d8');break;
  case 36:pops(.5,.33,.15,'#af7557');break;case 37:pops(.5,.6,.12,'#46c7ac');break;
  case 9:[.25,.42,.6,.78].forEach((x,j)=>blink(x,.42+.05*(j%2),'#ffe593',.8+j*.13));break;
  case 10:puffs(.68,.05,2,'#fff3d8');break;case 11:papers(.6,.45,'#fff3d8');break;
  case 12:blink(.8,.8,'#ff999c',1.4);break;case 17:blink(.77,.87,'#efe345',.9);break;case 19:blink(.55,.18,(t*2|0)%2?'#da2028':'#5fd3e8',.8);break;
  case 18:if(burst(7,.12)){const [a,b]=at(.25,.3);R(a-6,b,13,1,'#fff3d8');R(a,b-6,1,13,'#fff3d8');R(a-2,b-2,5,5,'#fff3d8')}break;
  case 23:{const k=cyc(1.7),[a,b]=at(.68,.68);R(a,b+k*s*.2,2,3,'#784344');break}
  case 41:case 48:if(burst(3,1)){const [a,b]=at(id===41?.2:.3,.2);for(let j=0;j<3;j++)if((t*6|0)%3===j)R(a-4-j*3,b-4-j*2,2,2,'#5fd3e8')}break;
  case 46:papers(.7,.62,'#fff3d8');break;case 49:papers(.35,.6,'#fff3d8');break;
  case 53:blink(.35,.9,'#ea5058',1.2);break;
  case 56:[.24,.37,.5,.63,.76].forEach((x,j)=>blink(x,.42+.05*(2-Math.abs(j-2)),'#ffe593',1+j*.17));break}
 g.restore();function cosr(a){return Math.cos(a)}}

window.SHED={LAST,CATS,ITEMS,OWNER,PATHS,TARGETED,MAX,perks,snapshot,count,blocked,dims,cells,middle,underBuilding,inside,openDoors,placeError,settle,walk,lawnSize,drawThing,
 of(bank){/* always the same object: the garden scene holds on to it */const g=bank.garden=bank.garden||{},d=DEFAULT();for(const k in d)if(g[k]===undefined)g[k]=d[k];return g}};

/* ---------------- the screens ---------------- */
window.gardenShed=function(G){
const S={mode:'shop',cat:0,page:0,owned:false,id:0},P=ITEMS,{$}=G,esc=G.esc;let timer=0;
const g=()=>SHED.of(G.BANK),bossName={keith:'Big Keith',landlord:'the Landlord',baron:'the Baron'};
const locked=id=>!!OWNER[id]&&!G.hasBoss(OWNER[id]);
const pic=(id,x=1)=>`<i class="sh-pic" style="width:${84*x}px;height:${84*x}px;background-size:${840*x}px ${588*x}px;background-position:${-(id%10)*84*x}px ${-Math.floor(id/10)*84*x}px"></i>`;
const btn=(k,label,c='',off)=>`<button type="button" class="sh-b ${c}" data-k="${k}" ${off?'disabled':''}>${label}</button>`;
const den=()=>G.BANK.den||[],target=id=>den().find(a=>a.id===g().targets[id])||null;
const oddsOf=active=>{const p=perks(active,{}),f=G.hasTech('fertility')?10:0;return G.BREED.odds.map((n,i)=>Math.min(100,n+f+p.odds[i])+'%')};
/* the change a perk makes, in the numbers the game uses */
function change(id){const d=g(),off=d.active.filter(i=>i!==id),on=off.concat(id),who=TARGETED.includes(id)?d.targets[id]:null,a=perks(off,d.targets,who),b=perks(on,d.targets,who),lost=Math.max(...b.raw.map((n,i)=>n>a.raw[i]?n-10:0),0);
 if(id<10&&id!==7)return['SAME / MIXED / CROSS',oddsOf(off).join(' ')+'<br>&gt; '+oddsOf(on).join(' '),lost?lost+'% IS OVER THE +10% LIMIT':''];
 if(id===7)return['TWINS',a.twins+'% &gt; '+b.twins+'%',G.hasTech('twins')?'':'TWINS IS NOT RESEARCHED YET'];
 if([10,13,17].includes(id))return['TIME SAVED',a.time+'% &gt; '+b.time+'%',G.hasTech('industry')?'INDUSTRY ALREADY TAKES 5 SEC':b.time===20?'20% IS THE MOST':''];
 if([11,15,19].includes(id))return['BAD MUTATION CHANCE','-'+a.bad+'% &gt; -'+b.bad+'%',b.bad===3?'-3% IS THE MOST':''];
 if([22,46].includes(id))return['STARTING CASH','£'+a.cash+' &gt; £'+b.cash,b.cash===8?'£8 IS THE MOST':''];
 if([31,32,34,38,39].includes(id))return['FERAL RISK','-'+a.feral+'% &gt; -'+b.feral+'%',b.feral===3?'-3% IS THE MOST':''];
 return null}
function head(back){const d=g(),k=G.BANK.kennel,left=k?Math.max(0,Math.ceil((k.until-Date.now())/1000)):0;
 return `<div class="sh-head">${btn('back','&lt; '+back)}<b>£${G.BANK.pounds}</b>${btn('perks','PERKS '+d.active.length+'/'+MAX,'g')}</div>${k&&d.active.includes(12)?`<div class="sh-mon" id="shmon">${left?'KENNEL '+left+'s':'LITTER READY'}</div>`:''}`}
function shop(){const d=g(),list=S.owned?P.filter(q=>d.owned.includes(q.id)):P.filter(q=>q.cat===S.cat&&!q.gift),n=Math.max(1,Math.ceil(list.length/4));S.page=Math.min(S.page,n-1);
 return head('GARDEN')+`<h1>SID'S GARDEN CLEARANCE</h1><canvas id="shsid" width="448" height="199" role="img" aria-label="Sid behind his counter"></canvas>
 <p class="sh-say">Most of it's been jet-washed. Don't ask about the mattress.</p>
 <div class="sh-tabs">${CATS.map((c,i)=>btn('cat'+i,c.toUpperCase(),!S.owned&&S.cat===i?'y':'')).join('')}</div>
 <div class="sh-grid">${list.slice(S.page*4,S.page*4+4).map(q=>{const own=d.owned.includes(q.id),on=d.active.includes(q.id);
  return `<button type="button" class="sh-card" data-k="item${q.id}"><b>${esc(q.n)}</b><span class="sh-mid">${pic(q.id)}<small>${q.w}x${q.h}</small></span><em class="${locked(q.id)&&!own?'l':on?'a':own?'o':''}">${locked(q.id)&&!own?'LOCKED':on?'ACTIVE':own?'OWNED':'£'+q.price}</em></button>`}).join('')||'<p class="sh-none">Nothing in storage yet. Buy a design once and place as many copies as you like.</p>'}</div>
 <div class="sh-row">${btn('prev','&lt;','',n<2)}<span>${S.page+1} / ${n}</span>${btn('next','&gt;','',n<2)}</div>
 <div class="sh-row">${btn('arrange','ARRANGE')}${btn('store',S.owned?'ALL DESIGNS':'MY STORAGE','g')}${btn('bins','GEAR BINS','y')}</div>`}
function detail(){const id=S.id,q=P[id],d=g(),own=d.owned.includes(id),on=d.active.includes(id),left=G.BANK.pounds-q.price,n=count(d,id),path=PATHS.includes(id),ch=id<50?change(id):null,why=blocked(d,id),t=target(id),lock=locked(id)&&!own;
 return head("SID'S")+`<div class="sh-sheet"><small class="y">${CATS[q.cat].toUpperCase()}</small><h2>${esc(q.n)}</h2>${pic(id,2)}
 <p class="y">${path?'PAINT IT ANYWHERE':q.w*q.h===1?'1 TILE':q.w+'x'+q.h+' TILES'}${own?path?'':', '+n+' PLACED':', £'+q.price}</p><p>${esc(q.d)}</p><p class="dim">${esc(q.say)}</p>
 ${id<50?`<div class="sh-box"><small>${on?'SWITCHED ON':'IF SWITCHED ON'}</small>${ch?`<small>${ch[0]}</small><b>${ch[1]}</b>${ch[2]?`<small class="y">${ch[2]}</small>`:''}`:''}<small>${on?'EXTRA COPIES ADD NOTHING':own&&why?why:'USES 1 OF 6 PERK SLOTS'}</small></div>`:''}
 ${lock?`<p class="y">BEAT ${bossName[OWNER[id]].toUpperCase()} TO UNLOCK</p>`:!own?`<p class="${left<0?'r':''}">${left<0?'£'+-left+' SHORT':'£'+left+' LEFT AFTERWARDS'}</p>${btn('buy',left<0?'KEEP SAVING':'BUY FOR £'+q.price,'y',left<0)}`:
  `${TARGETED.includes(id)?btn('target','FOR: '+(t?esc(t.name):'NOBODY YET')+' &gt;','',!den().length):''}${n&&id<50?btn('toggle',on?'SWITCH PERK OFF':'SWITCH PERK ON','g',!on&&!!why):''}${btn('place',path?'PAINT IT':n?'PLACE ANOTHER':'PLACE IT','y')}`}</div>`}
function perkList(){const d=g(),ids=[...new Set(d.things.map(t=>t.id))].filter(i=>i<50).sort((a,b)=>d.active.includes(b)-d.active.includes(a)||a-b),p=perks(d.active,d.targets);
 return head("SID'S")+`<h1>GARDEN PERKS</h1><p class="sh-say">Six at a time, two from each category.</p><div class="sh-list">${ids.map(i=>{const on=d.active.includes(i);
  return `<div class="sh-line"><button type="button" data-k="item${i}">${pic(i,.5)}<span><b>${esc(P[i].n)}</b><small>${CATS[P[i].cat]}${TARGETED.includes(i)?', '+(target(i)?esc(target(i).name):'nobody yet'):''}</small></span></button>${btn('tog'+i,on?'ON':'OFF',on?'g':'',!on&&!!blocked(d,i))}</div>`}).join('')||'<p class="sh-none">Buy a design and place it on the lawn to use its perk.</p>'}</div>
 <div class="sh-box"><small>OFFSPRING: SAME / MIXED / CROSS</small><b>${oddsOf(d.active).join(' ')}</b><small>TIME -${p.time}%, BAD MUTATIONS -${p.bad}%, START £${p.cash}</small></div>`}
/* ---- the bins: a piece of equipment for banked cash, and three the same into the next grade (rules in grades.js) ---- */
const R=window.Grades,binArt=(k,how)=>`art/bins/${k}-${how}.png?v=2`,icon=id=>`<img src="art/victory/${R.base(id)}.png" alt="">`,col=id=>`style="--c:${R.frame(id)}"`;
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,box=()=>G.BANK.gearBox||[];
/* Opening a bin plays its sheet: S.film={w,k,t0,f,hush}. One frame each 50 ms, the last one held. */
const cell=(b,f)=>`background-position:${f%8/7*100}% ${Math.floor(f/8)/(Math.ceil(b.frames/8)-1)*100}%`,films={};
const film=k=>{if(!films[k]){films[k]=new Image();films[k].src=binArt(k,'open')}return films[k]};
function roll(w){const F=S.film,b=R.BINS[w.bin];if(S.won!==w||S.mode!=='prize'||!F||!$('#shed')){if(F&&F.w===w){F.hush&&F.hush();S.film=null}return}
 F.f=Math.min(b.frames-1,Math.floor((performance.now()-F.t0)/50));if(!S.out&&F.f>=b.cue){S.out=true;render()}
 const el=$('#bnfilm');if(el)el.style.cssText=el.dataset.src+cell(b,F.f);if(F.f<b.frames-1)requestAnimationFrame(()=>roll(w))}
function skipBin(){const F=S.film;if(!F||S.out||!F.t0)return;F.hush&&F.hush();F.t0=-1e9;roll(S.won)}
function bins(){const B=G.BANK,had=B.bins,st=R.stock(B,G.GEAR.map(x=>x.id),G.shuffle),runs=R.left(B),n=R.sets(box());if(st!==had)G.saveBank(B);G.score.loadEffects();if(!calm())R.BINS.forEach(b=>film(b.k));
 const mine=Object.keys(n).filter(id=>G.gearBy(id)&&R.grade(id)<3&&R.UP[R.base(id)]&&n[id]>1).sort((a,b)=>(n[b]>=R.NEED)-(n[a]>=R.NEED)||R.grade(b)-R.grade(a)||n[b]-n[a]),see=S.see&&st.ids.includes(R.base(S.see))?S.see:null,it=see&&G.gearBy(see);
 return head("SID'S")+`<h1>SID'S BINS</h1><p class="sh-say">One piece of gear in every bin. I've not looked. I've smelled.</p>
 <div class="bn-row">${R.BINS.map((b,i)=>{const o=[100-b.odds[0]-b.odds[1],...b.odds],off=B.pounds<b.price;return `<button type="button" class="bn-bin" data-k="bin${i}" style="--c:${R.COL[i+1]}" ${off?'disabled':''}><b>${b.k.toUpperCase()}</b><small>${b.n.toUpperCase()}</small><span class="bn-pic"><i style="background-image:url(${binArt(b.k,calm()?'closed':'idle')})" ${calm()?'':'class="go"'}></i></span><span class="bn-odds">${['COM','RARE','LEG'].map((t,j)=>`<span>${t}</span><i>${o[j]}%</i>`).join('')}</span><em>£${b.price}</em></button>`}).join('')}</div>
 <p class="bn-t">IN THE BINS NOW<br><small>NEW STOCK IN ${runs} RUN${runs===1?'':'S'}</small></p>
 <div class="bn-in">${st.ids.map(id=>`<button type="button" class="bn-it ${see&&R.base(see)===id?'on':''}" data-k="see:${id}" aria-label="${esc(G.gearBy(id).n)}">${icon(id)}</button>`).join('')}</div>
 ${it?`<div class="sh-box"><b>${esc(it.bn)}</b>${[1,2,3].map(g=>`<span><small style="color:${['','#c2bbe2','#5fd3e8','#ffb632'][g]}">${R.NAMES[g].toUpperCase()}</small><br>${esc(G.gearBy(R.at(it.base,g)).d)}</span>`).join('')}</div>`:''}
 <p class="bn-t">COMBINE<br><small>THREE THE SAME MAKE THE NEXT GRADE</small></p><div style="height:6px"></div>
 ${mine.map(id=>`<div class="bn-line" ${col(id)}>${icon(id)}<span>${esc(G.gearBy(id).n)}<small>${n[id]} OF ${R.NEED}</small></span>${btn('mix:'+id,n[id]>=R.NEED?'COMBINE':'NEED '+(R.NEED-n[id])+' MORE','g',n[id]<R.NEED)}</div>`).join('')||'<p class="sh-none">No matching pieces in your gear box yet. Gear your animals are wearing does not count.</p>'}`}
function mixing(){const id=S.mix,up=R.at(id,R.grade(id)+1),a=G.gearBy(id),b=G.gearBy(up);
 return head('BINS')+`<div class="sh-sheet bn-sheet"><h2>THREE INTO ONE</h2><div class="bn-in" style="grid-template-columns:repeat(3,64px)">${[0,1,2].map(()=>`<span class="bn-it" ${col(id)}>${icon(id)}</span>`).join('')}</div>
 <p>${esc(a.n)}<br><span class="dim">${esc(a.d)}</span></p><p class="y">BECOMES</p><div class="bn-in" style="grid-template-columns:72px"><span class="bn-it" ${col(up)}>${icon(up)}</span></div><p class="y">${esc(b.n)}</p><p>${esc(b.d)}</p>
 <p class="dim">There is no undoing it.</p>${btn('mixgo','COMBINE THEM','y')}${btn('mixno','KEEP ALL THREE')}</div>`}
/* what came out: of a bin or of combining three */
function prize(){const w=S.won,it=G.gearBy(w.id),n=R.sets(box())[w.id]||0,b=w.bin!=null?R.BINS[w.bin]:null,out=S.out,src=b&&`background-image:url(${binArt(b.k,calm()?'opened':'open')});background-size:${calm()?100:800}% auto;`;
 return head('BINS')+`<div class="sh-sheet bn-sheet"><h2 style="color:${out?['','#fff3d8','#5fd3e8','#ffb632'][it.g]:'#fff3d8'}">${out?(b?'':'NEW! ')+R.NAMES[it.g].toUpperCase():b.n.toUpperCase()}</h2>
 ${b?`<div class="bn-open ${out?'out':''}" ${out?'':'data-k="skip"'}><div id="bnfilm" data-src="${src}" style="${src}${calm()?'':cell(b,S.film?S.film.f:0)}"></div>${out?`<img class="prize" src="art/victory/${it.base}.png" alt="">`:''}</div>
 <div class="bn-onyx"><canvas id="bnonyx" width="64" height="64"></canvas><p><b>ONYX</b>${out?b.line:'...'}</p></div>`:`<div class="bn-in" style="grid-template-columns:96px"><span class="bn-it" ${col(w.id)}>${icon(w.id)}</span></div>`}
 ${out?`<p class="y">${esc(it.bn)}</p><p>${esc(it.d)}</p><p class="dim">In your gear box.${it.g<3?' You have '+n+' of the '+R.NEED+' needed for '+(it.g===1?'a rare':'a legendary')+'.':''}</p>
 ${n>=R.NEED&&it.g<3?btn('mix:'+w.id,'COMBINE THREE','g'):''}${b?btn('bin'+w.bin,G.BANK.pounds<b.price?'£'+(b.price-G.BANK.pounds)+' SHORT':'ANOTHER, £'+b.price,'y',G.BANK.pounds<b.price):''}${btn('binsback','BACK TO THE BINS')}`:'<p class="dim">TAP THE BIN TO SKIP</p>'}</div>`}
/* paid for and in the gear box before the lid moves, so closing the game loses nothing */
function openBin(i){const b=R.BINS[i],B=G.BANK;if(!b||B.pounds<b.price||S.mode==='prize'&&!S.out)return;const st=R.stock(B,G.GEAR.map(x=>x.id),G.shuffle);
 B.pounds-=b.price;const id=R.at(st.ids[Math.floor(Math.random()*st.ids.length)],R.roll(b));B.gearBox=box().concat(id);G.spentAt(b.price,B.pounds);G.saveBank(B);
 S.won={id,bin:i};S.mode='prize';S.out=calm();if(S.film&&S.film.hush)S.film.hush();S.film=null;
 if(!S.out){const w=S.won,F=S.film={w,f:0};   // the picture gets a second to arrive, so sound and lid stay together
  Promise.race([film(b.k).decode().catch(()=>{}),new Promise(r=>setTimeout(r,1000))]).then(()=>{if(S.film!==F)return;F.t0=performance.now();if(S.mode==='prize'&&$('#shed'))F.hush=G.score.effect('bin-'+b.k);roll(w)})}}
function buy(id){const d=g(),q=P[id];if(d.owned.includes(id)||locked(id)||G.BANK.pounds<q.price)return;   // checked again against the live save before paying
 G.BANK.pounds-=q.price;d.owned.push(id);G.spentAt(q.price,G.BANK.pounds);G.saveBank(G.BANK);G.arrange(id)}
function toggle(id){const d=g();if(d.active.includes(id))d.active=d.active.filter(i=>i!==id);else if(!blocked(d,id))d.active.push(id);G.saveBank(G.BANK)}
function act(k){if(k.includes(':')){const [w,id]=k.split(':');if(w==='see')S.see=S.see===id?null:id;else{S.mix=id;S.mode='mix'}render(w!=='see');return}const m=/^(\D+)(\d*)$/.exec(k),n=+m[2],d=g();switch(m[1]){
 case'back':if(S.mode==='shop'){G.homeScreen();return}S.mode=S.mode==='mix'||S.mode==='prize'?'bins':'shop';break;
 case'bins':case'binsback':case'mixno':S.mode='bins';break;
 case'bin':openBin(n);break;case'skip':skipBin();return;
 case'mixgo':{const id=R.combine(G.BANK,S.mix);if(!id){S.mode='bins';break}G.saveBank(G.BANK);G.score.effect('bonk');S.won={id};S.out=true;S.mode='prize';break}
 case'perks':S.mode=S.mode==='perks'?'shop':'perks';break;
 case'cat':S.cat=n;S.page=0;S.owned=false;break;
 case'item':S.id=n;S.mode='detail';break;
 case'prev':case'next':{const len=S.owned?d.owned.length:10,c=Math.ceil(len/4);S.page=(S.page+(k==='next'?1:c-1))%c;break}
 case'store':S.owned=!S.owned;S.page=0;break;
 case'arrange':G.arrange();return;
 case'buy':buy(S.id);return;case'place':G.arrange(S.id);return;
 case'toggle':toggle(S.id);break;case'tog':toggle(n);break;
 case'target':{const l=den(),i=l.findIndex(a=>a.id===d.targets[S.id]);d.targets[S.id]=l[(i+1)%l.length].id;G.saveBank(G.BANK);break}}
 render(m[1]!=='toggle'&&m[1]!=='tog'&&m[1]!=='target')}
function render(up=true){const el=$('#shed');if(!el)return;const y=el.scrollTop;el.innerHTML=S.mode==='detail'?detail():S.mode==='perks'?perkList():S.mode==='bins'?bins():S.mode==='mix'?mixing():S.mode==='prize'?prize():shop();el.scrollTop=up?0:y;
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>act(b.dataset.k));const ox=$('#bnonyx');if(ox)G.portrait(ox,'Onyx');sidDraw();G.tutor({shop:'shed',detail:'sheditem',perks:'perks',bins:'bins'}[S.mode])}
/* Sid blinks and one bulb is on its way out: the lit pixels in those spots swap to a dark colour */
const BLINK=[[183,95,22,14],[228,83,20,14]],BULB=[355,38,20,18];let spots=null;
function sidDraw(){const c=$('#shsid');if(!c||!ART.sid.naturalWidth)return;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(ART.sid,0,0);
 if(!spots){const lit=(b,ok)=>{const px=x.getImageData(...b).data,o=[];for(let i=0;i<px.length;i+=4)if(ok(px[i],px[i+1],px[i+2]))o.push([b[0]+i/4%b[2],b[1]+Math.floor(i/4/b[2])]);return o};
  spots=[BLINK.flatMap(b=>lit(b,(r,q,l)=>r>200&&q>110&&l<160)),lit(BULB,(r,q,l)=>r>200&&q>200)]}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=performance.now()/1000;
 if(t%3.4<.16){x.fillStyle='#301832';spots[0].forEach(p=>x.fillRect(p[0],p[1],1,1))}
 if(t%5<.1||t%5>4.7&&t%5<4.85){x.fillStyle='#9c6a43';spots[1].forEach(p=>x.fillRect(p[0],p[1],1,1))}}
return function open(o={}){Object.assign(S,{mode:'shop',owned:false},o);if(!o.owned&&!o.mode)S.page=0;clearInterval(timer);
 G.scr('<div id="shed"></div>');G.score.play('shop');render();if(!ART.sid.complete)ART.sid.onload=sidDraw;
 timer=setInterval(()=>{if(!$('#shed')){clearInterval(timer);return}sidDraw();const m=$('#shmon'),k=G.BANK.kennel;if(m&&k){const l=Math.max(0,Math.ceil((k.until-Date.now())/1000));m.textContent=l?'KENNEL '+l+'s':'LITTER READY'}},80)}
}
})();
