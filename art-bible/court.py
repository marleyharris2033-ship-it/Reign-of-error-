"""Keith's Court (Marley's Keiths-Court-Fixed kit, 2026-12-20): packs the 17 extra arena pieces into sprites/iso/sewer-court.png,
registers them in sewerkit.js as sewer-<key>, and appends the arena to sewermaps.js as map 3 (with the kit's suggested spawns).
python3 court.py <unpacked kit folder>"""
import sys,os,json,re,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean2 import px
kit=sys.argv[1];root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
extra=json.load(open(kit+'/arena/extra.json'))
def snap(im):
    a=np.array(im.convert('RGBA'));rgb=a[...,:3].reshape(-1,3).astype(float)
    idx=px.nearest(px.oklab(rgb),range(len(px.PALETTE)));a[...,:3]=px.RGB[idx].reshape(a.shape[0],a.shape[1],3)
    a[...,3]=np.where(a[...,3]>127,255,0);a[a[...,3]==0]=0;return Image.fromarray(a.astype(np.uint8))
sheet=Image.new('RGBA',(512,160));assets={};x=y=0;rowh=0
for k,v in extra.items():
    im=snap(Image.open(f'{kit}/arena/{k}.png'));w,h=im.size
    if x+w>512:x=0;y+=rowh;rowh=0
    sheet.paste(im,(x,y));assets['sewer-'+k]=[3,x,y,w,h,v['anchor'][0],v['anchor'][1]];x+=w;rowh=max(rowh,h)
sheet=sheet.crop((0,0,512,y+rowh));sheet.save(root+'/sprites/iso/sewer-court.png')
s=open(root+'/sewerkit.js').read();m=re.search(r'window\.SEWERKIT=(\{.*\})',s,re.S);d=json.loads(m.group(1))
d['sheets']=d['sheets'][:3]+['sewer-court'];d['assets']={k:v for k,v in d['assets'].items() if v[0]<3};d['assets'].update(assets)
open(root+'/sewerkit.js','w').write(s[:m.start(1)]+json.dumps(d,separators=(',',':'))+s[m.end(1):])
c=json.load(open(kit+'/arena/Court.json'));cells=[None]*400
for q in c['cells']:cells[q['y']*20+q['x']]=[q['type'][0]]+q['layers']
court={'title':"Big Keith's court",'cells':cells,'props':[[p['key'],p['x'],p['y']] for p in c['props']],'spawn':c['spawn']}
s=open(root+'/sewermaps.js').read();m=re.search(r'window\.SEWERMAPS=(\[.*\])',s,re.S);maps=json.loads(m.group(1))[:3]+[court]
open(root+'/sewermaps.js','w').write(s[:m.start(1)]+json.dumps(maps,separators=(',',':'))+s[m.end(1):])
print(len(assets),sheet.size,[k for k in set(l for q in cells for l in q[1:]) if 'sewer-'+k not in d['assets']],[p[0] for p in court['props'] if 'sewer-'+p[0] not in d['assets']])
