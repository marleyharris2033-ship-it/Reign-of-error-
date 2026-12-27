const parts=['Tail','Hind legs','Body','Front legs','Ears','Head','Eyes','Coat','Markings']
const options=[['Brush','Pink curl','Bob','Bent','Fan'],['Paws','Pink feet','Talons','Socks'],['Terrier','Rat','Tabby','Pigeon'],['Paws','Pink claws','Wings','Mittens','Talons'],['Lopsided','Round','Floppy','Pointed','Smooth'],['Terrier','Rat','Tabby','Pigeon'],['Startled','Vacant','Suspicious'],['Marmalade','Chestnut','Coal','Honey','Silver','Slate'],['Patches','Plain','Stripes','Iridescent']]
const coats=[['#ef843e','#bd5135'],['#af7557','#784344'],['#53435d','#372943'],['#eeba62','#b77b44'],['#a99bc0','#736985'],['#969acc','#565689']]
const dog=[0,0,0,0,0,0,0,0,0],rat=[1,1,1,1,1,1,1,1,1]
const presets=[dog,[2,0,0,0,2,0,2,2,0],[0,0,0,0,3,0,1,3,0],rat,[1,1,1,1,1,1,0,4,1],[3,3,2,3,3,2,0,4,2],[4,2,3,2,4,3,1,5,3]],titles=['Scruffy terrier','Coal terrier','Honey terrier','Brown rat','Silver rat','Alley cat','Pigeon']
const roster={Terrier:dog,Coal:presets[1],Honey:presets[2],Rat:rat,Silver:presets[4],Tabby:presets[5],Pigeon:presets[6],Tall:presets[6],Round:presets[6],Pip:presets[6],Onyx:dog}
const newcomers=['Raccoon','Goose','Newt','Fox']
Object.assign(roster,{Raccoon:[5,4,4,5,5,4,3,6,4],Goose:[6,5,5,6,6,5,4,7,5],Newt:[7,6,6,7,7,6,5,8,6],Fox:[8,7,7,8,8,7,6,9,7]})
const extraOptions=[['Ring tail','Goose plume','Paddle','White brush'],['Dark boots','Webbed','Splayed','Black socks'],newcomers,['Graspers','Goose wings','Splayed','Black socks'],['Cups','Crown','Crest','Black tips'],newcomers,['Shifty','Furious','Goggle','Side-eye'],['Ash','Ivory','Lagoon','Russet'],['Bandit','Scallop','Gold spots','Bib']]
extraOptions.forEach((a,j)=>options[j].push(...a))
coats.push(['#9e9297','#5b5265'],['#fff6d9','#bcb2bc'],['#3bb8a6','#19677c'],['#ec6934','#ac3738'])
// Two more natural coats on the game palette (olive newts, dark brown dogs, rats, cats, geese): coat 10 Moss, 11 Mud
coats.push(['#4fa04a','#2b6b45'],['#9c6a43','#6b3f2f']);options[7].push('Moss','Mud')
for(let name of newcomers){presets.push(roster[name]);titles.push(name)}

const sewerNames=['Mole','Bat','Toad','Terrapin']
const sewerParts=[['Nub','Spade','Tailless','Spike'],['Diggers','Hooks','Haunches','Scutes'],sewerNames,['Shovels','Membrane','Finger pads','Flippers'],['Ear tufts','Sonar','Brow bumps','Red sliders'],sewerNames,['Squint','Dazed','Unimpressed','Disapproving'],['Velvet','Mulberry','Pond','Jade'],['Cream bib','Ruff','Warts','Bands']]
sewerParts.forEach((row,j)=>options[j].push(...row))
coats.push(['#53435d','#372943'],['#7d4596','#3b1f5c'],['#4fa04a','#2b6b45'],['#97bb56','#4b784e'])
sewerNames.forEach((name,j)=>{roster[name]=[9,8,8,9,9,8,7,12,8].map(x=>x+j);presets.push(roster[name]);titles.push(name)})
 const forestNames=['Badger','Adder','Deer','EagleOwl']
const forestParts=[['Bristle','Viper tip','White flag','Fan feathers'],['Earth paws','Rear coil','Hooves','Owl talons'],forestNames,['Claws','Fore coil','Fore hooves','Barred wings'],['Button','Scales','Antlers','Tufts'],forestNames,['Glare','Slits','Doe','Amber'],['Ash','Heather','Chestnut','Bark'],['Mantle','Zigzag','Dapple','Chevron']]
forestParts.forEach((a,j)=>options[j].push(...a))
coats.push(['#838393','#414054'],['#899b5c','#415749'],['#d18347','#894537'],['#996048','#573645'])
forestNames.forEach((n,j)=>roster[n]=[13,12,12,13,13,12,11,16,12].map(v=>v+j))
// Natural colours for the sewer and forest animals. Coats 21 up also recolour a part that is otherwise fixed
// (badger stripes and legs, terrapin shell, adder zigzag), so they have their own numbers and older animals never change.
coats.push(['#bd5135','#784344'],['#d18347','#894537'],['#fff6d9','#bcb2bc'],['#899b5c','#415749'],['#9c6a43','#6b3f2f'],['#53435d','#372943'],['#eeba62','#b77b44'],['#9e9297','#5b5265'],['#969acc','#565689'])
options[7].push('Brick','Ginger badger','White badger','Olive shell','Brown shell','Black shell','Golden shell','Silver adder','Blue adder')
const badgerStripe={21:'bd5135',22:'dcd3cf'},badgerLeg={21:'894537',22:'bcb2bc'},adderZigzag={27:'372943',28:'372943'}
const shells={23:['c9b06a','573645','372943'],24:['d18347','6b3f2f','372943'],25:['ffe593','372943','20142d'],26:['fff3d8','eeba62','b77b44']} // light, mid, dark
const europeCast=['Bulldog','Crocodile','WildBoar','RedSquirrel','FenRaftSpider','Lynx']
const euBase=options.map(o=>o.length)
europeCast.forEach((name,j)=>{roster[name]=euBase.map((v,index)=>{options[index].push(name+' '+parts[index]);return v+j})})
coats.push(['#d28c5c','#985444'],['#85ae51','#406a40'],['#985444','#592f39'],['#ec6534','#a5322a'],['#694041','#38253b'],['#e7a857','#985444'])
// Africa (africacast.js, loaded first): 18 animals appended in one block, so every older gene number is unchanged
const africaCast=typeof AFCAST==='undefined'?[]:AFCAST.names
africaCast.forEach((name,j)=>{roster[name]=AFCAST.base.map(v=>v+j);roster[name].forEach((v,index)=>{options[index][v]=name+' '+parts[index]})})
if(africaCast.length)coats.push(...AFCAST.coats)
// Natural colours for the Europe kit's and Africa's animals. As above, a look that changes a fixed part has its own coat number.
// tail: squirrel's tail light, band: spider's pale bands, brindle: bulldog's stripes, mark: colour of spots and stripes, muzzle: hippo's
const newLooks=[['Brindle','9c6a43','6b3f2f',{brindle:'372943'}],['Dark brown squirrel','784344','372943',{tail:'af7557'}],['Black squirrel','53435d','372943',{tail:'736985'}],
 ['Buff squirrel','eeba62','b77b44',{tail:'ffe593'}],['Blond tail','ec6534','a5322a',{tail:'fff3d8'}],['White squirrel','fff6d9','bcb2bc',{tail:'fff3d8'}],['Cream bands','694041','38253b',{band:'fff3d8'}],
 ['Brown stripes','fff3d8','dcb39d',{mark:'784344'}],['Golden zebra','fff3d8','ffe593',{mark:'eeba62'}],['Dark spotted zebra','53435d','372943',{mark:'fff3d8'}],['White cheetah','fff3d8','c8caeb',{mark:'565689'}],
 ['Pale sand','ffe593','dcb39d'],['Cream, dark wings','dcb39d','53435d'],['White, black wings','fff3d8','372943'],['Brownish pink','e3967e','bd5135'],['Plum','ad6086','75486b'],['Dusky mauve','987289','75486b'],
 ['Pink hippo','ff999c','c45169',{muzzle:'dc779d'}],['Hot red','ea5058','a62a4f'],['Blush','fff3d8','ff999c'],['Salmon','e3967e','ea5058'],['Stained cream','ffe593','dcb39d'],['Muddy cream','dcb39d','af7557'],
 ['Pale silver blue','c8caeb','969acc'],['Lemon','efe345','ee9b30'],['Bright blue','6a9ff5','375bd2'],['Buff wash','fff3d8','dcb39d'],['Slate back','fff3d8','565689'],['Pale back','fff3d8','c8caeb'],
 ['Purple red','6e203e','372943'],['Dark chocolate','784344','372943'],['Swamp green','2b6b45','173d33'],['Olive grey','7f8a2a','4a4a1c']]
const fixedParts={}
if(africaCast.length)for(const [name,f,s,fixed] of newLooks){if(fixed)fixedParts[coats.length]=fixed;options[7][coats.length]=name;coats.push(['#'+f,'#'+s])}
const clips=['Idle','Move','Attack','Special','Hurt','Faint'],emotes=['Idle','Plot','Laugh','Order','Shock','Sulking']
/* somebody else's ears: heads sit at different heights, so slide the ears down until each piece touches the head */
function seatEars(ears,head){
 const seen=new Uint8Array(2304),out=new Uint32Array(2304)
 for(let k=0;k<2304;k++)if(ears[k]&&!seen[k]){
  const piece=[k];seen[k]=1
  for(const q of piece)for(const d of [-49,-48,-47,-1,1,47,48,49])if(ears[q+d]&&!seen[q+d]){seen[q+d]=1;piece.push(q+d)}
  let drop=0;while(drop<14&&piece.filter(q=>head[q+48*drop]).length<2)drop++
  if(drop===14)drop=0
  for(const q of piece)if(q+48*drop<2304)out[q+48*drop]=ears[q]
 }
 return out
}
/* Africa's animals are Marley's kits: africaparts.js draws those parts and this puts them together with everybody else's,
   one part at a time, then runs the ink round the outside. A kit part on another animal's gene gets a plain stand-in there while the rest is drawn. */
const kitParts=typeof AFPARTS!=='undefined'&&africaCast.length?AFPARTS:null,PLAIN=[3,3,2,3,3,2]
/* raw: hand the parts over without the ink round the outside, for anim.js, which moves them first and inks them after.
   castSide (1 near, 2 far) draws only that side's legs and arms; 0 draws both. */
let castSide=0
const skipSide=far=>castSide>0&&(far?2:1)!==castSide
function spriteSide(g,row,t,form,only,side){castSide=side;try{return sprite(g,row,t,form,only,true)}finally{castSide=0}}
function sprite(g,row=0,t=0,form='',only=-1,raw=false){
 const kit=k=>{const j=k<6?g[k]-AFCAST.base[k]:-1;return j>=0&&j<kitParts.count?j:-1}
 if(form||!kitParts||!g.slice(0,6).some((v,k)=>kit(k)>=0))return plainSprite(g,row,t,form,only)
 const out=new Uint32Array(2304),safe=g.map((v,k)=>k<6&&kit(k)>=0?PLAIN[k]:v)
 // eyes belong to the head they sit in
 const layer=l=>{const j=kit(l===6?5:l);return j<0?plainSprite(safe,row,t,form,l):kitParts.draw(g,j,l,row,t,coats,fixedParts[g[7]],castSide)}
 for(let l=0;l<7;l++){
  if(only>=0&&only!==l)continue
  let px=layer(l)
  if(l===4&&g[4]-g[5]!==1)px=seatEars(px,layer(5))
  for(let k=0;k<2304;k++)if(px[k])out[k]=px[k]
 }
 if(raw)return out
 const whole=only<0?out:sprite(g,row,t,form)
 for(let k=0;k<2304;k++)if(out[k]&&(!whole[k-1]||!whole[k+1]||!whole[k-48]||!whole[k+48]||k%48===0||k%48===47))out[k]=0x301832ff
 return out
}
function plainSprite(g,row=0,t=0,form='',only=-1){
 let data=new Uint32Array(2304),X=0,Y=0,L=0,own=fixedParts[g[7]]||{}
 const n=(...a)=>a[t], [tail,hind,b,arm,e,h,v,k,m]=g,[f,s]=coats[k]
 const af=africaCast.length?[tail-23,hind-22,b-22,arm-23,e-23,h-22]:[-1,-1,-1,-1,-1,-1],isAf=af.some(v=>v>=0)
 const i='301832',w='fff3d8',a='dcb39d',p='ff999c',q='c45169',y='ffb632',hi='ffe593',up=[1,3,4,5,9,19].includes(b)||af[2]===0,base=m?f:w,shade=m?s:a
 function box(x,z,l,r,col){if(only>=0&&only!==L)return
 let value=parseInt(col.replace('#','')+'ff',16)
 for(let j=z+Y;j<z+Y+r;j++)for(let u=x+X;u<x+X+l;u++){if(j<0||u<0||j>=48||u>=48){if(isAf)continue;throw Error(JSON.stringify({g,row,t,form,u,j,L}))}data[j*48+u]=value}}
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
 if(form==='Onyx'){
 let laugh=atk&&t>0&&t<5,ang=skill&&t>0&&t<5,sad=fall&&t>0,start=hurt&&t>0&&t<5
 let bounce=laugh?n(0,-2,1,-2,1,0):ang?n(0,1,0,-2,0,0):sad?n(0,1,2,2,2,2):start?-2:idle?bob:0
 const gold='ee9b30',red='a62a4f',mar='601938',black='20142d',lit='493055',deep='120e21'
 Y=0
 P(i,2,40,6,36,40,36,45,40,43,45,5,45);P(mar,3,40,8,37,39,37,44,40,42,44,6,44);B(6,40,37,1,gold)
 for(let x of [4,42]){orb(x,41,2,gold);B(x-1,43,3,3,gold)}
 P(i,3,38,9,22,31,20,40,24,44,39,33,41,11,40);P(red,5,38,10,23,32,22,39,25,42,38,32,40,12,39);F(gold,0,5,38,11,23,36,23,42,38)
 D(24,31,12,deep);D(24,30,11,black);D(24,33,9,deep)
 for(let x of [17,30]){orb(x,39,3,lit);B(x-3,40,7,2,deep);B(x,38,1,2,black)}
 Y=bounce
 for(let x of [15,28]){let z=walk?27-n(0,1,2,2,1,0):27;let u=x+(walk?(x<20?1:-1)*n(0,2,4,4,3,0):0)
 if(ang&&x>20){path(lit,2,30,28,39,27,43,23);D(43,22,2,lit)}
 else{orb(u,z,3,lit);B(u-1,z+1,1,2,black)}}
 P(i,5,17,13,15,36,16,42,19,38,25,29,26,24,24,14,26,6,23);P(red,6,18,18,17,40,19,37,24,27,25,23,23,14,25,7,22);F('ea5058',0,8,20,19,22,25,23,37,21)
 for(let x of [10,29]){P(deep,x-2,13,x,3,x+2,3,x+11,10);P(lit,x,10,x+1,5,x+8,10)}
 P(deep,6,14,11,8,18,6,32,6,38,9,41,14,37,19,29,22,16,22,7,19,10,18,4,17)
 P(black,7,14,12,9,20,7,31,7,38,10,39,15,31,20,17,20,9,18)
 B(17,7,11,1,lit);orb(25,24,3,gold);B(24,23,2,2,hi)
 for(let x of [15,31]){
 if(start)orb(x+2,13,4,'efe345')
 else if((idle&&t===4)||sad||laugh)F(lit,1,x-2,14,x+1,laugh?12:15,x+4,14)
 else{P('efe345',x-3,13,x+6,12,x+4,15,x,15);B(x+2,12,2,2,deep)}
 if(ang||start)B(x+2,12,2,2,black)}
 F('ad6086',0,17,16,20,18,23,18,26,15,29,17,31,16);B(25,15,3,1,'dc779d')
 if(laugh||ang||sad||start){B(19,16,13,4,black);if(sad)F(lit,0,21,19,25,17,29,18)
 else{D(25,18,start?2:3,deep);B(24,19,3,1,p);if(laugh)B(23,16,2,2,w)}}
 for(let x of [4,39]){B(x-2,14,7,1,deep);B(x-1,17,6,1,deep)}
 for(let j=0;j<15;j+=2)B(39+(j>6?wind:0),14+j,1,2,gold)
 D(39+wind,29,1,hi)
 for(let z=-5;z<=5;z++)for(let x=-5;x<=5;x++){let r=x*x+z*z;if(r>=18&&r<=30)B(33+x,12+z,1,1,r<24?gold:hi)}
 if(walk){let x=29+t;B(x,8,1,5,w);B(x-2,10,5,1,w)}
 return data}
 const tall=form==='Tall',fat=form==='Round',small=form==='Pip',bird=b===3||b===5
 let hop=bird&&b!==5&&(walk||skill)?n(0,-2,-4,-4,-2,0):0
 let bx=dx+(up?22:19),by=(up?29:28)+bob+hop
 if([8,10,11].includes(b))by=Math.min(35,by+4)
 if(b===6){by=Math.min(36,by+6);bx+=1}
 if(b===5)by+=1
 if(b===7&&skill){by+=n(0,3,0,-2,2,0);bx+=n(0,-1,1,4,2,0)}
 if(tail>=13)bx=Math.max(17,bx);if(b===12)by+=4
 if(b===13){by=Math.min(37,by+7);bx+=walk?wind:0}
 if(b===14)by-=2
 if(b===15&&arm!==10&&(skill||walk))by+=n(0,-2,-5,-5,-2,0)
 if(b>=16&&b<22){by=Math.min(36,by+[3,5,2,0,2,0][b-16]);if(b===20)bx+=2}
 if(af[2]>=0)by=Math.min(36,by+AFCAST.offer[af[2]])
 if(tail>=17)bx=Math.max(bx,18)
 const ink='372840',amber='ff9941',mint='95e4ba'
 if(fall)by=Math.min(by,fat?33:up?33:35)
 X=bx;Y=by
 const action=skill&&t>=1&&t<=4, power=skill?n(0,1,3,4,2,0):0
 let tx=up?-6:Math.max(-9,11-X)
 const afc=()=>({B,P,D,F,path,orb,f,s,t,n,wind,walk,atk,skill,down,peak,action,power,up,X,Y})
 if(af[0]>=0)AFCAST.tail(af[0],afc())
 if(tail===17){path(f,1,-7,0,-12,-3,-11,-6+wind,-9,-5+wind)}
 if(tail===18){P(i,-3,-3,-11,-2,-17,-8+wind,-15,2,-10,5,-2,5);P(s,-4,-2,-12,-1,-16,-6+wind,-14,1,-10,4,-4,4);F(f,1,-12,0,-6,1);B(-13,-2,2,2,i);B(-10,-3,2,2,i)}
 if(tail===19){path(s,0,-7,0,-14,-4,-14,-9+wind);D(-14,-9+wind,2,i)}
 if(tail===20){let u=wind;F(i,5,-5,1,-10,-3,-12,-9+u,-10,-17+u);F(f,4,-5,1,-10,-3,-12,-9+u,-10,-17+u);F(s,2,-5,1,-9,-4,-10,-11);F(own.tail||'ffad57',0,-15,-5,-15,-13+u,-13,-19+u);F(own.tail||'ffad57',0,-14,-9,-14,-14+u,-12,-19+u)}
 if(tail===21){path(a,0,-9,0,-13,1,-15,-2+wind)}
 if(tail===22){path(f,2,-7,-1,-13,-5+wind);D(-14,-6+wind,2,i)}
 if(tail===0){path(f,1,tx,0,tx-4,-4,tx-4+wind,-10);D(tx-4+wind,-10,1,w);B(tx-5+wind,-9,3,2,w)}
 if(tail===1){path(p,0,tx,4,tx-5,6,tx-9,4,tx-9,wind,tx-6,-2+wind,tx-4,wind,tx-5,2+wind)}
 if(tail===2)orb(tx-2,0,3,base)
 if(tail===3){path(base,1,tx,0,tx-4,-4,tx-4,-8,tx,-12,tx-3+wind,-16,tx-6+wind,-15);B(tx-5,-7,3,2,s);B(tx-2,-13,3,2,s)}
 if(tail===4){P(i,tx+1,3,tx-8,2,tx-9,-4+wind,tx+3,-1);P(s,tx,2,tx-7,1,tx-8,-3+wind,tx+2,0)}
 if(tail===5){
 let u=-Math.min(X-5,15),d=-6+wind
 path(ink,4,tx+3,4,u+1,3,u,d)
 F(f,3,u,0,u,1);F(f,3,u,d+1,u,d);B(u-3,d,7,2,ink);F(f,2,tx,2,tx,6)
 B(u-3,d+3,7,2,ink);B(u-2,2,7,2,ink)
 }
 if(tail===6){P(i,-5,1,-16,-8+wind,-15,-2,-15,-2,-10,5);P(base,-6,1,-15,-6+wind,-13,0,-15,-1,-10,4)}
 if(tail===7){
 let z=wind*2-(skill?power*2:0),u=Math.max(1-X,-19)
 P(i,tx+5,-4,tx-2,0,u+3,1+z,u,z-5,u,z+1,u+3,z+5,tx+3,5)
 P(f,tx+4,-3,tx-2,1,u+3,2+z,u+1,z-1,u+1,z+1,u+3,z+4,tx+3,4)
 F(s,0,u+3,z+4,tx,4);D(tx-1,2,1,y);F(s,0,u+3,z+3,tx,3);F(f,0,u+2,z+2,tx,2)
 }
 if(tail===8){
 let u=Math.max(-X+1,-17),z=wind*2
 P(i,tx+5,4,tx+1,6,u+2,2,u,-6,u+1,-16+z,u+5,-12+z,tx+2,-9,tx+4,-3)
 P(f,tx+4,3,tx,4,u+3,1,u+1,-6,u+2,-14+z,u+5,-11+z,tx+1,-8,tx+3,-3)
 P(w,u+1,-5,u+2,-14+z,u+5,-11+z,u+8,-9,u+5,-8,u+6,-6,u+3,-7)
 F(s,1,u+3,-3,u+4,0,tx,3)
 }
 if(tail===9)path(p,1,-7,0,-12,-1+wind)
 if(tail===10)P(i,-3,1,-12,-3+wind,-9,3,-14,6,-5,5)
 if(tail===12){P(i,-5,-3,-15,4+wind,-5,4);P(f,-5,-2,-12,3+wind,-5,3)}
 if(tail===13){path(s,2,-6,1,-12,-2,-14,-4+wind);B(-15,-6+wind,3,3,w)}
 if(tail===14){path(f,1,-5,3,-11,4,-14,1,-14,-6+wind);F(s,0,-13,0,-15,-3,-13,-6+wind);D(-14,-7+wind,1,i)}
 if(tail===15){path(w,2,-6,0,-10,-3,-12,-6+wind);B(-13,-8+wind,3,3,f)}
 if(tail===16){for(let j=0;j<3;j++){path(s,1,-4,1,-13+j*3,Math.min(44-Y,6+j+wind));B(-14+j*3,Math.min(43-Y,4+j+wind),3,1,a)}}
 function leg(x,far,kind,front=false){
 if(skipSide(far))return
 let phase=(t+(far?3:0)+(front?3:0))%6
 let swing=walk?[2,0,-2,-2,0,2][phase]:0
 let lift=walk?[0,0,0,1,3,1][phase]:0
 if(front&&!far&&b===2&&idle){lift=5;swing=3}
 if(front&&peak){lift=skill?6:4;swing=skill?-2:3}
 let toe=43+hop-lift,dy=toe-by
 let end=x+swing+(down?(front?3:-3):0),c=far?shade:base
 if(kind>=12){
 if(kind===13){if(!far){let u=front?6:-6;orb(u,dy-4,4,s);B(u-3,dy-4,7,2,f);B(u-1,dy-4,3,1,hi)};return}
 if(kind===14){path(c,0,x,0,x+(front?0:-2),dy-6,end,dy-2);B(end-1,dy-3,3,3,i);B(end,dy-4,1,1,w);return}
 if(kind===15){path(y,0,x,3,end,dy-2);for(let j of [-2,1,4]){path(y,0,end,dy-2,end+j,dy-1)};return}
 path(badgerLeg[k]||'3e3447',2,x,1,end,dy-3);B(end-2,dy-3,7,3,i);for(let j=0;j<3;j++)B(end+j*2,dy-2,1,2,a);return
 }
 if(kind>=8){
 let knee=front?x+1:x-2,reach=front?2:0;
 if(kind===10&&!front){orb(knee,3,5,c);path(c,1,knee,4,knee+3,dy-2)}
 else path(c,kind===9?0:2,x,1,knee,Math.max(1,dy-5),end,dy-3)
 if(kind===8){orb(end,dy-3,front?4:3,far?q:p);for(let j of [-2,0,2])B(end+j,dy-2,1,2,w)}
 if(kind===9){path(p,0,end-1,dy-2,end+2,dy-1);B(end+2,dy-2,1,1,w)}
 if(kind===10){for(let j of [-2,0,2]){F(i,1,end,dy-3,end+j,dy-1);B(end+j,dy-1,1,1,hi)}}
 if(kind===11){path(c,1,end,dy-3,end+2,dy-2);B(end,dy-4,3,1,hi);B(end+2,dy-2,2,1,w)}
 return}
 if(kind>=4){
 const col=[ink,amber,f,ink][kind-4]
 let root=kind===6?1:2
 if(kind===6){let elbow=front?2:-2
 path(far?shade:base,1,x,root,x+elbow,dy-4,end,dy-2)
 for(let j of [-2,0,2]){F(i,1,end,dy-3,end+j,dy-1);B(end+j,dy-1,1,1,far?s:mint)}
 }else{
 path(kind===5?amber:c,kind===5?0:1,x,root,x,dy-5,end,dy-2)
 if(kind===7)path(ink,1,end,dy-5,end,dy-2)
 path(col,0,end-1,dy-1,end+3,dy-1)
 if(kind===5){F(i,1,end,dy-3,end+4,dy-1);F(amber,0,end,dy-3,end+4,dy-1);B(end,dy-2,3,1,amber)}
 else B(end+1,dy-1,1,1,s)
 }
 return}
 if(kind===2){
 path(far?q:p,0,x,4,end-1,dy-4,end,dy-2)
 F(i,1,end-2,dy-1,end+3,dy-1);F(p,0,end-2,dy-1,end+3,dy-1);B(end,dy-1,1,1,q)
 }else{
 path(c,1,x,3,x+(front?0:-1),Math.max(4,dy-6),end,dy-2)
 let foot=kind===1?p:kind===3||!m?w:c
 F(i,1,end-1,dy-1,end+(kind===1?4:2),dy-1);F(far?(kind===1?q:shade):foot,0,end-1,dy-1,end+(kind===1?4:2),dy-1);B(end+1,dy-1,1,1,kind===1?q:a)
 }}
 L=3
 if(arm===10){
 const spread=atk||skill?n(0,1,5,6,3,0):walk?n(0,3,6,5,2,0):0
 for(let d of [-1,1]){
 if(skipSide(d>0))continue
 if(!up&&d===-1)X+=6;let e=Math.min(d<0?X-1:46-X,(up?14:15)+spread),k=e-4,z=-10-spread+wind-(up?0:6)
 if(!up){path(f,1,-2,-4,k*d,z+2)};let wing=(color,...u)=>P(color,...u.map((x,j)=>j%2?x:x*d))
 wing(i,3,up?-3:-7,k,z,e,z+2,e+1,z+5,e,7-spread,k+2,4-spread,k-1,8-spread,k-4,5,3,6)
 wing(s,4,-2,k,z+1,e-1,z+3,e, z+5,e-1,5-spread,k+2,2-spread,k-1,6-spread,k-4,3,3,5)
 F(f,0,5*d,-2,k*d,z+2,(e-1)*d,z+4)
 F(i,0,k*d,z+2,(k+2)*d,3-spread)
 F(f,0,k*d,z+2,(k-1)*d,5-spread)
 path(w,0,k*d,z+1,k*d,z-1,(k+1)*d,z-1);X=bx
 }}
 function euFeet(kind,front){
 let j=kind-16
 if(j===4){ // spider: four arched legs an end, outermost first, knees up and feet planted
 const LEG=f==='#694041'?'9c6a43':f
 for(let a0 of [3,1,2,0]){
 if(skipSide(a0%2))continue
 let odd=a0%2,step=walk?(odd?wind:-wind)*2:0,lift=walk?Math.max(0,(odd?-wind:wind)*2):0,reach=front&&peak&&a0<2,
 foot=(front?[44,38,31,25]:[2,8,14,20])[a0]+step,knee=(front?[43,37,32,25]:[3,8,14,19])[a0]+(step>>1),
 fy=43-lift-(reach?12-a0*4:0),ky=down?39-(a0<2?3:0):Math.min(38,(front?[-4,2,6,7]:[-7,-10,0,3])[a0]+Y-(reach?7:0))
 foot=Math.max(2,Math.min(45,foot));knee=Math.max(2,Math.min(45,knee))
 let pts=[front?(a0<2?8:b!==20?knee-X-1:a0<3?5:0):-2,front&&a0<2?-1:3,knee-X-(front?2:-2),ky-Y,knee-X,ky-Y+1,foot-X,fy-Y],w2=odd?0:1,more=pts.map((v,q)=>q%2?v:v-(front?1:-1))
 F(i,1,...pts);if(w2)F(i,1,...more);F(odd?s:LEG,0,...pts);if(w2)F(LEG,0,...more)
 B(knee-X-(front?1:0),ky-Y+1,2,2,odd?LEG:'f0c382')
 }return}
 for(let far of [1,0]){
 if(skipSide(far))continue
 let x=front?(up?(far?7:-2):(far?12:4)):(up?(far?5:-4):(far?-2:-9)),u=far?s:f,
 k0=(far?1:-1)*(front?1:-1),step=walk?n(-2,0,3,2,0,-2)*k0:0,lift=walk?Math.max(0,k0*wind*3):0
 let end=x+step+(front&&peak?5:0),z=41-Y-lift-(front&&peak?6:0)
 if(up&&front){z=4-(peak?7:action?power:0);end+=3}
 if(down){z=41-Y;end=x+(front?4:-3)}
 if(j===1)end+=front?2:-1;let paw=j===2?i:j===1?s:far?a:w
 path(u,j===0?2:1,x,1,x+(front?0:-2),Math.floor(z/2),end,z-2)
 path(paw,0,end-(j===0?2:1),z,end+2,z);if(j===5)B(x-1,3,2,2,s)
 }}
 L=1
 let two=up||arm===2||arm===6
 if(af[1]>=0)AFCAST.legs(af[1],false,afc());else if(hind>=16)euFeet(hind,false);else{leg(two?5:-3,true,hind);leg(two?-4:-8,false,hind)}
 L=2
 if(af[2]>=0)AFCAST.body(af[2],afc())
 else if(b>=16){
 if(b===20){orb(-6,0,8,s);D(-6,-1,6,f);F('ffe6a6',1,-11,-3,-6,-5,-2,-4);orb(3,0,6,f);B(-9,0,2,2,a);B(-5,2,2,2,a);if(own.band)F(own.band,0,-12,2,-9,4,-4,4,0,2)}
 else if(b===19){orb(-2,0,9,f);orb(2,-5,7,f);D(2,-1,6,w);D(-4,2,5,f)}
 else{
 path(f,b===17||b===21?5:7,-6,0,1,-1,7,-2);F(s,1,-8,4,1,4,8,2)
 path(f,4,7,-3,9,-9)
 if(b===16||b===21){D(8,-2,4,w);B(4,-3,5,4,w)}
 if(b===17){F('e0d584',1,-6,3,4,3,9,1);for(let j=-10;j<=5;j+=4)P(s,j,-4,j+1,-9,j+4,-5)}
 if(b===18)P(s,-11,-4,-9,-9,-6,-7,-5,-11,-1,-8,3,-12,6,-5)
 }
 if(own.brindle&&b===16)for(let x of [-10,-6,-2,2])P(own.brindle,x,-6,x+2,-6,x+1,2,x,2)
 else if(m===21||m===16)for(let [x,z] of [[-8,-2],[-3,-4],[1,-2],[-5,1]])B(x,z,2,2,m===21?ink:w)
 }else if(b===13){
 path(f,4,-8,2,1,1,6,-7,9,-13);path(f,3,-7,3,9,3);F(a,1,7,-1,10,-10)
 F(adderZigzag[k]||s,1,-8,0,-5,2,-1,-1,3,1,6,-3,3,-7,8,-8,6,-12)
 }else if(b===15){
 orb(0,-1,12,s);orb(2,0,10,f);D(4,2,7,a)
 for(let j=0;j<3;j++)F(s,0,2,j*3-2,4,j*3,6,j*3-2)
 }else if(b===12||b===14){
 path(f,b===12?7:6,-5,0,1,-2,8,-2);F(s,1,-9,3,2,4,10,1)
 if(b===14){path(f,3,7,-1,9,-10);F(a,0,10,-5,11,-1,9,3)}
 }else if(b===8||b===10||b===11){
 let height=b===11?13:b===10?8:9
 P(i,-11,2,-10,-5,-6,-height,2,-height,9,-6,13,0,11,5,4,7,-6,7,-11,4)
 P(base,-10,2,-9,-5,-5,1-height,2,1-height,8,-5,12,0,10,4,4,6,-6,6,-10,4)
 P(shade,-10,1,-3,3,11,1,9,5,1,6,-6,6)
 if(b===11){
 let [light,mid,dark]=shells[k]||['96ae79','496557','2b3940']
 orb(-2,-4,12,dark);D(-2,-5,10,mid)
 for(let x of [-12,-5,2]){P(i,x,-5,x+3,-9,x+7,-7,x+7,0,x,1);P(mid,x+1,-5,x+3,-8,x+6,-6,x+6,-1,x+1,0);B(x+2,-5,3,1,light)}
 F(i,2,-14,1,-9,3,2,3,9,0);F(hi,1,-14,1,-9,3,2,3,9,0)
 P(i,-10,5,6,5,3,9,-6,9);B(-7,5,11,3,light);B(-1,5,1,3,dark)
 }
 }else if(b===9){
 orb(0,0,9,base);P(shade,-7,3,0,6,7,1,4,8,-2,9,-6,7)
 }else if(b===4){
 orb(0,0,11,base);orb(1,-5,10,base);D(0,0,9,base)
 P(shade,-9,-2,-7,4,1,8,8,4,5,8,0,10,-7,7)
 P(w,-3,2,2,-9,8,-6,9,3,5,7,1,7)
 }else if(b===5){
 let neck=down?-5:-20+(idle&&t===3?1:0)
 path(base,2,2,1,6,-6,6,neck)
 P(i,-13,-4,-5,-6,7,-5,12,-3,13,3,10,8,0,10,-9,7)
 P(base,-12,-3,-5,-5,7,-4,11,-2,12,3,9,7,0,9,-8,6)
 P(shade,-9,3,1,7,10,5,8,7,0,9,-8,6)
 }else if(b===6){
 P(i,-12,2,-10,-4,2,-6,9,-10,14,-7,13,1,6,5,-6,5)
 P(base,-11,2,-9,-3,3,-5,9,-9,13,-6,12,1,6,4,-6,4)
 P(shade,-10,1,1,2,12,-1,6,4,-6,4)
 P(amber,-5,3,9,0,8,2,6,4,-4,4)
 }else if(!up){
 P(i,-11,0,-8,-5,3,-5,9,-12,14,-8,12,0,9,6,-7,6,-11,4)
 P(base,-10,0,-8,-4,4,-4,9,-11,13,-8,11,0,9,5,-7,5,-10,4)
 P(shade,-9,2,-4,4,9,3,9,5,-7,5)
 if(!m)P(f,-10,0,-8,-4,2,-4,-1,0,-5,2,-5,0,-9,2)
 if(m===2)for(let x of [-7,-3,1])P(s,x,-4,x+2,-4,x+1,1)
 P(w,5,-5,12,-7,11,0,9,4,8,1,6,3)
 }else if(!bird){
 P(i,-9,5,-5,-6,0,-14,9,-12,11,7,6,10,-5,10)
 P(base,-8,5,-4,-6,0,-13,8,-11,10,6,6,9,-5,9)
 P(shade,-8,5,-4,-5,-4,4,0,9,-5,9);P(a,0,6,3,-6,7,-6,9,5,6,8,2,8)
 if(!m)B(-3,-4,5,6,f)
 }else{
 let r=fat?13:tall?8:small?7:10
 D(0,0,r,i);D(0,0,r-1,base)
 P(shade,-r+2,1,0,r-5,r-2,0,4,r-3,0,r-1,-4,r-3)
 let neck=down?-4:-14;B(0,neck,9,-neck,i);B(1,neck,7,2-neck,base)
 if(!m)B(1,-8,6,6,f)
 if(fat)B(8,-2,3,2,'c8caeb')
 }
 if(m===12)F('c6c1be',1,-10,-3,-3,-6,5,-6)
 if(m===14)for(let [u,z] of [[-8,-2],[-4,-4],[-3,0],[0,-3],[3,-5]])B(u,z,2,2,w)
 if(m===8)P(w,3,-4,9,-5,9,3,5,5,1,2)
 if(m===9)P('d29fc1',-7,-7,7,-8,6,-3,4,-4,1,1,-1,-2,-4,0,-5,-4)
 if(m===10){for(let [xx,zz] of [[-6,-3],[-3,-6],[0,-3]]){D(xx,zz,1,s);B(xx,zz-1,1,1,hi)}}
 if(m===11)F(hi,0,-6,1,-2,2,5,1)
 if(m===4){B(-5,1,3,2,ink);B(-5,4,4,1,s)}
 if(m===5){F(shade,0,2,2,4,4,7,2);F(shade,0,-5,1,-3,3,0,1)}
 if(m===6){for(let [x,z] of [[-6,-1],[-2,1],[1,-3],[5,-1],[8,-4]]){D(x,z,1,s);B(x,z-1,2,2,y)}}
 if(m===7)P(w,2,-3,9,-7,10,0,8,5,6,2,5,4)
 if(!m&&b>=4)P(f,-8,0,-6,-3,2,-3,-2,2)
 if(!up&&b===6&&m===2)for(let x of [-7,-3,1])B(x,-3,2,3,s)
 if(up&&m===2)for(let z of [-3,1,5])B(-3,z,5,1,s)
 if(m===3&&!down){let u=up?0:4;P('46c7ac',u,-8,u+8,-8,u+8,-3,u+6,-5,u+4,-2,u+2,-5,u,-3);B(u,-3,3,2,'9658b9');B(u+5,-3,3,2,'9658b9')}
 L=3
 if(castSide===2&&[2,6,16].includes(arm)){}   // a wing is one piece, on the near side
 else if(af[3]>=0){if(AFCAST.birds.includes(af[3]))AFCAST.wing(af[3],afc());else AFCAST.legs(af[3],true,afc())}
 else if(arm>=17)euFeet(arm-1,true);else if(arm===16){
 let j=walk||skill||atk?n(0,5,11,7,-2,0):0
 for(let k=0;k<3;k++){path(s,1,0,-4+k*2,-12-k,-1+k*3-j);F(a,0,-9,-2+k*3-j,-11,-1+k*3-j)}
 path(f,2,-9,-4-j,0,-5,1,0);B(-7,-5-j,3,2,s)
 }else if(arm===10){if(!up){leg(11,true,hind,true);leg(5,false,hind,true)}}else if(arm>=9){
 let z=arm-1;leg(up?7:11,true,z,true);leg(up?-6:5,false,z,true)
 }else if(arm===6){
 let lift=skill?n(0,3,12,15,5,0):walk?n(0,2,2,0,2,2):atk?n(0,4,9,6,2,0):0
 P(i,-15,-5-lift,-9,-4-lift,-3,-6,2,-5,5,-2,4,3,0,6,-9,6-lift,-14,3-lift,-12,1-lift)
 P(base,-13,-4-lift,-8,-3-lift,-3,-5,2,-4,4,-2,3,3,0,5,-9,5-lift,-12,3-lift,-10,1-lift)
 for(let l of [0,3])F(shade,0,-10,l-lift,-5,l+1-Math.floor(lift/2),-2,l)
 }else if(arm===5){
 for(let d of [1,-1]){
 if(skipSide(d>0))continue
 let reach=action?power*2:peak?7:0,x=d===1?7:-4,z=up?(walk?wind*d:0):Math.min(9,39-Y)
 let u=Math.min(42-X,x+4+reach),r=z+(d===1?-1:2)-(action?power:0)
 path(base,1,x,-4,x-1,z,u,r);orb(u,r,2,ink)
 for(let j of [-2,0,2])F(ink,0,u+1,r,u+3,r+j)
 }}else if(arm===2){
 let flap=(walk||skill||atk)?n(0,6,17,13,1,0):0
 P(i,-14,6-flap,-11,-flap,-5,-5,0,-5,3,-1,1,4,-7,7-flap/1,-7,5-flap,-11,7-flap)
 P(s,-13,5-flap,-10,-flap,-5,-4,0,-4,2,-1,0,3,-6,5-flap,-6,3-flap,-11,5-flap)
 P(f,-10,1-flap,-4,-4,0,-4,2,-1,-1,2,-4,0,-6,2-flap,-7,-flap)
 F('c2bbe2',0,-6,-2,-4,-3,-1,-3)
 }else if(!up){leg(11,true,arm===4?2:arm>=7?arm-1:arm,true);leg(5,false,arm===4?2:arm>=7?arm-1:arm,true)}
 else for(let x of [-3,6]){
 if(skipSide(x>0))continue
 let mov=walk?(x<0?wind:-wind):action?power+1:peak?4:0,z=action?6-power*3:peak?0:6
 path(base,1,x,-5,x+mov,z-1);orb(x+mov,z,2,arm===1||arm===4?p:w)
 B(x+mov,z+1,1,1,q)}
 let extra=fall?n(0,2,5,9,12,13):0
 X=bx+(up?4:10)+(peak?1:0)+(bird&&walk?wind:0)
 Y=Math.max(14,by-(up?12:10)+(tall?-3:small?2:0)+extra+(idle?n(0,0,0,-1,0,0):peak?2:0))
 Y=Math.min(Y,34);X=Math.min(31,X)
 if(action){Y=Math.max(14,Y+(h===1?power:h===3?-power:-power*2));X=Math.max(14,X-power+1)}
 if(b===5){Y=Math.max(e===6?8:14,Y-(down?1:7));X=Math.min(31,bx+6+(peak?4:0))}
 if(b===6)Y=Math.min(34,Y+3)
 if(h===7&&action){X=Math.min(32,X+power*2);Y+=power}
 if(h===6&&action)Y=Math.min(32,Y+power*2)
 if(h===1)X=Math.min(X,31)
 Y=Math.min(Y,34)
 
 if(h===8||h===10||h===11)Y=Math.min(34,Y+2)
 if(b===9&&h===9)X-=3; if(h===8||h===11)X=Math.min(31,X)
 if(e===10)Y=Math.max(Y,14)
 if(b===12)Y=Math.min(34,Y+4)
 if(b===13){Y=Math.min(33,Y-3);X+=walk?wind:0}
 if(e>=13||h>=12)Y=Math.max(Y,15)
 if(h>=16||e>=17){X=Math.min(X,31);Y=Math.max(15,Y)}
 if(h===17)X=Math.min(28,X-1)
 if(h===20)Y=Math.min(b===20?30:32,Y+2)
 if(af[2]>=0&&!down)Y=Math.max(15,Y+(AFCAST.neck[af[2]]||0))
 L=4
 if(af[4]>=0)AFCAST.ears(af[4],afc())
 else if(e>=17){for(let d of [-1,1]){
 let x=7*d,tip=e===22?5:e===20?4:0
 if(e===17){path(s,2,x-d,-6,x+2*d,-8,x+5*d,-4+wind);D(x+4*d,-4+wind,2,s)}
 if(e===18){orb(x,-5,3,s);D(x,-6,1,f)}
 if(e===19){P(i,x-4,-4,x+d*5,-12,x+4,-2);P(p,x-2,-4,x+d*4,-10,x+2,-3)}
 if(e===20||e===22){P(i,x-4,-3,x+d*2,-12,x+4,-4);P(f,x-3,-4,x+d*2,-10,x+3,-4);P(p,x-2,-4,x+d,-8,x+2,-4);F(i,0,x+d,-9,x+3*d,-14,x+2*d,-11);B(x+d*2,-12,2,2,e===22?i:s)}
 if(e===21){orb(x,-5,2,y);B(x,-5,1,2,i)}
 }}else if(e===13){for(let d of [-1,1]){orb(7*d,-6,4,s);D(7*d,-7,2,w)}}
 else if(e===14){F(s,1,-6,-5,-2,-8,2,-6)}
 else if(e===15){for(let d of [-1,1]){
 path(a,0,3*d,-6,6*d,-10,6*d,-13);path(a,0,6*d,-10,10*d,-11,11*d,-13)
 path(f,1,6*d,-5,11*d,-7);B(d*10,-7,2,1,p)}}
 else if(e===16){for(let d of [-1,1]){P(i,4*d,-5,12*d,-13,10*d,-3);P(f,6*d,-5,11*d,-11,9*d,-3)}}
 else if(e===9){orb(-7,-4,3,f);B(-9,-5,2,2,p)}
 else if(e===10){for(let d of [-1,1]){
 let u=d===1?5:-6;P(i,u-4,-2,u+d*4,-13,u+d*7,-13,u+d*6,-5,u+3,0,u-2,0)
 P(f,u-3,-3,u+d*5,-12,u+d*6,-12,u+d*5,-5,u+2,-1,u-1,-1)
 P(p,u,-3,u+d*5,-10,u+d*4,-5,u+1,-2)}}
 else if(e===11){orb(-6,-4,5,base);orb(5,-4,5,base)}
 else if(e===12){orb(-8,0,4,base);B(-11,-1,4,2,'ea5058')}
 else if(e===6){B(-3,-7,4,3,base);B(-2,-8,2,2,i);B(-5,-7,3,2,i)}
 else if(e===7){for(let x of [-6,-1,4]){P(i,x-3,-3,x,-9,x+3,-4);P(amber,x-2,-3,x,-7,x+2,-4)}}
 else if(e!==4)for(let d of [-1,1]){
 let x=d===1?5:-6,j=idle&&t===3?1:0
 if(e===5){orb(x,-6,5,ink);D(x,-6,3,w);D(x,-5,2,s)}
 else if(e===8){let u=x+d*3
 P(i,x-5,-3,u-1,-14,u+1,-14,x+5,-3);P(f,x-4,-3,u,-11,x+4,-3);P(p,x-2,-4,u,-9,x+2,-4)}
 else if(e===1){orb(x,-6,6,p);D(x,-6,4,q);D(x,-5,3,p);B(x-2,-10,3,1,w)}
 else if(e===2||e===0&&d===1){path(f,2,x-2,-5,x+1,-8+j,x+4,-7+j,x+5,-4+j);B(x+4,-5+j,3,2,s)}
 else{P(i,x-4,-3,x-2,-13+j,x,-13+j,x+5,-4);P(f,x-3,-4,x-1,-12+j,x+3,-4);P(p,x-2,-4,x-1,-9,x+1,-4)}
 }
 L=5
 if(af[5]>=0)AFCAST.head(af[5],afc())
 else if(h>=16){
 if(h===17){
 path(f,5,-5,0,2,-2,6,1);path('dcd884',2,0,5,12,6,15,4);path(f,3,1,2,13,2,15,0);B(12,-1,1,2,i);B(15,-2,1,2,i)
 for(let xx of [3,8,13]){P(i,xx-2,5,xx+2,5,xx,9);B(xx-1,5,2,2,w)}
 }else if(h===20){
 path(f,6,-4,0,4,0);F(own.band||'efc078',own.band?1:0,-8,-4,-5,-6,2,-6,7,-5)
 for(let x of [-9,9])orb(x,0,2,y)
 for(let x of [-2,3]){path(s,1,x,4,x,7);B(x,7,1,2,w)}
 }else{
 path(f,h===16?8:7,-3,0,3,-1)
 if(h===16){B(-1,-8,4,8,w);P(i,-3,7,9,7,8,12,-2,12);P(f,-2,8,8,8,7,11,-1,11);F(s,0,0,11,6,11);path(w,3,-2,5,-2,6);path(w,3,8,5,8,6);B(1,3,5,5,w);F(a,0,-4,9,-1,9);F(a,0,7,9,10,9);B(3,5,1,4,i);B(0,1,7,3,i);B(1,4,5,1,i);B(1,1,2,1,a);B(0,8,2,2,w);B(5,8,2,2,w);B(2,9,3,1,i);B(-4,5,1,1,a);B(10,5,1,1,a)}
 if(h===18){path(s,3,2,4,9,4);F(i,0,-1,8,9,8);path(p,2,11,3,12,4);B(10,3,1,2,i);B(13,3,1,2,i);path(w,0,2,8,4,7,5,4);B(2,8,2,1,w);F(s,0,-7,-7,-3,-8)}
 if(h===19){D(-1,5,3,w);D(6,4,3,w);B(-1,2,8,6,w);B(2,2,4,2,i);B(3,4,2,1,i);F(i,0,-1,6,3,5,7,6);B(2,6,4,4,i);B(3,6,2,3,w)}
 if(h===21){for(let d of [-1,1]){
 let x=1+d*7;P(i,x-d*2,1,x+d*5,1,x+d*3,5,x+d*5,6,x+d,10,x-d*3,9);P(w,x-d*2,2,x+d*3,2,x+d,5,x+d*3,6,x,9,x-d*3,8);F(s,0,x+d,4,x+d*2,7)}
 D(-1,5,3,w);D(5,5,3,w);B(-1,3,7,5,w);B(1,3,4,2,i);B(2,5,2,1,i);F(i,0,-1,7,2,6,5,7);B(-2,-7,2,2,s);B(2,-7,2,2,s)}
 }
 }else if(h===12){
 orb(0,0,10,w);P(i,1,-5,14,3,13,8,3,10,-6,7);P(w,1,-4,13,4,12,7,2,9,-6,6)
 let stripe=badgerStripe[k]||'383345';F(stripe,2,-7,-6,-5,0,2,6,8,6);F(stripe,2,5,-6,7,0,10,3);orb(12,4,2,i);B(6,7,6,1,i)
 }else if(h===13){
 P(i,-12,-4,-5,-8,5,-8,13,-2,12,6,4,8,-6,6,-12,1)
 P(f,-11,-4,-5,-7,5,-7,12,-1,11,5,4,7,-6,5,-11,1)
 F(a,1,-5,4,4,6,10,4);F(i,0,-3,3,5,4,11,2);B(10,0,1,1,i)
 if(t%3!==0){F(q,0,8,4,12,8,15,7);F(q,0,12,8,14,10)}
 }else if(h===14){
 orb(0,0,9,f);path(a,3,3,3,10,5);orb(11,4,3,i);B(10,2,2,1,s);B(3,7,6,1,i);B(-6,-6,2,2,w)
 }else if(h===15){
 orb(-4,0,10,s);orb(5,0,9,s);D(-4,0,8,a);D(5,0,7,a)
 P(i,-3,1,5,1,1,8);P(amber,-2,2,4,2,1,6)
 }else if(h===8){
 orb(-1,0,9,base);P(i,1,-4,13,1,13,6,1,9,-5,7)
 P(base,0,-4,12,1,12,5,0,8,-5,6);P(a,-5,3,7,1,12,4,6,7,-1,7)
 orb(11,3,4,p);B(11,1,2,1,w);B(12,4,1,1,q);B(8,3,1,1,q)
 B(2,6,5,1,i);B(4,7,2,2,w);F(a,0,-7,2,-12,1);F(a,0,-7,4,-11,5)
 }else if(h===9){
 P(i,-11,-3,-6,-7,5,-7,10,-3,11,4,4,9,-6,8,-11,4)
 P(f,-10,-3,-5,-6,5,-6,9,-3,10,4,4,8,-6,7,-10,3)
 P(s,-10,1,0,3,10,1,5,6,1,8,-6,7)
 D(1,5,3,i);B(0,6,3,2,p);B(-2,4,2,2,w);B(3,4,2,2,w);B(0,1,3,2,p)
 }else if(h===10){
 P(i,-12,0,-7,-6,6,-6,12,0,13,6,6,10,-7,10,-13,6)
 P(base,-11,0,-7,-5,6,-5,11,0,12,6,6,9,-7,9,-12,6)
 P(hi,-9,4,10,3,7,8,-6,8)
 F(i,0,-11,3,-6,4,6,4,11,3);B(0,1,1,1,i);B(4,1,1,1,i)
 if(action)path(p,1,3,5,Math.min(45-X,6+power*4),4)
 }else if(h===11){
 
 orb(0,0,10,base);orb(7,3,6,base);B(-6,1,16,6,base)
 P(hi,-8,3,9,3,12,5,7,8,-4,8)
 B(-9,0,5,2,'ef6646');B(8,1,1,1,i);B(10,1,1,1,i)
 {F(i,0,-2,6,3,4,11,4);B(5,5,2,2,w);B(9,4,2,2,w)}

 }else if(h===4){
 P(i,-12,1,-7,-6,6,-6,11,2,8,7,1,10,-7,8,-12,5,-10,4)
 P(base,-11,1,-6,-5,6,-5,10,2,7,6,1,9,-6,7,-10,5,-8,4)
 P(w,-10,0,-6,-4,1,-2,7,-4,9,0,2,5,-8,4)
 P(ink,-11,2,-6,-3,1,0,7,-3,10,2,6,5,1,3,-6,6)
 P(w,-4,6,1,3,6,4,7,6,1,9)
 orb(3,4,2,i);B(2,3,2,1,'937d90');B(2,7,2,1,i)
 }else if(h===5){
 orb(0,0,7,base)
 let gape=peak?4:0
 P(i,3,0,8,1,12,3,14,3,14,6,11,7,5,7+gape)
 P(amber,4,1,8,2,12,4,13,4,13,5,5,5);B(7,3,2,1,s)
 F(amber,0,5,6+gape,11,6);if(gape)F(p,0,6,8,8,7)
 }else if(h===6){
 P(i,-11,-2,-7,-5,7,-5,11,-2,12,4,6,8,-5,8,-11,5)
 P(base,-10,-2,-6,-4,7,-4,10,-2,11,4,6,7,-5,7,-10,4)
 P(mint,-9,4,0,5,10,3,6,7,-4,7)
 F(i,0,-6,3,-1,5,6,5,10,3);B(2,2,1,1,s);B(5,2,1,1,s)
 if(action){let r=power+1;orb(2,6,r,amber);B(1,6,2,1,hi)}else if(peak){D(3,6,2,i);B(2,6,3,2,p)}
 }else if(h===7){
 P(i,-12,0,-6,-6,5,-6,9,0,15,2,13,6,3,9,-6,7,-12,3,-9,3)
 P(base,-10,0,-5,-5,5,-5,8,1,14,3,12,5,3,8,-6,6,-9,4,-6,3)
 P(w,-10,1,-2,4,4,5,12,3,11,6,3,8,-5,6,-8,4,-5,4)
 orb(13,3,2,i);B(12,2,2,1,'82617c');F(i,0,2,5,4,6,9,5)
 }else if(h===3){orb(0,0,8,base);P(shade,-7,0,-3,4,5,4,3,6,0,7,-4,6);B(-3,-6,5,1,'c2bbe2')}
 else{
 P(i,-9,-2,-5,-7,4,-7,8,-2,8,5,3,9,-5,9,-10,5,-8,4,-11,3)
 P(base,-8,-2,-5,-6,4,-6,7,-2,7,5,3,8,-5,8,-8,5,-6,4,-9,3)
 if(!m)P(f,-8,-2,-5,-6,0,-6,0,1,-4,5,-8,3)
 if(m===2)for(let x of [-4,0,4])B(x,-6,2,3,s)
 }
 if(h>=4){}else if(h===2){
 P(w,-6,4,2,2,8,3,6,6,3,8,-3,7);B(2,3,3,1,q);B(3,4,1,2,i)
 F(i,0,-13,2,-7,3);F(i,0,-12,7,-6,5);F(i,0,7,4,12,2);F(i,0,7,5,12,7)
 if(!peak){B(2,6,3,2,i);B(3,7,1,1,p)}
 }else if(h===3){
 P(i,1,2,6,1,11,5,8,5,5,10);P('e3967e',3,3,6,2,9,4,6,4);B(4,3,3,1,w);B(5,6,2,2,p)
 }else if(!h){
 P(i,2,2,11,1,14,6,14,10,10,8,8,11,5,8,2,10,1,7,-2,8)
 P(w,-1,3,11,2,13,6,13,8,10,6,8,9,5,6,3,8,2,6,-1,7)
 orb(11,2,3,i);B(10,0,3,1,'987289')
 F(a,0,9,6,10,8);F(a,0,5,6,4,8);B(12,6,1,2,a)
 F(i,0,-8,6,-10,8,-6,8);B(-8,7,3,1,base)
 B(6,6,3,2,i);B(7,7,1,1,p);B(3,4,1,2,a)
 }else{
 P(i,5,-2,13,2,9,7,3,7);P(base,4,-2,12,2,8,6,2,6)
 B(6,6,4,5,i);B(7,7,2,3,w);orb(12,2,3,p);B(12,1,2,1,w);B(11,6,5,1,i);B(12,8,3,1,i);B(0,5,1,1,s);B(2,4,1,1,s)}
 if(h>=16||h===5||h===6||h===15||h===13){}else if(action&&h===2){
 P(i,-7,5,-5,8,1,11,7,9,9,5);B(0,5,6,5,'6e203e');B(1,8,4,2,p);B(0,5,1,2,w);B(5,5,1,2,w)
 }else if(action&&h===0){path(q,1,6,8,8,10,9,9)}
 else if(peak||hurt&&t===1){let mx=h===2?3:h===3?6:7;D(mx,7,3,i);B(mx-1,8,3,2,q);B(mx-2,5,2,2,w)}
 L=6
 for(let j of [1,0]){
 let x=j?5:-4,z=j?-2:-1,r=j?3:4
 if(h===3){x=j?6:-5;r=4;z=j?-1:0}
 if(h===6){x=j?7:-6;z=-4;r=4}
 if(h===4){x=j?6:-5;z=0}
 if(h===5){x=j?4:-3;z=-1;r=j?3:4}
 if(h===11){x=j?6:-3;z=j?-3:-4;r=j?4:5}
 if(h===10){x=j?6:-6;z=-4;r=4}
 if(h===15){x=j?6:-5;r=5;z=0}
 if(h===14){x=j?5:-4;z=-1;r=4}
 if(down){F(i,0,x-2,z-2,x+2,z+2);F(i,0,x-2,z+2,x+2,z-2);continue}
 if(shut){F(i,0,x-2,z,x,z+1,x+2,z);continue}
 orb(x,z,r,tall&&!j?w:y);B(x-1,z-r+1,3,1,hi)
 let look=v===1||v===5?(j?0:-2):v===3?(t<3?-2:0):v===6?-1:j?0:1
 B(x+look,z+(idle&&t===3?-1:0),2,2,i)
 B(x-1,z-2,1,1,w)
 if(v===11)F(i,0,x-r,z+(j?-3:0),x+r,z+(j?0:-3))
 if(v===14){D(x,z,2,i);B(x-1,z-1,1,1,w)}
 if(v===12)B(x,z-2,1,5,i)
 if(v===13){D(x,z,2,i);B(x-1,z-1,1,1,w)}
 if(v===20){F(i,0,x-3,z-3-(j?0:2),x+3,z-3-(j?2:0))}
 if(v===7){B(x-r+1,z-r,2*r-1,2,base);B(x-r,z-1,2*r,1,i)}
 if(v===8){B(x-1,z,3,2,y);B(x+(j?1:-2),z,2,2,i)}
 if(v===9){B(x-r+1,z-r,2*r-1,r,base);B(x-r,z,2*r+1,1,i)}
 if(v===10){B(x-r+1,z-r,2*r-1,r,base);F(i,0,x-r,z+(j?1:-2),x+r,z+(j?-2:1))}
 if(v===4){let d=j?1:-1;F(i,0,x+d*3,z-4,x-d*2,z-2);F(i,0,x+d*3,z-3,x-d*2,z-1);B(x,z,1,2,i)}
 if(v===6){B(x-r+1,z-r,2*r-1,r-1,base);B(x-r,z-1,2*r+1,1,i)}
 if(af[5]===15){D(x,z,3,base);D(x,z,1,y);B(x,z,1,1,i)}
 if(v===2){B(x-r+1,z-r,2*r-1,r,i);B(x-r+1,z-1,2*r-1,1,f)}
 }
 return data
}
if(typeof module!=='undefined')module.exports={sewerNames,newcomers,sprite,roster,clips,emotes,parts,options}

