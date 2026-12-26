/* Faces of Tyranny: Marley's Onyx-Complete-Kit (2026-12-24). Three things, all about how Onyx looks and talks:
     Faces.check   which of his 30 looks a save has earned (the kit's unlocks.js)
     Faces.open    the collection screen, where a look is put on
     Faces.talk    a conversation you tap through, with the look he has on (the kit's dialogue.js); SCENES holds the words
   The rules, names, words and positions are the kit's. The numbers they are checked against are kept by index.html (faceFacts).
   Pictures: art/faces/<id>.png (160) and art/faces/icons/<id>.png (64), made by art-bible/faces.py; the places people talk in are
   art/places/<name>.png (400), made by art-bible/places.py. */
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
['diamond','Diamond','Legendary','Unlock all 29 other looks, including the secret five','other',29],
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
function file(src){if(!pics[src]){pics[src]=new Image();pics[src].src=src}return pics[src]}
const pic=name=>file('art/faces/'+name+'.png')
const icon=id=>pic('icons/'+byId(id).id),face=id=>pic(byId(id).id)

/* ---- the notice when something is earned: one at a time, in the garden, never in the way of a tap ---- */
const queue=[];let showing=false,wait=0
function notice(ids,cat){
 if(ids.length>2)queue.push([null,ids.length+' NEW LOOKS',`${cat} has been busy. See them in Records.`])
 else ids.forEach(id=>queue.push([id,'NEW LOOK UNLOCKED',byId(id).name+' '+cat]))
 setTimeout(next,60)   // after whatever screen comes next is up
}
function next(){
 if(showing||!queue.length)return
 if(!document.getElementById('gardenHome')||document.getElementById('coach')||document.querySelector('dialog[open]')){clearTimeout(wait);wait=setTimeout(next,700);return}   // it waits for the quiet of the garden: anywhere else it would cover a headline or a Back button
 showing=true;const item=queue.shift(),[id,top,text]=item,el=document.createElement('div')
 el.id='facenote';el.setAttribute('role','status');el.innerHTML='<img alt=""><div><b></b><span></span></div>'
 el.querySelector('img').src=icon(id||'original').src;el.querySelector('b').textContent=top;el.querySelector('span').textContent=text
 document.getElementById('gardenHome').append(el)
 setTimeout(()=>{if(!el.isConnected)queue.unshift(item);el.remove();showing=false;next()},4200)   // left the garden before it was read: shown again next time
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
   A line is [who, words, reaction, pause, listener, extra]. Only the first two are needed. reaction: '?', '!' or '...' in a bubble over
   the speaker ('!' also shakes the picture). pause: the letter a word starts on, to begin it on a new row after a beat. listener: who
   stays in view on the left while the one on the right speaks. extra: {background} changes the place from that line on, {banner} puts a
   headline over the picture, {props:[{src,cell,frames,x,y,size}]} shows things between them (feet at x,y).
   {c} in the words is the cat's name. A speech longer than four rows of 24 letters is split over several taps, at a full stop if it can be.
   A scene: place (the title), background, last (what the final tap is called) and lines. Whoever last spoke, other than Onyx, stands on
   the right; a scene can fix that with right. A speaker who is not in CAST is a caption: nobody is drawn for them.
   meet: {id} is for a stop where Onyx comes across someone: art/encounters/<id>.png stands on
   the right, captions are told from that side, and a small head goes beside the name.
   A sheet is square cells, first row, `frames` of them; Onyx is whichever look is on. A background is art/places/<name>.png, a square
   that fills the picture above the words, except the court, which is 360 x 540. */
const boss=(asset,more)=>({asset,cell:64,size:176,frames:6,baseline:393,flip:true,...more}),lad={asset:'Darren',cell:48,size:138,frames:6,baseline:382}
const CAST={
 Onyx:{size:152,baseline:382},
 'Big Keith':boss('BigKeith',{size:192,baseline:401}),Darren:lad,Darrel:{...lad,flip:true},
 'The Landlord':boss('Landlord'),Baron:boss('Baron'),
 'Big Gaz':boss('BigGaz'),'Draine Rooney':boss('DraineRooney'),Shweinstein:boss('Shweinstein'),
 Nigel:boss('Nigel'),'Dr. Malcolm':boss('Malcolm'),Brenda:boss('Brenda'),'Reverend Snaps':boss('Snaps'),'King Gerald':boss('Gerald'),Gerald:boss('GeraldBald'),
 "Lyin' Brian":boss('LyinBrian'),'Ibiza Dave':boss('IbizaDave'),'Miss Stamp':boss('MissStamp')}
const KEITH={place:'The Filthy Underground',background:'court',right:'Big Keith'}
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
const W=360,H=620,CUT=381,COLS=24,ROWS=4
const rowsOf=s=>{let n=1,x=0;for(const w of s.split(' ')){if(x&&x+w.length>COLS){n++;x=0}x+=w.length+1}return n}
/* one speech as pages that fit the box: whole sentences together where they fit, a long sentence at a comma or near its middle */
function pages(s){
 if(rowsOf(s)<=ROWS)return[s]
 const parts=s.match(/.+?(?:[.?!…]+["”’']?(?= |$)|$)\s*/g).map(x=>x.trim())
 if(parts.length>1){const out=[];for(const p of parts){const last=out[out.length-1];if(last&&rowsOf(last+' '+p)<=ROWS)out[out.length-1]=last+' '+p;else out.push(p)}return out.flatMap(pages)}
 const gaps=[...s.matchAll(/ /g)].map(m=>m.index),mid=s.length/2,near=a=>a.sort((x,y)=>Math.abs(x-mid)-Math.abs(y-mid))[0]
 const at=near(gaps.filter(i=>s[i-1]===','&&rowsOf(s.slice(0,i))<=ROWS&&rowsOf(s.slice(i+1))<=ROWS))??near(gaps)
 return at==null?[s]:[s.slice(0,at),s.slice(at+1)].flatMap(pages)
}
/* the lines as they are shown, each with the background and the one on the right worked out */
function script(S,cat){
 const guest=l=>l&&l[0]!=='Onyx'&&CAST[l[0]]?l[0]:null
 let background=S.background,right=S.right||guest(S.lines.find(guest))
 return S.lines.flatMap(l=>{const [who,words,mark,pause,listener,extra={}]=l
  background=extra.background||background;if(!S.right)right=guest(l)||right
  return pages(words.replace(/\{c\}/g,()=>cat)).map(text=>({who,text,mark,pause,listener,background,right,banner:extra.banner,props:extra.props||[]}))})
}
const ink='#120e21',gold='#ffb632',cream='#fff3d8',teal='#46c7ac',plum='#493055',pale='#c2bbe2',rose='#ea5058'
/* canvas: drawn at the phone's own pixels by fit(). sheets: the game's sprite sheets. Returns stop(); done() runs exactly once, for the
   last tap, SKIP, or a picture that will not load. */
function talk(cv,{scene,look,cat,sheets,instant,fit,live,done}){
 const S=typeof scene==='string'?SCENES[scene]:scene,lines=script(S.meet?{...S,right:'(met)'}:S,cat),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const meet=S.meet&&'art/encounters/'+S.meet.id+'.png',meetHead=S.meet&&'art/encounters/icons/'+S.meet.id+'.png',MET='(met)'
 const cast=meet?{...CAST,[MET]:{size:S.meet.size||158,baseline:382}}:CAST
 const art={},shade={},t0=performance.now()
 /* A tall phone has room to spare: P of it makes the picture bigger, Q goes to the words. Everything below the picture is moved down by P, the last row by P + Q. */
 let P=0,Q=0,z=1
 function stretch(){const wide=window.Wide&&Wide.on,box=cv.parentNode,c=getComputedStyle(box),room=(box.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom))*W/(cv.clientWidth||W)-H,x=wide?0:Math.max(0,Math.min(170,Math.floor(room)));P=Math.round(x*.6);Q=x-P;z=1+P/360
  k=fit(cv,W,H+x);const h=Math.round(cv.width*(H+x)/W);if(cv.height!==h)cv.height=h}
 const zoomed=()=>{g.translate(180*k*(1-z),37*k*(1-z));g.scale(z,z)}
 let index=0,start=0,t=0,shown=0,finished=false,asking=false,buttons=[],told='',over=false,raf=0,ready=false,k=1
 const picOf=name=>name==='Onyx'?art.Onyx:name===MET?file(meet):sheets[cast[name].asset],backOf=name=>name==='court'?pic(name):file('art/places/'+name+'.png')
 function end(){if(over)return;over=true;cancelAnimationFrame(raf);done()}
 const stop=()=>{over=true;cancelAnimationFrame(raf)}
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;const a=Math.round(x*k),b=Math.round(y*k);g.fillRect(a,b,Math.round((x+w)*k)-a,Math.round((y+h)*k)-b)}
 function box(x,y,w,h,fill,edge=gold){for(const c of [ink,edge,fill]){rect(x+6,y,w-12,h,c);rect(x+3,y+3,w-6,h-6,c);rect(x,y+6,w,h-12,c);x+=2;y+=2;w-=4;h-=4}}
 function text(s,x,y,size,c=cream,left=false,max=999){size=Math.min(size,max/s.length);g.fillStyle=c;g.font=size*k+"px 'Press Start 2P',monospace";g.textAlign=left?'left':'center';g.textBaseline='top';g.fillText(s,Math.round(x*k),Math.round(y*k))}
 function key(x,y,w,h,label,act,fill=plum,edge='#987289'){box(x,y,w,h,fill,edge);rect(x+8,y+5,w-16,2,'#fff3d820');text(label,x+w/2,y+h/2-4,10,cream,false,w-16);buttons.push([x,y,w,h,act])}
 const bolt=(x,y)=>{rect(x-5,y-3,10,6,ink);rect(x-3,y-5,6,10,ink);rect(x-3,y-3,6,6,'#bd5135');rect(x-3,y-3,4,3,gold);rect(x-2,y,5,1,ink)}
 function enter(n,whole){index=n;start=t;finished=!!whole;told=''}
 function advance(){if(!ready||asking||over)return;if(shown<lines[index].text.length)finished=true;else if(index+1<lines.length)enter(index+1);else end()}
 function back(){if(over)return;if(asking)asking=false;else if(index)enter(index-1,true)}
 /* whoever is listening is drawn darker: the same picture with a plum wash, made once */
 function washed(name){const key=cast[name].asset||name
  if(!shade[key]){const p=picOf(name),c=shade[key]=document.createElement('canvas');c.width=p.width;c.height=p.height;const x=c.getContext('2d');x.drawImage(p,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#20142d88';x.fillRect(0,0,c.width,c.height)}
  return shade[key]}
 function actor(name,x,talking,mark){
  const a=cast[name],p=talking?picOf(name):washed(name),cell=a.cell||p.width,size=a.size
  const f=still?0:Math.floor(t/170)%(a.frames||1),hop=!still&&talking&&t-start<240?Math.round(4*Math.sin((t-start)*Math.PI/240)):0
  g.save();g.scale(k,k);g.translate(x,37+(a.baseline-37)*z);g.scale(Math.min(z,1.12),Math.min(z,1.12));if(a.flip)g.scale(-1,1)
  g.drawImage(p,f*cell,0,cell,cell,-size/2,-size-hop,size,size);g.restore()
  if(talking&&mark){const u=x>180?x-52:x+43;box(u-23,172,46,34,ink);text(mark,u,182,14,gold,false,32)}
 }
 function water(){   // the fall, the ripples and the lamps of Keith's court
  for(let j=0;j<17;j++)rect(157+j*37%48,250+Math.floor((t*.075+j*31)%77),2,3+j%6,'#fff3d880')
  for(let j=0;j<9;j++)rect(140+Math.floor((t*.023+j*13)%68),320+j*17%30,10,2,'#46c7ac99')
  for(const x of [66,300])rect(x-4,104,8,11,Math.sin(t*.013+x)>.2?'#ffe59356':'#ee9b3030')
 }
 function draw(){
  buttons=[];const {who,text:words,mark,pause,listener,background,right,banner,props}=lines[index],there=!!cast[who],left=there?who!==right:!meet,col=who==='Onyx'?teal:!there&&!meet?pale:left?rose:gold
  let ms=t-start;shown=0
  for(const ch of words){if(ms<0)break;shown++;if(shown===pause)ms-=390;ms-='.?!'.includes(ch)?335:',;'.includes(ch)?175:33}
  if(instant||finished)shown=words.length
  if(shown===words.length&&told!==words){told=words;if(live)live.textContent=(who==='Onyx'?cat:who)+': '+words}
  g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;rect(0,0,W,H+P+Q,ink)
  g.save();if(!still&&mark==='!'&&t-start<180)g.translate(Math.round(Math.sin(t*.16)*2)*k,0)
  g.save();zoomed()
  if(background==='court')g.drawImage(backOf(background),0,Math.round(31*k),W*k,540*k);else g.drawImage(backOf(background),0,Math.round(37*k),W*k,W*k)
  if(!still&&background==='court')water()
  g.restore()
  actor(left&&there?who:listener||'Onyx',87,left&&there,mark);if(right)actor(right,265,!left,mark)
  g.save();zoomed();for(const p of props){const f=still?0:Math.floor(t/170)%(p.frames||1);g.drawImage(file(p.src),f*p.cell,0,p.cell,p.cell,Math.round((p.x-p.size/2)*k),Math.round((p.y-p.size)*k),p.size*k,p.size*k)}
  g.restore();g.restore();if(banner){box(32,58,296,50,'#301832');text(banner,180,76,15,gold,false,268)}
  rect(0,0,W,39,ink);rect(0,38,W,2,'#9c6a43');text(S.place.toUpperCase(),132,16,8,cream,false,250);key(267,1,90,36,'SKIP',()=>{asking=true})
  if(window.Wide&&Wide.on)rect(0,CUT,W,H-CUT,ink)   // sideways the words are a page of their own, without a strip of the picture
  box(5,396+P,350,218+Q,'#301832','#af7557');box(10,401+P,340,208+Q,'#20142d','#736985');for(const x of [22,338])for(const y of [415+P,595+P+Q])bolt(x,y)
  const mid=left?100:260;box(mid-74,382+P,148,41,ink,col);const name=(who==='Onyx'?cat:who).toUpperCase()
  if(meet){if(who==='Onyx'||!AfricaArt.portrait(g,S.meet.id,words,t,Math.round((mid-67)*k),Math.round((386+P)*k),32*k))g.drawImage(who==='Onyx'?art.head:file(meetHead),Math.round((mid-67)*k),Math.round((386+P)*k),32*k,32*k);text(name,mid+17,396+P,12,col,false,94)}else text(name,mid,396+P,12,col,false,126)
  const step=Math.min(13,121/lines.length);lines.forEach((_,j)=>rect((left?199:43)+j*step,411+P,Math.max(1,step-3),4,j<=index?col:'#53435d'))
  let row=0,x=0,pos=0   // letter by letter, because the font squeezes "fi" into one letter
  for(const w of words.split(' ')){if(x&&(x+w.length>24||pos===pause)){row++;x=0}[...w.slice(0,Math.max(0,shown-pos))].forEach((ch,j)=>text(ch,34+(x+j)*12,449+P+Math.round(Q*.2)+row*(25+Math.round(Q*.13)),12,cream,true));pos+=w.length+1;x+=w.length+1}
  rect(30,554+P+Q,300,2,'#53435d');if(index)key(30,560+P+Q,80,39,'BACK',back)
  const all=shown===words.length;text(!all?'TAP TO SHOW':index===lines.length-1?S.last||'FINISH':'CONTINUE',238,576+P+Q,9,all?col:pale)
  for(let i=0;i<5;i++)rect(311+i*2,571+P+Q+i*2+(still?0:Math.round(Math.sin(t*.006)*2)),18-i*4,2,col)
  if(asking){buttons=[];rect(0,0,W,H+P+Q,'#120e21d9')
   box(19,CUT+P+14,322,178,plum);text('SKIP THIS SCENE?',180,CUT+P+54,14,cream)
   key(33,CUT+P+109,140,55,'RESUME',()=>{asking=false});key(187,CUT+P+109,140,55,'SKIP',end,'#6e203e',rose)}
 }
 function frame(){if(over)return;if(!cv.isConnected){stop();return}t=performance.now()-t0;stretch()
  try{draw()}catch(e){console.warn(e);end();return}raf=requestAnimationFrame(frame)}
 cv.onclick=e=>{if(!ready||over)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*(H+P+Q)/r.height
  const b=buttons.find(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h);if(b)b[4]();else advance()}
 cv.onkeydown=e=>{if(e.repeat)return;if(asking&&e.key==='Enter'){e.preventDefault();end()}else if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();advance()}
  else if(e.key==='ArrowLeft'){e.preventDefault();back()}else if(e.key==='Escape'){e.preventDefault();asking=!asking}}
 const loaded=p=>p.decode().then(()=>p)
 Promise.all([...new Set(lines.flatMap(l=>[backOf(l.background),...l.props.map(p=>file(p.src))]))].map(loaded).concat(meet?[loaded(file(meet)),loaded(file(meetHead)),loaded(icon(look)).catch(()=>loaded(icon('original'))).then(p=>art.head=p)]:[],[loaded(face(look)).catch(()=>loaded(face('original'))).then(p=>art.Onyx=p),
  document.fonts&&document.fonts.load?document.fonts.load('8px "Press Start 2P"').catch(()=>{}):0]))
  .then(()=>{if(over)return;ready=true;t=start=performance.now()-t0;frame();cv.focus({preventScroll:true})},end)
 return{stop,end}
}
window.Faces={LOOKS,check,icon,notice,hush,open,talk,script,talkSize:{w:W,h:H,cut:()=>[[0,CUT],[CUT,H]]}}
})()
