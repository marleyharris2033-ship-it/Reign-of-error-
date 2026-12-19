"""Cleaner kit conversion: flat colours and clean edges. python3 clean2.py in out width [colours] [mindist] [passes]"""
import sys,importlib.util,numpy as np
from PIL import Image,ImageFilter
spec=importlib.util.spec_from_file_location('px',__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'pixelize.py'));px=importlib.util.module_from_spec(spec);spec.loader.exec_module(px)
def mode(idx,need):
    h,w=idx.shape;p=np.pad(idx,1,mode='edge');n=len(px.PALETTE)
    counts=np.zeros((h,w,n),np.int16);r,c=np.arange(h)[:,None],np.arange(w)[None,:]
    for dy in(-1,0,1):
        for dx in(-1,0,1):np.add.at(counts,(r,c,p[1+dy:1+dy+h,1+dx:1+dx+w]),1)
    own=np.take_along_axis(counts,idx[...,None],-1)[...,0]
    return np.where(own>=need,idx,counts.argmax(-1))
def conv(img,width,ncol=16,mind=.07,passes=2,height=None):
    img=img.convert('RGB');height=height or round(img.height*width/img.width);k=max(3,int(img.width/width)*2+1)|1
    sm=img.filter(ImageFilter.MedianFilter(min(k,9))).filter(ImageFilter.MedianFilter(5))
    small=np.array(sm.resize((width,height),Image.BOX),float)
    lab=px.oklab(small.reshape(-1,3));idx=px.nearest(lab,range(len(px.PALETTE)))
    vals,cnt=np.unique(idx,return_counts=True);keep=[]
    for v in vals[np.argsort(-cnt)]:
        if len(keep)>=ncol:break
        if all(((px.LAB[v]-px.LAB[u])**2).sum()**.5>mind for u in keep):keep.append(int(v))
    idx=px.nearest(lab,keep).reshape(height,width)
    for _ in range(passes):idx=mode(idx,4)
    idx=mode(idx,3)
    dark=(np.array(img.convert('L'))<35).astype(np.uint8)*255
    frac=np.array(Image.fromarray(dark).resize((width,height),Image.BOX),float)/255
    idx[frac>.5]=px.INK
    return Image.fromarray(px.RGB[idx].astype(np.uint8))
if __name__=='__main__':
    a=sys.argv;im=conv(Image.open(a[1]),int(a[3]),int(a[4]) if len(a)>4 else 16,float(a[5]) if len(a)>5 else .07,int(a[6]) if len(a)>6 else 2)
    im.save(a[2])
