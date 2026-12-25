/* The 18 African animals for the sprite generator in cast.js (2026-12-25). The first twelve are drawn by Marley's kits
   (africaparts.js, put together in cast.js); the shapes below still draw the six from the Golden Kingdom, whose kit has not arrived.
   Each animal takes the next number in every gene, in the order below, so a kit that keeps this order drops straight in.
   Tail, hind legs, body, front legs, ears and head are drawn here from cast.js's own brushes; feet stand on row 43. */
(function(){
const NAMES=['Meerkat','Zebra','Warthog','Vulture','Cheetah','NakedMoleRat','Hippo','Flamingo','NileMonitor','AfricanBullfrog','SacredIbis','Shoebill','Elephant','Rhino','Baboon','Chameleon','SecretaryBird','Okapi'];
/* first number of each gene: tail, hind, body, front, ears, head, eyes, coat, markings */
const BASE=[23,22,22,23,23,22,21,35,22];
const COATS=[['#eeba62','#b77b44'],['#fff3d8','#a99bc0'],['#af7557','#784344'],['#af7557','#53435d'],['#eeba62','#b77b44'],['#ff999c','#c45169'],['#a99bc0','#736985'],['#ff999c','#c45169'],['#7f8a2a','#173d33'],['#4fa04a','#2b6b45'],['#fff3d8','#a99bc0'],['#969acc','#565689'],['#9aa0b0','#686e86'],['#a39a96','#6d6470'],['#94815c','#64533f'],['#5fc046','#2f8546'],['#c3cad8','#868ea6'],['#8a4a34','#56303a']];   // the first twelve are the kits'
const OFFER=[3,-3,3,-1,-1,6,1,-6,7,6,-4,-4,-1,0,1,5,-7,-4];   // how far each body sits below (or above) the usual line
const I='301832',CREAM='fff3d8',PINK='ff999c',ROSE='c45169',GOLD='ffb632',BLACK='38253b';
const BIRD=[3,7,10,11,16],HOOF=[1,2,17];
function tail(j,c){const {B,P,D,F,path,f,s,wind}=c;
 if(j===0){path(f,1,-5,3,-10,6,-15,3+wind);D(-16,2+wind,1,BLACK)}
 if(j===1||j===12||j===13||j===17){path(f,j===1?1:0,-9,-2,-13,2,-13,7+wind);D(-13,9+wind,2,I);D(-13,9+wind,1,j===1?BLACK:s)}
 if(j===2){path(f,0,-9,-2,-12,-8,-12,-15+wind);D(-12,-16+wind,2,I);D(-12,-16+wind,1,BLACK)}
 if(j===3){P(I,-5,-2,-17,4+wind,-15,8+wind,-4,5);P(s,-5,0,-15,4+wind,-14,6+wind,-4,3);F(f,0,-7,1,-14,5+wind)}
 if(j===4){path(f,1,-9,0,-14,3,-16,-3,-14,-10+wind);for(const [x,y] of [[-15,1],[-16,-4]])B(x,y,3,2,BLACK);D(-14,-11+wind,1,CREAM)}
 if(j===5)path(f,0,-9,3,-13,5+wind);
 if(j===6){path(s,1,-10,-1,-13,4+wind)}
 if(j===7){P(I,-5,-3,-13,-1+wind,-12,4+wind,-4,3);P(f,-5,-1,-11,0+wind,-11,2+wind,-4,1);B(-12,1+wind,3,2,BLACK)}
 if(j===8){path(f,2,-8,0,-13,3,-17,0+wind);path(f,0,-16,0+wind,-18,-5+wind);for(const x of [-10,-14])B(x,0,1,4,'eed56f')}
 if(j===9)D(-9,2,2,f);
 if(j===10){for(let q=0;q<3;q++)path(BLACK,1,-6,q-1,-13,2+q*2+wind);D(-14,6+wind,1,'565689')}
 if(j===11){P(I,-5,-2,-14,2+wind,-13,6+wind,-4,4);P(s,-5,0,-12,3+wind,-12,4+wind,-4,2)}
 if(j===14){path(f,1,-8,-3,-12,-9,-15,-8,-16,0+wind);D(-9,2,3,ROSE);D(-9,1,1,PINK)}
 if(j===15){path(f,1,-7,2,-13,5,-17,1,-14,-4,-10,-2,-12,1)}
 if(j===16){path(s,0,-5,0,-15,6+wind);path(BLACK,0,-5,1,-17,9+wind);D(-17,9+wind,1,CREAM)}
}
function leg(j,x,far,front,c){const {B,D,F,path,f,s,t,down,walk,peak,action,power}=c;
 const ph=(t+(far?3:0)+(front?3:0))%6,sw=walk?[2,0,-2,-2,0,2][ph]:0,lift=walk?[0,0,0,1,3,1][ph]:0,strike=front&&!far&&(peak||action);
 const z=43-c.Y-lift-(strike?5:0),e=x+sw+(strike?4:0)+(down?(front?3:-3):0),col=far?s:f;
 if(BIRD.includes(j)){const lc=j===7?'f58ba0':j===10?BLACK:j===11?'736985':j===16?'e39a6a':'b0a0a0',w=j===16||j===3?1:0;
  if(j===16)path(BLACK,2,x,3,x,Math.max(4,z-11));path(lc,w,x,3,x-(z>14?2:1),Math.floor(z/2)+1,e,z-2);F(I,1,e-1,z-1,e+4,z-1);F(lc,0,e-1,z-1,e+4,z-1);return}
 if(j===6||j===12||j===13){const h=j===12?3:2;path(col,h,x,1,e,z-h-1);B(e-h,z-2,2*h+1,2,I);for(let q=0;q<h;q++)B(e-h+1+q*2,z-2,1,1,CREAM);return}
 if(j===8||j===15){path(col,1,x,1,x+(front?4:-4),Math.max(2,z-6),e+(front?1:-1),z-2);F(I,1,e,z-1,e+3,z-1);F(j===15?f:s,0,e,z-1,e+3,z-1);return}
 if(j===9){if(!front){D(x,1,6,I);D(x,1,5,col)}path(col,1,x,3,e,z-2);F(I,1,e-1,z-1,e+4,z-1);F(col,0,e-1,z-1,e+4,z-1);return}
 path(col,j===5?0:1,x,1,x+(front?0:-1),Math.floor(z/2),e,z-2);
 if(HOOF.includes(j)){if(j!==2)for(let y=4;y<z-4;y+=4)B(Math.round(x+(e-x)*y/z)-1,y,3,2,j===1?BLACK:CREAM);B(e-1,z-2,4,2,BLACK);return}
 const foot=j===0?'8a6a3a':j===5?'f8c8b8':j===14?BLACK:CREAM;F(I,1,e-1,z-1,e+3,z-1);F(foot,0,e-1,z-1,e+3,z-1)}
function legs(j,front,c){const up=c.up,bird=BIRD.includes(j);
 const at=front?(up?[7,-2]:[11,5]):(up||bird?[4,-3]:[-3,-8]);leg(j,at[0],true,front,c);leg(j,at[1],false,front,c)}
function wing(j,c){const {P,F,f,s,walk,atk,skill,n}=c,up=(walk||skill||atk)?n(0,6,15,11,1,0):0;
 const tip=j===10||j===7||j===3?BLACK:s;
 P(I,-15,6-up,-12,-up,-5,-6,1,-6,4,-1,2,5,-6,8-up,-12,8-up);P(tip,-13,6-up,-11,1-up,-5,-4,1,0,-6,6-up,-11,7-up);
 P(f,-10,1-up,-5,-5,1,-5,3,-1,1,3,-4,4-up,-7,4-up);F(s,0,-6,1-up,-2,1,1,1);F(CREAM,0,-7,-2-up,-3,-4)}
function body(j,c){const {B,P,D,F,path,orb,f,s,down}=c;
 if(j===0){P(I,-7,6,-6,-7,-1,-15,7,-14,9,4,6,11,-4,11);P(f,-6,6,-5,-6,-1,-14,6,-13,8,4,5,10,-3,10);P(CREAM,2,-9,6,-8,7,3,4,8,1,4);F(s,0,-5,-3,-2,-3);F(s,0,-5,1,-2,1);F(s,0,-5,5,-2,5)}
 else if(j===5){path(f,6,-6,1,2,0,7,0);F(s,0,-9,-3,-8,2);F(s,0,-4,-4,-3,2);F(s,0,1,-5,2,1);F(s,1,-7,6,5,6)}
 else if(j===9){orb(-1,-1,12,f);D(1,4,7,'eed56f');F(s,0,-9,-5,-3,-8);F(s,0,-8,-1,-1,-6)}
 else if(j===8){path(f,4,-7,1,1,0,8,-2);F('eed56f',1,-6,4,6,3);for(const x of [-9,-4,1])B(x,-3,1,5,'eed56f')}
 else if(j===15){P(I,-11,4,-9,-4,-2,-10,6,-6,11,0,8,6,-6,7);P(f,-10,4,-8,-3,-2,-8,5,-5,10,0,7,5,-6,6);P(s,-9,4,6,3,5,5,-6,6);for(const x of [-7,-2,3])F('e8e060',0,x,-3,x-1,4)}
 else if(j===3){orb(-1,-1,11,f);D(1,1,8,s);P(f,2,-6,10,-2,7,6,1,7);F(CREAM,2,4,-9,9,-8)}
 else if(j===7){orb(-2,-2,9,f);D(-1,1,6,'ffb0b8');if(!down){path(f,1,4,-4,9,-7,6,-12,8,-16)}}
 else if(j===10){orb(-1,-1,10,f);D(0,2,7,CREAM);if(!down)path(BLACK,1,5,-5,8,-10,8,-14)}
 else if(j===11){orb(-1,-1,11,f);D(1,2,7,'a9b4c4');if(!down)path(f,3,5,-5,7,-12)}
 else if(j===16){orb(-1,-1,10,f);D(1,2,6,CREAM);if(!down)path(f,1,5,-5,8,-13)}
 else{const r={1:6,2:7,4:5,6:9,12:10,13:9,14:7,17:6}[j]||6,lift={12:3,6:1,13:2}[j]||0;
  path(f,r,-6,-lift,1,-1-lift,6,-1-lift);F(s,1,-9,r-3-lift,1,r-2-lift,8,r-3-lift);
  if(j===1||j===17||j===4)path(f,4,7,-3,9,-9);
  if(j===1)for(const x of [-10,-6,-2,2,6])P(BLACK,x,-5,x+2,-5,x+1,2,x,4);
  if(j===1)for(const y of [-5,-9])F(BLACK,0,6,y,12,y-1);
  if(j===2){P(BLACK,-8,-7,-5,-11,-2,-8,1,-12,3,-8,7,-11,9,-6);F(s,0,-6,1,-3,3)}
  if(j===4)for(const [x,y] of [[-9,-3],[-5,-4],[-1,-4],[3,-4],[-7,0],[-3,-1],[1,0],[5,-1],[7,-6],[-10,1]])B(x,y,2,2,BLACK);
  if(j===6){F('b58a9a',2,-6,7,6,7);F('b0a0bc',0,-9,-7,-2,-9)}
  if(j===12){F('bcc2d0',0,-9,-10,1,-12);F(s,0,-4,-2,-1,2)}
  if(j===13){F(s,0,-7,-9,-8,4);F(s,0,1,-10,2,4);F('c6beb8',0,-13,-6,-9,-10);for(const [x,y] of [[-4,-3],[-1,0],[5,-3]])B(x,y,1,1,'c6beb8')}
  if(j===14){P(s,-3,-8,8,-10,11,2,4,6,-1,1);F(f,1,1,-6,6,-7)}
  if(j===17){for(const y of [-3,0,3])F(CREAM,0,-12,y,-7,y-1)}}
}
function ears(j,c){const {B,P,D,F,path,orb,f,s,wind}=c;
 if(j===12){for(const d of [1,-1]){const x=d>0?6:-9;orb(x,-1,d>0?5:8,f);D(x-1,0,d>0?3:5,'c08a9a')}return}
 if([3,7,10,11].includes(j)){if(j===11)path(s,0,-5,-6,-9,-10);if(j===3)F(CREAM,2,-6,8,2,9);return}
 if(j===16){for(let q=0;q<4;q++){path(BLACK,0,-4,-5+q*2,-10-q%2*2,-10+q*4+wind)}return}
 if(j===15){P(I,-9,0,-9,-13,2,-7);P(f,-8,0,-8,-11,1,-6);F('e8e060',0,-7,-9,-7,-2);return}
 if(j===8||j===9||j===5){for(const d of [-1,1])B(d*7-1,-5,2,2,s);return}
 if(j===13||j===6){for(const d of [-1,1]){orb(6*d,-7,3,f);D(6*d,-7,1,PINK)}return}
 if(j===1||j===17){for(const d of [-1,1]){const x=5*d;P(I,x-3,-4,x+d*2,-14,x+3,-4);P(f,x-2,-5,x+d*2,-11,x+2,-5);P(j===17?BLACK:PINK,x-1,-5,x+d,-9,x+1,-5)}
  if(j===1)for(let q=0;q<4;q++)B(-8+q*2,-9-q%2,2,4,BLACK);if(j===17)for(const x of [-1,3]){B(x-1,-13,3,6,I);B(x,-12,1,5,s)}return}
 if(j===2){for(const d of [-1,1]){P(I,6*d-3,-4,10*d,-10,6*d+3,-3);P(f,6*d-1,-4,9*d,-8,6*d+1,-4)}F(BLACK,1,-3,-8,2,-9);return}
 for(const d of [-1,1]){const r=j===0?3:4;orb(7*d,-5,r,j===0?BLACK:f);D(7*d,-5,1,j===0?I:PINK)}
 if(j===14)for(let q=0;q<5;q++)F(s,1,-9,-6+q*3,-11,-5+q*3)}
function head(j,c){const {B,P,D,F,path,orb,f,s,peak,action,wind}=c,gape=peak||action?3:0;
 if(j===3){orb(0,0,7,'e3a08c');D(-1,-3,4,'f0c0a8');P(I,4,-2,12,0,14,8,10,7,8,4,3,6);P('ee9b30',5,-1,11,1,12,6,9,4,4,4);B(8,0,1,1,I);return}
 if(j===7){orb(0,0,6,f);P(I,4,-2,11,0,12,8,8,9,6,4,2,5);P('ffe593',5,-1,9,1,9,4,4,3);P(I,8,2,12,3,11,9,8,8);return}
 if(j===10){orb(0,0,7,BLACK);path('493055',1,5,2,11,4,14,10);return}
 if(j===11){orb(-1,-1,8,f);P(I,-1,1,7,-1,14,3,14,8,11,12+gape,-1,10+gape);P('dcb39d',0,2,7,0,13,4,12,8,0,7);P('ee9b30',0,8+gape,12,9+gape,10,11+gape,0,9+gape);B(12,8,2,3,I);F(I,0,3,2,4,2);return}
 if(j===16){orb(-1,-1,7,f);P('ee7a3c',-1,-4,7,-3,8,4,1,5);P(I,6,-1,13,1,14,6,10,5,5,5);P('c8caeb',7,0,12,2,12,4,6,4);return}
 if(j===12){orb(0,0,9,f);const y=gape*2;path(f,2,8,3,12,6-y,13,12-y*2,14,13-y*3);F(s,0,11,7-y,14,8-y);path(CREAM,0,5,7,10,10);B(1,6,4,1,I);return}
 if(j===13){path(f,7,-3,0,4,2);path(f,4,6,4,10,5);P(I,8,2,13,-10,15,4);P(CREAM,10,2,13,-7,13,3);P(I,3,-3,6,-10,8,-2);P(CREAM,4,-3,6,-7,7,-2);F(I,0,5,8,12,8);B(12,4,1,2,I);return}
 if(j===6){path(f,6,-3,-1,2,0);P(I,-1,2,10,0,15,4,15,11+gape,8,13+gape,-3,11+gape);P(f,0,3,10,1,14,5,14,10,8,11,-2,10);if(gape)P(ROSE,1,9,13,9,12,12,1,12);F(I,0,1,9,13,9);B(4,9,2,3,CREAM);B(10,9,2,3,CREAM);B(9,3,2,1,I);B(13,4,1,2,I);return}
 if(j===8){P(I,-9,-3,-4,-6,5,-4,14,1,14,6,4,8,-6,6);P(f,-8,-2,-4,-5,5,-3,13,2,13,4,4,6,-6,5);F('eed56f',0,-6,5,12,5);F(I,0,3,4,13,4);B(12,2,1,1,I);path(ROSE,0,12,6,Math.min(16,14+gape),8,16,6+wind);return}
 if(j===9){P(I,-12,0,-7,-6,6,-6,12,0,13,6,6,11+gape,-7,11+gape,-13,6);P(f,-11,0,-7,-5,6,-5,11,0,12,5,6,8,-7,8,-12,5);P('eed56f',-10,7,10,7,6,10+gape,-7,10+gape);F(I,0,-11,4,-5,6,5,6,11,4);B(-3,6,1,3,CREAM);B(4,6,1,3,CREAM);return}
 if(j===15){P(I,-9,-2,-4,-8,5,-6,13,1,12,7,3,8,-6,7);P(f,-8,-2,-4,-7,5,-5,12,2,11,6,3,7,-6,6);F('e8e060',0,-3,6,10,6);F(I,0,2,5,12,4);if(gape){path(PINK,1,10,5,16,4);D(17,4,1,ROSE)}return}
 if(j===5){orb(0,0,8,f);F(s,0,-5,-5,1,-6);orb(9,2,3,PINK);B(10,1,1,1,I);P(I,4,4,11,4,11,11,4,11);B(5,5,2,5,CREAM);B(8,5,2,5,CREAM);F(ROSE,0,2,4,10,4);return}
 if(j===14){orb(-1,-1,9,f);path(s,4,3,2,9,4);F('a99bc0',0,4,0,10,1);F(ROSE,1,5,3,9,3);orb(13,3,1,I);F(I,0,3,8,11,8);if(gape){B(4,8,7,4,ROSE);B(5,8,1,3,CREAM);B(9,8,1,3,CREAM)}return}
 if(j===2){path(f,7,-3,0,3,2);path(s,4,6,4,10,5);orb(13,4,2,'b88a8a');B(13,3,1,2,I);P(I,4,8,2,1,5,0,9,8);P(CREAM,5,7,3,2,5,2,8,7);P(I,9,9,12,1,15,0,14,8);P(CREAM,10,8,13,2,14,2,13,7);D(-3,6,2,s);D(1,8,1,s);return}
 orb(0,0,8,f);
 if(j===1){path(f,3,5,3,9,5);D(11,5,3,BLACK);B(11,3,1,1,'736985');for(const x of [-4,0,4])F(BLACK,0,x,-7,x+1,-3);F(BLACK,0,-7,2,-3,3);F(BLACK,0,-6,5,-1,5);F(I,0,6,8,11,8)}
 if(j===17){path(f,3,5,3,9,5);D(11,5,3,BLACK);P(CREAM,-5,2,3,3,5,7,-3,7);B(11,3,1,1,'736985');F(I,0,6,8,11,8);if(gape)path('565689',0,12,7,14,10)}
 if(j===0){P(I,2,1,13,2,13,6,3,8);P(CREAM,3,2,11,3,11,5,3,7);orb(12,3,1,I);D(-4,-1,4,BLACK);D(5,-1,3,BLACK);F(I,0,5,6,9,6)}
 if(j===4){D(3,4,5,CREAM);B(4,2,4,2,I);F(I,0,0,1,1,6);F(I,0,8,1,8,6);B(3,6,5,1,I);for(const [x,y] of [[-4,-6],[0,-7],[4,-6],[-6,-2]])B(x,y,1,1,BLACK);if(gape){B(2,7,6,3,ROSE);B(2,7,1,2,CREAM);B(7,7,1,2,CREAM)}}
}
window.AFCAST={names:NAMES,base:BASE,coats:COATS,offer:OFFER,birds:BIRD,neck:{1:-3,7:-5,10:-2,16:-3,17:-4,12:1,13:3,8:3,15:2,6:2,5:3},tail,legs,wing,body,ears,head};
})();
