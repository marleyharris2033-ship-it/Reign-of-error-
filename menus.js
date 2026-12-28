/* Reign of Error menus: War room, Gate, Records and Gene lab.
   Art, palette, layout and the 8px Press Start 2P glyphs come from Marley's menu kit (art/menus).
   index.html calls reignMenus(G) with the game's state and functions and gets back menuScreen(room). */
window.reignMenus=function(G){
const glyph={" ":[0,0,0,0,0,0,0,0],"!":[28,28,28,12,12,0,12,0],"\"":[54,54,54,0,0,0,0,0],"#":[54,127,54,54,54,127,54,0],"$":[8,62,11,62,104,63,8,0],"%":[70,37,19,8,100,82,49,0],"&":[14,27,27,14,91,51,126,0],"'":[12,12,12,0,0,0,0,0],"(":[48,24,12,12,12,24,48,0],")":[6,12,24,24,24,12,6,0],"*":[0,54,28,127,28,54,0,0],"+":[0,24,24,126,24,24,0,0],",":[0,0,0,0,0,12,12,6],"-":[0,0,0,126,0,0,0,0],".":[0,0,0,0,0,12,12,0],"/":[64,32,16,8,4,2,1,0],"0":[28,50,99,99,99,38,28,0],"1":[24,28,24,24,24,24,126,0],"2":[62,99,112,60,30,7,127,0],"3":[126,48,24,60,96,99,62,0],"4":[56,60,54,51,127,48,48,0],"5":[63,3,63,96,96,99,62,0],"6":[60,6,3,63,99,99,62,0],"7":[127,99,48,24,12,12,12,0],"8":[30,35,39,30,121,97,62,0],"9":[62,99,99,126,96,48,30,0],":":[0,12,12,0,12,12,0,0],";":[0,12,12,0,12,12,6,0],"<":[48,24,12,6,12,24,48,0],"=":[0,0,127,0,127,0,0,0],">":[6,12,24,48,24,12,6,0],"?":[62,127,99,48,28,0,28,0],"@":[62,65,93,85,125,1,62,0],"A":[28,54,99,99,127,99,99,0],"B":[63,99,99,63,99,99,63,0],"C":[60,102,3,3,3,102,60,0],"D":[31,51,99,99,99,51,31,0],"E":[127,3,3,63,3,3,127,0],"F":[127,3,3,63,3,3,3,0],"G":[124,6,3,115,99,102,124,0],"H":[99,99,99,127,99,99,99,0],"I":[126,24,24,24,24,24,126,0],"J":[96,96,96,96,96,99,62,0],"K":[99,51,27,15,31,59,115,0],"L":[6,6,6,6,6,6,126,0],"M":[99,119,127,107,107,99,99,0],"N":[99,103,111,123,115,99,99,0],"O":[62,99,99,99,99,99,62,0],"P":[63,99,99,99,63,3,3,0],"Q":[62,99,99,99,123,51,94,0],"R":[63,99,99,115,31,59,115,0],"S":[62,99,3,62,96,99,62,0],"T":[126,24,24,24,24,24,24,0],"U":[99,99,99,99,99,99,62,0],"V":[99,99,99,119,62,28,8,0],"W":[107,107,107,107,127,119,34,0],"X":[99,99,54,28,54,99,99,0],"Y":[102,102,102,60,24,24,24,0],"Z":[127,112,56,28,14,7,127,0],"[":[60,12,12,12,12,12,60,0],"\\":[1,2,4,8,16,32,64,0],"]":[30,24,24,24,24,24,30,0],"^":[28,54,0,0,0,0,0,0],"_":[0,0,0,0,0,0,0,127],"`":[8,16,0,0,0,0,0,0],"a":[0,0,62,96,126,99,126,0],"b":[3,3,63,99,99,99,62,0],"c":[0,0,126,3,3,3,126,0],"d":[96,96,126,99,99,99,126,0],"e":[0,0,62,99,127,3,62,0],"f":[112,24,126,24,24,24,24,0],"g":[0,0,126,99,99,126,96,62],"h":[3,3,63,99,99,99,99,0],"i":[24,0,28,24,24,24,126,0],"j":[48,0,56,48,48,48,48,30],"k":[3,3,99,51,31,51,99,0],"l":[28,24,24,24,24,24,126,0],"m":[0,0,63,109,109,109,109,0],"n":[0,0,63,99,99,99,99,0],"o":[0,0,62,99,99,99,62,0],"p":[0,0,63,99,99,63,3,3],"q":[0,0,126,99,99,126,96,96],"r":[0,0,118,14,6,6,6,0],"s":[0,0,62,3,62,96,63,0],"t":[24,24,126,24,24,24,24,0],"u":[0,0,99,99,99,99,126,0],"v":[0,0,102,102,102,60,24,0],"w":[0,0,107,107,107,107,54,0],"x":[0,0,99,54,28,54,99,0],"y":[0,0,99,99,99,126,96,62],"z":[0,0,127,56,28,14,127,0],"{":[48,24,24,12,24,24,48,0],"|":[24,24,24,24,24,24,24,0],"}":[6,12,12,24,12,12,6,0],"~":[0,0,14,93,56,0,0,0],"\u00a3":[60,102,6,63,6,6,127,0]};
const palette=["#120e21", "#20142d", "#301832", "#372943", "#2a1838", "#493055", "#53435d", "#736985", "#987289", "#565689", "#969acc", "#a99bc0", "#c2bbe2", "#c8caeb", "#784344", "#af7557", "#dcb39d", "#e3967e", "#fff3d8", "#ee9b30", "#ef843e", "#ffb632", "#eeba62", "#ffe593", "#efe345", "#601938", "#6e203e", "#a62a4f", "#c45169", "#ea5058", "#bd5135", "#ad6086", "#dc779d", "#ff999c", "#46c7ac", "#9658b9", "#173d33", "#2b6b45", "#4fa04a", "#9bd34e", "#1d2447", "#2c4f7a", "#5fd3e8", "#3d2433", "#6b3f2f", "#9c6a43", "#3b1f5c", "#5a2e6e", "#6a3a9a", "#7d4596", "#c48ce0", "#f2d0f5"];

const {CL,TR,baseStats,lookOf,inKennel,breedOdds,ensureDen,ensureOffers,saveBank,header,scr,homeScreen,animalSheet,beginRun,onyxSays,$}=G
const [night,plum,ink,shade,deep,metal,slate,grey,mauve,indigo,blue,lilac,pale,ice,brown,tan,paper,salmon,cream,ochre,orange,gold,trim,lemon,yellow,wine,ox,ruby,rose,danger,rust,berry,pink,blush,teal,purple,pine,leaf,grass,lime,navy,ocean,cyan,darkwood,wood,oak,violet,grape,iris,orchid,lavender,light]=palette
const W=224,H=354,LABH=473,TRAP_H=360,RECH=384,MEDH=425,DISPH=439,round=Math.round,floor=Math.floor,sin=Math.sin
let g=null,K=1
/* The gene lab cabinet is 473 tall; when the phone is a little shorter its decorative foot (30 px) is cropped rather than shrinking the lot. */
const wideCap=()=>Math.min(document.documentElement.clientWidth||innerWidth,Wide.cap(560))
const availH=()=>{if(Wide.on)return LABH-30;const avW=wideCap(),top=cvs?cvs.getBoundingClientRect().top+scrollY:0;return floor(Math.max(300,innerHeight-top)*W/avW)}
const BASEH=()=>room===5?DISPH:room===4?MEDH:room===3?Math.max(LABH-30,Math.min(LABH,availH())):room===2?RECH:room===1?TRAP_H:H
/* Tall phones: the rooms grow downwards to fill the screen (Marley: too much black space at the bottom).
   E is the extra height in menu pixels for the room on show; each room spends it on something useful. */
let E=0
const XMIN=[49,44,60,92,0,0],XMAX=[98,110,100,104,0,0]
function spare(){const avW=wideCap(),top=cvs?cvs.getBoundingClientRect().top+scrollY:0
 return floor(Math.max(300,innerHeight-top)*W/avW)-BASEH()}
function extra(){const r=room;if(r===4)return 30;if(r>4)return 0
 if(r===0)return 0
 if(r===3)return 0
 if(Wide.on)return XMAX[r]   // sideways there is always room for the extra panel: it goes on the right
 const s=spare();if(s<XMIN[r])return 0
 return r===0?Math.min(XMAX[0],floor(s/49)*49):Math.min(s,XMAX[r])}
/* The War Room spends its spare height on taller cards and more room between the rows. */
const WARX=()=>Wide.on?0:Math.max(0,Math.min(48,availH()-424))
const HR=()=>room===0?424+WARX():BASEH()+E

/* Drawing helpers, from the kit's scenes.js */
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
function line(x,y,X,Y,c,w=1){const n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))));for(let j=0;j<=n;j++)rect(x+(X-x)*j/n,y+(Y-y)*j/n,w,w,c)}
function ellipse(x,y,w,h,c){for(let j=-h;j<=h;j++){const a=round(w*Math.sqrt(1-(j/h)**2));rect(x-a,y+j,a*2+1,1,c)}}
function box(x,y,w,h,c,l=c,s=c,edge=ink){rect(x-1,y-1,w+2,h+2,edge);rect(x,y,w,h,c);rect(x,y,w,1,l);rect(x,y,1,h,l);rect(x+w-1,y,1,h,s);rect(x,y+h-1,w,1,s)}
function spark(x,y,n,c){if(n<1)return;rect(x,y-n,1,2*n+1,c);rect(x-n,y,2*n+1,1,c);if(n>2)rect(x-1,y-1,3,3,cream)}
function txt(str,x,y,c=cream,z=1,align=0){str=String(str);x-=str.length*4*z*align;for(const ch of str){const bits=glyph[ch]||glyph['?'];bits.forEach((row,j)=>{for(let i=0;i<8;i++)if(row&(1<<i))rect(x+i*z,y+j*z,z,z,c)});x+=8*z}}
/* Fit a name into a width in pixels (8 px per character). Names lose whole words, never the end of one: "Derek (Under Patio)" is
   Derek and "Damien Cumblespunk" is Damien, "Jerry's Remains" is Jerry. Only a single word that is itself too long is cut, with a dash. */
const WEAK=/^(the|of|a|an|and|in|on|under|from|to|de|von|van|le|la|mr|mrs|miss|dr|doctor|sir|lord|lady|captain|detective|inspector|sergeant|professor|princess|duchess|uncle|auntie|reverend|saint|big|little|old|second|first|not|do|why|sadly|pc|bad|&)$/i
function shortName(str,n){str=String(str);if(str.length<=n)return str
 str=str.replace(/\s*[("“].*$/,'')||str;if(str.length<=n)return str
 const words=str.split(/\s+/),out=[];for(const w of words){if(out.concat(w).join(' ').length>n)break;out.push(w)}
 while(out.length&&WEAK.test(out[out.length-1].replace(/\W+$/,'')))out.pop()
 if(out.length)return out.join(' ').replace(/([’']s|[,.:;-]+)$/,'')
 const w=words.find(w=>w.length<=n&&w.length>2&&!WEAK.test(w.replace(/\W+$/,'')));if(w)return w.replace(/([’']s|[,.:;-]+)$/,'')
 return words[0].slice(0,Math.max(1,n-1))+'-'}
window.shortName=shortName
/* The largest size, in whole device pixels, at which n letters fit px; never under two thirds. */
function sizeFor(n,px){let j=K;const low=Math.ceil(K*.66);while(j>low&&n*8*j/K>px)j--;return j/K}
/* A name in px of room: the type shrinks before any of the name is dropped. align 0 starts at x, .5 centres on it. */
function nameTxt(str,x,y,px,c,align=0){const l=shortName(str,floor(px/8*K/Math.ceil(K*.66))),z=sizeFor(l.length,px);ptxt(l,x+(.5-align)*l.length*8*z,y+(z<1?1:0),c,z)}
function fit(str,px){return shortName(str,floor(px/8))}

/* Animated rooms: Marley's pre-drawn loops, 12 columns of 224x160 frames. Stills for reduced motion. */
const ROOMS=[['WAR ROOM','War-room',72],['STRAY TRAP','Gate',120],['RECORDS','Records',144],['GENE LAB','Gene-lab',120]]
const TABS=['Squad','Gate','Files','Lab']
const ART=ROOMS.map(([,n,frames])=>{const loop=new Image(),still=new Image();if(n==='War-room')return {loop,still,frames};loop.src='art/menus/'+n+'-loop.png';still.src='art/menus/'+n+'-background.png';return{loop,still,frames}})
const CLS_COL={brawler:ruby,slinger:ocean,stalker:purple,quack:leaf,bouncer:grey}
const CLS_KEYS=['brawler','slinger','stalker','quack']

let room=0,tick=0,buttons=[],still=false
const S={page:0,on:null,gate:0,joined:null,file:0,par:[0,1],report:false,splice:false,keep:-1,from:0,god:false,msg:null}

function sheetFrame(a,t){return floor(t/2)%6}
const EU_SHORT={wildboar:'Boar',redsquirrel:'Squirrel',fenraftspider:'Spider',crocodile:'Croc'}
/* Short species label: the species for pure animals, Hybrid for the rest. */
function spName(a){const t=TR(a);return t.pure&&t.sp?EU_SHORT[t.sp]||t.sp[0].toUpperCase()+t.sp.slice(1):'Hybrid'}
/* Draw an animal's idle animation with its feet at (cx, footY). */
function drawAnimal(a,cx,footY,scale,t){
 const L=lookOf(a);if(!L||!L.img)return
 const m=L.m,f=sheetFrame(a,t),k=L.flock?scale/2:scale
 g.imageSmoothingEnabled=false
 if(L.rig&&t&&!still){Anim.draw(g,L,round(cx),round(footY),k,{who:a});return}
 g.drawImage(L.img,f*m.w,0,m.w,m.h,round(cx-m.cx*k),round(footY-m.gy*k),m.w*k,m.h*k)
}

function panel(x,y,w,h){rect(x-1,y-1,w+2,h+2,ink);rect(x,y,w,h,trim);rect(x+1,y+1,w-2,h-2,plum)}
function hit(x,y,w,h,fn){buttons.push({x,y,w,h,fn})}
function button(x,y,w,h,label,fn,active=true){
 panel(x,y,w,h)
 if(active){rect(x+2,y+2,w-4,h-4,gold);rect(x+2,y+2,w-4,2,lemon);rect(x+2,y+h-5,w-4,3,orange)}
 txt(label,x+w/2,y+(h-8)/2,active?plum:lilac,1,1)
 if(fn)hit(x,y,w,h,fn)
}
function arrow(x,y,d,fn){for(let i=0;i<6;i++)rect(x+(i-3)*d,y+i-5,2,11-i*2,gold);hit(x-14,y-13,28,26,fn)}
function stars(n,x,y){for(let i=0;i<n;i++){const u=x-i*9;rect(u-1,y-3,3,7,gold);rect(u-3,y-1,7,3,gold);rect(u,y,1,1,lemon)}}

function helmBar(){
 rect(0,0,W,24,plum);rect(0,23,W,1,trim)
 for(let i=0;i<5;i++)rect(10+i,12-i,1,1+i*2,gold)
 txt('BACK',18,8,cream);hit(0,0,60,24,()=>homeScreen())
 funds(8)
}
/* Day, £ and GM share the strip beside BACK evenly, whatever they add up to. */
function funds(y){
 const bits=[['DAY '+G.BANK.day,lilac],['£'+G.BANK.pounds,gold],[G.BANK.gm+' GM',teal]],n=bits.reduce((t,[s])=>t+s.length,0),z=sizeFor(n+1.5,150),gap=(150-n*8*z)/2
 let x=66;for(const [s,c] of bits){ptxt(s,x+s.length*4*z,y+(z<1?1:0),c,z);x+=s.length*8*z+gap}}
function helm(){
 helmBar()
 rect(0,160,W,194,night);rect(0,161,W,2,oak);rect(0,164,W,1,trim)
 for(const d of [-1,1]){const x=112+79*d;for(let i=0;i<19;i++)rect(x+(i-9)*d,157+floor(Math.abs(i-9)*.35),2,22,wine);rect(x-5,160,10,15,ruby)}
 panel(38,150,148,29);txt(ROOMS[room][0],112,158,gold,2,1)
 for(const x of [24,200]){ellipse(x,164,6,6,ink);ellipse(x,164,4,4,oak);spark(x,164,3,trim)}
}
function navigation(){
 rect(0,354,W,46,plum);rect(0,354,W,1,trim)
 for(let i=0;i<4;i++){
  const x=28+56*i,y=372,c=i===room?gold:lilac
  if(i===room){rect(x-27,355,54,45,shade);rect(x-27,355,54,3,c)}
  if(i===0){for(const d of [-1,1]){line(x-d*6,y-7,x+d*5,y+4,c,2);line(x+d*6,y+1,x+d*2,y+5,orange,2);line(x+d*5,y+4,x+d*7,y+6,oak,2)}}
  if(i===1){for(let n=-2;n<=2;n++)rect(x+n*4-1,y-5,3,12,c);rect(x-9,y-3,19,2,grey);rect(x-9,y+3,19,2,grey);rect(x-9,y-7,3,2,c);rect(x+7,y-7,3,2,c)}
  if(i===2){rect(x-8,y-6,8,4,c);rect(x-8,y-4,17,11,c);rect(x-6,y-2,13,2,plum);rect(x-7,y+1,15,5,i===room?ochre:grey)}
  if(i===3){box(x-3,y-7,7,7,c,c,c);rect(x-1,y-6,3,6,plum);for(let j=0;j<8;j++)rect(x-3-j*.65,y-1+j,7+j*1.3,1,j<3?c:teal);rect(x-1,y+3,2,2,cream)}
  txt(TABS[i],x,385,i===room?gold:cream,1,1)
  hit(x-28,355,56,45,()=>{room=i;S.report=false;S.msg=null})
 }
}

/* ---- War room: pick the squad ---- */
function squadPool(){return G.fitPool()}
const bunker=new Image()
bunker.onload=()=>{if(cvs&&room===0)draw()}
bunker.src='art/menus/war-hq.png'
let team=null,slot=0,view='',page=0
function warRoom(){
 const pool=squadPool(),t=still?0:tick
 if(!team||team.some(a=>a&&!pool.includes(a))||(!team.some(Boolean)&&pool.length)){
  team=Array.from({length:4},(_,i)=>pool[i]||null);slot=0;view=''
 }
 const a=team[slot],sq=team.filter(Boolean),bench=pool.filter(b=>!sq.includes(b))
 const mint='#74f9cd',red='#ff999c',steel='#44385f'
 function key(x,y,w,label,fn,bright=false){
  box(x,y,w,26,bright?gold:steel,bright?lemon:blue,bright?orange:deep,night)
  rect(x+1,y+23,w-2,2,bright?ochre:shade)
  txt(label,x+w/2,y+9,bright?night:fn?cream:grey,1,1)
  if(fn)hit(x-1,y-1,w+2,28,fn)
 }
 const ex=WARX(),cy=floor(ex/4),low=2*cy+floor((ex-2*cy)/2)
 rect(0,0,W,424+ex,night)
 if(bunker.naturalWidth)g.drawImage(bunker,0,24,224,150)
 const track=[[73,75],[91,65],[109,68],[127,75],[146,67]]
 for(let i=0;i<4;i++){
  const [x,y]=track[i],[u,v]=track[i+1]
  for(let j=0;j<6;j++)rect(x+(u-x)*j/6,y+(v-y)*j/6,2,1,plum)
 }
 track.forEach(([x,y],i)=>{
  if(i===4){g.globalAlpha=.5;ellipse(x,y,5+t%6,5+t%6,wine);g.globalAlpha=1}
  ellipse(x,y,4,4,night);ellipse(x,y,2,2,i===4?danger:gold);rect(x-1,y-1,2,2,cream)
 })
 line(31,117,31+3*sin(t*.6),114,ruby)
 team.forEach((b,i)=>{
  const x=34+i*52
  if(b)drawAnimal(b,x,158,1,t+i*3)
  else txt('+',x,141,cream,1,1)
  if(i===slot)for(let j=0;j<5;j++)rect(x-4+j,109+j+round(sin(t*.5)),9-2*j,1,gold)
  hit(x-25,102,51,71,()=>{slot=i;view=b?'':'bench';page=0})
 })
 rect(0,0,W,24,plum);rect(0,23,W,1,trim)
 txt('< BACK',6,8,cream);hit(0,0,58,24,homeScreen)
 ptxt('WAR ROOM',112,6,gold,1.5,night);ptxt('DAY '+G.BANK.day,193,9,pale,.75)
 rect(0,173,W,1,trim);rect(0,174,W,23,deep)
 txt('FIELD TEAM',8,182,cream);txt(sq.length+'/4',184,182,mint,1,2)
 for(let i=0;i<4;i++)rect(190+i*7,181,5,9,team[i]?mint:slate)
 team.forEach((b,i)=>{
  const x=6+i%2*108,y=199+Math.floor(i/2)*(53+cy),on=i===slot
  box(x,y,104,49+cy,on?gold:slate,on?lemon:mauve,on?orange:metal,night)
  rect(x+2,y+2,100,45+cy,on?'#48283d':plum)
  if(b){
   const risk=G.feralRisk(b.runs,b)
   nameTxt(b.name,x+6,y+7,70,on?lemon:cream)
   ptxt('L'+G.alv(b),x+86,y+7,pale,.75)
   rect(x+6,y+20+floor(cy/2),4,8,CLS_COL[b.cls]||blue)
   ptxt(CL[b.cls].n, x+16+CL[b.cls].n.length*3,y+21+floor(cy/2),ice,.75)
   ptxt('FERAL '+risk+'%',x+35,y+35+cy,risk?red:mint,.75)
   for(let j=0;j<3;j++)rect(x+74+j*8,y+34+cy,6,7,j<b.runs?orange:slate)
  }else txt('+ ADD',x+52,y+21+floor(cy/2),lilac,1,1)
  hit(x,y,104,49+cy,()=>{slot=i;view=b?'':'bench';page=0})
 })
 if(a){
  const c=CL[a.cls],aff=TR(a).aff===a.cls
  {const l=a.name+'  /  '+a.runs+' OF 3 RUNS';ptxt(l,112,311+low,cream,fitz(l,208))}
  ptxt(c.abs.map(k=>G.AB[k].n).join(' + '),112,326+low,ice,.75)
  key(6,342+low,70,'CLASS',()=>view='class')
  key(80,342+low,60,'SWAP',bench.length?()=>{page=0;view='bench'}:null)
  key(144,342+low,74,'REMOVE',sq.length>1?()=>{team[slot]=null}:null)
 }else{
  ptxt(bench.length?'OPEN POSITION':'NO RESERVES',112,317+low,pale)
  key(6,342+low,212,'ADD ANIMAL',bench.length?()=>{page=0;view='bench'}:null)
 }
 ptxt(sq.length?(a&&TR(a).aff===a.cls?'CLASS AFFINITY +1 '+CL[a.cls].key.toUpperCase():G.BANK.den.some(G.resting)?'Back from surgery: '+G.BANK.den.filter(G.resting).length+' resting':'Choose your destination next'):'No eligible animals',112,378+low,lilac,.75)
 key(6,392+ex-(ex>12?4:0),212,'CAMPAIGN MAP  >',sq.length?()=>{stopMenu();beginRun(sq,false)}:null,!!sq.length)
 if(!view)return
 buttons=[];rect(0,174,W,250+ex,night)
 const classes=view==='class',list=classes?G.clsKeys():bench
 txt(classes?'ASSIGN CLASS':'RESERVES',8,184,gold)
 key(159,177,59,'CLOSE',()=>view='')
 const pages=Math.max(1,Math.ceil(list.length/5))
 list.slice(page*5,page*5+5).forEach((b,i)=>{
  const y=209+i*36
  box(7,y,210,32,plum,classes&&a.cls===b?gold:slate,metal)
  if(classes){
   const c=CL[b]
   txt(c.n,13,y+5,a.cls===b?gold:cream)
   if(TR(a).aff===b)ptxt('AFFINITY +1',173,y+6,mint,.75)
   const stats=Object.entries(c.tw).map(([n,v])=>(n==='luck'?'LCK':n.toUpperCase())+(v>0?'+':'')+v).join('  ')
   ptxt(stats,13+stats.length*3,y+19,ice,.75)
  }else{
   drawAnimal(b,28,y+28,.7,t+i)
   nameTxt(b.name,49,y+5,160,cream)
   const lv='LV '+G.alv(b)+'  '+CL[b.cls].n,risk=G.feralRisk(b.runs,b)
   ptxt(lv,49+lv.length*3,y+20,pale,.75)
   ptxt('RISK '+risk+'%',212-(6+String(risk).length)*3-3,y+20,risk?red:mint,.75)
  }
  hit(7,y,210,33,()=>{if(classes){a.cls=b;saveBank(G.BANK)}else team[slot]=b;view='';page=0})
 })
 if(pages>1){arrow(21,404,-1,()=>page=(page+pages-1)%pages);arrow(203,404,1,()=>page=(page+1)%pages);txt((page+1)+'/'+pages,112,400,cream,1,1)}
 else ptxt(classes?'Choose a class for '+fit(a.name,80):a?'Choose a replacement':'Choose an animal',112,400,pale,.75)
}
/* ---- Stray trap: today's strays (Marley's Stray-Trap kit; replaces the old Gate) ----
   Layout in menu pixels: top bar 0-24, the square backdrop 24-248, the metal panel 248-360.
   Kit coordinates are for a 1254 px backdrop and a 1774 px panel; SC and PC convert them. */
const TRAP={bg:new Image(),panel:new Image(),sheet:new Image()}
TRAP.bg.src='art/menus/trap.png';TRAP.panel.src='art/menus/trap-panel.png';TRAP.sheet.src='art/menus/trap-shutters.png';TRAP.dim=new Image();TRAP.dim.src='art/menus/trap-dim.png'
const SC=224/1254,PC=224/1774,TY=24,PY=248
/* The trap art is one art pixel per game pixel, the same size as the animals' pixels. Bays sit on whole pixels. */
const BAYS=[30,88,147].map(x=>({x,y:TY+126,w:47,h:59}))
/* Sign bulbs in order round the board (clockwise from top left), then the lamp above each bay; backdrop pixels. */
const SIGN_BULBS=[[39,76],[56,64],[75,61],[93,59],[112,58],[130,59],[148,61],[166,64],[184,76],[179,89],[162,93],[143,91],[122,90],[96,90],[78,91],[61,93],[43,89]]
const BAY_LAMPS=[[54,110],[112,110],[170,110]]
/* What the sign says. FREE FOOD is Marley's; the rest are bait. Two short lines or one. */
const SIGNS=[['FREE FOOD'],['FREE FOOD','NO CATCH'],['FREE FOOD','NOT A TRAP'],['FREE KEBAB'],['FREE FOOD','ASK NO QUESTIONS'],['TOTALLY SAFE','FREE FOOD'],['FREE BIN JUICE'],['FREE FOOD','NO VETS INSIDE'],['ALL YOU CAN EAT','NO EXIT'],['FREE SAUSAGE','JUST WALK IN'],['FREE FOOD','IGNORE SCREAMS'],['FREE FOOD','TERMS APPLY'],['YOUR MUM IS HERE','AND FREE FOOD'],['FREE FOOD','OWNERS WELCOME']]
/* Each bay's shutter has its own frame: 0-17 closing, 17 shut, 18-36 opening, 36 open. */
const T={shut:[17,17,17],goal:[0,0,0],wait:[0,0,0],last:0,show:null,day:-1,born:0}
function trapEnter(){
 const open=!G.BANK.offers.taken&&(G.BANK.offers.list||[]).length>0
 T.show=open?G.BANK.offers.list.slice(0,3):null
 T.shut=[17,17,17];T.goal=[open?1:0,open?1:0,open?1:0];T.wait=[300,550,800];T.last=performance.now();T.born=T.last
 if(open)S.gate=Math.min(S.gate,T.show.length-1)
}
function trapBusy(){if(room===1&&S.joined&&!still&&performance.now()-T.reveal<2600)return true;return room===1&&T.shut.some((f,i)=>T.goal[i]?f!==36:f!==17)}
function trapStep(){
 const now=performance.now(),dt=Math.min(200,now-T.last);T.last=now
 for(let i=0;i<3;i++){
  if(T.wait[i]>0){T.wait[i]-=dt;continue}
  const speed=T.goal[i]?30:60          // opens at the kit's 30 fps, slams shut twice as fast
  let f=T.shut[i]
  if(T.goal[i]){if(f===17)f=18;if(f<18)f=18+Math.round((17-f)*18/17);f=Math.min(36,f+dt*speed/1000)}
  else{if(f===36)f=0;if(f>=18)f=Math.round((36-f)*17/18);f=Math.min(17,f+dt*speed/1000)}
  T.shut[i]=f
 }
}
/* Pixel text at any size that lands on whole device pixels: z is menu pixels per glyph pixel. */
function ptxt(str,cx,y,c,z=1,shade=null){
 str=String(str);const snap=v=>Math.round(v*K)/K;z=Math.max(1,Math.round(z*K))/K
 const put=(ox,oy,col)=>{g.fillStyle=col;let x=snap(cx-str.length*4*z)+ox
  for(const ch of str){const bits=glyph[ch]||glyph['?'];for(let j=0;j<8;j++){const row=bits[j];if(row)for(let i=0;i<8;i++)if(row&(1<<i))g.fillRect(x+i*z,snap(y)+oy+j*z,z,z)}x+=8*z}}
 if(shade){put(z,z,shade);put(0,z,shade);put(z,0,shade)}
 put(0,0,c)
}
const fitz=(str,px)=>{const n=String(str).length*8;return n<=px?1:n*5/6<=px?5/6:n*2/3<=px?2/3:.5}
/* The plate between the trap and the panel on tall phones: the chosen stray's other stats and its quirks. */
function trapPlate(){
 const y=249,h=E-2;panel(6,y,212,h)
 const offers=T.show||[],open=!G.BANK.offers.taken&&offers.length>0,a=S.joined||(open?offers[S.gate]:null)
 if(!a){const n=G.BANK.den.length,r=(G.BANK.retired||[]).length,m=y+floor(h/2);txt('ARMY '+n,112,m-10,cream,1,1);txt('RETIRED '+r,112,m+3,lilac,1,1);return}
 const st=baseStats(a);let ly=y+7
 ;[['SPD',st.spd,43,gold],['MOV',st.mov,112,grass],['LCK',st.luck,181,pink]].forEach(([k,v,cx,c])=>{const t=k+' '+v,x=round(cx-t.length*4);txt(k,x,ly,c);txt(v,x+(k.length+1)*8,ly,cream)})
 ly+=13;rect(12,ly-3,200,1,metal);ly+=3
 /* full size if every quirk fits; otherwise smaller type, so that the end of a sentence is never lost */
 const room=y+h-4-ly
 for(const z of [1,sizeFor(99,1)]){
  const L=[],step=z<1?9:11;(a.quirks||[]).forEach(q=>{L.push([q,gold]);if(G.QK[q])wrap(G.QK[q].d,floor(24/z)).forEach(l=>L.push([' '+l,lilac]))})
  if(!L.length)L.push(['No quirks',lilac])
  if(L.length*step>room&&z===1&&K>2)continue
  L.slice(0,floor(room/step)).forEach(([l,c],i)=>ptxt(l,14+l.length*4*z,ly+i*step,c,z));break
 }
}
/* Stray Trap recruit reveal (Marley's Trap-Recruit kit, 2026-12-21): presentation only, the animal is already paid for and saved */
// Stray Trap, presentation only. S.joined is already paid for and saved.
function trapReveal(a){
 const ms=still?4000:performance.now()-T.reveal
 const unit=x=>Math.max(0,Math.min(1,x)),p=unit((ms-130)/760),ease=p*p*(3-2*p)
 const x=round(112+(BAYS[S.gate].x+24-112)*(1-ease)),y=round(209+29*ease)
 g.save()
 g.globalAlpha=.58*ease;rect(0,124,224,124,night);g.globalAlpha=1
 const L=lookOf(a)
 if(L&&L.img){
  const m=L.m,k=(1+round(ease*8)/8)/(L.flock?2:1)
  const walk=p>0&&p<1&&!L.flock&&L.img.height>=2*m.h
  const f=walk?floor(ms/75)%6:sheetFrame(a,still?0:tick)
  g.save();if(S.gate===2&&p>0){g.translate(x*2,0);g.scale(-1,1)}
  if(L.rig&&!still)Anim.draw(g,L,x,round(y-5*Math.abs(sin(p*Math.PI*3))),k,{who:a,gait:p>0&&p<1?'walk':null})
  else g.drawImage(L.img,f*m.w,walk?m.h:0,m.w,m.h,round(x-m.cx*k),round(y-m.gy*k-5*Math.abs(sin(p*Math.PI*3))),m.w*k,m.h*k)
  g.restore()
 }
 for(let j=0;j<52;j++){
  const u=(ms-790-(j*73%320))/1290
  if(u<0||u>1)continue
  const xx=112+(j%2?1:-1)*(24+u*(24+j*37%65))+4*sin(j+u*13)
  const yy=206-(200+j*47%136)*u+348*u*u
  if(yy<126||yy>244)continue
  rect(round(xx),round(yy),1+round(Math.abs(sin(j+u*15))*2),2,[teal,gold,rose,cream,blue][j%5])
 }
 const n=a.star||1
 for(let j=0;j<n;j++){
  const u=unit((ms-850-j*135)/230)
  if(!u)continue
  const cx=112+22*(j-(n-1)/2),cy=137+round((1-u)*14-4*sin(u*Math.PI))
  const rows=[1,1,2,2,8,7,6,5,4,4,5,5,5,6,6]
  for(let d=1;d>=0;d--)rows.forEach((w,r)=>{
   const hole=Math.max(0,(r-10)*1.5),col=d?ink:r<5?lemon:r<10?gold:orange
   for(let i=-w-d;i<=w+d;i++)if(Math.abs(i)>=hole-d)rect(cx+i,cy+r-7-d,1,1+2*d,col)
  })
  if(u<1)spark(cx+8,cy-6,3,cream)
 }
 g.restore()
 const bottom=HR(),st=baseStats(a),q=(a.quirks||[]),name=a.name.toUpperCase()
 box(3,249,218,bottom-251,plum,metal,shade)
 for(const xx of [7,213])for(const yy of [253,bottom-9])box(xx,yy,4,4,metal,lilac,shade)
 const title=S.born&&S.born.pa?'Born to '+S.born.pa:(a.hybrid?'Rare hybrid':TR(a).n)+' / '+CL[a.cls].n
 const row=281+round(E*.30)
 ptxt(name,112,254+round(E*.07),cream,name.length<=14?1.5:fitz(name,180),ink)
 ptxt(title,112,270+round(E*.17),gold,fitz(title,192))
 const h=24+round(E*.14)
 box(10,row,204,h,night,shade,metal)
 ;[['HP',st.hp,teal],['ATK',st.atk,rose],['DEF',st.def,blue],['SPD',st.spd,gold],['MOV',st.mov,grass],['LCK',st.luck,pink]].forEach(([label,v,c],j)=>{
  const cx=27+34*j
  if(j)rect(cx-17,row+4,1,h-8,metal)
  ptxt(label,cx,row+3+round(E*.03),c)
  if(ms>=300+j*80)ptxt(v,cx,row+h-10-round(E*.03),cream)
 })
 const top=row+h+5
 if(ms>=740){
  if(E>=80&&q.length&&q.reduce((s,k)=>s+19+10*wrap(G.QK[k]?.d||'',24).length,0)<=bottom-37-top){
   let yy=top+3
   for(const k of q){
    if(yy+9>bottom-37)break
    ptxt(k,112,yy,gold);yy+=12
    const lines=wrap(G.QK[k]?.d||'',24)
    for(const l of lines){
     if(yy+9>bottom-37)break
     ptxt(l,112,yy,lilac);yy+=10
    }
    yy+=7
   }
  }else{
   const traits=q.join(' / ')||'No quirks'
   ptxt(fit(traits,376),112,round((top+bottom-44)/2),gold,fitz(traits,192))
  }
 }
 button(19,bottom-33,186,26,'OPEN THEIR FILE',()=>{S.file=Math.max(0,G.BANK.den.indexOf(a));S.joined=null;S.born=null;room=2})
}

function gateUI(){
 trapStep()
 g.imageSmoothingEnabled=false
 rect(0,0,W,TRAP_H+E,night)
 const PY=248+E
 if(E&&!S.joined)trapPlate()
 if(TRAP.bg.complete&&TRAP.bg.naturalWidth)g.drawImage(TRAP.bg,0,TY,224,224)
 const offers=T.show||[],open=!G.BANK.offers.taken&&offers.length>0,t=still?0:tick
 /* lights: the sign bulbs chase round the board, the red beacon flashes, and each bay lamp is lit only while its shutter is up.
    trap-dim.png is the same backdrop with every light off; patches of it are stamped over the lights that are off. */
 if(TRAP.dim.complete&&TRAP.dim.naturalWidth){const beat=still?0:Math.floor(performance.now()/260),off=(x,y,w,h)=>g.drawImage(TRAP.dim,x,y,w,h,x,TY+y,w,h)
  SIGN_BULBS.forEach((p,i)=>{if(!still&&(i+beat)%3===0)off(p[0]-4,p[1]-4,9,9)})
  BAY_LAMPS.forEach((p,i)=>{if(T.shut[i]===17||(open&&i===S.gate&&!still&&beat%2))off(p[0]-4,p[1]-4,9,9)})
  if(!still&&Math.floor(performance.now()/420)%2)off(156,31,19,16)}
 /* the strays stand in their bays, behind the shutters */
 offers.forEach((a,i)=>{const b=BAYS[i];if((S.joined&&i===S.gate)||T.shut[i]===17)return
  g.save();g.beginPath();g.rect(b.x,b.y,b.w,b.h);g.clip()
  drawAnimal(a,round(b.x+b.w/2),209,1,t+i*4)
  if(open&&i!==S.gate){g.globalAlpha=.42;rect(b.x,b.y,b.w,b.h,night);g.globalAlpha=1}
  g.restore()})
 if(TRAP.sheet.complete&&TRAP.sheet.naturalWidth)BAYS.forEach((b,i)=>{const f=Math.floor(T.shut[i]);g.drawImage(TRAP.sheet,(f%6)*47,Math.floor(f/6)*59,47,59,b.x,b.y,b.w,b.h)})
 /* the chosen bay gets a gold frame and a lit lamp */
 if(open){const b=BAYS[S.gate],x=Math.round(b.x*K)/K,y=Math.round(b.y*K)/K,w=Math.round(b.w*K)/K,h=Math.round(b.h*K)/K,pulse=still?1:.7+.3*sin(tick*.5)
  g.globalAlpha=pulse;g.fillStyle=lemon;g.fillRect(x-1,y-1,w+2,1);g.fillRect(x-1,y+h,w+2,1);g.fillRect(x-1,y,1,h);g.fillRect(x+w,y,1,h)
  g.globalAlpha=1;g.fillStyle=gold;g.fillRect(x-2,y-2,w+4,1);g.fillRect(x-2,y+h+1,w+4,1);g.fillRect(x-2,y-1,1,h+2);g.fillRect(x+w+1,y-1,1,h+2)
  for(let k=0;k<3;k++)rect(round(b.x+b.w/2)-2+k*2,round(b.y+b.h)+4+k,6-k*4>0?6-k*4:2,1,gold)}
 if(open)BAYS.forEach((b,i)=>{if(i<offers.length)hit(b.x-4,b.y-14,b.w+8,b.h+40,()=>{S.gate=i})})
 /* the sign: FREE FOOD first, then a new lie every few seconds */
 const sign=S.joined?[S.born?(S.born.twin?'TWINS!':'NEW ARRIVAL'):'RECRUITED']:SIGNS[still?0:Math.floor((performance.now()-T.born)/4200)%SIGNS.length],sy=TY+438*SC
 if(sign.length===1)ptxt(sign[0],112,sy-(sign[0].length>11?4:6),lemon,sign[0].length>11?1:1.5,ink)
 else{ptxt(sign[0],112,sy-10,lemon,1,ink);ptxt(sign[1],112,sy+1,cream,1,ink)}
 if(S.joined){trapReveal(S.joined);return}
 /* the metal panel under the trap, then the live labels on top of it */
 if(TRAP.panel.complete&&TRAP.panel.naturalWidth)g.drawImage(TRAP.panel,0,PY,224,112)
 const at=(v)=>PY+v*PC,nameY=at(155)-4,starY=at(263),lineY=at(357)-4,stripY=at(481)-4,btnY=at(680)-4
 const btn=(label,fn,live=true)=>{ptxt(label,112,btnY,live?plum:shade,fitz(label,170));if(!live){g.globalAlpha=.5;rect(169*PC,at(570),1437*PC,220*PC,night);g.globalAlpha=1}if(fn)hit(169*PC,at(570),1437*PC,220*PC,fn)}
 if(!open){
  ptxt('NO STRAYS TODAY',112,nameY,cream,1)
  ptxt("THE TRAP IS SHUT.",112,lineY-8,lilac,1);ptxt('TODAY\'S STRAY IS TAKEN',112,lineY+3,lilac,fitz('TODAY\'S STRAY IS TAKEN',150))
  ptxt('MORE STRAYS TOMORROW',112,stripY+1,gold,fitz('MORE STRAYS TOMORROW',176))
  btn('TO THE WAR ROOM',()=>room=0);return}
 /* Second-Hand Satellite (Sid's Garden Clearance): one stray a day swapped for a new one, free */
 if(G.strayDish()){const b=BAYS[0];button(28,round(b.y+b.h)+15,168,17,'SWAP THIS ONE: FREE',()=>{G.strayAgain(S.gate);if(!still)T.shut[S.gate]=17})}
 const a=offers[S.gate],st=baseStats(a)
 ptxt(a.name,112,nameY,cream,fitz(a.name,138))
 {const n=a.star||1;stars(n,112+(n-1)*4.5,round(starY))}
 {const line=(a.hybrid?'Rare hybrid':TR(a).n)+' / '+CL[a.cls].n+' / AGE '+G.ageOf(a)+' OF '+G.lifeOf(a);ptxt(line,112,lineY,a.hybrid?orchid:gold,fitz(line,176))}
 ;[['HP',st.hp,395,teal],['ATK',st.atk,887,rose],['DEF',st.def,1379,blue]].forEach(([k,v,x,c])=>{const lab=k+' '+v,cx=x*PC,w=lab.length*8
  ptxt(k,cx-w/2+k.length*4,stripY+1,c,1);ptxt(String(v),cx+w/2-String(v).length*4,stripY+1,cream,1)})
 const full=G.BANK.den.length>=ROE_LIMITS.den,can=G.BANK.gm>=a.cost&&!full
 btn(can?'RECRUIT  '+a.cost+' GM':full?'ARMY FULL '+G.BANK.den.length+'/'+ROE_LIMITS.den:'NEED '+a.cost+' GM',can?()=>{const i=S.gate
   G.BANK.gm-=a.cost;G.BANK.offers.taken=true;G.BANK.offers.list=[];delete a.cost;G.BANK.den.push(a);saveBank(G.BANK);header();S.joined=a
   T.goal=[0,0,0];T.wait=[0,0,0];T.wait[i]=780;T.shut[i]=36;T.reveal=T.last=performance.now();if(still){T.shut=[17,17,17];T.wait=[0,0,0]}}:null,can)
}
function gateScene(){}

/* ---- Records: every animal's file ---- */
/* The rest home also takes unwanted animals off your hands (Marley): destroying one pays Genetic Material by its
   stars, 3 / 6 / 9. Retired animals have files here too so they can be destroyed. Two taps, because it is for good. */
const DESTROY_GM=[0,3,6,9],payOf=a=>(DESTROY_GM[a.star||1]||3)*(G.hasTech('glue')?2:1)
/* What Onyx says over the body. {n} is the animal's name. Marley asked for these: unhinged. */
const EULOGY=[
 '{n} is now a fine paste. Science thanks them. I do not.',
 'Recycled. Like a yoghurt pot, but with more screaming.',
 'I have had hairballs with more potential than {n}.',
 'They were family. Well. They were protein.',
 'Do not look at me like that. You pressed the fucking button.',
 '{n} has gone to live on a farm. The farm is a blender.',
 'Squeezed for every drop. Mostly piss, as it turns out.',
 'A moment of silence. Done. Who is next?',
 'I will remember {n} always. Who? Exactly.',
 'Lovely. That is going straight into something with more legs.',
 'Tell the others it was quick. It was not fucking quick.',
 '{n} gave everything for the cause. Mainly because I took it.']
const wrap=(str,n)=>{const out=[];let line='';String(str).split(' ').forEach(w=>{if((line+' '+w).trim().length>n){out.push(line);line=w}else line=(line+' '+w).trim()});if(line)out.push(line);return out}
function eulogyUI(){const e=S.eulogy;if(!e||performance.now()>e.until){S.eulogy=null;return}
 panel(9,218,206,84);rect(15,225,3,70,danger);txt(G.CAT.toUpperCase(),25,226,gold)
 wrap(e.t,22).slice(0,5).forEach((l,i)=>txt(l,25,240+i*11,cream))
 txt('+'+e.gm+' GM',202,226,teal,1,2);hit(9,218,206,84,()=>{S.eulogy=null})}
window.ROE_EULOGY=EULOGY;window.ROE_DESTROY_GM=DESTROY_GM   // the rest-home-full screen in index.html uses the same lines and pay
const fileList=()=>G.BANK.den.concat(G.BANK.retired||[])
function destroyAnimal(a){
 const B=G.BANK;B.den=B.den.filter(x=>x!==a);B.retired=(B.retired||[]).filter(x=>x!==a)
 if(a.gear&&a.gear.length){B.gearBox=(B.gearBox||[]).concat(a.gear);a.gear=[]}
 const gm=payOf(a);B.gm+=gm;saveBank(B);header()
 const pool=EULOGY.filter(t=>t!==S.lastEulogy),t=pool[floor(Math.random()*pool.length)];S.lastEulogy=t
 S.eulogy={t:t.replace('{n}',a.name),gm,until:performance.now()+7000}
}
function filesUI(){
 const list=fileList();if(!list.length){txt('NO FILES',112,195,cream,1,1);eulogyUI();return}
 S.file=Math.min(S.file,list.length-1)
 const a=list[S.file],change=d=>S.file=(S.file+d+list.length)%list.length
 arrow(19,199,-1,()=>change(-1));arrow(205,199,1,()=>change(1))
 txt(fit(a.name,120)+'  '+(S.file+1)+'/'+list.length,112,195,cream,1,1)
 panel(9,218,206,84);rect(15,225,3,70,CLS_COL[a.cls]||grey)
 txt('Class',25,230,lilac);txt(CL[a.cls].n,202,230,gold,1,2)
 txt('Species',25,248,lilac);txt(fit(TR(a).n+' '+a.sex,104),202,248,cream,1,2)
 const old=(G.BANK.retired||[]).includes(a)
 rect(25,263,175,1,metal);txt(old?'Retired':'Runs',25,274,lilac)
 if(!old)for(let j=0;j<3;j++){const x=154+j*17;box(x,272,12,11,shade,grey,ink);if(j<a.runs)rect(x+2,274,8,7,teal)}
 txt('TAP FOR FULL DOSSIER',112,290,slate,1,1)
 hit(9,218,206,84,()=>{openMed(a,'records');room=4})
 button(9,306,206,20,'CHANGE CLASS',()=>{a.cls=G.clsKeys()[(G.clsKeys().indexOf(a.cls)+1)%G.clsKeys().length];saveBank(G.BANK)})
 const pay=payOf(a),busy=inKennel(a),sure=S.kill===a&&performance.now()-S.killAt<4000
 button(9,330,206,20,busy?'BUSY IN THE KENNEL':sure?'SURE? TAP AGAIN':'DESTROY  +'+pay+' GM',busy?null:()=>{
  if(S.kill===a&&performance.now()-S.killAt<4000){S.kill=null;destroyAnimal(a)}else{S.kill=a;S.killAt=performance.now()}},!busy)
 eulogyUI()
}
/* ---- Records terminal (Marley's Records-Terminal kit, 2026-12-19) ----
   The kit art is 1024 x 1536; here it is 224 x 336 on the palette, one art pixel per game pixel, under the top bar.
   Field positions are the kit's fields.json divided by RS. The animal stands on the CRT, in front of the picture. */
const TERM=new Image();TERM.src='art/menus/records-terminal.png'
const RS=1024/224,RY=24
/* The file drawer under the terminal on tall phones: four files at a time, tap one to open it. */
function fileDrawer(){
 const y=RECH+1,h=E-3,list=fileList();panel(6,y,212,h)
 if(!list.length)return
 const start=floor(Math.min(S.file,list.length-1)/4)*4
 list.slice(start,start+4).forEach((a,i)=>{const n=start+i,x=8+i*52,cx=x+26,on=n===S.file
  if(on){rect(x,y+2,52,h-4,shade);rect(x,y+2,52,1,gold);rect(x,y+h-3,52,1,gold);rect(x,y+2,1,h-4,gold);rect(x+51,y+2,1,h-4,gold)}
  g.save();g.beginPath();g.rect(x+1,y+3,50,h-18);g.clip();drawAnimal(a,cx,y+h-17,1,on&&!still?tick:0);g.restore()
  nameTxt(a.name,cx,y+h-13,50,on?cream:lilac,.5)
  hit(x,y,52,h,()=>{S.file=n;S.kill=null;S.eulogy=null})})
}
function recordsUI(){
 rect(0,0,W,RECH+E,night)
 if(E)fileDrawer()
 /* the ways into the Elite Collection (Marley's Elite-Cabinet kit, 2026-12-24) and Onyx's looks (Onyx-Complete-Kit, same day) */
 button(9,TRAP_H,101,22,'ELITES '+Object.keys(G.BANK.elites||{}).length+'/21',()=>G.openCabinet(()=>{}))
 button(114,TRAP_H,101,22,'LOOKS '+G.facesOwned().join('/'),()=>G.facesScreen())
 if(TERM.complete&&TERM.naturalWidth)g.drawImage(TERM,0,RY,224,336)
 const at=(x,y)=>[x/RS,RY+y/RS],now=performance.now(),beat=still?0:floor(now/400)
 const list=fileList(),e=S.eulogy&&now<S.eulogy.until?S.eulogy:(S.eulogy=null)
 if(list.length)S.file=Math.min(S.file,list.length-1)
 const a=list[S.file]
 /* the CRT: glass runs x 31..193, y RY+31..RY+130 */
 g.save();g.beginPath();g.rect(31,RY+31,163,100);g.clip()
 if(e){txt(G.CAT.toUpperCase(),38,RY+38,gold);txt('+'+e.gm+' GM',187,RY+38,teal,1,2)
  wrap(e.t,19).slice(0,6).forEach((l,i)=>txt(l,38,RY+52+i*11,cream));hit(31,RY+31,163,100,()=>{S.eulogy=null})}
 else if(a){const [fx,fy]=at(512,551);drawAnimal(a,round(fx),round(fy),2,still?0:tick)
  txt((S.file+1)+'/'+list.length,38,RY+36,grass);stars(a.star||1,186,RY+40)}
 else txt('NO FILES',112,RY+76,grass,1,1)
 if(!still){const y=RY+31+floor(now/60)%110;g.globalAlpha=.35;rect(31,y,163,1,grass);g.globalAlpha=1}
 g.restore()
 /* the two green lamps beside the name blink in turn */
 if(!still)[136,887].forEach((x,i)=>{if((beat+i)%4===0){const [u,v]=at(x,692);rect(round(u)-2,round(v)-2,4,4,pine)}})
 if(!a){return}
 const change=d=>{S.file=(S.file+d+list.length)%list.length;S.kill=null}
 if(list.length>1&&!e){[[63,-1],[961,1]].forEach(([x,d])=>{const [u,v]=at(x,384);for(let i=0;i<3;i++)rect(round(u)-d+(i-1)*d,round(v)-2+i,1,5-i*2,plum);hit(u-14,v-22,28,44,()=>change(d))})}
 {const [u,v]=at(512,690);ptxt(a.name,u,v-4,cream,fitz(a.name,146))}
 const st=baseStats(a),cells=[['HP',st.hp,teal],['ATK',st.atk,rose],['DEF',st.def,lilac],['SPD',st.spd,gold],['MOV',st.mov,grass],['LCK',st.luck,pink]]
 cells.forEach(([k,val,c],i)=>{const [u,v]=at(...[[225,799],[512,799],[799,799],[225,916],[512,916],[799,916]][i]),t=k+' '+val,x=round(u-t.length*4);txt(k,x,round(v)-4,c);txt(val,x+(k.length+1)*8,round(v)-4,cream)})
 const old=(G.BANK.retired||[]).includes(a),runs=a.runs||0
 ;[151,214,277].forEach((x,i)=>{const [u,v]=at(x,1023);if(old||i<runs)ellipse(round(u),round(v),2,2,old?grey:teal)})
 {const [x,y,w,h]=[352,1008,543,29].map(n=>n/RS),risk=a.feral?100:old?0:G.feralRisk(runs,a);if(risk)rect(round(x)+1,round(RY+y)+1,round((w-2)*risk/100),round(h)-2,a.feral?danger:orange)}
 {const [u,v]=at(512,1124),risk=a.feral?'ALREADY FERAL':old?'RETIRED':'FERAL RISK '+G.feralRisk(runs,a)+'%'
  const t=!still&&floor(now/3000)%2?risk:TR(a).n+' '+a.sex+' / '+CL[a.cls].n;ptxt(t,u,v-4,a.feral&&t===risk?danger:grass,fitz(t,170))}
 const pay=payOf(a),busy=inKennel(a),sure=S.kill===a&&now-S.killAt<4000
 const key=(i,label,col,fn)=>{const [x,y,w,h]=[[141,1211,742,84],[141,1314,742,84],[141,1416,742,84]][i].map(n=>n/RS);ptxt(label,112,RY+y+h/2-4,col,fitz(label,140));if(fn)hit(x,RY+y,w,h,fn)}
 key(0,'CHANGE CLASS',plum,()=>{a.cls=G.clsKeys()[(G.clsKeys().indexOf(a.cls)+1)%G.clsKeys().length];saveBank(G.BANK)})
 key(1,'FULL DOSSIER',plum,()=>{openMed(a,'records');room=4})
 key(2,busy?'BUSY IN KENNEL':sure?'SURE? TAP AGAIN':'DESTROY  +'+pay+' GM',cream,busy?null:()=>{
  if(S.kill===a&&performance.now()-S.killAt<4000){S.kill=null;destroyAnimal(a)}else{S.kill=a;S.killAt=performance.now()}})
}
/* The file's photo is printed on the paper in the typewriter, which moves with the carriage. */
function filesScene(t){
 const a=fileList()[S.file];if(!a)return
 const T=t%144,x=112+17-round(T%48*.72),y=50-floor(T/48)*7
 g.save();g.beginPath();g.rect(x-36,y+1,72,83-y);g.clip()
 rect(x-24,y+4,48,40,cream);rect(x-24,y+43,48,1,tan)
 drawAnimal(a,x,y+44,1,0)
 g.restore()
}

/* ---- Gene lab: choose parents, read the odds, send them to the kennel ---- */
function labPool(){return G.BANK.den.concat(G.BANK.retired).filter(a=>!inKennel(a))}
/* On tall phones: both parents' stats side by side, between the odds and the button. */
function labPlate(a,b){
 const y=307,h=E-2;panel(9,y,206,h);rect(112,y+4,1,h-8,metal)
 ;[a,b].forEach((p,j)=>{const x=55+114*j,st=baseStats(p),n=p.star||1;let ly=y+floor((h-86)/2)+3
  stars(n,x+(n-1)*4.5,ly+3);ly+=12
  txt(fit(CL[p.cls].n,96),x,ly,j?lavender:cyan,1,1);ly+=14
  ;[['HP',st.hp,teal],['ATK',st.atk,rose],['DEF',st.def,lilac],['SPD',st.spd,gold],['MOV',st.mov,grass],['LCK',st.luck,pink]].forEach(([k,v,c],r)=>{
   const yy=ly+r*10;txt(k,x-26,yy,c);txt(v,x+26,yy,cream,1,2)})})
}
function labUI(){
 const k=G.BANK.kennel
 if(k){const busy=k.until>Date.now(),left=Math.max(0,Math.ceil((k.until-Date.now())/1000))
  txt('PARENT A',55,186,cyan,1,1);txt('PARENT B',169,186,lavender,1,1)
  k.ids.forEach((n,j)=>txt(fit(n,104),55+114*j,201,cream,1,1))
  panel(9,237,206,65)
  ;[busy?'KENNEL BUSY  '+left+'s':'LITTER READY',busy?'If it\'s rockin\',':'Something has',busy?'don\'t come knockin\'':'happened in there'].forEach((s,j)=>txt(s,112,246+j*19,j?cream:gold,1,1))
  button(9,315+E,206,30,'TO THE KENNEL',()=>homeScreen());return}
 const pool=labPool()
 if(pool.length<2){panel(9,237,206,65);txt('NEED TWO ANIMALS',112,264,danger,1,1);return}
 S.par=S.par.map(i=>Math.min(i,pool.length-1));if(S.par[0]===S.par[1])S.par[1]=(S.par[0]+1)%pool.length
 const a=pool[S.par[0]],b=pool[S.par[1]],o=breedOdds(a,b)
 for(let j=0;j<2;j++){const x=55+114*j,p=j?b:a
  const swap=d=>{let i=S.par[j];do{i=(i+d+pool.length)%pool.length}while(i===S.par[1-j]);S.par[j]=i;S.report=false}
  arrow(x-46,205,-1,()=>swap(-1));arrow(x+46,205,1,()=>swap(1))
  txt('PARENT '+(j?'B':'A'),x,186,j?lavender:cyan,1,1);txt(fit(p.name,72),x,201,cream,1,1);txt(fit(spName(p),72)+' '+p.sex,x,217,lilac,1,1)}
 panel(9,237,206,65)
 if(E)labPlate(a,b)
 const kind=o.same?'SAME SPECIES':o.grp?'SAME GROUP':'CROSS-GROUP'
 const rows=!o.ok?['NO MATCH','Choose one male','and one female']:S.report?['KENNEL REPORT','Time        '+String(round(o.ms/1000)).padStart(3)+' sec','Cost     '+(o.cost?String(o.cost).padStart(3)+' GM':'  FREE')]:[o.first?'FIRST LITTER: SURE':kind,'Offspring       '+String(o.odds).padStart(3)+'%','Mutation risk   '+String(o.bad).padStart(3)+'%']
 rows.forEach((s,j)=>txt(s,112,246+j*19,j?cream:o.ok?gold:danger,1,1))
 if(!o.ok){const i=pool.findIndex((q,n)=>n!==S.par[0]&&q.sex!==a.sex);button(9,315+E,206,30,'SWAP PARENT B',i<0?null:()=>{S.par[1]=i;S.report=false},i>=0);return}
 if(!S.report){button(9,315+E,206,30,'KENNEL REPORT',()=>S.report=true);return}
 const can=G.BANK.gm>=o.cost&&!o.full
 button(9,315+E,206,30,can?(o.cost?'BREED  '+o.cost+' GM':'BREED  FREE'):o.full?'GARDEN FULL':'NEED '+o.cost+' GM',can?()=>{G.BANK.gm-=o.cost;G.BANK.kennel={ids:[a.name,b.name],until:Date.now()+o.ms,sure:o.first,gp:o.gp,cost:o.cost};G.BANK.bred=(G.BANK.bred||0)+1;saveBank(G.BANK);header();S.report=false;homeScreen();onyxSays('Close the door behind you. And do not hover.')}:null,can)
}
function labScene(t){
 const k=G.BANK.kennel;let pa
 if(k){const all=G.BANK.den.concat(G.BANK.retired);pa=k.ids.map(n=>all.find(a=>a.name===n))}
 else{const pool=labPool();if(pool.length<2)return;pa=S.par.map(i=>pool[i])}
 pa.forEach((a,j)=>{if(!a)return;const x=6+116*j;g.save();g.beginPath();g.rect(x,53,96,96);g.clip();drawAnimal(a,x+48,53+86,2,t+j*5);g.restore()})
}

/* ---- Gene lab cabinet (Marley's Gene-Lab kit, 2026-12-19) ----
   The kit art is 863 x 1822; here it is 224 x 473 on the palette, one art pixel per game pixel. Positions are the kit's
   layout.json times 224/863. The kit's animation (bubbles, scan beams, the helix in the middle tube, lights running down
   the pipes, lamps) is redrawn in flat palette colours with square pixels. The rules are the old gene lab's, unchanged. */
const LAB=new Image();LAB.src='art/menus/gene-lab.png'
function geneUI(){
 const now=performance.now(),t=still?0:now/1000,TAU=Math.PI*2,phase=t*TAU/8,HH=HR()
 rect(0,0,W,HH,night);if(LAB.complete&&LAB.naturalWidth)g.drawImage(LAB,0,0,224,473)   // 448 x 946 art: two art pixels per game pixel
 /* top strip: back, day, money */
 for(let i=0;i<5;i++)rect(8+i,9-i,1,1+i*2,gold)
 txt('BACK',16,5,cream);hit(0,0,60,19,()=>homeScreen())
 funds(5)
 ptxt('GENE LAB',112,33,gold,1.5,ink)
 const k=G.BANK.kennel,pool=labPool();let pa=[null,null],o=null
 if(k){const all=G.BANK.den.concat(G.BANK.retired);pa=k.ids.map(n=>all.find(a=>a.name===n))}
 else if(pool.length>=2){S.par=S.par.map(i=>Math.min(i,pool.length-1));if(S.par[0]===S.par[1])S.par[1]=(S.par[0]+1)%pool.length;pa=S.par.map(i=>pool[i]);o=breedOdds(pa[0],pa[1])}
 /* the tanks: each parent floats in its own, bobbing; bubbles rise and a scan beam sweeps down */
 for(let i=0;i<2;i++){const cx=i?170:56,lit=i?light:ice,a=pa[i]
  g.save();g.beginPath();g.rect(cx-36,91,72,78);g.clip()
  if(a)drawAnimal(a,cx,163+(still?0:round(2*sin(phase*2+Math.PI*i))),2,still?0:tick+i*5)
  if(!still){for(let j=0;j<10;j++){const u=(j*.618+t*(2+j%3)/8+i*.4)%1,x=round(cx+sin(j*11.8)*31+sin(u*8+j)*2),y=round(167-72*u),r=1+j%2
    g.globalAlpha=.8*sin(u*Math.PI);rect(x,y,r+1,1,lit);rect(x,y+r,r+1,1,lit);rect(x,y,1,r+1,lit);rect(x+r,y,1,r+1,lit)}
   const f=(t/4+i*.5)%1;if(f<.7){const y=round(94+f*100);g.globalAlpha=.55*sin(Math.PI*f/.7);rect(cx-36,y,72,1,lit);g.globalAlpha*=.3;rect(cx-36,y-3,72,3,i?orchid:cyan)}
   g.globalAlpha=1}
  g.restore()
  if(!still){for(let j=0;j<2;j++){const u=(t*.5+j*.5)%1,px=54.5+Math.max(0,u-.22)*33,py=192+Math.min(1,u/.28)*11;rect(round(i?224-px:px)-1,round(py)-1,2,2,lit)}
   g.globalAlpha=.3+.25*sin(phase*5+i);rect(i?193:27,41,4,7,lemon);g.globalAlpha=1
   for(let j=0;j<3;j++)if(sin(phase*8-j*1.9+i)>0)rect(round((i?180.4:27.5)+7.8*j)-1,455,2,2,lemon)}}
 /* the helix turning in the middle tube */
 if(!still){const tw=y=>y*TAU/40+phase*2
  for(let y=82;y<160;y+=4){const w=round(6*Math.abs(sin(tw(y))));rect(112-w,y,w,1,cyan);rect(112,y,w,1,orchid)}
  for(const front of [false,true])for(let y=80;y<162;y++)for(let i=0;i<2;i++){const a=tw(y)+i*Math.PI;if((Math.cos(a)>0)!==front)continue
   rect(112+round(sin(a)*6)-1,y,2,1,front?(i?pink:cyan):(i?berry:ocean))}
  g.globalAlpha=.3+.25*sin(phase*8);rect(108,201,8,5,ice);g.globalAlpha=1
  rect(round(91+42*(t*.5%1)),458,3,2,ice)}
 /* name plates: role, name, species and sex */
 const plate=(i,l1,l2,l3)=>{const cx=i?167:57;ptxt(l1,cx,225,i?lavender:cyan,fitz(l1,64));ptxt(l2,cx,236,cream,fitz(l2,64));ptxt(l3,cx,247,lilac,fitz(l3,64))}
 const mon=(rows)=>rows.forEach(([s,c],j)=>txt(s,112,287+j*12,c,1,1))
 const rkey=(label,fn)=>{ptxt(label,112,376,fn?cream:mauve,fitz(label,176));if(fn)hit(6,364,212,33,fn)}
 const bkey=(label,fn)=>{ptxt(label,112,415,fn?ink:pine,fitz(label,112));if(!fn){g.globalAlpha=.45;rect(14,402,196,34,night);g.globalAlpha=1}else hit(6,399,212,40,fn)}
 if(k){const busy=k.until>Date.now(),left=Math.max(0,Math.ceil((k.until-Date.now())/1000))
  k.ids.forEach((n,j)=>plate(j,'PARENT '+(j?'B':'A'),fit(n,96),pa[j]?spName(pa[j])+' '+pa[j].sex:''))
  mon(busy?[['KENNEL BUSY  '+left+'s',lemon],['',cream],["If it's rockin',",cream],["don't come knockin'",cream]]:[['LITTER READY',lemon],['',cream],['Something has',cream],['happened in there',cream]])
  rkey('KENNEL REPORT',null);bkey('TO THE KENNEL',()=>homeScreen());return}
 if(!o){mon([['',cream],['NEED TWO ANIMALS',rose]]);rkey('KENNEL REPORT',null);bkey('BREED',null);return}
 const [a,b]=pa
 for(let j=0;j<2;j++){const p=pa[j],x0=j?115:1
  const swap=d=>{let i=S.par[j];do{i=(i+d+pool.length)%pool.length}while(i===S.par[1-j]);S.par[j]=i}
  plate(j,'PARENT '+(j?'B':'A'),fit(p.name,96),spName(p)+' '+p.sex)
  hit(x0,217,35,45,()=>swap(-1));hit(x0+74,217,35,45,()=>swap(1))}
 if(!o.ok){mon([['NO MATCH',rose],['',cream],['Choose one male',cream],['and one female',cream]])
  const i=pool.findIndex((q,n)=>n!==S.par[0]&&q.sex!==a.sex);rkey('SWAP PARENT B',i<0?null:()=>{S.par[1]=i});bkey('BREED',null);return}
 /* Research: Inheritance and Playing God add a third monitor page, the GENE SPLICER */
 const inh=G.hasTech('inherit'),godT=G.hasTech('god'),lab=inh||godT,god=godT&&S.god&&!o.first,cost=o.cost+(god?G.GOD_GM:0)
 if(!inh)S.keep=-1
 if(S.splice&&lab){const row=(j,s_,c,fn)=>{txt(s_,112,287+j*12,c,1,1);if(fn)hit(20,283+j*12,184,12,fn)}
  row(0,'GENE SPLICER',lemon)
  row(1,inh?'KEEP: '+(S.keep<0?'NOTHING':G.PART_SLOT[S.keep][0]):'KEEP: NOT RESEARCHED',inh?cream:mauve,inh?()=>{S.keep=S.keep>=5?-1:S.keep+1}:null)
  row(2,S.keep<0?'':'FROM: PARENT '+(S.from?'B':'A'),S.from?lavender:cyan,S.keep<0?null:()=>{S.from=1-S.from})
  row(3,godT?'PLAY GOD: '+(o.first?'NO NEED':S.god?'ON':'OFF'):'PLAY GOD: NOT RESEARCHED',godT?(god?lemon:cream):mauve,godT&&!o.first?()=>{S.god=!S.god}:null)
  row(4,'Cost         '+(cost?String(cost).padStart(4)+' GM':'   FREE'),cream)}
 else if(S.report){const sa=baseStats(a),sb=baseStats(b)
  ;[['HP','hp'],['ATK','atk'],['DEF','def'],['SPD','spd'],['MOV','mov'],['LCK','luck']].forEach(([n,key],j)=>{const y=285+j*10;txt(n,112,y,lemon,1,1);txt(sa[key],66,y,cyan,1,1);txt(sb[key],158,y,lavender,1,1)
   if(!j){stars(a.star||1,36+((a.star||1)-1)*9,y+33);stars(b.star||1,188,y+33)}})}
 else mon([[o.first?'FIRST LITTER: SURE':o.same?'SAME SPECIES':o.grp?'SAME GROUP':'CROSS-GROUP',lemon],['Offspring       '+String(god?100:o.odds).padStart(3)+'%',cream],['Mutation risk   '+String(god?0:o.bad).padStart(3)+'%',cream],['Time         '+String(round(o.ms/1000)).padStart(3)+' sec',cream],['Cost         '+(cost?String(cost).padStart(4)+' GM':'   FREE'),cream]])
 rkey(S.splice&&lab?'BACK TO THE ODDS':S.report?(lab?'GENE SPLICER':'BACK TO THE ODDS'):'KENNEL REPORT',()=>{if(S.splice&&lab)S.splice=false;else if(S.report){S.report=false;S.splice=lab}else S.report=true})
 const can=G.BANK.gm>=cost&&!o.full
 bkey(can?(cost?'BREED '+cost+' GM':'BREED FREE'):o.full?'GARDEN FULL '+G.BANK.den.length+'/'+ROE_LIMITS.den:'NEED '+cost+' GM',can?()=>{G.BANK.gm-=cost;G.BANK.kennel={ids:[a.name,b.name],until:Date.now()+o.ms,sure:o.first,gp:o.gp,cost:o.cost,god:god||undefined,keep:S.keep>=0?[G.PART_SLOT[S.keep][1],S.from]:undefined};G.BANK.bred=(G.BANK.bred||0)+1;saveBank(G.BANK);header();S.report=S.splice=false;homeScreen();onyxSays('Close the door behind you. And do not hover.')}:null)
}

/* ---- Medical chamber: the animal dossier (Marley's Medical-Chamber kit, 2026-12-19) ----
   The kit art is 911 x 1727; here it is 224 x 425 on the palette, one art pixel per game pixel, with its own back key.
   Positions are the kit's layout.json times 224/911. The kit's animation (bubbles, dial, pad glow, scan beam,
   heartbeat, page turn) is redrawn here in flat palette colours with square pixels, no gradients. */
const MED=new Image();MED.src='art/menus/medical-chamber.png'
const MTABS=['STATS','GENES','GEAR','QUIRKS'],MTX=[36,88,140,191],MSTAMP=[11,63,114,166]
function openMed(a,from,o={}){S.med={a,from,tab:0,prev:0,page:0,prevPage:0,changed:-1e9,waiting:o.waiting||null,can:o.can,press:null,pressAt:0};S.msg=null}
function ring(x,y,w,h,c){const f=j=>Math.abs(j)>h?0:round(w*Math.sqrt(1-(j/h)**2));for(let j=-h;j<=h;j++){const a=f(j),n=Math.max(1,a-f(j+(j<0?-1:1)));rect(x-a,y+j,n,1,c);rect(x+a-n+1,y+j,n,1,c)}}
/* The clipboard text for one tab, as pages of up to ten lines of 23 characters. */
function medPages(a,tab){
 const L=[],old=(G.BANK.retired||[]).includes(a),t=TR(a),head=ruby,soft=slate
 let pid=0;const add=(s,c=ink,fn=null,p=0)=>L.push({s,c,fn,p}),para=(s,c=ink,ind=1,fn=null)=>{pid++;wrap(s,23-ind).forEach(l=>add(' '.repeat(ind)+l,c,fn,pid))},gap=()=>{if(L.length&&L[L.length-1].s!=='')add('')}
 if(tab===0){const st=baseStats(a),c=CL[a.cls],runs=a.runs||0
  const two=(k1,v1,k2,v2)=>[[k1,head],[String(v1).padStart(9-k1.length),ink],['    '+k2,head],[String(v2).padStart(9-k2.length),ink]]
  add(c.n);para(c.role,soft,0);{const ag=G.ageOf(a),lf=G.lifeOf(a);add('Age '+ag+' of '+lf+' days',lf-ag<=2?danger:ink)}gap()
  add(two('HP',st.hp,'ATK',st.atk));add(two('DEF',st.def,'SPD',st.spd));add(two('MOV',st.mov,'LCK',st.luck));gap()
  {const lv=G.alv(a);add('Level '+lv+(lv>=G.ALV_CAP?'  MAX':'  XP '+(a.xp||0)+' of '+G.axpNeed(lv)),head);const ms=G.movesOf(a).concat(c.abs,G.myLearn(a));if(ms.length){add('MOVES',head);ms.forEach(m=>{para(G.AB[m].n+((a.plus||[]).includes(m)?' +':''),ink,0);para(G.AB[m].d,soft)})}else para('No class moves yet.',soft,0);gap()}
  if(old)para('Retired. '+(a.why||''),ink,0)
  else{add('Runs '+runs+' of 3 used');add(a.feral?'Already feral':'Feral risk '+G.feralRisk(runs,a)+'%',a.feral?danger:ink)}
  const grp=G.GROUP[t.sp];para((grp?grp[0].toUpperCase()+grp.slice(1)+'. ':'')+(a.star||1)+((a.star||1)===1?' star.':' stars.'),soft,0)}
 if(tab===1){add('PARTS',head)
  G.partsOf(a).forEach(([slot,n,e])=>{para(slot+': '+n,ink,0);if(e)para(e,soft)})
  gap();add('ABNORMALITIES',head);const at=L.length
  ;(a.muts||[]).forEach(id=>{const m=G.MUT.find(x=>x.id===id);if(m){para(m.n+(m.bad?' (bad)':''),m.bad?danger:ink,0);para(m.d,soft)
    /* The Scalpel (Experimental Science): cut a harmful mutation out for 8 GM, at home only */
    if(m.bad&&!old&&G.hasTech('scalpel')){const can=G.BANK.gm>=8;para(can?'CUT OUT: 8 GM':'CUT OUT: NEED 8 GM',can?danger:soft,0,can?()=>{a.muts=a.muts.filter(x=>x!==id);if(m.flag&&a.flags)delete a.flags[m.flag];G.BANK.gm-=8;saveBank(G.BANK);header();S.med.page=0}:null)}}})
  if(t.pure===false){add('Hybrid');para('Parts spliced from more than one species.',soft)}
  const b=a.bonus||{},keys=Object.keys(b)
  if(keys.length){add((a.star||1)+' star genes');para(keys.map(k=>'+'+b[k]+' '+G.STATN[k]).join(', ')+'. Already counted in the stats.',soft)}
  if(a.feral){add('Feral',danger);para('Sometimes attacks the closest animal, friend or foe.',soft)}
  if(L.length===at)para('None yet. Disappointingly normal.',soft,0)}
 if(tab===2){const worn=a.gear||[],wearing=id=>worn.some(k=>Grades.base(k)===Grades.base(id)),slots=G.gearSlots(a),bx=G.BANK.gearBox||[]
  if(old)para('Retired. Its gear went back in the gear box.',soft,0)
  else{add('GEAR '+worn.length+' OF '+slots+(slots===1?' SLOT':' SLOTS'),head)
   worn.forEach(id=>{const it=G.GEAR.find(x=>x.id===id);if(!it)return
    const off=()=>{a.gear=worn.filter(x=>x!==id);G.BANK.gearBox=(G.BANK.gearBox||[]).concat(id);saveBank(G.BANK);S.med.page=0}   // gear swaps freely at home (Marley 2026-12-19)
    para('TAKE OFF: '+it.n,danger,0,off);para(it.d,soft,1,off)})
   if(!worn.length)para('Nothing worn. Gear is sold in the corner shop on a run.',soft,0)
   if(bx.length){gap();add('IN THE GEAR BOX',head)
    ;[...new Set(bx)].forEach(id=>{const it=G.GEAR.find(x=>x.id===id);if(!it)return;const n=bx.filter(x=>x===id).length,ok=G.gearFree(a)>0&&!wearing(id)
     const fn=ok?()=>{bx.splice(bx.indexOf(id),1);a.gear=worn.concat(id);saveBank(G.BANK);S.med.page=0}:null
     para((ok?'PUT ON: ':'')+it.n+(n>1?' x'+n:''),ok?leaf:grey,0,fn);para(ok?it.d:wearing(id)?'Already wearing one.':'No free slot.',soft,1,fn)})}
   gap();para('One slot per star. Tap a line to put gear on or take it off.',soft,0)}}
 if(tab===3){add('QUIRKS',head)
  if((a.quirks||[]).length)a.quirks.forEach(q=>{add(q);if(G.QK[q])para(G.QK[q].d,soft)});else para('None.',soft,0)
  gap();add('PERKS',head)
  const perks=[...(t.perks||[])].map(p=>G.PERK[p]).filter(Boolean)
  if(perks.length)perks.forEach(p=>{const i=p.indexOf(':');para(i<0?p:p.slice(0,i),ink,0);if(i>=0)para(p.slice(i+1).trim(),soft)});else para('None.',soft,0)}
 while(L.length&&L[L.length-1].s==='')L.pop()
 if(L.length<=10)return[L]
 /* nine lines a page (the tenth says MORE); a part, item or quirk and its description stay on one page */
 const pages=[];let cur=[]
 const blockLen=i=>{if(L[i].c===head&&L[i+1]&&L[i+1].s!=='')return 1+blockLen(i+1);let k=1;while(L[i].p&&L[i+k]&&L[i+k].p===L[i].p)k++;while(L[i+k]&&typeof L[i+k].s==='string'&&L[i+k].s[0]===' ')k++;return k}
 L.forEach((l,i)=>{const blank=l.s==='',title=!blank&&(typeof l.s!=='string'||l.s[0]!==' ')&&!(l.p&&i&&L[i-1].p===l.p)
  if(blank&&!cur.length)return
  if(cur.length===9||(title&&cur.length&&blockLen(i)<=9&&cur.length+blockLen(i)>9)){pages.push(cur);cur=[];if(blank)return}
  cur.push(l)})
 if(cur.length)pages.push(cur)
 return pages
}
function medUI(){
 const m=S.med,a=m.a,now=performance.now(),t=still?0:now/1000,TAU=Math.PI*2,phase=t*TAU/8,beat=t%1,pulse=Math.exp(-60*(beat-.28)**2)
 rect(0,0,W,MEDH,night)
 const art=MED.complete&&MED.naturalWidth
 if(art)g.drawImage(MED,0,0,224,425)
 /* header: name, then stars, species and sex (pale pink for girls, pale blue for boys) */
 ptxt(a.name,112,5,cream,fitz(a.name,148))
 {const n=a.star||1,s=(TR(a).n.length>11&&EU_SHORT[a.sp]?spName(a):TR(a).n)+' '+a.sex,z=fitz(s,144-n*9),w=n*9+4+s.length*8*z,x0=112-w/2
  stars(n,round(x0)+3+(n-1)*9,20);ptxt(s,x0+n*9+4+s.length*4*z,16,a.sex==='F'?blush:ice,z)}
 /* fluid tube: bubbles rise on their own paths */
 if(!still){g.save();g.beginPath();g.rect(7,71,14,39);g.clip()
  for(let i=0;i<9;i++){const q=(i*.367+t*(2+i%4)/8)%1,x=round(8+(i*17%31)*.3+sin(q*8+i)),y=round(110-q*42),r=i%4
   if(r>1){rect(x,y,3,3,lime);rect(x+1,y+1,1,1,grass);rect(x,y,1,1,cream)}else if(r){rect(x,y,2,2,lime);rect(x,y,1,1,cream)}else rect(x,y,1,1,lime)}
  g.restore()}
 /* dial: the needle swings about its pivot and kicks on each heartbeat */
 {const ang=-1.02+.46*sin(phase*3)+.09*sin(phase*8)+.13*pulse;line(208,70,208+7*Math.cos(ang),70+7*sin(ang),danger);rect(208,70,1,1,ink)}
 /* chamber: glowing pad, the animal, then the scan beam with its two carriages */
 g.save();g.beginPath();g.rect(35,44,154,97);g.clip()
 {const k=still?1:floor(t*2)%3;ring(112,134,22+k*14,1+k,grass)}
 drawAnimal(a,112,135,2,still?0:tick)
 g.restore()
 {const sy=round((365-145*Math.cos(phase*2))*224/911)
  for(let x=37;x<187;x+=2){rect(x,sy-2,1,1,teal);rect(x+1,sy+2,1,1,teal)}
  rect(37,sy-1,150,1,teal);rect(37,sy+1,150,1,teal);rect(37,sy,150,1,cream)
  for(const side of [0,1]){const X=(x,w)=>side?224-x-w:x
   rect(X(29,9),sy-8,9,16,night);rect(X(30,7),sy-7,7,14,ox);rect(X(30,7),sy-7,7,1,berry)
   for(const dy of [-4,3]){rect(X(32,2),sy+dy,2,2,ink);rect(X(32+side,1),sy+dy,1,1,lemon)}
   rect(X(36,3),sy-4,3,8,pine);rect(X(37,2),sy-3,2,6,teal);rect(X(38,1),sy-1,1,2,cream)}}
 /* heart monitor: beating heart, scrolling trace, hit points */
 {const big=pulse>.5,H8=['01100110','11111111','11111111','01111110','00111100','00011000']
  const put=(ox,oy,top,low)=>H8.forEach((row,j)=>{for(let i=0;i<8;i++)if(row[i]==='1')rect(33+i+ox,161+j+oy,1,1,j<2?top:low)})
  if(big)[[-1,0],[1,0],[0,-1],[0,1]].forEach(([u,v])=>put(u,v,danger,danger))
  put(0,0,blush,danger)
  g.save();g.beginPath();g.rect(47,158,100,11);g.clip()
  const TR8=[[0,0],[3,0],[4.5,-1],[6,0],[7.5,0],[8.5,1],[10,-4],[11.5,4],[13,0],[15.5,0],[18,-2],[20.5,0],[25,0]],off=round(beat*25)
  for(let i=-1;i<=4;i++)for(let j=1;j<TR8.length;j++){const x=47+i*25+off,p=TR8[j-1],q=TR8[j];line(x+p[0],164+p[1],x+q[0],164+q[1],teal)}
  g.restore()
  txt('HP '+baseStats(a).hp,173,160,cream,1,1)}
 /* tabs: the cream key surface moves to the open tab */
 if(art&&m.tab!==0){g.drawImage(MED,64,175,49,29,11,175,49,29);g.drawImage(MED,113,175,3,29,60,175,3,29);g.drawImage(MED,11,176,51,24,MSTAMP[m.tab],176,51,24)}
 MTABS.forEach((s,i)=>{ptxt(s,MTX[i],183,i===m.tab?ink:pink,fitz('QUIRKS',44))
  hit([8,63,114,166][i],172,[55,51,52,50][i],30,()=>{if(i===2&&!(G.BANK.retired||[]).includes(a)){equipmentLocker(G,a,()=>{if(cvs)draw()});return}if(i===m.tab)return;m.prev=m.tab;m.prevPage=m.page;m.tab=i;m.page=0;m.changed=performance.now()})})
 /* clipboard: the open tab's page; a tap on the paper turns to the next page */
 const page=(tab,pg,live)=>{const P=medPages(a,tab),n=Math.min(pg,P.length-1)
  if(live){m.page=n;hit(9,218,206,128,()=>{m.page=(m.page+1)%P.length})}
  P[n].forEach((l,i)=>{const y=225+i*11
   if(typeof l.s==='string')txt(l.s,20,y,l.c);else{let x=20;l.s.forEach(([s,c])=>{txt(s,x,y,c);x+=s.length*8})}
   if(live&&l.fn)hit(9,y-2,206,11,l.fn)})
  if(P.length>1){txt('MORE '+(n+1)+'/'+P.length,198,335,ruby,1,2);for(let i=0;i<3;i++)rect(200+i,336+i,1,7-i*2,ruby)}}
 page(m.tab,m.page,true)
 {const q=still?1:Math.min(1,Math.max(0,(now-m.changed)/320))
  if(q<1&&m.prev!==m.tab){
   /* the old sheet curls up from its lower edge, under the brass clip */
   const y=round(345-126*(1-(1-q)**2)),h=round(18*sin(q*Math.PI))
   if(y>219){g.save();g.beginPath();g.rect(11,219,202,y-219);g.clip();rect(11,219,202,y-219,cream);page(m.prev,m.prevPage,false);g.restore()}
   g.save();g.beginPath();g.rect(11,219,202,128);g.clip()
   rect(11,y-h,202,h,paper);rect(11,y-h,202,Math.ceil(h*.55),lemon);rect(11,y-h+Math.ceil(h*.55),202,Math.ceil(h*.3),cream);rect(11,y,202,1,tan);rect(11,y+1,202,1,brown)
   g.restore()}}
 /* keys */
 const old=(G.BANK.retired||[]).includes(a),down=k=>m.press===k&&now-m.pressAt<160?1:0
 const key=(k,label,y,col,dim,fn)=>{const d=down(k);if(d)rect(21,y-6,182,1,k==='class'?leaf:orange)
  ptxt(label,111,y+d,fn?col:dim,fitz(label,172));if(fn)hit(18,y-10,188,30,()=>{m.press=k;m.pressAt=performance.now();fn()})}
 const stuff=S.stuff===a&&now-S.stuffAt<4000,mus=old&&G.canMount(a)
 key('class',mus?stuff?'SURE? IT IS FOR GOOD':'PUT IN THE MUSEUM':old?'RETIRED':'CLASS: '+CL[a.cls].n.toUpperCase(),367,pine,leaf,mus?()=>{if(S.stuff===a&&performance.now()-S.stuffAt<4000){S.stuff=null;G.immortalise(a)}else{S.stuff=a;S.stuffAt=performance.now()}}:old?null:()=>{a.cls=G.clsKeys()[(G.clsKeys().indexOf(a.cls)+1)%G.clsKeys().length];saveBank(G.BANK)})
 {const kb=G.BANK.kennel,busy=!!(kb&&kb.until>Date.now()),label=inKennel(a)?'BUSY IN THE KENNEL':busy?'KENNEL IS BUSY':m.can===false?'WAITING IN THE KENNEL':m.waiting?'KENNEL WITH '+m.waiting.name.toUpperCase():'SEND TO THE KENNEL'
  key('kennel',label,399,ink,oak,busy||m.can===false?null:()=>G.toGarden(m.waiting,a))}
 hit(0,0,34,32,()=>{if(m.from==='records')room=2;else G.toGarden(m.waiting,null)})
 /* the destroy key, under the chamber (Marley: destroy for GM from the dossier too). Two taps, because it is for good. */
 {const y=MEDH,pay=payOf(a),busy=inKennel(a),sure=S.kill===a&&now-S.killAt<4000,label=busy?'BUSY IN THE KENNEL':sure?'SURE? TAP AGAIN':'DESTROY  +'+pay+' GM'
  rect(0,y,W,30,ox);rect(0,y,W,1,ink);rect(4,y+29,216,1,ink)
  box(19,y+3,186,22,busy?wine:sure?danger:ruby,busy?wine:rose,wine);rect(24,y+13,2,2,wine);rect(198,y+13,2,2,wine)
  ptxt(label,112,y+10,busy?mauve:cream,fitz(label,170))
  if(!busy)hit(18,y,188,28,()=>{if(S.kill===a&&performance.now()-S.killAt<4000){S.kill=null;destroyAnimal(a);room=2}else{S.kill=a;S.killAt=performance.now()}})}
}

/* ---- Mutation dispenser: the post-fight pick (Marley's Mutation-Dispenser kit, 2026-12-19) ----
   The kit is 342 x 670 logical; here it is 224 x 439 on the palette, one art pixel per game pixel (DS = 224/342).
   Positions are the kit's layout.json times DS. The kit's animation (Onyx bobbing, monocle glint, beacons, bubbles,
   the carriage on its rail, the syringe, the snack tray) is redrawn in flat palette colours with square pixels. */
const DISP={3:new Image(),4:new Image(),cat:new Image(),icons:new Image()}
DISP[3].src='art/menus/dispenser-3.png';DISP[4].src='art/menus/dispenser-4.png';DISP.cat.src='art/menus/dispenser-onyx.png';DISP.icons.src='art/menus/dispenser-icons.png?v=bf2';DISP.build=new Image();DISP.build.src='art/menus/dispenser-build.png';DISP.africa=new Image();DISP.africa.src='art/menus/dispenser-africa.png?v=3'
const DICON=["eye","stomach","roid","hide","legs","bones","venom","spikes","gut","regen","fleas","worms","rabies","mange","squits","tapeworm","heads","binjuice","paw","cone","catnip","bladder","scream","sticky","preg","haunted","glands","ticks","prolapse","hairball","dentures","botfly","poo","chem","sneeze","lid","lead","twin","stockholm","kidney","blessing","b_knees","b_bones","b_eye","b_arms","b_slug","","","ug_sewage_gills","ug_industrial_strength_arse","ug_retractable_everything","ug_sonic_bollocks","ug_prehensile_tongue","ug_rat_bastard","ug_loose_skin","ug_fungal_colony","ug_methane_sac","ug_organised_crime","bf_morning_wood","bf_arseful_of_bees","bf_rutting_season","bf_badly_stuffed","bf_bramble_pubes","bf_unfinished_business","bf_werewolf_bite","bf_hibernation","bf_stupid_antlers","bf_bad_trip"]
/* a name plate holds 13 letters across: a longer line makes it three */
const plateLines=n=>{const two=twoLines(n);if(two.every(l=>l.length<=13))return two;const out=[''];for(const w of n.split(' '))if(out[out.length-1]&&(out[out.length-1]+' '+w).length>13)out.push(w);else out[out.length-1]=(out[out.length-1]+' '+w).trim();return out.length>3?two:out}
const DBUILD=["papery","sharknose","castiron","weepingsore","backfire","asbestos","clockwork","bigeyes","bitaway","braincell","callus","velcro","cheesy","ownfilth","loadedbollock","ninelives","testicle","allergic","restlessarse","elbows"]
const DTUBE={3:[49,112,175],4:[35,86,138,189]},DPAD=[33,86,138,190],DY=13
function openDisp(o){S.disp={opts:o.opts.slice(0,4),squad:o.squad.slice(0,4),pick:o.pick,snacks:o.snacks,choice:-1,pad:-1,rail:112,prev:performance.now(),shot:0,snack:0,arm:0,page:0,pageAt:performance.now()}}
/* a name over two lines, split at the space that keeps both short */
function twoLines(s){const w=s.split(' ');if(w.length<2)return[s];let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),m=Math.max(a.length,b.length);if(!best||m<best[2])best=[a,b,m]}return[best[0],best[1]]}
function dispCorners(x,y,w,h){for(const a of [-1,1])for(const b of [-1,1]){const X=x-a*w/2,Y=y-b*h/2,R=(dx,dy,ww,hh,c)=>rect(a>0?X+dx:X-dx-ww,b>0?Y+dy:Y-dy-hh,ww,hh,c)
 R(-1,-1,10,4,ink);R(-1,-1,4,10,ink);R(0,0,8,2,lemon);R(0,0,2,8,lemon)}}
function dispUI(){
 const d=S.disp,now=performance.now(),t=still?0:now/1000,n=d.opts.length>3?4:3,xs=DTUBE[n],busy=d.shot||d.snack
 /* resolve: the syringe takes 0.8 s, the snack tray 1.2 s, then the game moves on */
 if(d.shot&&now-d.shot>=(still?0:800)){const m=d.opts[d.choice],a=d.squad[d.pad];S.disp=null;d.pick(m,a);return}
 if(d.snack&&now-d.snack>=(still?0:1200)){S.disp=null;d.snacks();return}
 rect(0,0,W,DISPH,night)
 const art=DISP[n];if(art.complete&&art.naturalWidth){g.drawImage(art,0,0,224,1,0,0,224,DY+1);g.drawImage(art,0,DY)}
 /* Onyx leans over the top, bobbing; his monocle glints every three seconds */
 {const y=1+round(sin(t*2)*.9);if(DISP.cat.complete&&DISP.cat.naturalWidth)g.drawImage(DISP.cat,70,y)
  const gl=still?0:Math.max(0,1-Math.abs(t%3-1.5)*4),k=round(gl*5);if(k){rect(131,y+22-k,1,2*k+1,cream);rect(131-k,y+22,2*k+1,1,cream)}}
 /* beacons flash in turn */
 if(!still)[52,172].forEach((x,i)=>{if((floor(now/420)+i)%2)return
  rect(x,10,1,3,lemon);rect(x-12,26,3,1,lemon);rect(x+10,26,3,1,lemon);rect(x-9,15,1,1,lemon);rect(x-10,14,1,1,lemon);rect(x+9,15,1,1,lemon);rect(x+10,14,1,1,lemon);rect(x-1,24,2,5,cream)})
 /* header: the chosen mutation's name */
 {const m=d.opts[d.choice];if(m){const L=wrap(m.n.toUpperCase(),19).slice(0,2);L.forEach((s,i)=>txt(s,112,(L.length>1?53:58)+i*11,gold,1,1))}
  else{txt('GENE UPGRADE',112,53,gold,1,1);txt('CHOOSE A MUTATION',112,64,lilac,1,1)}}
 /* tubes: icon, bubbles, name plate */
 const dt=Math.min(60,Math.max(0,now-d.prev))/1000;d.prev=now
 const dest=d.choice<0?112:xs[d.choice];d.rail=still?dest:d.rail+Math.sign(dest-d.rail)*Math.min(Math.abs(dest-d.rail),dt*347)
 xs.forEach((x,i)=>{const m=d.opts[i];if(!m)return
  const af=AFRICA.mut.findIndex(q=>q.id===m.id),bk=DBUILD.indexOf(m.id),k=af>=0?af:bk>=0?bk:DICON.indexOf(m.id),sheet=af>=0?DISP.africa:bk>=0?DISP.build:DISP.icons,z=bk>=0?64:32,bob=still?0:round(sin(t*1.7+i*1.3))
  if(k>=0&&sheet.complete&&sheet.naturalWidth)g.drawImage(sheet,(k%8)*z,floor(k/8)*z,z,z,x-16,141+bob,32,32)
  if(!still)for(let j=0;j<6;j++){const f=(t*(.21+j%4*.095)+.618*j+i*.33)%1;if(sin(f*Math.PI)<.3)continue
   const bx=round(x+sin(j*45+i+f*4)*13),by=round(183-f*52)
   if(j%3)rect(bx,by,1,1,cream);else{rect(bx,by-1,1,1,cream);rect(bx-1,by,1,1,cream);rect(bx+1,by,1,1,cream);rect(bx,by+1,1,1,cream)}}
  plateLines(m.n).forEach((s,r,all)=>ptxt(s,x,all.length>2?196+r*5:(all.length>1?198:201)+r*6,i===d.choice?gold:cream,.5))
  if(i===d.choice)dispCorners(x,155,45,67)
  if(!busy)hit(x-(n===3?31:25),108,n===3?62:50,105,()=>{if(d.choice!==i){d.choice=i;d.page=0;d.pageAt=performance.now();d.arm=0}})})
 /* the carriage runs along the rail to the chosen tube; the syringe drops when it fires */
 {const r=round(d.rail),s=d.shot?(now-d.shot)/1000:-1,p=s>=0&&s<.8?Math.min(1,s*5,(.8-s)*4):0,e=round(p*22),y=DY+76
  rect(r-3,y+3,6,9+e,ink);rect(r-2,y+4,4,8+e,mauve);rect(r-1,y+4,1,8+e,cream)
  rect(r-1,y+17+e,3,11,ink);rect(r,y+18+e,1,9,cream)
  rect(r-6,y+10+e,12,10,ink);rect(r-5,y+11+e,10,8,gold);rect(r-3,y+12+e,7,6,teal);rect(r-3,y+12+e,2,5,cyan)
  rect(r-22,y-7,43,15,ink);rect(r-20,y-6,39,12,rust);rect(r-20,y-5,39,8,gold)
  for(const x of [-18,15])for(const j of [-3,0,3])rect(r+x,y+j,3,1,brown)
  rect(r-14,y-9,27,18,ink);rect(r-12,y-8,23,16,gold);rect(r-11,y-7,21,2,lemon);rect(r-11,y-4,21,10,ink)
  for(let j=0;j<7;j++)rect(r-10+3*j,y-2,2,6,j<(t*6)%8?cyan:navy)
  if(p&&floor(now/90)%2){rect(49,351,126,1,lemon);rect(49,381,126,1,lemon);rect(49,351,1,31,lemon);rect(174,351,1,31,lemon)}
  if(p&&d.pad>=0)spark(DPAD[d.pad]+12,300,round(p*4),lemon)}
 /* readout: what the chosen mutation does, three lines at a time */
 {const m=d.opts[d.choice],say=d.arm?'Skip the mutation and heal the whole squad to full. Coward\'s choice.':m?m.d:G.CAT+': Choose a mutation. All of them are improvements, because I made them.'
  const L=wrap(say,23),pages=Math.ceil(L.length/3);if(!still&&pages>1&&now-d.pageAt>3500){d.page++;d.pageAt=now}
  const pg=d.page%pages;L.slice(pg*3,pg*3+3).forEach((s,i)=>txt(s,20,225+i*11,d.arm?gold:grass))
  if(pages>1){for(let i=0;i<pages;i++)rect(203-(pages-1-i)*4,256,2,2,i===pg?grass:pine);hit(18,220,189,40,()=>{d.page++;d.pageAt=performance.now()})}}
 /* the squad on its four pads, health in the slot below each */
 {const a=d.squad[d.pad];if(a)ptxt(a.name,112,273,cream,fitz(a.name,116));else txt('WHO GETS IT?',112,273,cream,1,1)}
 DPAD.forEach((x,i)=>{const a=d.squad[i];if(!a)return
  drawAnimal(a,x,324,1,still?0:tick+i*2)
  const max=baseStats(a).hp,hp=Math.max(0,Math.min(max,a.hpNow==null?max:a.hpNow)),w=Math.max(hp>0?1:0,round(22*hp/max))
  rect(x-11,335,w,4,hp*3<=max?danger:hp*3<=max*2?gold:grass)
  if(i===d.pad)dispCorners(x,313,48,57)
  if(!busy)hit(x-26,285,52,60,()=>{d.pad=i;d.arm=0})})
 /* inject */
 {const who=d.squad[d.pad],mu=d.opts[d.choice],dup=!!(who&&mu&&mu.flag&&(who.muts||[]).includes(mu.id)),   // a second dose of a mutation with an effect does nothing
   ready=mu&&who&&!dup,there=Math.abs(d.rail-dest)<1,label=d.shot?'INJECTING':d.choice<0?'PICK A MUTATION':dup?'HAS IT ALREADY':!ready?'PICK AN ANIMAL':'INJECT'
  txt(label,112,362,ready?pine:leaf,1,1)
  if(ready&&there&&!busy)hit(36,346,152,39,()=>{d.shot=performance.now()})}
 /* snacks: the tray slides out of the hatch; needs a second tap, because it gives up the mutation */
 if(d.snack){const k=(now-d.snack)/1000,f=Math.min(1,k*4,(1.2-k)*4);g.save();g.beginPath();g.rect(19,399,69,30);g.clip()
  const x=52,y=round(386+29*f);rect(x-24,y-9,48,19,ink);rect(x-23,y-8,46,16,tan);rect(x-20,y-8,40,13,cream)
  for(const u of [-7,7]){rect(x+u-6,y-4,12,9,rust);rect(x+u-4,y-6,8,13,rust);rect(x+u-5,y-3,10,7,gold);rect(x+u-3,y-5,6,11,gold);for(const [a,b] of [[-3,-3],[2,-1],[-1,2]])rect(x+u+a,y+b,2,2,brown)}
  g.restore()}
 {const label=d.snack?'ENJOY':d.arm?'TAP AGAIN':'FIELD SNACKS';txt(label,157,406,plum,1,1)
  if(!busy)hit(95,390,125,44,()=>{if(d.arm)d.snack=performance.now();else{d.arm=1;d.page=0;d.pageAt=performance.now()}})}
}

const UI=[warRoom,gateUI,filesUI,labUI],SCENE=[null,gateScene,filesScene,labScene]
function draw(){
 if(!cvs)return
 E=extra()
 if(cvs.height!==HR()*K){cvs.width=W*K;cvs.height=HR()*K;size()}
 g.setTransform(K,0,0,K,0,0)
 buttons=[];g.imageSmoothingEnabled=false
 if(room===0){warRoom();return}
 if(room===1){gateUI();helmBar();return}
 if(room===2){recordsUI();helmBar();return}
 if(room===3){geneUI();return}
 if(room===4){medUI();return}
 if(room===5){if(S.disp)dispUI();return}
 rect(0,0,W,H+E,night)
 const A=ART[room],img=still?A.still:A.loop,f=tick%A.frames
 if(img.complete&&img.naturalWidth){if(still)g.drawImage(img,0,0);else g.drawImage(img,224*(f%12),160*floor(f/12),224,160,0,0,224,160)}
 try{SCENE[room](still?0:tick)}catch(e){console.warn(e)}
 helm();UI[room]()
}
let timer=0,cvs=null
function stopMenu(){clearInterval(timer);timer=0;window.removeEventListener('resize',turned);cvs=null}
/* Fill the phone: as wide and tall as the screen allows. The room screens have
   only the BACK button (Marley's call); the console with the other rooms lives in the garden. */
/* where each room is cut in two for a sideways screen (menu pixels from the top) */
const SEAM=[173,248,236,212,172,212]
function grid(){const px=Wide.on?W*Math.min(innerWidth/454,innerHeight/250):wideCap()
 K=room===0?4:Math.max(2,Math.min(6,2*Math.ceil(px*(devicePixelRatio||1)/W/2)));E=extra()
 if(cvs.width!==W*K||cvs.height!==HR()*K){cvs.width=W*K;cvs.height=HR()*K;return true}}
function size(){if(!cvs)return;const d=devicePixelRatio||1,top=cvs.getBoundingClientRect().top+scrollY,
 avW=wideCap(),avH=Math.max(300,innerHeight-top),s=Math.min(avW/W,avH/HR())
 cvs.style.width=floor(W*s*d)/d+'px';cvs.style.height=floor(HR()*s*d)/d+'px'}
function turned(){if(cvs&&grid())draw();size()}

/* The first-time tip that belongs to what is on show (tutorial.js) */
function tip(){if(cvs)G.tutor(['war'+(view||''),'trap','records','lab','dossier','mutation'][room])}
/* what is on show and how it is laid out, for the tutorial's frames */
menuScreen.peek=()=>({room,view,slot,gate:S.gate,file:S.file,report:S.report,disp:S.disp,a:S.med&&S.med.a,tab:S.med&&S.med.tab,E,ex:WARX(),H:HR()})
return menuScreen
function menuScreen(r=0,o){
 ensureDen();ensureOffers();G.GARDEN=null
 room=r;tick=0;if(!r){view='';page=0;team=null;slot=0}S.report=false;S.msg=null;S.joined=null;S.born=null;if(r===4)openMed(o.a,'garden',o);if(r===5)openDisp(o)
 {const pool=labPool(),m=pool.findIndex(a=>a.sex==='M'),f=pool.findIndex(a=>a.sex==='F');const a=pool[S.par[0]],b=pool[S.par[1]];if(m>=0&&f>=0&&!(a&&b&&a.sex!==b.sex))S.par=[f,m]}
 scr(`<div class="menuwrap"><canvas id="menu" width="${W}" height="${H}" aria-label="Lab menus: war room, stray trap, records, gene lab, the medical chamber and the mutation dispenser"></canvas></div><dialog id="petsheet" class="sheet"></dialog>`)
 if(room<4)G.roomMusic(room)   // the chamber and the dispenser keep whatever music was playing
 if(room!==5)$('#where').textContent='Under the house'
 cvs=$('#menu');g=cvs.getContext('2d')
 // whole, even number of device pixels per menu pixel: sharp art, and text sizes like 1.5 land on whole pixels
 grid();size();addEventListener('resize',turned);Wide.spread(cvs,{w:W,h:()=>HR(),cut:()=>[[0,SEAM[room]],[SEAM[room],HR()]]});trapEnter()
 if(r===1&&o&&o.born){   // a kennel birth reuses the stray reveal with other writing (Marley 2026-12-21)
  S.born=o;S.joined=o.born;S.gate=1;T.goal=[0,0,0];T.shut=[17,36,17];T.wait=[0,780,0];T.reveal=T.last=performance.now();if(still){T.shut=[17,17,17];T.wait=[0,0,0]}}
 still=CombatFX.low()
 cvs.addEventListener('click',e=>{const b0=cvs.getBoundingClientRect(),x=W*(e.clientX-b0.left)/b0.width,y=HR()*(e.clientY-b0.top)/b0.height
  const b=buttons.slice().reverse().find(b=>x>=b.x&&y>=b.y&&x<b.x+b.w&&y<b.y+b.h);if(!b)return;S.msg=null;const was=room;b.fn();if(cvs&&room!==was&&room<4)G.roomMusic(room);if(cvs&&room===1&&was!==1)trapEnter();if(cvs)draw();tip()})
 $('#petsheet').addEventListener('close',()=>{if(cvs)draw()})
 draw();let beat=0;timer=setInterval(()=>{if(!cvs||!cvs.isConnected){stopMenu();return}const third=++beat%3===0
  if(!document.hidden&&!still){if(third){tick++;draw()}else if(trapBusy()||room>=3)draw()}else if(trapBusy()||(third&&room===3&&G.BANK.kennel))draw()},33)
 G.titleCleanup=stopMenu;tip()
}
}

/* Equipment screen (Marley's Equipment kit, 2026-12-20): opens from the dossier's GEAR tab; kit text switched to Press Start 2P, icons are art/victory/<id>.png */
function equipmentLocker(G,a,returnToSheet){
 const dlg=document.createElement('dialog'),shell=document.createElement('div')
 dlg.style.cssText='margin:auto;padding:0;min-width:min(100vw,320px);max-width:100vw;height:100dvh;max-height:100dvh;border:0;background:#160f24;color:#fff3d8;overflow:hidden'
 dlg.id='locker';dlg.setAttribute('aria-label','Equipment');dlg.append(shell)
 const fitDlg=()=>{if(closed){removeEventListener('resize',fitDlg);return}dlg.style.width=Wide.on?'min(100vw,max(840px,136dvh))':Wide.tab?'min(100vw,56dvh)':'min(100vw,480px,58dvh)'};addEventListener('resize',fitDlg)
 const root=shell.attachShadow({mode:'open'}),q=s=>root.querySelector(s)
 const lookup=new Map(G.GEAR.map(it=>[it.id,it])),item=id=>lookup.get(id)||{n:String(id),d:'Unknown equipment.'}
 const path=k=>k==='bay'?'art/locker/bay.png':'art/victory/'+Grades.base(k)+'.png',escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const img=id=>'<img alt="" src="'+path(id)+'">'
 const capacity=Math.min(3,Math.max(1,G.gearSlots(a))),still=CombatFX.low()
 const worn=()=>a.gear||[],box=()=>G.BANK.gearBox||[],ids=()=>Array.from(new Set(box())).filter(k=>lookup.has(k)).sort((x,y)=>Grades.grade(y)-Grades.grade(x))   // best grade first
 const edge=id=>'data-tier="'+(Grades.UP[Grades.base(id)]?Grades.grade(id):0)+'" style="--grade:'+Grades.frame(id)+'"',twin=id=>worn().findIndex(k=>Grades.base(k)===Grades.base(id))   // twin: the slot already holding this piece at another grade
 const per=Wide.on?(innerHeight<500?10:15):innerHeight/(Wide.tab?innerHeight*.56:Math.min(innerWidth,480))<1.96?10:15
 let page=0,selected=ids()[0],slot=selected?-1:0,swap=false,closed=false,frame=0
 fitDlg()
 root.innerHTML=`<style>
 *{box-sizing:border-box}
 :host{display:block;container-type:inline-size;background:#170f25;color:#fff3d8;font:normal 2.3cqw/1.5 'Press Start 2P',monospace;text-align:left;letter-spacing:normal}
 main{height:100dvh;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;background:linear-gradient(#372741,#160f24);border-inline:3px solid #100b18;display:flex;flex-direction:column}
 button{cursor:pointer;touch-action:manipulation;color:inherit;border:0;padding:0;background:none;font:inherit}
 button:focus-visible{outline:3px solid #fff;outline-offset:-4px}
 button:disabled{cursor:default}
 header,nav,.info,.panel,.gear,.socket,footer{display:flex;align-items:center}
 header,nav,.info{justify-content:space-between}
 header,nav,.pixel,footer button{font:normal 2.65cqw/1.35 'Press Start 2P',monospace}
 header{background:#21152f;min-height:12cqw;border-block:1cqw solid #674668;border-bottom-color:#110c1d;box-shadow:inset 0 -2px #c48453}
 header button{height:11cqw;width:21cqw;font-size:2.5cqw;color:#e6d5f5}
 header b{font:inherit;font-size:4.8cqw;color:#ffce67;text-shadow:0 3px #88442e}
 .stripe{width:14cqw;height:4cqw;background:repeating-linear-gradient(-60deg,#ffb632 0 1.8cqw,#301832 1.8cqw 3.6cqw);margin:0 3.5cqw}
 .info{padding:0 3cqw;min-height:10cqw;background:#2d1d38;gap:1cqw}
 .info b{font-size:3cqw;font-weight:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .info span{color:#cbbee1;font-size:2.35cqw;white-space:nowrap}
 .info i{font:normal 3.4cqw/1 'Press Start 2P',monospace;color:#ffbf45;letter-spacing:.3cqw}
 .gear{gap:2cqw;padding:0 2cqw 2.4cqw;align-items:stretch;background:#2d1d38;border-bottom:3px solid #120c1e}
 .bay{flex:none;width:50cqw;height:50cqw;background:center/cover url("${path('bay')}");position:relative;image-rendering:pixelated;box-shadow:0 0 0 2px #120e21}
 canvas{position:absolute;inset:0;width:100%;height:100%}
 .rack{display:grid;grid-template-rows:repeat(3,1fr);gap:1.4cqw;flex:1;min-width:0}
 .socket,.cell{position:relative;background:#251832;border:2px solid #100b1a;box-shadow:inset 0 0 0 2px #624968,inset 0 -5px #392640}
 .socket{text-align:left;gap:1.6cqw;padding:1cqw 1.3cqw}
 .socket .well{display:grid;place-items:center;background:#140f22;width:12cqw;height:12cqw;flex:none;box-shadow:inset 1px 2px #090713,1px 1px #8f6993;color:#7e678d;font:normal 5cqw 'Press Start 2P',monospace}
 .well img{width:11.5cqw}
 .socket small{display:block;color:#71e2c6;font-size:2.05cqw;margin-bottom:.6cqw}
 .socket strong{display:block;font-weight:normal;font-size:2.2cqw;line-height:1.4;overflow-wrap:anywhere}
 .socket:disabled,.socket:disabled small{color:#ad9bbd}
 .lock{width:5cqw;height:4cqw;background:#907ea5;position:relative;margin-top:2cqw}
 .lock:before{content:'';position:absolute;bottom:95%;left:.6cqw;width:2cqw;height:2cqw;border:.9cqw solid #907ea5;border-bottom:0}
 .lock:after{content:'';position:absolute;top:1cqw;left:2cqw;background:#21132a;width:1cqw;height:2cqw}
 nav{min-height:11cqw;padding:0 1.8cqw 0 3cqw;background:#392642;border-top:2px solid #654566}
 nav b{font:inherit;font-size:3.05cqw;color:#ffca69;margin-right:auto}
 nav button{width:11cqw;height:10cqw;font-size:4cqw;color:#ffbe53}
 nav button:disabled{color:#74617e}
 nav span{width:15cqw;text-align:center}
 .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:1cqw;padding:1.6cqw 2cqw 2cqw;background:#21142e}
 .cell{display:grid;place-items:center;aspect-ratio:1;min-width:0;background:#382747;box-shadow:inset 0 0 0 2px #745678,inset 0 -5px #493354}
 .well[style]{box-shadow:inset 0 0 0 .8cqw var(--grade)!important}.cell[data-id]:before{content:'';position:absolute;inset:0;border:.8cqw solid var(--grade);pointer-events:none}
 .well[data-tier]{position:relative}
 [data-tier="2"]::after,[data-tier="3"]::after{content:'';position:absolute;pointer-events:none;top:7%;right:6%;width:22%;aspect-ratio:1;background:#fff7ca;clip-path:polygon(50% 0,63% 35%,100% 50%,63% 64%,50% 100%,36% 64%,0 50%,36% 35%)}
 [data-tier="2"]::after{background:#68ddff;width:16%}
 [data-tier="3"]{background-color:#663633}
 ${still?'':'[data-tier="3"]::after,[data-tier="2"]::after{animation:glint 2.5s steps(5) infinite}.cell:nth-child(3n)::after{animation-delay:-.9s}.cell:nth-child(even)::after{animation-delay:-1.6s}'}
 @keyframes glint{0%,60%,100%{transform:scale(.72)}80%{transform:scale(1.26)}}
 .cell:disabled{background:#1a1229;box-shadow:inset 0 0 0 2px #34233f}
 .cell img{width:14.5cqw;height:14.5cqw}
 img{image-rendering:pixelated}
 .cell sup{position:absolute;bottom:0;right:0;background:#160e24;color:#fff3d8;padding:.5cqw 1cqw;font:normal 2.2cqw 'Press Start 2P',monospace}
 .pick,.target{border-color:#ffbe44;box-shadow:inset 0 0 0 2px #ffe29c,inset 0 -6px #784238;background:#573342}
 .target{border-color:#6de0c5;box-shadow:inset 0 0 0 1px #6de0c5}
 .stats{display:grid;grid-template-columns:repeat(6,1fr);text-align:center;padding:2.2cqw 0;border-top:2px solid #654566;background:#1a1129}
 .stats div+div{border-left:1px solid #493354}
 .stats small{display:block;color:#bfb1d6;font-size:2.2cqw;margin-bottom:1cqw}
 .stats strong{font-size:2.8cqw;font-weight:normal}.stats span{font-size:2.2cqw}
 button:focus-visible.exit{outline:0;color:#ffe593}
 .panel{flex:1;gap:3cqw;border-top:2px solid #89608c;min-height:24cqw;padding:2.5cqw 3cqw;background:#2b1c38}
 .panel img{width:18cqw;flex:none}
 .panel b{display:block;font-weight:normal;font-size:2.8cqw;color:#ffcf69;margin-bottom:1.6cqw}
 .panel div{font-size:2.4cqw;color:#fff3d8;line-height:1.6}
 footer{padding:2cqw 3cqw max(2cqw,env(safe-area-inset-bottom));background:#1c1227;gap:2cqw;position:sticky;bottom:0;flex-shrink:0}
 footer button{height:12cqw;min-height:43px;flex:1;background:#ffb632;color:#27182e;border:2px solid #130d1c;box-shadow:inset 0 3px #ffe593,inset 0 -5px #cf6a29;font-size:3.35cqw}
 footer button:disabled{background:#594369;color:#e1d1eb;box-shadow:inset 0 3px #80658b,inset 0 -4px #382643;font-size:2.8cqw}
 .cancel{max-width:28cqw;font-size:2.65cqw;color:#fff3d8;background:#52385e;box-shadow:inset 0 3px #81658e}
 @media(max-height:680px){.grid{gap:.6cqw}.cell img{width:13cqw;height:13cqw}}
 .half{display:contents}.half:last-child>*{order:3}.stats{order:2}.half:last-child>nav,.half:last-child>.grid{order:1}
 @media(min-aspect-ratio:23/20){   /* sideways: the animal and its slots on the left, the gear box on the right. The host stays one column wide so that cqw keeps its meaning */
 :host{width:50%}main{width:200%;flex-direction:row;overflow:hidden}.half{display:flex;flex-direction:column;width:50%;height:100dvh;overflow-y:auto;scrollbar-width:none}.half:first-child{justify-content:center}.stats{border-bottom:2px solid #654566}
 }
 </style><main><div class="half"><header><button class="exit">&lt; BACK</button><b>EQUIPMENT</b><div class="stripe"></div></header>
 <div class="info pixel"><b>${escape(a.name)}</b><i>${'*'.repeat(capacity)}</i><span>LV ${G.alv(a)} ${escape(G.CL[a.cls]?.n||'')}</span></div>
 <div class="gear"><div class="bay"><canvas width="128" height="128"></canvas></div><div class="rack"></div></div><div class="stats pixel"></div></div>
 <div class="half"><nav><b>GEAR BOX</b><button aria-label="Previous page">&lt;</button><span></span><button aria-label="Next page">&gt;</button></nav>
 <div class="grid"></div><div class="panel" aria-live="polite"></div><footer></footer></div></main>`
 document.body.append(dlg);dlg.showModal()
 const cv=q('canvas'),g=cv.getContext('2d')
 function animate(){
  const L=G.lookOf(a);if(!L||!L.img)return
  const m=L.m,k=Math.min(102/m.w,104/m.gy)
  g.clearRect(0,0,128,128);g.imageSmoothingEnabled=false
  if(L.rig&&!still){Anim.draw(g,L,64,104,Math.min(k,L.flock?k:2),{who:a});return}
  g.drawImage(L.img,frame*m.w,0,m.w,m.h,Math.round(64-m.cx*k),Math.round(104-m.gy*k),Math.round(m.w*k),Math.round(m.h*k))
  frame=(frame+1)%6
 }
 animate();const timer=still?0:setInterval(animate,66)
 function close(){if(closed)return;closed=true;clearInterval(timer);dlg.close();dlg.remove();returnToSheet()}
 q('.exit').onclick=close;dlg.oncancel=e=>{e.preventDefault();close()}
 function commit(index,off){
  if(closed||(G.BANK.retired||[]).includes(a))return
  const bag=box().slice(),gear=worn().slice()
  if(index<0||index>=capacity||index>gear.length)return
  if(off){if(!gear[index])return;bag.push(...gear.splice(index,1));selected=bag.at(-1);slot=-1}
  else{
   const w=twin(selected);if(!bag.includes(selected)||gear.includes(selected)||!lookup.has(selected)||w>=0&&w!==index)return
   bag.splice(bag.lastIndexOf(selected),1)
   if(gear[index])bag.push(gear[index])
   gear[index]=selected;slot=index;selected=null
  }
  a.gear=gear;G.BANK.gearBox=bag;G.saveBank(G.BANK)
  if(off)page=Math.max(0,Math.floor(ids().indexOf(selected)/per))
  swap=false;draw()
 }
 function draw(){
  const all=ids(),pages=Math.max(1,Math.ceil(all.length/per)),gear=worn()
  page=Math.min(page,pages-1)
  q('.rack').innerHTML=Array.from({length:3},(_,i)=>{
   const id=gear[i],locked=i>=capacity
   return `<button class="socket ${swap?'target':slot===i?'pick':''}" ${locked?'disabled':''}><span class="well" ${id&&!locked?edge(id):''}>${locked?'<i class="lock"></i>':id?img(id):'+'}</span><span><small class="pixel">${locked?'LOCKED':swap?'REPLACE':id&&Grades.grade(id)>1?Grades.NAMES[Grades.grade(id)].toUpperCase():'SLOT 0'+(i+1)}</small><strong${id&&/\S{12}/.test(item(id).bn||item(id).n)?' style="font-size:1.9cqw"':''}>${locked?(i+1)+' stars':id?escape(item(id).bn||item(id).n):'Empty'}</strong></span></button>`
  }).join('')
  root.querySelectorAll('.socket').forEach((button,i)=>button.onclick=()=>{if(swap)return commit(i,false);slot=i;selected=null;draw()})
  q('nav span').textContent=(page+1)+'/'+pages
  root.querySelectorAll('nav button').forEach((b,i)=>{b.disabled=pages<2;b.onclick=()=>{page=(page+(i?1:-1)+pages)%pages;selected=all[page*per];slot=-1;swap=false;draw()}})
  q('.grid').innerHTML=Array.from({length:per},(_,i)=>{
   const id=all[page*per+i]
   if(!id)return '<button class="cell" disabled aria-label="Empty"></button>'
   const count=box().filter(k=>k===id).length
   return `<button ${edge(id)} data-id="${id}" class="cell ${selected===id?'pick':''}" aria-label="${escape(item(id).n)}">${img(id)}${count>1?'<sup>x'+count+'</sup>':''}</button>`
  }).join('')
  root.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{selected=b.dataset.id;slot=-1;swap=false;draw()})
  const id=selected||gear[slot],full=gear.length>=capacity,duplicate=gear.includes(selected),two=selected?twin(selected):-1
  const current=G.baseStats(a)
  const projected=selected&&!duplicate&&(two>=0||!full)?G.baseStats({...a,gear:two>=0?gear.map((k,i)=>i===two?selected:k):gear.concat(selected)}):current
  q('.stats').innerHTML=['hp','atk','def','spd','mov','luck'].map(k=>{
   const diff=projected[k]-current[k]
   return '<div><small>'+(k==='luck'?'LCK':k.toUpperCase())+'</small><strong>'+current[k]+'</strong>'+(diff?'<span style="color:'+(diff>0?'#71e2c6':'#ff999c')+'">'+(diff>0?'+':'')+diff+'</span>':'')+'</div>'
  }).join('')
  q('.panel').innerHTML=id?img(id)+'<div><b class="pixel">'+escape(item(id).n)+'</b>'+escape(item(id).d)+(selected&&Grades.grade(id)<3&&Grades.UP[id.split('.')[0]]&&box().filter(k=>k===id).length>=Grades.NEED?'<br><span style="color:#71e2c6">Three the same. Combine them at Sid\'s bins.</span>':'')+'</div>':'<div><b class="pixel">EMPTY SLOT</b>'+(all.length?'Choose an item from the gear box.':'Find gear in tough fights, at the Corner Shop or in Sid\'s bins.')+'</div>'
  const label=swap?'TAP A SLOT ABOVE':!id?'CHOOSE GEAR':!selected?'UNEQUIP':duplicate?'ALREADY EQUIPPED':two>=0?'SWAP WITH '+Grades.NAMES[Grades.grade(gear[two])].toUpperCase():full?'SWAP GEAR':'EQUIP'
  q('footer').innerHTML=(swap?'<button class="cancel">CANCEL</button>':'')+'<button class="act" '+(swap||!id||duplicate?'disabled':'')+'>'+label+'</button>'
  if(swap)q('.cancel').onclick=()=>{swap=false;draw()}
  q('.act').onclick=()=>{if(!selected)commit(slot,true);else if(two>=0)commit(two,false);else if(full){swap=true;draw();q('main').scrollTop=0}else commit(gear.length,false)}
 }
 draw();G.tutor('locker')
}
