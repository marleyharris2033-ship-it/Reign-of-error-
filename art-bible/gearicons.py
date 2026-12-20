"""Stand-in icons for gear that has no kit art yet: a paper tag in the build's colour with a short code.
Writes art/victory/<id>.png (64x64) and appends 84px cells to art/sid/items.png in GEAR order. Replace with real icons when Marley sends them."""
from PIL import Image, ImageDraw, ImageFont
import os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
FONT=os.path.join(ROOT,'art-bible/fonts/PressStart2P-Regular.ttf')
INK=(0x30,0x18,0x32,255);CREAM=(0xff,0xf3,0xd8,255)
FAM={'bleed':(0xa6,0x2a,0x4f),'poison':(0x5a,0xc0,0x4a),'fire':(0xff,0x8a,0x3a),'eat':(0xe8,0xa0,0x4a),'swarm':(0xff,0xd2,0x3a),'tank':(0x0a,0x91,0x90),'gen':(0xc2,0xbb,0xe2)}
ITEMS=[('nail','NAIL','bleed'),('apron','APRN','bleed'),('dkebab','KBAB','poison'),('marigolds','MARI','poison'),('jerry','JRRY','fire'),('lighter','LGHT','fire'),('bib','BIB','eat'),('doggy','DBAG','eat'),('scarf','SCRF','swarm'),('whistle','WHSL','swarm'),('shin','SHIN','tank'),('brace','NECK','tank'),('duster','DUST','gen'),('watch','WTCH','gen'),('shoe','SHOE','gen'),('alarm','ALRM','gen'),('bumbag','BUM','gen'),('badge','BDGE','gen'),('pants','PANT','gen'),('popper','POP','gen'),('tray','TRAY','tank'),('puffer','PUFF','tank'),('helmet','HELM','tank'),('duvet','DUVT','tank'),('wheelie','BIN','tank'),('toecaps','TOES','tank'),('plasters','PLST','tank'),('hotwater','HOT','tank'),('mouthguard','GUM','tank'),('box','BOX','tank'),('hivis','VEST','tank'),('bubble','PAD','tank')]
def tag(code,fam):
    im=Image.new('RGBA',(32,32),(0,0,0,0));d=ImageDraw.Draw(im);c=FAM[fam]+(255,)
    d.polygon([(8,3),(24,3),(28,8),(28,28),(4,28),(4,8)],fill=INK)
    d.polygon([(9,4),(23,4),(27,9),(27,27),(5,27),(5,9)],fill=CREAM)
    d.rectangle([5,20,27,27],fill=c)
    d.rectangle([15,6,17,8],fill=INK);d.line([(16,0),(16,5)],fill=INK)
    big=im.resize((64,64),Image.NEAREST);d=ImageDraw.Draw(big)
    f=ImageFont.truetype(FONT,8 if len(code)<=3 else 8)
    w=d.textlength(code,font=f)
    if w>42:  # four letters: two rows of two
        for i,row in enumerate((code[:2],code[2:])):
            w2=d.textlength(row,font=f);d.text((32-w2/2+1,20+i*10),row,font=f,fill=INK)
    else:d.text((32-w/2+1,25),code,font=f,fill=INK)
    px=big.load()
    for y in range(64):
        for x in range(64):
            p=px[x,y]
            if 0<p[3]<255 or (p[3]==255 and p not in (INK,CREAM,c)):
                px[x,y]=INK if sum(p[:3])<3*150 else CREAM   # no anti-aliasing
    return big
if __name__=='__main__':
    sheet=Image.open(os.path.join(ROOT,'art/sid/items.png')).convert('RGBA')
    base=sheet.crop((0,0,11*84,84))
    out=Image.new('RGBA',((11+len(ITEMS))*84,84),(0,0,0,0));out.paste(base,(0,0))
    for i,(id_,code,fam) in enumerate(ITEMS):
        t=tag(code,fam);t.save(os.path.join(ROOT,'art/victory',id_+'.png'))
        out.paste(t,((11+i)*84+10,14))
    out.save(os.path.join(ROOT,'art/sid/items.png'));print(out.size)
