/* iPads and sideways screens (Marley 2026-12-24: "The game needs optimising for iPads aswell and horizontal views in general").
   Three classes on <html>, kept up to date as the device turns; the layouts themselves are in wide.css:
     wide  = clearly wider than tall (a phone or tablet on its side, a computer)
     roomy = wide, or a tablet held upright: the garden and the fights fill the whole screen
     tab   = a tablet or bigger: small-print screens are scaled up
   An upright phone has none of them and looks exactly as it did.

   Wide.spread(canvas,{w,h,cut}) opens an upright picture like a book. The screen's own canvas goes on drawing and listening as
   before, but out of sight; its top half is shown on the left and its bottom half on the right, and taps are passed back to
   the matching spot. w and h are the picture's size in its own units; cut() gives the pieces as [from,to] rows, or null for whole. */
(()=>{
const root=document.documentElement,WIDE=matchMedia('(min-aspect-ratio:23/20)')
const Wide=window.Wide={
 get on(){return WIDE.matches},
 get tab(){return Math.min(innerWidth,innerHeight)>=700},
 get roomy(){return Wide.on||Wide.tab},
 /* the size, in CSS pixels, of one art pixel of the garden's top bar and dock when roomy (the dock is 444 of them wide) */
 get dock(){return Math.min(innerWidth/460,Math.max(1.15,Math.min(1.8,Math.min(innerWidth,innerHeight)/490)))},
 /* the widest an upright screen may be: phones keep the old limits, tablets are only held back by their height */
 cap:n=>Wide.roomy?innerWidth:n
}
function mark(){for(const k of ['wide','tab','roomy'])root.classList.toggle(k,Wide[k==='wide'?'on':k]);root.style.setProperty('--d',Wide.dock+'px')}
mark();addEventListener('resize',mark)

Wide.spread=function(cv,o){
 const box=document.createElement('div');box.className='spread';box.hidden=true;cv.after(box)
 const val=v=>typeof v==='function'?v():v
 let panes=[],key='',skip=false
 function pane(i){
  const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');box.append(c)
  const p={c,g:c.getContext('2d'),a:0,b:1}
  for(const type of ['pointerdown','pointermove','pointerup','pointercancel','click'])c.addEventListener(type,e=>{
   const r=c.getBoundingClientRect(),t=cv.getBoundingClientRect(),h=val(o.h)
   const x=t.left+(e.clientX-r.left)/r.width*t.width,y=t.top+(p.a+(e.clientY-r.top)/r.height*(p.b-p.a))/h*t.height
   const init={clientX:x,clientY:y,bubbles:false,cancelable:true}
   cv.dispatchEvent(type==='click'?new MouseEvent(type,init):new PointerEvent(type,{...init,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary}))
  })
  return panes[i]=p
 }
 function fit(){
  const h=val(o.h),cuts=o.cut()||[[0,h]],n=cuts.length,W=box.clientWidth,H=box.clientHeight
  const now=[W,H,h,cuts].join();if(now===key)return;key=now
  const s=Math.min(W/(o.w*n+(n-1)*6),H/Math.max(o.tall&&n>1?o.tall:0,...cuts.map(([a,b])=>b-a)))
  cv.style.setProperty('--sw',o.w*s+'px');cv.style.setProperty('--sh',h*s+'px');box.style.gap=6*s+'px'
  cuts.forEach(([a,b],i)=>{const p=panes[i]||pane(i);p.a=a;p.b=b;p.c.hidden=false;p.c.style.width=o.w*s+'px';p.c.style.height=(b-a)*s+'px'})
  panes.slice(n).forEach(p=>p.c.hidden=true)
 }
 function copy(){
  const h=val(o.h)
  for(const p of panes){if(p.c.hidden)continue
   const y=Math.round(p.a/h*cv.height),t=Math.round(p.b/h*cv.height)-y
   if(p.c.width!==cv.width||p.c.height!==t){p.c.width=cv.width;p.c.height=t}
   p.g.clearRect(0,0,p.c.width,t);p.g.drawImage(cv,0,y,cv.width,t,0,0,cv.width,t)}
 }
 function frame(){
  if(!cv.isConnected){box.remove();return}
  requestAnimationFrame(frame)
  const on=Wide.on;if(box.hidden===on){box.hidden=!on;cv.classList.toggle('spreadsrc',on);key=''}
  if(!on||(skip=!skip)||document.hidden)return
  fit();copy()
 }
 frame()
 /* where a box of the picture, in its own units, is on the screen: on the pane that holds its middle (the tutorial's frames) */
 cv._pane=(x,y,w,h)=>{const m=y+h/2,p=panes.find(q=>!q.c.hidden&&m>=q.a&&m<q.b);if(!p)return null;const r=p.c.getBoundingClientRect(),k=r.width/o.w,t=Math.max(y,p.a),b=Math.min(y+h,p.b);return{left:r.left+x*k,top:r.top+(t-p.a)*k,width:w*k,height:(b-t)*k}}
 cv._pane.w=o.w
 return box
}
})()
