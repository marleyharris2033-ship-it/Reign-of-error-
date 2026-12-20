"""Combat Academy kit (Marley, 2026-12-20): the level-up and move pick screen. The kit is drawn at 340 x 650, the size it is
shown at, so nothing is resampled: a light mean-shift flattens the gradients (1 px lines survive), then every pixel snaps to
the palette. The teal glass is held to the palette's teal family (two teals were added for this kit) so it stays flat. python3 academy.py <unpacked kit folder>"""
import sys,os,glob,numpy as np,cv2
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean2 import px
kit=sys.argv[1];out=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/art/academy/';os.makedirs(out,exist_ok=True)
HEX=['%02x%02x%02x'%tuple(c) for c in px.RGB.astype(int)];TEAL=[HEX.index(h) for h in('064749','0a9190','46c7ac','5fd3e8','120e21')]
def snap(a,keep):
    lab=px.oklab(a.reshape(-1,3).astype(float));return px.RGB[px.nearest(lab,keep)].astype(np.uint8)
for f in sorted(glob.glob(kit+'/ui/*.png')):
    if 'blank' in f:continue
    a=np.array(Image.open(f).convert('RGB'));h,w,_=a.shape
    ms=cv2.pyrMeanShiftFiltering(a[:,:,::-1].copy(),sp=3,sr=22)[:,:,::-1]
    hsv=np.array(Image.fromarray(np.ascontiguousarray(ms)).convert('HSV')).astype(int);teal=((hsv[...,0]>105)&(hsv[...,0]<150)&(hsv[...,1]>90)).reshape(-1)
    o=snap(ms,list(range(len(px.PALETTE))));v=hsv[...,2].reshape(-1);dim=teal&(v<110);mid=teal&(v>=110)&(v<170);lit=teal&(v>=170)
    # dark glass is one solid deep teal (Marley 2026-12-20: "just make it one solid colour"), buttons the mid teal, rims and glints mint
    if dim.any():o[dim]=snap(ms.reshape(-1,3)[dim].reshape(-1,1,3),[TEAL[0],TEAL[4]])
    if mid.any():o[mid]=snap(ms.reshape(-1,3)[mid].reshape(-1,1,3),[TEAL[1]])
    if lit.any():o[lit]=snap(ms.reshape(-1,3)[lit].reshape(-1,1,3),TEAL[2:4])
    Image.fromarray(o.reshape(h,w,3)).save(out+os.path.basename(f))
print(sorted(os.listdir(out)))
