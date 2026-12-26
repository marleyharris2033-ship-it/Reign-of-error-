// Rebuilds forestmaps.js from hand-drawn layouts (20 x 20). Wall props are kept from the kit's own maps.
const fs=require('fs');global.window={};require(''+__dirname+'/forestmaps.kit.js');const KIT=window.FORESTMAPS;
let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};const r4=()=>Math.floor(rnd()*4);
const FLOOR={'.':'moss',':':'path','#':'bramble','o':'stone','c':'carpet'};
const PROP={P:()=>'pine'+Math.floor(rnd()*3),L:()=>'log',R:()=>'rocks',H:()=>'headstone',U:()=>'ruin',T:()=>'tent',Z:()=>'brazier'};
const FEAT={h:'hive',d:'dead-tree',f:'campfire',r:'ring',g:'grave',t:'trap'};
const MAPS=[
{title:'Deep woods',def:'moss',rows:[
'PPP.P..PPP....PP.PPP',
'PP....#..P.L......PP',
'P..R.....PP...#.R..P',
'....PP..........PP..',
'.#..PP..:::::...PP..',
'......:::...:::.....',
'PP..:::..PP...::..#P',
'P..h:..#.PPR...::d.P',
'##.::.##~~~~.##.::##',
'~~~==~~~~~~~~~~~==~~',
'~~~==~~~~~~~~~~~==~~',
'#..::.~~~~.#.##.::.#',
'P..::......r....::.P',
'PP..::..PP.....::.PP',
'P....::.PP...:::...P',
'..L...:::::::::..R..',
'.#......::::......#.',
'P...PP........PP...P',
'PP..PP..#..L..PP..PP',
'PPP....PPP.....PPPPP']},
{title:'Hunting camp',def:'moss',rows:[
'PP..P....PP....P..PP',
'P...........#.......',
'...#....R.........P.',
'....LLLLLL::LLLLLL..',
'..P.L.T::::::::T.L.#',
'....L.:::::::::::L..',
'.#..L::::T::::h::L..',
'....::::::f::::::t:.',
'..R.L::::::::::::L..',
'....L.T:::::::T::L.P',
'....LLLLt::::LLLLL..',
'.#......::::......#.',
'P..##...::::...##...',
'....#...::::...#...P',
'..t.....::::.....t..',
'P.......:::::.......',
'..R..#....:::..R....',
'PP.........:::.....P',
'P...P...#...:::...PP',
'PPP..PP......::.PPPP']},
{title:'Castle graveyard',def:'moss',rows:[
'ooooooo.#.ooo.#..##.',
'o.H.H.o...ooo..H.H.H',
'o.....o.#.ooo.......',
'o.H.H.o...ooo..H.H.H',
'ooo.ooo...ooo.#.....',
'..#.......ooo..UUU.U',
'.H.H.g.H..ooo..U...U',
'..........ooo......U',
'#H.H.H.H.#ooo..U...U',
'oooooooooooooooooooo',
'oooooooooooooooooooo',
'.H.H.H.H.#ooo.#UU.UU',
'..........ooo.d.....',
'.H.g.H....ooo..H.H.H',
'...r......ooo.......',
'#H.H.H.H..ooo..H.g.H',
'..........ooo.......',
'.H.H.H.H.#ooo..H.H.H',
'...#......ooo.#.....',
'##........ooo....###']},
{title:"The Baron's great hall",def:'stone',rows:[
'ooooooooccccoooooooo',
'ooooooooccccoooooooo',
'oooZoooZccccZoooZooo',
'ooooooooccccoooooooo',
'ooooooooccccoooooooo',
'oooZoooZccccZoooZooo',
'ooooooooccccoooooooo',
'oooootooccccootooooo',
'oooooooZccccZooooooo',
'ooccccccccccccccccoo',
'ooccccccccccccccccoo',
'oooooooZccccZooooooo',
'ooooooooctccoooooooo',
'ooooooooccccoooooooo',
'oooZoooZccccZoooZooo',
'ooooooooccccoooooooo',
'ooooooooccccoooooooo',
'oooZoooZccccZoooZooo',
'ooooooooccccoooooooo',
'ooooooooccccoooooooo']}];
const out=MAPS.map((m,mi)=>{const R=m.rows;if(R.length!==20||R.some(r=>r.length!==20))throw new Error(m.title+' bad size '+R.map(r=>r.length));
 const ch=(x,y)=>x<0||y<0||x>19||y>19?null:R[y][x];const water=(x,y)=>{const c=ch(x,y);return c===null||c==='~'||c==='='};
 const floorOf=(x,y)=>{const c=ch(x,y);if(FLOOR[c])return FLOOR[c];const n=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>FLOOR[ch(x+a,y+b)]).filter(f=>f&&f!=='bramble');const cnt={};n.forEach(f=>cnt[f]=(cnt[f]||0)+1);const best=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];return best||m.def};
 const cells=[],props=KIT[mi].props.filter(p=>p[1]<0||p[2]<0).map(p=>p.slice()),features=[];
 for(let y=0;y<20;y++)for(let x=0;x<20;x++){const c=ch(x,y);
  if(c==='~'){const b=(water(x-1,y)?0:1)+(water(x,y-1)?0:2)+(water(x+1,y)?0:4)+(water(x,y+1)?0:8);cells.push(['s','stream'+r4(),'bank'+b]);continue}
  if(c==='='){cells.push(['b','plank'+Math.floor(rnd()*2)]);continue}
  cells.push(['f',floorOf(x,y)+r4()]);
  if(PROP[c])props.push(c==='L'&&(ch(x-1,y)==='L'||ch(x+1,y)==='L')?[PROP[c](),x,y,1]:[PROP[c](),x,y]);   // logs laid end to end
  if(FEAT[c]){props.push([FEAT[c],x,y]);features.push({key:FEAT[c],x,y,after:FEAT[c]+'-used'})}}
 props.sort((a,b)=>(a[1]+a[2])-(b[1]+b[2]));
 return{title:m.title,cells,props,features}});
const head="/* The Black Forest: four layouts on Marley's Black-Forest-Baron kit tiles. Redrawn 2026-12-22 (Marley: \"the levels for the forest should be a bit more complex they're very open with out any uniqueness\"); the layouts are Claude's, built by art-bible/forestmaps-gen.js. cells[y*20+x]=[type f floor / s stream / b bridge, ...tile layers]; props=[key,x,y] (x or y of -1 = the back walls); features = the usable scenery. */\n";
fs.writeFileSync(__dirname+'/../forestmaps.js',head+'window.FORESTMAPS='+JSON.stringify(out)+';\n');console.log(out.map(m=>m.title+' props '+m.props.length+' feats '+m.features.length).join('\n'));
