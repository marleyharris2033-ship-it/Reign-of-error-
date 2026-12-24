"""Sid's Garden Clearance kit conversion (Marley's Sids-Garden-Shed.zip). python3 art-bible/shed.py <kit dir>
Sid's shed at 448 wide on the palette (two art pixels per game pixel), and the 60 designs twice: at the exact size they
stand on the lawn (same pixel size as the garden buildings) and at 84 px for the catalogue. Hard alpha, plum outline."""
import sys,os,re,json,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean3 import conv
INK=(48,24,50)
def grow(m):
    p=np.pad(m,1);return p[1:-1,1:-1]|p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:]
def item(im,size,ncol):
    """im: square RGBA. The art fills size-2 so the outline fits inside size."""
    n=size-2;flat=Image.new('RGBA',im.size,INK+(255,));flat.alpha_composite(im)
    big=flat.convert('RGB').resize((im.width*2,)*2,Image.NEAREST)
    c=np.array(conv(big,n,ncol,.04,22).convert('RGBA'));a=np.array(im.split()[3].resize((n,n),Image.BOX))>=120
    out=np.zeros((size,size,4),np.uint8);m=np.zeros((size,size),bool);m[1:-1,1:-1]=a
    out[1:-1,1:-1][a]=c[a];edge=grow(m)&~m;out[edge]=INK+(255,);return Image.fromarray(out)
def lawn(i,w,h):return 27 if i==20 else 76 if i==23 else {2:53,3:85,4:111,5:135}[w+h]
if __name__=='__main__':
    src=sys.argv[1];os.makedirs('art/shed',exist_ok=True);cat=json.load(open(src+'/catalogue.json'))
    conv(Image.open(src+'/art/sid.png'),448,30,.035,24).save('art/shed/sid.png')
    shop=Image.new('RGBA',(840,504));small=Image.new('RGBA',(1360,816))
    for q in cat:
        i=q['id'];im=Image.open(f'{src}/art/items/{i}.png').convert('RGBA')
        shop.paste(item(im,84,20),(i%10*84,i//10*84))
        s=lawn(i,q['w'],q['h']);small.paste(item(im,s,18),(i%10*136,i//10*136))
    # the two paths show the tiles they paint (terrain sheet: slab0 and dirt0)
    K=open('isokit.js').read();T=Image.open('sprites/iso/terrain.png').convert('RGBA')
    for i,n in ((50,'slab0'),(51,'dirt0')):
        x,y,w,h=json.loads(re.search('"%s":(\\[[^\\]]*\\])'%n,K).group(1))[1:5];cell=Image.new('RGBA',(84,84));cell.alpha_composite(T.crop((x,y,x+w,y+h)),((84-w)//2,(84-h)//2));shop.paste(cell,(i%10*84,i//10*84))
    shop.save('art/shed/catalogue.png');small.save('art/shed/lawn.png')
