#!/usr/bin/env python3
"""Affianca lo scatto del kit e quello del frame Figma della STESSA pagina e
banda, e taglia il risultato in riquadri leggibili.

È il lato meccanico del cancello visivo (SHOWCASE §4-ter passo 8). Non emette
verdetti: produce l'immagine su cui il verdetto si dà.

DUE SCELTE CHE SONO IL CONTENUTO DEL FILE

1. **Si affianca a scala 1, poi si riduce l'insieme.** Ridurre i due lati a
   larghezze diverse renderebbe non confrontabili le proporzioni, ed è l'errore
   che fa sembrare «più stretta» una colonna che è identica.
2. **Si taglia in verticale con sovrapposizione.** Una pagina alta 11.000px
   ridotta a un'immagine sola perde qualunque dettaglio; i riquadri con 120px di
   ricoprimento evitano che un blocco cada esattamente sul taglio.

I due lati hanno altezze diverse per costruzione (è ciò che si sta misurando):
il riquadro n mostra la STESSA fascia di pixel dei due, quindi dopo il primo
scarto i contenuti non sono più allineati. Va letto come «che cosa c'è, in che
ordine», non come una sovrapposizione.

USO: python3 tools/gate/affianca.py --kit DIR --figma DIR --out DIR [--pagine a,b]
"""
import argparse, os, sys
from PIL import Image, ImageDraw

ap = argparse.ArgumentParser()
ap.add_argument('--kit', required=True); ap.add_argument('--figma', required=True)
ap.add_argument('--out', required=True); ap.add_argument('--pagine', default='')
ap.add_argument('--bande', default='xs,sm,md,lg')
ap.add_argument('--larghezza-riquadro', type=int, default=1500)
ap.add_argument('--altezza-riquadro', type=int, default=1150)
ap.add_argument('--ricoprimento', type=int, default=120)
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
LARG = {'xs': 414, 'sm': 768, 'md': 1024, 'lg': 1334}
LG1200 = {'assistenza-home','assistenza-chiamaci','assistenza-recupero-credenziali',
          'cerca','cerca-mappa','cerca-mappa-risultati','cerca-risultati',
          'cerca-risultati-luoghi','cerca-spedizioni','login'}
pagine = a.pagine.split(',') if a.pagine else sorted({f.rsplit('-',1)[0] for f in os.listdir(a.figma) if f.endswith('.png')})
fatti, saltati = [], []
for p in pagine:
    for b in a.bande.split(','):
        w = 1200 if (b == 'lg' and p in LG1200) else LARG[b]
        fk = os.path.join(a.kit, f'{p}-{w}.png'); ff = os.path.join(a.figma, f'{p}-{b}.png')
        if not os.path.exists(fk) or not os.path.exists(ff):
            saltati.append((p, b, 'kit' if not os.path.exists(fk) else 'figma')); continue
        K, F = Image.open(fk).convert('RGB'), Image.open(ff).convert('RGB')
        GAP, TOP = 24, 34
        W = K.width + GAP + F.width
        H = max(K.height, F.height) + TOP
        C = Image.new('RGB', (W, H), (210, 210, 214))
        C.paste(K, (0, TOP)); C.paste(F, (K.width + GAP, TOP))
        scala = a.larghezza_riquadro / W if W > a.larghezza_riquadro else 1.0
        if scala < 1.0:
            C = C.resize((int(W * scala), int(H * scala)), Image.LANCZOS)
        # fascia di intestazione con le etichette
        d = ImageDraw.Draw(C)
        d.rectangle([0, 0, C.width, int(TOP * scala)], fill=(24, 24, 28))
        d.text((6, 8), f'KIT  {p} @{w}px  h={K.height}', fill=(255, 255, 255))
        d.text((int((K.width + GAP) * scala) + 6, 8), f'FIGMA  {p} — {b}  h={F.height}', fill=(120, 220, 255))
        passo = a.altezza_riquadro - a.ricoprimento
        n = max(1, (C.height + passo - 1) // passo)
        for i in range(n):
            y0 = i * passo; y1 = min(C.height, y0 + a.altezza_riquadro)
            if y1 - y0 < 60 and i > 0: break
            C.crop((0, y0, C.width, y1)).save(os.path.join(a.out, f'{p}-{b}-{i+1:02d}.png'))
        fatti.append((p, b, n, K.height, F.height, round(scala, 3)))
print(f'{len(fatti)} confronti, {sum(f[2] for f in fatti)} riquadri')
for p, b, m in saltati: print(f'  SALTATO {p} {b}: manca lo scatto {m}', file=sys.stderr)
