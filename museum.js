/* The Baron's museum: Marley's Barons-Museum kit (2026-12-24). The kit's drawing, positions and plaques; its bitmap letters are the
   game's own Press Start 2P and its sample-save buttons are gone. Two rooms: gold busts of the bosses, and plinths for the animals
   the player chooses to immortalise. Nothing here changes a save.
   window.baronMuseum(canvas,{trophies,animals,max,fit,back,choose,start}):
     trophies = [{n, place, wins, need, known, lines}], animals = [{name, type, age, runs, kos, cause, day, star, look}]
     choose = called from an empty plinth, or null when nobody can be picked; start = the plinth to open on. Returns a stop function. */
(()=>{
const W=360,H=656,CUT=453
const ink='#120e21',gold='#ffb632',paper='#fff3d8',teal='#46c7ac',dim='#c2bbe2',rim='#784344'
const X=[68,180,292]
const A={},load=()=>{for(const k of ['hall','chapel','gold0','gold1','gold2','gold3','gold4','gold5','curator'])if(!A[k]){A[k]=new Image();A[k].src='art/museum/v2/'+k+'.png'}}
window.baronMuseum=function(cv,{trophies,animals,max,fit,back,choose,start=-1}){
 load()
 const c=cv.getContext('2d'),still=(window.AfricaLowMotion===true||matchMedia('(prefers-reduced-motion: reduce)').matches),pages=Math.ceil(max/3)
 const won=trophies.map(t=>t.wins>=t.need)
 let mem=start>=0,j=Math.max(0,won.lastIndexOf(true)),m=Math.max(0,start),help=false,k=1,t=0,raf=0,last=-100,dirty=true,off=false,down=null
 const at=v=>Math.round(v*k)
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;const a=at(x),b=at(y);c.fillRect(a,b,at(x+w)-a,at(y+h)-b)}
 const pic=(im,x,y,w,h)=>{if(im&&im.complete&&im.naturalWidth)c.drawImage(im,at(x),at(y),at(w),at(h))}
 function panel(x,y,w,h,fill='#2a1838',border='#987289'){
  for(const f of [ink,border,fill]){rect(x+5,y,w-10,h,f);rect(x+2,y+2,w-4,h-4,f);rect(x,y+5,w,h-10,f);x+=2;y+=2;w-=4;h-=4}}
 /* one line centred on x, shrunk only if it would leave its box */
 function label(s,x,y,z=1,f=paper,room=340){
  s=String(s);const size=Math.min(8*z,room/s.length);c.fillStyle=f;c.font=size*k+"px 'Press Start 2P',monospace";c.textAlign='center';c.textBaseline='top'
  c.fillText(s,at(x),at(y+(8*z-size)/2))}
 function arrow(x,y,d){for(let i=0;i<6;i++)rect(x+d*(i-3)*2,y-10+i*2,3,22-i*4,gold)}
 function star(x,y,f){rect(x-5,y-1,11,3,f);rect(x-1,y-5,3,11,f);rect(x-3,y-3,7,7,f);rect(x-1,y-1,3,3,paper)}
 function rule(y){rect(24,y,312,1,rim);rect(24,y+1,312,1,ink);rect(167,y-2,26,6,'#2a1838');star(180,y,gold)}
 const key=()=>mem&&!animals[m]&&choose
 function room(){
  rect(0,0,W,H,ink);rect(0,0,W,48,'#301832')
  arrow(18,23,-1);label('BACK',48,20);label('MUSEUM',180,16,2,gold)
  panel(316,5,38,37,'#493055',rim);label('?',335,17,1.5)
  for(let i=0;i<2;i++){const on=i===+mem,x=i*176+5
   panel(x,49,174,42,on?(i?'#173d33':'#6e203e'):'#2a1838',on?(i?teal:gold):'#53435d')
   label(i?'MEMORIALS':'TROPHIES',x+60,67,1,on?paper:dim)
   label(i?animals.length+'/'+max:won.filter(Boolean).length+'/'+won.length,x+140,67,1,on?(i?teal:gold):dim)}
  pic(mem?A.chapel:A.hall,0,92,360,360);rect(0,91,360,2,gold)
  if(!still){for(let i=0;i<22;i++){c.globalAlpha=.38+.3*Math.sin(i+t/420);rect((i*91+Math.floor(4*Math.sin(i+t/1100))+360)%360,120+Math.floor((i*53+220-t/110%220)%220),1,1,paper)}c.globalAlpha=1}
  const sel=mem?m:j,page=Math.floor(sel/3)
  for(let i=0;i<3;i++){
   const x=X[i],id=page*3+i,a=animals[id],T=trophies[id],on=id===sel
   if(!mem&&!T)continue
   if(mem&&a){const L=a.look(),u=L&&L.m
    if(L&&L.img&&L.img.width){const z=Math.min(94/u.w,96/u.h);c.drawImage(L.img,0,0,u.w,u.h,at(x-u.cx*z),at(301-u.gy*z),at(u.w*z),at(u.h*z))}
    else label('?',x,251,2)
   }else if(mem){ // a lit candle on an empty plinth
    rect(x-9,297,18,4,rim);rect(x-6,277,12,20,'#dcb39d');rect(x-6,277,8,19,paper);rect(x-1,273,2,6,ink)
    rect(x-3,266,6,8,gold);rect(x-1,262+(still?0:Math.round(Math.sin(t/210))),3,10,paper)
   }else if(won[id]){const im=A['gold'+id],h=[81,84,91,88,86,91][id],w=im.naturalWidth?h*im.naturalWidth/im.naturalHeight:0
    pic(im,x-w/2,301-h,w,h);if(!still&&(t/1000+i)%3<.48)star(x-12,318-h,paper)
   }else{ // wins so far, with a pip for each one needed
    rect(x-6,226,12,11,dim);rect(x-3,229,6,8,ink);rect(x-9,233,18,13,dim);rect(x-1,237,3,6,ink)
    label(T.wins+'/'+T.need,x,258,2,T.wins?gold:dim)
    for(let n=0;n<T.need;n++){const px=x-T.need*6+n*12;rect(px,284,10,10,ink);rect(px+1,285,8,8,n<T.wins?gold:'#53435d');if(n<T.wins)rect(px+2,286,3,2,paper)}}
   label(String(id+1).padStart(2,'0'),x,326,1,'#301832')
   if(on){const y=193+(still?0:Math.round(2*Math.sin(t/280)));for(let r=0;r<5;r++)rect(x-9+r*2,y+r*2,18-r*4,2,mem?teal:gold)}
   const s=mem?(a?RosterLabel(a,11,animals):'Vacant'):T.known?T.short:'Locked'
   panel(x-50,378,100,29,on?(mem?'#173d33':'#6e203e'):ink,on?(mem?teal:gold):rim)
   label(s.length>11?s.slice(0,10)+'.':s,x,389,1,on?paper:dim)}
  panel(21,411,318,40,ink,rim);arrow(46,430,-1);arrow(314,430,1)
  label(mem?'GALLERY  '+(page+1)+' / '+pages:(page===0?'EUROPE  ':'AFRICA  ')+(j+1)+' / '+won.length,180,427,1,mem?teal:gold)
  plaque()
  if(help)about()}
 function plaque(){
  panel(6,455,348,195,'#2a1838',gold)
  for(const x of [18,342])for(const y of [467,637])rect(x-2,y-2,5,5,gold)
  const a=animals[m],T=trophies[j]
  if(mem&&a){
   label(a.name,180,474,1.5,gold,305);label(a.type,180,499,1,paper,307);rule(522)
   ;[a.age,a.runs,a.kos].forEach((v,i)=>{const x=75+105*i;label(v,x,540,2,[teal,gold,'#ff999c'][i],84);label([a.age===1?'DAY OLD':'DAYS OLD',a.runs===1?'RUN':'RUNS',a.kos===1?'KILL':'KILLS'][i],x,565,1,dim)})
   rule(589);label(a.cause,180,604,1,paper,310);label('Mounted day '+a.day+'  /  '+a.star+' star'+(a.star===1?'':'s'),180,623,1,dim,310);return}
  const left=mem?0:T.need-T.wins,got=!mem&&won[j]
  label(mem?'An empty plinth':T.known?T.n:'Locked trophy',180,474,1.5,gold)
  const up=key()?16:0
  label(mem?'Rest Home or old age':T.place,180,up?494:498,1,teal);rule(up?510:519)
  pic(A.curator,16,548-up,74,74);label('THE BARON',217,539-up+2*!!up,1,gold)
  const say=mem?(up?['Pick someone worth it.','They come down here','for good.']:['Nobody in the Rest Home','to mount. Come back when','somebody has retired.'])
   :got?T.lines:['Beat the boss '+T.need+' times to','earn this trophy.',T.wins?left+' more to go.':'']
  say.forEach((s,i)=>label(s,217,560-up+(up?15:17)*i,1,paper,250))
  if(up){panel(20,602,320,38,'#a62a4f','#ff999c');label('CHOOSE FROM THE REST HOME',180,617,1,paper,290)}}
 function about(){
  c.globalAlpha=.8;rect(0,0,W,H,ink);c.globalAlpha=1;panel(10,64,340,380,'#2a1838',gold)
  label('THE CURATOR',180,88,1.5,gold);pic(A.curator,137,110,86,86)
  ;['Beat a boss '+trophies[0].need+' times to earn','its gold trophy.','','Memorials are for animals you','want to keep for good: anyone in','the Rest Home, or anyone who','dies of old age.','','Mounted animals never come back.','With all '+max+' plinths taken, one','has to come down first.'].forEach((s,i)=>label(s,180,208+i*17))
  label('CLOSE',180,412,1,gold)}
 function step(d){if(mem)m=(m+3*d+pages*3)%(pages*3);else j=(j+d+won.length)%won.length}
 function tap(x,y,dx){
  dirty=true
  if(help){help=false;return}
  if(Math.abs(dx)>35&&y>92&&y<CUT){step(dx<0?1:-1);return}
  if(y<48){if(x<90)back();else if(x>306)help=true}
  else if(y<92)mem=x>180
  else if(y>166&&y<409){const i=x<124?0:x<236?1:2;if(mem)m=m-m%3+i;else if(trophies[j-j%3+i])j=j-j%3+i}
  else if(y>=409&&y<CUT){if(x<90||x>270)step(x<180?-1:1)}
  else if(y>=598&&key())choose()}
 cv.onpointerdown=e=>{down=e.clientX;if(e.isTrusted)cv.setPointerCapture(e.pointerId)}   // taps passed on by the sideways view belong to its own canvas
 cv.onpointerup=e=>{if(down===null)return;const r=cv.getBoundingClientRect(),dx=e.clientX-down;down=null;tap((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height,dx)}
 cv.onpointercancel=()=>down=null
 cv.onkeydown=e=>{const f={ArrowLeft:()=>step(-1),ArrowRight:()=>step(1),Escape:back}[e.key];if(f){e.preventDefault();f();dirty=true}}
 Wide.spread(cv,{w:W,h:H,cut:()=>[[0,CUT],[CUT,H]]})
 function paint(now){
  if(off||!cv.isConnected)return
  raf=requestAnimationFrame(paint)
  if(!dirty&&now-last<65)return
  last=now;t=now;dirty=false;k=fit(cv,W,H);c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;room()}
 raf=requestAnimationFrame(paint)
 return()=>{off=true;cancelAnimationFrame(raf)}}
})()
