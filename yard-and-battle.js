// Short-lived garden scenes and combat poses. No simulation RNG or saved state.
window.ReignLife=(()=>{
 const {sin,cos,round,floor,abs,PI}=Math,ink='#301832',gold='#ffb632',cream='#fff3d8',mint='#65dfca'
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(round(x),round(y),w,h)}
 function star(g,x,y,r,c){rect(g,x-r,y,2*r+1,1,c);rect(g,x,y-r,1,2*r+1,c);rect(g,x,y,1,1,cream)}
 const habits={cat:'chase',rat:'dig',pigeon:'peck',dog:'scratch',redsquirrel:'nibble',fenraftspider:'feel',lynx:'stare',molerat:'dig',shoebill:'gape',okapi:'graze'}
 function garden(actors,iso,N,day,species,blocked){
  let next=0,beat=0,social=null,weather=0,clock=0,prev=0
  const free=(o,t)=>!o.retired&&!o.inside&&!o.bed&&!o.held&&!o.inK&&!o.pose&&o.wait>0&&t-o.react>1200
  function step(t,enabled){
   clock+=prev?Math.min(100,t-prev):0;prev=t
   weather=enabled?(clock+day*19000)%128000:0
   if(social&&(!enabled||social.some(o=>!free(o,t)||t>=o.scene.end)))social=null
   if(!enabled||t<next||social)return
   next=t+3100;beat++
   const pool=actors.filter(o=>free(o,t))
   if(!pool.length)return
   let a=pool[beat%pool.length],b
   for(const other of pool){
    if(a===other)continue
    const [x,y]=iso(a.x,a.y),[u,v]=iso(other.x,other.y)
    if(abs(x-u)>28&&abs(x-u)<84&&abs(y-v)<34){b=other;break}
   }
   const scrap=b&&beat%3===0
   social=b?[a,b]:[a]
   social.forEach((o,i)=>{
    const sp=species(o.a),kind=b?(scrap?'spar':sp==='dog'?'sniff':i?'tilt':'bow'):o.visiting?'sniff':habits[sp]||'alert'
    const duration=scrap?1250:1700
    o.scene={kind,start:t,end:t+duration,i,sp}
    o.wait=Math.max(o.wait,duration+120)
    if(b)o.flip=iso(o.x,o.y)[0]>iso((i?a:b).x,(i?a:b).y)[0]
   })
  }
  function play(o,t){
   if(!social||!social.includes(o))return null
   const {start,end,kind,i}=o.scene,m=t-start,p=m/(end-start)
   if(kind==='spar'){
    const k=Math.max(0,sin(p*PI*4-i*PI))
    return {clip:2,ct:(m+i*310)%620,z:5*k,dx:(o.flip?-1:1)*9*k}
   }
   const spin=kind==='chase',angle=p*PI*4
   return {clip:0,action:kind,phase:p,elapsed:m,dx:spin?sin(angle)*9:0,z:spin?4*abs(sin(angle)):0,reverse:spin&&cos(angle)<0}
  }
  function extra(g,o,t,x,y){
   if(!social||!social.includes(o))return
   const {kind,sp,start}=o.scene,m=t-start,dir=o.flip?-1:1
   if(kind==='spar'){if(m%310<165)star(g,x+dir*19,y-31,5,m%620<310?gold:cream)}
   else if(sp==='rat'||sp==='molerat'){
    for(let j=0;j<4;j++){const a=(m+j*110)%440/440;rect(g,x+dir*(17-23*a),y-4-12*sin(a*PI),4,3,['#784344',cream,'#b57d49','#624159'][j])}
   }else if(o.visiting)star(g,x+dir*17,y-53,3,gold)
  }
  function ground(g){
   if(weather<18000||weather>50500)return
   const s=Math.min(1,(weather-18000)/3200,(50500-weather)/8500)
   for(let j=0;j<13;j++){
    let a=2+j*11%(N-3),b=2+j*7%(N-3)
    if(blocked(a,b))continue
    const [x,y]=iso(a,b)
    for(let k=-4;k<5;k++){const w=round((16-abs(k)*2)*s);if(w)rect(g,x-w,y+k,w*2,1,k===4?'#305568':'#598d97')}
    if(s>.55){rect(g,x-7,y-2,7,1,'#a4dbd9');rect(g,x+3,y+1,6,1,'#85c7cc')}
    if(weather<42000){const n=floor((weather+173*j)%820/140);if(n)for(const v of [-1,1])rect(g,x+v*n,y,2,1,cream)}
   }
  }
  function air(g,x,y,w,h){
   if(weather>=16000&&weather<42000){
    const p=Math.min(1,(weather-16000)/2400,(42000-weather)/2400)
    g.save();g.globalAlpha=p*.12;rect(g,x,y,Math.ceil(w),Math.ceil(h),'#243361');g.globalAlpha=.58
    for(let j=0;j<Math.min(165,w*h/3500)*p;j++){
     const q=(j*.618+clock/1400)%1,u=x+((j*.431+1-q*.15)%1)*w,v=y+q*h
     rect(g,u,v,1,4,'#b1deef');rect(g,u-1,v+4,1,3,'#b1deef')
    }g.restore()
   }else if(weather>67000&&weather<96000){
    for(let j=0;j<16;j++){
     const q=(clock/8700+j*.19)%1,u=x+q*w,v=y+h*((q*.44+j*.62)%1)+sin(j+q*22)*13
     rect(g,u,v,6,3,ink);rect(g,u+1,v-1,4,3,j%2?gold:'#d66a38');rect(g,u+5,v-2,2,2,'#825342')
    }
   }
  }
  function fence(g,now){
   const [x,y]=iso(N-6,0)
   // Clothesline outside the buildable edge.
   for(let i=0;i<=94;i++){
    const h=y-84+floor(i/2)+round(6*sin(i*PI/94))
    if(i===0||i===94){rect(g,x+i-2,h-5,6,56,ink);rect(g,x+i,h-4,2,51,'#b87c54')}
    rect(g,x+i,h,2,2,ink)
    const j=floor(i/23),k=i%23
    if(k<5||k>18||j>3)continue
    const sock=j%2,swing=round(4*sin(now/540+j)),len=sock?20:16
    if(sock&&k>11)continue
    for(let v=1;v<=len;v++){
     const u=x+i+swing*v/len
     rect(g,u,h+v,2,1,k===5||k===(sock?11:18)||v===len?ink:v<4?'#f7b249':j===0?'#eb6583':j===2?mint:cream)
    }
    if(k===7)rect(g,x+i,h-3,2,6,'#e3a652')
   }
   if(weather<100000||weather>106000)return
   const [u,v]=iso(0,N-8),a=v-53+round(22*Math.max(0,1-Math.min(weather-100000,106000-weather)/820))
   // Nosy neighbour cat
   rect(g,u-13,a-8,26,19,ink);rect(g,u-12,a-14,7,7,ink);rect(g,u+5,a-14,7,7,ink)
   for(const s of [-1,1]){rect(g,u+s*6-4,a-3,8,5,gold);rect(g,u+s*6-1+sin(now/300)*2,a-3,2,5,ink)}
   rect(g,u-2,a+3,4,2,'#e86a80')
  }
  return {step,play,extra,ground,air,fence}
 }
 const scenes={
 landlord:['Deposit','End on the gold tile to reclaim £8.',"He’s charged us for the carpet. It’s fucking grass."],
 keith:['Loose wheel','End here to cut Keith’s next hit by 2.',"Take the wheel off. Let’s see him parallel park that."],
 baron:['Grave salt','End here to stop the next resurrection.',"He’s got a receipt for every corpse. I’ve checked."],
 brenda:['Fire bucket','End here to put out your squad and nearby fires.',"That’s not last orders. That’s an insurance claim."],
 snaps:['Lifeline','End here to free a held animal or block the next dunk.',"I’ve seen the collection plate. He can afford a lifeguard."],
 gerald:['Royal pardon','End here to cancel the next broken decree.',"I’ve forged his signature. It’s a paw."],
 }
 function place(b,k,ok){
  if(!b.F?.boss||b.mock||!scenes[k])return
  const party=b.units.filter(o=>o.a&&o.side==='p'),boss=b.units.find(o=>o.sp===k&&o.side!=='p')
  if(!boss||!party.length)return
  const dist=(x,y,o)=>abs(x-o.x)+abs(y-o.y)
  let best=Infinity
  const queue=party.map(o=>[o.x,o.y,0]),seen=new Set()
  for(let i=0;i<queue.length;i++){
   const [x,y,n]=queue[i],key=x+','+y
   if(seen.has(key))continue
   seen.add(key)
   if(n>0&&!ok(x,y))continue
   if(n>=2&&dist(x,y,boss)>1&&!b.units.some(o=>o.x===x&&o.y===y)){
    const cost=abs(n-4)*4+dist(x,y,boss)
    if(cost<best){best=cost;b.chance={x,y,k,spent:false,armed:false}}
   }
   if(n<7)queue.push([x+1,y,n+1],[x-1,y,n+1],[x,y-1,n+1],[x,y+1,n+1])
  }
 }
 function mark(g,b,size,t){
  const q=b.chance;if(!q||q.spent)return
  const x=q.x*size,y=q.y*size
  g.save();g.fillStyle="rgba(255,172,28,.55)";g.fillRect(x+2,y+2,size-4,size-4);g.lineWidth=4;g.strokeStyle=gold;g.strokeRect(x+3,y+3,size-6,size-6)
  rect(g,x+size/2-12,y+size/2-12,24,24,ink)
  star(g,x+size/2,y+size/2,9, gold);rect(g,x+size/2-2,y+size/2-2,5,5,cream);star(g,x+size/2,y+size/2,t?7+round(sin(t/210)):7,gold);g.restore()
 }
 const bursts=new WeakMap()
 function impact(u,t,kind,dir){bursts.set(u,{t,kind,dir})}
 function motion(g,u,t,size,speed){
  const h=bursts.get(u)
  if(u.clip===2&&u.aim){
   const a=(t-u.clipT)/speed
   if(a>=145&&a<=350)g.translate(0,-round(size*.16*sin((a-145)*PI/205)))
  }
  if(!h)return
  const p=(t-h.t)/(speed*(h.kind==='finish'?460:300))
  if(p<0||p>=1){bursts.delete(u);return}
  const z=sin(p*PI)
  if(h.kind==='miss'){g.translate(0,-round(z*size*.12));g.rotate(-.14*z);return}
  if(h.kind==='recoil'){g.translate(-round(z*size*.09),0);return}
  if(h.kind==='finish'){g.translate(round(z*size*.23*h.dir*u.face),-round(z*size*.22));g.rotate(z*.33*h.dir*u.face)}
  if(h.kind==='crit'||h.kind==='finish')for(let j=0;j<8;j++){
   const a=j*PI/4+p*.35,r=size*(.34+p*.65)
   star(g,cos(a)*r,sin(a)*r-size*.62,1+round(z*3),j%2?cream:gold)
  }
 }
 return {garden,place,scenes,mark,motion,impact}
})()
