"""Gene Lab at 448 wide (2 art pixels per game pixel): clean3 conversion for the cabinet, and the two glass tanks redrawn
as clean bands that follow the glass outline (bright rim, lighter glass, dark liquid), because the 52 palette has no
shades for the kit's glow. python3 glab.py lab.png out.png"""
import sys,os,numpy as np,cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean2 import px,mode
from clean3 import conv
from PIL import Image
P=lambda h:px.PALETTE.index(h)
def run(srcp,out,width=448,height=946):
    img=Image.open(srcp).convert('RGB');base=np.array(conv(img,width,20,.05,40,height=height))
    a=np.array(img);hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV).astype(float);H=hsv[...,0]*2;S=hsv[...,1]/255
    s=width/a.shape[1]
    for (x0,x1),hue,cols in [((26,384),(150,205),['5fd3e8','46c7ac','2c4f7a','1d2447']),((469,862),(262,312),['c48ce0','9658b9','5a2e6e','3b1f5c'])]:
        m=np.zeros(a.shape[:2],np.uint8);m[300:705,x0:x1]=((H>hue[0])&(H<hue[1])&(S>.4))[300:705,x0:x1]*255
        m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((31,31),np.uint8))
        if x0>400:m=keep[:,::-1].copy()   # the tanks are mirror images; the purple one borrows the cyan outline (its frame is purple too)
        else:keep=m
        sm=(cv2.resize(m,(width,height),interpolation=cv2.INTER_AREA)>127).astype(np.uint8)
        d=cv2.distanceTransform(sm,cv2.DIST_L2,5)
        rgb=[px.RGB[P(c)] for c in cols]
        base[(sm>0)&(d<=2)]=rgb[0];base[(sm>0)&(d>2)&(d<=6)]=rgb[1];base[(sm>0)&(d>6)&(d<=12)]=rgb[2];base[(sm>0)&(d>12)]=rgb[3]
        ys,xs=np.where(sm>0);X0,X1,Y0,Y1=xs.min(),xs.max(),ys.min(),ys.max()
        # one clean shine stripe down the left of the glass, and a short one under it
        base[Y0+22:Y0+80,X0+16:X0+20]=rgb[1];base[Y0+86:Y0+98,X0+16:X0+20]=rgb[1]
    Image.fromarray(base).save(out)
if __name__=='__main__':run(sys.argv[1],sys.argv[2])
