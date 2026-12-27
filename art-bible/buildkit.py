"""Marley's 40 build icons (2026-12-27, 20 gear and 20 mutations, 256px = 64px sprites at 4x). Usage: buildkit.py <unpacked kit folder>
Gear: 64x64 to art/victory and 84px cells added to art/sid/items.png after the first 43, in GEAR order.
Mutations: 64px cells, 8 a row, in art/menus/dispenser-build.png, in DBUILD order (menus.js). They lose too much at the older sheets' 32px."""
import sys,os,numpy as np,cv2
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pixelize import PALETTE
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');src=sys.argv[1]
GEAR='razor straw yoghurt ratpoison pyjamas chippan waistband cutlery tracksuits nextofkin trafficcone slippers gymsock clothespeg betslip fuzzydice will dnr babyoil ankletag'.split()
MUT='papery sharknose castiron weepingsore backfire asbestos clockwork bigeyes bitaway braincell callus velcro cheesy ownfilth loadedbollock ninelives testicle allergic restlessarse elbows'.split()
FIRST_GEAR=43
pal=np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in PALETTE],np.uint8)
lab=lambda x:cv2.cvtColor(np.ascontiguousarray(x).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.int32)
def snap(im):
    a=np.array(im.convert('RGBA'));h,w=a.shape[:2]
    idx=np.argmin(((lab(a[:,:,:3])[:,None,:]-lab(pal)[None,:,:])**2).sum(2),1)
    return Image.fromarray(np.dstack([pal[idx].reshape(h,w,3),np.where(a[:,:,3]>127,255,0).astype(np.uint8)]),'RGBA')
p=os.path.join(ROOT,'art/sid/items.png');old=Image.open(p).convert('RGBA').crop((0,0,FIRST_GEAR*84,84))
out=Image.new('RGBA',((FIRST_GEAR+len(GEAR))*84,84));out.paste(old,(0,0))
for i,k in enumerate(GEAR):
    im=Image.open(os.path.join(src,'gear',k+'.png')).convert('RGBA')
    s=im.resize((64,64),Image.NEAREST);s.save(os.path.join(ROOT,'art/victory',k+'.png'))
    out.paste(snap(im.resize((84,84),Image.LANCZOS)),((FIRST_GEAR+i)*84,0))
out.save(p)
out=Image.new('RGBA',(512,-(-len(MUT)//8)*64))
for i,k in enumerate(MUT):
    im=Image.open(os.path.join(src,'mutations',k+'.png')).convert('RGBA').resize((64,64),Image.NEAREST);out.paste(im,(i%8*64,i//8*64))
out.save(os.path.join(ROOT,'art/menus/dispenser-build.png'))
