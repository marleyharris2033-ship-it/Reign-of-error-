"""War Room backdrop (Marley's War-Room kit, 2026-12-20): war-hq.png is a glossy 1536x1024 painting shown at
224x150 menu pixels. Converted to the palette at 448x300 (two art pixels per menu pixel, the Gene Lab rule:
keep detail for menus), light mean-shift first so the snap gives flat pixel areas. Usage: warroom.py <kit png> <out png>"""
import sys,numpy as np,cv2
from PIL import Image
sys.path.insert(0,__file__.rsplit('/',1)[0])
from pixelize import PALETTE
src,out=sys.argv[1],sys.argv[2]
im=Image.open(src).convert('RGB').resize((448,300),Image.LANCZOS)
a=cv2.pyrMeanShiftFiltering(np.array(im)[:,:,::-1].copy(),3,18)[:,:,::-1]
pal=np.array([[int(h[i:i+2],16) for i in (0,2,4)] for h in PALETTE],np.uint8)
lab=lambda x:cv2.cvtColor(x.reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.int32)
P=lab(pal);A=lab(np.ascontiguousarray(a))
idx=np.argmin(((A[:,None,:]-P[None,:,:])**2).sum(2),1)
Image.fromarray(pal[idx].reshape(300,448,3)).save(out)
