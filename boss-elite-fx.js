// Feet-relative effects in 64px actor space. No simulation state or game RNG.
window.NamedFX=(()=>{
'use strict'
const ink='#301832',white='#fff3d8',gold='#ffb632',mint='#49dbac',blue='#65d9fa',red='#ed4763',pink='#ff87ac'
const cast={
 landlord:[250,gold,'feather'],biggaz:[520,red,'notice'],
 keith:[630,'#a6dd48','drop'],draine:[480,white,'ball'],
 baron:[390,mint,'spirit'],boar:[320,'#ee9952','rock'],
 brenda:[260,'#ff7737','ember'],brian:[315,blue,'drop'],
 snaps:[285,blue,'bubble'],dave:[350,pink,'glass'],
 gerald:[305,gold,'crown'],stamp:[185,red,'seal']
}
const motifs={
 feather:['....###','...#ww#','..#wwa#','.#wwa#.', '.#wa#..','..##...','.#.....'],
 notice:['######','#wwww#','#w##w#','#wwww#','#wrrw#','#wrrw#','#www#.','####..'],
 drop:['..#..','.#a#.','.#a#.','#waa#','#aaa#','.###.'],
 ball:['..#####..','.#ww##w#.','#www#www#','##wwwww##','##w###ww#','#ww##www#','#wwwww###','.#w##ww#.','..#####..'],
 spirit:['..####..','.#wwwa#.','#wwwwwa#','#w#w#wa#','#w#w#wa#','#wwwwwa#','.#aaa##.','..#a#...','.#a#....','.##.....'],
 rock:['..###.','.#waa#','#waa##','#aa###','.####.'],
 ember:['...#..','..#a#.','#.#a#.','#aaga#','#aggw#','.###..'],
 bubble:['.####.','#waaa#','#a..a#','#a..a#','#aaaa#','.####.'],
 glass:['#######','#wwwww#','#waaaa#','.#waa#.','.#aaa#.','.#####.'],
 crown:['...#...','#.#g#.#','#ggwgg#','#ggrgg#','.#####.','.#ggg#.','.#####.'],
 seal:['..###..','.#aaa#.','#awawa#','#aawaa#','#awawa#','.#aaa#.','..###..'],
 note:['...####','...#aa#','...####','...#...','.###...','#aa#...','.##....'],
 star:['..#..','.#a#.','#awa#','.#a#.','..#..']
}
const gun=new WeakMap()
function aim(u,beat){gun.set(u,{start:u.clipT,beat})}
function elapsed(u,now,speed){
 const dt=Math.max(0,now-u.clipT)
 return active(u)&&u.clip>=1&&u.clip<=4?dt/speed:dt
}
const hits=new WeakMap(),call=new WeakMap()
function icon(c,name,x,y,a){
 const rows=motifs[name],pal={'#':ink,w:white,g:gold,r:red,a}
 x=Math.round(x)-Math.floor(rows[0].length/2);y=Math.round(y)-Math.floor(rows.length/2)
 rows.forEach((s,j)=>{for(let i=0;i<s.length;i++)if(s[i]!=='.'){c.fillStyle=pal[s[i]];c.fillRect(x+i,y+j,1,1)}})
}
function active(u){return u.look?.own&&Object.hasOwn(cast,u.sp)}
function react(u,now){if(active(u))hits.set(u,now)}
function whistle(u){call.set(u,u.clipT)}
function flight(c,f){
 c.save();c.translate(Math.round(f.x),Math.round(f.y))
 if(f.item==='ball')c.rotate(Math.floor(f.step/2)*Math.PI/2)
 icon(c,f.item,0,0,red);c.restore()
}
function pose(c,u,now,k,speed,quiet){
 if(!active(u)||u.ghost||quiet)return
 const t=(now-u.clipT)/speed,d=(now-hits.get(u))/speed
 let x=0,y=0
 if(d>=0&&d<180&&!u.dead&&!(u.clip===4&&u.hit)){x=-Math.round(3*Math.sin(Math.PI*d/180));y=-1}
 else if(u.clip===3){
  const p=(t-cast[u.sp][0])/100
  if(p>=-1&&p<2)x=p<0?-2:Math.round(3-1.5*p)
  if(u.sp==='brenda'&&t<900)y=-Math.round(4*Math.abs(Math.sin(t/72)))
  if(u.sp==='brian'&&t<900)y=Math.round(2*Math.sin(t/63))
  if(u.sp==='boar'&&p<0&&p>-2)y=-Math.round(5*Math.sin(-p*Math.PI/2))
 }
 if(x||y)c.translate(Math.round(x*k),Math.round(y*k))
}
function draw(c,u,now,k,speed,quiet){
 if(!active(u)||u.ghost)return
 const id=u.sp,[beat,a,prop]=cast[id],r=u.clip,t=Math.max(0,(now-u.clipT)/speed),hurt=(now-hits.get(u))/speed
 if(quiet&&!(hurt>=0&&hurt<170&&!u.dead))return
 c.save();c.filter='none';c.scale(k,k)
 const stamp=(s,x,y,col=a)=>icon(c,s,x,y,col)
 function line(x,y,X,Y,col=a,w=1){
  const n=Math.ceil(Math.max(1,Math.abs(X-x),Math.abs(Y-y)))
  c.fillStyle=col
  for(let i=0;i<=n;i++)c.fillRect(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),w,w)
 }
 function rays(x,y,p,col=a){
  for(let j=-1;j<=1;j++){
   const dx=1-.27*Math.abs(j),l=3+p*10,h=l+8-5*p
   for(const [v,w] of [[ink,3],[col,1]])line(x+l*dx-w/2,y+l*j*.85-w/2,x+h*dx-w/2,y+h*j*.85-w/2,v,w)
  }
 }
 function arc(p,col){
  const radius=9+30*p
  for(let i=0;i<48;i++){
   const b=i*Math.PI/24
   if(i%12<2||Math.sin(b)<0&&p<.44)continue
   line(radius*Math.cos(b),-3+radius*.19*Math.sin(b),radius*Math.cos(b+.14),-3+radius*.19*Math.sin(b+.14),i%3?col:white,2)
  }
 }
 function burst(s,p,x,y,n,col=a){
  for(let i=0;i<n;i++){
   let v=n===1?0:i/(n-1)*2-1
   stamp(s,x+v*(8+24*p),y-(14+(i%2)*8)*4*p*(1-p)+p*8,col)
  }
 }
 if(hurt>=0&&hurt<245&&!u.dead){
  if(quiet)stamp('star',22,-40)
  else burst(prop,hurt/245,0,-37,2)
 }else if(r===5){
  if(t>185&&t<715)burst(prop,(t-185)/530,0,-12,4)
 }else if(r===0){
  const q=(t+beat*3)%3100
  if(q<200&&!u.asleep)stamp('star',16,-44-Math.floor(q/75))
 }else if(r===1){
  const p=t%310/310
  line(-11-12*p,-3-p*3,-16-14*p,-3-p*3,white)
  line(-14-9*p,-2,-17-12*p,-2,a)
 }else if(r===2){
  if(id==='keith'&&call.get(u)===u.clipT){
   for(let i=0;i<3;i++){const p=(t-140-i*112)/415;if(p>=0&&p<1)stamp('note',18+14*p,-29-21*p,gold)}
  }else if(id==='baron'&&gun.get(u)?.start===u.clipT){
   const d=t-gun.get(u).beat
   if(d>=0&&d<165){rays(23,-25,d/165,gold);stamp('star',27,-25,gold)}
  }else if(t>=65&&t<260){
   const q=(t-65)/195
   if(id==='brian'||id==='gerald'||id==='baron'){
    for(let j=0;j<3;j++){let x=16+4*j,y=-38+24*q;line(x,y,x-6,y+10,ink,3);line(x+1,y+1,x-5,y+11,white)}
   }else if(id==='boar'||id==='stamp')rays(19,-10,q)
   else rays(17,-21,q)
  }
 }else if(r===3||r===4&&['brenda','snaps','gerald'].includes(id)){
  const p=(t-(r===4?175:beat))/425
  if(r===4){
   if(p>=0&&p<1){
    if(id==='gerald'){line(-14,-9,-30+9*p,-9,white,2);line(-18,-15,-35+9*p,-15,gold)}
    else burst(id==='brenda'?'ember':'bubble',p,10,-14,3)
   }
  }else if(id==='brian'||id==='brenda'){
   for(let i=0;i<3;i++){
    const q=(t-80*i)/310
    if(q<0||q>=2.5)continue
    if(id==='brian')stamp('drop',16+i*5,-32+(q%1)*22)
    else if(i===0)rays(21,-30,q%1,Math.floor(q)%2?gold:white)
   }
  }else if(id==='baron'){
   for(let i=0;i<4;i++){const q=(t-120*i)/568;if(q>=0&&q<1)stamp('spirit',(i%2?1:-1)*(21+5*Math.sin(q*7)),-6-46*q)}
  }else if(id==='draine'){
   if(t<beat)stamp('ball',19,-6-3*Math.abs(Math.sin(t/76)))
   else if(p<.48)rays(18,-9,p*2)
  }else if(p>=0&&p<1){
   switch(id){
    case 'boar':case 'landlord':case 'keith':
     arc(p,a);burst(prop,p,0,-7,4);break
    case 'biggaz':burst('notice',p,4,-24,3);break
    case 'snaps':arc(p,blue);burst('bubble',p,0,-32,4);break
    case 'dave':burst('glass',p,4,-35,3);break
    case 'gerald':rays(20,-32,p);stamp('star',-13,-47-p*6);break
    case 'stamp':burst('seal',p,17,-13,3);break
   }
  }
 }
 c.restore()
}
const shots=new WeakMap()
return {aim,elapsed,pose,draw,react,whistle,flight,fly:(b,f)=>shots.set(b,f),land:b=>shots.delete(b),air(c,b,quiet){if(!quiet&&shots.has(b))flight(c,shots.get(b))}}
})()
