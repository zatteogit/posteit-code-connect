#!/usr/bin/env python3
"""Firma 1-D delle FASCE dipinte, letta dai due PNG con la STESSA definizione.

Perche' dai PNG e non dai due alberi: fra kit e Figma non esiste una
corrispondenza nodo-elemento, e il confronto delle ALTEZZE non vede come lo
spazio e' distribuito DENTRO una fascia — una banda alta uguale col testo 8px
piu' in basso passa ogni cancello numerico.

Per ogni riga y si guarda una striscia orizzontale (esclusi i bordi laterali) e
si dice se la riga e' UNIFORME (una sola tinta) e quale. Le transizioni fra
tinte sono i bordi delle fasce. Le righe non uniformi sono contenuto: la prima
e l'ultima dentro una fascia dicono dove comincia e finisce l'inchiostro.

UN LIVELLO DI SCARTO NON E' UN DIFETTO. Il fondo pagina e' `#FDFDFD` dichiarato
(253/255 esatti nel token `color/gray/99`), e l'export di Figma lo rende **252**.
E' la stessa classe gia' decisa dall'utente per l'ombra al 5% — «conta il kit»,
quindi il token resta giusto e a divergere e' il rasterizzatore. Per questo le
tinte si confrontano con una tolleranza di 1 livello: senza, ogni corsa
riporterebbe l'intero fondo pagina come difetto e nasconderebbe quelli veri.

USO: fasce_png.py kit.png figma.png [--tol 6] [--da Y] [--a Y]
"""
import sys
from PIL import Image

def firma(path, tol, da, a):
    im = Image.open(path).convert('RGB')
    w, h = im.size
    px = im.load()
    x0, x1 = int(w * 0.02), int(w * 0.98)
    passo = max(1, (x1 - x0) // 60)
    out = []
    for y in range(max(0, da), min(h, a if a else h)):
        c0 = px[x0, y]
        uniforme = True
        for x in range(x0, x1, passo):
            c = px[x, y]
            if abs(c[0]-c0[0]) > tol or abs(c[1]-c0[1]) > tol or abs(c[2]-c0[2]) > tol:
                uniforme = False; break
        out.append(c0 if uniforme else None)
    return out, w, h

def bande(f, off):
    """comprime la firma in bande: (y0, y1, tinta|CONTENUTO)"""
    res, cur, y0 = [], 'INIT', 0
    for i, c in enumerate(f):
        k = 'contenuto' if c is None else '#%02x%02x%02x' % c
        if k != cur:
            if cur != 'INIT': res.append((y0 + off, i + off, cur))
            cur, y0 = k, i
    res.append((y0 + off, len(f) + off, cur))
    return res

def vicine(a, b):
    """due tinte a un livello di distanza sono la stessa tinta (v. cappello)"""
    if a == b: return True
    if not (a.startswith('#') and b.startswith('#')): return False
    ca = [int(a[i:i+2], 16) for i in (1, 3, 5)]
    cb = [int(b[i:i+2], 16) for i in (1, 3, 5)]
    return all(abs(x - y) <= 1 for x, y in zip(ca, cb))


def uguali(bk, bg, i):
    if i >= len(bk) or i >= len(bg): return False
    return vicine(bk[i][2], bg[i][2]) and bk[i][0] == bg[i][0] and bk[i][1] == bg[i][1]


if __name__ == '__main__':
    a = sys.argv
    tol = int(a[a.index('--tol')+1]) if '--tol' in a else 6
    da = int(a[a.index('--da')+1]) if '--da' in a else 0
    fine = int(a[a.index('--a')+1]) if '--a' in a else 0
    fk, wk, hk = firma(a[1], tol, da, fine)
    fg, wg, hg = firma(a[2], tol, da, fine)
    bk, bg = bande(fk, da), bande(fg, da)
    print(f'  kit {wk}x{hk}  figma {wg}x{hg}   (finestra {da}..{fine or min(hk,hg)})')
    print(f'  {"KIT":<34} {"FIGMA":<34}')
    for i in range(max(len(bk), len(bg))):
        s = f'{bk[i][0]}..{bk[i][1]} {bk[i][2]}' if i < len(bk) else ''
        t = f'{bg[i][0]}..{bg[i][1]} {bg[i][2]}' if i < len(bg) else ''
        seg = '' if uguali(bk, bg, i) else '   <<<'
        print(f'  {s:<34} {t:<34}{seg}')
