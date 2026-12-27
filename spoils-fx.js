// Presentation only. Every amount and item comes from the completed battle.
window.SpoilsFX=(()=>{
 const clamp=t=>Math.max(0,Math.min(1,t))
 const ink='#301832',gold='#ffb632',cream='#fff3d8',mint='#65e3f8',violet='#deafff'
 const land=[465,620,775]
 function count(n,i,t){
  const u=clamp((t-land[i])/385)
  return Math.sign(n)*Math.floor(Math.abs(n)*(1-(1-u)**2))
 }
 const stamps=[
  ['..iii..','.ihhhi.','ihgggdi','ihghgdi','ihgggdi','.idddi.','..iii..'],
  ['..iii..','..gdg..','..ihi..','.ihhhi.','ihhhggi','ihgggdi','igghgdi','.idddi.','..iii..'],
  ['....i....','...ihi...','...ihi...','..ihhgi..','ihhhgggdi','..igggi..','...igi...','...idi...','....i....']
 ]
 const colors=[[gold,'#c56925'],[mint,'#3186bc'],[violet,'#9957c5']]
 function draw(g,t,amounts,img,elite){
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
  const glint=(x,y,r,c)=>{if(r>0){rect(x-r,y,2*r+1,1,c);rect(x,y-r,1,2*r+1,c);if(r>=4)rect(x-1,y-1,3,3,cream)}}
  g.imageSmoothingEnabled=false
  for(let j=0;j<16;j++){
   const x=(j*71+8)%320,y=(j*37+t*.028)%164
   if(x>104||y<42)rect(x+5*Math.sin(t/320+j),y,2+j%3,3,[gold,mint,violet][j%3])
  }
  for(const [j,x,y] of [[0,145,69],[1,222,54],[2,269,75],[3,190,88]])
   glint(x,y,Math.round(3+3*Math.sin(t/195+j*2)),cream)
  amounts.forEach((n,i)=>{
   if(!n)return
   const [a,b]=colors[i],pal={i:ink,h:cream,g:a,d:b}
   for(let k=0;k<4;k++){
    const u=(t-land[i]-k*74+425)/425
    if(u<0||u>=1)continue
    const x=202+([49,160,271][i]-202)*u+(k-1.5)*9
    const y=77+84*u-(78+6*k)*4*u*(1-u)
    glint(x+Math.sign(202-x)*10,y-10,2,a)
    const rows=stamps[i],s=i===0&&Math.cos(u*13+k)<0?1:2
    rows.forEach((row,r)=>{for(let c=0;c<row.length;c++)if(pal[row[c]])rect(x+(c-4)*s,y+(r-4)*2,s,2,pal[row[c]])})
   }
   const d=t-land[i]
   if(d>=0&&d<400)for(let k=-2;k<=2;k++)glint([49,160,271][i]+k*d*.06,157-22*Math.sin(d/400*Math.PI)+k*k*2,3-Math.floor(d/135),a)
  })
  if(!img||!img.naturalWidth||img.complete===false||t<1050)return
  const u=clamp((t-1050)/425),pop=1+2.6*(u-1)**3+1.6*(u-1)**2
  const x=201,y=Math.round(86-24*pop),r=Math.round(pop*45),edge=elite?gold:violet
  if(r<3)return
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6+t*.00045
   for(let k=0;k<5;k++)rect(x+(r+3*k)*Math.cos(a)-2,y+(r+3*k)*Math.sin(a)-2,5-k,5-k,j%2?cream:edge)
  }
  for(const [offset,c] of [[0,ink],[2,edge],[5,ink],[7,elite?'#613348':'#493160']]){
   const w=r-offset
   for(let i=-w;i<=w;i++){
    const h=Math.min(w,Math.floor(w*1.42)-Math.abs(i))
    rect(x-h,y+i,h*2+1,1,c)
   }
  }
  const size=Math.round(pop*74)
  if(size)g.drawImage(img,x-(size>>1),y-(size>>1),size,size)
  if(u>.6){
   const top=y+r-6
   rect(x-52,top,105,19,ink);rect(x-50,top+2,101,15,edge)
   rect(x-47,top+8,3,3,ink);rect(x+45,top+8,3,3,ink)
   g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='9px "Press Start 2P",monospace'
   g.fillText(elite?'HEIRLOOM':'GEAR DROP',x,top+10)
   for(let j=0;j<4;j++)glint(x+[-34,36,39,-38][j],y+[-28,24,-20,19][j],Math.round(3+3*Math.sin(j*2+t/104)),cream)
  }
 }
 function mount({ui,dlg,amounts,money,still,speed,score,portrait,squad}){
  const fx=ui.querySelector('.fx').getContext('2d'),pets=ui.querySelectorAll('.pet canvas')
  const stage=ui.querySelector('.stage'),img=ui.querySelector('.gear img'),elite=!!ui.querySelector('.heirloom')
  const labels=ui.querySelectorAll('.pay b'),onyx=document.createElement('canvas')
  onyx.width=onyx.height=48
  let stopped=false,settled=still,id=0,last=-100,frame=-1
  const start=performance.now()
  const cues=land.map((at,i)=>[at,amounts[i]&&['iron','heal','heal'][i],[1.55,1.2,1.55][i]])
  if(img)cues.push([1050,'swoop',1.3],[1240,elite?'challenge':'iron',1.15])
  function paint(now){
   if(stopped||!dlg.isConnected)return
   const t=settled?1700:(now-start)/speed
   if(!settled)id=requestAnimationFrame(paint)
   if(!settled&&t-last<(t<1600?30:80))return
   last=t
   while(cues.length&&t>=cues[0][0]){
    const [at,key,rate]=cues.shift()
    if(!settled&&key&&t-at<120)score.effect(key,{gain:.28,rate,fixed:true})
   }
   const f=Math.floor(t/240)%6
   if(f!==frame){
    frame=f;portrait(onyx,'Onyx',0,f)
    pets.forEach((c,i)=>portrait(c,squad[i],0,(f+i)%6))
   }
   fx.clearRect(0,0,320,160);fx.imageSmoothingEnabled=false
   fx.drawImage(onyx,7,41,104,104)
   draw(fx,t,amounts,img,elite)
   labels.forEach((b,i)=>{
    const n=count(amounts[i],i,t),s=i?'+'+n:money(n)
    if(b.textContent!==s)b.textContent=s
    b.style.transform=amounts[i]&&t>=land[i]&&t<land[i]+170?'translateY(-2px)':''
   })
  }
  function skip(){
   if(stopped||settled)return
   settled=true;cancelAnimationFrame(id);ui.querySelector('main').classList.add('still');paint()
  }
  const loaded=()=>{if(settled)paint()}
  img?.addEventListener('load',loaded)
  if(!still){
   stage.onclick=skip
   stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();skip()}}
  }
  paint(start)
  return ()=>{stopped=true;cancelAnimationFrame(id);img?.removeEventListener('load',loaded)}
 }
 return {mount,draw,count}
})()
