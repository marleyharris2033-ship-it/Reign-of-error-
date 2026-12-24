"""Onyx's 30 looks and Big Keith's court, from Marley's Onyx-Complete-Kit (2026-12-24) to the game's palette.
Usage: faces.py <unzipped kit folder>. Writes art/faces/<id>.png (160), art/faces/icons/<id>.png (64) and art/faces/court.png."""
import json,os,sys
import cv2,numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from pixelize import PALETTE
KIT,OUT=sys.argv[1],os.path.join(HERE,'..','art','faces')
RGB=lambda cs:np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in cs],np.uint8)
LOOK,COURT={'a9d6ff','6a9ff5','e0246f'},{'4a4a1c','7f8a2a','75486b','22b492'}
BASE=RGB([c for c in PALETTE if c not in LOOK|COURT]);FULL=RGB([c for c in PALETTE if c not in COURT]);STONE=RGB([c for c in PALETTE if c not in LOOK])
lab=lambda x:cv2.cvtColor(np.ascontiguousarray(x,np.uint8).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(int)
def snap(rgb,pal):
    d=((lab(rgb)[:,None]-lab(pal)[None])**2).sum(2)
    return pal[d.argmin(1)].reshape(rgb.shape)
os.makedirs(OUT+'/icons',exist_ok=True)
for look in json.load(open(KIT+'/challenges.json')):
    n=look['id'];pal=FULL if n in('diamond','cyber') else BASE
    for src,dst in(('portrait',OUT),('icons',OUT+'/icons')):
        a=np.array(Image.open(f'{KIT}/{src}/{n}.png').convert('RGBA'))
        Image.fromarray(np.dstack([snap(a[:,:,:3],pal),np.where(a[:,:,3]>127,255,0).astype(np.uint8)]),'RGBA').save(f'{dst}/{n}.png',optimize=True)
# the court is a backdrop, so it keeps finer pixels than the animals: 360 x 540, one art pixel per scene unit
im=np.array(Image.open(KIT+'/art/court.png').convert('RGB').resize((360,540),Image.LANCZOS))
im=cv2.pyrMeanShiftFiltering(im[:,:,::-1].copy(),4,22)[:,:,::-1]
Image.fromarray(snap(im,STONE)).save(OUT+'/court.png',optimize=True)
