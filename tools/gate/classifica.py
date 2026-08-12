#!/usr/bin/env python3
"""Classifica le 50 schermate per distanza dal kit — e' il modo di SCEGLIERE
la prossima schermata del ciclo, che va scelta con la misura e non a intuito.

Confronta `scratchpad/ciclo-schermate/kit-altezze.tsv` (lato kit, protocollo
`--fermo`) con `figma-altezze.json` (altezze dei 200 frame di pagina).

ATTENZIONE alle tre sezioni che tengono `lg` a 1200 e non a 1334 (Assistenza,
Cerca, Login): il confronto va fatto alla larghezza del FRAME, non alla banda.
Un delta calcolato a 1334 su un frame da 1200 e' un numero senza significato.

USO: python3 tools/gate/classifica.py [--tutte]
"""
import json, sys, os
R = os.path.join(os.path.dirname(__file__), '..', '..')
D = os.path.join(R, 'scratchpad', 'ciclo-schermate')
LG1200 = {'assistenza-home', 'assistenza-chiamaci', 'assistenza-recupero-credenziali',
          'cerca', 'cerca-mappa', 'cerca-mappa-risultati', 'cerca-risultati',
          'cerca-risultati-luoghi', 'cerca-spedizioni', 'login'}

fig = json.load(open(os.path.join(D, 'figma-altezze.json')))
kit = {}
for r in open(os.path.join(D, 'kit-altezze.tsv')):
    n, w, h = r.split()
    kit.setdefault(n, {})[int(w)] = int(h)

righe, mancanti = [], []
for n, f in fig.items():
    lgw = 1200 if n in LG1200 else 1334
    k = kit.get(n, {})
    kv = [k.get(414), k.get(768), k.get(1024), k.get(lgw)]
    if any(v is None for v in kv):
        mancanti.append((n, kv)); continue
    d = [f[i] - kv[i] for i in range(4)]
    righe.append((sum(abs(x) for x in d), n, d, kv, f))
righe.sort()
print('%-34s %-9s %-30s %s' % ('pagina', 'somma|Δ|', 'delta xs/sm/md/lg', 'kit xs/sm/md/lg'))
for s, n, d, kv, f in righe:
    # le altezze Figma sono float (un wrap con bordo chiude su .03): si arrotonda
    # per la stampa, non per il conto — un delta di 0,2 deve restare visibile come 0,2
    fmt = lambda x: f'{x:+.0f}' if abs(x - round(x)) < 0.05 else f'{x:+.2f}'
    print('%-34s %-9s %-30s %s' % (n, f'{s:.0f}' if abs(s - round(s)) < 0.05 else f'{s:.2f}',
                                   '/'.join(fmt(x) for x in d), '/'.join(map(str, kv))))
if mancanti:
    print('\n⚠ senza misura kit (rendere prima gli scatti):')
    for n, kv in mancanti: print('  %-34s %s' % (n, kv))
