"""Run Debrief kit conversion (Marley's Run-Debrief.zip). python3 art-bible/debrief.py <Debrief dir>
Panel at 448 wide on the palette with clean3 (two art pixels per game pixel), Onyx's two portraits at the same scale,
and a victory copy of the top strip with the lamps and title plate turned green (the kit does this with a hue filter)."""
import sys,os,numpy as np
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean3 import conv
src=sys.argv[1];os.makedirs('art/debrief',exist_ok=True)
p=Image.open(f'{src}/panel.png').convert('RGB')
def tidy(im):
    """The palette has no shades for the screen's glow, so its blotches are flattened to the screen colour (rays kept in the picture box)."""
    a=np.array(im);base=np.array([0x17,0x3d,0x33]);hexs=lambda *h:[np.array([int(x[i:i+2],16) for i in (0,2,4)]) for x in h]
    Y,X=np.mgrid[0:a.shape[0],0:a.shape[1]];scr=(X>=30)&(X<420)&(Y>=616)&(Y<822);box=(X>=45)&(X<171)&(Y>=676)&(Y<756)
    for c in hexs('1d2447','2c4f7a','2b6b45','4fa04a'):a[scr&~box&(a==c).all(2)]=base
    a[box&(a==hexs('1d2447')[0]).all(2)]=base;a[box&(a==hexs('2c4f7a')[0]).all(2)]=hexs('2b6b45')[0]
    return Image.fromarray(a)
P=tidy(conv(p,448,22,.045,40,height=946));P.save('art/debrief/panel.png')
m=Image.new('L',p.size,0);d=ImageDraw.Draw(m)
for x in (96,767):
    pts=[(x-39,113),(x-34,59)]+[((1-t)**2*(x-34)+2*t*(1-t)*x+t*t*(x+34),(1-t)**2*59+2*t*(1-t)*0+t*t*59) for t in np.linspace(0,1,24)]+[(x+39,113)];d.polygon(pts,fill=255)
d.rounded_rectangle((187,35,677,133),24,fill=255)
h=np.array(p.convert('HSV'));h[:,:,0]=(h[:,:,0].astype(int)+round(112/360*256))%256;g=Image.composite(Image.fromarray(h,'HSV').convert('RGB'),p,m)
tidy(conv(g,448,22,.045,40,height=946)).crop((0,0,448,76)).save('art/debrief/top-win.png')
for k in ('win','loss'):conv(Image.open(f'{src}/{k}.png'),155,18,.045,40,height=146).save(f'art/debrief/{k}.png')
