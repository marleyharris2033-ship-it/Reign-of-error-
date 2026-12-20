"""Underground mutation icons (Marley's Underground-Mutations kit, 2026-12-20): ten 256 px icons to 32 px on the palette,
appended to art/menus/dispenser-icons.png as rows 7-8 (slots 48-57). python3 ugmut.py <unpacked kit folder>"""
import sys,os,json,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from clean3 import conv
kit=sys.argv[1];root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));p=root+'/art/menus/dispenser-icons.png'
old=Image.open(p).convert('RGBA').crop((0,0,256,192));out=Image.new('RGBA',(256,256));out.paste(old,(0,0))
for i,(k,v) in enumerate(json.load(open(kit+'/icons.json')).items()):
    im=Image.open(kit+'/'+v['file']).convert('RGBA');bg=Image.new('RGBA',im.size,(40,26,48,255));bg.alpha_composite(im)
    c=conv(bg,32,10,.05,30).convert('RGBA');a=np.array(im.split()[3].resize((32,32),Image.BOX));c=np.array(c);c[...,3]=np.where(a>110,255,0);c[c[...,3]==0]=0
    out.paste(Image.fromarray(c),((48+i)%8*32,(48+i)//8*32));print(48+i,k)
out.save(p)
