#!/usr/bin/env python3
"""PASSO 5 del ciclo per schermata: ritaglia le REGIONI ancora accese e le
affianca, kit sopra e Figma sotto, in un unico foglio da guardare.

Perche' esiste: il diff a blocchi dice *quanto* e *dove*, mai *che cosa*. Una
schermata si dichiara chiusa solo quando ogni regione accesa e' stata
classificata — antialiasing di testo, segnaposto dichiarato della library, o
geometria interna di un vettore remoto — e per classificarla bisogna guardarla.
Farlo a mano costa un ritaglio per regione; qui ne esce uno solo.

Le regioni si costruiscono unendo i blocchi 8x8 accesi che si toccano
(componenti connesse a 8 vicini), e si ordinano per SOMMA della differenza, non
per area: una banda larga e tenue e' antialiasing, una piccola e satura e' un
difetto. La somma le mette nell'ordine giusto.

⚠ La trasparenza si compone su BIANCO, come in `blocchi.py`: un frame di pagina
senza fondo esporta alpha 0 e `convert('RGB')` lo renderebbe nero.

USO: regioni.py kit.png figma.png out.png [--n=8] [--soglia=12]
"""
import sys
from PIL import Image, ImageDraw

B = 8


def carica(p):
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        im = im.convert('RGBA')
        im = Image.alpha_composite(Image.new('RGBA', im.size, (255, 255, 255, 255)), im)
    return im.convert('RGB')


def main():
    kp, fp, outp = sys.argv[1], sys.argv[2], sys.argv[3]
    arg = lambda k, d: next((float(a.split('=')[1]) for a in sys.argv[4:] if a.startswith('--' + k + '=')), d)
    N, soglia = int(arg('n', 8)), arg('soglia', 12)
    k, f = carica(kp), carica(fp)
    W, H = min(k.width, f.width), min(k.height, f.height)
    k, f = k.crop((0, 0, W, H)), f.crop((0, 0, W, H))
    kx, fx = k.load(), f.load()
    nx, ny = W // B, H // B
    val = [[0] * nx for _ in range(ny)]
    for by in range(ny):
        for bx in range(nx):
            s = 0
            for y in range(by * B, by * B + B):
                for x in range(bx * B, bx * B + B):
                    a, b = kx[x, y], fx[x, y]
                    s += abs(a[0] - b[0]) + abs(a[1] - b[1]) + abs(a[2] - b[2])
            val[by][bx] = s / (B * B * 3)
    # componenti connesse fra i blocchi accesi
    visto = [[False] * nx for _ in range(ny)]
    regioni = []
    for by in range(ny):
        for bx in range(nx):
            if visto[by][bx] or val[by][bx] < soglia:
                continue
            pila, celle = [(by, bx)], []
            visto[by][bx] = True
            while pila:
                y0, x0 = pila.pop()
                celle.append((y0, x0))
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        y1, x1 = y0 + dy, x0 + dx
                        if 0 <= y1 < ny and 0 <= x1 < nx and not visto[y1][x1] and val[y1][x1] >= soglia:
                            visto[y1][x1] = True
                            pila.append((y1, x1))
            ys = [c[0] for c in celle]; xs = [c[1] for c in celle]
            regioni.append({
                'somma': sum(val[c[0]][c[1]] for c in celle),
                'picco': max(val[c[0]][c[1]] for c in celle),
                'n': len(celle),
                'box': (min(xs) * B, min(ys) * B, (max(xs) + 1) * B, (max(ys) + 1) * B),
            })
    regioni.sort(key=lambda r: -r['somma'])
    scelte = regioni[:N]
    print(f'{len(regioni)} regioni accese; le prime {len(scelte)} per somma:')
    for i, r in enumerate(scelte, 1):
        x0, y0, x1, y1 = r['box']
        print(f'  {i:2d}  x {x0}..{x1}  y {y0}..{y1}  ({x1-x0}x{y1-y0})  blocchi {r["n"]:4d}  picco {r["picco"]:.0f}  somma {r["somma"]:.0f}')
    if not scelte:
        print('  nessuna: la schermata passa il passo 5 senza residui da leggere')
        return

    # foglio: per ogni regione, kit sopra e Figma sotto, con 12px di contesto
    M, GAP, ETIC = 12, 18, 22
    tagli = []
    for i, r in enumerate(scelte, 1):
        x0, y0, x1, y1 = r['box']
        x0, y0 = max(0, x0 - M), max(0, y0 - M)
        x1, y1 = min(W, x1 + M), min(H, y1 + M)
        tagli.append((i, r, k.crop((x0, y0, x1, y1)), f.crop((x0, y0, x1, y1)), (x0, y0)))
    larg = max(t[2].width for t in tagli) + 16
    alt = sum(ETIC + t[2].height * 2 + 4 + GAP for t in tagli) + 8
    foglio = Image.new('RGB', (larg, alt), (255, 255, 255))
    d = ImageDraw.Draw(foglio)
    y = 4
    for i, r, ck, cf, (x0, y0) in tagli:
        d.text((8, y + 4), f'#{i}  x{x0} y{y0}  {ck.width}x{ck.height}  picco {r["picco"]:.0f}  — sopra KIT, sotto FIGMA', fill=(200, 0, 0))
        y += ETIC
        foglio.paste(ck, (8, y)); y += ck.height + 2
        d.line([(8, y), (8 + ck.width, y)], fill=(255, 0, 0))
        y += 2
        foglio.paste(cf, (8, y)); y += cf.height + GAP
    foglio.save(outp)
    print(f'\nfoglio: {outp}  ({foglio.width}x{foglio.height})')


main()
