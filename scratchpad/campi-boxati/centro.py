from PIL import Image
import sys
im=Image.open(sys.argv[1]).convert('RGB'); W,H=im.size; s=W/18
pts=[(x,y) for y in range(H) for x in range(W) if min(im.getpixel((x,y)))>200 and ((x+.5)/s-9)**2+((y+.5)/s-9)**2 < 7.5**2]
xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
print('scatola inchiostro: centro dal centro del pomello %.2f, %.2f px | ingombro %.2f×%.2f' % ((min(xs)+max(xs))/2/s-9,(min(ys)+max(ys))/2/s-9,(max(xs)-min(xs))/s,(max(ys)-min(ys))/s))
