"""The Baron's Museum kit (Marley, 2026-12-24) to the game's palette: the trophy hall, the memorial chapel, the three gold busts
and the curator. The size stays the kit's. Usage: museum.py <the kit's art folder>. Writes art/museum/v2/."""
import os,sys
import cv2,numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from pixelize import PALETTE
OUT=os.path.join(HERE,'..','art','museum','v2');os.makedirs(OUT,exist_ok=True)
# In-between shades for this kit only (measured from it): the palette alone turns the gold pink and the stone yellow.
EXTRA={'hall':'ed953b 33041b 6a0e22 98351b cc6019 954e59 c6745e 632c3f','chapel':'0d0d13 7e5c2e 303e64 463927 697298 c1873a 0d1f3a',
 'gold':'fac827 93381e 2d071f e99013 c25c14 622023','curator':''}
hexes=lambda L:np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in L],np.uint8)
lab=lambda x:cv2.cvtColor(np.ascontiguousarray(x,np.uint8).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.int32)
cube=np.stack(np.meshgrid(*[np.arange(64)*4+2]*3,indexing='ij'),-1).reshape(-1,3).astype(np.uint8)
def table(pal):P=lab(pal);return np.concatenate([((lab(c)[:,None]-P[None])**2).sum(2).argmin(1) for c in np.array_split(cube,64)])
def snap(rgb,near):v=(rgb>>2).astype(int);return near[v[...,0]*4096+v[...,1]*64+v[...,2]].astype(np.uint8)
for n in ('hall','chapel'):
    pal=hexes(list(PALETTE)+EXTRA[n].split());near=table(pal)
    im=np.array(Image.open(f'{sys.argv[1]}/{n}.png').convert('RGB'))
    im=cv2.pyrMeanShiftFiltering(im[:,:,::-1].copy(),4,20)[:,:,::-1]
    out=Image.fromarray(snap(im,near),'P');out.putpalette(pal.tobytes());out.save(f'{OUT}/{n}.png',optimize=True)
for n in ('gold0','gold1','gold2','curator'):
    pal=hexes(list(PALETTE)+EXTRA[n.rstrip('012')].split());near=table(pal)
    a=np.array(Image.open(f'{sys.argv[1]}/{n}.png').convert('RGBA'));on=a[...,3]>127
    a[...,:3]=pal[snap(a[...,:3],near)];a[...,3]=on*255;a[~on]=0
    Image.fromarray(a).save(f'{OUT}/{n}.png',optimize=True)
