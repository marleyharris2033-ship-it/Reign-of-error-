"""Marley's three bins (Reign-of-Error-Loot-Bins.zip, 2026-12-27) onto the game's palette. Every colour maps to one palette colour, so no pixel moves.
Usage: bins.py <unpacked kit folder>  writes art/bins/<bin>-<closed|opened|idle|open>.png
idle and open are sheets of 160x160 cells, eight to a row, 20 frames a second. Frame counts and cues are in grades.js."""
import os,re,sys
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(HERE,'../art/bins')
src=open(os.path.join(HERE,'pixelize.py')).read().split('PALETTE = (')[1].split('\n)')[0]
PAL=[h for q in re.findall(r'"([^"]*)"',re.sub(r'#.*','',src)) for h in q.split()]
# where the nearest colour is the wrong one: the council sticker, the orange shading, the deep blue and the jewels
PICK={'d9c884':'ffe593','566144':'6b3f2f','d36a24':'bd5135','222867':'1d2447','fa315c':'da2028','f4fcff':'fff3d8'}
rgb=lambda h:np.array([int(h[i:i+2],16) for i in(0,2,4)])
def lab(h):
    c=rgb(h)/255;c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92)
    l=np.cbrt(np.array([[.4122,.5363,.0514],[.2119,.6807,.1074],[.0883,.2817,.6300]])@c)
    return np.array([[.2105,.7936,-.0041],[1.978,-2.4286,.4506],[.0259,.7828,-.8087]])@l
LAB=np.array([lab(h) for h in PAL])
def conv(path):
    a=np.array(Image.open(path).convert('RGBA'));on=a[...,3]>0;key=a[...,0].astype(int)<<16|a[...,1].astype(int)<<8|a[...,2];out=np.zeros_like(a)
    for k in np.unique(key[on]):
        h='%06x'%k;to=PICK.get(h) or PAL[int(np.argmin(((LAB-lab(h))**2).sum(1)))];assert to in PAL,to
        out[on&(key==k)]=[*rgb(to),255]
    return Image.fromarray(out).quantize(64,dither=0)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for b in('common','rare','legendary'):
        for f in('closed','opened','idle','open'):conv(f'{sys.argv[1]}/{b}/{f}.png').save(f'{OUT}/{b}-{f}.png',optimize=True)
