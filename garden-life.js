/* Everything in the back garden that moves by itself: the time of day, the sky, the lamps, wind in the trees and grass, chimney smoke,
   butterflies, bees, sparrows, a hedgehog, bats, fireflies, and who is asleep. gardenScene in index.html makes one and calls it every frame:
   tick, then sky, then ground (all before the depth-sorted things), items (joins the depth sort), light (over the lot) and after (what shines or
   floats on top). Units are garden pixels, the same as iso() gives; positions on the lawn are in cells. No shadows under anything (Marley, 2026-12-26). */
(function(){
const {sin,cos,PI,abs,round,floor,min,max,hypot,random}=Math
const INK='#301832',clamp=x=>x<0?0:x>1?1:x,lerp=(a,b,k)=>a+(b-a)*k,smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
const hash=(a,b=0)=>{let h=Math.imul(a*374761393^b*668265263,1274126177);h=Math.imul(h^h>>>13,1103515245);return((h^h>>>16)>>>0)/4294967296}
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const css=c=>`rgb(${c.map(round).join()})`

/* ---------- the time of day ---------- */
/* hour, light on the garden, sky at the top, sky at the fence */
const TIMES=[[0,[92,100,178],[18,14,40],[52,42,98]],[4.6,[92,100,178],[18,14,40],[52,42,98]],[5.8,[190,142,180],[83,67,93],[238,120,128]],[6.6,[255,214,196],[150,154,204],[255,190,150]],
 [8.2,[255,255,255],[92,160,214],[190,226,238]],[16.6,[255,255,255],[92,160,214],[190,226,238]],[18.2,[255,222,172],[115,105,133],[255,206,120]],[19.4,[240,158,140],[98,58,100],[238,112,72]],
 [20.6,[146,112,178],[48,30,70],[150,62,96]],[21.8,[92,100,178],[18,14,40],[52,42,98]],[24,[92,100,178],[18,14,40],[52,42,98]]]
function mood(h){let i=0;while(TIMES[i+1][0]<h&&i<TIMES.length-2)i++;const a=TIMES[i],b=TIMES[i+1],k=clamp((h-a[0])/(b[0]-a[0])),m=n=>a[n].map((v,j)=>lerp(v,b[n][j],k));return{tint:m(1),top:m(2),low:m(3),dark:clamp((225-(m(1)[0]*.5+m(1)[1]*.5))/125)}}
/* hours a second: a whole day goes by in about six minutes, most of it daylight */
const pace=h=>h>=7&&h<18?11/200:h>=18&&h<22?4/60:h>=5&&h<7?2/30:7/80
const isNight=h=>h>=21||h<5.8

/* ---------- little sprites: one letter to a pixel ---------- */
const sprite=(rows,pal)=>{const w=max(...rows.map(r=>r.length)),c=canvas(w,rows.length),g=c.getContext('2d');rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch]){g.fillStyle=pal[ch];g.fillRect(x,y,1,1)}}));return c}
const FLY=[['.OO...OO.','OAAO.OAAO','OABAOABAO','OAAAkAAAO','.OAAkAAO.','..OBkBO..','...O.O...'],['..O...O..','.OAO.OAO.','.OBAOABO.','.OAAkAAO.','..OAkAO..','..OBkBO..','...O.O...'],['....O....','...OAO...','...OAAO..','...OBAk..','...OAAk..','....OBk..','.....O...']]
const butterflies=[['#fff3d8','#eeba62'],['#ffb632','#c4513a'],['#8cc6ea','#5b6bbd'],['#ff999c','#a62a4f'],['#ffe593','#ee9b30'],['#c2bbe2','#736985']].map(([A,B])=>FLY.map(f=>sprite(f,{A,B,k:INK,O:INK})))
const bee=[['.ww....','.wwww..','OyOyOO.','yOyOyyk','.OyOyO.'],['.......','.ww....','OyOyOO.','yOyOyyk','.OyOyO.']].map(f=>sprite(f,{w:'#fff3d8',y:'#ffb632',O:INK,k:INK}))
const SPAR={O:INK,k:INK,y:'#ffb632',B:'#af7557',C:'#fff3d8',D:'#784344',H:'#987289'}
const sparrow=[['...OOO.....','..OHHHO....','.yCkBBO....','..OCBBBOO..','..OCCBBDDO.','...OCCDDDDO','....OOOOOO.','....k..k...'],['...........','...........','......OOO..','....OBBDDO.','..OOBBBDDDO','.OHkBCCDDO.','.yCCOOOOO..','..O.k..k...'],
 ['.....OO....','....ODDO...','..OOODDO...','.OHkBDDBOO.','yCCBBBBBDDO','..OCCCCOOO.','...OOOO....'],['...........','..OOO......','.OHkBOOOOO.','yCCBBBBBDDO','..OCCDDDOO.','...OODDO...','....ODDO...']].map(f=>sprite(f,SPAR))
const HOG={O:INK,S:'#784344',s:'#af7557',C:'#dcb39d',k:INK}
const hedgehog=[['....O.O.O.O.....','..OOSOSOSOSOO...','.OSsSsSsSsSsSO..','OsSsSsSsSsSsCOO.','OSsSsSsSsSsCkCCO','OsSsSsSsSsSCCCCk','.OOSsSsSCCCCOOO.','...OO....OO.....'],['....O.O.O.O.....','..OOSOSOSOSOO...','.OSsSsSsSsSsSO..','OsSsSsSsSsSsCOO.','OSsSsSsSsSsCkCCO','OsSsSsSsSsSCCCCk','.OOSsSsSCCCCOOO.','.....OO.OO......']].map(f=>sprite(f,HOG))
const bat=[['O.........O','OOO..O.O.OOO','OOOOOOOOOOO','.OO.OOO.OO.','.....O.....'],['....O.O....','..OOOOOOO..','.OOOOOOOOO.','OOO.OOO.OOO','O....O....O']].map(f=>sprite(f,{O:'#120e21'}))
const ZED=[['ZZZZ','..Z.','.Z..','ZZZZ'],['ZZZZZ','...ZZ','..ZZ.','.ZZ..','ZZZZZ'],['ZZZZZZZ','ZZZZZZZ','....ZZ.','..ZZ...','.ZZ....','ZZZZZZZ','ZZZZZZZ']].map(rows=>{const a=sprite(rows,{Z:INK}),b=sprite(rows,{Z:'#fff3d8'}),c=canvas(a.width+2,a.height+2),g=c.getContext('2d');for(const [x,y] of [[0,1],[2,1],[1,0],[1,2],[0,2],[2,2],[2,0],[0,0]])g.drawImage(a,x,y);g.drawImage(b,1,1);return c})
/* a clump of grass, leaning 0 to 3 pixels at the tips */
const tufts=[[[0,4],[2,6],[4,8],[6,6],[8,4]],[[0,5],[2,8],[5,6],[7,4]],[[1,4],[3,6],[5,5]]].map(bl=>[-1,0,1,2,3].map(lean=>{const c=canvas(14,10),g=c.getContext('2d');bl.forEach(([x,h],i)=>{for(let y=0;y<h;y++){g.fillStyle=y>h-3?'#9bd34e':i%2?'#2b6b45':'#39814a';g.fillRect(2+x+round(lean*(y/h)**2),9-y,1,1)}});return c}))
const disc=(g,x,y,r,c)=>{g.fillStyle=c;for(let j=-r;j<=r;j++){const w=floor((r*r+r*.8-j*j)**.5);g.fillRect(x-w,y+j,w*2+1,1)}}
const puffs=[1,2,3,4,5,6,7].map(r=>{const c=canvas(r*2+3,r*2+3),g=c.getContext('2d');disc(g,r+1,r+1,r,'#969acc');disc(g,r+1,r,max(1,r-1),'#c2bbe2');if(r>1)disc(g,r,r-1,floor(r/2),'#fff3d8');return c})
const clouds=[[[14,18,9],[28,12,12],[44,15,11],[58,19,7]],[[10,15,7],[22,11,9],[36,16,7]],[[12,20,9],[26,13,12],[42,10,10],[56,14,12],[72,20,8]]].map(bl=>{const c=canvas(84,28),g=c.getContext('2d');bl.forEach(([x,y,r])=>disc(g,x,y,r,'#c2bbe2'));bl.forEach(([x,y,r])=>disc(g,x,y-2,r-1,'#e6eaf4'));bl.forEach(([x,y,r])=>disc(g,x-2,y-4,r-4,'#ffffff'));g.clearRect(0,24,84,4);return c})
const moon=(()=>{const c=canvas(35,35),g=c.getContext('2d');disc(g,17,17,16,'#e8c98a');disc(g,16,16,15,'#fff3d8');[[11,11,3],[21,19,4],[13,23,2],[24,9,2]].forEach(([x,y,r])=>{disc(g,x,y,r,'#e8c98a');disc(g,x+1,y+1,r-1,'#f3dfb4')});return c})()
const sun=(()=>{const c=canvas(39,39),g=c.getContext('2d');disc(g,19,19,18,'#ffe593');disc(g,19,19,15,'#fff3d8');return c})()
/* a pool of light in five steps, the edges of the steps broken up so that it stays pixel art */
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],glows=new Map()
function glow(col){let c=glows.get(col);if(c)return c;const n=96,[r,g,b]=col.split(',').map(Number);c=canvas(n,n);const x=c.getContext('2d'),d=x.createImageData(n,n)
 for(let v=0;v<n;v++)for(let u=0;u<n;u++){const k=clamp(1-hypot(u-n/2+.5,v-n/2+.5)/(n/2)),l=floor(k*5+BAYER[(v&3)*4+(u&3)]/16)/5;const i=(v*n+u)*4;d.data[i]=r;d.data[i+1]=g;d.data[i+2]=b;d.data[i+3]=255*min(1,l**1.4)}
 x.putImageData(d,0,0);glows.set(col,c);return c}
const WARM='255,142,66',TEAL='80,240,214',VIOLET='190,120,255',ZAP='120,214,255',RED='255,84,84',GREEN='170,255,110'

/* Lamps on the buildings, measured from where each stands: [x, y, wide, tall, colour]. pane: glass that lights up, as four corners. spill: light lying on the ground. */
const LAMPS={
 house:{at:[[40,-23,64,110,TEAL],[68,-33,56,100,VIOLET],[57,-121,60,60,ZAP]],spill:[[-44,20,170,80,WARM],[4,24,90,46,WARM]],pane:[[-53,-37,-11,-18,-11,10,-53,-9],[-25,-65,6,-52,6,-24,-25,-40],[-5,-13,9,-6,9,15,-5,8],[-64,-86,-32,-71,-32,-43,-64,-61]]},
 kennel:{at:[[39,-36,64,110,TEAL],[63,-46,56,100,VIOLET],[18,-98,60,60,ZAP],[-42,-71,96,40,ZAP],[-28,-8,40,30,GREEN]],spill:[[44,14,110,50,TEAL]],pane:[]},
 gate:{at:[[-29,-95,110,110,WARM],[-1,-55,30,30,RED],[30,-20,30,30,TEAL]],spill:[[-20,8,150,70,WARM]],pane:[]},
 rest:{at:[[-34,-60,90,50,WARM],[30,-26,60,60,ZAP],[-6,-24,110,70,WARM]],spill:[[-20,10,150,64,WARM]],pane:[]},
 museum:{at:[[-68,-19,60,60,WARM],[-4,-18,60,60,WARM],[45,-30,80,80,WARM]],spill:[[-30,20,150,64,WARM]],pane:[]},
 research:{at:[[30,-46,90,120,GREEN],[-14,-70,50,50,ZAP],[50,-118,50,50,TEAL]],spill:[[0,8,150,64,GREEN]],pane:[]},
 station:{at:[[-20,-42,70,60,WARM],[20,-50,90,50,WARM]],spill:[[-30,14,140,60,WARM]],pane:[]},
 surgery:{at:[[-42,-46,70,60,WARM],[44,-62,50,50,WARM],[-84,-14,80,50,WARM]],spill:[[-70,16,130,56,WARM]],pane:[]}}
/* the gate is mirrored when it stands on the right edge of the garden */
const flip=l=>l.map(([x,...r])=>[-x,...r]),GATE_R={at:flip(LAMPS.gate.at),spill:flip(LAMPS.gate.spill),pane:[]};
/* decorations that light up after dark: how high the light is, how big and what colour */
const GLOWS={4:[40,50,WARM],6:[40,90,RED],9:[50,120,WARM],12:[10,40,RED],17:[30,110,WARM],18:[50,90,ZAP],19:[70,110,ZAP],27:[40,120,VIOLET],41:[40,50,GREEN],46:[34,90,TEAL],47:[50,140,WARM],49:[50,110,WARM],56:[40,170,WARM],57:[36,140,WARM]}

/* Animals that are up all night. They have a nap in the day more often. */
const OWLS=new Set(['fox','badger','bat','owl','rat','raccoon','mole','molerat','toad','fenraftspider'])

window.GardenLife=function(o){
 const {iso,N,OX,W,TOP,KIT,ISO,kit,P,house,GP,actors,calm,wall,bank,sp,stalk}=o
 const L={hour:12,dark:0,now:0,night:false,mood:mood(12)};let t=0
 /* the clock: a new day, whether slept through or fought through, starts in the morning. It only runs while the garden is on screen. */
 if(bank.hourDay!==bank.day||!(bank.hour>=0&&bank.hour<24)){bank.hour=7;bank.hourDay=bank.day}
 L.hour=bank.hour
 L.setHour=h=>{L.hour=bank.hour=(h%24+24)%24}

 /* ---------- wind ---------- */
 const gust=(t,x=0)=>{const q=t-x*.07;return clamp(sin(q*.43)+sin(q*.29+1.3)-.75)}
 const wind=(t,x)=>.45*sin(t*1.5+x*.8)+gust(t,x)*(1.5+.6*sin(t*5+x))
 L.wind=wind
 const bent=new Map()
 /* kit piece `name` leaning s pixels at the top, the foot staying put */
 function lean(name,s){const k=name+s;let c=bent.get(k);if(c)return c;const a=KIT[name],im=ISO[a[0]];if(!im||!im.complete||!im.naturalWidth)return null;c=canvas(a[3]+8,a[4]);const g=c.getContext('2d'),foot=a[6]
  for(let y=0;y<a[4];y+=2)g.drawImage(im,a[1],a[2]+y,a[3],2,4+round(s*max(0,(foot-y)/foot)**1.4),y,a[3],2);bent.set(k,c);return c}
 L.plant=(g,name,u,v,x,strong=1)=>{const s=calm?0:max(-1,min(3,round(wind(t,x)*strong))),c=KIT&&KIT[name]&&lean(name,s);if(c)g.drawImage(c,round(u)-KIT[name][5]-4,round(v)-KIT[name][6]);else kit(g,name,u,v)}
 const TREES=[['old-oak',-.6,3.2],['apple-tree',2.9,-.6],['old-oak',-.6,13.5],['apple-tree',-.6,18.5],['autumn-tree',-.6,24],['apple-tree',12.5,-.6],['old-oak',20,-.6],['autumn-tree',25,-.6]].filter(a=>KIT&&KIT[a[0]])   // next door's, looking over the fence
 const grass=[];{const GK=window.GARDENKIT;if(GK&&KIT)for(let i=0;i<150&&grass.length<85;i++){const x=1+hash(i,1)*(N-1),y=1+hash(i,2)*(N-1),q=GK.tiles[GK.ground[round(y)].charCodeAt(round(x))-97];if(/lawn|meadow|clover/.test(q))grass.push([x,y,i%3])}}
 L.ground=g=>{if(!o.arranging())for(const [x,y,k] of grass){const c=round(x)+','+round(y);if(wall.has(c)||GP.paths[c])continue;const [u,v]=iso(x,y);g.drawImage(tufts[k][calm?1:max(0,min(4,1+round(wind(t,x+y*.4)*1.3)))],round(u)-7,round(v)-9)}}

 /* ---------- the sky ---------- */
 const SKY0=TOP-140,SKYH=780,HORIZON=500,FADE=190,STEPS=15;let skyKey='',skyC=canvas(4,SKYH+FADE)
 function paintSky(){const m=L.mood,k=[...m.top,...m.low,...m.tint].map(v=>v>>1).join();if(k===skyKey)return;skyKey=k;const g=skyC.getContext('2d'),under=m.tint.map(v=>v/255),col=i=>{const f=clamp(i/(STEPS-1));return css([0,1,2].map(j=>min(255,lerp(m.top[j],m.low[j],f)/under[j])))},VOID=css([18,14,33].map((v,j)=>v/under[j]))
  for(let y=0;y<SKYH;y++){const f=min(1,(y/HORIZON))*(STEPS-1),i=floor(f),q=f-i;for(let x=0;x<4;x+=2){g.fillStyle=col(q>.86||q>.66&&((x>>1)+(y>>1))%2?i+1:i);g.fillRect(x,y,2,1)}}
  /* past the bottom of the sky it goes dark, a dither at a time */
  for(let y=0;y<FADE;y++)for(let x=0;x<4;x++){g.fillStyle=(BAYER[(y&3)*4+x]+.5)/16<y/FADE?VOID:col(STEPS-1);g.fillRect(x,SKYH+y,1,1)}
  L.voidCol=VOID}
 const fenceTop=u=>169+abs(u-OX)/2-44
 const stars=[];for(let i=0;i<150;i++){const u=OX+(hash(i,5)-.5)*W*.96,v=SKY0+40+hash(i,6)*(fenceTop(u)-SKY0-50);if(v<560)stars.push([round(u),round(v),i%9===0?2:1,hash(i,7)*6])}
 const arc=k=>[OX-330+k*600,128-58*sin(k*PI)]   // where the sun or the moon has got to
 const heaven=()=>{const h=o.arranging()?12:L.hour,n=h>=20?(h-20)/10.5:h<6.5?(h+4)/10.5:null;return{moon:n,sun:h>5.4&&h<20.6?(h-5.4)/15.2:null}}
 L.depth=(u,v)=>(v-185)/16;L.sparrow=sparrow[0];L.lamps=[];L.moonAt=null;L.windowOut=false   // the last three belong to garden-nights.js
 const moonPos=q=>{if(L.moonAt)return L.moonAt;const [u,v]=arc(q);return[u,v+abs(q-.5)**3*900]}
 L.sky=(g,x,y,w,h)=>{paintSky();if(SKY0>y){g.fillStyle=css(L.mood.top.map((v,j)=>min(255,v/(L.mood.tint[j]/255))));g.fillRect(x,y,w,SKY0-y+1)}
  const end=SKY0+SKYH+FADE;if(y+h>end){g.fillStyle=L.voidCol;g.fillRect(x,end-1,w,y+h-end+2)}
  g.save();g.translate(0,SKY0);g.fillStyle=g.createPattern(skyC,'repeat');const a=max(0,y-SKY0),b=min(SKYH+FADE,y+h-SKY0);if(b>a)g.fillRect(x,a,w,b-a);g.restore()
  const q=heaven(),S=L.dark
  if(S>.35)for(const [u,v,s,p] of stars)if(calm||sin(t*1.3+p*9)>-.75)g.fillStyle='#fff3d8',g.fillRect(u,v,s,s)
  if(q.sun!=null){const [u,v]=arc(q.sun);g.drawImage(sun,round(u)-19,round(v+abs(q.sun-.5)**3*900)-19)}
  if(q.moon!=null&&q.moon<1){const [u,v]=moonPos(q.moon);g.drawImage(moon,round(u)-17,round(v)-17)}
  for(let i=0;i<6;i++){const c=clouds[i%3],span=W+300,u=((i*373+t*(3+i%3*1.6))%span)-150;g.globalAlpha=lerp(.95,.5,S);g.drawImage(c,round(u),round(-60+hash(i,9)*150+abs(u-OX)*.34),84*(1+i%2),28*(1+i%2))}g.globalAlpha=1}

 /* ---------- the wildlife ---------- */
 const rndLawn=()=>[2+random()*(N-3),2+random()*(N-3)],near=()=>{const [a,b]=o.middle();return[max(1,min(N,a+(random()-.5)*15)),max(1,min(N,b+(random()-.5)*17))]}
 const spots=()=>{const r=random(),z=actors.find(a=>a.bed&&!a.bed.wake&&!a.inside&&random()<.4);if(z&&r<.35)return{x:z.x+.1,y:z.y+.1,z:30,on:z};if(r<.5&&GP.things.length){const q=GP.things[floor(random()*GP.things.length)],m=SHED.middle(q);return{x:m[0]+.2,y:m[1]+.2,z:SHED.lawnSize(q.id)*.45}}const [x,y]=near();return{x,y,z:4}}
 const flies=butterflies.map((art,i)=>{const [x,y]=near();return{art,x,y,z:20+i*4,to:spots(),sit:0,seed:i*1.7}}),bees=[0,1].map(i=>{const [x,y]=near();return{x,y,to:near(),sit:0,seed:i*3}})
 const flock=[0,1,2].map(i=>({i,x:0,y:0,z:300,mode:'away',peck:0,left:i%2===0}));let flockAt=4+random()*8
 const hog={x:N-1,y:N-1,to:null,on:false,wait:0},flying=[0,1,2].map(i=>({i})),fire=[];for(let i=0;i<18;i++)fire.push({x:2+hash(i,21)*(N-3),y:2+hash(i,22)*(N-3),p:hash(i,23)*9})
 const leaves=[];let leafAt=0,playAt=9
 function away(b){if(b.mode==='away'||b.mode==='off')return;b.mode='off';b.vx=b.left?-1:1;b.t=t+random()*.15}
 L.shoo=(x,y,r=2)=>flock.forEach(b=>{if(b.mode==='ground'&&hypot(b.x-x,b.y-y)<r)flock.forEach(away)})
 function critters(dt){const day=!L.night&&L.hour>6.6&&L.hour<20
  for(const f of flies){if(!day){f.z=min(420,f.z+dt*60);continue}if(f.z>400){[f.x,f.y]=near();f.to=spots()}
   if(f.sit>0){f.sit-=dt;if(f.to.on&&(f.to.on.wake||!f.to.on.bed))f.sit=0;if(f.sit<=0)f.to=spots();continue}
   const dx=f.to.x-f.x,dy=f.to.y-f.y,d=hypot(dx,dy),w=t*2.1+f.seed;if(d<.15&&abs(f.z-f.to.z)<3){f.sit=2+random()*4;f.x=f.to.x;f.y=f.to.y;f.z=f.to.z;continue}
   const v=min(1.1,d*1.2+.15)*dt;f.x+=dx/(d||1)*v+sin(w*2.3)*.7*dt*min(1,d);f.y+=dy/(d||1)*v+cos(w*1.9)*.7*dt*min(1,d);f.z+=((d>1?26+sin(w*3)*9:f.to.z)-f.z)*min(1,dt*2.4)}
  for(const b of bees){if(!day)continue;b.sit-=dt;const d=hypot(b.to[0]-b.x,b.to[1]-b.y);if(d<.2){if(b.sit<-1.5)b.sit=1.5;if(b.sit<0&&b.sit>-1.5&&random()<.05)b.to=near()}else{const v=min(1.7,d*2)*dt/d;b.x+=(b.to[0]-b.x)*v;b.y+=(b.to[1]-b.y)*v}}
  /* three sparrows drop in, hop about and peck, and are off the moment anything with teeth comes near */
  if(day&&flock.every(b=>b.mode==='away')&&(flockAt-=dt)<0){let c;for(let i=0;i<20;i++){c=near();if(!wall.has(round(c[0])+','+round(c[1]))&&!actors.some(a=>!a.inside&&hypot(a.x-c[0],a.y-c[1])<3))break}
   flock.forEach(b=>{b.gx=max(1,min(N,c[0]+[-.7,.7,.1][b.i]));b.gy=max(1,min(N,c[1]+[.3,-.2,1][b.i]));b.x=b.gx+7;b.y=b.gy-3;b.z=230+b.i*20;b.mode='in';b.left=true});flockAt=14+random()*18;L.stayTill=t+14+random()*12
   const cat=actors.find(a=>!a.retired&&!a.inK&&!a.bed&&['cat','fox','lynx','dog'].includes(sp(a.a)));if(cat&&random()<.6)setTimeout(()=>stalk(cat,c[0],c[1]),3500)}
  if(flock.some(b=>b.mode==='ground')&&(t>L.stayTill||!day||flock.some(b=>b.mode==='ground'&&actors.some(a=>!a.retired&&!a.inside&&!a.bed&&hypot(a.x-b.x,a.y-b.y)<1.5))))flock.forEach(away)
  for(const b of flock){if(b.mode==='in'){const k=min(1,dt*1.5);b.x+=(b.gx-b.x)*k;b.y+=(b.gy-b.y)*k;b.z-=min(b.z,max(20,b.z*1.5)*dt);if(b.z<=0){b.mode='ground';b.x=b.gx;b.y=b.gy;b.next=t+random()}}
   else if(b.mode==='ground'){if(t>b.next){const r=random();if(r<.55)b.peck=t+.5;else if(r<.85){b.left=random()<.5;b.hop=t;const s=(b.left?-1:1)*.25;b.x=max(1,min(N,b.x+s));b.y=max(1,min(N,b.y-s))}b.next=t+.5+random()*.9}}
   else if(b.mode==='off'&&t>b.t){b.z+=(60+b.z)*1.4*dt;b.x+=b.vx*3.2*dt;b.y-=b.vx*1.4*dt+dt;if(b.z>420)b.mode='away'}}
  if(L.night){if(!hog.on&&!hog.done){hog.on=true;hog.x=N-2;hog.y=N+.4;hog.to=near()}if(hog.on){if(hog.wait>0)hog.wait-=dt;else{const d=hypot(hog.to[0]-hog.x,hog.to[1]-hog.y);if(d<.2){hog.wait=2+random()*3;hog.to=near()}else{hog.left=hog.to[0]-hog.x-(hog.to[1]-hog.y)<0;hog.x+=(hog.to[0]-hog.x)/d*.55*dt;hog.y+=(hog.to[1]-hog.y)/d*.55*dt}}}}
  else if(hog.on){hog.wait=0;hog.to=[N-2,N+.4];const d=hypot(hog.to[0]-hog.x,hog.to[1]-hog.y);hog.left=hog.to[0]-hog.x-(hog.to[1]-hog.y)<0;if(d<.3)hog.on=false;else{hog.x+=(hog.to[0]-hog.x)/d*1.6*dt;hog.y+=(hog.to[1]-hog.y)/d*1.6*dt}}
  /* leaves come off next door's trees when it blows */
  if(gust(t)>.25&&TREES.length&&leaves.length<14&&(leafAt-=dt)<0){leafAt=.35;const q=TREES[floor(random()*TREES.length)],[u,v]=iso(q[1],q[2]);leaves.push({u:u-40+random()*80,v:v-110+random()*40,end:v+50+random()*170,s:random()*9,c:q[0]==='autumn-tree'?['#ee9b30','#c4513a']:['#9bd34e','#2b6b45']})}
  for(let i=leaves.length;i--;){const l=leaves[i];if(l.v<l.end){l.v+=20*dt;l.u+=(16+sin(t*2+l.s)*26)*dt+gust(t)*30*dt}else if((l.rest=(l.rest||0)+dt)>5)leaves.splice(i,1)}
  /* now and then somebody goes after a butterfly */
  if(day&&(playAt-=dt)<0){playAt=14+random()*16;const a=actors.filter(a=>!a.retired&&!a.inK&&!a.bed),f=flies[floor(random()*flies.length)];if(a.length&&f)stalk(a[floor(random()*a.length)],f.x,f.y)}}
 const put=(g,c,u,v,k,flip)=>{const w=c.width*k,h=c.height*k;if(flip){g.save();g.translate(round(u),round(v));g.scale(-1,1);g.drawImage(c,-round(w/2),-h,w,h);g.restore()}else g.drawImage(c,round(u-w/2),round(v)-h,w,h)}
 L.items=out=>{
  TREES.forEach(([k,x,y],i)=>out.push({d:-60+x+y,draw(g){const [u,v]=iso(x,y);L.plant(g,k,u,v,x+y+i*3,1.2)}}))
  if(calm||o.arranging())return
  for(const f of flies)if(f.z<400)out.push({d:f.x+f.y+.6,draw(g){const [u,v]=iso(f.x,f.y),w=f.sit>0?[2,2,2,1,0,1][floor(t*3+f.seed)%6]:[0,1,2,1][floor(t*13+f.seed*3)%4];put(g,f.art[w],u,v-f.z,1.5,floor(f.seed)%2)}})
  if(!L.night&&L.hour<19.5)for(const b of bees)out.push({d:b.x+b.y+.6,draw(g){const [u,v]=iso(b.x,b.y);put(g,bee[floor(t*22)%2],u+sin(t*3+b.seed)*7,v-15+sin(t*5+b.seed)*4,1.5,cos(t*3+b.seed)<0)}})
  for(const b of flock)if(b.mode!=='away')out.push({d:b.x+b.y+(b.z>20?30:.1),draw(g){const [u,v]=iso(b.x,b.y),up=b.mode!=='ground'||t<(b.hop||0)+.18;put(g,sparrow[b.mode==='ground'?t<b.peck&&t*8%2<1?1:0:2+floor(t*14+b.i)%2],u,v-b.z-(up&&b.mode==='ground'?5:0),1.5,b.mode==='ground'?!b.left:b.mode==='off'?b.vx>0:false)}})
  if(hog.on)out.push({d:hog.x+hog.y,draw(g){const [u,v]=iso(hog.x,hog.y);put(g,hedgehog[hog.wait>0?0:floor(t*6)%2],u,v+(hog.wait>0&&sin(t*9)>.6?1:0),1.5,hog.left)}})
 }
 function chimney(g,u,v,n,seed){for(let j=0;j<n;j++){const k=(t/6.5+j/n+seed)%1,r=k<.78?1+floor(k*8):floor((1-k)/.22*5);if(r<0)continue;const c=puffs[min(6,max(0,r))];g.globalAlpha=k<.45?.92:k<.7?.75:.5;g.drawImage(c,round(u+sin(k*6+j)*3+k*k*46*(1+gust(t)*.8)-c.width/2),round(v-k*78-c.height/2))}g.globalAlpha=1}
 L.air=g=>{if(calm)return
  const [u,v]=iso(...house);if(!L.noSmoke){chimney(g,u-25,v-172,8,0);chimney(g,u-16,v-168,6,.37)}
  if(P.museum&&(L.hour>16.5||L.hour<8.5)){const [a,b]=iso(...P.museum);chimney(g,a+31,b-158,7,.2)}
  for(const l of leaves){const f=l.v>=l.end?0:floor(t*5+l.s)%3;g.fillStyle=l.c[1];g.fillRect(round(l.u),round(l.v),f===1?3:6,f===1?5:3);g.fillStyle=l.c[0];g.fillRect(round(l.u),round(l.v),f===1?3:5,f===1?3:2)}
  if(L.night)flying.forEach(({i})=>{const k=(t/(11+i*3)+i*.37)%1.6;if(k<1){const x=OX+(i%2?1:-1)*(k-.5)*1500;put(g,bat[floor(t*9+i)%2],x,130+i*70+abs(x-OX)*.3+sin(t*2.4+i)*26,3,false)}})}

 /* ---------- lamplight ---------- */
 /* The light is a picture of its own, a flat colour with pools of light added to it, multiplied over the garden. */
 const lay=canvas(8,8),lg=lay.getContext('2d'),lit={k:'',t:0}
 const each=fn=>{for(const id in LAMPS){const at=id==='house'?house:P[id];if(!at||id==='research'&&!o.tower())continue;fn(id==='gate'&&at[0]===N+1?GATE_R:LAMPS[id],iso(...at),id)}}
 L.light=(g,x,y,w,h)=>{const m=L.mood,S=L.dark;if(o.arranging()||m.tint.every(v=>v>253))return
  const q=2,x0=floor(x/q)*q,y0=floor(y/q)*q,W2=Math.ceil(w/q)+2,H2=Math.ceil(h/q)+2,show=()=>{g.save();g.globalCompositeOperation='multiply';g.drawImage(lay,x0,y0,W2*q,H2*q);g.restore()}
  const same=[x0,y0,W2,H2].join();if(same===lit.k&&!L.lamps.length&&t-lit.t<.06&&t>=lit.t){show();return}lit.k=same;lit.t=t   // the lamps flicker slowly: sixteen pictures a second is plenty unless the view moves
  if(lay.width!==W2||lay.height!==H2){lay.width=W2;lay.height=H2}
  lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.globalAlpha=1;lg.fillStyle=css(m.tint);lg.fillRect(0,0,W2,H2);lg.setTransform(1/q,0,0,1/q,-x0/q,-y0/q);lg.imageSmoothingEnabled=false
  if(S>.05){lg.globalCompositeOperation='lighter'
   const add=(u,v,a,b,c,k=1)=>{if(u+a<x||u-a>x+w||v+b<y||v-b>y+h)return;lg.globalAlpha=min(1,S*k);lg.drawImage(glow(c),round(u-a/2),round(v-b/2),a,b)}
   const fl=calm?1:.94+.06*sin(t*7)*sin(t*3.1)
   each((l,[u,v],id)=>{l.spill.forEach(([a,b,c,d,e])=>add(u+a,v+b,c*1.25,d*1.25,e,.75*fl));l.at.forEach(([a,b,c,d,e])=>add(u+a,v+b,c*1.2,d*1.2,e,.85))
    lg.globalAlpha=S;lg.fillStyle='#ffe2a0';l.pane.forEach((p,i)=>{if(!(L.windowOut&&id==='house'&&i===1))poly(lg,p,u,v)})})
   for(const [u,v,r,c,k] of L.lamps)add(u,v,r*1.4,r,c,k)
   for(const q of GP.things){const e=GLOWS[q.id];if(e){const [u,v]=iso(...SHED.middle(q));add(u,v-e[0],e[1],e[1],e[2],.9);add(u,v,e[1]*1.4,e[1]*.7,e[2],.5)}}
   if(!calm)for(const f of fire){const k=firefly(f);if(k)add(k[0],k[1],34,34,GREEN,k[2]*.8)}
   const s=heaven();if(s.moon!=null&&s.moon<1){const [a,b]=moonPos(s.moon);add(a,b,190,190,'150,160,255',.6);lg.globalAlpha=S;disc(lg,round(a),round(b),17,'#ffffff')}
   lg.globalAlpha=S;lg.fillStyle='#fff';for(const [u,v,z] of stars)if(z>1)lg.fillRect(u,v,z,z)}
  show()}
 const poly=(g,p,u,v)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(u+p[i],v+p[i+1]);g.fill()}
 function firefly(f){const k=sin(t*1.1+f.p*5);if(k<-.1)return null;const [u,v]=iso(f.x+sin(t*.23+f.p)*1.6,f.y+cos(t*.19+f.p*2)*1.6);return[u,v-16-sin(t*.7+f.p)*10,clamp(k+.1)]}
 /* what shines by itself, and the Zs, on top of the dark */
 L.after=g=>{const S=o.arranging()?0:L.dark
  if(S>.05){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,170,60,${(.36*S).toFixed(3)})`;each((l,[u,v],id)=>l.pane.forEach((p,i)=>{if(id!=='house'||i!==1)poly(g,p,u,v)}))
   each((l,[u,v])=>l.spill.forEach(([a,b,c,d,e])=>{if(e===WARM){g.globalAlpha=.2*S;g.drawImage(glow(WARM),round(u+a-c*.6),round(v+b-d*.6),round(c*1.2),round(d*1.2))}}));g.restore()
   if(!calm){for(const f of fire){const k=firefly(f);if(k&&S>.5){g.fillStyle=k[2]>.6?'#fff3a0':'#9bd34e';g.fillRect(round(k[0])-1,round(k[1])-1,k[2]>.5?3:2,k[2]>.5?3:2)}}
    if(S>.6){const [u,v]=iso(...house);for(let i=0;i<4;i++){g.fillStyle=i%2?'#fff3d8':'#e8c98a';const a=t*(2.3+i*.4)+i*2;g.fillRect(round(u+2+cos(a)*(14+i*4)+sin(a*2.7)*5),round(v+2+sin(a*1.3)*13),floor(t*14+i)%2?4:2,2)}}}}
  for(const a of actors){const z=L.asleep(a);if(!z||a.inside)continue;const [u,v]=iso(a.x,a.y),s=a.flip?-1:1,q=(performance.now()+a.zs)/2600
   for(let i=0;i<3;i++){const k=(q+i/3)%1;if(calm&&i!==1)continue;const c=ZED[k<.35?0:k<.7?1:2];g.globalAlpha=k>.85?.5:1;g.drawImage(c,round(u+s*20+sin(k*7+i)*4+k*10*s-c.width/2),round(v-26-(calm?14:k*46)-c.height/2),c.width,c.height)}g.globalAlpha=1}}

 /* ---------- bed ---------- */
 /* a.bed = {t: when it lay down, wake: when it got up, until: when a nap ends}. */
 L.asleep=a=>a.pose&&(!a.pose.sleep||a.pose.rise!=null||a.pose.nod<Anim.NOD)?false:a.retired?performance.now()-a.react>=1500:!!a.bed&&!a.bed.wake&&performance.now()-a.bed.t>Anim.NOD
 const first=L.hour;actors.forEach(a=>{a.zs=random()*2600;a.owl=OWLS.has(sp(a.a));a.tired=random()*9000;if(isNight(first)&&!a.owl&&!a.retired&&!(a.bed&&!a.bed.wake))a.bed={t:-1e5}})
 L.wake=a=>{if(a.bed&&!a.bed.wake){a.bed.wake=performance.now()}}
 L.allDown=now=>actors.forEach(a=>{if(!a.retired&&!a.inside&&!(a.bed&&!a.bed.wake))a.bed={t:now+random()*1100,hold:true};else if(a.bed)a.bed.hold=true})
 L.allUp=now=>actors.forEach(a=>{if(a.bed&&!a.bed.wake)a.bed.wake=now+random()*700})
 function beds(now){for(const a of actors){if(a.retired||a.inK||a.held){a.bed=null;continue}const b=a.bed
  if(b){if(b.hold)continue;if(b.wake){if(now-b.wake>Anim.RISE){a.bed=null;a.wait=400;a.nextNap=now+40000+random()*60000}}
   else if(b.until?now>b.until:!L.night&&now>(b.up=b.up||now+random()*5000))b.wake=now;continue}
  if(a.wait<=0||now-a.react<4000)continue
  if(L.night&&!a.owl){if(!a.dusk)a.dusk=now;if(now-a.dusk>a.tired)a.bed={t:now}}else{a.dusk=0;a.nextNap=a.nextNap||now+(a.owl?6000:15000)+random()*50000;if(!L.night&&now>a.nextNap)a.bed={t:now,until:now+(a.owl?20000:9000)+random()*12000}}}}

 L.tick=(now,dt,held)=>{t=now/1000;if(!held)L.setHour(L.hour+pace(L.hour)*dt/1000);L.mood=mood(o.arranging()?12:L.hour);L.dark=L.mood.dark;L.night=isNight(L.hour);if(!held)beds(now);if(!calm)critters(min(.1,dt/1000))}
 L.tick(performance.now(),0);return L}
window.GardenLife.isNight=isNight
})()
