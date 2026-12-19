"""Ivory Tower kit conversion. python3 art-bible/ivory.py <Research-Kit/source> <Ivory-Tower dir>
Icons: clean3 at 48 px (landlord also at 96), dark background flood-filled to transparent, 4x4 atlas.
Tower: every frame snapped to the nearest palette colour (no rescale)."""
import sys,os,json,numpy as np,cv2
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean3 import conv;from clean2 import px
src,tow=sys.argv[1],sys.argv[2];os.makedirs('art/research',exist_ok=True)
names=['dna','shield','mind','coins','flask','tools','landlord','crown','heart','armour','boot','strength','helmet','glove','lightning','swords']
def icon(n,s):
    im=conv(Image.open(f'{src}/icons/{n}.png'),s,14,.05,34).convert('RGBA');a=np.array(im);bg=a[0,0,:3].copy()
    m=(np.abs(a[:,:,:3].astype(int)-bg).sum(2)==0).astype(np.uint8);h,w=m.shape;ff=np.zeros((h+2,w+2),np.uint8);seen=m.copy()
    for y in range(h):
        for x in (0,w-1):
            if seen[y,x]==1:cv2.floodFill(seen,ff,(x,y),2)
    for x in range(w):
        for y in (0,h-1):
            if seen[y,x]==1:cv2.floodFill(seen,ff,(x,y),2)
    a[seen==2,3]=0;return Image.fromarray(a)
at=Image.new('RGBA',(192,192))
for i,n in enumerate(names):at.paste(icon(n,48),(i%4*48,i//4*48))
at.save('art/research/icons.png');icon('landlord',96).save('art/research/landlord.png')
t=np.array(Image.open(f'{tow}/tower.png').convert('RGBA'));op=t[:,:,3]>127
lab=px.oklab(t[op][:,:3].astype(float));idx=px.nearest(lab,range(len(px.PALETTE)));v,c=np.unique(idx,return_counts=True);keep=[int(x) for x in v[np.argsort(-c)][:52]]
idx=px.nearest(lab,keep);out=np.zeros_like(t);out[op,:3]=px.RGB[idx];out[op,3]=255
os.makedirs('art/garden',exist_ok=True);Image.fromarray(out).save('art/garden/ivory-tower.png')
