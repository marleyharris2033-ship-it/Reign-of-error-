// One transparent 64-pixel cell per overlay. Origin (32,54) at the animal's feet.
;(()=>{
'use strict'
const ink='#301832',cream='#fff3d8',gold='#ffb632',red='#ea5058',pink='#ff999c',mint='#46c7ac',sky='#5fd3e8',ice='#c8caeb',green='#9bd34e',leaf='#4fa04a',violet='#c48ce0'
const loops={burn:800,poison:1200,bleed:1000,stun:1100,sleep:1800,buff:1150,debuff:1300,guard:1750,curse:1500,stink:1400,frozen:1750,electric:960}
const shapes={
 star:['   h   ','   h   ','hhhhhha',' hhhha ','  hha  ',' hh ha ',' h   a '],
 drop:['   h  ','  hh  ','  hhh ',' hhhha',' hwhha',' hwhha','  aaa '],
 spark:['  h  ','  h  ','hhwhh','  h  ','  h  '],
 arrow:['   w   ','  whw  ',' whhhw ','hhhhhha','hh a ha','a     a'],
 shield:['   w   ','wwwhwww','whaaaah','whhahhh','whhhhha',' ahhha ','  aha  ','   a   '],
 skull:['  hhhh  ',' hhwhhh ','hhhhhhhh','haahhaah','haahhaah',' hhaahh ','  hahh  '],
 ice:['  w  ',' whh ',' whha','whhha','whhha','whhaa','hhaaa','hhaaa','haaaa',' aaa ']
}
const cache=new Map()
function paint(g,k,f){
 const t=f/8,phase=t*2*Math.PI,R=Math.round
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(R(32+x),R(54+y),w,h)}
 function stamp(id,x,y,h,a,invert=false){
  const rows=shapes[id]
  for(let pad=1;pad>=0;pad--)rows.forEach((s,j)=>{
   for(let i=0;i<s.length;i++)if(s[i]!==' '){
    const u=x+i-(s.length>>1),v=y+(invert?rows.length-1-j:j)-(rows.length>>1)
    rect(u-pad,v-pad,1+pad*2,1+pad*2,pad?ink:s[i]==='w'?cream:s[i]==='h'?h:a)
   }
  })
 }
 function bubble(x,y,r,c,b){
  for(let i=-r;i<=r;i++){
   const w=R(Math.sqrt(r*r-i*i))
   rect(x-w,y+i,w*2+1,1,ink)
   if(w&&Math.abs(i)<r)rect(x-w+1,y+i,w*2-1,1,i>=r-1?b:c)
  }
  rect(x-1,y-1,Math.max(1,r-2),1,cream)
 }
 if(k==='burn'){
  for(let j=0;j<5;j++){
   const x=[-16,15,-10,9,0][j],y=[-6,-5,-3,-3,-2][j],a=phase+j*2.6
   const h=R([14,12,10,9,7][j]+3*Math.sin(a))
   for(let i=h;i>=0;i--){
    const p=i/h,w=R(4*(1-p)+Math.sin(p*Math.PI)*1.3),u=x+R(p*3*Math.cos(a+p*5))
    rect(u-w-1,y-i,2*w+3,2,ink)
    rect(u-w,y-i,2*w+1,1,red)
    if(w>0)rect(u-w+1,y-i,2*w-1,1,p>.56?'#ef843e':gold)
    if(i<4)rect(u-1,y-i,3,1,'#ffe593')
   }
   rect(x+2,y-h-4,1,2,gold)
  }
 }else if(k==='poison'){
  for(let j=0;j<5;j++){
   const p=(t+j*.375)%1,x=(j%2?-1:1)*(17+j%3*2)+Math.sin(phase+j)*2,y=-5-29*p
   if(p>.8)stamp('spark',x,y,green,leaf)
   else bubble(x,y,p<.2?2:3+j%2,green,leaf)
  }
 }else if(k==='bleed'){
  for(let j=0;j<2;j++){
   const p=(t+j*.5)%1,x=j?18:-15
   if(p<.75)stamp('drop',x,-21+32*p*p,red,'#a62a4f')
   else{rect(x-4,-3,9,2,ink);rect(x-3,-3,7,1,red);rect(x-5,-6,2,2,pink);rect(x+4,-7,2,2,red)}
  }
 }else if(k==='stun'){
  for(let i=0;i<3;i++){
   const a=phase+i*2*Math.PI/3
   for(let j=2;j<=5;j++)rect(16*Math.cos(a-j*.12),-38+4*Math.sin(a-j*.12),2,1,cream)
   stamp('star',16*Math.cos(a),-38+4*Math.sin(a),gold,'#ef843e')
  }
 }else if(k==='sleep'){
  const r=R(4-1.5*Math.cos(phase))
  bubble(23,-19-r,r,sky,'#565689')
  bubble(23+Math.sin(phase)*2,-33-7*t,2,ice,sky)
  rect(16,-20,5,2,sky)
 }else if(k==='buff'||k==='debuff'){
  const up=k==='buff'
  for(let i=0;i<2;i++){
   const x=i?19:-19,y=-18+(up?-1:1)*R((t-.5)*15)
   stamp('arrow',x,y,up?mint:red,up?'#2b6b45':'#a62a4f',!up)
   stamp('arrow',x,y+(up?7:-7),up?green:pink,up?leaf:'#a62a4f',!up)
  }
 }else if(k==='guard'){
  stamp('shield',-18,-11+Math.sin(phase),sky,'#565689')
  if(f<4)stamp('spark',-22+f*2,-17,cream,sky)
 }else if(k==='curse'){
  stamp('skull',-18,-28+2*Math.sin(phase),violet,ink)
  for(let i=0;i<3;i++)rect(-20+4*Math.cos(phase+i*2),-28+8*Math.sin(phase+i*2),2,2,'#f2d0f5')
 }else if(k==='stink'){
  for(let j=0;j<2;j++)for(let i=0;i<14;i++){
   let x=(j?19:-19)+Math.sin(phase+i*.52+j)*2
   rect(x-1,-28-i,4,2,ink);rect(x,-28-i,2,1,i>8?green:leaf)
  }
 }else if(k==='frozen'){
  for(let j=-3;j<=3;j++){
   const x=j*6,h=Math.abs(j)
   for(let i=0;i<h;i++)rect(x-2,-3-i*3,5,3,'#565689')
   stamp('ice',x,-6-h*3,sky,'#565689')
  }
  stamp('spark',f*5-17,-11-Math.abs(f-4)*2,cream,sky)
 }else if(k==='electric'){
  for(const side of [-1,1]){
   for(let pass=1;pass>=0;pass--)for(let i=0;i<20;i++){
    const x=side*(17+(i+f*2)%7),y=i-29
    rect(x-pass,y-pass,2+2*pass,1+2*pass,pass?ink:i%7<4?gold:cream)
    if((i+f*2)%7===0&&i)rect(x+(side<0?-5:0),y,7,1,pass?ink:sky)
   }
   stamp('spark',side*20,-30+3*Math.sin(phase),gold,cream)
  }
 }
}
function active(u){
 if(!u||u.dead||u.ghost||u.dug||u.stick)return []
 const s=u.st||{},out=[]
 if(u.asleep)out.push('sleep')
 else if(s.rooted&&!s.squat||u.skip&&!u.skipWhy)out.push('stun')
 if(s.burn)out.push('burn')
 if(s.poison)out.push('poison')
 if(s.bleed)out.push('bleed')
 if(s.frozen)out.push('frozen')
 if(s.electrified)out.push('electric')
 if(s.juju)out.push('curse')
 if(s.stink)out.push('stink')
 if(u.pill>0||u.brace||u.shield&&!u.shield.dead||s.squat)out.push('guard')
 if(s.pep||s.rally||s.roid||s.bones||s.up2||s.race||s.shoes||s.fizz||s.embalm)out.push('buff')
 if(s.door||s.knee||s.hiss||s.mire||s.denied||s.fat||s.graffiti)out.push('debuff')
 return out
}
function frame(k,f){
 const id=k+':'+f
 if(!cache.has(id)){
  const cv=document.createElement('canvas');cv.width=cv.height=64
  paint(cv.getContext('2d'),k,f);cache.set(id,cv)
 }
 return cache.get(id)
}
function draw(g,u,x,y,scale,now,speed,quiet){
 const list=active(u)
 if(!list.length)return
 const phase=quiet?0:now/(speed||1)
 const first=list[0],other=list.length>1?list[1+Math.floor(phase/1450)%(list.length-1)]:null
 const offset=((u.x||0)*3+(u.y||0)*5)&7
 const w=Math.round(64*scale)
 g.save();g.imageSmoothingEnabled=false
 for(const k of [other,first]){
  if(!k)continue
  const f=quiet?3:(Math.floor(phase*8/loops[k])+offset)%8
  if(k==='sleep'&&u.face<0){g.save();g.translate(Math.round(x),0);g.scale(-1,1);g.drawImage(frame(k,f),Math.round(-w/2),Math.round(y-54*w/64),w,w);g.restore()}
  else g.drawImage(frame(k,f),Math.round(x-w/2),Math.round(y-54*w/64),w,w)
 }
 g.restore()
}
window.StatusFX={draw,active,loops,paint}
})()
