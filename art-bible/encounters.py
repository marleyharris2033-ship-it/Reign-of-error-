"""Who or what Onyx meets at each ? stop, from Marley's Encounter-Chat-Kit (2026-12-24) to the game's palette.
Usage: encounters.py <unzipped kit folder>. Writes art/encounters/<event id>.png (160, stands in the chat) and
art/encounters/icons/<event id>.png (64, beside the name)."""
import glob,os,sys
import cv2,numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from pixelize import PALETTE
KIT,OUT=sys.argv[1],os.path.join(HERE,'..','art','encounters')
PAL=np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in PALETTE],np.uint8)
lab=lambda x:cv2.cvtColor(np.ascontiguousarray(x,np.uint8).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(int)
def snap(rgb):return PAL[((lab(rgb)[:,None]-lab(PAL)[None])**2).sum(2).argmin(1)].reshape(rgb.shape)
os.makedirs(OUT+'/icons',exist_ok=True)
# things rather than characters: the background already shows them, so the game has no picture of them
THINGS={'picnic','puddle','poster','sprinkler','piggy-bank','last-kebab','palm-reader','first-aid','sock-cup','hotline','red-button'}
for src,dst in(('encounters',OUT),('small',OUT+'/icons')):
    for f in sorted(glob.glob(f'{KIT}/{src}/chat-*.png')):
        n=os.path.basename(f)[5:]
        if n in('rat-wedding-bride.png','rat-wedding-groom.png'):continue   # the pair stands together in rat-wedding.png
        if n[:-4] in THINGS:continue
        a=np.array(Image.open(f).convert('RGBA'))
        Image.fromarray(np.dstack([snap(a[:,:,:3]),np.where(a[:,:,3]>127,255,0).astype(np.uint8)]),'RGBA').save(f'{dst}/{n}',optimize=True)
