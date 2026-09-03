#!/usr/bin/env python3
"""Confronto quantitativo fra lo scatto del kit e quello del frame Figma.

Non produce un'immagine da guardare: produce **numeri e riquadri**, per chiudere
il cancello visivo senza affidarsi all'occhio — che in una sola sessione ha
prodotto due falsi positivi (il footer «bianco», i social «resi male»).

PERCHE' A BLOCCHI E NON PER PIXEL. Chromium e il rasterizzatore di Figma non
antialiasano il testo allo stesso modo: un diff per pixel segna **ogni glifo**
e restituisce il 10-15 % di differenza su due pagine identiche. Il confronto
utile media su blocchi di N px: sopravvivono gli scarti di posizione, colore e
presenza, spariscono quelli di resa dei caratteri.

USO: python3 tools/gate/differenza.py kit.png figma.png [--blocco 8] [--soglia 10]
"""
import sys
from PIL import Image

def main():
    ka, fa = sys.argv[1], sys.argv[2]
    B = int(sys.argv[sys.argv.index('--blocco') + 1]) if '--blocco' in sys.argv else 8
    S = int(sys.argv[sys.argv.index('--soglia') + 1]) if '--soglia' in sys.argv else 10
    K = Image.open(ka).convert('RGB'); F = Image.open(fa).convert('RGB')
    W = min(K.width, F.width); H = min(K.height, F.height)
    if (K.width, K.height) != (F.width, F.height):
        print(f'⚠ dimensioni diverse: kit {K.width}×{K.height}, figma {F.width}×{F.height} — confronto sui primi {W}×{H}')
    K = K.crop((0, 0, W, H)); F = F.crop((0, 0, W, H))
    w, h = W // B, H // B
    k = K.resize((w, h), Image.BOX).load(); f = F.resize((w, h), Image.BOX).load()
    diversi = []
    for y in range(h):
        for x in range(w):
            p, q = k[x, y], f[x, y]
            d = max(abs(p[0]-q[0]), abs(p[1]-q[1]), abs(p[2]-q[2]))
            if d > S: diversi.append((x, y, d))
    tot = w * h
    print(f'blocchi {B}×{B}: {len(diversi)} diversi su {tot} ({100*len(diversi)/tot:.2f} %), soglia {S}')
    # raggruppa in regioni per fasce di righe contigue
    per_riga = {}
    for x, y, d in diversi: per_riga.setdefault(y, []).append((x, d))
    reg = []
    for y in sorted(per_riga):
        xs = [x for x, _ in per_riga[y]]
        if reg and y - reg[-1]['y1'] <= 1:
            r = reg[-1]; r['y1'] = y; r['n'] += len(xs)
            r['x0'] = min(r['x0'], min(xs)); r['x1'] = max(r['x1'], max(xs))
            r['dmax'] = max(r['dmax'], max(d for _, d in per_riga[y]))
        else:
            reg.append({'y0': y, 'y1': y, 'n': len(xs), 'x0': min(xs), 'x1': max(xs),
                        'dmax': max(d for _, d in per_riga[y])})
    reg.sort(key=lambda r: -r['n'])
    print(f'{len(reg)} regioni, dalla più estesa (coordinate in px):')
    for r in reg[:10]:
        print(f"   y {r['y0']*B:>5}–{(r['y1']+1)*B:<5} x {r['x0']*B:>5}–{(r['x1']+1)*B:<5}"
              f"  {r['n']:>5} blocchi  scarto max {r['dmax']}")

main()
