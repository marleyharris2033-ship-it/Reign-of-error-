"""Marley's 32 gear icons (ChatGPT, 256px = 64px sprites at 4x): 64x64 for the victory and Equipment screens (nearest, palette snap),
and 84px cells (smooth resize, then snap, like the older shop items) appended to the shop sheet art/sid/items.png in GEAR order. Usage: gearsnap.py <folder of id.png>"""
import sys,os,numpy as np,cv2
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pixelize import PALETTE
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
IDS='nail apron dkebab marigolds jerry lighter bib doggy scarf whistle shin brace duster watch shoe alarm bumbag badge pants popper tray puffer helmet duvet wheelie toecaps plasters hotwater mouthguard box hivis bubble'.split()
pal=np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in PALETTE],np.uint8)
lab=lambda x:cv2.cvtColor(np.ascontiguousarray(x).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.int32)
def snap(im):
    a=np.array(im.convert('RGBA'));h,w=a.shape[:2]
    idx=np.argmin(((lab(a[:,:,:3])[:,None,:]-lab(pal)[None,:,:])**2).sum(2),1)
    return Image.fromarray(np.dstack([pal[idx].reshape(h,w,3),np.where(a[:,:,3]>127,255,0).astype(np.uint8)]),'RGBA')
src=sys.argv[1]
sheet=Image.open(os.path.join(ROOT,'art/sid/items.png')).convert('RGBA').crop((0,0,11*84,84))
out=Image.new('RGBA',((11+len(IDS))*84,84),(0,0,0,0));out.paste(sheet,(0,0))
for i,k in enumerate(IDS):
    im=Image.open(os.path.join(src,k+'.png')).convert('RGBA')
    s=snap(im.resize((64,64),Image.NEAREST));s.save(os.path.join(ROOT,'art/victory',k+'.png'))
    out.alpha_composite(snap(im.resize((84,84),Image.LANCZOS)),((11+i)*84,0))
out.save(os.path.join(ROOT,'art/sid/items.png'))
