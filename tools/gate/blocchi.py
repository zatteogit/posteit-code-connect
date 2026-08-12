#!/usr/bin/env python3
"""Confronto a blocchi 8x8 fra due PNG alla STESSA scala.

Perche' a blocchi e non al pixel: i due rasterizzatori (Chromium e Figma)
antialiasano il testo in modo diverso, quindi un diff al pixel accende ogni
glifo e non discrimina. La media su 8x8 assorbe l'antialiasing e lascia
accese le differenze di FORMA (un blocco spostato, un colore diverso, un
elemento assente).

USO: blocchi.py kit.png figma.png [soglia]
  soglia = differenza media per canale sopra la quale il blocco e' "acceso"
           (default 12 su 255).

Stampa: percentuale di blocchi accesi, e le BANDE orizzontali dove si
concentrano — che e' l'informazione che serve per sapere dove misurare.
"""
import sys
from PIL import Image

def carica(p):
    """⚠ `convert('RGB')` da solo trasforma la TRASPARENZA IN NERO.

    Gli scatti di Figma escono RGBA, e un frame di pagina senza fondo esporta
    alpha 0: convertito a RGB diventa un rettangolo nero, e il confronto accende
    l'intera banda con picco ~230 — un difetto enorme, inventato dallo
    strumento. (Successo su `form-02`: 69 % di blocchi diversi a xs, e la pagina
    era corretta al pixel in altezza.) Chromium invece appiattisce gia' su
    bianco, quindi il difetto e' asimmetrico e si vede da un lato solo.

    Qui si compone sopra il BIANCO, che e' il fondo del `body` nel kit.
    """
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        im = im.convert('RGBA')
        fondo = Image.new('RGBA', im.size, (255, 255, 255, 255))
        im = Image.alpha_composite(fondo, im)
    return im.convert('RGB')

def main():
    a_p, b_p = sys.argv[1], sys.argv[2]
    soglia = float(sys.argv[3]) if len(sys.argv) > 3 else 12.0
    a, b = carica(a_p), carica(b_p)
    W = min(a.width, b.width)
    H = min(a.height, b.height)
    if (a.width, a.height) != (b.width, b.height):
        print(f"  ⚠ scatole diverse: {a.size} vs {b.size} — confronto sul comune {W}x{H}")
    a = a.crop((0, 0, W, H)); b = b.crop((0, 0, W, H))
    B = 8
    nx, ny = W // B, H // B
    ap, bp = a.load(), b.load()
    righe = []
    accesi = 0
    for by in range(ny):
        acc_riga = []
        for bx in range(nx):
            s = 0
            for y in range(by * B, by * B + B):
                for x in range(bx * B, bx * B + B):
                    pa, pb = ap[x, y], bp[x, y]
                    s += abs(pa[0] - pb[0]) + abs(pa[1] - pb[1]) + abs(pa[2] - pb[2])
            d = s / (B * B * 3)
            if d >= soglia:
                acc_riga.append((bx, round(d, 1)))
        accesi += len(acc_riga)
        righe.append(acc_riga)
    tot = nx * ny
    print(f"  blocchi accesi {accesi}/{tot} = {100*accesi/tot:.2f}%  (soglia {soglia})")
    # bande contigue di righe con almeno un blocco acceso
    bande = []
    y0 = None
    for i, r in enumerate(righe):
        if r and y0 is None:
            y0 = i
        elif not r and y0 is not None:
            bande.append((y0, i - 1)); y0 = None
    if y0 is not None:
        bande.append((y0, ny - 1))
    for (i0, i1) in bande:
        n = sum(len(righe[i]) for i in range(i0, i1 + 1))
        xs = [bx for i in range(i0, i1 + 1) for bx, _ in righe[i]]
        picco = max((d for i in range(i0, i1 + 1) for _, d in righe[i]), default=0)
        print(f"    y {i0*B:>5}..{i1*B+B-1:<5} blocchi {n:>5}  x {min(xs)*B}..{max(xs)*B+B-1}  picco {picco}")

main()
