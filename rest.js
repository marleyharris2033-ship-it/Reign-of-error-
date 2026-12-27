/* Rest stop campfire scene (Marley's Rest-Stop kit, 2026-12-21). window.restStop({team,lookOf,finish}) draws on #restCanvas and returns a stop function. */
(()=>{
const glyph={" ":[0,0,0,0,0,0,0,0],"!":[28,28,28,12,12,0,12,0],"\"":[54,54,54,0,0,0,0,0],"#":[54,127,54,54,54,127,54,0],"$":[8,62,11,62,104,63,8,0],"%":[70,37,19,8,100,82,49,0],"&":[14,27,27,14,91,51,126,0],"'":[12,12,12,0,0,0,0,0],"(":[48,24,12,12,12,24,48,0],")":[6,12,24,24,24,12,6,0],"*":[0,54,28,127,28,54,0,0],"+":[0,24,24,126,24,24,0,0],",":[0,0,0,0,0,12,12,6],"-":[0,0,0,126,0,0,0,0],".":[0,0,0,0,0,12,12,0],"/":[64,32,16,8,4,2,1,0],"0":[28,50,99,99,99,38,28,0],"1":[24,28,24,24,24,24,126,0],"2":[62,99,112,60,30,7,127,0],"3":[126,48,24,60,96,99,62,0],"4":[56,60,54,51,127,48,48,0],"5":[63,3,63,96,96,99,62,0],"6":[60,6,3,63,99,99,62,0],"7":[127,99,48,24,12,12,12,0],"8":[30,35,39,30,121,97,62,0],"9":[62,99,99,126,96,48,30,0],":":[0,12,12,0,12,12,0,0],";":[0,12,12,0,12,12,6,0],"<":[48,24,12,6,12,24,48,0],"=":[0,0,127,0,127,0,0,0],">":[6,12,24,48,24,12,6,0],"?":[62,127,99,48,28,0,28,0],"@":[62,65,93,85,125,1,62,0],"A":[28,54,99,99,127,99,99,0],"B":[63,99,99,63,99,99,63,0],"C":[60,102,3,3,3,102,60,0],"D":[31,51,99,99,99,51,31,0],"E":[127,3,3,63,3,3,127,0],"F":[127,3,3,63,3,3,3,0],"G":[124,6,3,115,99,102,124,0],"H":[99,99,99,127,99,99,99,0],"I":[126,24,24,24,24,24,126,0],"J":[96,96,96,96,96,99,62,0],"K":[99,51,27,15,31,59,115,0],"L":[6,6,6,6,6,6,126,0],"M":[99,119,127,107,107,99,99,0],"N":[99,103,111,123,115,99,99,0],"O":[62,99,99,99,99,99,62,0],"P":[63,99,99,99,63,3,3,0],"Q":[62,99,99,99,123,51,94,0],"R":[63,99,99,115,31,59,115,0],"S":[62,99,3,62,96,99,62,0],"T":[126,24,24,24,24,24,24,0],"U":[99,99,99,99,99,99,62,0],"V":[99,99,99,119,62,28,8,0],"W":[107,107,107,107,127,119,34,0],"X":[99,99,54,28,54,99,99,0],"Y":[102,102,102,60,24,24,24,0],"Z":[127,112,56,28,14,7,127,0],"[":[60,12,12,12,12,12,60,0],"\\":[1,2,4,8,16,32,64,0],"]":[30,24,24,24,24,24,30,0],"^":[28,54,0,0,0,0,0,0],"_":[0,0,0,0,0,0,0,127],"`":[8,16,0,0,0,0,0,0],"a":[0,0,62,96,126,99,126,0],"b":[3,3,63,99,99,99,62,0],"c":[0,0,126,3,3,3,126,0],"d":[96,96,126,99,99,99,126,0],"e":[0,0,62,99,127,3,62,0],"f":[112,24,126,24,24,24,24,0],"g":[0,0,126,99,99,126,96,62],"h":[3,3,63,99,99,99,99,0],"i":[24,0,28,24,24,24,126,0],"j":[48,0,56,48,48,48,48,30],"k":[3,3,99,51,31,51,99,0],"l":[28,24,24,24,24,24,126,0],"m":[0,0,63,109,109,109,109,0],"n":[0,0,63,99,99,99,99,0],"o":[0,0,62,99,99,99,62,0],"p":[0,0,63,99,99,63,3,3],"q":[0,0,126,99,99,126,96,96],"r":[0,0,118,14,6,6,6,0],"s":[0,0,62,3,62,96,63,0],"t":[24,24,126,24,24,24,24,0],"u":[0,0,99,99,99,99,126,0],"v":[0,0,102,102,102,60,24,0],"w":[0,0,107,107,107,107,54,0],"x":[0,0,99,54,28,54,99,0],"y":[0,0,99,99,99,126,96,62],"z":[0,0,127,56,28,14,127,0],"{":[48,24,24,12,24,24,48,0],"|":[24,24,24,24,24,24,24,0],"}":[6,12,12,24,12,12,6,0],"~":[0,0,14,93,56,0,0,0],"\u00a3":[60,102,6,63,6,6,127,0]};
const chats=[
["Who's on watch?","I'm on a zero hours contract."],
["Did you put the fire out?","Yeah. It came back."],
["Why's the tea crunchy?","I've used a stock cube."],
["I miss my bed.","You sleep in a tyre.","I miss my tyre."],
["Is that my good sock?","It is a tea bag now."],
["I can hear my heartbeat.","That's me clapping. Well done."],
["Where'd you get the ham?","Do you want the ham or the story?"],
["Pass the salt.","That's grit.","Pass the grit."],
["Have we got any milk?","Give me ten minutes.","I'll have it black."],
["You said you knew first aid.","I said I knew a bloke called Aidy."],
["Why's your tail on fire?","I'm drying it."],
["Do you reckon we'll make it?","I've just cancelled my dentist."],
["Has anyone seen my flask?","Was it full of soup?","It was a urine sample."],
["I think I'm concussed.","You said that.","I think I'm concussed."],
["That was my last biscuit.","Then why was it in your mouth unattended?"],
["You snore like my dad.","Aw. You miss him?","No. He died doing that."],
["You've got gravy on you.","Where?","Between the gravy and the other gravy."],
["Who's nicked my pillow?","That was a loaf."],
["I'm going to write a will.","You own a spoon.","You were getting it."],
["Do you want a brew?","Please.","Put the kettle on then."],
["What's that smell?","My feet.","All of them?"],
["Is this seat taken?","That's my brother."],
["Don't eat the label.","It said peel here.","Yeah. Peel."],
["I saw a light at the end.","That was me checking your teeth for gold."],
["Is that a human tooth?","Don't start. It's been a lovely evening."],
["I can still taste blood.","Have a mint.","Now it's minty blood."],
["How much longer?","Five minutes.","You said that an hour ago.","And I've stuck to it."],
["Why are you whispering?","I owe my echo six quid."],
["I've lost a lot of blood.","I've got some on my shoe if that helps."],
["How's the stew?","It's got a collar in it."],
["You're my best mate.","I'm not swapping dinners."],
["What's for pudding?","The other half of the onion."]]
const solos=["Right. Who the fuck just coughed?","I've made two teas again.","If I die, I'm having my own stuff.","Lovely. A bit of peace. I hate it."]
let previous=-1
const art=new Image();art.src='art/rest/camp.png'
window.restStop=function({team,lookOf,finish}){
const c=document.getElementById('restCanvas'),g=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches
const H=410,W=224,ink='#251426',cream='#fff0c6',gold='#ffbe48',green='#83eeaf',red='#ed6040',mauve='#ad8aab'
c.width=W*4;c.height=H*4;g.scale(4,4);g.imageSmoothingEnabled=false
const round=Math.round,sin=Math.sin,clamp=x=>Math.max(0,Math.min(1,x))
const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(round(x),round(y),round(w),round(h))}
function label(s,x,y,col=cream,z=1,align=0){
 s=String(s);x-=align*s.length*4*z
 for(const ch of s){(glyph[ch]||glyph['?']).forEach((bits,j)=>{for(let i=0;i<8;i++)if(bits&(1<<i))r(x+i*z,y+j*z,z,z,col)});x+=8*z}
}
function panel(x,y,w,h,fill,hi,lo){
 r(x-2,y,w+4,h,ink);r(x,y-2,w,h+4,ink);r(x,y,w,h,fill);r(x,y,w,2,hi);r(x,y,2,h,hi);r(x+w-2,y,2,h,lo);r(x,y+h-2,w,2,lo)
}
function oval(x,y,w,h,col){for(let i=-h;i<=h;i++){let a=round(w*Math.sqrt(1-i*i/(h*h)));r(x-a,y+i,2*a+1,1,col)}}
function barrel(t){
 for(let j=0;j<8;j++){
  const u=(t*.42+j/8)%1;g.globalAlpha=.22*(1-u);oval(112+sin(j+u*5)*9,104-u*59,round(3+u*5),4,'#c5b5af')
 }
 g.globalAlpha=1
 oval(112,144,26,5,'#653137')
 r(95,115,34,29,ink);oval(112,143,16,3,ink)
 r(97,115,30,28,'#702938');r(99,115,21,28,'#b8442f');r(101,116,5,26,'#e6652f')
 for(let y of [115,126,138]){r(94,y,36,5,ink);r(95,y,34,3,'#78414a');r(96,y,26,1,'#ffad54');r(99,y+1,6,1,'#d76336')}
 for(let i=0;i<5;i++)r(100+i*6,132,3,3,ink)
 oval(112,114,18,4,ink);oval(112,114,16,3,'#ff8e28')
 for(let k=0;k<3;k++){
  for(let j=-2;j<=2;j++){
   const h=round((31-6*Math.abs(j)+sin(t*8+j*5)*6+sin(t*13+j)*3)*(1-k*.31))
   for(let d=0;d<h;d++){
    const u=d/h,w=round((6-k)*(1-u)),x=112+j*(5-k)+sin(u*5-t*6+j)*u*4
    r(x-w,114-d,2*w+1,1,['#ef4820','#ff9a16','#fff18a'][k])
   }
  }
 }
 for(let i=0;i<11;i++){let u=(t*.68+i*.273)%1;r(112+sin(i*12+u*3)*16,106-u*42,1,2,i%2?gold:cream)}
}
const places=[[[68,143]],[[55,138],[170,138]],[[55,132],[169,133],[76,184]],[[55,129],[169,129],[65,182],[159,182]]][team.length-1]||[]
const bodies=team.map(v=>lookOf(v.a))
function animal(i,t,speaking){
 const [x,y]=places[i],L=bodies[i],dir=x<112?1:-1,sleep=i===2,chew=i===1
 oval(x,y,23,4,'#6e353a')
 if(!L?.img)return
 const m=L.m,k=L.flock ? .625 : 1.25,fr=sleep?4:Math.floor(t*5+i)%6
 g.save();g.translate(x,y);g.scale(dir,1)
 if(sleep){r(-24,-15,46,16,'#603045');r(-22,-16,43,12,'#b25044')}
 if(sleep){g.beginPath();g.rect(-32,-62,64,58);g.clip()}
 if(L.rig&&!still)Anim.draw(g,L,0,sleep?7+round(sin(t*3)):0,k,{who:team[i].a,sleep,quiet:chew||speaking})
 else g.drawImage(L.img,fr*m.w,0,m.w,m.h,-m.cx*k,-m.gy*k+(sleep?7+round(sin(t*3)):speaking?round(sin(16*t)*1.5):0),m.w*k,m.h*k)
 if(sleep){r(-24,-10,48,12,'#652e45');r(-23,-10,46,9,'#be5045');r(-23,-9,46,2,'#ee965a');r(12,-10,4,10,'#e38c52')}
 if(chew){let yy=-20-round(4*sin(t*6));r(8,yy,16,9,ink);r(9,yy,14,3,'#ffb449');r(11,yy-2,10,2,ink);r(12,yy-1,8,2,'#ffc965');r(14,yy,2,1,cream);r(18,yy+1,1,1,cream);r(9,yy+4,13,1,'#b7d94a');r(9,yy+6,14,2,'#e48939');for(let j=0;j<3;j++)r(24+j,yy+((j*3+t*15)%11),1,1,gold)}
 g.restore()
 if(sleep){oval(x,y,25,4,'#602639');r(x-23,y-3,46,5,'#a74239');r(x-19,y-1,13,1,'#d06746')}
 if(sleep){for(let j=0;j<2;j++)label('Z',x+21+j*6,y-32-j*11+sin(t*3+j)*2,cream,.75)}
 if(speaking){let h=y-55+round(sin(t*5));for(let d=0;d<4;d++)r(x-4+d,h+d,9-2*d,1,gold)}
}
let idx=previous<0?Math.floor(Math.random()*chats.length):(previous+1+Math.floor(Math.random()*(chats.length-1)))%chats.length;previous=idx
const lines=team.length>1?chats[idx]:[solos[idx%solos.length]]
let start=performance.now(),last=start,line=0,closed=false,frame=0
function draw(){
 if(closed)return
 const now=performance.now(),t=still?0:(now-start)/1000
 if(!still&&now-last>=2700&&line<lines.length-1){line++;last=now}
 const speaker=line%2
 r(0,0,W,H,'#191122')
 if(art.naturalWidth)g.drawImage(art,0,0,224,224)
 g.globalAlpha=.10+.035*sin(t*10);oval(112,138,69,38,'#ffad27');g.globalAlpha=1
 panel(52,7,120,23,'#462533','#ac6142','#301425')
 label('REST STOP',112,13,gold,1.5,1)
 for(let i=0;i<team.length;i++)animal(i,t,i===speaker)
 barrel(t)
 panel(7,194,210,65,'#352039','#a46458','#5c354b')
 label(shortName(team[speaker].a.name,18).toUpperCase(),15,202,gold)
 label((line+1)+'/'+lines.length,207,202,mauve,1,2)
 let rows=['']
 for(let word of lines[line].split(' ')){
  let s=(rows.at(-1)+' '+word).trim()
  if(s.length>24)rows.push(word);else rows[rows.length-1]=s
 }
 rows.forEach((l,j)=>label(l,15,216+j*12))
 if(line<lines.length-1)for(let i=0;i<4;i++)r(203+i,244+i,1,7-2*i,gold)
 const all=still||t>=2.25
 label(all?'FULL HEALTH':'PATCHING UP',112,270,all?green:gold,1,1)
 for(let x of [10,168])r(x,273,46,1,'#694354')
 team.forEach(({a,before,max},i)=>{
  const yy=round(322+(i-(team.length-1)/2)*21)
  const p=still?1:clamp((t-.32-i*.16)/1.4),value=round(before+(max-before)*(1-(1-p)**2))
  const name=shortName(a.name,12)
  label(name,10,yy-4,cream)
  r(110,yy-5,49,10,'#583349');r(111,yy-4,47,8,'#311931')
  const w=round(47*value/max);r(111,yy-4,w,8,green);r(111,yy-4,w,2,'#d4ffd3');r(111,yy+2,w,2,'#349875')
  label(value+'/'+max,214,yy-4,green,1,2)
 })
 panel(9,372,206,30,gold,'#ffe695','#c75d29');label('BACK TO MAP',112,381,ink,1.5,1)
 c.setAttribute('aria-label',team[speaker].a.name+' says '+lines[line]+'. Squad healed. Tap the dialogue to advance or choose Back to map.')
}
function action(e){
 const b=c.getBoundingClientRect(),y=(e.clientY-b.top)*H/b.height
 if(y>=367||e.key==='Enter'){if(closed)return;stop();finish()}
 else if(y>=190&&y<265||e.key===' '){line=(line+1)%lines.length;last=performance.now();draw()}
}
function stop(){closed=true;clearInterval(frame);c.removeEventListener('click',action);c.removeEventListener('keydown',action);art.onload=null}
c.addEventListener('click',action);c.addEventListener('keydown',action);art.onload=draw;draw()
if(!still)frame=setInterval(()=>{if(!c.isConnected)stop();else draw()},1000/24)
return stop
}
})()
