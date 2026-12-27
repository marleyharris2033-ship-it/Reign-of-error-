"""Stand-in pictures of Sid's three bins, 96x96, until Marley's drawn ones arrive (prompt sent 2026-12-27; same names, same size, base 6 pixels up).
Usage: bins.py  writes art/bins/<bin>-<closed|rattle|open>.png"""
import os
from PIL import Image,ImageDraw
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art/bins');INK='#301832'
LOOK={'common':('#987289','#c2bbe2','#736985'),'rare':('#375bd2','#5fd3e8','#003c8c'),'legendary':('#ffb632','#ffe593','#ee9b30')}
def outline(im):
    p=im.load();o=im.copy();q=o.load()
    for y in range(96):
        for x in range(96):
            if p[x,y][3]==0 and any(0<=x+a<96 and 0<=y+b<96 and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=(0x30,0x18,0x32,255)
    return o
def bin_(k,how):
    im=Image.new('RGBA',(96,96));d=ImageDraw.Draw(im);m,hi,lo=LOOK[k];dx=2 if how=='rattle' else 0;T=46
    P=lambda pts,c:d.polygon([(x+(dx if y<70 else 0),y) for x,y in pts],fill=c)
    R=lambda a,b,c,e,col:d.rectangle((a,b,c,e),fill=col)
    if how=='open':   # rubbish behind the rim, leaving the middle clear for the prize
        for x,y,c in((22,38,'#4fa04a'),(66,37,'#9c6a43'),(18,24,'#fff3d8'),(74,22,'#4fa04a'),(26,12,'#da2028'),(70,8,'#9c6a43')):R(x,y,x+6,y+5,c);R(x+1,y+1,x+3,y+2,'#fff3d8')
        P([(24,46),(34,38),(62,38),(72,46)],'#493055')
    if how=='rattle':
        P([(23,46),(25,39),(71,36),(73,46)],'#120e21')
        for x in(39,55):R(x,40,x+4,42,'#efe345');R(x+2,41,x+3,42,INK)
    if k=='common':
        P([(23,T),(73,T),(68,89),(28,89)],m);P([(23,T),(31,T),(34,89),(28,89)],hi);P([(65,T),(73,T),(68,89),(62,89)],lo)
        for x in(40,48,56):d.line((x+dx,T+6,x,85),fill=lo)
        R(22+dx,T,74+dx,T+3,hi);R(27,86,69,89,lo);R(18+dx,58,22+dx,66,lo);R(74+dx,58,78+dx,66,lo);P([(48,64),(55,62),(57,68),(50,71)],lo)
    elif k=='rare':
        P([(21,T),(75,T),(70,84),(26,84)],m);P([(21,T),(27,T),(32,84),(26,84)],hi);P([(68,T),(75,T),(70,84),(63,84)],lo)
        R(20+dx,T,76+dx,T+4,lo);R(34,56,62,74,lo);R(36,58,60,72,m)
        for x,h in((38,20),(44,11),(52,27),(59,15)):R(x+dx,T+2,x+3+dx,T+h,'#4fa04a');R(x+dx,T+2,x+dx,T+h-3,'#9bd34e')
        for x in(25,61):d.ellipse((x,78,x+10,89),fill='#493055');R(x+4,82,x+6,85,hi)
    else:
        P([(22,T),(74,T),(66,80),(30,80)],m);P([(22,T),(30,T),(37,80),(30,80)],hi);P([(66,T),(74,T),(66,80),(59,80)],lo)
        R(21+dx,T,75+dx,T+5,'#da2028');R(21+dx,T,75+dx,T+1,'#ff999c');R(30,78,66,82,lo)
        for x in(27,58):R(x,82,x+10,89,m);R(x,82,x+2,87,hi);R(x+3,88,x+3,89,INK);R(x+7,88,x+7,89,INK)
        d.ellipse((41,55,55,69),fill=lo);d.ellipse((43,57,53,67),fill=hi);R(46,60,50,64,'#da2028')
        d.line([(74,50),(80,54),(82,62),(79,69)],fill='#ff999c',width=2)
    def lid(cx,y):
        if k=='common':d.pieslice((cx-27,y-10,cx+27,y+14),180,360,fill=m);R(cx-28,y+1,cx+28,y+4,hi);R(cx-6,y-14,cx+6,y-12,lo);R(cx-6,y-14,cx-4,y-9,lo);R(cx+4,y-14,cx+6,y-9,lo);R(cx-18,y-4,cx-8,y-3,hi)
        elif k=='rare':d.polygon([(cx-29,y+4),(cx-25,y-6),(cx+25,y-6),(cx+29,y+4)],fill=m);R(cx-25,y-6,cx+25,y-4,hi);d.line([(cx+6,y-5),(cx+10,y-1),(cx+7,y+3)],fill=INK);R(cx-29,y+2,cx+29,y+4,lo)
        else:d.pieslice((cx-27,y-12,cx+27,y+14),180,360,fill=m);R(cx-28,y+1,cx+28,y+4,lo);R(cx-18,y-5,cx-8,y-4,hi);d.polygon([(cx-5,y-15),(cx,y-21),(cx+5,y-15),(cx,y-10)],fill='#da2028');R(cx-2,y-17,cx-1,y-15,'#ff999c')
    if how=='closed':lid(48,42)
    elif how=='rattle':lid(51,34)
    else:
        L=Image.new('RGBA',(96,96));keep=d;d=ImageDraw.Draw(L);lid(48,48);L=L.rotate(-22,Image.NEAREST).crop((0,20,96,76));s=L.resize((62,36),Image.NEAREST);im.paste(s,(34,-3) if k!='legendary' else (34,-2),s)
    if k=='common' and how!='open':   # a banana skin over the rim, and two flies
        P([(56,46),(63,46),(65,58),(61,62),(60,52),(57,58),(54,56)],'#efe345')
        for x,y in((12,30),(84,24)):R(x,y,x+1,y+1,INK)
    if k=='rare' and how!='open':R(27+dx,34,29+dx,46,'#fff3d8');[R(24+dx,y,32+dx,y,'#fff3d8') for y in(36,39,42)]
    outline(im).save(os.path.join(OUT,f'{k}-{how}.png'))
for k in LOOK:
    for how in('closed','rattle','open'):bin_(k,how)
