"""World Domination campaign kit (Marley, 2026-12-20): the kit is already pixel art at 320 x 620, so every piece is only
snapped to the palette (maps limited to their 30 commonest palette colours). python3 campaign.py <unpacked kit folder>"""
import sys,os,glob,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean2 import px
kit=sys.argv[1];out=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/art/campaign/'
for f in sorted(glob.glob(kit+'/maps/*.png')+glob.glob(kit+'/frames/*.png')+glob.glob(kit+'/controls/*.png')):
    a=np.array(Image.open(f).convert('RGBA'));h,w,_=a.shape;lab=px.oklab(a[...,:3].reshape(-1,3).astype(float))
    idx=px.nearest(lab,range(len(px.PALETTE)))
    if '/maps/' in f:
        vals,cnt=np.unique(idx,return_counts=True);keep=[int(v) for v in vals[np.argsort(-cnt)][:30]];idx=px.nearest(lab,keep)
    a[...,:3]=px.RGB[idx].reshape(h,w,3);a[...,3]=np.where(a[...,3]>127,255,0);a[a[...,3]==0]=0
    name=('map-' if '/maps/' in f else 'frame-' if '/frames/' in f else '')+os.path.basename(f);Image.fromarray(a.astype(np.uint8)).save(out+name)
print(len(os.listdir(out)))
