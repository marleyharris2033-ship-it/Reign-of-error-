;(()=>{const placements=[[["savannah-straw",-1,2],["savannah-acacia",-1,6],["savannah-bones",-1,10],["savannah-straw",-1,14],["savannah-acacia",-1,18],["savannah-straw",2,-1],["savannah-acacia",6,-1],["savannah-bones",10,-1],["savannah-straw",14,-1],["savannah-acacia",18,-1]],[["savannah-bucket",-1,2],["savannah-straw",-1,6],["savannah-bucket",-1,10],["savannah-rocks",-1,14],["savannah-acacia",-1,18],["savannah-bucket",2,-1],["savannah-straw",6,-1],["savannah-bucket",10,-1],["savannah-rocks",14,-1],["savannah-acacia",18,-1]],[["savannah-tyres",-1,2],["savannah-tent",-1,6],["savannah-luggage",-1,10],["savannah-jeep",-1,14],["savannah-tyres",-1,18],["savannah-tyres",2,-1],["savannah-tent",6,-1],["savannah-luggage",10,-1],["savannah-jeep",14,-1],["savannah-tyres",18,-1]],[["savannah-dartboard",-1,2],["savannah-bar",-1,6],["savannah-barrel",-1,10],["savannah-dartboard",-1,14],["savannah-bar",-1,18],["savannah-dartboard",2,-1],["savannah-bar",6,-1],["savannah-barrel",10,-1],["savannah-dartboard",14,-1],["savannah-bar",18,-1]],[["nile-idol",-1,2],["nile-reeds",-1,6],["nile-idol",-1,10],["nile-lilies",-1,14],["nile-reeds",-1,18],["nile-idol",2,-1],["nile-reeds",6,-1],["nile-idol",10,-1],["nile-lilies",14,-1],["nile-reeds",18,-1]],[["nile-broken-pillar",-1,2],["nile-idol",-1,6],["nile-arch",-1,10],["nile-idol",-1,14],["nile-broken-pillar",-1,18],["nile-broken-pillar",2,-1],["nile-idol",6,-1],["nile-arch",10,-1],["nile-idol",14,-1],["nile-broken-pillar",18,-1]],[["nile-nets",-1,2],["nile-jetty",-1,6],["nile-nets",-1,10],["nile-raft",-1,14],["nile-nets",-1,18],["nile-nets",2,-1],["nile-jetty",6,-1],["nile-nets",10,-1],["nile-raft",14,-1],["nile-nets",18,-1]],[["nile-window",-1,2],["nile-window",-1,6],["nile-arch",-1,10],["nile-window",-1,14],["nile-window",-1,18],["nile-window",2,-1],["nile-window",6,-1],["nile-arch",10,-1],["nile-window",14,-1],["nile-window",18,-1]],[["kingdom-topiary",-1,2],["kingdom-fountain",-1,6],["kingdom-topiary",-1,10],["kingdom-statue",-1,14],["kingdom-topiary",-1,18],["kingdom-topiary",2,-1],["kingdom-fountain",6,-1],["kingdom-topiary",10,-1],["kingdom-statue",14,-1],["kingdom-topiary",18,-1]],[["kingdom-brazier",-1,2],["kingdom-coffin",-1,6],["kingdom-brazier",-1,10],["kingdom-statue",-1,14],["kingdom-brazier",-1,18],["kingdom-brazier",2,-1],["kingdom-coffin",6,-1],["kingdom-brazier",10,-1],["kingdom-statue",14,-1],["kingdom-brazier",18,-1]],[["kingdom-vault",-1,2],["kingdom-chest",-1,6],["kingdom-vault",-1,10],["kingdom-chest",-1,14],["kingdom-vault",-1,18],["kingdom-vault",2,-1],["kingdom-chest",6,-1],["kingdom-vault",10,-1],["kingdom-chest",14,-1],["kingdom-vault",18,-1]],[["kingdom-banner",-1,2],["kingdom-portrait",-1,6],["kingdom-banner",-1,10],["kingdom-portrait",-1,14],["kingdom-banner",-1,18],["kingdom-banner",2,-1],["kingdom-portrait",6,-1],["kingdom-banner",10,-1],["kingdom-portrait",14,-1],["kingdom-banner",18,-1]]],heads=["counterfeit-gm","food-taster","paternity-dispute","pyramid-scheme","quarantine","retirement-union","riddle","riddle-of-the-sphynx","underground-casino","zebra-crossing"];
const images={},still=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches||window.AfricaLowMotion===true
function asset(name){if(!images[name]){let a=images[name]=new Image;a.src='art/'+name+'.png'}return images[name]}
function draw(ctx,k,t,x,y,w,h,count,ms){
 let a=asset(k);if(!a.naturalWidth)return false
 let f=still()?0:Math.floor(t/ms)%count
 ctx.drawImage(a,w*f,0,w,h,Math.round(x),Math.round(y),w,h);return true}
let transient=new WeakMap
function clip(u,row){let fx=({brenda:{2:'bite',4:'flaming-drink'},brian:{2:'claw'},snaps:{2:'bite',4:'baptism'},dave:{3:'cocktail'},gerald:{2:'claw',3:'decree',4:'laser'},stamp:{3:'denied'}})[u.sp]?.[row]
if(fx){asset('fx/'+fx);transient.set(u,{fx,start:performance.now()+175})}}
function layer(ctx,B,isoMid,items,now,ring){
 const z=B.i-12;if(!placements[z])return
 const low=still(),s=B.G?.strip,reg=z>>2
 function anim(k,x,y,t=now){draw(ctx,'ambient/'+k,t,x-32,y-32,64,64,8,150)}
 for(let [n,x,y]of placements[z]){let [a,b]=isoMid(x,y);const hung=/(dartboard|window|brazier|portrait|banner)$/.test(n);a+=x<0?16:-16;b+=hung?8:-2   // both sorts sit on the line of the wall: these in front of it, the rest behind it, so the wall hides their feet
 items.push({d:hung?-100:-300,f:()=>{draw(ctx,'scenery/'+n,0,a-48,b-96,96,112,1,1)
 if(!low&&n.endsWith('brazier'))anim('torch',a-4,b-32)
 if(!low&&n.endsWith('banner'))anim('curtain',a,b-30)}})}
 function warn(k,x,y){
  const ok=draw(ctx,'hazards/'+k,now,x-32,y-16,64,32,6,140)
  VisualPass.warning(ctx,items,k,x,y,!ok)
 }
 let shrink=new Set((ring||[]).map(p=>p.join(',')))
 for(let y=0;y<20;y++)for(let x=0;x<20;x++){
 let t=B.map[y][x],a=x*17+y*11,[px,py]=isoMid(x,y),tm=now+a*49
 let sig=(s&&(s.row!=null?Math.abs(y-s.row):Math.abs(x-s.col))<=1)?'stampede-'+(s.row!=null?s.back?'east':'west':s.back?'south':'north'):t.soon?'flood':shrink.has(x+','+y)?'shrinking':t.gold&&t.rim&&a%3===0?'slip':null
 if(t.fire&&B.wind){let [dx,dy]=B.wind;let v=B.map[y+dy]?.[x+dx];if(v&&v.dry&&!v.fire){let [u,w]=isoMid(x+dx,y+dy);warn('fire-spread',u,w)}}
 if(sig)warn(sig,px,py)
 if(low||sig)continue
 let p=t.prop||'',k
 if(!reg)k=t.fire?'embers':p.endsWith('dung')?'flies':t.dry&&a%7===0?'grass':a%89===0?'dust':a%113===0?'shimmer':null
 if(reg===1)k=t.water?(a%5===0?'current':a%11===0?'bubbles':a%23===0?'lilies':a%47===0?'frog':null):a%61===0?'leaves':a%97===0?'mist':null
 if(reg===2)k=p.endsWith('fountain')?'fountain':p.endsWith('coins')?'glint':p.endsWith('hedge')&&a%4===0?'petals':t.gold&&a%53===0?'glint':null
 if(k)items.push({d:x+y+.01,f:()=>anim(k,px,py+(p&&window.AFRICAKIT.assets[p]?96-window.AFRICAKIT.assets[p][6]:0)-(k==='fountain'?29:k==='glint'&&p?11:3),tm)})
 }
 if(!low)for(let i=0;i<3;i++){
 let [a,b]=isoMid(3+i*6,0)
 if(!reg)anim('vulture',a,b-66,now+i*300)
 if(reg===1)anim(z===5?'rain':'mist',a,b-16,now+i*200)
 if(z===10)anim('rolling-coin',a,b,now+i*300)}
 if(B.dotPick)for(let q of B.dotPick.tiles){let [a,b]=isoMid(q.x,q.y);warn('laser-target',a,b)}
 if(!low)for(let e of particles.get(B)||[]){let dt=now-e.start;if(dt<0||dt>622)continue;let [a,b]=isoMid(e.x,e.y);items.push({d:89,f:()=>draw(ctx,'fx/'+e.key,dt,a-32,b-32,64,64,8,78)})}
 if(!low)for(let u of B.units){let e=transient.get(u);if(!e||now<e.start||now>=e.start+624)continue
 let [a,b]=isoMid(u.dx??u.x,u.dy??u.y);items.push({d:90,f:()=>draw(ctx,'fx/'+e.fx,now-e.start,a-32,b-70,64,64,8,78)})}}
function route(g,r,cv){if(r<3||r>5)return false;let a=asset('route/'+['savannah','nile','kingdom'][r-3]);if(!a.naturalWidth)return false;g.drawImage(a,(still()?0:Math.floor(performance.now()/240)%8)*224,0,224,425,0,0,cv.width,cv.height);return true}
function surgery(top,op){
let cv=document.createElement('canvas');cv.width=cv.height=320;cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;transform:none;pointer-events:none;z-index:1';top.appendChild(cv)
let doc=op&&!still()&&top.querySelector('.sg-doc');if(doc){doc.style.visibility='hidden';setTimeout(()=>doc.style.visibility='',1360)}   // he is painted behind the curtain until it opens
let g=cv.getContext('2d'),key='regions/surgery-'+(op?'operation':'idle'),start=performance.now();asset('regions/surgery-idle')   // the curtain is drawn once, then the room goes back to idling
function update(){if(!top.isConnected)return;let t=performance.now()-start;g.clearRect(0,0,320,320);g.save();g.beginPath();g.rect(39,35,195,104);g.rect(190,178,64,93);if(op&&!still()&&t<1360)g.rect(30,104,260,120);g.clip();draw(g,op&&(still()||t>=1360)?'regions/surgery-idle':key,t,0,0,320,320,8,170);g.restore();if(!still())setTimeout(update,170)}
asset(key).addEventListener('load',()=>{if(still())update()},{once:true});update()}
function portrait(g,id,words,now,x,y,w,mood){if(!heads.includes(id))return false
let a=asset('encounters/'+id+'-expressions');if(!a.naturalWidth)return false
let f=['neutral','annoyed','surprised'].indexOf(mood)
 if(f<0)f=/\b(money|pay|no|wrong|stop|enough|rubbish|oi)\b/i.test(words)?1:/[!?]/.test(words)?2:0
 if(!still()&&now%3350<120)f=3
g.drawImage(a,f*64,0,64,64,x,y,w,w);return true}
let particles=new WeakMap
function fx(b,key,x,y){if(!b||still())return
let arr=particles.get(b)||[];arr.push({key,x,y,start:performance.now()});particles.set(b,arr.slice(-24));asset('fx/'+key)}
function grapes(ctx,t,k){
 if(still()||t%9600>1320)return false
 let o=asset('regions/grapes');if(!o.naturalWidth)return false
 ctx.drawImage(o,Math.min(5,Math.floor((t%9600)/220))*96,0,96,64,-64*k,-57*k,96*k,64*k);return true}
function finale(done){
 const im=new Image();let ended=false,timer
 function finish(){if(ended)return;ended=true;clearTimeout(timer);im.remove();done()}
 im.alt='Nigel flies home with the spoils of Africa'
 im.style.cssText='position:fixed;z-index:9998;inset:0;width:100%;height:100%;background:#120e21;object-fit:contain;image-rendering:pixelated;cursor:pointer'
 im.tabIndex=0;im.onclick=finish;im.onerror=finish
 im.onkeydown=e=>{if(['Enter','Escape',' '].includes(e.key))finish()}
 im.onload=()=>{if(ended)return;clearTimeout(timer);document.body.appendChild(im);im.focus();timer=setTimeout(finish,2600)}
 timer=setTimeout(finish,4000);im.src='art/results/africa-win.png'
}
window.AfricaArt={fx,grapes,finale,layer,route,surgery,portrait,clip,draw,asset}
})()
