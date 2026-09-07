#!/usr/bin/env python3
"""Rampe di COLONNA del kit: quante combinazioni distinte di larghezza per cella.

Riusa l'albero e la cascata di censimento_ricette.py. Esclude gli artefatti __*.
"""
import os, sys, re
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import censimento_ricette as cr

radice = 'kit_posteit_current'
PAGINE = os.path.join(radice, 'pages')

file_html = []
for cartella, _, nomi in os.walk(radice):
    for nome in nomi:
        if nome.startswith('__'):
            continue
        if nome.endswith(('.shtml', '.html')):
            file_html.append(os.path.join(cartella, nome))

PUSH = re.compile(r"\bcol-(xs|sm|md|lg)-push-(\d+)\b")

def push(classi):
    d = {}
    for b, n in PUSH.findall(classi):
        d[b] = int(n)
    if not d:
        return [0, 0, 0, 0]
    out, cur = [], None
    for b in cr.BANDE:
        if b in d:
            cur = d[b]
        out.append(cur if cur is not None else 0)
    return out

rampe = Counter()
rampe_push = Counter()
pagine_per_rampa = {}

for p in sorted(file_html):
    with open(p, encoding='utf-8', errors='replace') as f:
        testo = f.read()
    a = cr.Albero()
    try:
        a.feed(testo)
    except Exception:
        continue

    def visita(n):
        if 'row' in n.classi.split():
            for c in n.figli:
                if not cr.COL.search(c.classi):
                    continue
                w = cr.larghezze(c.classi)
                ps = push(c.classi)
                extra = ' structure' if 'col-structure' in c.classi.split() else ''
                k = '/'.join(str(x) for x in w) + (' push ' + '/'.join(str(x) for x in ps) if any(ps) else '')
                rampe[k + extra] += 1
                pagine_per_rampa.setdefault(k + extra, set()).add(os.path.basename(p))
        for f2 in n.figli:
            visita(f2)
    visita(a.radice)

tot = sum(rampe.values())
print('celle totali :', tot)
print('rampe distinte:', len(rampe))
print()
cum = 0
for k, n in rampe.most_common(28):
    cum += n
    print(f'{n:5d}  [{100*cum/tot:5.1f}%]  {k:34s}  {len(pagine_per_rampa[k]):3d} file')
