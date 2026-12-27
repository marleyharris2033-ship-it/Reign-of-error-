/* The body parts of Africa's eighteen animals, from the cast.js in Marley's kits (2026-12-25). Written by
   art-bible/africakits.py. Edited by hand since (own colours, the elephant), so don't run that again over it. cast.js calls these: savPart for the first six animals in africacast.js, nilePart for the next six, goldPart for the last six. */
(function(){
let coats,own={},side=0   // side: 1 the near legs only, 2 the far ones, 0 both
const skip=far=>side>0&&(far?2:1)!==side
function savPart(g,j,L0,row,t,only=-1,form=""){
 let data=new Uint32Array(2304),X=0,Y=0,L=0
 const n=(...a)=>a[t], [tail,hind,b,arm,e,h,v,k,m]=g,[f,s]=coats[k]
 const i='301832',w='fff3d8',a='dcb39d',p='ff999c',q='c45169',y='ffb632',hi='ffe593',up=[1,3,4,5,9,19].includes(b),base=m?f:w,shade=m?s:a
 function box(x,z,l,r,col){if(only>=0&&only!==L)return
 let value=parseInt(col.replace('#','')+'ff',16)
 for(let j=z+Y;j<z+Y+r;j++)for(let u=x+X;u<x+X+l;u++){if(j<0||u<0||j>=48||u>=48)continue;data[j*48+u]=value}}
 function poly(col,...pts){
 let arr=[];for(let j=0;j<pts.length;j+=2)arr.push([pts[j],pts[j+1]])
 for(let z=-16;z<48;z++){
 let xs=[]
 arr.forEach(([x1,y1],j)=>{let [x2,y2]=arr[(j+1)%arr.length];if((y1>z)!=(y2>z))xs.push(Math.round(x1+(x2-x1)*(z-y1)/(y2-y1)))})
 xs.sort((a,b)=>a-b);for(let j=0;j<xs.length;j+=2)box(xs[j],z,xs[j+1]-xs[j]+1,1,col)
 }}
 function dot(x,z,r,col){for(let j=-r;j<=r;j++){let d=Math.floor(Math.sqrt(r*r+r/2-j*j));box(x-d,z+j,2*d+1,1,col)}}
 function line(col,r,...u){for(let j=2;j<u.length;j+=2){let [x,z,m,n]=u.slice(j-2,j+2),l=Math.max(Math.abs(m-x),Math.abs(n-z));for(let t=0;t<=l;t++)dot(Math.round(x+(m-x)*t/l),Math.round(z+(n-z)*t/l),r,col)}}
 const P=poly,D=dot,B=box,F=line
 function path(col,r,...u){F(i,r+1,...u);F(col,r,...u)}
 function orb(x,z,r,c){D(x,z,r,i);D(x,z,r-1,c)}
 const idle=row===0,walk=row===1,atk=row===2,skill=row===3,hurt=row===4,fall=row===5
 const bob=idle?n(0,0,-1,-1,0,0):walk?n(0,-1,0,0,-1,0):atk?n(0,2,-1,-1,1,0):skill?n(0,1,-1,-2,-1,0):hurt?n(0,1,2,1,0,0):n(0,1,3,5,7,7)
 const dx=atk?n(0,-2,2,2,1,0):hurt?n(0,-3,-2,-1,0,0):skill?n(0,-1,1,1,0,0):0
 const wind=idle?n(0,1,1,0,-1,0):walk?n(-1,0,1,1,0,-1):n(0,-1,1,2,1,0)
 const peak=(atk||skill)&&(t===2||t===3),down=fall&&t>=3,shut=(idle&&t===4)||(hurt&&t>0&&t<4)
 L=L0
 const b0=b-22,stand=b0===0,bird=b0===3,low=b0===5,d=down?1:0,step=walk?n(0,2,3,0,-2,-3):0
 const bx=19+dx+(stand?2:0),by=down?(stand?31:34):Math.min(stand?31:35,(stand?28:bird?27:low?34:b0===4?26:28)+bob)
 X=bx;Y=by
 const dark='372943',ink=own.mark||i,cream='ffe593',mark=m-22,spot=mark===4,stripe=mark===1
 if(L===0){
 let u=Math.max(3-X,-16)
 if(j===0){path(f,1,-4,3,-10,6,u,4+wind);D(u,4+wind,2,i)}
 if(j===1){path(i,0,-7,-2,-12,1,-13,5+wind);D(-13,5+wind,2,i)}
 if(j===2){path(s,0,-6,-2,-13,-7,-13,-12+wind);D(-13,-12+wind,2,i)}
 if(j===3)P(i,-4,-2,-14,-6+wind,-11,1,-14,2,-5,4)
 if(j===4){path(f,1,-6,1,-12,-1,u,-9+wind,-13,-13+wind);D(-13,-13+wind,2,i);B(u-1,-7+wind,4,2,i)}
 if(j===5)path(p,0,-6,1,-12,3,u,1+wind)
 }
 if(L===1||L===3){
 let front=L===3
 if(front&&j===3){if(skip(0))return data;let lift=skill?n(0,5,10,12,6,0):walk?wind*3:0
 for(let k=0;k<3;k++)path(k?s:f,1,0,-4+k*2,-10-k,-4+k*4-lift)
 path(f,2,1,-4,-6,-5,-11,-5-lift);B(-6,-4,3,1,s)}
 else if(front&&j===0){for(let x of [-4,5])if(!skip(x>0))path(f,1,x,-4,x+2,1,x+(peak?9:4),peak?(skill?-10:-2):4)}
 else for(let z of [1,0]){
 if(skip(z))continue
 let x=front?(z?11:6):j===0||j===3?(z?4:-3):(z?-2:-7),k=(front===!!z?1:-1),end=x+step*k,yy=42-by-(walk&&k*step>0?2:0)
 if(atk&&peak&&front&&!z){end+=6;yy-=5}
 let col=j===3?y:z?s:f
 path(col,j===3?0:1,x,1,x+(front?0:-2),Math.floor(yy/2),end,yy-2)
 if(j===1)B(end-1,yy-5,3,2,i)
 path(j===5?p:j===1||j===2?i:j===3?y:w,0,end-1,yy,end+2,yy)
 }}
 if(L===2){
 if(j===0){path(f,6,-1,5,1,-6,4,-9);path(f,4,1,-6,5,-9);F(cream,3,1,6,3,-5)}
 else{
 path(f,j===2||j===3?7:j===4?4:5,j===4?-8:-6,0,1,0,7,-1);F(s,1,-7,4,4,4,8,2)
 if(j!==5)path(f,j===1?4:3,6,-1,9,j===1?-12:-8)
 if(j===1||j===2)F(j===1?ink:i,1,2,-6,4,-10,6,-14,8,-14)
 if(j===3){for(let x of [3,7,10])orb(x,-6,3,w)}
 if(j===5)for(let x of [-8,-4,0])F(s,0,x,-3,x-1,0,x,2)
 }
 if(stripe)for(let x of [-9,-4,1,6])P(ink,x,-4,x+3,-4,x+1,4,x-1,1)
 if(spot)F(i,0,-10,1,-7,2,-4,2);if(spot||mark===2)for(let [x,z] of [[-8,-2],[-5,1],[-2,-3],[1,1],[4,-2]])D(x,z,1,ink)
 }
 X=Math.min(30,bx+(stand?5:10)+(peak?2:0))
 Y=Math.max(16,Math.min(34,down?31:by-(stand?13:b0===1?12:low?7:9)+(peak?2:0)+(skill?n(0,-1,-3,-4,-1,0):0)))
 if(j===3&&L===5){orb(0,7,5,w)}
 if(L===4){
 for(let k of [-1,1]){
 if(j===1||j===2){path(f,2,k*6,-5,k*9,-11+wind);F(p,0,k*6,-6,k*9,-10+wind)}
 else if(j===3){F(s,0,k*3,-7,k*5,-10,k*6,-8)}
 else{orb(k*8,-5,j===5?2:4,j===5?q:i);D(k*8,-5,j===5?1:2,j===0?s:p)}
 }}
 if(L===5){
 orb(0,0,10,f);B(-8,1,17,5,f)
 if(j===0){D(-5,-1,5,dark);D(5,-2,4,dark)}
 if(stripe){for(let x of [-5,0,5])P(ink,x-2,-7,x+1,-8,x,0)}
 if(spot){for(let x of [-5,0,5])D(x,-6,1,ink);F(i,0,-6,1,-4,5,0,6);F(i,0,6,1,7,5)}
 if(j===3){D(0,-2,8,a);P(i,1,1,11,0,15,3,14,9,11,5,4,5);P(y,2,2,11,1,14,3,13,7,11,4,4,4)}
 else if(j===2){orb(9,3,6,s);orb(11,3,4,p);B(10,2,1,3,i);B(13,2,1,3,i);for(let x of [0,7])path(w,0,x+2,6,x,4,x-1,1)}
 else if(j===1){orb(6,5,6,dark);B(8,3,2,2,i);F(w,0,2,6,5,7,10,7)}
 else{D(1,5,4,j===5?f:w);D(6,5,4,j===5?f:w);B(3,2,4,2,j===5?q:i);B(4,4,1,3,i);B(2,6,5,1,i)
 if(j===5){B(3,6,6,6,i);B(4,6,1,5,w);B(6,6,2,5,w);F(s,0,-9,2,-6,5)}
 else if(peak){D(4,7,2,i);B(4,8,2,2,p)}}
 }
 if(L===5&&skill&&t>0&&t<5&&j!==3){
  if(j===0||j===5){F(i,0,-9,-10,-11,-12);B(-6,-14,1,3,hi)}
  if(j===2){B(12,7,2,1,a);B(14,9,1,1,a)}
  if(j===1||j===4){D(6,6,3,i);B(5,7,3,2,p)}
 }
 if(L===6)for(let k of [1,0]){let x=k?5:-4,z=k?-2:-1,r=j===5?3:k?3:4
 if(down||shut)F(i,0,x-2,z,x,z+1,x+2,z)
 else{orb(x,z,r,j===5?i:y);B(x+(peak?1:0),z,2,2,"120e21");B(x-1,z-2,1,1,hi)
 if(j===3||j===2)F(i,0,x-3,z-(k?1:4),x+3,z-(k?4:1))}}
 return data
}
function nilePart(g,j,l,r,t){
const [f,s]=coats[g[7]].map(c=>c.slice(1)),b=g[2]-28,m=g[8]-28,im={width:48,height:48,data:new Uint32Array(2304)},img=im
let ox=0,oy=0
function put(x,y,c){x=Math.round(x)+ox;y=Math.round(y)+oy;if(x<0||x>=48||y<0||y>=48)return;img.data[x+y*48]=parseInt(c+'ff',16)}
const I='301832',W='fff3d8',G='ffb632',H='ffe593',P='ff999c',Q='c45169',R='bd5135',D='784344',B='af7557',T='eeba62',U='b77b44',V='736985',S='a99bc0',K='372943',F='53435d',M='173d33',L='7f8a2a',A='dcb39d',Z='d18347',C='9c6a43',J='ef843e'
function box(c,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,c)}
function oval(c,x,y,a,b=a){for(let j=-b;j<=b;j++){let d=Math.floor((a+.35)*Math.sqrt(1-j*j/(b+.35)**2));box(c,x-d,y+j,2*d+1,1)}}
function orb(c,x,y,a,b=a){oval(I,x,y,a,b);oval(c,x,y,a-1,b-1)}
function line(c,r,...p){for(let k=0;k<p.length-2;k+=2){let [x,y,a,b]=p.slice(k),l=Math.max(1,Math.abs(a-x),Math.abs(b-y));for(let j=0;j<=l;j++)oval(c,x+(a-x)*j/l,y+(b-y)*j/l,r)}}
function path(c,r,...p){line(I,r+1,...p);line(c,r,...p)}
function poly(c,...p){let b=p.filter((v,i)=>i%2);for(let y=Math.min(...b);y<=Math.max(...b);y++){let xs=[];for(let i=0;i<p.length;i+=2){let [x,z,a,b]=[...p,...p].slice(i);if((y>=z)!=(y>=b))xs.push(Math.round(x+(a-x)*(y-z)/(b-z)))}xs.sort((a,b)=>a-b);for(let k=0;k<xs.length;k+=2)box(c,xs[k],y,xs[k+1]-xs[k]+1,1)}}
function shape(c,...p){poly(c,...p);line(I,0,...p,p[0],p[1])}
const lime='9bd34e',jade='4fa04a',green='2b6b45',teal='46c7ac',ice='c8caeb',sl='565689',grey='969acc',black='120e21',dark='20142d',sun='ee9b30'
const n=(...a)=>a[t],walk=r===1,atk=r===2,act=r===3,hit=r===4,fall=r===5,peak=t===2||t===3,closed=(!r&&t===4)||(hit&&t>=1&&t<=3)||(fall&&t>=2)
const move=walk?n(0,2,3,0,-3,-2):0,dx=atk?n(0,-1,3,3,1,0):hit?n(0,-2,-2,-1,0,0):0,bob=fall?n(0,1,3,6,9,11):walk?n(0,-1,-2,0,-1,-2):act?n(0,1,-2,-3,-2,0):hit?n(0,2,3,2,1,0):n(0,0,-1,-1,0,0)
let x=20+dx,z=Math.min(34,([31,24,34,33,26,27][b]||29)+bob),hx=Math.min(30,x+9+(peak&&atk?2:0)),hy=Math.min(31,Math.max(10,z-([7,13,7,6,11,11][b]||9)+(atk&&peak?4:0)+(fall?t*2:0)))
let wind=n(0,1,2,1,-1,0)
if(l===0){
 if(j===0){path(s,0,x-9,z,x-15,z-3-wind);oval(I,x-15,z-3-wind,1)}
 if(j===2){path(s,1,x-6,z,x-13,z-1,x-15,z-7,x-15,z-12+wind,x-13,z-14+wind,x-10,z-15+wind);for(let a of [4,9,12])line(G,0,x-16,z-a,x-14,z-a)}
 if(j===3){orb(s,x-9,z+1,4,3);oval(f,x-10,z,2,1)}
 if([1,4,5].includes(j)){shape(j===4?K:s,x-5,z-3,x-16,z-7+wind,x-14,z-1,x-16,z+1,x-5,z+3);line(I,0,x-14,z-3+wind,x-7,z)}
}
if(l===1||l===3){
 let front=l===3,bird=[1,4,5].includes(j)
 if(front&&bird){
 if(skip(0))return im.data
 let h=act?n(0,4,11,14,7,0):walk?Math.abs(move)*2:wind
 for(let a=0;a<3;a++)path(j===4?K:s,1,x+1,z-3+a*2,x-11-a,z+5-a*4-h)
 shape(f,x-11,z-3-h,x-5,z-6-h,x+3,z-4,x+4,z+1,x-1,z+4,x-8,z+2-h)
 line(s,0,x-8,z-h,x-3,z+1)
 }else for(let d of [1,-1]){
 if(skip(d===1))continue
 let u=x+(bird?0:front?8:-6)+d*(bird?4:3),end=u+move*d*(front?1:-1),v=42-(walk&&move*d>0?3:0)
 if(j===1&&d===1&&!walk&&!fall){path(Q,0,u,z,u+5,z+9,u-1,z+12,u-3,z+9);continue}
 if(bird){path(j===1?P:j===4?Q:B,0,u,z+2,u-1,z+7,end,v-1,end+4,v);line(I,0,end,v+1,end+4,v+1)}
 else{
 if(j===3&&!front){orb(s,u,z+1,5);oval(f,u,z,3);u-=2}
 let left=front?1:-1,thick=j===0?2:1
 if(front&&peak&&atk){end+=3;v-=4}
 path(d===1?s:f,thick,u,z+1,u+left*2,Math.min(38,z+5),end,v-2)
 path(j===0?S:j===2?G:s,0,end-1,v,end+3,v)
 if(j===0)put(end+1,v,I)
 }}
}
if(l===2){
 if(j===0){path(f,8,x-5,z-1,x+4,z-2);line(s,1,x-9,z+4,x+6,z+4);oval(f,x-3,z+4,4,2)}
 if(j===2){path(f,3,x-9,z,x+4,z-1,x+9,z-6);for(let i=-8;i<4;i+=3)line(s,0,x+i,z-3,x+i+1,z-1);line(G,0,x-8,z+2,x+4,z+2)}
 if(j===3){orb(f,x,z,11,8);oval(H,x+2,z+3,7,4);if(act&&peak)orb(G,x+8,z+1,7,6)}
 if([1,4,5].includes(j)){
 path(f,6,x-5,z,x+2,z+1)
 if(j===1)path(f,1,x+4,z,x+9,z-5,x+5,z-11,hx,hy)
 else path(f,j===4?2:3,x+5,z,x+8,z-4,hx,hy)}
 if(m===2||m===3)for(let a of [-7,-3,1,4])oval(m===2?H:s,x+a,z-2+a%2,1)
 if(m===0){box(s,x-9,z-3,3,1);put(x-6,z-4,s)}
}
if(l===4){
 if(j===0)for(let d of [-1,1]){orb(s,hx+8*d,hy-6,3);oval(P,hx+8*d,hy-6,1)}
 if(j===2)for(let d of [-1,1])orb(s,hx+d*8,hy,2)
 if(j===3)for(let d of [-1,1])orb(s,hx+6*d,hy-4,5)
 if([1,4,5].includes(j)){
 let a=j===4?K:s;shape(a,hx-6,hy-4,hx-12,hy-(j===5?9:6),hx-7,hy-6,hx-8,hy-9,hx,hy-5)}
}
if(l===5){
 let y=hy,u=hx,open=atk&&peak
 orb(j===4?K:f,u,y,j===0||j===3?10:8,j===3?7:j===2?5:8)
 if(j===0){
 if(open){orb('601938',u+4,y+5,10,7);oval(Q,u+5,y+8,6,3);box(W,u-2,y+6,3,5);box(W,u+9,y+6,3,5)}
 let a=y+(open?2:5);orb(s,u+4,a,10,open?3:6);oval(own.muzzle||'987289',u+4,a-1,8,open?1:3)
 for(let k of [0,9])oval(I,u+k,a-1,1);if(!open){line(I,0,u-3,a+2,u+4,a+3,u+11,a+2);for(let k of [0,7])box(W,u+k,a+3,2,2)}}
 if(j===1){shape(K,u+2,y+2,u+11,y+1,u+14,y+5,u+12,y+11,u+8,y+6,u+2,y+5);poly(W,u+3,y+2,u+10,y+2,u+12,y+5,u+9,y+6,u+3,y+5);box(Q,u+4,y+3,5,2)}
 if(j===2){shape(f,u-6,y+1,u+8,y-1,u+15,y+2,u+13,y+6,u-3,y+6);line(I,0,u,y+4,u+11,y+3);put(u+9,y+1,I);if(open||act){line(Q,0,u+8,y+4,u+14,y+4,u+16,y+2);line(Q,0,u+14,y+4,u+16,y+6)}}
 if(j===3){oval(H,u,y+4,8,3);line(I,0,u-7,y+2,u-3,y+4,u+6,y+4,u+9,y+1);if(open){path(Q,1,u+1,y+4,u+13,y-1);orb(P,u+13,y-1,3)}}
 if(j===4){path(black,1,u+3,y+3,u+11,y+5,u+14,y+10);line(V,0,u+4,y+2,u+11,y+4,u+14,y+8);if(open)line(I,0,u+4,y+5,u+9,y+8,u+11,y+12)}
 if(j===5){shape(T,u-4,y+1,u+10,y,u+16,y+4,u+15,y+12,u+12,y+9,u+2,y+10,u-3,y+6);line(H,1,u,y+7,u+9,y+7);line(C,0,u+1,y+5,u+12,y+5,u+14,y+7);line(H,0,u+2,y+3,u+9,y+2);put(u+8,y+3,I);if(open)line(I,1,u+4,y+7,u+12,y+6)}
}
if(l===6)for(let d of [-1,1]){
 let a=hx+5*d,y=hy-(j===3?4:2),radius=j===3?4:d===1?3:4
 if(closed)line(I,0,a-3,y,a,y+1,a+3,y)
 else{orb(G,a,y,radius);box(black,a+(peak?1:0),y,2,2);put(a-1,y-2,H)
 if(j===5)box(I,a-3,y-3,7,2);if(j===5||j===2)line(I,0,a-3,y-(d===1?1:4),a+3,y-(d===1?4:1))
 if(j===0||j===4)box(I,a-3,y-3,7,2)}
}
return im.data
}
function goldPart(g,j,l,r,t){
const [f,s]=coats[g[7]].map(c=>c.slice(1)),b=g[2]-34,m=g[8]-34,im={width:48,height:48,data:new Uint32Array(2304)},img=im
let ox=0,oy=0
function put(x,y,c){x=Math.round(x)+ox;y=Math.round(y)+oy;if(x<0||x>=48||y<0||y>=48)return;img.data[x+y*48]=parseInt(c+'ff',16)}
const I='301832',W='fff3d8',G='ffb632',H='ffe593',P='ff999c',Q='c45169',R='bd5135',D='784344',B='af7557',T='eeba62',U='b77b44',V='736985',S='a99bc0',K='372943',F='53435d',M='173d33',L='7f8a2a',A='dcb39d',Z='d18347',C='9c6a43',J='ef843e'
function box(c,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,c)}
function oval(c,x,y,a,b=a){for(let j=-b;j<=b;j++){let d=Math.floor((a+.35)*Math.sqrt(1-j*j/(b+.35)**2));box(c,x-d,y+j,2*d+1,1)}}
function orb(c,x,y,a,b=a){oval(I,x,y,a,b);oval(c,x,y,a-1,b-1)}
function line(c,r,...p){for(let k=0;k<p.length-2;k+=2){let [x,y,a,b]=p.slice(k),l=Math.max(1,Math.abs(a-x),Math.abs(b-y));for(let j=0;j<=l;j++)oval(c,x+(a-x)*j/l,y+(b-y)*j/l,r)}}
function path(c,r,...p){line(I,r+1,...p);line(c,r,...p)}
function poly(c,...p){let b=p.filter((v,i)=>i%2);for(let y=Math.min(...b);y<=Math.max(...b);y++){let xs=[];for(let i=0;i<p.length;i+=2){let [x,z,a,b]=[...p,...p].slice(i);if((y>=z)!=(y>=b))xs.push(Math.round(x+(a-x)*(y-z)/(b-z)))}xs.sort((a,b)=>a-b);for(let k=0;k<xs.length;k+=2)box(c,xs[k],y,xs[k+1]-xs[k]+1,1)}}
function shape(c,...p){poly(c,...p);line(I,0,...p,p[0],p[1])}
const lime='9bd34e',jade='4fa04a',green='2b6b45',teal='46c7ac',ice='c8caeb',sl='565689',grey='969acc',black='120e21',dark='20142d',sun='ee9b30'
const n=(...a)=>a[t],walk=r===1,atk=r===2,act=r===3,hit=r===4,fall=r===5,peak=t===2||t===3,closed=(!r&&t===4)||(hit&&t>=1&&t<=3)||(fall&&t>=2)
const move=walk?n(0,2,3,0,-3,-2):0,dx=atk?n(0,-1,3,3,1,0):hit?n(0,-2,-2,-1,0,0):0,bob=fall?n(0,1,3,6,9,11):walk?n(0,-1,-2,0,-1,-2):act?n(0,1,-2,-3,-2,0):hit?n(0,2,3,2,1,0):n(0,0,-1,-1,0,0)
let x=20+dx,z=Math.min(33,([26,30,28,32,25,24][b]||28)+bob),hx=Math.min(30,x+9+(peak&&atk?2:0)),hy=Math.min(30,Math.max(13,z-([8,3,10,7,12,14][b]||8)+(atk&&peak?4:0)+(fall?t*2:0))),w=n(0,1,2,1,-1,0)
if(b===0){hx=Math.min(29,hx);z=Math.min(31,z)}
// The elephant (Claude's redraw, picked by Marley 2026-12-26): head turned to you, both ears out, trunk down the front
if(j===0){
const own=b===0,hi=f==='969acc'?ice:f
if(l===0){const u=x-(own?14:9);path(s,0,u,z,u-3,z+5,u-3,z+9+w);oval(I,u-3,z+10+w,1)}
if(l===1||l===3)for(const far of [1,0]){
if(skip(far))continue
const front=l===3,step=walk?move*(far?-1:1)*(front?1:-1):0,lift=walk&&step>0?2:front&&!far&&atk&&peak?4:0
const u=x+(front?(far?10:2):(far?-9:-14)+(own?0:4))+step,wide=far?5:6,top=Math.min(40,z+7),y=43-lift,c=far?s:f
box(I,u-1,top,wide+2,y-top+1);box(c,u,top,wide,y-top)
if(!far)box(f,u+1,top-2,wide-2,3)
for(let q=0;q<wide-1;q+=3)box(A,u+q,y-2,2,2)}
if(l===2){orb(f,x-2,z+1,14,11);line(s,1,x-12,z+7,x-6,z+9,x+4,z+9);line(hi,0,x-10,z-7,x-6,z-8);if(g[5]!==34)path(f,3,x+6,z-2,hx-2,hy+3)}
ox=hx;oy=hy
if(l===4){const flap=act?n(0,1,2,2,1,0):0
orb(s,11+flap,-3,7,9);oval(P,12+flap,-3,4,6)
orb(f,-14-flap,-3,9,10);oval(P,-15-flap,-3,6,7);line(Q,0,-19-flap,-6,-15-flap,-8)}
if(l===5){
orb(f,-1,-3,10,10);line(hi,0,-6,-10,-2,-11)
shape(W,-7,5,-4,6,-5,12,-8,10);if(!act&&!atk)shape(W,5,5,8,4,9,9,6,11)
const up=act?n(0,5,11,14,9,3):atk?n(0,0,4,4,2,0):0,ty=14+Math.min(0,20-hy)
if(up){path(f,3,1,2,3,7);path(f,2,3,8,8,10,13,7,14,7-up)}
else{path(f,3,1,2,1,Math.min(8,ty-4),2,Math.min(13,ty));path(f,2,2,Math.min(13,ty+1),5,ty+4,9,ty+3,10,ty-1)}
for(const y of [6,9])if(y<ty&&(!up||y<8))line(s,0,-1,y,3,y)}
if(l===6)for(const [u,y,r] of [[-5,-2,4],[6,-3,3]]){
if(closed)line(I,0,u-2,y,u,y+1,u+2,y)
else{orb(G,u,y,r);box(I,u,y,2,2);put(u-1,y-2,W)}
line(I,0,u-3,y-(hit?r+2:r+1),u+2,y-r-1)}
return im.data}
if(!l){
if(j===3){orb(f,x-9,z-4,8);path(s,0,x-6,z-6,x-10,z-8,x-14,z-6,x-14,z-2,x-11,z,x-8,z-2,x-10,z-4,x-11,z-3)}
else if(j===4)shape(K,x-5,z,x-15,z-4+w,x-12,z+1,x-16,z+5,x-5,z+4)
else{path(f,1,x-8,z,x-14,z-3,x-15,z+(j===2?-10:4)+w);orb(K,x-15,z+(j===2?-11:5)+w,2)}}
if(l===1||l===3){
if(j===4&&l===3){if(skip(0))return im.data;let h=act?n(0,-5,-14,-16,-8,0):0;shape(s,x+5,z-4,x-2,z-6,x-14,z+h,x-12,z+h+5,x-6,z+h+6,x+1,z+5);line(K,1,x-12,z+h+4,x-6,z+h+4,x-3,z+3)}
else for(let a of [-1,1]){
if(skip(a<0))continue
let k=x+(l===1?-6:6)+a*2,u=k+(l===1?1:-1)*move*a,y=43-(walk&&a*move*(l===1?1:-1)>0?3:0),d=[3,3,2,1,1,2][j]
if(j===4)k=u=x+a*(4+move)
let c=j===4?Z:a<0?s:f
path(c,d,k,z+1,k+(l===1?-2:1),Math.min(y-4,z+6),u,y-d-1)
if(j===5){box(W,u-1,y-9,3,8);for(let p of [4,7])line(K,0,u-1,y-p,u+1,y-p+1)}
orb(j<2?A:K,u+1,y-1,d+1,1)
if(j<2)put(u,y-1,I)
}}
if(l===2){let d=[10,8,8,6,7,6][j];orb(s,x,z,11,d);oval(f,x,z-1,10,d-2)
path(f,3,x+6,z,hx-2,hy+3)
if(b===5)path(f,2,x+7,z-1,hx-2,hy+2);if(m===5)for(let i=0;i<3;i++)line(W,0,x-9+i,z-3+3*i,x-4+i,z-4+3*i)
if(m===2){orb(Q,x-9,z+1,4,5);oval(P,x-10,z,2,3);line(D,0,x-9,z-1,x-8,z+3)}
if(m===3)for(let i=-7;i<5;i+=4)shape(s,x+i,z-4,x+i+2,z-9-w,x+i+4,z-5)}
ox=hx;oy=hy
if(l===4){
if(j===3)shape(s,-10,0,-9,-10,-6,-8,-3,-11,3,-7,0,-2)
if(j===1||j===5)for(let i of [-1,1]){orb(f,i*7,-7,3,4);oval(P,i*7,-7,1,2);if(j===5)path(K,1,i*3,-5,i*3,-10)}
if(j===2)for(let i of [-1,1])orb(P,i*8,0,4)
if(j===4)for(let i=0;i<3;i++)path(K,1,-4,-4,-13+i*4,-5-i*2+w)}
if(l===5){
orb(f,0,0,9,8)
if(j===1){orb(f,6,5,8,4);shape(W,6,3,10,-2,15,-10,14,1,12,4);box(I,10,5,2,1);line(I,0,5,7,11,7)}
if(j===2){oval(A,1,1,8,6);orb(Q,4,5,7,5);oval(P,5,3,4,3);box(P,2,-1,3,6);box(I,4,3,2,2);box(I,8,3,2,2);if(act&&peak)oval(I,3,7,3,3);else box(I,1,6,5,1)}
if(j===3){if(atk||act)path(P,1,4,5,n(6,8,14,14,10,6),4);line(I,0,-5,4,0,5,8,4)}
if(j===4){shape(G,1,2,6,1,13,4,11,8,9,6,3,6);line(I,0,4,4,10,5)}
if(j===5){orb(W,5,5,6,4);oval(K,8,5,3,2);box(I,2,7,5,1)}}
if(l===6)for(let a of [-3,5]){
let y=a<0?-1:-2
if(closed)line(I,0,a-2,y,a,y+1,a+2,y)
else{orb(G,a,y,a<0?4:3);box(I,a+(j===3?(a<0?n(-2,-1,0,1,0,-1):n(1,1,0,-1,-1,0)):0),y+(j===3&&a<0?w-1:0),2,2);put(a-1,y-2,W);if(j===4||j===1)line(I,0,a-3,y-3,a+3,y-2)}}
return im.data}
window.AFPARTS={count:18,draw(g,j,l,row,t,colours,fixed={},part=0){coats=colours;own=fixed;side=part;return j<6?savPart(g,j,l,row,t):j<12?nilePart(g,j-6,l,row,t):goldPart(g,j-12,l,row,t)}}
})()
