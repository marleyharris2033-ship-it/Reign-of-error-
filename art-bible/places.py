"""The chat backdrops, from Marley's Reign-Dialogue-2-Backgrounds kit (2026-12-24) to the game's palette.
Usage: places.py <folder of the kit's 400 x 400 PNGs>. Writes art/places/<same name>.png.
Backdrops keep finer pixels than the animals on purpose. The court is not redone here: faces.py made it from an earlier kit."""
import glob,os,sys
import cv2,numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from pixelize import PALETTE
OUT=os.path.join(HERE,'..','art','places');os.makedirs(OUT,exist_ok=True)
# In-between shades for backdrops only: without them flat skies, brick and paving break up into speckle.
EXTRA='8c5c74 142434 24646c 6c7434 a4a41c 9c4434 d46c34 b48484 143c4c 945c5c 94eccc 34543c 542c2c 3c94c4 1f6ea0 c45a34'.split()
PAL=np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in list(PALETTE)+EXTRA],np.uint8)
lab=lambda x:cv2.cvtColor(np.ascontiguousarray(x,np.uint8).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.int32)
# nearest palette colour for every 5-bit RGB value, worked out once
cube=np.stack(np.meshgrid(*[np.arange(32)*8+4]*3,indexing='ij'),-1).reshape(-1,3).astype(np.uint8)
P=lab(PAL);NEAR=np.concatenate([((lab(c)[:,None]-P[None])**2).sum(2).argmin(1) for c in np.array_split(cube,16)])
for f in sorted(glob.glob(sys.argv[1]+'/*.png')):
    n=os.path.basename(f);im=np.array(Image.open(f).convert('RGB'))
    if im.shape!=(400,400,3):print('skipped',n,im.shape);continue
    im=cv2.pyrMeanShiftFiltering(im[:,:,::-1].copy(),4,20)[:,:,::-1]
    v=(im>>3).astype(int);idx=NEAR[v[:,:,0]*1024+v[:,:,1]*32+v[:,:,2]].reshape(400,400).astype(np.uint8)
    out=Image.fromarray(idx,'P');out.putpalette(PAL.tobytes());out.save(f'{OUT}/{n}',optimize=True)
