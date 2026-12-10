import json, numpy as np, cv2, os, sys
from PIL import Image
def rl(c):
    c=np.asarray(c,float)/255; c=np.where(c<=0.03928,c/12.92,((c+0.055)/1.055)**2.4); return 0.2126*c[...,0]+0.7152*c[...,1]+0.0722*c[...,2]
lime=rl((226,234,96)); soft=rl((244,242,236))
out, bgp, rim = sys.argv[1], sys.argv[2], int(sys.argv[3])
bx=json.load(open(out+'.boxes.json')); bg=np.asarray(Image.open(bgp).convert('RGB')).astype(np.float32); L=rl(bg)
print(out, Image.open(out).size, os.path.getsize(out),'bytes')
for k,b in bx.items():
    if k=='logo': continue
    X0,Y0,X1,Y1=[int(round(v)) for v in b]
    if k=='h2': Y1=min(Y1,rim)          # below the rim the line is meant to sit behind the glass
    r=L[Y0:Y1,X0:X1]; hi=np.percentile(r,95); c=soft if k.startswith('b') else lime
    print(f"  {k:10s} worst contrast {(c+.05)/(hi+.05):.2f}:1")
