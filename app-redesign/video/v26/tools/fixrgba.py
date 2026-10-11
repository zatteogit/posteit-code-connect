import sys,os
from PIL import Image
for d in sys.argv[1:]:
    n=0
    for f in sorted(os.listdir(d)):
        if not f.endswith('.png') or 'tmp' in f: continue
        p=os.path.join(d,f)
        with Image.open(p) as im: m=im.mode
        if m!='RGBA': Image.open(p).convert('RGBA').save(p); n+=1
    print(d,'convertiti',n)
