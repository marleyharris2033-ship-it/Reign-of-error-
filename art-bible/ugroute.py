"""Underground route terminal (Marley's Keiths-Court kit): already 224 x 425 pixel art, so only snap it to the palette (no blur).
python3 ugroute.py in out [colours=26]"""
import sys,os,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean2 import px
a=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float);h,w,_=a.shape;n=int(sys.argv[3]) if len(sys.argv)>3 else 26
lab=px.oklab(a.reshape(-1,3));idx=px.nearest(lab,range(len(px.PALETTE)))
vals,cnt=np.unique(idx,return_counts=True);keep=[]
for v in vals[np.argsort(-cnt)]:
    if len(keep)>=n:break
    if all(((px.LAB[v]-px.LAB[u])**2).sum()**.5>.04 for u in keep):keep.append(int(v))
idx=px.nearest(lab,keep).reshape(h,w)
Image.fromarray(px.RGB[idx].astype(np.uint8)).save(sys.argv[2])
