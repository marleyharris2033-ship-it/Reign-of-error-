// Living battlefields. All times are visual, all positions are world pixels.
window.Fields=(()=>{
'use strict'
const states=new WeakMap(),ink='#301832',cream='#fff3d8',gold='#ffb632',water='#99e5ec',mint='#79c892'
const round=Math.round,sin=Math.sin,cos=Math.cos
function box(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),w,h)}
function line(c,x,y,X,Y,col,w=1){
 const n=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y),1))
 for(let j=0;j<=n;j++)box(c,x+(X-x)*j/n,y+(Y-y)*j/n,w,w,col)
}
function ripple(c,x,y,p,col){
 const r=2+12*p,h=round(1+p*3)
 for(let i of [-1,1]){
  box(c,x-r*.48,y+h*i,round(r*.96),1,col)
  box(c,x+i*r-1,y-1,2,2,col)
  box(c,x+i*r*.72-2,y+i*(h-1),4,1,col)
 }
}
function gleam(c,x,y,h,col){
 box(c,x-h,y,2*h+1,1,col);box(c,x,y-h-1,1,2*h+3,col);box(c,x-1,y-1,3,3,cream)
}
function wing(c,x,y,angle,flap,colour){
 const dx=cos(angle),dy=sin(angle)
 line(c,x-dy*3,y+dx*3,x+dy*4,y-dx*4,colour,2)
 for(let s of [-1,1]){
  line(c,x,y,x+dx*s*7+dy*flap,y+dy*s*7-dx*flap,colour,3)
  line(c,x+dx*s*7+dy*flap,y+dy*s*7-dx*flap,x+dx*s*12+dy*(flap-3),y+dy*s*12-dx*(flap-3),colour,2)
 }
}
const materials={
 wood:['#935032','#e29948','#ffdb89'],stone:['#625370','#a49bb9','#ded9df'],
 clay:['#9a3937','#d86d39','#ffd388'],metal:['#4a455f','#8c91ad','#ebebef'],
 water:['#3864a0','#55b6d4',water],slime:['#27595b','#62b972','#cbe957'],
 gold:['#bd5727',gold,cream],fire:['#c23630','#ff7829','#fff29a'],leaf:['#3c6752','#81ae38','#dce768']
}
function material(n){
 if(/statue|coins|gong|donation/.test(n))return 'gold'
 if(/jar|urn|termite/.test(n))return 'clay'
 if(/pillar|headstone|ruin|rock|wall|stone/.test(n))return 'stone'
 if(/main|hydrant|fountain|pool|raft/.test(n))return 'water'
 if(/leak|drum|loo/.test(n))return 'slime'
 if(/lamp|campfire|drink/.test(n))return 'fire'
 if(/hedge|grass|plant/.test(n))return 'leaf'
 return /bin|junk|car|barrier|jeep|bell|valve/.test(n)?'metal':'wood'
}
const moving=/trolley|mower|barrel|dung|pew|cone/
const split=/acacia|dead-tree|hive|statue|pillar|jar|urn|drum|main|leak|loo|campfire|termite|hydrant|lamp|bags/
function event(prev,t){
 if(t.under&&!prev.under)return t.bridge?'bridge':'water'
 if(t.fire>0&&!prev.lit)return 'fire'
 if(prev.type==='T'&&t.t==='g')return 'leaf'
 if(prev.type==='f'&&t.t==='f'&&t.hp<prev.hp)return 'chip'
 if(prev.type==='o'&&prev.prop){
  if(t.t!=='o'&&!moving.test(prev.prop))return material(prev.prop)
  if(t.prop===prev.prop&&!prev.spent&&t.spent&&split.test(t.prop))return material(t.prop)
 }
 if('fcbB'.includes(prev.type)&&t.t==='g')return prev.type==='b'?'metal':prev.type==='B'?'fire':'wood'
}
function spray(c,e,p){
 const kind=e.kind==='chip'?'wood':e.kind,liq=kind==='water'||kind==='slime'
 const [dark,mid,hi]=materials[kind],n=e.kind==='chip'?4:kind==='fire'?7:11
 if(liq)ripple(c,e.x,e.y,p,hi)
 for(let j=0;j<n;j++){
  const h=(j*37+e.seed)%97,d=j%2?1:-1
  const age=p*(1+(h%5)*.075)
  if(age>=1)continue
  const x=e.x+d*(2+age*(10+h%25)),y=e.y-6-(h%8)-age*(42+h%78)+age*age*(52+h%78)
  const w=age>.68?2:3+h%3
  if(kind==='wood'||kind==='leaf'){
   const k=h+age*6,a=cos(k)*w,b=sin(k)*w
   line(c,x-a,y-b,x+a,y+b,ink,3);line(c,x-a+1,y-b+1,x+a+1,y+b+1,j%2?hi:mid)
  }else if(liq||kind==='fire'){
   box(c,x,y,3,4,mid);box(c,x+1,y-1,2,3,hi)
  }else{
   box(c,x-1,y,w+2,w,ink);box(c,x,y-1,w,w+2,dark)
   box(c,x,y,w-1,w-1,mid);box(c,x+1,y-1,w-1,1,hi)
  }
 }
}
function ground(c,b,iso,now,speed,low){
 if(low||b.i<0||b.i>=24){states.delete(b);return}
 let s=states.get(b)
 if(!s||s.map!==b.map){s={map:b.map,tiles:[],events:[]};states.set(b,s)}
 const reg=b.i>>2,clock=Math.floor(now/50),t=clock/20
 c.save()
 for(let j=0;j<b.map.length;j++)for(let i=0;i<b.map[j].length;i++){
  const tile=b.map[j][i],idx=j*32+i,z=(i*179+j*401+i*j*11+71)%997
  const old=s.tiles[idx]||(s.tiles[idx]={})
  if(old.type){
   const kind=event(old,tile)
   if(kind&&s.events.length<32){
    const [x,y]=iso(i,j),add=k=>s.events.push({x,y,d:i+j+.09,seed:z,kind:k,start:now,ms:560*speed})
    if(kind==='bridge'){add('wood');if(s.events.length<32)add('water')}else add(kind)
   }
  }
  old.type=tile.t;old.hp=tile.hp;old.prop=tile.prop;old.spent=tile.spent;old.lit=tile.fire>0;old.under=tile.under
  if(tile.soon||tile.bridge&&!tile.under)continue
  const wet=tile.water||tile.t==='w'
  if(!wet&&!old.lit&&reg===0)continue
  const [x,y]=iso(i,j),u=t+z*.41,p=u%4
  if(wet){
   const a=reg===1?mint:water
   if(p<.92&&(reg!==4||z%3===0))ripple(c,x-5,y,p,a)
   if((reg===1||reg===4&&z%5===0)&&p>2.8){
    const k=(p-2.8)/1.2,h=y+2-k*9
    box(c,x+4,h,5,4,'#305266');box(c,x+5,h,3,3,a);box(c,x+5,h,1,1,cream)
    box(c,x-2,h+3,2,2,a)
   }
   if(reg===1&&z%11===0){
    const X=x+sin(u*.76)*11,Y=y+sin(u*1.4)*2
    box(c,X-4,Y,10,3,ink);box(c,X-3,Y,6,2,'#c35a46');box(c,X+3,Y-1,2,2,cream)
   }
   if(reg===4&&z%17===0){
    const X=x+sin(u*1.7)*14,Y=y-12+cos(u*3)*6
    for(let d of [-1,1]){box(c,X-3,Y+d*(clock%2?2:4),5,2,water);box(c,X+3,Y+d*3,3,1,cream)}
    box(c,X-6,Y,12,2,ink);box(c,X-5,Y,9,1,'#42e4be');box(c,X+4,Y-1,3,3,ink)
   }
  }else if(reg===1&&tile.t==='g'&&z%19===0&&p<2){
   const X=x+12*(p-1),Y=y+sin(p*6)*3
   box(c,X-2,Y-1,6,4,ink);box(c,X-1,Y,3,2,'#a35536')
   for(let a of [-1,1])box(c,X-2+clock%2,Y+a*3,4,1,ink)
  }else if(reg===5&&tile.gold&&z%3===0&&p<.52)gleam(c,x-7,y,1+round(2*sin(p*6)),gold)
  if(old.lit&&reg===3&&b.wind){
   const [a,d]=b.wind,q=b.map[j+d]?.[i+a]
   if(q?.dry&&!q.fire){
    const k=u%1
    box(c,x+32*(a-d)*k,y+16*(a+d)*k-16*sin(k*Math.PI)-6,2,3,gold)
   }
  }
 }
 // Sweeping ground shadows and low weather pass under all ranges and tokens.
 if(reg!==1&&reg!==4)for(let n=0;n<(reg===2?64:36);n++){
  const [x,y]=iso((n%(reg===2?8:6))*(reg===2?2.5:3.33)+.8+sin(n*23),Math.floor(n/(reg===2?8:6))*(reg===2?2.5:3.33)+1+cos(n*17)),q=t+(n*97%139)*.37
  if(reg===0){
   const X=x+((q*20)%180)-90,Y=y+sin(q*3)*6
   box(c,X,Y,7,3,'#986979');box(c,X+2,Y-1,5,3,cream);box(c,X+6,Y,2,2,'#ca4454')
   if(n%5===0){c.globalAlpha=.29;wing(c,x+(q*67)%420-210,y+sin(q)*12,.2,3*sin(q*6),ink);c.globalAlpha=1}
  }
  if(reg===2&&b.i!==11){
   const X=x+sin(q*2)*21,Y=y+q*21%95-72
   box(c,X,Y,6,3,'#9c4b34');box(c,X+2,Y-1,4,2,n%2?gold:'#c5d653');box(c,X-1,Y+3,2,1,ink)
   if(q%3<1.5)gleam(c,x+sin(q)*16,y-18+cos(2*q)*9,1,'#bada55')
  }
  if(reg===2&&b.i===11&&q%6<1.7)box(c,x+sin(q)*7,y-14*q%60,2,2,gold)
  if(reg===3||reg===5){
   const X=x+((q*51)%214)-107,Y=y+sin(q*3)*4
   for(let j=0;j<7;j++)box(c,X-j*6,Y+sin(q*4+j)*4,(j%3)+2,1,j%2?'#eaa453':'#ffdb8b')
   if(reg===3&&b.i!==15&&n%5===0){
    const a=q*.72
    c.globalAlpha=.48;wing(c,x+62*cos(a),y+32*sin(a),a,1+sin(4*q)*2,ink);c.globalAlpha=1
   }
  }
 }
 c.restore()
}
function debris(c,b,now,items){
 const s=states.get(b);if(!s?.events.length)return
 c.save()
 for(let i=s.events.length-1;i>=0;i--){let e=s.events[i],p=(now-e.start)/e.ms
  if(p>=1)s.events.splice(i,1);else items.push({d:e.d,f:()=>{c.save();spray(c,e,p);c.restore()}})
 }
 c.restore()
}
// Shift horizontal slices of the original artwork, leaving its contact point fixed.
function prop(c,b,n,x,y,now,kit,iso,stamp){
 const key=n.replace(/~$/,''),a=kit[key]
 if(!a||!states.has(b)||!iso[a[0]]){stamp(c,n,x,y);return}
 const t=Math.floor(now/70)*.07,u=t+x*.013+y*.021+40,p=u%4
 const pine=key.startsWith('forest-pine'),reed=key.includes('reeds'),bin=key.startsWith('bin-')&&!key.endsWith('used')
 if(pine||reed||bin||key==='forest-banner'){
  const [id,sx,sy,w,h,ax,ay]=a,flip=n!==key
  const sway=bin?(p<.58?sin(p*28)*2:0):sin(t*2+x*.01+y*.004)*(pine?3:2)
  c.save();c.translate(round(x),round(y));if(flip)c.scale(-1,1)
  const cut=ay-(bin?32:pine?22:6),len=pine?18:8
  for(let k=0;k<h;){
   const end=k>=cut?h:Math.min(cut,k+len)
   const dx=round(sway*Math.min(1,Math.max(0,(cut-k)/(pine?60:bin?9:26))))
   c.drawImage(iso[id],sx,sy+k,w,end-k,dx-ax,k-ay,w,end-k);k=end
  }
  c.restore()
 }else stamp(c,n,x,y)
 if(pine&&p<1.3&&p>.15&&Math.abs(x+y)%5<2){
  for(let i of [-1,1]){box(c,x+i*4-2,y-26,5,3,ink);box(c,x+i*4-1,y-26,2,p<.3?1:2,gold)}
 }
 if(/^sewer-(main|leak|outlet)/.test(key)&&!key.endsWith('-used')&&p<1.6){
  const X=x+(key==='sewer-leak'?2:10)
  if(p<.8){box(c,X,y-17+26*p*p,3,4,'#55bbc8');box(c,X,y-17+26*p*p,1,2,cream)}
  else ripple(c,X,y,(p-.8)/.8,water)
 }
 if(key==='kingdom-coins'&&p<.9)gleam(c,x+6,y-10,round(3*sin(p*3.4)),gold)
 if(key==='forest-brazier'||key==='forest-campfire'||key==='sewer-lamp'){
  for(let j=0;j<2;j++){
   let q=(u+j*.5)%1
   box(c,x+sin(q*5)*4,y-(key==='forest-campfire'?14:28)-q*14,2,2,j?gold:cream)
  }
 }
}
function edges(c,b,iso,items,now){
 if(b.i>=4)return
 for(let j of [3,9,15])for(let side of [0,1]){
  const [x,y]=iso(side?-.62:j,side?j:-.62)
  items.push({d:j-.59,f:()=>{
   const u=(Math.floor(now/90)+j*13+side*35)%103,lit=!states.has(b)||u!==0&&u!==3
   box(c,x-4,y-7,9,8,ink);box(c,x-2,y-6,4,6,'#575574')
   box(c,x-2,y-51,5,47,ink);box(c,x-1,y-51,2,44,'#858097')
   box(c,x-7,y-63,15,15,ink);box(c,x-5,y-61,11,11,lit?gold:'#85738a')
   box(c,x-4,y-60,7,8,lit?cream:'#b39792');box(c,x-9,y-64,19,3,ink)
   box(c,x-5,y-67,11,4,ink);box(c,x-1,y-70,3,4,ink);box(c,x-4,y-66,6,2,'#817693')
  }})
 }
}
return {ground,prop,edges,debris}
})()
