"""Provini degli scatti per campo di stress-vetrina.mjs: scatti/provino-<w>-<a|b>.png.
   python3 scratchpad/campi-boxati/provino.py"""
from PIL import Image, ImageDraw
import glob, os, sys
CART = sys.argv[1] if len(sys.argv) > 1 else 'vetrina'   # vetrina | vetrina-zoom | vetrina-testo2 | combo
QUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scatti')
for w, cols in (('1440', 3), ('640', 3), ('414', 4), ('320', 4)):
    fs = sorted(glob.glob(f'{QUI}/{CART}/{w}-*.png'))
    if not fs: continue
    ims = [Image.open(f) for f in fs]; cw = max(i.width for i in ims) + 16
    coppie = list(zip(fs, ims))
    for part, chunk in (('a', coppie[:19]), ('b', coppie[19:])):
        rows = [chunk[i:i + cols] for i in range(0, len(chunk), cols)]
        H = sum(max(im.height for _, im in r) + 28 for r in rows)
        sheet = Image.new('RGB', (cw * cols, H), 'white'); d = ImageDraw.Draw(sheet); y = 0
        for r in rows:
            for k, (f, im) in enumerate(r):
                d.text((k * cw + 4, y + 4), os.path.basename(f), fill='red'); sheet.paste(im, (k * cw + 8, y + 22))
            y += max(im.height for _, im in r) + 28
        sheet.save(f'{QUI}/provino-{CART}-{w}-{part}.png')
