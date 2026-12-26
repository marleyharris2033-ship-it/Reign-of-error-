// Lays out the fight boards so each one reads as a place, and writes suburbmaps.js, sewermaps.js and africamaps.js.
//   node art-bible/boards.js            (run it last: africakits.py would put the kits' first layouts back)
// The Black Forest has its own script, forestmaps-gen.js. The wall round each kit board is kept from the file already there.
//
// x runs down to the right on screen, y down to the left; (0,0) is the back corner. The squad starts near y=13-14, enemies near y=5-8.
// v() stands things in a line along y, facing x. h() stands them in a line along x, facing y: the picture is turned to suit, so rows join up.
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..');
global.window={};for(const f of ['sewermaps.js','africamaps.js'])require(path.join(ROOT,f));
const RUNS_ALONG_X=new Set(['bench','sofa','trolley','doghouse','car','laundry','dolly','main0','barrier0','cushion']);   // drawn the other way round from everything else
const N=20;let seed=11;const rnd=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff,r4=()=>Math.floor(rnd()*4);
class Board{
 constructor(title,base){this.title=title;this.f=[...Array(N)].map(()=>Array(N).fill(base));this.p=new Map()}
 set(fl,x,y){if(x>=0&&y>=0&&x<N&&y<N)this.f[y][x]=fl;return this}
 fill(fl,x0,y0,x1,y1){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)this.set(fl,x,y);return this}
 ell(fl,cx,cy,rx,ry){for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)this.set(fl,x,y);return this}
 each(fn){for(let y=0;y<N;y++)for(let x=0;x<N;x++)fn(x,y,this.f[y][x]);return this}
 one(key,x,y,alongX){if(x<0||y<0||x>=N||y>=N)throw Error(this.title+': '+key+' off the board at '+x+','+y);const k=x+','+y;if(this.p.has(k)){console.log(this.title+': '+key+' dropped, '+this.p.get(k)[0]+' is at '+k);return this}
  this.p.set(k,alongX===undefined||alongX===RUNS_ALONG_X.has(key)?[key,x,y]:[key,x,y,1]);return this}
 put(key,...pts){for(const [x,y] of pts)this.one(key,x,y);return this}
 h(key,y,x0,x1,step=1){for(let x=x0;x<=x1;x+=step)this.one(key,x,y,true);return this}
 v(key,x,y0,y1,step=1){for(let y=y0;y<=y1;y+=step)this.one(key,x,y,false);return this}
 has(x,y){return this.p.has(x+','+y)}
 props(){return [...this.p.values()].sort((a,b)=>a[1]+a[2]-b[1]-b[2])}
}
const mirror=(pts,fx=true,fy=true)=>{const out=[];for(const [x,y] of pts)for(const a of fx?[x,19-x]:[x])for(const b of fy?[y,19-y]:[y])out.push([a,b]);return out};

/* ---------------- The Overgrown Suburbs ---------------- */
const S=[[],[],[],[]],sub=(i,title,base,litter)=>{const b=new Board(title,base);b.litter=litter;S[i].push(b);return b};
{ // a patio under the house, a lawn with a pond, a fenced vegetable patch and a shed at the bottom that nobody has mown round
 const b=sub(0,'Back garden','lawn','daisies buttercups clover-patch tennis-ball bone fallen-leaves');
 b.fill('slab',3,0,16,3).fill('slab',9,4,10,19);
 b.ell('pond',3.5,8.5,2.6,2.2).put('gnome',[6,7]).put('rockery',[1,6],[6,10]).put('reeds',[0,8],[0,9],[1,10],[1,11],[2,11],[3,11]).v('bench',7,9,9);
 b.put('bbq',[6,1]).h('bench',0,8,8).h('bench',0,11,11).put('topiary',[3,3],[16,3]).put('sunflowers',[3,0],[16,0]).put('bowl',[13,2]);
 b.fill('mud',13,6,18,11).h('fence',5,12,18).v('fence',12,6,7).v('fence',12,10,11).h('fence',12,12,18);
 b.h('pumpkins',7,14,18).fill('straw',14,9,18,9).h('sunflowers',11,14,18,2).put('compost',[18,6]);
 b.put('laundry',[2,14]).put('potting-shed',[16,15]).put('mower',[14,16]).put('crate',[15,18],[18,17]).put('stump',[13,18]);
 b.fill('reeds',0,17,5,19).fill('reeds',0,16,2,16).fill('straw',6,18,7,19).put('apple-tree',[4,16]).put('coin',[1,13]);
}
{ // allotments: six plots off a dirt path, each growing one thing, with the compost bins in the corner
 const b=sub(0,'Compost corner','dirt','carrot footprints twig pebbles fallen-leaves');
 for(const [x,y] of [[1,1],[8,1],[14,1],[1,8],[8,8],[14,8]])b.fill('mud',x,y,x+4,y+4);
 b.fill('lawn',0,14,19,19).fill('dirt',6,14,7,19).fill('dirt',12,14,13,19);
 b.put('compost',[1,1],[2,1],[3,1],[1,2],[1,3]).put('sacks',[4,1],[1,4]).put('mushroom-log',[4,4]);
 b.h('pumpkins',2,8,12,2).h('pumpkins',4,8,12,2);
 b.fill('reeds',14,1,18,1).fill('reeds',14,3,18,3).fill('reeds',14,5,18,5);
 b.h('sunflowers',8,1,5,2).h('sunflowers',10,1,5,2).h('sunflowers',12,1,5,2);
 b.fill('straw',8,8,12,8).fill('straw',8,10,12,10).fill('straw',8,12,12,12);
 b.h('hydrangea',8,14,18,2).h('roses',10,14,18,2).h('hydrangea',12,14,18,2);
 b.put('potting-shed',[1,15],[17,15]).put('mower',[4,16]).put('birdbath',[15,16]).put('gnome',[9,16]).put('crate',[3,18],[4,18],[16,18]).h('bench',14,9,10).put('bbq',[10,18]).put('coin',[19,19]);
 b.h('fence',19,0,5).h('fence',19,14,18);
}
{ // a park pond: water in the middle with a plank bridge over it, a path all the way round and benches looking at it
 const b=sub(0,'The duck pond','lawn','daisies feathers rubber-duck violets clover-patch');
 b.ell('dirt',9.5,9.5,8.7,6.6).ell('lawn',9.5,9.5,7.2,5.1).ell('pond',9.5,9.5,6,3.8).fill('plank',9,4,10,15).fill('dirt',9,0,10,3).fill('dirt',9,16,10,19);
 b.each((x,y,f)=>{if(f==='lawn'&&(x*7+y*3)%5<3&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,c])=>b.f[y+c]&&b.f[y+c][x+a]==='pond'))b.set('reeds',x,y)});
 b.h('bench',1,4,6,2).h('bench',1,13,15,2).v('bench',0,8,12,2);
 b.put('apple-tree',[1,1],[18,1],[1,18],[18,18]).put('old-oak',[2,16],[17,3]).h('roses',0,6,8).h('roses',0,11,13).put('birdbath',[17,17]).put('sunflowers',[8,17],[11,17]).put('postbox',[11,19]).put('fountain',[3,3]).put('laundry',[14,17]);
 b.put('bin',[8,19]).put('bbq',[5,17]).put('crate',[4,18],[6,18]).fill('straw',3,17,3,19).put('coin',[13,18]);
}
{ // a lane between back yards: fences down both sides, a gate for each yard, bins out along the fence
 const b=sub(1,'Bin alley','brick','paper can bottle torn-flyer fishbones');
 b.fill('asphalt',7,0,12,19);
 for(const y of [6,12]){b.h('fence',y,0,5).h('fence',y,14,19)}
 for(const x of [6,13])for(let y=0;y<N;y++)if(![2,3,8,9,14,15].includes(y))b.v('fence',x,y,y);
 b.v('bin',7,0,1).v('bin',7,5,6).v('bin',12,10,12).v('bin',7,17,18).put('rubbish',[12,0],[12,1],[7,11],[12,18]).put('trolley',[12,5]);
 b.put('laundry',[1,2]).put('doghouse',[4,0]).fill('lawn',14,0,19,5).fill('reeds',16,0,19,2).fill('reeds',18,3,19,4).put('stump',[15,4]);
 b.h('sofa',7,1,1).v('sofa',0,9,9).put('bbq',[3,9]).put('crate',[1,11],[0,11]).fill('lawn',14,7,19,11).put('sunflowers',[19,7],[17,7]).put('gnome',[18,10]).put('crate',[19,11]).fill('straw',15,11,17,11);
 b.fill('lawn',0,13,5,19).ell('pond',2,16.5,1.6,1.6).put('birdbath',[4,18]).put('tyres',[17,18],[18,18],[18,17]).put('toolbox',[16,17]).put('mower',[15,18]).put('crate',[19,13]).put('coin',[0,19],[17,1]);
}
{ // waste ground: a gravel track, somebody's van-load tipped down each side of it, and weeds taking the rest
 const b=sub(1,'Fly tipping','clover','bricks can bottle socks paper');
 for(let y=0;y<N;y++){const c=9.5+2.2*Math.sin(y/3.2);b.fill('gravel',Math.round(c-2.5),y,Math.round(c+2.5),y)}
 b.ell('gravel',4,6,3.4,3.6).ell('gravel',15.5,11,3.3,3.6);
 b.put('tyres',[2,4],[3,4],[2,5]).put('rubbish',[4,4],[3,5],[5,4]).put('sacks',[4,5],[2,6]).put('sofa',[3,6]).put('trolley',[5,5]).put('toolbox',[2,7]).put('crate',[1,5],[1,6]);
 b.put('car',[15,10]).put('tyres',[17,12],[17,13]).put('rubbish',[16,12],[16,9],[17,9]).put('sofa',[18,11]).put('sacks',[15,13],[18,12]).put('crate',[16,13],[18,9]).put('bin',[18,10]);
 b.fill('reeds',0,10,2,14).fill('reeds',14,1,18,4).fill('straw',0,8,2,9).fill('straw',12,4,13,6).fill('reeds',15,17,19,19);
 b.put('roadblock',[8,18],[9,18]).put('cone',[6,18],[11,18]).put('bbq',[5,16]).h('sofa',15,3,3).v('sofa',2,16,16).put('trolley',[17,16]).put('old-oak',[0,1],[19,0]).put('hydrant',[13,17]).put('coin',[1,3],[19,16]);
}
{ // a yard behind the shops: the dock along the back with pallets in rows, marked bays with vans in, the trolley park
 const b=sub(1,'Loading bay','asphalt','oil paper road-crack bottle');
 b.fill('slab',0,0,19,3).stripes=[[6,5,11],[10,5,11],[14,5,11]];
 b.h('crate',1,2,4).h('crate',2,2,4).h('crate',1,7,9).h('crate',1,12,14).h('crate',2,12,13).h('dolly',2,6,6).h('dolly',2,10,10).put('sacks',[16,1],[17,1],[17,2]);
 b.h('bin',0,16,19).h('bin',0,0,1);
 b.v('car',8,5,5).v('car',16,5,5).put('cone',[6,12],[10,12],[14,12],[2,12]);
 b.v('trolley',1,6,9).v('trolley',2,6,9).put('tyres',[18,9],[18,10]).put('toolbox',[17,10]);
 b.fill('meadow',0,16,4,19).fill('reeds',0,17,3,19).fill('meadow',15,16,19,19).fill('reeds',16,17,19,19).fill('straw',15,16,18,16);
 b.put('roadblock',[8,18],[11,18]).put('cone',[7,18],[12,18]).put('rubbish',[4,14],[3,15]).put('sofa',[17,14]).put('bbq',[15,14]).put('hydrant',[19,5]).put('coin',[0,14]);
}
{ // a road in from the front, a turning circle, a pavement round it and a front garden for each house
 const b=sub(2,'Cul-de-sac','lawn','daisies paw-prints clover-patch tennis-ball');
 b.fill('slab',6,8,13,19).ell('slab',9.5,8.5,6.4,5.4).ell('asphalt',9.5,8.5,5.2,4.2).fill('asphalt',7,11,12,19).stripes=[[9,13,19]];
 b.fill('slab',9,0,10,3).fill('slab',0,8,3,9).fill('slab',16,8,19,9);
 b.h('hedge',2,0,2).h('roses',0,1,2).put('gnome',[5,1]).h('hedge',2,12,13).h('hedge',2,17,19).h('roses',0,17,18).put('doghouse',[14,1]);
 b.v('fence',4,0,1).v('fence',15,0,1);
 b.v('hedge',2,4,6).put('sunflowers',[0,4],[0,6]).v('hedge',2,11,13).put('birdbath',[0,12]).v('hedge',17,4,6).put('mower',[18,5]).v('hedge',17,11,13).fill('reeds',18,11,19,13);
 b.h('fence',15,0,4).h('fence',15,15,18).ell('pond',2,18,1.9,1.2).fill('reeds',15,17,19,19).fill('straw',14,17,14,19).fill('straw',5,16,5,19);
 b.put('car',[0,8]).v('car',9,6,6).put('bin',[3,10],[16,10],[8,2]).put('postbox',[6,14]).put('phone-box',[13,15]).put('hydrant',[13,18]).put('bbq',[1,10]).put('crate',[18,16],[4,17]).put('coin',[0,16]);
}
{ // two roads and a ring road, flower beds and a statue on the island, a hedged corner garden at each house
 const b=sub(2,'Roundabout','lawn','daisies fallen-leaves clover-patch paw-prints');
 b.fill('asphalt',7,0,12,19).fill('asphalt',0,7,19,12).ell('asphalt',9.5,9.5,7.2,7.2).ell('lawn',9.5,9.5,3,3).stripes=[[9,0,1],[9,18,19]];
 b.put('statue',[9,9]).put('roses',[8,7],[11,7],[8,12],[11,12]).put('hydrangea',[7,8],[7,11],[12,8],[12,11]);
 for(const [x,y] of [[1,1],[18,1],[1,18],[18,18]])b.put(x===1&&y===1?'apple-tree':x===18&&y===18?'autumn-tree':'old-oak',[x,y]);
 b.h('hedge',4,0,2).v('hedge',4,0,1).h('hedge',4,17,19).v('hedge',15,0,1).h('hedge',15,0,2).v('hedge',4,17,18).h('hedge',15,17,19).v('hedge',15,17,17);
 b.fill('reeds',16,2,18,3).fill('reeds',2,16,3,17).fill('straw',16,16,17,17).fill('straw',2,2,3,3);
 b.v('car',11,2,2).put('car',[1,11]).put('roadblock',[17,8],[17,9],[17,10]).put('cone',[16,7],[16,11]).put('postbox',[5,1]).put('phone-box',[14,18]).put('hydrant',[5,18]).put('bin',[14,1]).put('bench',[5,3]).put('bbq',[18,16]).put('crate',[17,18],[0,2]).put('coin',[0,19]);
}
{ // the road is shut: roadblocks at each end, one long table down the middle with benches, lights over it, the barbecues on the pavement
 const b=sub(2,'Street party','lawn','paper pizza daisies can');
 b.fill('slab',4,0,15,19).fill('asphalt',6,0,13,19);
 b.h('roadblock',0,6,8).h('roadblock',0,11,13).h('roadblock',19,6,7).h('roadblock',19,12,13);
 b.v('crate',9,3,5).v('crate',9,8,10).v('supper',10,3,5).v('supper',10,8,10).v('bench',8,3,5).v('bench',8,8,10).v('crate',9,15,16).v('supper',10,15,16);
 b.v('party-lights',5,1,17,4).v('party-lights',14,1,17,4);
 b.v('bbq',4,3,5).v('sofa',4,8,10).v('bin',15,3,4).put('trolley',[15,8]).put('cushion',[14,11],[14,12]).put('phone-box',[15,14]).put('hydrant',[4,14]);
 b.h('hedge',6,0,2).h('hedge',13,0,2).h('hedge',6,17,19).h('hedge',13,17,19).h('window-box',0,0,2).put('apple-tree',[1,3],[18,16]).put('gnome',[1,8]).fill('reeds',0,15,2,19).fill('reeds',17,0,19,3).fill('straw',17,8,19,9).put('doghouse',[1,10]).put('sunflowers',[18,11],[1,12]).put('coin',[0,11],[19,18]);
}
{ // his own glasshouse: a blue aisle to the sofa he calls a throne, a lily pool each side, potted trees in pairs
 const b=sub(3,"The Landlord's conservatory",'terrace','violets fallen-leaves');
 b.fill('blueTile',8,0,11,19).fill('blueTile',0,9,19,10);
 b.h('sofa',0,9,10).put('scratching-post',[7,0],[12,0]).put('cushion',[8,0],[11,0]).put('supper',[7,2]).put('climbing-post',[12,2]);
 b.put('topiary',...mirror([[7,4],[7,8]])).put('lemon-tree',...mirror([[7,6]],true,false)).put('cactus',[7,13],[12,13]);
 b.fill('pond',2,4,4,7).fill('pond',15,4,17,7).fill('pond',2,12,4,15).fill('pond',15,12,17,15);
 b.fill('reeds',1,4,1,7).fill('reeds',18,4,18,7).fill('reeds',1,12,1,15).fill('reeds',18,12,18,15);
 b.h('fern',2,1,5,2).h('fern',2,14,18,2).h('hydrangea',0,1,5).h('hydrangea',0,14,18).h('fence',17,1,5).h('fence',17,14,18).put('fountain',[2,9],[17,10]).put('crate',[1,18],[2,18],[17,18],[18,18]).put('bbq',[13,3]);
}
{ // growing benches in long rows with an aisle between them, one steamy corner gone wild
 const b=sub(3,'Orchid house','terrace','violets feathers');
 const row=(x,y0,y1,...ks)=>{for(let y=y0;y<=y1;y++){b.set('mud',x,y);b.v(ks[(y-y0)%ks.length],x,y,y)}};
 row(2,1,6,'hydrangea');row(6,1,6,'fern','fern','cactus');row(13,1,6,'roses');row(17,1,6,'sunflowers','lemon-tree');
 row(2,9,12,'fern');row(17,9,12,'hydrangea');
 b.ell('pond',9.5,8.5,1.8,1.8).put('fountain',[9,5]).fill('straw',4,2,4,5).fill('straw',15,2,15,5);
 b.fill('clover',0,15,6,19).fill('reeds',0,15,3,19).fill('reeds',4,17,5,19).fill('clover',14,15,19,19).fill('reeds',16,16,19,19).ell('pond',14.5,17.5,1,1);
 b.v('fence',7,16,18).v('fence',12,16,18).put('statue',[8,0],[11,0]).put('birdbath',[9,17]).put('mower',[12,14]).put('scratching-post',[7,14]).put('crate',[0,7],[0,8],[19,7]).put('bbq',[15,13]).h('topiary',0,4,5).h('topiary',0,14,15).put('laundry',[3,14]);
}
{ // a formal terrace: four beds round a fountain, a statue on every corner, and steps down to the lawn
 const b=sub(3,'Royal terrace','blueTile','violets daisies');
 b.fill('clover',0,15,19,19).fill('blueTile',8,15,11,19);
 for(const x of [3,12])for(const y of [2,9]){b.fill('clover',x,y,x+4,y+3).h('roses',y,x+1,x+3).h('roses',y+3,x+1,x+3).put('lemon-tree',[x,y],[x+4,y],[x,y+3],[x+4,y+3])}
 b.put('fountain',[9,7]).put('statue',[1,1],[18,1],[1,13],[18,13]).v('hedge',0,3,11).h('hedge',0,3,7).h('hedge',0,12,16).h('sofa',0,9,10);
 b.fill('pond',1,6,2,8).fill('pond',17,6,18,8).h('fence',15,0,6).h('fence',15,13,19).fill('reeds',0,17,4,19).fill('reeds',15,17,19,19).fill('straw',5,18,6,19).fill('straw',13,18,14,19);
 b.put('mower',[14,16]).put('laundry',[4,16]).put('bbq',[17,10]).put('crate',[19,3],[19,4],[19,10]).put('cushion',[8,2],[11,2]).put('bowl',[10,12]);
}

/* ---------------- The Filthy Underground ---------------- */
const K={};
{ // where two mains cross: the pump station at the back, stores, the night shift's camp, and the corner that leaks
 const b=K.crossflow=new Board('Crossflow','brick');
 b.fill('sewage',8,0,10,19).fill('sewage',0,8,19,10).fill('slab',6,0,7,19).fill('slab',11,0,12,19).fill('slab',0,6,19,7).fill('slab',0,11,19,12).fill('sewage',8,0,10,19).fill('sewage',0,8,19,10);
 for(const y of [4,5,14,15])b.fill('bridge',8,y,10,y);for(const x of [4,5,14,15])b.fill('bridge',x,8,x,10);
 b.put('column',[6,6],[12,6],[6,12],[12,12]);
 b.h('main0',0,1,4).v('main1',0,1,4).put('valve',[0,0],[5,0],[0,5]).put('lamp',[2,2]);
 b.h('crate',0,15,18).h('crate',1,16,18).v('drum',19,0,3).put('lamp',[14,2]).v('barrier1',14,4,5);
 b.put('loo',[0,14]).h('bags',19,0,2).put('crate',[2,15],[3,15]).put('lamp',[4,16]).put('bags',[0,17]).h('barrier0',13,1,3);
 b.put('leak',[16,16],[17,15]).fill('muck',15,15,18,17).put('cone',[14,14],[19,14],[14,18],[19,19]).put('lamp',[13,17]).put('drum',[17,19],[16,19]);
}
{ // two outfalls in the back wall run down either side of a causeway and meet at the grating
 const b=K.outfall=new Board('The Outfall','brick');
 b.fill('slab',6,0,13,19).fill('slab',2,0,3,19).fill('slab',16,0,17,19).fill('sewage',4,0,5,17).fill('sewage',14,0,15,17).fill('sewage',4,15,15,17);
 for(const y of [4,5,10,11]){b.fill('grate',4,y,5,y);b.fill('grate',14,y,15,y)}b.fill('grate',9,15,10,17);
 b.v('column',7,2,14,4).v('column',12,2,14,4).v('lamp',8,0,12,6).v('lamp',11,3,9,6);
 b.v('main1',0,2,5).put('valve',[0,1],[0,6]).v('main1',0,9,12).put('valve',[0,8]).put('loo',[1,14]).put('bags',[0,15],[0,16],[1,16]);
 b.v('drum',19,0,2).v('leak',19,5,6).v('crate',19,9,11).v('crate',18,9,10).h('bags',0,17,18).put('cone',[18,14],[18,17],[16,18]);
 b.h('barrier0',19,5,7).h('barrier0',19,12,14).put('lamp',[4,18],[15,19]);
}
{ // one big settling tank with catwalks over it, fed from the wall, and the pumps that never worked lined up beside it
 const b=K.sump=new Board('The Sump','brick');
 b.fill('slab',3,4,16,12).fill('sewage',5,0,5,5).fill('sewage',5,5,14,11).fill('bridge',9,5,10,11).fill('bridge',5,8,14,8).fill('bridge',5,2,5,3).fill('slab',9,0,10,4).fill('slab',9,12,10,19);
 b.put('column',[4,4],[15,4],[4,12],[15,12]).v('barrier1',3,6,7).v('barrier1',3,9,10).v('barrier1',16,6,7).v('barrier1',16,9,10);
 b.h('main0',0,12,17).put('valve',[11,0],[18,0]).h('main0',2,13,16).put('valve',[12,2]).put('lamp',[18,2]);
 b.v('main1',0,1,4).put('valve',[0,5]).put('lamp',[2,1]).v('drum',0,8,11).put('leak',[1,9],[1,10]);
 b.put('loo',[19,8]).v('bags',19,10,12).put('lamp',[18,12]).h('crate',17,2,4).h('crate',18,2,3).put('lamp',[5,15]).put('cone',[7,14],[12,14]).h('barrier0',16,14,17).put('bags',[16,18],[17,18]);
}

/* ---------------- The Scorched Savannah ---------------- */
const A=[];const af=(n,title,base)=>A[n]=new Board(title,base);
{ // one trail winding through grass over everybody's head: a termite town, a shady grove, a graveyard and a burnt corner off it
 const b=af(0,'The Long Grass','grass');
 for(let y=0;y<N;y++){const c=Math.round(9+3*Math.sin((y+1)/3.4));b.fill('path',c,y,c+1,y)}
 b.ell('earth',4,5,3.6,3.2).fill('path',6,5,11,6).ell('earth',15.5,12.5,3.4,3.2).fill('path',9,12,13,13).ell('path',3.5,15,2.9,2.4).fill('path',5,15,9,15).fill('burnt',15,0,19,4).fill('burnt',14,0,14,2).fill('burnt',17,5,19,5);
 b.put('termite-mound',[2,3],[4,3],[6,4],[1,5],[3,6],[5,7]).put('rocks',[1,7]);
 b.put('acacia',[13,10],[16,9],[18,11],[18,14],[15,15],[12,15]).put('dung',[15,12]);
 b.put('bones',[2,14],[4,14],[3,16],[5,16],[1,15]).put('rocks',[1,17],[2,18],[5,18],[0,13]);
 b.put('rocks',[19,0],[18,0],[19,1],[16,2]).put('bones',[17,3]);
 b.put('acacia',[0,0],[7,1],[0,10],[19,18],[9,18]).put('rocks',[0,1],[1,0]).put('snake',[7,10]);
}
{ // the last of the water in the middle of cracked mud, every trail in the area ending at it
 const b=af(1,'The Last Puddle','grass'),old=window.AFRICAMAPS[1];b.rings=old.rings;
 old.cells.forEach((c,i)=>b.set(c[1].replace(/\d.*/,''),i%N,Math.floor(i/N)));
 b.fill('path',9,0,10,4).fill('path',9,15,10,19).fill('path',0,9,3,10).fill('path',17,9,19,10).fill('path',2,2,3,2).fill('path',3,3,4,3).fill('path',4,4,5,4);
 b.put('bones',[4,8],[4,11],[7,4],[12,4],[15,7],[15,11],[8,14],[12,14]);
 b.put('rocks',[5,5],[6,4],[5,4],[4,5],[4,6]).put('rocks',[15,14],[14,14],[14,15]);
 b.put('acacia',[1,4],[0,2],[3,0],[5,1],[1,6]).put('acacia',[18,13],[17,16],[19,16],[15,18],[18,18]);
 b.put('termite-mound',[16,2],[18,2],[17,4],[19,4]).put('termite-mound',[1,15],[3,16],[2,18]);
 b.put('puddle-dry',[4,13],[15,5]).put('dung',[10,17]).put('snake',[14,12]);
}
{ // the convoy stopped in the road and never went again: jeeps nose to tail, the camp beside them, luggage everywhere it fell
 const b=af(2,'The Broken-Down Safari','grass');
 b.fill('earth',10,0,15,19).fill('path',11,0,14,19).ell('earth',4.5,8.5,4.6,5.2).fill('earth',8,8,10,9).ell('path',4.5,8.5,2.4,2.8);
 b.v('jeep',12,2,2).v('jeep',12,6,6).v('jeep',12,10,10).v('jeep',13,17,17);
 b.put('luggage',[13,4],[14,5],[11,8],[10,11],[14,12],[15,8]).put('dung',[13,14]);
 b.h('tent',4,3,7,2).v('tent',1,6,10,2).h('junk-wall',2,2,7).v('junk-wall',0,4,12);
 b.put('barrel',[4,8],[5,9],[7,12],[2,12]).put('stool',[3,8],[5,7],[4,10],[6,9]);
 b.put('acacia',[0,0],[8,1],[1,17],[6,18],[18,1],[19,6],[17,18]).put('termite-mound',[17,9],[18,11],[17,12],[19,13]).put('rocks',[17,4],[18,4],[18,5]).put('bones',[16,15],[17,16],[8,16]).put('snake',[9,13]);
}
{ // the pub: one long bar round the back corner with stools along it, pool tables, kegs, barrel tables by the door and an empty dance floor
 const b=af(3,"Brenda's Watering Hole",'earth');
 b.fill('path',1,1,18,18).fill('floorboards',2,2,17,17).fill('path',9,18,10,19).fill('path',18,9,19,10);
 b.h('bar',2,4,8).v('bar',2,4,9).put('flaming-drink',[3,3],[9,2],[2,10]).put('barrel',[3,2],[2,3],[2,2]).h('stool',3,4,8,2).v('stool',3,4,8,2);
 b.h('barrel',2,14,17).h('barrel',3,15,17).put('barrel',[17,4]);
 b.v('pool-table',14,7,7).v('pool-table',14,11,11).put('stool',[12,7],[16,7],[16,11],[14,9],[12,11]);
 for(const [x,y] of [[5,12],[4,16],[10,13],[15,15]])b.put('barrel',[x,y]).put('stool',[x-1,y],[x+1,y],[x,y-1]);
 b.h('junk-wall',18,1,7).h('junk-wall',18,12,17).v('junk-wall',18,1,7).v('junk-wall',18,12,17);
 b.put('acacia',[0,0],[19,0],[0,19],[19,19]).put('barrel',[11,19],[0,18]);
}

/* ---------------- The Crooked Nile ---------------- */
/* the river comes up over the ground nearest the water first, then the next strip, then the next; stone (dry) and whatever stands on it stays out of it */
const waterish=f=>f==='shallow'||f==='deep'||f==='bridge';
function floods(b,dry=()=>false){const D=[...Array(N)].map(()=>Array(N).fill(99)),q=[];b.each((x,y,f)=>{if(waterish(f)){D[y][x]=0;q.push([x,y])}});
 while(q.length){const [x,y]=q.shift();for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=x+a,v=y+c;if(u<0||v<0||u>=N||v>=N||D[v][u]<=D[y][x]+1)continue;D[v][u]=D[y][x]+1;q.push([u,v])}}
 b.floods=[1,2,3].map(d=>{const out=[];b.each((x,y,f)=>{if(D[y][x]===d&&!dry(x,y,f))out.push([x,y])});return out})}
{ // the river bends through the reeds, two rope bridges over it, crocodile-shaped logs on the mud and one old shrine going under
 const b=af(4,'The Papyrus Swamp','mud');
 const mid=x=>9-2.6*Math.sin((x+1)/20*Math.PI*2);
 b.each((x,y)=>{const d=Math.abs(y-mid(x));b.set(d<=1.3?'deep':d<=2.4?'shallow':d<=4.3?'papyrus':'mud',x,y)});
 b.ell('shallow',17.5,2,2.6,1.6).ell('shallow',2,17.5,2.6,1.8).ell('deep',18,2,1.2,.7).ell('deep',1.6,17.6,1.2,.9);
 for(const x of [4,14])for(let y=0;y<N;y++)if(waterish(b.f[y][x])&&Math.abs(y-mid(x))<=2.4){b.set('bridge',x,y);b.v('rope-bridge',x,y,y)}
 b.each((x,y,f)=>{if(f==='papyrus'&&![3,4,5,13,14,15,9,10].includes(x)&&(x*5+y*11)%7<4)b.put('reeds',[x,y]);else if(f==='shallow'&&(x*3+y*7)%8===0)b.put('reeds',[x,y]);else if(f==='deep'&&(x*3+y*5)%7===0||f==='shallow'&&(x+y*3)%9===4)b.put('lilies',[x,y])});
 b.put('log',[7,1],[11,16],[18,17]).put('broken-pillar',[9,1],[11,1],[9,3],[11,3]).put('burial-jar',[10,1],[12,18]);
 b.each((x,y,f)=>{if(f==='mud'&&rnd()<.12)b.set('puddle',x,y)});floods(b,(x,y)=>y===2&&x>8&&x<12);
}
{ // a processional way between pillars, up to the arch, with a sacred pool either side and the jars laid out in the chapels
 const b=af(5,'The Drowned Temple','temple');
 for(const x of [2,13]){b.fill('shallow',x,5,x+4,14).fill('deep',x+1,7,x+3,12)}
 b.fill('shallow',7,9,12,10).fill('temple',9,0,10,19).fill('shallow',0,17,3,19).fill('shallow',16,17,19,19).fill('deep',0,19,1,19).fill('deep',18,19,19,19);
 b.h('arch',0,9,9).put('temple-steps',[7,1],[12,1]).put('church-bell',[13,2]);
 b.v('broken-pillar',8,3,15,3).v('broken-pillar',11,3,15,3).put('broken-pillar',[1,4],[18,4],[1,15],[18,15]);
 b.h('burial-jar',0,2,5).h('burial-jar',0,14,17).put('ruin-rubble',[0,1],[0,2],[1,2],[19,1],[19,2],[18,2],[6,18],[13,18],[2,13],[17,6]);
 b.put('lilies',[2,6],[4,8],[6,10],[3,12],[5,14],[13,5],[15,7],[17,9],[16,12],[14,14],[2,18],[17,18],[7,9],[12,10]);floods(b,(x,y)=>x===9||x===10);
}
{ // the road comes down to a stone quay each side, the raft waits between two jetties, and the queue has been there a while
 const b=af(6,'The Ferry Crossing','mud');
 b.fill('papyrus',0,5,19,6).fill('papyrus',0,13,19,14).fill('shallow',0,7,19,12).fill('deep',0,8,19,11).fill('temple',8,4,11,6).fill('temple',8,13,11,15).fill('temple',9,0,10,3).fill('temple',9,16,10,19);
 for(const x of [3,16])for(let y=7;y<=12;y++){b.set('bridge',x,y);b.v('rope-bridge',x,y,y)}
 for(const x of [9,10])b.v('jetty',x,7,7).v('jetty',x,12,12);b.v('raft',9,9,9).v('raft',10,10,10);
 b.each((x,y,f)=>{if(f==='papyrus'&&![2,3,4,15,16,17].includes(x)&&(x*3+y*5)%6<4)b.put('reeds',[x,y]);else if((f==='deep'||f==='shallow')&&!b.has(x,y)&&(x*5+y*3)%13===0)b.put('lilies',[x,y])});
 b.put('broken-pillar',[8,4],[11,4],[8,15],[11,15]).put('church-bell',[12,3]).put('donation-box',[8,2]).put('church-bell',[7,16]).h('burial-jar',1,12,15).h('burial-jar',18,4,7).put('log',[2,2],[17,17],[5,2]).put('ruin-rubble',[13,16],[14,17],[6,3]);
 b.fill('papyrus',0,0,1,3).fill('papyrus',18,0,19,3).fill('papyrus',0,16,1,19).fill('papyrus',18,16,19,19).put('reeds',[0,0],[0,1],[1,0],[0,3],[19,0],[19,2],[18,0],[0,19],[0,17],[1,19],[19,19],[18,19],[19,17]);
 floods(b,(x,y,f)=>f==='temple');
}
{ // rows of pews either side of the aisle, the pulpit and the baptism pool at the front of them, the collection by the door
 const b=af(7,'The Church of the Open Jaw','temple'),old=window.AFRICAMAPS[7];b.floods=old.floods;
 old.cells.forEach((c,i)=>b.set(c[1].replace(/\d.*/,''),i%N,Math.floor(i/N)));
 b.h('arch',0,9,9).put('baptism-pool',[10,2]).put('pulpit',[7,3]).put('church-bell',[5,1],[14,1]).put('temple-steps',[7,1],[12,1]).put('donation-box',[7,18],[12,18]);
 for(const y of [6,8,10,12])b.h('pew',y,5,7).h('pew',y,12,14);
 b.put('broken-pillar',[4,4],[15,4],[4,16],[15,16]).put('burial-jar',[5,18],[14,18]);
 b.each((x,y,f)=>{if(waterish(f)&&(x*3+y*5)%7===0)b.put('lilies',[x,y])});b.put('ruin-rubble',[4,2],[15,2],[4,18],[15,18]);
}

/* ---------------- The Golden Kingdom ---------------- */
{ // four hedged gardens round four fountains, and a statue of him wherever you turn. Onyx counts twenty.
 const b=af(8,'The Royal Gardens','lawn');b.fill('garden-path',8,0,11,19).fill('garden-path',0,8,19,11);
 for(const ox of [0,12])for(const oy of [0,12]){const x=ox+1,y=oy+1;b.fill('garden-path',x+1,y+1,x+4,y+4).fill('garden-path',x+2,y,x+3,y+5).fill('garden-path',x,y+2,x+5,y+3);
  for(const q of [y,y+5])b.h('hedge',q,x,x+1).h('hedge',q,x+4,x+5);for(const p of [x,x+5])b.v('hedge',p,y+1,y+1).v('hedge',p,y+4,y+4);b.put('fountain',[x+2,y+2])}
 b.put('statue',...mirror([[7,0],[7,4],[7,7],[0,7],[4,7]]));
}
{ // a corridor with burial chambers off it: coffins in rows, their jars at the head, stone traps watching the way in
 const b=af(9,'The Tombs','tomb');b.fill('sandstone',8,0,11,19).fill('sandstone',0,9,19,10);
 for(const x of [1,3,5,14,16,18])for(const y of [2,6,13,17])b.v('coffin',x,y,y);
 b.put('pillar',...mirror([[7,0],[7,4],[7,8]])).put('pillar',...mirror([[0,8],[3,8]]));
 b.put('dart-trap',...mirror([[7,2],[7,6]])).put('urn',[1,0],[3,0],[5,0],[14,0],[16,0],[18,0]).put('dart-trap',[1,4],[5,4],[14,4],[18,4]);
}
{ // the vault: money in heaps against the walls, pillars down the carpet, a gong at each end of it in case anybody touches anything
 const b=af(10,'The Treasury','gold');b.fill('sandstone',0,0,19,1).fill('sandstone',0,18,19,19).fill('sandstone',0,0,1,19).fill('sandstone',18,0,19,19).fill('carpet',9,0,10,19).fill('carpet',2,9,17,10);
 const heap=(cx,cy,r)=>b.each((x,y,f)=>{if(f!=='carpet'&&(x-cx)**2+(y-cy)**2<=r*r&&!b.has(x,y))b.put('coins',[x,y])});
 heap(0,0,4.3);heap(19,0,3.7);heap(0,19,3.7);heap(19,19,3.2);heap(19,5.5,1.6);heap(0,13,1.6);
 b.put('pillar',...mirror([[7,3],[7,7],[3,8]])).put('gong',[8,1],[11,1],[8,18],[11,18]).put('urn',[7,5],[12,5],[7,14],[12,14],[5,8],[14,8],[5,11],[14,11]);
}
{ // red carpet to the bed, a pillar every few steps, him on both sides in stone, and planters along the walls
 const b=af(11,'The Throne Room','sandstone');b.fill('carpet',9,0,11,19).fill('carpet',6,0,14,1).fill('gold',6,2,7,19).fill('gold',13,2,14,19);
 b.v('cat-bed',10,0,0);b.p.set('10,0',['cat-bed',10,0]);b.put('coins',[8,0],[9,0],[11,0],[12,0]).put('gong',[7,0],[13,0]);
 b.v('pillar',8,3,15,4).v('pillar',12,3,15,4).v('statue',4,2,14,3).v('statue',16,2,14,3).v('urn',2,2,14,3).v('urn',18,2,14,3);
 b.v('hedge',0,0,17).h('hedge',0,1,4).h('hedge',0,15,18);
}

/* ---------------- writing them out ---------------- */
const list=(a,f)=>'[\n'+a.map(f||(m=>JSON.stringify(m))).join(',\n')+']';
const TYPE={lawn:'g',meadow:'g',clover:'g',mud:'g',reeds:'T',straw:'d',pond:'w'};   // everything else in the Suburbs is paving
const under=(b,x,y)=>{for(const d of [1,2,3])for(const [a,c] of [[0,-d],[-d,0],[d,0],[0,d]]){const f=(b.f[y+c]||[])[x+a];if(f&&!['reeds','straw','pond'].includes(f))return f}return 'lawn'};
const suburbs=S.map(w=>w.map(b=>{const cells=[];b.each((x,y,f)=>cells.push([TYPE[f]||'p',f in TYPE&&TYPE[f]!=='g'?under(b,x,y):f]));
 return{title:b.title,cells,props:b.props(),stripes:b.stripes||[],litter:b.litter.split(' ')}}));
fs.writeFileSync(path.join(ROOT,'suburbmaps.js'),`/* The Overgrown Suburbs: twelve boards, three to a place, written by art-bible/boards.js.
   cells: 400 of [what it is, its floor] in y*20+x order. props: [picture, x, y, 1 if it is turned]. stripes: [x, from y, to y] down a road. litter: what lies about. */
window.SUBURBMAPS=`+list(suburbs,w=>list(w))+';\n');
const wallsOf=m=>m.props.filter(p=>p[1]<0||p[2]<0);
const sewers=window.SEWERMAPS.map((m,k)=>{const b=[K.crossflow,K.outfall,K.sump][k];if(!b)return m;const wet=(x,y)=>x<0||y<0||x>=N||y>=N||/sewage|bridge|grate/.test(b.f[y][x]);
 const cells=[];b.each((x,y,f)=>{const bank='bank'+((wet(x,y-1)?0:1)+(wet(x+1,y)?0:2)+(wet(x,y+1)?0:4)+(wet(x-1,y)?0:8));
  if(f==='sewage')cells.push(['s','sewage'+r4(),...(bank==='bank0'?[]:[bank]),...(rnd()<.25?['bubble'+r4()]:[])]);
  else if(f==='bridge'||f==='grate')cells.push(['b','sewage'+r4(),...(bank==='bank0'?[]:[bank]),f+Math.floor(rnd()*2)]);
  else{const near=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,c])=>x+a>=0&&y+c>=0&&x+a<N&&y+c<N&&wet(x+a,y+c)),r=rnd();cells.push(['f',f+r4(),...(b.has(x,y)?[]:near&&r<.3?['moss']:r>.985?['manhole']:r>.95?['crack']:[])])}});
 return{title:b.title,cells,props:wallsOf(m).concat(b.props())}});
fs.writeFileSync(path.join(ROOT,'sewermaps.js'),"/* The Filthy Underground: three layouts on Marley's Filthy-Underground-Tiles kit, written by art-bible/boards.js, and the kit's own court for Big Keith. cells[y*20+x]=[type f floor / s sewage / b bridge, ...tile layers]; props=[key,x,y,1 if turned] (x or y of -1 = the back walls). */\nwindow.SEWERMAPS="+JSON.stringify(sewers)+';\n');
const africa=window.AFRICAMAPS.map((m,k)=>{const b=A[k],cells=[];b.each((x,y,f)=>cells.push(f==='bridge'?['b','deep'+r4()+'-0']:f==='deep'?['s','deep'+r4()+'-0']:f==='shallow'||f==='water'?['s',f+r4()]:['f',f+r4()]));
 const o={title:m.title,cells,props:wallsOf(m).concat(b.props())};if(b.floods)o.floods=b.floods;if(b.rings)o.rings=b.rings;return o});
fs.writeFileSync(path.join(ROOT,'africamaps.js'),`/* Africa's twelve boards on Marley's kits' tiles and scenery, laid out by art-bible/boards.js.
   cells: 400 of [land f, water s or bridge b, tile] in y*20+x order. props: [picture, x, y, 1 if it is turned], -1 is the back wall. */
window.AFRICAMAPS=`+list(africa)+'\n');
/* a board nobody can cross is no use: everything you can stand on must be one piece, give or take a yard shut in by a fence */
const SOFT={trap:1,lilies:1,bones:1,snake:1,reeds:1,jetty:1,'rope-bridge':1,coin:1,fence:1,'ruin-rubble':1};
for(const m of [...suburbs.flat(),...sewers,...africa]){const open=new Set();m.cells.forEach((c,i)=>{if(c[0]!=='w'&&(c[0]!=='s'||/shallow/.test(c[1])))open.add(i)});let solid=0;
 for(const [k,x,y,t] of m.props)if(x>=0&&y>=0&&!SOFT[k]){solid++;open.delete(y*N+x);if(k==='car')open.delete(t?(y+1)*N+x:y*N+x+1);if(k==='potting-shed')for(const q of [y*N+x+1,(y+1)*N+x,(y+1)*N+x+1])open.delete(q)}
 const seen=new Set([[...open].find(i=>i>14*N)]),q=[...seen];while(q.length){const i=q.pop();for(const j of [i%N?i-1:-1,i%N<N-1?i+1:-1,i-N,i+N])if(open.has(j)&&!seen.has(j)){seen.add(j);q.push(j)}}
 console.log(m.title.padEnd(30),'solid',String(solid).padStart(3),' open',open.size,seen.size<open.size?' CUT OFF '+[...open].filter(i=>!seen.has(i)).map(i=>i%N+','+(i/N|0)).join(' '):'')}
