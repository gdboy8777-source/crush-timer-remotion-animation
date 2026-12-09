import sys,glob
from PIL import Image, ImageDraw
fs=sorted(glob.glob('out/still_*.jpg'))
out=sys.argv[1]
W=Image.new('RGB',(4*480,((len(fs)+3)//4)*270))
for k,f in enumerate(fs):
    im=Image.open(f).resize((480,270)); d=ImageDraw.Draw(im); d.text((6,6),f.split('_')[-1][:-4]+'s',fill=(255,255,0))
    W.paste(im,((k%4)*480,(k//4)*270))
W.save(out,quality=78)
