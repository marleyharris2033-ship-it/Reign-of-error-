;(()=>{
'use strict'
try{window.AfricaLowMotion=JSON.parse(localStorage.getItem('reignStill'))===true}catch{}
const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)')
const still=()=>window.AfricaLowMotion||!!motion?.matches
// Preserve generational suffixes without changing the animal or its saved genes.
window.RosterLabel=(a,n,group=[])=>{
 function compact(v,size){
  const s=String(v.name||"")
  if(s.length<=size)return s
  const m=s.match(/ (Junior|the (\d+)(?:st|nd|rd|th))$/i)
  const tail=m?m[2]?' '+(m[2]==='2'?'II':m[2]):' Jr':'.'
  return s.slice(0,size-tail.length).trimEnd()+tail
 }
 const label=compact(a,n),same=group.filter(v=>v&&compact(v,n)===label)
 const i=same.indexOf(a)
 return same.length>1&&i>=0?compact(a,n-2)+' '+(i+1).toString(36).toUpperCase():label
}
const ink='#301832',gold='#ffb632',ice='#fff3d8',mint='#46c7ac',red='#ff665e'
function motif(g,x,y,rows,col,scale=1){
 const l=Math.round(x-rows[0].length*scale/2),t=Math.round(y-rows.length*scale/2)
 for(const d of [1,0]){
 g.fillStyle=d?ink:col
 rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='x')g.fillRect(l+i*scale-d,t+j*scale-d,scale+2*d,scale+2*d)})}
}
const marks={
 flood:['..x...x..','.x.x.x.x.','x...x...x','.........','xxxxxxxxx'],
 shrinking:['x.......x','.x.....x.','xxx...xxx','.........','...xxx...'],
 slip:['..xxx..','....x..','..xxx..','..x....','xxx....'],
 'laser-target':['...x...','.xxxxx.','.x...x.','xx.x.xx','.x...x.','.xxxxx.','...x...'],
 'fire-spread':['...x...','..xx...','.xxx.x.','xxxxxxx','xxx.xxx','.xxxxx.'],
 trap:['x.x.x.x','xxxxxxx','.......','xxxxxxx','x.x.x.x'],
 cross:['x...x','.x.x.','..x..','.x.x.','x...x'],
 valve:['.xxx.','x.x.x','xxxxx','x.x.x','.xxx.'],
 'stampede-east':['xx.....','..xx..x','....xxx','..xxxxx','.....xx']
}
const flip=rows=>rows.map(r=>[...r].reverse().join(''))
marks['stampede-west']=flip(marks['stampede-east']).reverse()
marks['stampede-south']=flip(marks['stampede-east'])
marks['stampede-north']=marks['stampede-east'].slice().reverse()
function rim(g,x,y,col){
 for(let i=0;i<14;i++)for(const sign of [-1,1]){
  g.fillStyle=ink;g.fillRect(x+sign*i*2-1,y+13-i,4,4)
  g.fillStyle=col;g.fillRect(x+sign*i*2,y+14-i,2,2)
 }
}
function warning(g,items,k,x,y,missing){
 const col=k==='flood'?'#69ffff':k==='laser-target'||k==='fire-spread'?red:k==='shrinking'?ice:gold
 x=Math.round(x);y=Math.round(y)
 if(missing)rim(g,x,y,col)
 items.push({d:1000,f(){motif(g,x,y+11,marks[k],col)}})
}
function europe(g,t,x,y,index,now,action){
 const beat=still()?0:Math.floor(now/220)%4
 if(t.spent)return
 if(t.trap||t.bramble||t.prop==='forest-grave'){
  rim(g,x,y,t.trap?red:'#e2b23a')
  if(t.trap)motif(g,x,y+10,marks.trap,ice)
 }else if(action){
  if(index>=4&&index<8&&/valve|main|leak/.test(action)){
   motif(g,x,y+9,marks.valve,gold,2)
   if(action==='leak'){g.fillStyle=mint;g.fillRect(x-14,y+2+beat,3,3);g.fillRect(x-18,y+8,8,1)}
  }else motif(g,x,y+10,['..x..','.xxx.','xx.xx','.xxx.','..x..'],index<4?gold:mint,2)
 }
}
function corners(g,x,y,r,col){
 for(let i of [-1,1])for(let j of [-1,1]){
  const a=Math.round(x+i*r),b=Math.round(y+j*r)
  for(let d of [1,0]){g.fillStyle=d?ink:col;g.fillRect(a-(i>0?5:0)-d,b-d,7+d*2,2+d*2);g.fillRect(a-d,b-(j>0?5:0)-d,2+d*2,7+d*2)}
 }
}
const landmarks=[
 ['...x...xx..x...','..xxx..xx..x...','..xxx.xxx.xxx..','xxxxxxxxxxxxxxx','xx.xx.xxx.xx.xx','xxxxxxxxxxxxxxx'],
 ['...xxxxxxxxx...','..xx.......xx..','.xx..xxxxx..xx.','xx..xx...xx..xx','x..xx.....xx..x','x..x.......x..x'],
 ['..x....x....x..','.xxx..xxx..xxx.','xxxxx..x..xxxxx','..x...xxx...x..','..x..xxxxx..x..','..x....x....x..'],
 ['..xxxxxxxxxx...','xxxxxxxxxxxxxx.','....xx..xx.....','.....xxxx......','......xx.......','......xx.......'],
 ['..xxxxxxxxxx...','.........xxxx..','.....xxxxxx....','...xxxx........','....xxxxxxxx...','..........xxxx.'],
 ['.......x.......','.x....xxx....x.','xxx..xxxxx..xxx','.x..xxxxxxx..x.','.xxxxxx.xxxxxx.','.xxxxxx.xxxxxx.']
]
function emblem(P,id){
 const a=landmarks[id];if(!a)return
 P(21,43,39,21,'#120e21');P(22,44,37,19,'#4fa04a');P(23,45,35,17,'#173d33')
 a.forEach((s,j)=>[...s].forEach((v,i)=>{if(v==='x')P(25+i*2,47+j*2,2,2,'#9bd34e')}))
}
function placement(g,x,y,bad){
 corners(g,x,y,10,bad?red:mint)
 if(bad)motif(g,x,y,marks.cross,ice,2)
}
// Margin details use the same 2:1 projection as the board. No occupied map cells.
function border(g,b,iso,items,now){
 const stage=b.i
 if(stage<0||stage>=12)return
 const beat=still()?0:Math.floor(now/210)
 const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}
 for(const side of [0,1]){
  const point=t=>side?iso(-.86,t):iso(t,-.86)
  items.push({d:stage>=8?-55:-.5,f(){
   if(stage<4){
    for(const t of [1,10,15]){
     const [x,y]=point(t),[u,v]=point(t+3)
     for(let j=0;j<=48;j++){
      const f=j/48,a=x+(u-x)*f,h=y+(v-y)*f-51+28*f*(1-f)
      R(a,h,2,2,ink)
      if(j%8===4){
       R(a-2,h+1,6,7,ink);R(a-1,h+3,4,4,[gold,mint,'#ff887a'][((j-4)/8+stage)%3]);R(a,h+3,2,2,ice)
      }
     }
    }
   }else if(stage<8){
    for(const t of [2,8,15]){
     const [x,y]=point(t)
     R(x-3,y-48,6,12,ink);R(x-9,y-41,18,13,ink);R(x-7,y-39,14,8,'#736985')
     R(x-6,y-38,12,6,'#d38435');R(x-5,y-38,10,4,(beat+t)%19===5?'#9b5345':gold);R(x-4,y-38,8,2,ice)
     for(let i of [-4,3])R(x+i,y-40,1,10,ink)
    }
   }else if(stage<11){
    for(let j=0;j<11;j++){
     const [x,y]=point((j*7+stage)%19)
     const a=(beat+j*3)%16
     if(a<9){R(x+a,y-24-j%5*6,3,3,'#476823');R(x+a,y-24-j%5*6,2,2,a<6?'#d9ea76':mint)}
    }
   }else{
    for(const t of [1,18]){
     const [x,y]=point(t)
     R(x-11,y-61,22,38,ink);R(x-9,y-59,18,34,'#6e203e')
     R(x-12,y-62,24,2,gold)
     for(let i=0;i<8;i++)R(x-9+i,y-25+i,18-2*i,1,'#6e203e')
     motif(g,x,y-43,['x...x','.x.x.','xxxxx','xx.xx','.xxx.'],gold,2)
    }
   }
  }})
 }
 for(const h of b.scenery?.stand||[])if(/-awake$/.test(h.k)){
  const [x,y]=iso(Math.max(0,h.x),Math.max(0,h.y))
  items.push({d:50,f(){motif(g,x,y+10,marks.trap,red)}})
 }
}
window.VisualPass={border,warning,europe,still,placement,corners,emblem}
})()
