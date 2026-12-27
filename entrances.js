// A short encounter card between Field Comms and battle. No game state changes.
window.ReignEntry=(()=>{
const cast={
 landlord:['conservatory','THE RENT IS DUE','His belly flop hits every','neighbouring tile. Spread out.'],
 biggaz:['cul-de-sac','BAILIFF ON THE LOOSE','No cash for his bill?','He takes it out of your HP.'],
 keith:['court','KING OF THE SEWERS','A whistle brings in the lads.','The flush pushes you away.'],
 draine:['outfall','TWELVE GRAND OF HAIR','Break his line of sight','to dodge the free kick.'],
 baron:['hall','DEATH IS NO EXCUSE','Marked for his trophy wall?','Get behind solid cover.'],
 boar:['hunting-camp','THE HUNTING PARTY','His stomp hits everyone','next to him. Keep apart.'],
 brenda:['brendas-pub','LAST ORDERS','At half health she starts','throwing flaming drinks.'],
 brian:['long-grass','MANE SOLD SEPARATELY','Every third turn he stops','to catch his breath.'],
 snaps:['open-jaw','FULL IMMERSION','Stay away from the water.','He baptises by force.'],
 dave:['ferry-crossing','ALL INCLUSIVE','His shots heal his mates','and get your lot steaming.'],
 gerald:['throne-room','HIS ROYAL IDLENESS','Get him down to one lioness','to break his protection.'],
 stamp:['treasury','APPLICATION REJECTED','Her paperwork can block','your moves for a turn.']
}
const accents={landlord:['cat',.78],biggaz:['dog',.84],keith:['rat',.77],draine:['bonk',1.25],baron:['bird',.66],boar:['boots',.62],brenda:['fire',1.25],brian:['cat',1.27],snaps:['splash',.72],dave:['burp',1.18],gerald:['cat',.65],stamp:['iron',1.22]}
const ink='#160e24',ivory='#fff3d8',gold='#ffb632',red='#ec495e',teal='#53d6bc'
function paint(g,o,time){
 const {id,name,boss,sheet,bg,quiet}=o,[,title,tip,tip2]=cast[id]
 const t=quiet?1050:time,col=boss?gold:teal,dark=boss?'#7c2444':'#19555c'
 g.save();g.imageSmoothingEnabled=false
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 function label(s,y,size,c,x=144){
  g.font=size+"px 'Press Start 2P',monospace";g.textBaseline='middle';g.textAlign='center'
  g.fillStyle=ink;g.fillText(s,x+1,y+2);g.fillStyle=c;g.fillText(s,x,y)
 }
 box(0,0,288,320,ink)
 box(4,3,280,312,'#836684');box(6,5,276,308,'#36223f');box(9,8,270,304,ink)
 g.save();g.beginPath();g.rect(12,32,264,177);g.clip()
 if(bg?.width&&bg.height){
  const h=Math.round(264*bg.height/bg.width)
  g.drawImage(bg,12,32+Math.floor((177-h)*.45),264,h)
 }
 g.globalAlpha=.45;box(12,32,264,177,ink);g.globalAlpha=1
 for(let j=0;j<18;j++){
  const x=12+(j*83+Math.floor(t/52))%264,y=204-(j*37+Math.floor(t/39))%164
  box(x,y,j%3===0?3:1,2,j%2?col:ivory)
 }
 const p=Math.min(1,t/390),slide=Math.round(205*(1-p)**3)
 for(let j=0;j<45;j++){
  const w=Math.floor(79*Math.sqrt(1-((j-22)/22)**2))
  box(144-w,161+j,w*2,1,j<3||j>41?col:j<7||j>37?dark:ink)
 }
 for(let j=0;j<5;j++){
  const w=10+(j*23+Math.floor(t/26))%45
  for(let d of [-1,1])box(d===1?276-w:12,68+j*25,w,2,j%2?col:ivory)
 }
 const m=t-530,row=t<390?1:m>=0&&m<1080?3:0
 const fr=row===3?[160,340,460,630,830,1080].findIndex(k=>m<k):Math.floor(t/(row?75:165))%6
 g.save();g.translate(144-slide,185);g.scale(2,2)
 const u={sp:id,clip:row,clipT:row===3?530:0,look:{own:true}}
 NamedFX.pose(g,u,t,1,1,quiet)
 g.drawImage(sheet,fr*64,row*64,64,64,-32,-57,64,64)
 NamedFX.draw(g,u,t,1,1,quiet)
 g.restore()
 if(t<390){
  const n=Math.floor(89*(1-p))
  box(12,32,264,n,ink);box(12,209-n,264,n,ink)
  box(12,31+n,264,2,col);box(12,208-n,264,2,col)
 }
 g.restore()
 for(const y of [29,209]){box(10,y,268,3,col);box(10,y+2,268,1,dark)}
 for(let i=0;i<5;i++)for(let j=0;j<6;j++){
  box(17+i*9+j,15+j*2,5,2,i%2?dark:col);box(266-i*9-j,15+j*2,5,2,i%2?dark:col)
 }
 label(boss?'BOSS BATTLE':'ELITE ENCOUNTER',20,9,boss?gold:teal)
 box(29,195,230,17,ink);box(31,196,226,14,dark)
 label(title,203,8,ivory)
 const size=Math.min(15,Math.floor(248/name.length))
 label(name.toUpperCase(),231,size,col)
 label(tip,254,8,ivory);label(tip2,267,8,ivory)
 box(68,283,152,20,dark);box(70,282,148,18,ink)
 label('TAP TO FIGHT',292,8,ivory)
 for(const x of [16,271])for(const y of [18,301]){
  box(x-4,y-4,9,9,ink);box(x-3,y-3,7,7,col);box(x-2,y-2,4,2,ivory);box(x-2,y+1,5,1,dark)
 }
 if(!quiet)box(10,309,Math.round(268*Math.min(1,time/3200)),2,col)
 g.restore()
}
function show(o,done){
 const {id,sheet,button,score}=o
 let frame=0,timer=0,closed=false,started=false,accent=false
 const stop=()=>{closed=true;cancelAnimationFrame(frame);clearTimeout(timer);button.onclick=null}
 function finish(){if(closed)return;stop();done()}
 button.onclick=finish
 if(!cast[id]||!sheet?.width){timer=setTimeout(finish,0);return stop}
 const bg=o.bg=new Image(),art=cast[id][0]
 bg.src='art/'+(art==='court'?'faces/':'places/')+art+'.png'
 button.setAttribute('aria-label',[o.boss?'Boss battle':'Elite encounter',o.name,...cast[id].slice(1),'Fight'].join('. '))
 const g=button.querySelector('canvas').getContext('2d'),start=performance.now()
 score.effect('swoop',{gain:.48})
 function render(now){
  if(closed)return
  if(!button.isConnected){stop();return}
  const elapsed=Math.max(0,now-start)*(o.fast?1.5:1)
  if(!started&&elapsed>=370){started=true;score.effect(o.boss?'challenge':'warning',{gain:.7})}
  if(!accent&&elapsed>=900){accent=true;const [sound,rate]=accents[id];score.effect(sound,{rate,gain:.43,fixed:true})}
  paint(g,o,elapsed)
  if(elapsed>=3200){finish();return}
  frame=requestAnimationFrame(render)
 }
 frame=requestAnimationFrame(render)
 timer=setTimeout(finish,o.fast?2300:3450)
 button.focus({preventScroll:true})
 return stop
}
return {show,paint,cast,accents}
})()
