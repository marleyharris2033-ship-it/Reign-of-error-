// Lines use stable shot names so the visual cues follow taps and narration.
// Marley's nine stills. Asked for when the save screen shows an empty slot, so the first one is ready when a new game starts.
let openingStills=null
function loadOpeningStills(){
 if(openingStills&&Object.values(openingStills).every(im=>!im.complete||im.naturalWidth))return openingStills
 openingStills={}
 for(let n=1;n<=9;n++){const im=new Image();im.src='art-bible/opening-panels/panel-'+n+'.png';openingStills[n]=im}
 return openingStills
}
function reignCinematic(root,art,opts,after){
 const $=q=>root.querySelector(q),SETTINGS=opts.settings||{},saveSettings=opts.saveSettings||(()=>{})
 const song=opts.jingle, sound=opts.sound!==false
 const lines=[
 ['kit',1,3.4,'Every great leader has humble beginnings. Mine was a cardboard box marked BANANAS.'],
 ['oops',1,3.9,'For six months I was thick as pigshit. My greatest rival was my own tail, and it was winning.'],
 ['science',2,2.6,'My owner was a scientist. He left me alone with the wiring.'],
 ['spill',2,3.9,'One night he left an intelligence serum out. In a saucer. On the floor. In a house with a cat.'],
 ['lick',2,1.6,'And HE’S the one with the fucking PhD.'],
 ['brain',3,4.2,'Within seconds I understood quantum physics, the birth of the stars, and where my bollocks had gone.'],
 ['space',3,3.4,'I saw God. He looked worried. I had also shat myself, but with tremendous purpose.'],
 ['laser',3,2.5,'I can split the atom. I still cannot catch that fucking dot.'],
 ['rage',3,1.3,'It knows what it did.'],
 ['lift',4,3.4,'I am the greatest mind that has ever lived. I could end this man with a teaspoon.'],
 ['rub',4,3.3,'And every morning he hoists me up by the armpits, arse to the window, and asks…'],
 ['baby',4,2,'WHO’S A LITTLE STINKY BOY? WHO DID A BIG POO?',1],
 ['stare',4,1.3,'…'],
 ['trials',4,2,'It was a big poo. That is not the fucking point.'],
 ['shelf',5,3.7,'So I built a secret laboratory behind his bookcase. He has never once reached for a book.'],
 ['lab',5,3.8,'It runs on his electricity, his life savings and a kidney he has not noticed yet.'],
 ['theft',5,2.1,'He thinks somebody has stolen his identity.'],
 ['right',5,1.6,'Somebody has. We own a submarine now.'],
 ['garden',6,4.4,'Then I raised an army. Mind-controlled. Genetically perfect. Bred to kill.'],
 ['troops',6,3.8,'The dog eats his own sick. The rat eats what the dog leaves. That is called a supply chain.'],
 ['bonk',6,2.4,'And that is the air force.'],
 ['map',7,3.4,'First, the neighbourhood. Then the world, in order of how much it has annoyed me.'],
 ['world',7,2.6,'Kings will kneel. Vets will hang. They know what they took.'],
 ['glory',7,3.4,'Humanity will worship me as a god, scoop my shit with both hands and say thank y—'],
 ['dinner',7,2.1,'STINKY BOY! DIN-DINS! IT’S THE ONE WITH THE JELLY!',1],
 ['gone',7,3,''],
 ['return',7,3.1,'Right. Conquest. You lot will do the dying. I shall command from the sofa.'],
 ['idiot',7,2,'I’m not going out there. There’s a fucking dog.'],
 ['end',7,7.7,'']
 ]
 const acts=['','The kitten','The serum','The awakening','The humiliation','The secret room','The army','The grand plan']
 song.pause()
 root.innerHTML=`<section id="film"><header><b id="act"></b><button id="skipFilm">Hold to skip</button></header>
 <button type="button" id="shot" aria-label="Advance story"><img id="still" alt="" aria-hidden="true" hidden><canvas width="240" height="196" aria-hidden="true"></canvas>
 <span id="dialogue"><b id="speaker"></b><span id="words" aria-hidden="true"><span id="typed"></span><span id="ghost"></span></span><span id="cue"></span></span></button>
 <footer><button id="voices">Voice off</button><span id="marks">${'<i></i>'.repeat(7)}</span><button id="pace">Auto off</button></footer></section>`
 document.body.classList.add('cinema')
 const screen=$('#shot'),canvas=screen.querySelector('canvas'),still=$('#still'),skip=$('#skipFilm'),pace=$('#pace'),voice=$('#voices')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let index=-1,start=0,last=0,raf,held=null,hiddenAt=null,done=false,manual=true,shown=false,spoken=false,reading=false,token=0,nextBeat=0,nextBlip=0,hit=false
 let ac
 if(sound)try{ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{})}catch{}
 // Each section can loop independently if the player takes longer to read.
 const cuts=[0,5.9,13.8,23.6,34.5,44.5,54,61.9,66.7,71.6]
 let section=-1,track=null,buffer=null,bus=null
 function balance(){
  if(!bus)return
  const aside=['rage','baby','stare','trials','bonk','idiot'].includes(lines[index][0])
  bus.gain.setTargetAtTime((reading ? .12 : .26)*(aside ? .23 : 1),ac.currentTime,.055)
 }
 const pieces={}
 function piece(part){
  if(pieces[part])return pieces[part]
  const sr=buffer.sampleRate,a=Math.floor(cuts[part]*sr),b=Math.min(buffer.length,Math.floor(cuts[part+1]*sr))
  const out=ac.createBuffer(buffer.numberOfChannels,Math.max(1,b-a),sr)
  for(let c=0;c<buffer.numberOfChannels;c++)out.getChannelData(c).set(buffer.getChannelData(c).subarray(a,b))
  return pieces[part]=out
 }
 // Speech on an iPhone interrupts the music engine; wake it whenever it has stopped.
 function wake(){if(ac&&!done&&!document.hidden&&ac.state!=='running'&&ac.state!=='closed')ac.resume().catch(()=>{})}
 function cueMusic(){
  wake()
  const [id,act]=lines[index]
  const part=id==='end'?9:['return','idiot'].includes(id)?8:['dinner','gone'].includes(id)?7:act-1
  balance()
  if(!buffer||section===part||done)return
  const now=ac.currentTime
  if(track){
   track.level.gain.cancelScheduledValues(now)
   track.level.gain.setTargetAtTime(0,now,.018)
   track.src.stop(now+.12)
   track=null
  }
  section=part
  if(part===9)return
  const src=ac.createBufferSource(),level=ac.createGain()
  // iPhones go quiet on loop points with a start offset, so each section is cut into its own buffer.
  src.buffer=piece(part)
  src.loop=part!==7
  src.connect(level);level.connect(bus)
  level.gain.setValueAtTime(0,now);level.gain.linearRampToValueAtTime(1,now+.035)
  src.start(now)
  track={src,level}
 }
 if(ac){
  bus=ac.createGain();bus.connect(ac.destination)
  ac.onstatechange=()=>setTimeout(wake,60)
  fetch('Onyxs-Overture.mp3').then(r=>r.arrayBuffer()).then(data=>ac.decodeAudioData(data))
   .then(decoded=>{if(!done){buffer=decoded;cueMusic()}})
   .catch(()=>{}) // Keep the low-bandwidth synth accompaniment on load failure.
 }
 function tone(f,d,v,w='triangle',end=f){
  if(!ac||ac.state!=='running')return
  const o=ac.createOscillator(),gain=ac.createGain(),a=ac.currentTime
  o.type=w;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,a+d)
  gain.gain.setValueAtTime(0,a);gain.gain.linearRampToValueAtTime(v,a+.014);gain.gain.exponentialRampToValueAtTime(.0001,a+d)
  o.connect(gain);gain.connect(ac.destination);o.start();o.stop(a+d+.01)
 }
 const synth=window.speechSynthesis
 // Use installed voices only. Never send the script or the player's name to a service.
 const local=()=>sound&&synth&&window.SpeechSynthesisUtterance?synth.getVoices().filter(v=>v.localService&&/^en[-_]/i.test(v.lang)).sort((a,b)=>Number(/GB/i.test(b.lang))-Number(/GB/i.test(a.lang))):[]
 let enabled=false // No voices in the opening (Marley's call): text, blips and music only.
 function voiceLabel(){voice.hidden=true}
 voiceLabel();synth?.addEventListener('voiceschanged',voiceLabel)
 function quiet(){token++;if(reading)synth.cancel();reading=spoken=false}
 function narrate(){
  quiet()
  const [, , ,text,owner]=lines[index],choices=local()
  if(!enabled||!choices.length||!text||text==='…')return
  const id=token,u=new SpeechSynthesisUtterance(owner?text.toLowerCase():text)
  u.voice=choices[owner?1:0]||choices[0];u.lang=u.voice.lang;u.pitch=owner?1.43:.78;u.rate=owner?1.07:1.12
  u.onstart=()=>{if(id===token)spoken=true}
  u.onend=u.onerror=()=>{wake();if(id===token){reading=false;balance()}}
  reading=true
  try{synth.speak(u)}catch{reading=false}
 }
 pace.onclick=()=>{manual=!manual;pace.textContent=manual?'Auto off':'Auto on'}
 function words(text,n=text.length){$('#typed').textContent=text.slice(0,n);$('#ghost').textContent=text.slice(n)}
 function finish(){if(!done){stop();after()}}
 function stop(){
  if(done)return
  done=true;cancelAnimationFrame(raf);quiet();ac?.close();song.pause()
  synth?.removeEventListener('voiceschanged',voiceLabel)
  document.removeEventListener('visibilitychange',visibility)
  document.body.classList.remove('cinema')

 }
 function visibility(){
  if(document.hidden){hiddenAt=performance.now();cancelHold();ac?.suspend();if(reading)synth.pause();song.pause()}
  else if(hiddenAt!==null){start+=performance.now()-hiddenAt;hiddenAt=null;ac?.resume();if(reading)synth.resume();if(lines[index][0]==='end'&&sound&&!song.ended)song.play().catch(()=>{})}
 }
 document.addEventListener('visibilitychange',visibility)
 const sheets={Onyx:art.Onyx,pigeon:art.Pigeon,rat:art.Rat}
 const logo=document.createElement('canvas');logo.width=216;logo.height=384
 reignScene(logo,{Onyx:sheets.Onyx,Rat:sheets.rat,Tabby:art.Kitten},0)
 function advance(){
  if(done)return
  if(++index>=lines.length)return finish()
  const [id,act,,text,owner]=lines[index]
  screen.setAttribute('aria-label',text?(owner?'Owner':opts.name)+', '+text+'. Advance story':id==='end'?'Enter garden':'Advance story')
  start=performance.now();last=nextBeat=nextBlip=0;hit=false;shown=reduced
  $('#act').textContent=id==='end'?'Reign of Error':acts[act]
  $('#speaker').textContent=owner?'Owner':text?opts.name:''
  $('#speaker').style.color=owner?'#71f2d0':''
  words(text,shown?text.length:0)
  $('#cue').textContent=id==='end'?'Enter garden >':text?'Tap to advance >':''
  $('#dialogue').style.display=text||id==='end'?'block':'none'
  if(id==='end'){
   $('#speaker').textContent=opts.name
   words('World domination begins in the back garden. Mind the shit.')
   if(sound){song.currentTime=0;song.play().catch(()=>{})}
  }
  root.querySelectorAll('#marks i').forEach((e,i)=>e.classList.toggle('lit',i<act))
  narrate();cueMusic();render(0)
 }
 screen.onclick=()=>{wake();if(!shown&&lines[index][3]){shown=true;words(lines[index][3])}else advance()}
 function hold(){if(held===null)held=performance.now()}
 function cancelHold(){held=null;skip.style.setProperty('--held','0%')}
 skip.onpointerdown=e=>{if(e.button===0){skip.setPointerCapture(e.pointerId);hold()}}
 skip.onlostpointercapture=skip.onpointercancel=skip.onpointerup=skip.onblur=cancelHold
 skip.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();hold()}}
 skip.onkeyup=cancelHold;skip.oncontextmenu=e=>e.preventDefault()
 const PANEL={kit:1,oops:1,science:1,spill:2,lick:2,brain:3,space:3,laser:4,rage:4,lift:5,rub:5,baby:5,stare:5,trials:5,shelf:6,lab:6,theft:6,right:6,garden:7,troops:7,bonk:7,map:8,world:8,glory:8,dinner:9,gone:9,return:8,idiot:8}
 const FOCUS=[0,45,50,50,55,50,60,30,50,55]
 /* A tall phone shows only about half the width of a still, so some lines pick the half that holds their joke:
    the loose wiring, the laser dot, the food bowl, and the pigeon hitting the fence, kept back for the air force line. A cut, not a pan. */
 const LINE_FOCUS={science:78,garden:85,bonk:0,troops:85,laser:12,dinner:100,gone:100}
 let shownStill=0,stillAt=0
 const stills=loadOpeningStills(),began=performance.now()
 // On a slow connection the first line waits a few seconds for its still.
 const waiting=now=>!stills[PANEL[lines[index][0]]||1].complete&&now-began<4000
 function frame(w,h){if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;canvas.style.aspectRatio=w+'/'+h}}
 function render(t){
  const [id,act,d,text,owner]=lines[index]
  const n=Math.ceil(t*Math.max(34,text.length/(d*.66)))
  if(!shown&&text){words(text,n);shown=n>=text.length}
  if(!shown&&text&&text!=='…'&&!reading&&t>=nextBlip){tone((owner?560:214)+n%4*24,.048,.023,'triangle',owner?730:164);nextBlip=t+.09}
  if(!buffer&&t>=nextBeat&&!['rage','baby','stare','trials','bonk','dinner','gone','idiot','end'].includes(id)){
   const beat=Math.floor(t/.34),root=[0,147,110,165,123,98,131,147][act]
   const f=root*[1,1.5,2,2.4,2.25,1.5,1.2,1.5][beat%8]
   tone(f,.32,.067);if(!(beat%2)){tone(root/2,.67,.095);tone(root*1.5,.6,.031)}
   if(act===7){tone(f*2,.45,.036,'sawtooth');tone(f*1.5,.44,.045)}
   nextBeat=(beat+1)*.34
  }
  if(!hit){
   if(id==='bonk'&&t>=.85){tone(490,.18,.14,'triangle',70);tone(105,.25,.14);hit=true}
   if(id==='lick'&&t>.45){tone(470,.18,.08,'sine',970);hit=true}
   if(id==='shelf'&&t>.55){tone(98,.63,.1,'triangle',41);hit=true}
   if(id==='brain'||id==='spill'||id==='dinner'||id==='oops'){tone(id==='brain'?100:950,.48,.09,'sine',id==='brain'?1600:85);hit=true}
  }
  const no=PANEL[id],pic=stills[no]
  if(pic&&pic.complete&&pic.naturalWidth){
   // Marley's stills fill the whole screen and stay still (Marley's call): no drift.
   if(shownStill!==no){shownStill=no;stillAt=performance.now();still.src=pic.src}
   still.hidden=false;canvas.hidden=true
   still.style.objectPosition=(id in LINE_FOCUS?LINE_FOCUS[id]:FOCUS[no])+'% 35%'
  }else{
   // The title card is the only drawn scene. A still that is late or missing leaves the dark background.
   still.hidden=true;canvas.hidden=id!=='end'
   if(id==='end'){frame(240,196);drawFinale(canvas,sheets,logo,reduced?1.1:t,reduced)}
  }
 }
 function loop(now){
  if(done)return
  if(!document.hidden){
   if(held!==null){const pct=(now-held)/9;skip.style.setProperty('--held',pct+'%');if(pct>=100)return finish()}
   if(waiting(now))start=now
   const t=(now-start)/1000,d=lines[index][2]
   if(now-last>55){last=now;render(t)}
   if(held===null&&!manual&&t>=d&&(!reading||(!spoken&&t>d+1)||t>d*2+2))advance()
  }
  if(!done)raf=requestAnimationFrame(loop)
 }
 if(opts.from)index=opts.from[0]===7?lines.length-2:lines.findIndex(l=>l[1]===opts.from[0]+1)+opts.from[1]-1
 advance();raf=requestAnimationFrame(loop);return stop
}

// The title card at the end of the opening: the logo, and a pigeon falling out of the sky.
function drawFinale(c,sheets,logo,t,still){
 const g=c.getContext('2d'),F=Math.floor,S=Math.sin,C=Math.cos
 const ink='#100d21',gold='#ffb749'
 g.imageSmoothingEnabled=false
 function r(x,y,w,h,col){g.fillStyle=col;g.fillRect(F(x),F(y),F(w),F(h))}
 function star(x,y,k,col){r(x-k,y,k*2+1,1,col);r(x,y-k,1,k*2+1,col)}
 function sky(top,bot){const a=g.createLinearGradient(0,0,0,196);a.addColorStop(0,top);a.addColorStop(1,bot);r(0,0,240,196,a)}
 function animal(k,x,y,size,row=0,frame=F(t*5)%6,flip=false){
  g.save();g.translate(F(x),F(y));if(flip)g.scale(-1,1)
  g.drawImage(sheets[k],48*frame,48*row,48,48,-size/2,-size,size,size);g.restore()
 }
 sky(ink,'#46213d')
 g.drawImage(logo,0,0,216,142,12,0,216,142)
 const y=t<1.22?-55+190*t*t:191-Math.abs(S((t-1.22)*10))*23*Math.exp(-3*(t-1.22))
 animal('pigeon',120,y,57,t>1.22?3:1,t>1.75?5:F(t*10)%6)
 if(t>1.22)for(let i=0;i<3;i++)star(120+24*C(t*4+i*2),144+6*S(t*4+i*2),2,gold)
 if(!still)for(let j=0;j<16;j++)r((j*73+t*5)%240,196-(j*47+t*9)%196,1,1,'#fff8bc99')
 for(let i=0;i<8;i++){r(0,i,240,1,'#100c1c33');r(0,195-i,240,1,'#100c1c33')}
}
