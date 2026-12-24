/* Faces of Tyranny: Marley's Onyx-Complete-Kit (2026-12-24). Three things, all about how Onyx looks and talks:
     Faces.check   which of his 30 looks a save has earned (the kit's unlocks.js)
     Faces.open    the collection screen, where a look is put on
     Faces.talk    a conversation you tap through, with the look he has on (the kit's dialogue.js); SCENES holds the words
   The rules, names, words and positions are the kit's. The numbers they are checked against are kept by index.html (faceFacts).
   Pictures: art/faces/<id>.png (160) and art/faces/icons/<id>.png (64), made by art-bible/faces.py. */
(()=>{
/* [id, name, rarity, what to do, the fact it reads, how many]. The ids are saved and must never change. */
const LOOKS=[
['original','Original','Common','Default','default',1],
['roadman','Roadman','Common','Win 25 battles','wins',25],
['pirate','Pirate','Common','Defeat a boss with one survivor','loneBoss',1],
['farmer','Farmer','Common','Purchase 5 garden decorations','garden',5],
['scientist','Scientist','Common','Breed 10 animals','births',10],
['peaky','Peaky','Common','Earn £2,500 lifetime','pounds',2500],
['general','General','Common','Complete 10 expeditions','expeditions',10],
['retired','Retired','Common','Retire 10 animals','retired',10],
['king','King','Rare','Conquer Europe','europe',1],
['necromancer','Necromancer','Rare','Recruit the Baron','baron',1],
['bodybuilder','Bodybuilder','Rare','Reach maximum level with an animal','maxLevel',1],
['holiday','Holiday','Rare','Complete 50 expeditions','expeditions',50],
['disco','Disco','Rare','Discover 15 mutations','mutations',15],
['council-estate','Council Estate','Rare','Purchase 20 garden decorations','garden',20],
['samurai','Samurai','Rare','Win 10 consecutive battles','streak',10],
['detective','Detective','Rare','Discover 5 rare species','rare',5],
['roman-emperor','Roman Emperor','Epic','Conquer 3 regions','regions',3],
['mad-scientist','Mad Scientist','Epic','Breed 250 animals','births',250],
['viking','Viking','Epic','Defeat 1,000 enemies','enemies',1000],
['golden','Golden','Epic','Earn £25,000 lifetime','pounds',25000],
['cyber','Cyber','Epic','Complete all research','research',1],
['grim-reaper','Grim Reaper','Epic','Defeat 25 bosses','bosses',25],
['biblically-accurate','Biblically Accurate','Legendary','Discover every rare species','allRare',1],
['god','God','Legendary','Achieve world domination','world',1],
['diamond','Diamond','Legendary','Unlock all 29 other avatars, including the secret five','other',29],
['satanic','Satanic','Secret','Defeat 666 enemies','enemies',666],
['pigeon','Pigeon','Secret','Conquer a stage using only pigeons','pigeons',1],
['absolutely-skint','Absolutely Skint','Secret','Spend your final pound at Sid’s','lastPound',1],
['naked','Naked','Secret','Conquer a stage without equipment','bare',1],
['dog','Dog','Secret','Conquer a stage using only dogs','dogs',1],
].map(([id,name,rarity,rule,fact,goal])=>({id,name,rarity,rule,fact,goal,secret:rarity==='Secret'}))
const TIER={Common:'#eeba62',Rare:'#969acc',Epic:'#c48ce0',Legendary:'#ef843e',Secret:'#ea5058'}
const byId=id=>LOOKS.find(a=>a.id===id)||LOOKS[0]

/* rec = {equipped, unlocked:[ids]}. Facts are running totals, never "one more", so checking twice changes nothing.
   Unlocks are for good. Diamond counts the others, so it goes last and can land with the final one. */
function check(rec,facts){
 const have=new Set(['original',...(rec.unlocked||[])]),earned=[],progress={}
 for(const a of [...LOOKS].sort((a,b)=>(a.fact==='other')-(b.fact==='other'))){
  const v=a.fact==='other'?LOOKS.filter(x=>x!==a&&have.has(x.id)).length:Number(facts[a.fact]||0)
  if(v>=a.goal&&!have.has(a.id)){have.add(a.id);earned.push(a.id)}
  progress[a.id]=have.has(a.id)?a.goal:Math.max(0,Math.min(a.goal,v))
 }
 rec.unlocked=LOOKS.map(a=>a.id).filter(id=>have.has(id))
 if(!have.has(rec.equipped))rec.equipped='original'
 return{earned,progress}
}
function equip(rec,id){if(!rec.unlocked.includes(id))return false;rec.equipped=id;return true}

/* one shared picture per file, so a face that is drawn every frame loads once */
const pics={}
function pic(src){if(!pics[src]){pics[src]=new Image();pics[src].src='art/faces/'+src+'.png'}return pics[src]}
const icon=id=>pic('icons/'+byId(id).id),face=id=>pic(byId(id).id)

/* ---- the notice when something is earned: one at a time, over whatever is on screen, never in the way of a tap ---- */
const queue=[];let showing=false
function notice(ids,cat){
 if(ids.length>2)queue.push([null,ids.length+' NEW LOOKS',`${cat} has been busy. See them in Records.`])
 else ids.forEach(id=>queue.push([id,'NEW LOOK UNLOCKED',byId(id).name+' '+cat]))
 next()
}
function next(){
 if(showing||!queue.length)return
 showing=true;const [id,top,text]=queue.shift(),el=document.createElement('div')
 el.id='facenote';el.setAttribute('role','status');el.innerHTML='<img alt=""><div><b></b><span></span></div>'
 el.querySelector('img').src=icon(id||'original').src;el.querySelector('b').textContent=top;el.querySelector('span').textContent=text
 /* an open dialog covers the page, so the notice goes inside the one on top */
 ;([...document.querySelectorAll('dialog[open]')].pop()||document.body).append(el)
 setTimeout(()=>{el.remove();showing=false;next()},4200)
}
function hush(){queue.length=0}

/* ---- the collection ---- */
function open({rec,facts,cat,save,done}){
 const {progress}=check(rec,facts),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';')
 let sel=byId(rec.equipped)
 const dlg=document.createElement('dialog');dlg.id='faces';dlg.tabIndex=-1;dlg.setAttribute('aria-label','Faces of Tyranny')
 dlg.innerHTML=`<div class="fc"><header><h1>FACES OF <i>TYRANNY</i></h1><button type="button" class="key back">BACK</button></header>
 <section aria-live="polite"><div class="stand"><img alt=""></div><div class="words"><small></small><h2></h2><p></p><div class="bar"><i></i></div><button type="button" class="key equip"></button></div></section>
 <div class="grid"></div></div>`
 document.body.append(dlg);const q=s=>dlg.querySelector(s),grid=q('.grid')
 const owned=a=>rec.unlocked.includes(a.id),hidden=a=>a.secret&&!owned(a)
 const tiles=LOOKS.map((a,i)=>{
  if(!i||LOOKS[i-1].rarity!==a.rarity){const h=document.createElement('h3'),set=LOOKS.filter(x=>x.rarity===a.rarity);h.style.setProperty('--t',TIER[a.rarity]);h.innerHTML=`<span>${a.rarity.toUpperCase()}</span><span>${set.filter(owned).length}/${set.length}</span>`;grid.append(h)}
  const b=document.createElement('button');b.type='button';b.style.setProperty('--t',TIER[a.rarity])
  b.innerHTML=`<img alt="" src="${icon(a.id).src}"><span>${hidden(a)?'???':esc(a.name)}</span>`
  b.onclick=()=>{sel=a;paint()};grid.append(b);return b})
 function paint(){
  const a=sel,got=owned(a),on=rec.equipped===a.id
  dlg.style.setProperty('--t',TIER[a.rarity])
  q('.stand img').src=face(a.id).src;q('.stand').classList.toggle('dark',!got)
  q('small').textContent=a.rarity.toUpperCase()+(got?' / UNLOCKED':hidden(a)?' / HIDDEN':' / '+progress[a.id].toLocaleString('en-GB')+' OF '+a.goal.toLocaleString('en-GB'))
  q('h2').textContent=hidden(a)?'???':a.name+' '+cat;q('p').textContent=hidden(a)?'???':a.rule
  q('.bar').hidden=got||hidden(a);q('.bar i').style.width=100*progress[a.id]/a.goal+'%'
  const e=q('.equip');e.disabled=!got||on;e.textContent=!got?'LOCKED':on?'WEARING IT':'EQUIP'
  tiles.forEach((b,i)=>{const x=LOOKS[i],w=rec.equipped===x.id;b.className=(x===a?'sel ':'')+(owned(x)?'':'dark ')+(w?'on':'')
   b.setAttribute('aria-label',(hidden(x)?'Secret look':x.name)+(w?', wearing it':owned(x)?'':', locked'));b.setAttribute('aria-pressed',x===a)})
 }
 q('.equip').onclick=()=>{if(equip(rec,sel.id)){save();paint()}}
 const close=()=>{dlg.close();dlg.remove();if(done)done()}
 q('.back').onclick=close;dlg.oncancel=e=>{e.preventDefault();close()}
 paint();dlg.showModal();dlg.focus()
}

/* ---- conversations ----
   A line is [who, words, reaction, pause, listener]. Only the first two are needed. reaction: '?', '!' or '...' in a bubble over the
   speaker ('!' also shakes the picture). pause: the letter a word starts on, to begin it on a new row after a beat. listener: who stays
   in view on the left while the one on the right speaks. Keep to four rows of 24 letters.
   right is who stands on the right; everyone else takes the left. A cast member's sheet is square cells, first row, `frames` of them;
   Onyx is whichever look is on. background is a 360 x 540 picture in art/faces/. */
const KEITH={place:'The Filthy Underground',background:'court',right:'Big Keith',cast:{
 Onyx:{size:152,baseline:382},
 'Big Keith':{asset:'BigKeith',cell:64,size:192,frames:6,baseline:401,shadow:-23,flip:true},
 Darren:{asset:'Darren',cell:48,size:138,frames:6,baseline:382},
 Darrel:{asset:'Darren',cell:48,size:138,frames:6,baseline:382,flip:true}}}
const SCENES={
 'keith-arrives':{...KEITH,lines:[
  ['Big Keith','Darren. Put the brake on.'],
  ['Darrel',"I'm Darrel."],
  ['Big Keith',"Right. Where's Darren?",'?'],
  ['Darren',"I'm the brake, Keith."],
  ['Onyx','You rule the underworld from a shopping trolley?','?'],
  ['Big Keith','See that pound in the handle, sunshine?'],
  ['Big Keith',"That's a fucking mortgage.",'!']]},
 'best-of-three':{...KEITH,lines:[
  ['Onyx',"You've lost, Keith. It's over.",null,20],
  ['Big Keith','Best of three.'],
  ['Onyx','What?','?'],
  ['Big Keith','Best of three.'],
  ['Onyx',"I've slaughtered your entire fucking army.",'!'],
  ['Big Keith',"Yeah, you've done well. One-nil.",null,24],
  ['Big Keith','Where the fuck are you two going?','!'],
  ['Darren','Come on. This is embarrassing.',null,9],
  ['Big Keith','Fuck sake, alright.','...',null,'Darren']]}}
const W=360,H=620,CUT=381
const ink='#120e21',gold='#ffb632',cream='#fff3d8',teal='#46c7ac',plum='#493055',pale='#c2bbe2',rose='#ea5058'
/* canvas: drawn at the phone's own pixels by fit(). sheets: the game's sprite sheets. Returns stop(); done() runs exactly once, for the
   last tap, SKIP, or a picture that will not load. */
function talk(cv,{scene,look,cat,sheets,instant,fit,live,done}){
 const S=SCENES[scene],g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const art={},shade={},t0=performance.now()
 let index=0,start=0,t=0,shown=0,finished=false,asking=false,buttons=[],told='',over=false,raf=0,ready=false,k=1
 const picOf=name=>name==='Onyx'?art.Onyx:sheets[S.cast[name].asset]
 function end(){if(over)return;over=true;cancelAnimationFrame(raf);done()}
 const stop=()=>{over=true;cancelAnimationFrame(raf)}
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;const a=Math.round(x*k),b=Math.round(y*k);g.fillRect(a,b,Math.round((x+w)*k)-a,Math.round((y+h)*k)-b)}
 function box(x,y,w,h,fill,edge=gold){for(const c of [ink,edge,fill]){rect(x+6,y,w-12,h,c);rect(x+3,y+3,w-6,h-6,c);rect(x,y+6,w,h-12,c);x+=2;y+=2;w-=4;h-=4}}
 function text(s,x,y,size,c=cream,left=false,max=999){size=Math.min(size,max/s.length);g.fillStyle=c;g.font=size*k+"px 'Press Start 2P',monospace";g.textAlign=left?'left':'center';g.textBaseline='top';g.fillText(s,Math.round(x*k),Math.round(y*k))}
 function key(x,y,w,h,label,act,fill=plum,edge='#987289'){box(x,y,w,h,fill,edge);rect(x+8,y+5,w-16,2,'#fff3d820');text(label,x+w/2,y+h/2-4,10,cream,false,w-16);buttons.push([x,y,w,h,act])}
 const bolt=(x,y)=>{rect(x-5,y-3,10,6,ink);rect(x-3,y-5,6,10,ink);rect(x-3,y-3,6,6,'#bd5135');rect(x-3,y-3,4,3,gold);rect(x-2,y,5,1,ink)}
 function enter(n,whole){index=n;start=t;finished=!!whole;told=''}
 function advance(){if(!ready||asking||over)return;if(shown<S.lines[index][1].length)finished=true;else if(index+1<S.lines.length)enter(index+1);else end()}
 function back(){if(over)return;if(asking)asking=false;else if(index)enter(index-1,true)}
 /* whoever is listening is drawn darker: the same picture with a plum wash, made once */
 function washed(name){const key=S.cast[name].asset||name
  if(!shade[key]){const p=picOf(name),c=shade[key]=document.createElement('canvas');c.width=p.width;c.height=p.height;const x=c.getContext('2d');x.drawImage(p,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#20142d88';x.fillRect(0,0,c.width,c.height)}
  return shade[key]}
 function actor(name,x,talking,mark){
  const a=S.cast[name],p=talking?picOf(name):washed(name),cell=a.cell||p.width,size=a.size
  const f=still?0:Math.floor(t/170)%(a.frames||1),hop=!still&&talking&&t-start<240?Math.round(4*Math.sin((t-start)*Math.PI/240)):0
  g.save();g.scale(k,k);g.translate(x,a.baseline);if(a.flip)g.scale(-1,1)
  g.fillStyle='#120e21d9';g.beginPath();g.ellipse(0,a.shadow||-4,size*.42,10,0,0,7);g.fill()
  g.drawImage(p,f*cell,0,cell,cell,-size/2,-size-hop,size,size);g.restore()
  if(talking&&mark){const u=x>180?x-52:x+43;box(u-23,172,46,34,ink);text(mark,u,182,14,gold,false,32)}
 }
 function water(){   // the fall, the ripples and the lamps of Keith's court
  for(let j=0;j<17;j++)rect(157+j*37%48,250+Math.floor((t*.075+j*31)%77),2,3+j%6,'#fff3d880')
  for(let j=0;j<9;j++)rect(140+Math.floor((t*.023+j*13)%68),320+j*17%30,10,2,'#46c7ac99')
  for(const x of [66,300])rect(x-4,104,8,11,Math.sin(t*.013+x)>.2?'#ffe59356':'#ee9b3030')
 }
 function draw(){
  buttons=[];const [who,words,mark,pause,listener]=S.lines[index],left=who!==S.right,col=who==='Onyx'?teal:left?rose:gold
  let ms=t-start;shown=0
  for(const ch of words){if(ms<0)break;shown++;if(shown===pause)ms-=390;ms-='.?!'.includes(ch)?335:',;'.includes(ch)?175:33}
  if(instant||finished)shown=words.length
  if(shown===words.length&&told!==words){told=words;if(live)live.textContent=(who==='Onyx'?cat:who)+': '+words}
  g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;rect(0,0,W,H,ink)
  g.save();if(!still&&mark==='!'&&t-start<180)g.translate(Math.round(Math.sin(t*.16)*2)*k,0)
  g.drawImage(art.back,0,Math.round(31*k),W*k,540*k)
  if(!still&&S.background==='court')water()
  actor(left?who:listener||'Onyx',87,left,mark);actor(S.right,265,!left,mark);g.restore()
  rect(0,0,W,39,ink);rect(0,38,W,2,'#9c6a43');text(S.place.toUpperCase(),132,16,8,cream);key(267,1,90,36,'SKIP',()=>{asking=true})
  box(5,396,350,218,'#301832','#af7557');box(10,401,340,208,'#20142d','#736985');for(const x of [22,338])for(const y of [415,595])bolt(x,y)
  const mid=left?100:260;box(mid-74,382,148,41,ink,col);text((who==='Onyx'?cat:who).toUpperCase(),mid,396,12,col,false,126)
  const step=Math.min(13,121/S.lines.length);S.lines.forEach((_,j)=>rect((left?199:43)+j*step,411,Math.max(1,step-3),4,j<=index?col:'#53435d'))
  let row=0,x=0,pos=0
  for(const w of words.split(' ')){if(x&&(x+w.length>24||pos===pause)){row++;x=0}text(w.slice(0,Math.max(0,shown-pos)),34+x*12,449+row*25,12,cream,true);pos+=w.length+1;x+=w.length+1}
  rect(30,554,300,2,'#53435d');if(index)key(30,560,80,39,'BACK',back)
  const all=shown===words.length;text(!all?'TAP TO SHOW':index===S.lines.length-1?'FINISH':'CONTINUE',238,576,9,all?col:pale)
  for(let i=0;i<5;i++)rect(311+i*2,571+i*2+(still?0:Math.round(Math.sin(t*.006)*2)),18-i*4,2,col)
  if(asking){buttons=[];rect(0,0,W,H,'#120e21d9')
   box(19,CUT+14,322,178,plum);text('SKIP THIS SCENE?',180,CUT+54,14,cream)
   key(33,CUT+109,140,55,'RESUME',()=>{asking=false});key(187,CUT+109,140,55,'SKIP',end,'#6e203e',rose)}
 }
 function frame(){if(over)return;if(!cv.isConnected){stop();return}t=performance.now()-t0;k=fit(cv,W,H)
  try{draw()}catch(e){console.warn(e);end();return}raf=requestAnimationFrame(frame)}
 cv.onclick=e=>{if(!ready||over)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height
  const b=buttons.find(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h);if(b)b[4]();else advance()}
 cv.onkeydown=e=>{if(e.repeat)return;if(asking&&e.key==='Enter'){e.preventDefault();end()}else if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();advance()}
  else if(e.key==='ArrowLeft'){e.preventDefault();back()}else if(e.key==='Escape'){e.preventDefault();asking=!asking}}
 const loaded=p=>p.decode().then(()=>p)
 Promise.all([loaded(pic(S.background)).then(p=>art.back=p),loaded(face(look)).catch(()=>loaded(face('original'))).then(p=>art.Onyx=p),
  document.fonts&&document.fonts.load?document.fonts.load('8px "Press Start 2P"').catch(()=>{}):0])
  .then(()=>{if(over)return;ready=true;t=start=performance.now()-t0;frame();cv.focus({preventScroll:true})},end)
 return{stop,end}
}
window.Faces={LOOKS,check,icon,notice,hush,open,talk,talkSize:{w:W,h:H,cut:()=>[[0,CUT],[CUT,H]]}}
})()
