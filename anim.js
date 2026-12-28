/* Moves the animals. cast.js draws every animal out of the same parts (tail, legs, body, arms, ears, head, eyes); this takes those
   parts at rest, poses each one separately and puts them back together, so any animal, hybrids included, breathes, blinks, runs,
   winds up a bite, reels from a blow and falls over without anybody drawing the frames.
   Anim.draw(ctx,look,x,y,k,o) draws one with its feet at x,y and k screen pixels to the pixel. `look` is what lookOf() returns:
   look.rig={g} is an animal made of parts, look.flock is three pigeons, and anything else (bosses, pets) keeps its own drawn frames.
   o says what it is doing: who (any object, one per animal), t (now), clip and ct (the fight clip and how long it has been playing),
   gait 'walk'/'run', fly, low (nearly dead), hit {f,v,p}, fall, sleep (with nod or rise while it lies down or gets up), held, tint. Times in ms; distances in the sprite's own pixels. */
(function(){
const N=48,W=96,H=88,OX=24,OY=34,FOOT=43,CX=48,GY=FOOT+OY
const rgb=(h,a=255)=>(a<<24|parseInt(h.slice(4,6),16)<<16|parseInt(h.slice(2,4),16)<<8|parseInt(h.slice(0,2),16))>>>0
const INK=rgb('301832'),CREAM=rgb('fff3d8'),DROP=rgb('8cc6ea'),DROP2=rgb('fff3d8'),DUST=rgb('dcb39d')
const {sin,cos,PI,abs,round,floor,min,max,hypot}=Math
const clamp=x=>x<0?0:x>1?1:x
const ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)}          // 0 before a, 1 after b
const bump=(x,a,b,c,d)=>ease(a,b,x)*(1-ease(c,d,x))                     // up between a and b, down between c and d
const hash=(s,n)=>{let h=Math.imul(s^n*374761393,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
const calm=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}}

/* ---------- the parts ---------- */
const swap=v=>((v&255)<<24|(v>>>8&255)<<16|(v>>>16&255)<<8|v>>>24)>>>0
function part(px){const p=new Uint32Array(N*N);let x0=N,y0=N,x1=-1,y1=-1
 for(let i=0;i<N*N;i++)if(px[i]){p[i]=swap(px[i]);const x=i%N,y=i/N|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return x1<0?null:{p,x0,y0,x1,y1,sx:0,sy:0}}
/* how far part a has to slide to lie on part b */
function match(a,b){if(!a||!b)return[0,0];const L=[];for(let y=a.y0;y<=a.y1;y++)for(let x=a.x0;x<=a.x1;x++)if(a.p[y*N+x])L.push(x,y,a.p[y*N+x])
 let best=-1,at=[0,0];for(let v=-15;v<=15;v++)for(let u=-11;u<=11;u++){let n=0;for(let i=0;i<L.length;i+=3){const x=L[i]+u,y=L[i+1]+v;if(x>=0&&y>=0&&x<N&&y<N&&b.p[y*N+x]===L[i+2])n++}
  n-=(abs(u)+abs(v))*.01;if(n>best){best=n;at=[u,v]}}return at}
/* ears come in pairs: cut them into left and right so that one can twitch */
function pair(e,mid){const seen=new Uint8Array(N*N),L=new Uint32Array(N*N),R=new Uint32Array(N*N)
 for(let k=0;k<N*N;k++)if(e.p[k]&&!seen[k]){const q=[k];seen[k]=1;let sx=0;for(const c of q){sx+=c%N;for(const d of [-49,-48,-47,-1,1,47,48,49])if(e.p[c+d]&&!seen[c+d]){seen[c+d]=1;q.push(c+d)}}
  const to=sx/q.length<mid?L:R;for(const c of q)to[c]=e.p[c]}
 return[L,R].map(p=>{const q=part(p.map(swap));return q&&{...q,sx:e.sx,sy:e.sy}})}
/* heavy eyelids: the top of each eye covered in the colour of the face */
function lids(eyes,head){const n=new Map();for(const v of head.p)if(v&&v!==INK)n.set(v,(n.get(v)||0)+1)
 const skin=[...n].sort((a,b)=>b[1]-a[1])[0]?.[0]||INK,q={...eyes,p:eyes.p.slice()},seen=new Uint8Array(N*N)
 for(let k=0;k<N*N;k++)if(eyes.p[k]&&!seen[k]){const c=[k];seen[k]=1;let a=N,b=0;for(const i of c){const y=i/N|0;a=min(a,y);b=max(b,y);for(const d of [-48,-1,1,48])if(eyes.p[i+d]&&!seen[i+d]){seen[i+d]=1;c.push(i+d)}}
  if(b-a<4)continue;const m=a+round((b-a)*.52);for(const i of c){const y=i/N|0;if(y<m&&eyes.p[i]!==INK)q.p[i]=skin;else if(y===m)q.p[i]=INK}}
 return q}

/* Who they are, by body and head number: the order of the animals in cast.js. */
const WHO='dog rat cat pigeon raccoon goose newt fox mole bat toad terrapin badger adder deer owl bulldog crocodile wildboar redsquirrel fenraftspider lynx meerkat zebra warthog vulture cheetah molerat hippo flamingo monitor bullfrog ibis shoebill elephant rhino baboon chameleon secretary okapi'.split(' ')
const HEAVY=new Set(['terrapin','badger','bulldog','hippo','elephant','rhino','mole','molerat','newt','crocodile','monitor','chameleon']),TINY=new Set(['rat','pigeon','newt','bat','redsquirrel','molerat','meerkat','mole'])
const STIFF=new Set([4,6,7,11,12,14,15,17,21])   // crowns, crests, brows and antlers do not twitch
/* What each one does with itself while it stands about. H: done with the head (so a hybrid does what its head's animal does), B: with the body. */
const HABIT={
 dog:{H:['pant','pant','tilt'],B:['scratch','wag','stretch']},rat:{H:['sniff','sniff'],B:['wash']},cat:{H:['slowblink','lookback'],B:['wash','lash','stretch']},pigeon:{H:['peck','peck','coo'],B:['preen','flap']},
 raccoon:{H:['sniff'],B:['rub','rub','buttscratch']},goose:{H:['neckup','honk'],B:['flap','preen']},newt:{H:['gulp'],B:['pushups','slowtail']},fox:{H:['root','tilt'],B:['wiggle','stretch']},
 mole:{H:['sniff'],B:['dig','dig']},bat:{H:['tilt','sniff'],B:['flap','wrap']},toad:{H:['gulp','slowblink'],B:['puff','puff']},terrapin:{H:['slowblink'],B:['hide','hide']},
 badger:{H:['root'],B:['dig','scratch','shake']},adder:{H:['flick','flick'],B:['sway']},deer:{H:['graze','alert'],B:['stamp','earflick']},owl:{H:['swivel','swivel','slowblink'],B:['puff','preen']},
 bulldog:{H:['pant','pant','snort'],B:['scoot','shake']},crocodile:{H:['gape','gape'],B:['slowtail']},wildboar:{H:['root','snort'],B:['stamp','shake']},redsquirrel:{H:['nibble','nibble'],B:['lash','alert']},
 fenraftspider:{H:['bobble'],B:['feel','feel','pushups']},lynx:{H:['slowblink','lookback'],B:['wiggle','wash','stretch']},meerkat:{H:['lookback','lookback'],B:['sentry','sentry']},zebra:{H:['snort','graze'],B:['stamp','lash']},
 warthog:{H:['root','snort'],B:['dig','lash']},vulture:{H:['bobble','lookback'],B:['spread','preen']},cheetah:{H:['yawn','slowblink'],B:['stretch','lash']},molerat:{H:['sniff','nibble'],B:['dig','reverse']},
 hippo:{H:['gape','gape'],B:['earflick','slowtail']},flamingo:{H:['peck'],B:['preen','flap','swap']},monitor:{H:['flick','flick'],B:['pushups','slowtail']},bullfrog:{H:['gulp'],B:['puff','puff']},
 ibis:{H:['peck','peck'],B:['preen']},shoebill:{H:['stare','bow'],B:['flap']},elephant:{H:['trunk'],B:['earflap','earflap','rock']},rhino:{H:['snort'],B:['stamp','earflick']},
 baboon:{H:['yawn','lookback'],B:['buttscratch','buttscratch']},chameleon:{H:['tongue','slowblink'],B:['rock','rock']},secretary:{H:['bobble','lookback'],B:['stamp','flap']},okapi:{H:['graze','lick'],B:['earflick','earflick']}}
/* How they go for somebody. bite: rear back, then snap. butt: head down, then up under it. swipe: with a paw. peck, lash (snakes and long tongues), arms. */
const STYLE={cat:'swipe',lynx:'swipe',cheetah:'swipe',badger:'swipe',mole:'swipe',pigeon:'peck',goose:'peck',owl:'peck',vulture:'peck',flamingo:'peck',ibis:'peck',shoebill:'peck',secretary:'peck',
 deer:'butt',wildboar:'butt',warthog:'butt',rhino:'butt',zebra:'butt',okapi:'butt',elephant:'butt',terrapin:'butt',adder:'lash',toad:'lash',bullfrog:'lash',chameleon:'lash',newt:'lash',monitor:'lash'}

const rigs=new Map()
function rig(g,form=''){const key=form+g.join();let r=rigs.get(key);if(r)return r
 if(rigs.size>90)rigs.delete(rigs.keys().next().value)
 const raw=(l,row,t,side=0)=>{try{return part(spriteSide(g,row,t,form,l,side))}catch(e){return null}}
 const body=raw(2,0,0)||raw(5,0,0),head=raw(5,0,0)||body,store={},off={}
 const slide=(l,row,t)=>off[l+'_'+row+'_'+t]??=row+t?match(raw(l,row,t),l===2?body:head):[0,0]
 /* part l as it is drawn in clip `row`, frame t, slid back to where the animal stands at rest */
 const art=(l,row=0,t=0,side=0)=>{const k=l+'_'+row+'_'+t+'_'+side;if(k in store)return store[k];const q=raw(l,row,t,side);if(q)[q.sx,q.sy]=slide(l>3?5:2,row,t);return store[k]=q}
 const b=WHO[g[2]]||'dog',h=WHO[g[5]]||'dog',arms=art(3,0,0,1),coil=g[1]===13,eyes=art(6,0,0),ears=art(4,0,0),free=!form&&arms?arms.y1<39&&b!=='cat':true
 const hind=WHO[g[1]]||'dog',biped=free&&!coil&&hind!=='fenraftspider',flock=!!form
 r={g,form,art,body,head,b,h,free,coil,flock,kit:g.slice(0,6).some((v,i)=>typeof AFCAST!=='undefined'&&v>=AFCAST.base[i]),
  mx:(body.x0+body.x1)/2,hx:(head.x0+head.x1)/2,hy:(head.y0+head.y1)/2,ears:ears?pair(ears,(head.x0+head.x1)/2):[],half:eyes&&lids(eyes,head),
  gait:coil?'slither':hind==='fenraftspider'?'crawl':!biped&&['toad','bullfrog'].includes(hind)||hind==='redsquirrel'?'hop':biped?'two':HEAVY.has(b)?'trot':'gallop',
  wing:['pigeon','goose','bat','owl','vulture','flamingo','ibis','shoebill','secretary'].includes(flock?'pigeon':['dog','rat','pigeon','cat'][g[3]]||WHO[g[3]-1]),   // arms are numbered differently from bodies: pigeon before cat, then one ahead
  upright:biped&&!['pigeon','goose','owl','vulture','flamingo','ibis','shoebill','secretary','bat'].includes(b),
  style:g[3]===20?'swipe':STYLE[h]||'bite',stiff:STIFF.has(g[4]),size:TINY.has(b)?.7:['elephant','hippo','rhino'].includes(b)?1.5:1,
  neck:['goose','flamingo','ibis','shoebill','secretary'].includes(b),   // too long in the neck to lie on its back
  sag:max(0,FOOT-body.y1-1),   // how far the body can sink before its belly is on the floor
  drop:max(0,FOOT-head.y1)}
 rigs.set(key,r);return r}

/* ---------- the poses ---------- */
/* A pose at rest. b: body, h: head on top of that, sy: extra height in the chest, pitch: nose up (pixels in ten), lean: shoulders forward,
   legs [hind far, hind near, front far, front near]: how far the foot is forward, how far off the floor, and how bent; arm: which drawn wing or arm; inside: the head goes behind the body. */
function rest(){return{bx:0,by:0,sy:0,pitch:0,lean:0,hx:0,hy:0,tilt:0,turn:false,ear:[0,0],flat:0,tx:0,ty:0,tuck:0,legs:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],stand:0,arm:null,arms:[0,0],mouth:null,eyes:0,wave:0,
 rot:0,sq:0,z:0,ground:false,inside:false,flash:false,snot:0,wrap:false,sweat:-1,dust:-1}}
const O={}   // what an animal does with itself: (pose, how far through 0-1, ms since it began, rig)
const env=(p,a=.15)=>bump(p,0,a,1-a,1)
O.pant=(P,p,m)=>{if(m%260<150)P.mouth='bite';const e=env(p);P.hy+=e*(m%260<130?1:0);P.sy+=m%260<130?1:0;P.ty-=sin(m/60)*2*e}
O.tilt=(P,p)=>{P.tilt+=env(p,.2)*3;P.hx+=env(p,.2);P.ear[1]+=env(p,.2)*2}
O.wag=(P,p,m)=>{P.tx+=sin(m/45)*3*env(p);P.lean+=round(sin(m/45))*.6*env(p)}
O.scratch=(P,p,m,r)=>{const e=env(p);P.pitch+=2.4*e;P.legs[1]=[9*e+sin(m/28)*2*e,13*e+cos(m/28)*2*e,-3*e];P.tilt+=2.5*e;P.hy+=3*e;P.hx-=2*e;P.by+=2*e;if(e>.6)P.eyes=1;P.ear[0]+=sin(m/28)*2*e}
O.stretch=(P,p)=>{const a=bump(p,0,.2,.45,.6),b=bump(p,.5,.65,.85,1);P.pitch-=3.5*a;P.by+=3*a;P.legs[2][0]+=5*a;P.legs[3][0]+=6*a;P.hy-=1*a;P.ty-=3*a;P.lean+=4*b;P.legs[0][0]-=5*b;P.legs[1][0]-=5*b;P.hy-=2*b;if(a>.5||b>.5)P.eyes=1;if(a>.6)P.mouth='bite'}
O.sniff=(P,p,m)=>{const e=env(p);P.hy-=2*e;P.hx+=e+(sin(m/38)>0?1:0)*e;P.tilt+=1.2*e;P.ear[0]+=(sin(m/70)>0?1:0)*e}
O.wash=(P,p,m,r)=>{const e=env(p),s=sin(m/85);P.hy+=3*e+s*e;P.hx-=1*e;P.tilt-=1.5*e;if(e>.5)P.eyes=1;if(r.free){P.arms=[(4+s)*e,(7+s*2)*e];P.mouth=null}else{P.legs[3]=[(5+s)*e,(13+s*2)*e,2*e]}}
O.rub=(P,p,m)=>{const e=env(p);P.arms=[(2+sin(m/60)*2)*e,(2-sin(m/60)*2)*e];P.hy+=2*e;P.tilt-=e}
O.slowblink=(P,p)=>{P.eyes=p<.2||p>.8?2:1;P.hy+=env(p)}
O.lookback=(P,p)=>{if(p>.12&&p<.88){P.turn=p<.45||p>.58;P.hy-=1}else P.hy+=1}
O.lash=(P,p,m)=>{const e=env(p);P.tx+=sin(m/110)*5*e;P.ty+=cos(m/110)*3*e}
O.peck=(P,p,m)=>{const d=m%430,k=bump(d/430,.1,.3,.42,.7)*env(p,.08);P.pitch-=5*k;P.hy+=7*k;P.hx+=2*k;P.lean+=2*k;P.by+=2*k;P.ty-=2*k}
O.coo=(P,p,m)=>{const e=env(p);P.sy+=(sin(m/150)>0?2:1)*e;P.hy-=e;P.tx+=e;P.lean+=round(sin(m/150))*e}
O.preen=(P,p,m)=>{if(p>.1&&p<.9){P.turn=true;P.hy+=4+(sin(m/60)>0?1:0);P.hx-=3;P.eyes=1;P.arm='up1'}}
O.flap=(P,p,m)=>{const e=env(p,.1);P.arm=['up1','up2','up1',null][floor(m/75)%4];P.hy-=2*e;P.by-=e;P.pitch+=1.4*e}
O.spread=(P,p,m)=>{if(p>.08&&p<.94)P.arm=p<.16||p>.86?'up1':'up2';P.hy-=env(p)*2;P.pitch+=env(p)}
O.wrap=(P,p,m)=>{const e=env(p);P.by+=2*e;P.hy+=2*e;if(e>.6)P.eyes=1;P.sy+=(sin(m/200)>0?1:0)*e}
O.buttscratch=(P,p,m,r)=>{const e=env(p),s=sin(m/50)*2;P.lean+=e;P.hy-=e;P.tilt+=e;if(r.free)P.arms=[-6*e+s*e,0];else P.legs[1]=[(3+s)*e,(5+s)*e,3*e];P.ty-=2*e;P.eyes=e>.5?2:0}
O.neckup=(P,p)=>{const e=env(p);P.hy-=3*e;P.sy+=1*e;P.turn=p>.4&&p<.6}
O.honk=(P,p,m)=>{const e=env(p);if(m%420<240){P.mouth='bite';P.hx+=2*e;P.hy-=e}P.pitch+=e}
O.gulp=(P,p,m)=>{const k=bump(m%600/600,.05,.25,.4,.7);P.hy+=2*k;P.sy+=k*2;if(k>.6)P.eyes=1}
O.puff=(P,p,m)=>{const k=bump(m%900/900,.05,.4,.6,.95);P.sy+=4*k;P.hy-=k;if(k>.8)P.eyes=2}
O.pushups=(P,p,m)=>{const k=(1-cos(m/110))/2*env(p);P.by+=3*k;P.hy-=k}
O.slowtail=(P,p,m)=>{const e=env(p);P.ty+=sin(m/260)*5*e;P.tx+=cos(m/260)*2*e}
O.root=(P,p,m)=>{const e=env(p);P.pitch-=3*e;P.hy+=5*e;P.hx+=(1+sin(m/75))*e;P.tilt+=sin(m/75)*e;P.by+=e;P.ear[0]+=(sin(m/160)>.5?2:0)*e}
O.graze=(P,p,m)=>{const e=env(p,.22);P.pitch-=4*e;P.hy+=8*e;P.hx+=2*e;P.legs[3][0]+=3*e;P.by+=e;P.tilt+=(sin(m/110)>0?1:0)*e;P.ear[0]+=(sin(m/300)>.8?2:0);P.eyes=e>.6&&sin(m/110)>-.3?2:0}
O.wiggle=(P,p,m)=>{const e=env(p);P.pitch-=2.5*e;P.by+=3*e;P.hy+=2*e;const s=sin(m/48)*e;P.legs[0][0]+=s;P.legs[1][0]-=s;P.bx+=s;P.ty-=3*e;P.tx+=sin(m/70)*2*e}
O.dig=(P,p,m,r)=>{const e=env(p),s=sin(m/42);P.pitch-=3.5*e;P.hy+=3*e;P.by+=e;if(r.free)P.arms=[(4+4*s)*e,(4-4*s)*e];else{P.legs[2]=[(2+4*s)*e,max(0,3*s)*e,0];P.legs[3]=[(2-4*s)*e,max(0,-3*s)*e,0]}P.dust=e>.5?m:-1}
O.hide=(P,p)=>{const e=bump(p,0,.12,.75,1);P.hx-=9*e;P.hy+=4*e;P.by+=3*e;P.inside=e>.3;P.legs[2][0]-=2*e;P.legs[3][0]-=2*e;if(e>.5)P.eyes=p>.5&&p<.62?0:1}
O.shake=(P,p,m)=>{const s=sin(m/24)*env(p,.1);P.lean+=s*2.4;P.hx-=s*2;P.tx-=s*4;P.ear=[s*3,-s*3];P.eyes=1}
O.flick=(P,p,m)=>{if(m%520<210)P.mouth='bite';P.hx+=m%520<210?1:0}
O.sway=(P,p,m)=>{const e=env(p);P.hy-=4*e;P.hx+=sin(m/190)*3*e;P.tilt+=sin(m/190)*1.5*e;P.sy+=2*e}
O.alert=(P,p)=>{const e=env(p,.06);P.hy-=2*e;P.pitch+=e;P.ear=[e,-e];P.sy+=e}
O.stamp=(P,p,m)=>{const k=bump(m%460/460,0,.3,.45,.6)*env(p,.08);P.legs[3]=[2*k,6*k,2*k];P.hy+=2*k;P.lean+=k}
O.earflick=(P,p,m)=>{const e=env(p);P.ear=[sin(m/40)*3*e,m>300?sin(m/40+2)*3*e:0]}
O.swivel=(P,p)=>{const q=p*5%1;P.turn=p>.15&&p<.85;if(p>.15&&p<.2||p>.8&&p<.85)P.eyes=1;P.tilt+=p>.4&&p<.65?3:0}
O.snort=(P,p,m)=>{const k=bump(m%700/700,.3,.38,.5,.8);P.hy+=2*bump(m%700/700,0,.3,.34,.4)-2*k;P.hx+=2*k;P.sy+=k}
O.scoot=(P,p,m)=>{const e=env(p,.1);P.pitch+=3.4*e;P.by+=3*e;P.bx+=(sin(m/130)*2)*e;P.legs[0][0]+=5*e;P.legs[1][0]+=6*e;if(e>.5)P.mouth='bite'}
O.gape=(P,p)=>{const e=env(p,.2);if(e>.5)P.mouth='bite';P.hy-=2*e;P.tilt+=2.4*e;P.pitch+=e;if(e>.9)P.eyes=1}
O.yawn=O.gape
O.nibble=(P,p,m,r)=>{const e=env(p);P.hy+=(1+(sin(m/38)>0?1:0))*e;P.arms=[2*e,3*e];P.tilt-=e}
O.bobble=(P,p,m)=>{const k=floor(m/190)%4;P.hx+=[0,2,2,0][k]*env(p);P.hy+=[0,0,2,1][k]*env(p)}
O.feel=(P,p,m)=>{const e=env(p);P.legs[3]=[(3+sin(m/90)*2)*e,(8+cos(m/90)*3)*e,0];P.pitch+=1.4*e}
O.sentry=(P,p,m)=>{const e=env(p,.1);P.sy+=3*e;P.hy-=e;P.turn=p>.3&&p<.5||p>.65&&p<.8;P.ear=[-e,e]}
O.reverse=(P,p,m)=>{const e=env(p);P.bx-=(2+sin(m/90))*e;for(let i=0;i<4;i++)P.legs[i]=[sin(m/60+i*PI/2)*3*e,max(0,cos(m/60+i*PI/2)*2)*e,0]}
O.swap=(P,p)=>{if(p>.08&&p<.92)P.stand=1;P.hy-=env(p)}
O.stare=(P,p)=>{P.tilt+=env(p,.3)*2.4;P.hx+=env(p,.3)*2;P.still=true}
O.bow=(P,p)=>{const e=env(p,.25);P.pitch-=5*e;P.hy+=6*e;P.lean+=2*e}
O.trunk=(P,p,m)=>{if(p>.12&&p<.88)P.mouth='call';P.hy-=env(p)*2}
O.earflap=(P,p,m)=>{P.ear=[-(1+sin(m/120))*2*env(p),(1+sin(m/120))*2*env(p)]}
O.rock=(P,p,m)=>{const s=sin(m/230)*env(p);P.bx+=s*2;P.hx+=s;P.ty+=s*2}
O.tongue=(P,p,m)=>{if(p>.35&&p<.62)P.mouth='bite';P.hx-=bump(p,0,.25,.32,.37)*2}
O.lick=(P,p,m)=>{const e=env(p);P.turn=e>.5;P.hy+=(3+(sin(m/70)>0?1:0))*e;if(e>.5)P.eyes=2}
const LONG={pant:2600,graze:3400,sentry:2800,hide:2600,puff:2700,gape:2000,yawn:1600,scratch:1500,wash:2100,rub:2200,stare:2600,lookback:1500,swivel:1900,spread:2200,trunk:1800,preen:1900,slowtail:2200,rock:2400,earflap:1900,coo:1500,wrap:2600,shake:560,honk:840,snort:1400,flap:680,peck:1290,swap:3200}

/* Standing about: breathing, blinking, ears and tail, and every so often a habit. */
function idle(P,r,t,seed,o){const low=o.low,small=r.size<1,per=low?640:r.size>1?3400:small?1500:2500,q=t+seed%9973
 const br=sin(q/per*2*PI),in2=sin(q/per*2*PI-.8)
 P.sy+=low?br>0?2:0:br>.15?1:0;P.hy-=low?0:in2>.25?1:0
 P.tx+=sin(q/760)*1.6;P.ty+=sin(q/1130)*1.4
 const slot=floor(q/3300),at=q-slot*3300,b0=hash(seed,slot)*2600;if(at>b0&&at<b0+130||hash(seed,slot+77)<.25&&at>b0+240&&at<b0+350)P.eyes=1
 const es=floor(q/2100),ea=q-es*2100-hash(seed,es+300)*1500;if(hash(seed,es+500)<.5&&ea>0&&ea<330)P.ear[hash(seed,es+900)<.5?0:1]+=sin(ea/330*PI*3)*2.6
 if(low){slump(P,r,q,1);return}
 if(o.quiet)return
 const hs=floor(q/5600),hb=HABIT[r.flock?'pigeon':r.b],hh=HABIT[r.flock?'pigeon':r.h];if(hash(seed,hs+1500)>.8)return
 const list=hh.H.concat(hb.B),act=list[floor(hash(seed,hs+2100)*list.length)],len=LONG[act]||1300,m=q-hs*5600-hash(seed,hs+2700)*(5600-len)
 if(m>0&&m<len)O[act](P,m/len,m,r)}
/* Nearly dead: head hanging, knees going, ears and tail down, mouth open, sweating, and now and then it nearly goes over. */
function slump(P,r,q,e){P.hy+=5*e;P.hx+=1*e;P.tilt-=1.6*e;P.by+=2*e;P.pitch-=1*e;P.flat=max(P.flat,.8*e);P.ty+=4*e;P.tx*=.3
 for(const l of P.legs)l[2]+=1.6*e
 if(P.eyes!==1)P.eyes=2;if(q%640<330)P.mouth='bite';P.sweat=q%1500
 const s=q%4300;if(s<900){const k=bump(s/900,0,.35,.5,1);P.lean+=4*k;P.legs[3][2]+=4*k;P.legs[2][2]+=3*k;P.by+=2*k;P.hy+=2*k;if(k>.5)P.eyes=1}}

function move(P,r,t,o){const run=o.gait==='run',a=run?1:.55
 if(o.fly&&r.wing){const c=t/(run?210:300)%1,f=floor(c*4);P.arm=['up2','up1',null,'up1'][f];P.z=(run?9:5)+sin(c*2*PI)*2;P.pitch-=run?1.5:0;P.hy-=1;P.hx+=1;P.stand=1;for(const l of P.legs){l[0]=-3;l[1]=2}return}
 const per={gallop:run?300:760,trot:run?330:880,two:run?240:620,hop:run?340:900,slither:run?420:1000,crawl:run?260:700}[r.gait]*(r.size>1?1.2:1),c=t/per%1,w=c*2*PI
 P.stand=1
 /* a foot goes back along the floor for the first part of its step, then swings forward through the air */
 const step=(ph,len,up,down=.55)=>{const p=(c+ph+2)%1;return p<down?[len*(1-2*p/down),0,0]:[len*(-1+2*ease(0,1,(p-down)/(1-down))),up*sin((p-down)/(1-down)*PI),0]}
 if(r.gait==='slither'){P.wave=(run?2.2:1.4);P.wt=w;P.hx+=sin(w)*1.5;P.hy-=run?2:0;P.lean+=run?2:0;P.tx+=sin(w+2)*3;if(floor(c*3)===1)P.mouth='bite';return}
 if(r.gait==='hop'){const up=bump(c,.12,.38,.5,.78),cr=1-ease(0,.14,c)+ease(.86,1,c);P.z=(run?10:6)*sin(clamp((c-.12)/.62)*PI);P.by+=3*cr;P.sy-=2*cr;P.sy+=up;P.pitch+=c<.45?3*up:-2*up
  P.legs[0]=[-6*up,-2*up,0];P.legs[1]=[-7*up,-2*up,0];P.legs[2]=[c<.5?3*up:5*up,2*up,0];P.legs[3]=[c<.5?4*up:6*up,2*up,0];P.ty+=c<.45?3*up:-4*up;P.flat=up*.5;P.hy+=cr*2;return}
 if(r.gait==='crawl'){for(let i=0;i<4;i++){const s=step(i%2^(i>1)?0:.5,run?4:2.5,4,.5);P.legs[i]=s}P.by+=sin(2*w)>0?1:0;P.hy+=sin(2*w+1)>0?1:0;return}
 if(r.gait==='two'){P.legs[0]=step(0,run?6:3.4,run?5:3);P.legs[1]=step(.5,run?6:3.4,run?5:3);const b=abs(sin(w));P.by-=round(b*(run?2:1));P.lean+=run?3:0
  if(r.upright){P.arms=[sin(w)*(run?5:2.5),-sin(w)*(run?5:2.5)];P.hx+=run?2:0}
  else{const k=(c*2)%1;P.hx+=k<.5?-2+k*8:2-(k-.5)*8;P.pitch-=run?2:0;if(run)P.arm=floor(c*4)%2?'up1':null}   // birds: the head stays put while the body catches up, then darts on
  P.ty+=sin(2*w)*(run?3:1.4);P.flat=run?.4:0;return}
 if(r.gait==='gallop'&&run){const k=sin(w),up=clamp(sin(w+.5));P.legs[0]=[-7*k,max(0,-3*cos(w)),0];P.legs[1]=[-7*sin(w-.5),max(0,-4*cos(w-.5)),0];P.legs[2]=[7*k,max(0,4*cos(w)),0];P.legs[3]=[7*sin(w-.5),max(0,4*cos(w-.5)),0]
  P.lean+=2.5*k;P.pitch+=2.4*cos(w);P.z=3*up;P.sy+=k<-.3?1:0;P.hx+=1.5*k+1;P.hy+=1.5*sin(w-1);P.tx-=3;P.ty+=-2+3*sin(w-2);P.flat=.6;P.dust=c<.35?c*per:-1;return}
 /* walking, and heavy animals hurrying: opposite corners together when they hurry, one foot at a time when they don't */
 const len=run?6:3.6,up=run?4:3,ph=run?[0,.5,.5,0]:[0,.5,.75,.25];for(let i=0;i<4;i++)P.legs[i]=step(ph[i],len,up,run?.5:.62)
 P.by-=run?round(abs(sin(w))*1.4):sin(2*w)>.4?1:0;P.pitch+=sin(2*w+1)*(run?.9:.4);P.hy+=sin(2*w)*(run?1.6:1);P.hx+=run?1:cos(2*w)*.7;P.ty+=sin(2*w-1)*(run?3:1.8);P.tx+=sin(w)*1.6;P.ear=[sin(2*w)*a,sin(2*w)*a];if(run){P.lean+=1;P.flat=.35}}

/* Attack: draw back, go, land it at HITS ms, then overshoot and settle. */
const HITS=240,ATTACK=620
function attack(P,r,m){const w=bump(m,0,130,150,200),go=bump(m,165,235,310,430),hold=m>=235&&m<320,after=bump(m,330,400,440,ATTACK),s=r.style
 P.stand=1;P.eyes=w>.4?2:0
 P.bx+=-3*w+5*go;P.by+=3*w-1*go;P.sy+=-1*w+1*go;P.hx+=-3*w+3*go;P.flat=max(.8*w,.5*go);P.ty+=-4*w+3*go-4*after;P.tx+=3*w-4*go+3*after;P.lean+=-2*w+3*go-1.5*after
 for(let i=0;i<2;i++){P.legs[i][2]+=2.4*w;P.legs[i][0]+=-3*go}
 if(m>150&&m<270)P.mouth='bite'
 if(s==='bite'){P.pitch+=2.4*w-1.2*go;P.legs[2]=[4*go,4*go,0];P.legs[3]=[6*go,5*go,0];if(m>320&&m<460)P.hx+=sin(m/24)*2}   // and a shake of whatever it has hold of
 if(s==='butt'){P.pitch+=-3*w+(m<250?-2.5*go:3.5*go);P.hy+=5*w+(m<250?4*go:-4*go);P.legs[3]=[-2*w,3*w,0]}
 if(s==='swipe'){P.pitch+=2.6*w+1.2*go;if(r.free)P.arms=[-3*w+4*go,-5*w+9*go];else P.legs[3]=[-3*w+9*go,9*w+(m<250?10:3)*go,0];P.legs[2]=[3*go,0,0]}
 if(s==='peck'){P.pitch+=3*w-5*go;P.hy+=-2*w+6*go;if(r.wing&&m<330)P.arm=m<150?'up1':m<280?'up2':'up1';if(m>=235)P.mouth=null}
 if(s==='lash'){P.hx+=-3*w+3*go;P.hy+=-3*w+1*go;P.sy+=2*w;P.mouth=m>170&&m<350?'bite':null}
 if(r.free&&!r.wing&&s!=='swipe')P.arms=[-3*w+5*go,-4*w+7*go]
 P.by+=2*after;P.hy+=1.5*after;P.pitch-=.8*after;P.sy-=after
 if(hold)P.eyes=0}
/* The special: gather, let it out, come down. */
function special(P,r,m){const w=bump(m,0,130,160,220),go=bump(m,150,240,430,600),dn=bump(m,560,650,680,800);P.stand=1
 P.by+=4*w-2*go+2*dn;P.sy+=-2*w+2*go-dn;P.hy+=3*w-2*go+dn;P.pitch+=-1.5*w+2.2*go;P.flat=.7*w;P.ty+=3*w-5*go;for(const l of P.legs)l[2]+=2*w;P.eyes=w>.4?1:0
 if(m>160&&m<520)P.mouth='call';if(r.wing)P.arm=m>150&&m<560?(m<210||m>480?'up1':'up2'):null;else if(r.free&&go>.3)P.arm='call'
 if(m>240&&m<430)P.lean+=round(sin(m/22))}
/* Hit: which way it goes depends on where the blow came from. f 1: from in front, -1: from behind, 0: nobody (poison, fire). v 1: from below on the screen, -1: from above. */
const REEL=460
function reel(P,r,m,hit){const {f=0,v=0,p=.6}=hit||{},k=bump(m,0,45,120,300)*(.6+.7*p),back=bump(m,250,320,350,REEL)*p;P.flash=m<70;P.stand=1;P.eyes=m<330?1:0;P.flat=k*.7
 if(m<200)P.mouth='yelp'
 if(!f){P.lean+=m<360?sin(m/19)*2.2:0;P.by+=3*k;P.hy+=3*k;P.sy-=k;for(const l of P.legs)l[2]+=2*k;P.ty+=3*k;return}
 if(f>0){P.pitch+=4*k;P.lean-=3*k;P.hx-=4*k;P.hy-=2*k;P.tilt+=2.5*k;P.legs[2]=[5*k,5*k,0];P.legs[3]=[7*k,6*k,0];P.legs[0][2]=P.legs[1][2]=3*k;P.ty+=4*k;P.arms=[5*k,8*k]}
 else{P.pitch-=4*k;P.lean+=4*k;P.hx+=3*k;P.hy+=3*k;P.tilt-=2*k;P.legs[0]=[-5*k,5*k,0];P.legs[1]=[-6*k,7*k,0];P.legs[3][0]=3*k;P.ty-=6*k;P.arms=[-5*k,-6*k]}
 if(v>0){P.z=6*k;P.by-=k}else if(v<0){P.by+=3*k;P.sy-=2*k;for(const l of P.legs)l[2]+=2*k}
 P.by+=2*back;P.hy+=2*back;if(r.wing&&m<240)P.arm=m%120<60?'up1':'up2'}
/* Going down. flip: knocked off its feet, over in the air and flat on its back, legs up. topple: sways, then goes over backwards like a tree.
   fold: the knees go, front first, and the chin hits the floor. */
const FALL={flip:1000,topple:1050,fold:900}
function fall(P,r,m,kind){const D=FALL[kind];P.stand=1;P.eyes=m<120?1:3;P.flash=m<70;P.flat=.6
 if(m<160)P.mouth='yelp'
 if(kind==='flip'){const u=clamp((m-90)/340);P.by+=3*bump(m,0,50,80,130);P.rot=-180*ease(0,1,u);P.z=17*sin(u*PI);P.ground=true
  if(m>430){P.z=4*sin(clamp((m-430)/170)*PI);P.sq=m<490?4:m>600&&m<650?2:0}
  const lax=ease(860,1000,m),k=m>600&&m<880?sin(m/26)*2.4:0;P.legs=[[-2+k,2*lax,1+2*lax],[-1-k,3*lax,1+2*lax],[2-k,2*lax,1+2*lax],[1+k,3*lax,1+2*lax]];P.hy+=u>.6?1:0;P.arms=[2+k,3-k];P.tx+=m>600?0:4*sin(u*PI);return}
 if(kind==='topple'){const s=bump(m,60,140,380,460),u=clamp((m-380)/260);P.lean+=sin(m/70)*3*s;P.hx+=sin(m/70-.7)*2*s;P.tilt+=sin(m/70)*2*s;P.by+=1.5*s;P.arms=[sin(m/40)*4*s,-sin(m/40)*4*s]
  P.rot=-90*u*u;P.ground=u>0;P.tuck=u;if(u===1){P.z=4*sin(clamp((m-640)/150)*PI);P.sq=m<690?2:0;const k=m>800&&m<960?sin(m/24)*2:0;P.legs[0]=[2+k,1,0];P.legs[1]=[-k,2,0];P.arms=[3,-3]}return}
 const a=ease(40,240,m),b=ease(300,480,m),j=bump(m,480,520,540,620);P.pitch-=4*a*(1-b);P.by+=(r.sag*.45)*a+(r.sag*.55)*b;P.hy+=min(r.drop,3)*a+max(0,r.drop-3-r.sag)*b;P.hx+=2*a;P.tilt-=2*bump(m,100,250,480,600);P.sq=2*j
 P.legs[2]=[4*a,0,2*(a-b)];P.legs[3]=[6*a,0,3*(a-b)];P.legs[0]=[-4*b,0,0];P.legs[1]=[-6*b,0,0];P.ty+=5*ease(520,760,m)-4*bump(m,300,400,500,560);P.tx*=.4;P.sy-=(r.coil?9:1)*b}
function fallKind(r,o){if(r.coil)return'fold';if(o.fall)return o.fall;if(r.upright||r.neck)return'topple';const f=o.hit&&o.hit.f;return r.size>1?'fold':!f?'fold':hash(o.seed|0,5)<.65?'flip':'fold'}
/* Asleep. Everybody has a way of doing it: curl (nose to tail), flop (legs out both ends, chasing things in a dream), back (legs in the air),
   tuck (a bird's head under its wing), stilt (the same on one leg), hide (gone indoors), wrap (a bat in its own wings) or belly, which is everyone else. */
const NAP={cat:'curl',fox:'curl',cheetah:'curl',redsquirrel:'curl',dog:'flop',wildboar:'flop',warthog:'flop',lynx:'flop',monitor:'flop',bulldog:'back',badger:'back',baboon:'back',
 pigeon:'tuck',goose:'tuck',owl:'tuck',vulture:'tuck',ibis:'tuck',shoebill:'tuck',secretary:'tuck',flamingo:'stilt',terrapin:'hide',bat:'wrap'}
const napOf=r=>{const n=r.flock?'tuck':r.coil?'belly':NAP[r.b]||'belly';return n==='tuck'&&!r.wing||n!=='hide'&&n!=='belly'&&WHO[r.g[1]]==='fenraftspider'?'belly':n}
const SNORE=new Set(['dog','bulldog','wildboar','warthog','hippo','elephant','badger','baboon','toad','bullfrog'])   // the ones that blow a bubble
function doze(P,r,t,seed){const q=t+seed%9973,br=sin(q/3600*2*PI),up=br>-.1?1:0,deep=br>.55?1:0,dream=q%7400<1500?bump(q%7400/1500,0,.15,.8,1):0,L=P.legs,n=napOf(r)
 P.stand=1;P.eyes=1;P.flat=.35
 if(n==='tuck'||n==='stilt'){P.turn=true;P.hx-=r.neck?3:2;P.hy+=(r.neck?6:4)+(r.size>1?1:0);P.sy+=1+up;P.ty+=2
  if(n==='stilt'){L[1]=[3,9,3];P.lean+=sin(q/1300)*.8}else P.by+=r.sag;if(dream)P.ty+=sin(q/40)*1.5*dream;return}
 if(n==='wrap'){P.by+=min(2,r.sag);P.hy+=3;P.sy+=up;P.lean+=sin(q/1500)*1.2;P.ear[0]+=sin(q/30)*2*dream;return}
 if(n==='hide'){P.by+=r.sag;P.hx-=9;P.hy+=4;P.inside=true;P.sy+=up+deep;L[2][0]=L[3][0]=-2;P.hx+=dream*2;return}
 if(n==='back'){const k=sin(q/38)*3*dream;P.ground=true;P.rot=-180;P.sy+=up+deep;P.ty+=3+k*.5;P.hy+=1;P.legs=[[-3+k,2,2],[-1-k,4,3],[2-k,3,3],[3+k,2,2]];P.arms=[2+k,3-k];return}
 P.by+=r.sag;P.sy+=up-(r.coil?8:0);P.hy+=max(0,min(8,r.drop-r.sag))-(deep&&n!=='curl'?1:0);P.ty+=3
 if(n==='curl'){P.turn=true;P.hx-=5;P.hy+=1;P.wrap=true;L[0][0]=4;L[1][0]=6;L[2][0]=-3;L[3][0]=-2;P.ear[0]+=sin(q/30)*2*dream;P.tx+=sin(q/90)*2*dream;return}
 if(SNORE.has(r.h))P.snot=br>-.6?1+2.4*clamp((br+.6)/1.6):0
 const far=n==='flop'?3:0,k=sin(q/35)*(far?3:2)*dream;L[0][0]=-3-far;L[1][0]=-4-far+k;L[2][0]=4+far-(far?k:0);L[3][0]=5+far+(far?k:0);if(far&&dream>.5&&q%700<200)P.mouth='bite';P.ear[0]+=sin(q/30)*2*dream}
/* Lying down and getting up: the pose slides from standing to asleep. nod = ms since it lay down, rise = ms since it woke. */
const NOD=1500,RISE=1700
const mix=(a,b,e)=>typeof b==='number'?a+(b-a)*e:Array.isArray(b)?b.map((v,i)=>mix(a[i],v,e)):e>.5?b:a
function bed(P,r,o,seed){const Q=rest();doze(Q,r,o.t,seed);const out=o.rise!=null,m=out?o.rise:o.nod
 if(m==null||!out&&m>=NOD)return Q
 const e=out?1-ease(200,850,m):ease(500,NOD,m),A=rest()
 if(out){if(m>850)O.stretch(A,clamp((m-850)/(RISE-850)),m-850,r)}
 else{const y=bump(m,0,160,420,620);A.hy-=2*y;A.pitch+=y;if(y>.5){A.mouth='bite';A.eyes=1}A.by+=2*ease(420,700,m)}   // a yawn first
 for(const k in A)P[k]=mix(A[k],Q[k],e)
 if(e<1)P.snot=0
 if(e>0&&e<1){P.stand=1;P.eyes=out&&m<520?1:e>.3?2:P.eyes;if(Q.ground)P.z=5*sin(e*PI)}
 return P}
/* Picked up and hanging. */
function dangle(P,r,t){P.stand=1;P.pitch+=1.5;P.hy-=2;P.by-=3;P.flat=.3;P.lean+=sin(t/190)*1.5;P.eyes=t%2600<200?1:0;for(let i=0;i<4;i++)P.legs[i]=[sin(t/95+i*1.7)*3,3-(i%2),0];P.arms=[sin(t/95)*3,-sin(t/95)*3];P.ty+=4+sin(t/150)*2;if(r.wing)P.arm=t%340<170?'up1':'up2'}

function pose(r,o){const P=rest(),seed=o.seed|0,m=o.ct||0
 if(o.clip===5){fall(P,r,m,fallKind(r,o));return P}
 if(o.held){dangle(P,r,o.t);return P}
 if(o.sleep)return bed(P,r,o,seed)
 if(o.action&&!o.quiet){
  if(o.action==='chase'){move(P,r,o.t,{...o,gait:'run'});P.turn=true;P.ty-=4;P.hx-=2;return P}
  if(O[o.action]){O[o.action](P,o.phase,o.elapsed,r);return P}
 }
 if(o.clip===2&&m<ATTACK)attack(P,r,m)
 else if(o.clip===3&&m<800)special(P,r,m)
 else if(o.clip===4&&m<REEL)reel(P,r,m,o.hit)
 else if(o.gait){move(P,r,o.t,o);const b=floor((o.t+seed%9973)/2900);if((o.t+seed%9973)-b*2900<120)P.eyes=1;if(o.low){P.hy+=3;P.flat=.8;P.eyes=2;P.legs[3][0]*=.4;P.by+=sin(o.t/90)>0?1:0;P.sweat=o.t%1500}return P}
 else{idle(P,r,o.t,seed,o);return P}
 if(o.low){P.flat=max(P.flat,.5);if(P.eyes===0)P.eyes=2}
 return P}

/* ---------- putting it together ---------- */
const buf=new Uint32Array(W*H),two=new Uint32Array(W*H)
let any=0
/* every painted pixel of part q goes where map says. back(x,y) turns a place on the page into a place on the part: fills BX, BY. */
let BX=0,BY=0
function lay(q,x0,y0,x1,y1,back){x0=max(-OX,floor(x0));y0=max(-OY,floor(y0));x1=min(W-OX-1,Math.ceil(x1));y1=min(H-OY-1,Math.ceil(y1));const p=q.p,ux=q.sx,uy=q.sy
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){back(x,y);const a=BX-ux,b=BY-uy;if(a<q.x0||b<q.y0||a>q.x1||b>q.y1)continue;const v=p[b*N+a];if(v&&y<=FOOT)buf[(y+OY)*W+x+OX]=v}}
function compose(r,P){buf.fill(0);const B=r.body,h=B.y1-B.y0+1,R=round
 const bx=R(P.bx),by=R(P.by),sy=max(-floor(h/3),R(P.sy)),pit=P.pitch/10,mx=r.mx,up=x=>-R(pit*(x-mx))
 /* the body: slid, tipped, stretched from the belly up, shoulders pushed forward */
 const body=(x,y)=>{const x2=x-bx;let y2=y-by-up(x2);const fr=B.y1-y2;y2=fr<=0?y2:B.y1-R(fr*h/(h+sy));BX=x2-R(P.lean*clamp((B.y1-y2)/h));BY=y2;if(P.wave)BY-=R(sin(P.wt+x*.42)*P.wave*clamp((BY-B.y0)/h+.2)*.5)}
 const onBody=(q,extra)=>lay(q,q.x0-9,q.y0-14,q.x1+9,q.y1+14,extra?(x,y)=>{extra(x,y);const c=BX,d=BY;body(c,d)}:body)
 const riding=(q,swing,lift=0)=>{const top=q.y0+q.sy,len=max(1,q.y1-q.y0);onBody(q,swing||lift?(x,y)=>{const w=clamp((y-by-top)/len);BX=x-R(swing*w);BY=y+R(lift*w)}:null)}
 const tail=r.art(0);if(tail&&!P.wrap){const ax=tail.x1,L=max(4,tail.x1-tail.x0),dx=P.tx,dy=P.ty,in2=R(P.tuck*max(0,B.x0-3-tail.x0))
  lay(tail,tail.x0-10,tail.y0-12,tail.x1+24,tail.y1+12,(x0,y)=>{const x=x0-in2,d=clamp(((ax+bx-x)/L+max(0,(B.y0+by-y)/14))*.8),w=d*d*.6+d*.4;BX=x-bx-R(dx*w);BY=y-by-up(tail.x1)-R(dy*w)-(P.wave?R(sin(P.wt+x*.42)*P.wave):0)})}
 const row=P.stand?5:0
 const leg=(l,side,[fx,lift,bend])=>{const q=r.art(l,row,0,side);if(!q)return
  if(l===3&&r.free||q.y1+q.sy<39){   // an arm, a wing or a tucked-up foot goes with the body
   const w=P.arm&&l===3&&(r.wing?r.art(3,3,P.arm==='up2'?3:P.arm==='up1'?1:3,side):r.art(3,3,2,side))||q;return riding(w,l===3&&!r.wing?P.arms[side===2?0:1]:0,l===3&&!r.wing?abs(P.arms[side===2?0:1])*.5:0)}
  if(r.coil)return onBody(q)
  const cx=(q.x0+q.x1)/2,t0=q.y0+q.sy,b0=q.y1+q.sy,ox=bx+R(P.lean*clamp((B.y1-t0)/h)*.7),t1=t0+by+up(cx),b1=b0-R(lift),paw=b1-3,gx=R(fx)
  lay(q,q.x0-14,min(t1,b1-4),q.x1+14,b1,(x,y)=>{const Y=y>=paw?b0-(b1-y):t0+R((y-t1)*(b0-4-t0)/max(1,paw-1-t1)),w=clamp((Y-t0)/max(1,b0-3-t0));BY=Y;BX=x-R(ox*(1-w)+gx*w-bend*sin(w*PI))})}
 const kick=P.legs[1][1]>7,paw=P.legs[3][1]>10&&!r.free   // a leg up by the ear goes over the body, a paw being washed goes over the face
 const front=()=>{leg(1,2,P.legs[0]);if(!kick)leg(1,1,P.legs[1]);onBody(B);if(kick)leg(1,1,P.legs[1]);leg(3,2,P.legs[2]);if(!paw)leg(3,1,P.legs[3])}
 if(!P.inside)front()
 /* the head and what is on it: rides the front of the body, then its own nod, tilt and turn */
 const hx=bx+R(P.lean*.9)+R(P.hx),hy=min(by+up(r.hx)-sy+R(P.hy),max(3,FOOT+1-r.head.y1)),ti=P.tilt/10,H0=r.hx
 const head=(x,y)=>{let a=x-hx;const b=y-hy+R(ti*(a-H0));if(P.turn)a=R(2*H0-a);BX=a;BY=b}
 const on=(q,extra)=>q&&lay(q,min(q.x0,2*H0-q.x1)+hx-9+min(0,q.sx),q.y0+q.sy+hy-9,max(q.x1,2*H0-q.x0)+hx+9+max(0,q.sx),q.y1+q.sy+hy+9,extra||head)
 r.ears.forEach((q,i)=>{if(!q)return;const e=r.stiff?0:P.ear[i],flat=r.stiff?0:P.flat,hgt=max(1,q.y1-q.y0),bot=q.y1+q.sy,back=flat*4;on(q,(x,y)=>{head(x,y);const up1=bot-BY;const s=up1>0?R(up1*(1+flat*.45)):up1;BY=bot-s;const w=clamp((bot-BY)/hgt);BX=BX-R((e-back)*w)})})
 const M=P.mouth,open=M&&(M==='call'?r.art(5,3,3):M==='yelp'?r.art(5,4,1):r.art(5,2,2))
 on(open||r.art(5))
 on(P.eyes===1?r.art(6,0,4):P.eyes===2?r.half:P.eyes===3?r.art(6,5,3):r.art(6))
 if(P.wrap&&tail){const xr=B.x1-1,x0=xr-(tail.y1-tail.y0),y0=FOOT-(tail.x1-tail.x0);lay(tail,x0-2,y0-2,xr+1,FOOT,(x,y)=>{BX=tail.sx+tail.x1-(FOOT-y);BY=tail.sy+tail.y1-(xr-x)})}   // curled up: the tail comes round the front
 if(P.inside)front();else if(paw)leg(3,1,P.legs[3])
 if(r.kit)outline(buf)
 if(P.sweat>=0&&P.sweat<900){const k=P.sweat/900,x=R(r.hx+hx-(P.turn?-9:9)-k*3)+OX,y=R(r.head.y0+hy-2+k*k*9)+OY;for(const [a,b,c] of [[0,0,DROP],[0,1,DROP],[1,1,DROP],[0,-1,DROP2]]){const i=(y+b)*W+x+a;if(i>=0&&i<W*H)buf[i]=c}}
 let out=buf
 if(P.sq){const s=P.sq;two.fill(0);for(let y=0;y<H;y++){const f=GY-y,src=GY-R(f*30/(30-s));if(src<0||src>=H)continue;for(let x=0;x<W;x++){const v=out[src*W+CX+R((x-CX)*22/(22+s))];if(v)two[y*W+x]=v}}buf.set(two)}
 if(P.rot){spin(buf,P.rot,R(mx+bx)+OX,R((B.y0+B.y1)/2+by)+OY)}
 if(P.ground){let lo=-1;for(let i=W*H-1;i>=0;i--)if(buf[i]){lo=i/W|0;break}const d=GY-lo;if(lo>=0&&d){if(d>0)buf.copyWithin(d*W,0,W*(H-d)),buf.fill(0,0,d*W);else buf.copyWithin(0,-d*W),buf.fill(0,W*(H+d))}}
 if(P.snot>0){const n=R(P.snot),x=R(r.hx+hx+(r.head.x1-r.head.x0)/2-1)+OX,y=R((r.head.y0+r.head.y1)/2+hy+3)+OY;for(let v=-n;v<=n;v++)for(let u=-n;u<=n;u++){const d=u*u+v*v,i=(y+v)*W+x+u+n;if(d<=n*n+1&&i>0&&i<W*H)buf[i]=d>(n-1)*(n-1)+1||n<2?DROP:u===-1&&v===-1?DROP2:buf[i]||DROP}}
 if(P.dust>=0){const k=P.dust/110;for(const [a,b,s] of [[-14,-1,2],[-18,-3,1],[-11,0,1]]){const x=R(mx+a-k*3)+OX,y=GY+b-R(k*2);for(let v=0;v<s;v++)for(let u=0;u<s;u++)if(k<2.6&&!buf[(y-v)*W+x+u])buf[(y-v)*W+x+u]=DUST}}
 return buf}
function outline(d){const c=d.slice();for(let i=W;i<W*(H-1);i++)if(c[i]&&(!c[i-1]||!c[i+1]||!c[i-W]||!c[i+W]))d[i]=INK}
/* turned by whole quarters exactly; in between it is doubled up first (Scale2x), so the pixels stay clean */
const big=new Uint32Array(W*H*4)
function spin(d,deg,px,py){const q=((round(deg)%360)+360)%360,src=d.slice();d.fill(0)
 if(q%90===0){const c=[1,0,-1,0][q/90],s=[0,1,0,-1][q/90];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x-px,v=y-py,a=px+u*c+v*s,b=py-u*s+v*c;if(a>=0&&b>=0&&a<W&&b<H)d[y*W+x]=src[b*W+a]}return}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,p=src[i],a=y?src[i-W]:0,b=x<W-1?src[i+1]:0,c=x?src[i-1]:0,e=y<H-1?src[i+W]:0,j=y*2*W*2+x*2
  big[j]=c===a&&c!==e&&a!==b?a:p;big[j+1]=a===b&&a!==c&&b!==e?b:p;big[j+W*2]=e===c&&e!==b&&c!==a?c:p;big[j+W*2+1]=b===e&&b!==a&&e!==c?e:p}
 const r=q*PI/180,C=cos(r),S=sin(r);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x-px,v=y-py,a=round((px+u*C+v*S+.25)*2),b=round((py-u*S+v*C+.25)*2);if(a>=0&&b>=0&&a<W*2&&b<H*2)d[y*W+x]=big[b*W*2+a]}}
/* the hit flash, the dead and the undead are coloured here because Safari has no canvas filters */
function colour(d,flash,tint){if(!flash&&!tint)return
 for(let i=0;i<d.length;i++){const v=d[i];if(!v)continue;let r=v&255,g=v>>>8&255,b=v>>>16&255
  if(tint==='green'){r=r*.4+79*.6;g=g*.4+160*.6;b=b*.4+74*.6}
  if(tint==='dead'){const l=r*.3+g*.59+b*.11;r=(r*.6+l*.4)*.85;g=(g*.6+l*.4)*.85;b=(b*.6+l*.4)*.85}
  d[i]=flash&&v!==INK?CREAM:(255<<24|b<<16|g<<8|r)>>>0}}

/* ---------- drawing ---------- */
const kept=new WeakMap(),ids=new WeakMap();let nextId=1
const seedOf=(o,k=0)=>{let s=ids.get(o);if(!s)ids.set(o,s=nextId++);return Math.imul(s*31+k+7,2654435761)>>>8}
/* the picture of one animal as it is now, on its own small canvas. Only redrawn when the clock has moved on a frame: 24 a second in action, 14 standing about. The seed staggers them, so a full garden is not all redrawn on the same frame. */
function frame(r,o,slot=0){let bag=kept.get(o.who);if(!bag)kept.set(o.who,bag=[]);let c=bag[slot];if(!c){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');c=bag[slot]={cv,g,im:g.createImageData(W,H),k:''};c.px=new Uint32Array(c.im.data.buffer)}
 const act=o.clip>1||o.gait==='run',f=act?42:o.gait||o.held?56:70,s=(o.seed|0)%f,n=floor((o.t+s)/f),k=[r.form,r.g,o.clip||0,act&&o.clip>1?floor(min(o.ct,1100)/f):n,o.gait,o.fly,o.low,o.sleep,o.held,o.tint,o.quiet,o.action].join()
 if(c.k!==k){c.k=k;const P=c.P=pose(r,o.clip>1?{...o,ct:floor(o.ct/f)*f}:{...o,t:max(0,n*f-s)});c.px.set(compose(r,P));colour(c.px,P.flash,o.tint);c.g.putImageData(c.im,0,0)}
 return c}
/* The flock is three pigeons: tall, round and little. They stand where they always stood and mind their own business until somebody hits them. */
const PIGEONS=[['Tall',-15,-5],['Round',14,-3],['Pip',0,0]]
function draw(ctx,look,x,y,k,o){const t=o.t??performance.now(),q=calm()&&!(o.clip>1);o={...o,t:q?0:t,tint:o.tint||look.rig?.tint,quiet:o.quiet||q}
 if(!look.rig)return false
 if(look.flock){PIGEONS.forEach(([form,dx,dy],i)=>{const r=rig(look.rig.g,form),late=[70,120,0][i],ct=max(0,(o.ct||0)-late),c=frame(r,{...o,ct,clip:o.clip>1&&(o.ct||0)<late?0:o.clip,t:o.t+i*137,seed:seedOf(o.who,i),fall:'flip'},i);ctx.drawImage(c.cv,x+(dx-CX)*k,y+(dy-GY-1-round(c.P.z))*k,W*k,H*k)});return true}
 const c=frame(rig(look.rig.g),{...o,tint:o.tint||look.rig.tint,seed:seedOf(o.who)});ctx.drawImage(c.cv,x-CX*k,y-(GY+1+round(c.P.z))*k,W*k,H*k);return true}
/* How far an attacker is into its lunge, as a share of the way to its target, and how far a victim is knocked. Used by every fighter, bosses included. */
const dash=m=>-.14*bump(m,0,120,150,200)+.48*bump(m,160,HITS,300,495)-.055*bump(m,385,485,510,610)
const knock=m=>bump(m,0,60,110,380)
/* A boss or a pet has its own drawn frames; this is the breathing, bracing and buckling added on top: [wide, tall]. */
function squash(o){const m=o.ct||0;if(o.clip===2){const w=bump(m,0,120,150,200),g=bump(m,170,HITS,300,420);return[1+.05*w-.03*g,1-.07*w+.05*g]}
 if(o.clip===4){const k=bump(m,0,50,120,300);return[1+.06*k,1-.09*k]}if(o.clip>1||calm())return[1,1]
 const b=sin(o.t/(o.low?640:2700)*2*PI+seedOf(o.who)%7);return o.low?[1+.02*b,.95-.025*b]:[1-.006*b,1+.014*b]}
/* how long each clip of a fighter runs, and which way this one will go down */
const LAST=[0,0,ATTACK,800,REEL]
const kind=(look,who,hit)=>look&&look.rig?look.flock?'flip':fallKind(rig(look.rig.g),{hit,seed:seedOf(who)}):null
window.Anim={draw,NOD,RISE,kind,LAST,fallMs:k=>k?FALL[k]+(k==='flip'?130:0):1250,dash,knock,squash,HITS,size:{W,H,CX,GY},_:{rig,pose,compose,O,HABIT,rest,colour}}
})()
