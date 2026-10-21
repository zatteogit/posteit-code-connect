from PIL import Image; import os
im=Image.open(os.environ['S']+'/spunta.png').convert('RGB'); s=8
# pomello acceso: left 12, top 2, 14x14 -> centro (19,9)
pts=[(x,y) for y in range(im.size[1]) for x in range(12*s,26*s) if (lambda p: p[2]>120 and p[0]<120)(im.getpixel((x,y))) and ((x+.5)/s-19)**2+((y+.5)/s-9)**2<6.5**2]
xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
print('centro inchiostro dal centro: %.2f, %.2f | ingombro %.2f x %.2f' % ((min(xs)+max(xs)+1)/2/s-19,(min(ys)+max(ys)+1)/2/s-9,(max(xs)-min(xs)+1)/s,(max(ys)-min(ys)+1)/s))
