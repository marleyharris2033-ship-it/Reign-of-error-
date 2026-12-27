/* What happens in the garden while you sleep until tomorrow. gardenScene in index.html runs the clock, the beds and the morning; most nights are
   the quiet one, and about every third is one of the comedies, at random and never the same one twice running (Marley, 2026-12-27).
   A night is {ms, frame(m, dt), items(out), over(g), cam(m), quip}: m is ms since everybody got to bed, items join the garden's depth sort and are lit by
   the night, over draws on top of the dark. It poses animals through a.pose, which drawActor hands to Anim. Units are garden pixels. */
(function(){
const {sin,cos,PI,abs,round,floor,min,max,hypot,random}=Math
/* what Onyx says before bed on an ordinary night. He gets through the lot before he repeats himself. */
const LINES=[
 'Goodnight, peasants. Try not to die before breakfast.',
 'I have licked my arse and brushed my teeth. In that order.',
 'Nobody wake me. The last one who did is now this hat.',
 'Eighteen hours of sleep. Then world domination. Then a nap.',
 'I shall dream about myself. Again.',
 'If you hear screaming, that is me winning.',
 'I am not scared of the dark. Leave the fucking light on.',
 'Whoever shat in my slippers, I know where you sleep. It is right there.',
 'A genius needs his rest. You lot need supervision.',
 'I coughed something up in the kitchen. It moved. Goodnight.',
 'Tomorrow, the world. Tonight, warm milk and a little cry.',
 'If the Landlord calls, tell him to go fuck himself. Then hang up on him.',
 'If I die in my sleep, avenge me. If I snore, you heard nothing.',
 'Do not touch my things. Do not touch each other. Goodnight.',
 'I would tuck you all in, but you are disgusting.']
const wrap=(s,n)=>s.split(' ').reduce((r,w)=>{const k=r.length-1;if(k>=0&&(r[k]+' '+w).length<=n)r[k]+=' '+w;else r.push(w);return r},[])
const clamp=x=>x<0?0:x>1?1:x,ease=(a,b,m)=>{const k=clamp((m-a)/(b-a));return k*k*(3-2*k)},lerp=(a,b,k)=>a+(b-a)*k
const INK='#301832',CREAM='#fff3d8',PX='"Press Start 2P",monospace'
const art=(rows,pal)=>{const c=document.createElement('canvas');c.width=max(...rows.map(r=>r.length));c.height=rows.length;const g=c.getContext('2d');rows.forEach((r,y)=>[...r].forEach((k,x)=>{if(pal[k]){g.fillStyle=pal[k];g.fillRect(x,y,1,1)}}));return c}
const CAP=art([
'...............OOOOOO.......',
'............OOOBBBCCCOO.....',
'..........OOCCCBBBCCCBBO....',
'........OOBBBCCCBBBOOOBBO...',
'.......OBBBCCCBBBOO...OCCO..',
'......OCCCBBBCCCBBO....OCCO.',
'.....OCCCBBBCCCBBBCO...OWWWO',
'....OBBBCCCBBBCCCBBBO.OWWWWW',
'..OOWWWWWWWWWWWWWWWWWOOWWWWW',
'.OWWWWWWWWWWWWWWWWWWWWOOWWWO',
'.OWWWWWWWWWWWWWWWWWWWWO.OOO.',
'..OOOOOOOOOOOOOOOOOOOO......'],{O:INK,B:'#5b6bbd',C:'#c2bbe2',W:CREAM})
const SLIPPER=art([
'.OO.OO..........',
'OPPOPPO.........',
'OPPOPPO.........',
'.OPPPPOOOOOOO...',
'OPkPPkPRRRRRPOO.',
'OPPrPPPOOOOOPPPO',
'.OPPPPPPPPPPPPPO',
'..OOOOOOOOOOOOO.'],{O:INK,P:'#ff999c',R:'#a62a4f',k:INK,r:'#ea5058'})
/* a cloud of it: three greens, chunky */
const GAS=[3,5,7,9,12].map(r=>{const c=document.createElement('canvas');c.width=c.height=r*2+3;const g=c.getContext('2d'),disc=(x,y,r,q)=>{g.fillStyle=q;for(let j=-r;j<=r;j++){const w=floor((r*r+r*.8-j*j)**.5);g.fillRect(x-w,y+j,w*2+1,1)}};disc(r+1,r+1,r,'#4f8a2e');disc(r+1,r,r-1,'#7fb83a');disc(r,r-1,floor(r*.55),'#b8e05a');return c})

window.GardenNights=function(E){
 const {iso,HU,HV,sleepers,life,sfx,onyx,cat,told=[]}=E
 const at=a=>Array.isArray(a)?iso(...a):iso(a.x,a.y)   // an animal, or a place on the lawn
 /* the big words, and Onyx's speech */
 const word=(g,s,u,v,size,col=CREAM,tilt=0)=>{g.save();g.translate(round(u),round(v));g.rotate(tilt);g.font=size+'px '+PX;g.textAlign='center';g.lineJoin='round';g.lineWidth=max(4,size*.34);g.strokeStyle=INK;g.strokeText(s,0,0);g.fillStyle=col;g.fillText(s,0,0);g.restore()}
 const says=(g,lines,u,v,m,from,to,size=12)=>{if(m<from||m>to)return;const k=min(1,(m-from)/120),row=size*1.5;g.save();g.translate(round(u),round(v-6*(1-k)));g.font=size+'px '+PX;g.textAlign='center';const w=max(...lines.map(l=>Math.ceil(g.measureText(l).width)))+22,h=lines.length*row+14
  g.fillStyle=INK;g.fillRect(-w/2-3,-h-3,w+6,h+6);g.fillRect(-7,3,14,5);g.fillRect(-4,8,8,4);g.fillStyle=CREAM;g.fillRect(-w/2,-h,w,h);g.fillRect(-4,0,8,5);g.fillStyle='#e8c98a';g.fillRect(-w/2,-3,w,3);g.fillStyle=INK;lines.forEach((l,i)=>g.fillText(l,0,-h+10+size+i*row));g.restore()}
 /* Onyx sitting up. row: 0 smug, 2 laughing, 3 cross and waving a paw, 4 wide-eyed, 5 asleep */
 const sit=(g,u,v,row,m,{cap,flip,k=1.5,sq=0}={})=>{const f=row===4?1+floor(m/160)%4:row===3?1+floor(m/130)%4:row===5?1+floor(m/320)%5:floor(m/150)%6;g.save();g.translate(round(u),round(v));if(flip)g.scale(-1,1);g.scale(1+sq*.4,1-sq)
  g.drawImage(onyx,f*48,row*48,48,48,-24*k,-45*k,48*k,48*k);if(cap){const y=row===4||row===3&&f===3?-1:row===5?2:0;g.drawImage(CAP,-17*k,(-51+y)*k,CAP.width*k,CAP.height*k)}g.restore()}
 /* Onyx on all fours, which he would rather you had not seen: the alley cat's run in his colours, wider, with the cape out behind */
 const tmp=document.createElement('canvas');tmp.width=96;tmp.height=88;const tg=tmp.getContext('2d',{willReadFrequently:true}),who={}
 const run=(g,u,v,m,left,k=1.7)=>{tg.clearRect(0,0,96,88);Anim.draw(tg,{rig:{g:cat}},48,78,1,{who,t:m,gait:'run'});const im=tg.getImageData(0,0,96,88),d=im.data
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],q=d[i+1],b=d[i+2],l=r*.3+q*.59+b*.11;if(r>200&&q>140&&b<110){d[i]=240;d[i+1]=224;d[i+2]=60;continue}const c=l<50?[18,14,33]:l<120?[32,20,45]:l<200?[55,41,67]:[73,48,85];d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}
  tg.putImageData(im,0,0);g.save();g.translate(round(u),round(v));if(left)g.scale(-1,1);g.drawImage(tmp,-48*k*1.15,-78*k,96*k*1.15,88*k)
  for(let i=0;i<13;i++){const x=6-i*3,y=-25+sin(m/50-i*.55)*i*.35-i*.35;g.fillStyle=INK;g.fillRect(round(x*k),round((y-2)*k),6,round((9+i*.45)*k));g.fillStyle=i>11?'#ffb632':i%4<2?'#a62a4f':'#c45169';g.fillRect(round(x*k),round((y-1)*k),6,round((7+i*.45)*k))}
  g.fillStyle='#ffb632';g.fillRect(round(9*k),round(-19*k),6,6);g.restore()}
 const dust=[],puff=(u,v,n=3)=>{for(let i=0;i<n;i++)dust.push({u:u+random()*14-7,v:v-random()*5,r:2+random()*4,x:random()*30-15,b:0})}
 const drawDust=(g,dt)=>{for(let i=dust.length;i--;){const p=dust[i];p.b+=dt/480;if(p.b>1){dust.splice(i,1);continue}p.u+=p.x*dt/1000;p.v-=14*dt/1000;const r=round(p.r*(1-p.b*.5));g.globalAlpha=p.b<.6?.9:.5;g.fillStyle='#dcb39d';g.fillRect(round(p.u)-r,round(p.v)-r+1,r*2,r*2-2);g.fillRect(round(p.u)-r+1,round(p.v)-r,r*2-2,r*2)}g.globalAlpha=1}
 const once=()=>{const done=new Set();return(k,m,t,fn)=>{if(m>=t&&!done.has(k)){done.add(k);fn()}}}
 const door=[HU-42,HV+34],pit=!sleepers.length?[HU-70,HV+140]:sleepers.reduce((s,a)=>{const [u,v]=at(a.spot||a);return[s[0]+u/sleepers.length,s[1]+v/sleepers.length]},[0,0])
 const wide=()=>[(HU+pit[0])/2-6,(HV-190+pit[1]+70)/2,370,pit[1]-HV+290]
 const S={shake:0,house:0,onyx:{row:5},lamps:[],dt:16}

 /* ---------- 1. somebody snores ---------- */
 function snoring(){const loud=['bulldog','hippo','elephant','wildboar','warthog','dog','badger','baboon','bullfrog','toad'],/* close enough to Onyx to be in shot on a phone, noisy sorts first */odds=a=>{const [u,v]=at(a.spot||a);return hypot(u-door[0]+70,v-door[1]-110)+(loud.includes(a.sp)?0:70)},by=sleepers.slice().sort((a,b)=>odds(a)-odds(b)),A=by[0],B=by[1]||null,rest=sleepers.filter(a=>a!==A),on=once(),EVERY=950
  const [au,av]=at(A.spot||A),stand=[door[0]-6,door[1]+34],hit=B?at(B.spot||B):[au-90,av+30],flap=5450
  const N={name:'snoring',ms:10400,quip:'I slept beautifully. I cannot say the same for everybody else.',cam:m=>m<1500?[au+30,av-50,300,300]:m<3300?wide():m<4950?[au*.42+stand[0]*.58+10,(stand[1]+av)/2-50,350,320]:wide(),
   frame(m){const mine=m>8150,k=(mine?m-8150:m)%EVERY,size=mine?1.5:m<5000?.45+m/5000:.8;N.k=k/EVERY;N.size=size
    const n=floor((mine?m-8150:m)/EVERY);if((m<4700||mine)&&m<10300)on((mine?'o':'s')+n,m,0,()=>sfx('burp',.42-.03*n%.2,.5+.2*size))
    S.house=(m<5000||mine)&&k>60&&k<520?sin(m/16)*3.4*size*(1-k/520):0;S.shake=(m<5000||mine)&&k<420&&size>.65?2.2*size:0
    S.onyx=m<1700?{row:5}:m<2600?{row:4}:null;S.lamps=m>2600?[[N.u,N.v-30,150,'255,196,130',.9]]:[]
    const go=ease(2600,3500,m);N.u=lerp(door[0],stand[0],go);N.v=lerp(door[1]-10,stand[1],go);N.hop=m>2600&&m<3500?abs(sin(m/95))*12:0
    if(m>2600&&m<3500)on('stomp'+floor(m/300),m,0,()=>{puff(N.u,N.v,4);S.shake=2})
    on('throw',m,4800,()=>sfx('miss',.8));on('bonk',m,flap-50,()=>{sfx('bonk');puff(hit[0],hit[1]-16,6)});on('row',m,flap+150,()=>{sfx('cat');sfx('dog',1,.8)});on('row2',m,flap+800,()=>{sfx('bird');sfx('rat',1,.8)})
    /* the one it lands on goes up, then everybody else is up, except the culprit */
    rest.forEach((a,i)=>{const t=m-flap-(a===B?0:180+i*70);if(t<0||m>N.ms){a.pose=null;return}const quit=2650+i*130
     if(t<520)a.pose={clip:4,ct:t%460,z:sin(clamp(t/500)*PI)*(a===B?46:26)}
     else if(t<quit){const w=(t-520)/1000,[x,y]=a.spot,r=1.5+(i%3)*.4,q=w*(4.4+i%2)*(i%2?1:-1)+i;const env=ease(0,.3,w)*(1-ease((quit-820)/1000,(quit-520)/1000,w));a.x=x+cos(q)*r*env;a.y=y+sin(q)*r*env;a.flip=(sin(q)+cos(q))*(i%2?1:-1)>0;a.pose={gait:'run'};if(random()<.08){const [u,v]=at(a);puff(u,v,1)}}
     else{[a.x,a.y]=a.spot;a.pose={sleep:true,nod:t-quit}}})
    S.quiet=m>flap&&m<flap+3400?rest:null},
   items(out){if(N.u!=null&&frameAt>2600)out.push({d:life.depth(N.u,N.v),draw(g){const m=frameAt,home=m-N.ms;if(home>900)return
     if(home>500){sit(g,lerp(N.u,door[0],(home-500)/400),lerp(N.v,door[1]-10,(home-500)/400)-abs(sin(m/40))*14,4,m,{cap:true});return}
     if(home>0){sit(g,N.u,N.v,4,m,{cap:true});return}
     if(m>7300)sit(g,N.u,N.v,5,m,{cap:true,sq:m>8150?.09*sin(N.k*PI):0});else sit(g,N.u,N.v-N.hop,m<3500?3:m<4600?3:m<5450?0:m<6500?4:0,m,{cap:true,flip:au<N.u-10&&m>3500&&m<5450})}})
    if(frameAt>4800){const k=(frameAt-4800)/(flap-4850);if(k<1)out.push({d:98,draw(g){const u=lerp(N.u,hit[0],k),v=lerp(N.v-50,hit[1]-20,k)-sin(k*PI)*95;g.save();g.translate(round(u),round(v));g.rotate(floor(frameAt/70)*PI/4);g.drawImage(SLIPPER,-16,-8,32,16);g.restore()}})
     else out.push({d:life.depth(hit[0],hit[1])+.4,draw(g){const j=min(1,(frameAt-flap+50)/420);g.drawImage(SLIPPER,round(hit[0]+18+j*22),round(hit[1]-8-sin(j*PI)*22),32,16)}})}},
   over(g){const m=frameAt,big=(u,v,mine)=>{const k=N.k,s=mine?'HOOOONK':['SNNNRK','HOOONK','GNNNRRR'][floor(m/EVERY)%3];if(k<.62)word(g,s,u+sin(m/22)*2,v-k*34,round(13+11*N.size*min(1,k*5)),mine?'#ff999c':CREAM,-.08+.05*sin(m/60))
     const r=round((3+13*N.size)*(k<.6?k/.6:k<.66?1.15:0));if(r>2&&!mine){const s=(A.flip?-1:1)*(['bulldog','badger','baboon'].includes(A.sp)?-1:1),x=u+s*(24+r*.6),y=v+38;g.fillStyle='#8cc6ea';for(let j=-r;j<=r;j++){const w=floor((r*r+r*.8-j*j)**.5),q=max(0,floor(((r-2)**2-j*j)>0?((r-2)**2-j*j)**.5:0));g.fillRect(round(x-w),round(y+j),w-q+1,1);g.fillRect(round(x+q),round(y+j),w-q+1,1)}g.fillStyle=CREAM;g.fillRect(round(x-r*.45),round(y-r*.5),3,3)}}
    if(m<4750)big(au,av-52);if(m>8150&&m<10300)big(N.u,N.v-84,true)
    says(g,['SHUT','THE FUCK','UP!'],N.u,N.v-84,m,3550,4750)
    if(m>flap&&m<flap+420)word(g,'BONK!',hit[0],hit[1]-56,22,'#ffb632',.1)
    if(S.quiet)rest.forEach((a,i)=>{const t=m-flap-180-i*70;if(t>0&&t<2300&&(t+i*200)%900<520){const [u,v]=at(a);word(g,['!','AAAH','WHAT','!!','WHO DIED'][i%5],u,v-58,i%5===0||i%5===3?18:10,i%2?'#ff999c':CREAM)}})}}
  return N}

 /* ---------- 2. somebody lets one go ---------- */
 function fart(){const c=sleepers.slice().sort((a,b)=>hypot(at(a.spot)[0]-pit[0],at(a.spot)[1]-pit[1])-hypot(at(b.spot)[0]-pit[0],at(b.spot)[1]-pit[1])),A=c[0],others=sleepers.filter(a=>a!==A),on=once(),[au,av]=at(A.spot),win=[HU-10,HV-40],BANG=2300,gas=[]
  const reach=m=>max(0,(m-BANG)*.062),far=a=>{const [u,v]=at(a.spot);return hypot(u-au,(v-av)*1.6)}
  const line=others.map(a=>({a,t:BANG+500+min(2700,far(a)/.062*.8)})).sort((p,q)=>p.t-q.t);line.forEach((q,i)=>{if(i&&q.t<line[i-1].t+230)q.t=line[i-1].t+230})
  const lastFall=line.length?line[line.length-1].t:BANG+800,sky=[pit[0]-105,pit[1]+62]
  const TOUCH=max(6000,lastFall+400),OUT=TOUCH+1100
  const N={name:'fart',ms:OUT+1700,quip:'I did not pass out. I was thinking, lying down, with my tongue out.',cam:m=>m<BANG+700?[au,av-40,270,270]:m<TOUCH-500?wide():m<OUT+500?[HU-20,HV-30,250,250]:wide(),
   frame(m,dt){on('pip',m,900,()=>sfx('fart',2.1,.45));on('pip2',m,1450,()=>sfx('fart',1.7,.55));on('bang',m,BANG,()=>{sfx('fart',.55,1.7);sfx('boom',.8,.5);puff(au,av,8)})
    S.shake=m>1750&&m<BANG?(m-1750)/300:m>BANG&&m<BANG+650?5*(1-(m-BANG)/650):0
    const s=A.flip?1:-1   // it comes out of the end that is not the head
    A.pose=m<800||m>N.ms?null:{sleep:true,z:m>1750&&m<BANG?abs(sin(m/28))*3:m>BANG&&m<BANG+900?sin((m-BANG)/900*PI)*44:(m>900&&m<1050||m>1450&&m<1600)?5:0,dx:m>1750&&m<BANG?sin(m/17)*2:0}
    if(m>BANG&&m<BANG+620)for(let i=0;i<3;i++)gas.push({u:au+s*22,v:av-10-(A.pose?A.pose.z:0),x:s*(50+random()*130),y:random()*46-18,r:floor(random()*3),b:0,life:3.2+random()*1.6})
    if(m>BANG+400&&m<OUT&&gas.length<90&&random()<dt/34){const q=random()*2*PI,d=reach(m)*(.35+random()*.65);gas.push({u:au+cos(q)*d,v:av-8+sin(q)*d*.55,x:cos(q)*14,y:-5,r:1+floor(random()*4),b:0,life:2.5+random()*2})}
    if(m>TOUCH-1500&&m<OUT&&gas.length<175&&random()<dt/26){const k=clamp((m-TOUCH+1500)/1500)*random();gas.push({u:lerp(au,win[0],k)+random()*24-12,v:lerp(av-20,win[1],k)-sin(k*PI)*18+random()*16-8,x:8,y:-9,r:1+floor(random()*3),b:0,life:1.8})}
    for(let i=gas.length;i--;){const p=gas[i];p.b+=dt/1000;p.u+=p.x*dt/1000;p.v+=p.y*dt/1000;p.x*=1-dt/700;p.y*=1-dt/900;if(p.b>p.life||m>N.ms+900)gas.splice(i,1)}
    line.forEach(({a,t},i)=>{const q=m-t;if(q<0)a.pose=null;else if(q<460)a.pose={clip:4,ct:q,hit:{f:1,v:1,p:1}};else{a.pose={clip:5,ct:q-460,fall:['topple','flip'][i%2]};on('thud'+i,m,t+1050,()=>{const [u,v]=at(a);puff(u,v,5);sfx('bonk',.7+i%3*.1,.45)})}})
    const dawn=m-N.ms;if(dawn>500)others.forEach((a,i)=>a.pose={rise:max(0,dawn-500-i*70),sleep:true})
    S.onyx=m<TOUCH?{row:5}:m<TOUCH+700?{row:4,green:(m-TOUCH)/700}:m<OUT?{row:4,green:1,drop:ease(TOUCH+700,OUT,m)*20}:dawn<700?null:{row:0};S.dark=m>OUT-150&&dawn<600
    on('gone',m,OUT,()=>{sfx('bonk',.6);S.jolt=m});if(m>OUT&&m<OUT+260)S.house=sin(m/14)*2.5;else S.house=0
    S.lamps=[]},
   items(out){const m=frameAt,q=m-lastFall-250;if(q>0&&m<N.ms+700)out.push({d:97,draw(g){const k=min(1,q/520),v=lerp(sky[1]-560,sky[1],k*k),b=life.sparrow;g.save();g.translate(round(sky[0]),round(v));if(k<1)g.rotate(floor(q/60)*PI/2);else g.scale(1,-1);g.drawImage(b,-9,k<1?-7:-1,b.width*1.7,b.height*1.7);g.restore()}});on('bird',m,lastFall+770,()=>{puff(sky[0],sky[1],4);sfx('bird',.7,.6)})},
   over(g){const m=frameAt;for(const p of gas){const k=p.b/p.life,c=GAS[min(4,p.r+(k>.25)+(k<.8))];g.globalAlpha=k<.12?.4:k>.75?.28:.55;g.drawImage(c,round(p.u-c.width*.75),round(p.v-c.height*.75-k*10),c.width*1.5,c.height*1.5)}g.globalAlpha=1
    if(m>900&&m<1250)word(g,'pip',au+(A.flip?34:-34),av-26,9);if(m>1450&&m<1750)word(g,'pfft',au+(A.flip?36:-36),av-30,11)
    if(m>BANG&&m<BANG+1250){const k=(m-BANG)/1250;word(g,'PAAAARP!',au+sin(m/18)*3*(1-k),av-92-k*20,round(16+12*min(1,k*6)),'#b8e05a',-.07)}
    if(m>TOUCH+80&&m<TOUCH+950)word(g,'OH GOD',win[0]-4,win[1]-52,12,'#b8e05a');if(m>OUT&&m<OUT+600)word(g,'THUD',win[0]-4,win[1]-34,13)}}
  return N}

 /* ---------- 3. three in the morning ---------- */
 function zoomies(){const on=once(),win=[HU-10,HV-36],roof=[HU-20,HV-171],near=sleepers.map(a=>at(a.spot)),MOON=[HU+46,HV-215]
  /* out of the window, twice round the lot of them, over every head, up the wall to the chimney */
  const by=near.slice().sort((a,b)=>a[0]-b[0]),laps=[];const ring=(r,n,o)=>{for(let i=0;i<n;i++){const q=o+i/n*2*PI;laps.push([pit[0]+cos(q)*r*1.35,pit[1]+sin(q)*r*.62])}}
  ring(98,8,-PI*.4);by.forEach(([u,v])=>laps.push([u,v-26,1]));ring(106,8,PI*.05);by.slice().reverse().slice(0,5).forEach(([u,v])=>laps.push([u,v-26,1]))
  const path=[[...win],[HU-64,HV+52],...laps,[HU-70,HV+48],[HU-66,HV-70],[...roof]],lens=[0];for(let i=1;i<path.length;i++)lens.push(lens[i-1]+max(24,hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1])))
  const T0=2500,T1=T0+max(3400,min(4500,lens[lens.length-1]*1.25)),PUSH=T1+650,FALLS=PUSH+2000,CRASH=FALLS+850,HOME=CRASH+650
  const where=m=>{const d=clamp((m-T0)/(T1-T0))*lens[lens.length-1];let i=1;while(i<lens.length-1&&lens[i]<d)i++;const k=clamp((d-lens[i-1])/(lens[i]-lens[i-1])),a=path[i-1],b=path[i],up=b[2]||a[2]?sin(k*PI)*30:sin(k*PI)*7;return{u:lerp(a[0],b[0],k),v:lerp(a[1],b[1],k)-up,left:b[0]<a[0],i,k}}
  let prev=null
  const N={name:'zoomies',ms:HOME+1000,quip:'I was in bed all night. Whoever did that to the moon should be ashamed.',cam:m=>m<T0+150?[HU-20,HV-60,270,290]:m<T1-450?[pit[0],pit[1]-50,380,300]:m<HOME+300?[HU+14,HV-150,250,250]:wide(),
   frame(m){life.moonAt=m<FALLS?[MOON[0]+(m>PUSH+500?5:0)+(m>PUSH+1300?6:0),MOON[1]+(m>PUSH+1300?2:0)]:m<CRASH?[MOON[0]+11+(m-FALLS)*.02,MOON[1]+2+((m-FALLS)/850)**2*330]:m<N.ms+1700?[0,9999]:null
    S.onyx=m<1900?{row:5}:m<T0?{row:4}:m>HOME+260&&m<N.ms+800?{row:5}:m>=N.ms+800?{row:0}:null
    on('ping',m,1900,()=>sfx('crit',1.4,.5));on('go',m,T0,()=>{sfx('cat',1.3);puff(...win,5)})
    const p=where(m);if(m>T0&&m<T1){on('step'+p.i,m,0,()=>{const q=path[p.i-1];if(q[2]){const a=sleepers.find(a=>{const [u,v]=at(a.spot);return abs(u-q[0])<2&&abs(v-26-q[1])<2});if(a)a.jolt=m;sfx('bonk',1.2+random()*.4,.45)}});if(random()<.35)puff(p.u,p.v+8,1)}
    sleepers.forEach(a=>{const t=m-(a.jolt??-1e9);a.pose=t<330?{sleep:true,z:sin(t/330*PI)*-1,sq:sin(t/330*PI)*.34}:null})
    on('p1',m,PUSH+500,()=>sfx('miss',1.5,.5));on('p2',m,PUSH+1300,()=>sfx('miss',1.3,.6));on('p3',m,FALLS,()=>sfx('miss',.6,1));on('crash',m,CRASH,()=>{sfx('smash',.8,1.2);sfx('boom',.7,1);sleepers.forEach(a=>a.jolt=m)})
    S.shake=m>CRASH&&m<CRASH+550?7*(1-(m-CRASH)/550):0;S.house=0;S.lamps=m>T0&&m<HOME?[[m<T1?p.u:roof[0],(m<T1?p.v:roof[1])-24,120,'214,206,255',.75]]:[];prev=p},
   items(out){const m=frameAt;if(m<T0||m>HOME+260)return;out.push({d:m<T0+200||m>T1-500?96:97,draw(g){
     if(m<T1){for(const [b,al] of [[70,.25],[35,.45]]){const q=where(m-b);g.globalAlpha=al;run(g,q.u,q.v+6,m-b,q.left)}g.globalAlpha=1;const q=where(m);run(g,q.u,q.v+6,m,q.left);return}
     if(m>HOME){const k=(m-HOME)/260;run(g,lerp(roof[0],win[0],k),lerp(roof[1],win[1],k)-sin(k*PI)*20,m,false,1.7*(1-k*.4));return}
     const paw=m>PUSH+380&&m<PUSH+700||m>PUSH+1180&&m<PUSH+1500||m>FALLS-120&&m<FALLS+260;life.noSmoke=true;sit(g,roof[0]+(paw?5:0),roof[1]+2,paw?3:m>CRASH&&m<HOME?4:0,m)}})},
   over(g){const m=frameAt;if(m>500&&m<2050){const w=150,x=round(HU-84),y=round(HV-186),on2=floor(m/260)%2;g.fillStyle=INK;g.fillRect(x-w/2,y-34,w,46);g.fillStyle='#ffb632';g.fillRect(x-w/2+3,y-31,w-6,2);g.fillRect(x-w/2+3,y+7,w-6,2);g.fillStyle='#120e21';g.fillRect(x-w/2+6,y-26,w-12,30);g.font='20px '+PX;g.textAlign='center';g.fillStyle='#ea5058';g.fillText(m<1300?'2'+(on2?':':' ')+'59':'3'+(on2?':':' ')+'00',x,y)}
    if(m>1900&&m<T0)word(g,'!',win[0],win[1]-44,26,'#ffe593')
    if(m>T0&&m<T0+650)word(g,'MRRRAOW!',HU-60,HV+4,15,'#ffe593',-.1)
    if(m>T1+150&&m<PUSH+300)word(g,'...',roof[0],roof[1]-84,16)
    if(m>CRASH&&m<CRASH+800)word(g,'SMASH!',MOON[0]-14,HV-122+sin(m/20)*3,26,'#ffb632',.08)}}
  return N}

 /* ---------- most nights: Onyx has one last thing to say, and goes to bed ---------- */
 function quiet(){let left=LINES.map((_,i)=>i).filter(i=>!told.includes(i));if(!left.length){left=LINES.map((_,i)=>i).filter(i=>i!==told[told.length-1]);told.length=0}
  const pick=left[floor(random()*left.length)],line=LINES[pick],rows=wrap(line,20),stand=[door[0]-6,door[1]+34],IN=450,OFF=IN+1500+line.length*38,GONE=OFF+450,on=once();told.push(pick)
  const N={name:'quiet',line,ms:GONE+900,cam:m=>m<GONE+100?[stand[0],stand[1]-66,188,165]:wide(),
   frame(m){const k=m<OFF?ease(0,IN,m):1-ease(OFF,GONE,m);N.u=lerp(door[0],stand[0],k);N.v=lerp(door[1]-10,stand[1],k);N.hop=m<IN||m>OFF?abs(sin(m/72))*10:0
    S.onyx=m<GONE+250?null:m<N.ms+800?{row:5}:{row:0};S.lamps=m<GONE?[[N.u,N.v-30,150,'255,196,130',.9]]:[]
    on('in',m,0,()=>puff(door[0],door[1]-10,3));on('say',m,IN,()=>sfx('cat',.8,.45));on('off',m,GONE-60,()=>puff(door[0],door[1]-10,3))},
   items(out){const m=frameAt;if(m<GONE)out.push({d:life.depth(N.u,N.v),draw:g=>sit(g,N.u,N.v-N.hop,m>IN+500&&m<OFF-900?0:5,m,{cap:true})})},
   over(g){says(g,rows,N.u,N.v-84,frameAt,IN,OFF,8)}}
  return N}

 let frameAt=0
 const FUNNY={snoring,fart,zoomies},ALL={quiet,...FUNNY};let N=null
 return Object.assign(S,{names:Object.keys(FUNNY),start(name){N=ALL[name]();S.night=N;return N},
  frame(m,dt){frameAt=m;S.dt=dt;N.frame(m,dt)},items:out=>N.items(out),over(g){drawDust(g,S.dt);N.over(g)},cam:m=>N.cam(m),
  /* Onyx at his bedroom window, 28 pixels wide as he always is there */
  window(g,u,v,now){const o=S.onyx;if(!o)return;const f=o.row===5?1+floor(now/320)%5:o.row===4?1+floor(now/160)%4:floor(now/150)%6;g.save();g.beginPath();g.rect(u-25,v-66,31,36);g.clip();g.drawImage(onyx,f*48,o.row*48,48,48,u-25,v-58+(o.drop||0),28,28);if(o.green){g.globalAlpha=.55*min(1,o.green);g.fillStyle='#7fb83a';g.fillRect(u-20,v-55+(o.drop||0),18,10)}g.restore()}})}
})()
