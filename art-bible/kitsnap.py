"""Glossy kit paintings to the palette (victory chest, defeat, conservatory, gear icons; Marley's kits 2026-12-20).
Resize, light mean-shift so the snap gives flat pixel areas, snap every pixel to the palette, hard alpha.
Usage: kitsnap.py <src png> <out png> <width> <height>"""
import sys,numpy as np,cv2
from PIL import Image
sys.path.insert(0,__file__.rsplit('/',1)[0])
from pixelize import PALETTE
src,out,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
im=Image.open(src).convert('RGBA').resize((w,h),Image.LANCZOS)
arr=np.array(im);rgb=np.ascontiguousarray(arr[:,:,:3]);al=arr[:,:,3]
a=cv2.pyrMeanShiftFiltering(rgb[:,:,::-1].copy(),3,18)[:,:,::-1]
pal=np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in PALETTE],np.uint8)
lab=lambda x:cv2.cvtColor(np.ascontiguousarray(x).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.int32)
idx=np.argmin(((lab(a)[:,None,:]-lab(pal)[None,:,:])**2).sum(2),1)
res=np.dstack([pal[idx].reshape(h,w,3),np.where(al>127,255,0).astype(np.uint8)])
Image.fromarray(res,'RGBA' ).save(out) if al.min()<255 else Image.fromarray(res[:,:,:3]).save(out)
