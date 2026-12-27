(function(){
const P=['#120e21','#20142d','#301832','#372943','#493055','#53435d','#736985','#987289','#969acc','#c2bbe2','#fff3d8','#784344','#af7557','#eeba62','#ffb632','#ffe593','#ee9b30','#a62a4f','#c45169','#ea5058','#ff999c','#46c7ac','#173d33','#9bd34e','#2b6b45','#5fd3e8','#1d2447','#2c4f7a','#c48ce0','#c8caeb','#bd5135','#4fa04a']
const names=['War Room','Gene Lab','Records','Recruit','Sid\'s','Sleep'],events=['war','lab','records','recruit','shed','sleep']
let g
function r(x,y,w,h,c){g.fillStyle=P[c];g.fillRect(Math.round(x),Math.round(y),w,h)}
function l(x,y,a,b,c,s=1){let n=Math.max(1,Math.abs(a-x),Math.abs(b-y));for(let i=0;i<=n;i++)r(x+(a-x)*i/n,y+(b-y)*i/n,s,s,c)}
function e(x,y,w,h,c){for(let i=-h;i<=h;i++){let u=Math.round(w*Math.sqrt(1-i*i/(h*h)));r(x-u,y+i,2*u+1,1,c)}}
function cut(x,y,w,h,b,c){for(let j=0;j<h;j++){let a=Math.max(0,b-j,b-h+1+j);r(x+a,y+j,w-2*a,1,c)}}
function plate(x,y,w,h,b,face=4,hi=7,lo=1){
 cut(x,y,w,h,b,0);cut(x+1,y+1,w-2,h-2,b-1,lo);cut(x+1,y+1,w-2,h-5,b-1,hi);cut(x+2,y+3,w-4,h-8,b-2,face)
 r(x+b,y+1,w-2*b,1,9);r(x+b,y+h-4,w-2*b,1,5)
}
function sparkle(x,y,c){r(x-2,y,5,1,c);r(x,y-2,1,5,c)}
function screw(x,y){e(x,y,4,4,0);e(x,y,3,3,11);e(x,y-1,2,2,13);l(x-1,y+1,x+1,y-1,11);r(x-1,y-2,1,1,10)}
function lamp(x,y,col,on){e(x,y,5,5,1);e(x,y,4,4,5);e(x,y,3,3,0);e(x,y,2,2,on?col:3);if(on){r(x-1,y-1,2,2,10);r(x-1,y+4,3,1,col)}}
function label(v,x,y,max,c=10,size=7){g.textAlign='center';g.textBaseline='middle';g.font=size+'px "Press Start 2P",monospace';g.fillStyle=P[0];g.fillText(v,x,y+1,max);g.fillStyle=P[c];g.fillText(v,x,y,max)}
function cog(x,y,f){
 for(let i=0;i<8;i++){let a=i*Math.PI/4+f;l(x+Math.cos(a)*5-1,y+Math.sin(a)*5-1,x+Math.cos(a)*8-1,y+Math.sin(a)*8-1,14,3)}
 e(x,y,7,7,16);e(x,y-1,6,6,14);e(x,y,4,4,11);e(x,y,3,3,0);r(x-4,y-5,4,1,15)
}
function top(ctx,t,data={}){
 g=ctx;g.clearRect(0,0,256,32);plate(2,1,252,31,6,3);screw(10,16)
 for(let x of [92,158,219]){r(x,8,2,15,0);r(x+2,8,1,15,6)}
 let f=Math.floor(t/125)%16
 if(data.night){e(28,15,7,7,16);e(27,14,6,6,13);e(26,13,5,5,15);e(31,12,6,6,6);if(f<9)sparkle(35,20,10);r(33,9,1,1,10)}
 else{for(let i=0;i<8;i++){let a=(i+f/16)*Math.PI/4;r(27+8*Math.sin(a),15+8*Math.cos(a),2,2,13)}
 e(28,16,5,5,16);e(28,15,5,4,14);r(26,12,4,1,15)}
 if(!data.blank)label('Day '+(data.day??1),64,16,47,10,8)
 for(let j=0;j<2;j++)for(let i=0;i<2+j*2;i++){let x=105+j*9,y=21-i*4;e(x,y,6,3,11);e(x,y-1,5,2,14);r(x-3,y-2,6,1,15);r(x-3,y,1,2,10)}
 if(f<3)sparkle(117,7+f,10)
 if(!data.blank)label('£'+(data.pounds??0),139,16,32,10,8)
 cut(169,6,13,20,2,0);r(170,7,11,18,27);r(170,8,1,15,25)
 for(let j=0;j<13;j++){let a=3*Math.sin((j+f)*Math.PI/4);r(175+a,9+j,2,1,25);r(175-a,9+j,2,1,10)}
 for(let y of [5,23]){r(169,y,13,3,11);r(169,y,13,2,14);r(170,y,9,1,15)}
 if(!data.blank)label(''+(data.gm??0),201,16,30,10,8);cog(236,15,data.pressed===6?.34:0)
}
function icon(i,f){
 if(i===0){
 for(let s of [-1,1]){
 g.save();g.scale(s,1)
 for(let [c,w] of [[0,6],[6,4],[9,3],[10,1]])l(-12,-12,6,6,c,w)
 l(-12,-12,-11,-11,10,2);l(6,6,12,12,0,4);l(7,7,12,12,11,2);l(2,10,10,2,0,4);l(3,11,11,3,14,2);r(12,12,3,3,14);g.restore()}
 if(f<5)sparkle(-10+2*f,-10+2*f,10);if(f==9)sparkle(10,-10,15)
 }else if(i===1){
 for(let j=-9;j<=13;j++){let w=j<0?4:Math.min(12,4+j);if(j>11)w-=j-11
 r(-w-1,j,w*2+3,1,0);r(-w,j,w*2+1,1,10);r(2-w,j,2*w-3,1,j>=11?31:j>1?23:5)}
 r(-6,-10,13,3,10);r(-4,-10,9,1,6)
 for(let j=0;j<3;j++){let n=(f+5*j)%16;e(-4+j*4+Math.sin(n*.6),7-n*1.5,n%3?1:2,n%3?1:2,n<5?15:23)}
 r(-8,7,2,3,10)
 }else if(i===2){
 cut(-14,-8,28,21,2,0);r(-13,-7,26,19,16);r(-12,-10,11,3,14)
 let y=-11-Math.round(3*Math.max(0,Math.sin(f*Math.PI/8)))
 r(-6,y-1,18,16,0);r(-5,y,16,16,10);for(let j=0;j<3;j++)r(-3,y+2+j*3,12,1,12)
 cut(-14,-2,30,16,2,0);cut(-13,-1,28,14,2,16);cut(-13,-1,28,12,2,14);r(-11,-1,24,2,15)
 }else if(i===3){
 for(let n of [14,13,12,8,7,4,3])e(0,0,n,n,({14:0,13:21,12:1,8:24,7:1,4:24,3:1})[n])
 r(-12,0,25,1,24);r(0,-12,1,25,24)
 for(let j=0;j<8;j++){let a=f*Math.PI/8-j*.13;l(0,0,11*Math.cos(a),11*Math.sin(a),j?24:21)}
 let a=f*Math.PI/8;l(0,0,12*Math.cos(a),12*Math.sin(a),21)
 e(7,-6,1,1,f<5||f>13?23:21);e(-7,4,1,1,f>=6&&f<12?23:21)
 }else if(i===4){
 // Sid's Garden Clearance: a crooked shed with a price tag swinging off it
 cut(-12,-3,24,17,1,0);r(-11,-2,22,15,12);for(let j=0;j<4;j++)r(-7+j*6,-2,1,15,11)
 for(let j=0;j<8;j++){r(-8-j,-11+j,17+2*j,1,0);if(j)r(-7-j,-11+j,15+2*j,1,j%3?18:19)}
 r(-5,2,10,11,0);r(-4,3,8,10,1);r(-3,5,2,2,14);r(2,5,2,2,14)
 let a=Math.round(1.5*Math.sin(f*Math.PI/8));l(9,-2,9+a,3,0);cut(5+a,3,10,9,2,0);cut(6+a,4,8,7,1,14);r(8+a,6,4,1,0);r(8+a,8,4,1,0)
 }else{
 e(-2,2,12,12,0);e(-2,2,11,11,16);e(-3,1,10,10,14);e(2,-3,10,10,1)
 sparkle(-10,-9,15);let y=-8-Math.floor(f/3);l(6,y,12,y,10);l(12,y,6,y+6,10);l(6,y+6,12,y+6,10)
 }}
function panel(ctx,t,open=true,pressed=-1,alert=true){
 g=ctx;let f=Math.floor(t/100)%16;g.clearRect(0,0,256,104)
 plate(0,6,256,98,9,3,6);cut(4,25,248,74,5,1)
 for(let x of [10,246])screw(x,17)
 for(let s of [-1,1]){g.save();g.translate(128,0);g.scale(s,1);cut(70,12,40,11,3,0)
 for(let j=0;j<2;j++){let x=74+j*12;l(x,13,x+6,19,11,3);l(x,13,x+6,19,30,1);r(x+6,19,8,2,12)}g.restore()}
 lamp(72,17,23,f%8<6);lamp(184,17,14,alert&&f%8<4)
 cut(99,0,58,22,5,0);cut(100,1,56,20,4,11);cut(101,1,54,17,4,13);r(105,1,46,1,15);cut(104,5,48,17,3,1)
 for(let j=0;j<2;j++){let y=8+6*j+(f<4?1:0);l(122,y+(open?0:4),127,y+(open?4:0),21,2);l(127,y+(open?4:0),132,y+(open?0:4),23,2)}
 for(let i=0;i<6;i++){
 let x=Math.round(27+i*40.4),down=i===pressed,y=29+(down?3:0)
 cut(x-20,27,40,47,6,0);plate(x-19,y,38,44-(down?3:0),5,down?22:i===0?17:3,down?21:i===0?20:8)
 cut(x-16,y+5,32,33,3,i===0?17:1)
 g.save();g.translate(x,y+20);icon(i,f);g.restore()
 let a=names[i].split(' ');a.forEach((v,j)=>label(v,x,81+j*9,37,down?23:10,5))
 }
 r(11,97,234,1,5)
}
// The dock on tablets and sideways screens: the same six keys in one slim row, each with its name on one line, and the fold-away key at the end.
const DOCK={w:444,h:62,key:i=>8+i*66,shut:36}
function dock(ctx,t,open=true,pressed=-1,folded=false){
 g=ctx;const f=Math.floor(t/100)%16,{w,h}=DOCK;g.clearRect(0,0,w,h)
 const arrows=(c,v,up)=>{for(let j=0;j<2;j++,v+=5){l(c-6,v+(up?4:0),c-1,v+(up?0:4),21,2);l(c-1,v+(up?0:4),c+4,v+(up?4:0),23,2)}}
 // folded away, only the key that brings it back is left
 if(folded){const x=386;cut(x,0,54,h,6,0);cut(x+1,1,52,h,5,11);cut(x+2,1,50,h,5,13);cut(x+5,4,44,h,3,pressed===7?22:1);arrows(x+27,9+(f<4?1:0),true);return}
 plate(0,2,w,h+4,7,3,6);cut(4,7,400,h,4,1)
 for(let i=0;i<6;i++){
 const x=Math.round(DOCK.key(i)),down=i===pressed,y=9+(down?2:0)
 cut(x-1,8,65,h-10,5,0);plate(x,y,63,h-13-(down?2:0),4,down?22:i===0?17:3,down?21:i===0?20:8)
 g.save();g.translate(x+31,y+16);if(i===3)g.scale(.9,.9);icon(i,f);g.restore()
 label(names[i],x+31,y+36,55,down?23:10)
 }
 const x=410,y=10,lit=pressed===7;cut(x-1,y-1,30,h-14,5,0);cut(x,y,28,h-16,4,11);cut(x+1,y,26,h-19,4,13);cut(x+3,y+3,22,h-25,3,lit?22:1)
 arrows(x+14,y+14+(f<4?1:0),!open)
}
// Experiment Archives shares the garden's hardware, palette and pixel grid.
const resources=document.createElement('canvas')
resources.width=256;resources.height=32
function archives(canvas,slots,cat,faceOf,t,loading,progress,elapsed){
 top(resources.getContext('2d'),t,{blank:true})
 g=canvas.getContext('2d');{const k=canvas.width/256;g.setTransform(k,0,0,k,0,0)}g.imageSmoothingEnabled=false
 const frame=Math.floor(t/125)
 function key(x,y,w,h,face,hi,shade){
  cut(x,y,w,h,5,0);cut(x+1,y+1,w-2,h-3,4,shade)
  cut(x+2,y+1,w-4,h-6,3,hi);cut(x+2,y+3,w-4,h-9,2,face)
  r(x+5,y+2,w-10,1,hi)
 }
 function paw(x,y,c){
  e(x,y+2,4,3,c)
  for(const a of [-5,-2,2,5])e(x+a,y+(Math.abs(a)>3?-1:-4),1,2,c)
 }
 function helix(x){
  for(let j=0;j<23;j++){
   const d=Math.round(5*Math.sin((j+frame)*Math.PI/11))
   if(j%4===1)r(x-Math.abs(d),j+20,2*Math.abs(d),1,27)
   r(x+d,19+j,2,2,21);r(x-d,19+j,2,2,25)
  }
 }
 r(0,0,256,500,0)
 plate(4,12,248,484,8,2)
 plate(1,2,254,58,8,3)
 screw(10,11);screw(246,11);screw(246,48)
 key(11,17,29,29,14,15,11)
 r(18,28,15,4,1)
 for(let j=0;j<7;j++)r(17+j,29-j,2,2+j*2,1)
 label('EXPERIMENT',137,20,141,10,14)
 label('ARCHIVES',137,39,141,14,16)
 helix(54);helix(222)
 for(const x of [45,210]){r(x-4,53,9,18,0);r(x-2,54,5,17,21);r(x-1,54,1,16,25)}
 cut(41,55,174,13,4,0);cut(43,57,170,9,3,22);r(46,58,164,6,21);r(46,59,164,2,29)
 for(let j=0;j<3;j++)r(47+(frame*3+j*51)%153,60,7,3,10)
 for(const x of [51,87,161,197]){plate(x,53,9,19,3,6);r(x+2,56,2,9,9)}
 slots.forEach((b,i)=>{
  const slide=Math.max(0,1-Math.max(0,elapsed-i*60)/240)
  g.save();g.translate(-Math.round(45*slide**3),70+126*i)
  plate(1,0,254,126,8,4);cut(6,5,244,115,5,3);cut(9,27,238,90,4,0);cut(10,29,236,87,3,1)
  screw(13,15);screw(243,15)
  key(23,4,41,24,13,15,11);label('0'+(i+1),44,15,28,0,11)
  lamp(76,14,b?23:14,!!b||(frame+3*i)%16<11)
  cut(89,6,141,17,3,5);cut(89,6,141,16,3,0)
  label(b?(b.cat||'Onyx')+"'s Lab":'EMPTY',159,15,133,b?10:9,b?10:9)
  plate(12,30,91,86,5,5)
  for(const x of [18,96])for(const y of [36,107])screw(x,y)
  cut(20,37,74,69,9,0);cut(22,39,70,65,8,b?22:26)
  for(let y=42;y<102;y+=4)r(25,y,64,1,b?24:0)
  if(b){
   const face=faceOf(b);if(face)g.drawImage(face,26,41,62,62);else g.drawImage(cat,48*(Math.floor(t/170+i)%6),0,48,48,24,39,66,66)
   if((frame+i*7)%32<3)sparkle(71,54,10)
   const lines=['Day '+b.day,'£'+b.pounds,b.gm+' GM',(b.den||[]).length+' in den',b.wins+'/'+b.runs+' wins']
   lines.forEach((v,j)=>{
    const y=36+j*12
    if(j<3){const [sx,w]=[[17,22],[98,23],[168,15]][j];g.drawImage(resources,sx,4,w,23,113,y-5,11,11)}
    if(j===3)paw(118,y,14)
    if(j===4){r(115,y-5,7,7,14);r(113,y-4,2,4,13);r(122,y-4,2,4,13);r(117,y,3,5,14);r(115,y+4,7,1,15);r(116,y-4,2,3,15)}
    g.textAlign='left';g.font='8px "Press Start 2P",monospace';g.fillStyle=P[10];g.fillText(v,130,y+1,107)
   })
   key(108,91,96,24,23,15,24);label('CONTINUE',156,102,84,0,9)
   key(208,91,33,24,18,20,17);r(218,104,13,2,10)
   for(let k=0;k<6;k++)r(224-k,96+k,1+2*k,1,10)
   if(loading===i){const y=42+Math.round(58*progress);r(25,y,64,3,21);r(25,y,64,1,10)}
  }else{
   r(47,71,20,2,frame%16<12?21:27)
   for(let k=0;k<10;k++){r(119+k*12,43,5,12,0);r(119+k*12,55,5,1,5)}
   key(109,67,131,35,14,15,11);label('NEW GAME',175,83,112,0,12)
  }
  g.restore()
 })
 plate(1,449,254,48,7,3)
 for(const x of [12,198])for(let j=0;j<4;j++){r(x,460+j*7,46,4,0);r(x,464+j*7,46,1,6)}
 for(const x of [71,185])lamp(x,462,14,frame%12<10)
 for(const x of [81,167]){cut(x-10,473,27,13,3,0);for(let j=0;j<2;j++)for(let y=0;y<20;y++)r(x+8*j+Math.round((x<128?-1:1)*y*y/34),478+y,5,1,j?21:17)}
 key(111,457,34,30,13,15,11);paw(128,471,0)
}
window.OnyxConsole={archives,top,panel,dock,DOCK,names,events}
})();

window.mountOnyxConsole=function(host,onAction,initial={}){
const api=OnyxConsole,data={day:1,pounds:0,gm:0,alert:true,...initial}
let open=!!data.open,down=-1,offset=0,start=0,from=0,id,previous=-200
const root=document.createElement('div');root.className='roeHUD';host.append(root)
const roomy=()=>!!(window.Wide&&Wide.roomy),D=api.DOCK
let slim=roomy(),W=slim?D.w:256
function layer(edge){
 const c=document.createElement('canvas');c.style.cssText='position:absolute;image-rendering:pixelated;'+edge+':0;';root.append(c);return c.getContext('2d')
}
function size(x,w,h){
 // Draw at the screen's real pixel count so the Press Start 2P labels come out sharp instead of being blown up from 7px.
 const k=Math.max(3,Math.min(8,Math.ceil((slim?Wide.dock:(host.clientWidth||390)/256)*(window.devicePixelRatio||1))))
 x.canvas.width=w*k;x.canvas.height=h*k;x.canvas.style.width=w/W*100+'%';x.canvas.style.left=(W-w)/2/W*100+'%';x.setTransform(k,0,0,k,0,0);x.imageSmoothingEnabled=false
}
root.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:4'
const bar=layer('top'),dock=layer('bottom')
const controls=[]
function control(n,i){
 const b=document.createElement('button');b.type='button';if(i===5)b.id='r-sleep';if(i===4)b.id='r-shed';b.setAttribute('aria-label',n)
 b.onpointerdown=()=>{down=i;previous=-200};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>{down=-1;previous=-200}
 b.onclick=()=>{if(i===7)toggle();else onAction(i===6?'settings':api.events[i])}
 root.append(b);controls.push(b);return b
}
// a key's touch area, in art pixels of whichever console is showing; y counts from the bottom
function spot(i,x,y,w,h){const u=100/W;controls[i].style.cssText='position:absolute;pointer-events:auto;cursor:pointer;background:transparent;border:0;padding:0;touch-action:manipulation;left:'+x*u+'%;width:'+w*u+'%;height:max(44px,'+h*u+'cqw);'+(i===6?'top:0':'bottom:'+y*u+'cqw')}
function fit(){
 slim=roomy();W=slim?D.w:256
 size(bar,256,32);if(slim)size(dock,D.w,D.h);else size(dock,256,104)
 for(let i=0;i<6;i++)slim?spot(i,D.key(i),0,64,D.h-6):spot(i,7+i*40.4,4,40,74)
 spot(6,218+(W-256)/2,0,38,32);slim?spot(7,388,0,56,D.h):spot(7,82,78,92,26)
 offset=from=open?0:shut();previous=-200
}
const shut=()=>slim?D.shut:80
root.style.containerType='inline-size'
api.names.forEach((n,i)=>control(n,i))
control('Settings',6)
const handle=control('Toggle console',7)
function sync(){
 if(slim)open?spot(7,405,0,39,D.h):spot(7,380,0,64,D.h)
 host.dataset.open=String(open);initial.onOpen?.(open)
 handle.setAttribute('aria-expanded',open)
 for(let i=0;i<6;i++)controls[i].hidden=!open
}
function toggle(value=!open){from=offset;open=value;start=performance.now();sync();previous=-200}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function paint(t){
 let u=motion.matches?1:Math.min(1,Math.max(0,(t-start)/340))
 let q=1-(1-u)**3
 offset=from+((open?0:shut())-from)*q
 if(u<1||t-previous>=80){
 previous=t;let z=motion.matches?0:t
 if(slim)api.dock(dock,z,open,down,!open&&u>=1);else api.panel(dock,z,open,down,data.alert);api.top(bar,z,{...data,pressed:down})
 }
 dock.canvas.style.transform='translateY('+offset/(slim?D.h:104)*100+'%)'
 for(let i of [0,1,2,3,4,5,7])controls[i].style.transform='translateY('+(i===7?Math.min(slim?20:76,offset):offset)*100/W+'cqw)'
 id=requestAnimationFrame(paint)
}
bar.canvas.id='gardenFunds'
function describe(){bar.canvas.setAttribute('aria-label','Day '+data.day+', £'+data.pounds+', '+data.gm+' Genetic Material')}
describe();fit();sync();addEventListener('resize',fit);paint(performance.now())
return {toggle,update(v){Object.assign(data,v);describe();previous=-200},destroy(){cancelAnimationFrame(id);removeEventListener('resize',fit);root.remove()}}
}
