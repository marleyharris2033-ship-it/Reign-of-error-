"""Clean kit conversion: mean-shift flattening at full size, median per game pixel, palette snap, majority tidy.
python3 clean3.py in out width [colours=20] [mindist=.05] [sr=28]"""
import sys,numpy as np,cv2
from PIL import Image
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean2 import px,mode
def conv(img,width,ncol=20,mind=.05,sr=28,height=None,passes=1):
    img=img.convert('RGB');W0,H0=img.size;height=height or round(H0*width/W0)
    a=cv2.pyrMeanShiftFiltering(np.array(img)[:,:,::-1].copy(),sp=max(6,round(W0/width*3)),sr=sr)[:,:,::-1]
    a=cv2.medianBlur(np.ascontiguousarray(a),5)
    f=max(1,int(np.ceil(W0/width)));big=cv2.resize(a,(width*f,height*f),interpolation=cv2.INTER_NEAREST)
    small=np.median(big.reshape(height,f,width,f,3).transpose(0,2,1,3,4).reshape(height,width,f*f,3),axis=2)
    lab=px.oklab(small.reshape(-1,3).astype(float));idx=px.nearest(lab,range(len(px.PALETTE)))
    vals,cnt=np.unique(idx,return_counts=True);keep=[]
    for v in vals[np.argsort(-cnt)]:
        if len(keep)>=ncol:break
        if all(((px.LAB[v]-px.LAB[u])**2).sum()**.5>mind for u in keep):keep.append(int(v))
    idx=px.nearest(lab,keep).reshape(height,width)
    for _ in range(passes):idx=mode(idx,3)
    return Image.fromarray(px.RGB[idx].astype(np.uint8))
if __name__=='__main__':
    a=sys.argv;conv(Image.open(a[1]),int(a[3]),int(a[4]) if len(a)>4 else 20,float(a[5]) if len(a)>5 else .05,int(a[6]) if len(a)>6 else 28).save(a[2])
