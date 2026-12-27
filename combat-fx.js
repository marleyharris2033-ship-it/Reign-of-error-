// Reign of Error. Effects live outside the save and have their own clock.
;(()=>{
'use strict'
const plum='#301832',cream='#fff3d8',gold='#ffb632',red='#ea5058',orange='#ef843e',mint='#46c7ac',aqua='#5fd3e8',green='#9bd34e',purple='#c48ce0'
const states=new WeakMap(),motion=window.matchMedia?.('(prefers-reduced-motion: reduce)')
let quiet=false
try{quiet=localStorage.getItem('reignStill')==='true'}catch{}
const low=()=>quiet||motion?.matches||window.AfricaLowMotion===true
const durations={slash:265,bite:285,impact:225,crit:345,feather:520,fur:395,miss:285,dust:350,heal:555,guard:340,voice:375,venom:360,flame:375,hex:450,wind:340,peck:220,water:345}
const shapes={
 feather:['    aa','  aahh',' aahhh','ahhh h','hhaah ',' aha  ','a     '],
 fur:['   h  h','  hh hh','h hhhh ',' hhhha ','  aaa  '],
 cloud:['    hhh    ','  hhhhaaa  ',' hhaaaahaa ','hhaaaaaaaah','aaaaaaaaaaa','  bbbaabb  '],
 shield:['   hhh   ','hhha a hhh','haaaaaaah','haahaaaah','hahhhhaah','haahaaaah',' haaaaah ','  haaah  ','   hhh   '],
 fang:['aaaaaaaaaaaaaaaaaaaaa','ahhhhhhhhhhhhhhhhhhha','hhhhh hhh   hhh hhhhh','hhhh   h     h   hhhh',' hhh             hhh ',' hh               hh ',' h                 h '],
 drop:['  h  ',' hh  ',' hha ','hhaaa','haaaa',' aaa '],
 flame:['    h   ','   hh   ',' h hh a ',' hhhhaa ','ahhaaaaa','aahhhhaa',' ahhhha ','  ahha  '],
 cross:['  hh  ','  hh  ','hhhhhh','hhhhhh','  hh  ','  hh  '],
 spark:['  h  ','  h  ','hhhhh','  h  ','  h  '],
 skull:[' hhhhh ','hhhhhhh','haahaah','haahaah',' hhahh ',' h h h ']
}
const curves={venom:'venom',slash:'slash',claw:'slash',backstab:'slash',slit:'slash',papercut:'slash',pounce:'slash',hitrun:'slash',gnaw:'bite',bloodwater:'bite',needle:'venom',spit:'venom',septic:'venom',payload:'water',juice:'venom',hiss:'voice',honk:'voice',shriek:'voice',windmill:'wind',arson:'flame',hotfoot:'flame',fagend:'flame',juju:'hex',bones:'hex'}
function state(b){
 let s=states.get(b)
 if(!s){s={list:[],react:new WeakMap()};states.set(b,s)}
 return s
}
function emit(b,k,x,y,d=1,speed=1,delay=0){
 if(!b||!durations[k]||!Number.isFinite(x+y))return
 const calm=low()
 if(calm&&['dust','fur','feather','wind'].includes(k))return
 const s=state(b),life=calm?180:durations[k]*speed
 const e={k,x:Math.round(x),y:Math.round(y),d:d<0?-1:1,t:performance.now()+(calm?0:delay*speed),life,calm}
 if(s.list.length>=48)s.list.shift()
 s.list.push(e);return e
}
function kind(ab,bite,mode,tag){
 if(tag==='BURN')return 'flame'
 if(curves[ab])return curves[ab]
 if(mode==='splat')return 'water'
 if(mode==='hit')return 'impact'
 if(/scratch|claw|swat|slash|swipe/i.test(bite))return 'slash'
 if(/peck|beak/i.test(bite))return 'peck'
 if(/bite|gnaw|snap|fang|nip|nibble|chomp/i.test(bite))return 'bite'
 return 'impact'
}
function hit(b,t,x,y,d,ab,bite,mode,tag,material,speed){
 const k=kind(ab,bite,mode,tag),crit=tag==='CRIT'
 const e=emit(b,k,x,y,d,speed)
 if(!e)return
 if(crit)emit(b,'crit',x,y,d,speed,45)
 if(material&&tag!=='BURN')emit(b,material,x,y,d,speed,55)
 if(!e.calm)state(b).react.set(t,{...e,life:(crit?235:165)*speed,amp:crit?6:3})
}
function evade(b,t,x,y,d,speed){
 const e=emit(b,'miss',x,y,d,speed)
 if(e&&!e.calm)state(b).react.set(t,{...e,amp:8})
}
function shift(b,t,now){
 const e=states.get(b)?.react.get(t);if(!e||low())return 0
 const p=(now-e.t)/e.life
 if(p<=0||p>=1)return 0
 return Math.round(e.d*e.amp*Math.sin(Math.PI*Math.pow(p,.65))*(1-p*.4))
}
// Each contour is stamped on an integer grid. No image filters or opacity ramps.
function paint(g,k,p,x,y,d=1){
 const tau=Math.PI*2,u=1-(1-p)**2
 function rect(X,Y,w,h,c){g.fillStyle=c;g.fillRect(x+Math.round(d<0?-X-w:X),y+Math.round(Y),w,h)}
 function dot(X,Y,c,w=1){rect(X-w/2,Y-w/2,w,w,c)}
 function line(a,b,c,h,col,w=1){
  const n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(h-b))))
  for(let j=0;j<=n;j++)dot(a+(c-a)*j/n,b+(h-b)*j/n,col,w)
 }
 function stamp(key,X,Y,h,a=plum,b='#af7557',flip=false,invert=false){
  const pattern=shapes[key]
  for(let pad=1;pad>=0;pad--)pattern.forEach((r,j)=>{
   for(let i=0;i<r.length;i++)if(r[i]!==' '){
    const px=(flip?r.length-1-i:i)-r.length/2,py=(invert?pattern.length-1-j:j)-pattern.length/2
    rect(X+px-pad,Y+py-pad,1+2*pad,1+2*pad,pad?plum:r[i]==='h'?h:r[i]==='a'?a:b)
   }
  })
 }
 function rays(n,r,l,col,angle=0,sy=.8){
  for(let i=0;i<n;i++){
   const q=tau*i/n+angle,dx=Math.cos(q),dy=Math.sin(q)*sy,L=l*(i%2?.65:1)
   line(dx*r,dy*r,dx*(r+L),dy*(r+L),plum,3)
   line(dx*r,dy*r,dx*(r+L),dy*(r+L),i%2?col:cream)
  }
 }
 if(k==='slash'){
  for(let j=0;j<3;j++){
   const m=p*1.48-j*.105
   if(m<=0||m>=1.23)continue
   for(let z=0;z<3;z++)for(let i=Math.max(0,Math.floor((m-.53)*40));i<=Math.min(40,Math.round(m*57));i++){
    const t=i/40,w=1+Math.round(3*Math.sin(t*Math.PI))
    dot(-22+t*33+j*5,-10-5*j+30*t*t,z===0?plum:z===1?red:cream,Math.max(1,w+2-2*z))
   }
  }
 }else if(k==='bite'){
  const gap=p<.43?3+10*(1-p/.43)**2:3+4*((p-.43)/.57)**2
  if(p>.28&&p<.99)rays(8,11+7*p,5*(1-p),red,.3)
  if(p<.82)for(const side of [-1,1])stamp('fang',0,side*gap,cream,red,plum,false,side>0)
 }else if(k==='impact'||k==='crit'||k==='peck'){
  const big=k==='crit',n=big?12:7
  if(k==='peck')line(-21+u*21,-10+u*10,2,1,gold,3)
  rays(n,2+u*(big?21:13),(big?13:9)*(1-p),big?gold:orange,.17)
  const r=Math.round((big?11:7)*(1-p))
  for(let j=-r;j<=r;j++){const w=Math.round((r-Math.abs(j))*(j===0?1.6:.8));rect(-w,j,2*w+1,1,Math.abs(j)<r*.45?cream:gold)}
  if(big&&p>.24)for(const i of [-1,1])stamp('spark',i*(11+u*11),-8-p*12,cream)
 }else if(k==='feather'||k==='fur'){
  for(let j=0;j<4;j++){
   const dx=[-1,1,-1,1][j],X=dx*(6+u*(9+4*j))+Math.sin(p*9+j)*2,Y=-(20+6*(j%3))*p*3.2+87*p*p
   if(p>.82+j*.05)continue
   if(p>.72)dot(X,Y,cream,2)
   else stamp(k,X,Y,k==='feather'?'#c8caeb':'#dcb39d',k==='feather'?'#736985':'#784344',plum,Math.sin(p*9+j)<0)
  }
 }else if(k==='miss'||k==='wind'||k==='voice'){
  for(let i=0;i<3;i++){
   const f=(p*1.25-i*.12);if(f<=0||f>=1)continue
   for(const side of k==='miss'?[1]:[-1,1]){
    const r=6+f*20
    for(let z=0;z<2;z++)for(let j=-8;j<=8;j++){
     const t=j/8
     const X=k==='miss'?f*42-20+t*7:side*r*(1-t*t*.23)
     const Y=k==='miss'?i*6-7-t*2:k==='wind'?side*(i*5-6)+t*4:t*r*.58
     dot(X,Y,z?(k==='voice'?gold:aqua):plum,z?1:3)
    }
   }
  }
 }else if(k==='dust'){
  for(let i=0;i<5;i++){let t=p-i*.065;if(t<0||t>.76)continue
   const X=i*6-12-t*9,Y=-Math.sin(t*3.9)*(4+i%3*2)
   if(t>.54)dot(X,Y,'#dcb39d',2);else stamp('cloud',X,Y,'#fff3d8','#dcb39d','#af7557')
  }
 }else if(k==='heal'){
  for(let i=0;i<5;i++){const t=p*1.4-i*.116;if(t<0||t>=1)continue
   const X=[-11,9,-3,14,-13][i]+Math.sin(t*5)*2,Y=10-t*31
   stamp(t<.15||t>.76?'spark':'cross',X,Y,t>.76?cream:i%2?mint:green)}
 }else if(k==='guard'||k==='hex'){
  const col=k==='guard'?aqua:purple
  if(p<.72)stamp(k==='guard'?'shield':'skull',0,-p*5,col,k==='guard'?'#2c4f7a':plum)
  for(let i=0;i<4;i++){const a=i*tau/4+u*2,r=8+u*10;stamp('spark',r*Math.cos(a),r*Math.sin(a)*.72,i%2?cream:col)}
 }else if(k==='venom'||k==='flame'||k==='water'){
  const fire=k==='flame',col=fire?gold:k==='water'?aqua:green
  for(let i=0;i<7;i++){const t=p*1.2-i*.04;if(t<0||t>1)continue
   const X=(i-3)*6*u,Y=fire?8-t*(19+i%3*8):4-(14+6*(i%3))*t*3+66*t*t
   if(t>.7)dot(X,Y,col,2);else stamp(fire?'flame':'drop',X,Y,col,fire?red:k==='water'?'#2c4f7a':'#4fa04a')
  }
 }
}
// Cache 12 poses per cue on demand. The game blits one sprite per active cue.
const poses=new Map()
function render(g,e,p){
 if(typeof document==='undefined')return paint(g,e.k,p,e.x,e.y,e.d)
 const f=Math.min(11,Math.floor(p*12)),id=e.k+':'+f
 let im=poses.get(id)
 if(!im){
  im=document.createElement('canvas');im.width=im.height=96
  paint(im.getContext('2d'),e.k,(f+.5)/12,48,48)
  poses.set(id,im)
 }
 if(e.d<0){g.save();g.translate(e.x,e.y);g.scale(-1,1);g.drawImage(im,-48,-48);g.restore()}
 else g.drawImage(im,e.x-48,e.y-48)
}
function draw(g,b,now){
 const s=states.get(b);if(!s?.list.length)return
 g.save();g.imageSmoothingEnabled=false
 s.list=s.list.filter(e=>{
  const p=(now-e.t)/e.life
  if(p>=1)return false
  if(p>=0)render(g,e,e.calm ? .38 : p)
  return true
 })
 g.restore()
}
window.CombatFX={draw,shift,hit,evade,emit,paint,kind,durations,low,reduce:v=>quiet=!!v}
})()
