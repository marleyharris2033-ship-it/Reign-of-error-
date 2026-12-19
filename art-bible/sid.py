"""Sid's Corner Shop kit conversion (Marley's Sids-Shop.zip). python3 art-bible/sid.py <Sids-Shop dir>
Van at 448 wide on the palette with clean3 (two art pixels per game pixel); the 11 stock sprites at the same scale, hard alpha."""
import sys,os,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean3 import conv
src=sys.argv[1];os.makedirs('art/sid',exist_ok=True)
a=np.array(conv(Image.open(f'{src}/van.png'),448,26,.04,36,height=849));hx=lambda h:np.array([int(h[i:i+2],16) for i in (0,2,4)])
Y,X=np.mgrid[0:a.shape[0],0:a.shape[1]]
# the palette has no shades for the glow: shelf backs become one flat dark, and the neon OPEN sign is redrawn teal
cub=(X>=62)&(X<378)&(Y>=345)&(Y<605);a[cub&(a==hx('601938')).all(2)]=hx('3d2433')
sign=(X>=70)&(X<142)&(Y>=160)&(Y<205)
for c,t in (('fff3d8','5fd3e8'),('ffe593','5fd3e8'),('dcb39d','46c7ac')):a[sign&(a==hx(c)).all(2)]=hx(t)
a[cub&(a==hx('301832')).all(2)]=hx('3d2433')
# the two keys get flat bands: each row inside the key takes its commonest colour
for y in list(range(730,786))+list(range(799,838)):
    row=a[y,46:402];u,c=np.unique(row.reshape(-1,3),axis=0,return_counts=True);a[y,46:402]=u[c.argmax()]
Image.fromarray(a).save('art/sid/van.png')
names=['kebab','tonic','wrap','pop','salts','foil','collar','skate','wellies','squeaky','party']
at=Image.new('RGBA',(84*len(names),84))
for i,n in enumerate(names):
    im=Image.open(f'{src}/items/{n}.png').convert('RGBA');sq=Image.new('RGBA',(max(im.size),)*2);sq.alpha_composite(im,((sq.width-im.width)//2,(sq.height-im.height)//2))
    flat=Image.new('RGBA',sq.size,(48,24,50,255));flat.alpha_composite(sq);c=np.array(conv(flat.convert('RGB'),84,14,.05,34).convert('RGBA'))
    a=np.array(sq.split()[3].resize((84,84),Image.BOX));c[a<140,3]=0;at.paste(Image.fromarray(c),(i*84,0))
at.save('art/sid/items.png')
