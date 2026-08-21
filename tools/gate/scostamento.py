#!/usr/bin/env python3
"""Per una REGIONE del diff, cerca lo scostamento (dx,dy) che minimizza la differenza.

USO: scostamento.py kit.png figma.png x0 x1 y0 y1 [raggio]

Serve a separare due cause che il diff a blocchi confonde: un testo IDENTICO ma
spostato di un pixel accende la stessa banda di un testo diverso. Se esiste uno
scostamento che porta la differenza quasi a zero, il difetto e' una POSIZIONE;
se nessuno la abbassa, e' contenuto o antialiasing.

Solo PIL: numpy non e' installato in questo container.
"""
import sys
from PIL import Image, ImageChops, ImageStat


def carica(p):
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        im = im.convert('RGBA')
        bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
        im = Image.alpha_composite(bg, im)
    return im.convert('L')


a = carica(sys.argv[1])
b = carica(sys.argv[2])
x0, x1, y0, y1 = (int(v) for v in sys.argv[3:7])
R = int(sys.argv[7]) if len(sys.argv) > 7 else 4
base = a.crop((x0, y0, x1, y1))
out = []
for dy in range(-R, R + 1):
    for dx in range(-R, R + 1):
        sub = b.crop((x0 + dx, y0 + dy, x1 + dx, y1 + dy))
        m = ImageStat.Stat(ImageChops.difference(base, sub)).mean[0]
        out.append((m, dx, dy))
out.sort()
for m, dx, dy in out[:5]:
    print(f'  dx={dx:+d} dy={dy:+d}  diff medio {m:.2f}')
