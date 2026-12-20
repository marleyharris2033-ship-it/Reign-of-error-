"""Field Comms kit (Marley, 2026-12-20): the screen for the ? stops. The kit is already pixel art at 320 x 620, so every
piece is only snapped to the palette. glass.png and sweep.png keep their soft alpha. python3 fieldcomms.py <unpacked kit folder>"""
import sys,os,glob,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean2 import px
kit=sys.argv[1];out=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/art/comms/'
os.makedirs(out+'pic',exist_ok=True)
for f in sorted(glob.glob(kit+'/ui/*.png')+glob.glob(kit+'/art/*/*.png')):
    a=np.array(Image.open(f).convert('RGBA'));h,w,_=a.shape;lab=px.oklab(a[...,:3].reshape(-1,3).astype(float))
    a[...,:3]=px.RGB[px.nearest(lab,range(len(px.PALETTE)))].reshape(h,w,3)
    if os.path.basename(f) not in('glass.png','sweep.png'):a[...,3]=np.where(a[...,3]>127,255,0)
    a[a[...,3]==0]=0
    Image.fromarray(a.astype(np.uint8)).save(out+('pic/' if '/art/' in f else '')+os.path.basename(f))
print(len(os.listdir(out)),len(os.listdir(out+'pic')))
