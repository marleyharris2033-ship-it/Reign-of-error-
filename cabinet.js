/* The Elite Collection: Marley's Elite-Cabinet kit (2026-12-24), opened from Records and by a first elite win.
   The kit's drawing, positions, words and reveal timing; its demo buttons are gone, and the kit's bitmap letters are the game's own
   Press Start 2P. Nothing here changes a save: the item and the species are already yours by the time the lid opens.
   window.eliteCabinet({items, reveal, done, fit}): items = the first slots, in order; reveal = the slot to play, or -1. */
(()=>{
const SLOTS=21,W=320,H=584,END=3300
const plum='#140e22',steel='#59405d',gold='#ffc354',mint='#76edc3',cream='#fff2cf',pale='#ccbad9'
const art={}
function load(items){const want=(k,src)=>{if(!art[k]){art[k]=new Image();art[k].src=src}}
 for(const k of ['shut','ajar','open'])want(k,'art/cabinet/'+k+'.png')
 items.forEach(d=>want(d.art,'art/victory/'+d.art+'.png'))}
window.eliteCabinet=function({items,reveal=-1,done,fit}){
 load(items)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,after=reveal>=0
 const dlg=document.createElement('dialog');dlg.id='cabinet';dlg.setAttribute('aria-label','Elite Collection')
 dlg.style.cssText='background:#0e0a18;border:0;padding:0;margin:auto;width:100vw;height:100dvh;max-width:100%;max-height:100%;overflow:hidden'
 dlg.innerHTML=`<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%"><canvas role="img" style="display:block;touch-action:manipulation;cursor:pointer;width:min(100vw,calc(100dvh*${W}/${H}),${Wide.tab?'100vw':'520px'});aspect-ratio:${W}/${H}"></canvas></div><div class="sr"><button type="button" class="cab-main"></button><button type="button" class="cab-back">Back</button></div>`
 document.body.append(dlg);dlg.showModal()
 const cv=dlg.querySelector('canvas'),g=cv.getContext('2d')
 Wide.spread(cv,{w:W,h:H,cut:()=>start===null?[[0,213],[213,H]]:null})   // sideways; the lid opening is one picture and stays whole
 let slot=Math.max(0,reveal),start=after?performance.now():null,hits=[],raf=0,over=false,dirty=true,k=1
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;const a=Math.round(x*k),b=Math.round(y*k);g.fillRect(a,b,Math.round((x+w)*k)-a,Math.round((y+h)*k)-b)}
 const box=(x,y,w,h,c,b=steel)=>{rect(x,y,w,h,plum);rect(x+1,y+1,w-2,h-2,b);rect(x+3,y+3,w-6,h-6,c);rect(x+3,y+h-5,w-6,2,'#120b2044')}
 /* one line, centred on x, shrunk only if it would leave the frame */
 const txt=(s,y,c=cream,x=160,z=1,max=286)=>{s=String(s);const size=Math.min(8*z,max/s.length);g.fillStyle=c;g.font=size*k+"px 'Press Start 2P',monospace";g.textAlign='center';g.textBaseline='top';g.fillText(s,Math.round(x*k),Math.round((y+(8*z-size)/2)*k))}
 const para=(s,y,c,n=33)=>{let l='';for(const a of s.split(' ')){if(l.length+a.length>=n){txt(l,y,c);l='';y+=13}l+=(l?' ':'')+a}txt(l,y,c)}
 const key=(x,y,w,l,fn,c=gold)=>{box(x,y,w,36,c,cream);txt(l,y+14,plum,x+w/2,1,w-12);hits.push([x,y,w,36,fn])}
 const img=(i,x,y,w)=>{const m=art[i];if(!m.complete){dirty=true;return}if(m.naturalWidth)g.drawImage(m,Math.round((x-w/2)*k),Math.round((y-w/2)*k),Math.round(w*k),Math.round(w*k))}
 const crown=(x,y)=>{for(let j=-2;j<=2;j++)rect(x+3*j,y+Math.abs(j)%2*3,3,7-Math.abs(j)%2*3,gold);rect(x-6,y+8,15,2,gold)}
 const pickSlot=i=>{slot=i;dirty=true},replay=()=>{start=performance.now();dirty=true}
 function close(){if(over)return;over=true;cancelAnimationFrame(raf);removeEventListener('resize',wake);dlg.close();dlg.remove();done()}
 const skip=()=>{start=performance.now()-END;dirty=true}
 function endReveal(){if(after){close();return}start=null;dirty=true}
 function shelf(){
  const d=items[slot],got=!!(d&&d.owned),n=items.filter(x=>x.owned).length
  rect(0,0,W,H,plum);box(3,3,314,578,'#30203c','#926381')
  for(const x of [10,306])for(const y of [10,568]){rect(x,y,5,5,pale);rect(x,y+2,5,1,plum)}
  txt('RECORDS   /   ELITE COLLECTION',17,cream)
  box(14,36,292,42,'#123535','#81617d');txt('HEIRLOOMS',49,gold,110,2);txt(String(n).padStart(2,'0')+' / '+SLOTS,52,mint,255)
  for(let i=0;i<SLOTS;i++){const x=14+i%7*42,y=85+Math.floor(i/7)*42,it=items[i],b=!!(it&&it.owned),on=i===slot
   box(x,y,40,40,on?'#714040':b?'#493144':'#21162f',on?cream:b?gold:it?'#bf8454':'#553851')
   if(it){g.globalAlpha=b?1:.31;img(it.art,x+20,y+21,32);g.globalAlpha=1;if(b)crown(x+18,y-2)}
   else{rect(x+15,y+11,10,11,steel);rect(x+17,y+13,6,9,plum);rect(x+12,y+18,16,12,steel);rect(x+19,y+21,2,6,plum)}
   hits.push([x,y,40,40,()=>pickSlot(i)])}
  box(14,217,292,266,'#1e142b','#916077')
  txt('STAGE '+String(slot+1).padStart(2,'0')+'   /   '+(d?d.region.toUpperCase():'UNREVEALED'),230,mint)
  if(d){
   box(108,248,104,100,'#183734',got?gold:steel);g.globalAlpha=got?1:.45;img(d.art,160,300,90);g.globalAlpha=1;if(got)crown(159,244)
   txt(got?'OWNED':'NOT WON',293,got?gold:pale,61);txt(d.land,293,pale,257)
   txt(d.n,358,cream);txt(d.ab.toUpperCase(),379,gold);para(d.d,396,cream);para('"'+d.say+'"',442,pale)
   txt('ELITE   /   '+d.elite,494,mint);txt(got?d.at:'BEAT THEM AT STOP 7',562,pale)
  }else{txt('?',285,gold,160,4);txt('LOCKED',348,cream);para('Somewhere you have not been yet, somebody is still wearing it.',385,pale)}
  if(got)key(14,515,184,'REPLAY REVEAL',replay)
  key(got?200:14,515,got?106:292,'BACK',close,mint)
 }
 function show(t){
  const d=items[slot],dt=still?END:t-start
  rect(0,0,W,H,'#10091bee');box(12,44,296,496,'#24172e',gold)
  txt(after?'FIRST VICTORY':'REPLAY',67,mint);txt(d.elite.toUpperCase(),96,cream,160,2,270)
  const jump=Math.min(1,Math.max(0,(dt-950)/380))
  if(jump>0)for(let j=0;j<16;j++){const a=j*Math.PI/8,r=56+(j%4)*8;rect(159+Math.cos(a)*r,179+Math.sin(a)*r,3,3,j%2?gold:mint)}
  img(dt<740?'shut':dt<960?'ajar':'open',160+(dt>400&&dt<920?Math.round(Math.sin(dt*.06)*4):0),270-Math.max(0,96-dt*.32),120)
  if(jump)img(d.art,160,256-78*jump,Math.round(88*jump))
  if(dt>1300){txt(d.n,338,cream);txt(d.ab.toUpperCase(),359,gold);para(d.d,379,cream)}
  if(dt>2000){box(39,429,242,33,'#163a35',mint);txt('PERMANENTLY UNLOCKED',442,mint)}
  if(dt>2650){txt('STRAY TRAP',480,pale);txt(d.species.toUpperCase(),500,cream,160,2,270)}
  hits=[];const ready=dt>=2700
  key(64,545,192,!ready?'SKIP':after?'CARRY ON':'BACK TO RECORDS',ready?endReveal:skip)
  if(!still&&dt<END)dirty=true
 }
 function paint(t){
  if(over)return
  if(!dlg.isConnected){over=true;return}
  if(dirty){dirty=false;k=fit(cv,W,H);g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;hits=[];shelf();if(start!==null)show(t)
   const m=dlg.querySelector('.cab-main');m.textContent=start!==null?(t-start>=2700||still?'Carry on':'Skip'):'Replay reveal';m.hidden=start===null&&!(items[slot]&&items[slot].owned)}
  raf=requestAnimationFrame(paint)}
 const wake=()=>{dirty=true};addEventListener('resize',wake)
 cv.onclick=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height,h=hits.findLast(([a,b,w,q])=>x>=a&&y>=b&&x<a+w&&y<b+q);if(h)h[4]()}
 dlg.querySelector('.cab-main').onclick=()=>{if(start===null)replay();else if(still||performance.now()-start>=2700)endReveal();else skip()}
 dlg.querySelector('.cab-back').onclick=()=>{if(start!==null)endReveal();else close()}
 dlg.oncancel=e=>{e.preventDefault();if(start!==null)endReveal();else close()}
 ;(document.fonts&&document.fonts.load?document.fonts.load('8px "Press Start 2P"'):Promise.resolve()).finally(()=>{dirty=true;if(after)start=performance.now();raf=requestAnimationFrame(paint)})
}
})()
