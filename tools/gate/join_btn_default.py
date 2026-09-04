#!/usr/bin/env python3
"""JOIN kit <-> Figma dei `.btn-default`: chi ha il padding orizzontale sbagliato.

PERCHE' ESISTE. Il kit ha TRE padding e a sceglierli non e' solo la classe ma la
POSIZIONE (`.btn + .btn-xs.btn-default`, regola sul fratello adiacente). Figma li
porta come valori dell'asse `Margin` (none=0, default=4, responsive=8). Un padding
sbagliato qui NON muove nessuna altezza: cambia solo la larghezza, quindi e'
invisibile alle 200 altezze, alle fasce e quasi al diff a blocchi.

IL JOIN SONO LE COORDINATE. I frame Figma sono renderizzati alle larghezze del kit,
quindi x/y relativi al frame coincidono alla cifra (verificato il 27/08 sulle
etichette di `link`). Costo = 10*|dy| + |dx|, con |dy| <= 8.
"""
import json, collections, sys

BANDA = {'xs': 414, 'sm': 768, 'md': 1024, 'lg': 1334}
# lo slug del ciclo non e' il nome del frame (v. CLAUDE.md)
SLUG = {'bpol/carte': 'carte', 'bpol/conti': 'conti', 'index': 'myposte-index'}
# menu-detail e' uno STATO dinamico (drilldown livello 2): non sta in pagine.tsv,
# quindi non ha un lato kit da confrontare. Esclusione dichiarata.
FUORI = {'menu-detail'}

def caso(r):
    c = r['cls'].split()
    if 'btn-responsive' in c or 'btn-xs-responsive' in c: return 'responsive'
    if 'btn-xs' in c: return 'dopo' if r['fratelloBtn'] else 'solo'
    return 'base'

# Il confronto e' sul padX EFFETTIVO, non sul nome del caso: `.btn-responsive`
# a md/lg cade sul `.btn-default` base (padX 24, h 52), cioe' e' `Size=default`.
# Un predicato che mappa caso->Margin accusa 10 istanze corrette.
PADX = {'none': 0, 'default': 4, 'responsive': 8}          # per Size=xs
def atteso(k):
    """(Size, Margin) che il kit chiede, dal padding e dall'altezza RESI."""
    if k['padX'] == 24: return ('default', 'default')       # 2px 24px, h 52
    for m, v in PADX.items():
        if abs(k['padX'] - v) < 0.5: return ('xs', m)
    return (None, None)

kit = json.load(open('scratchpad/btn-default-padding.json'))['righe']
kit = [r for r in kit if 'btn-link' not in r['cls'].split()]

fig = []
for l in open('scratchpad/btn-default/figma.tsv').read().strip().split('\n')[1:]:
    p = l.split('\t')
    fig.append(dict(slug=SLUG.get(p[0], p[0]), banda=p[1], fam=p[2], Size=p[3], Margin=p[4],
                    x=float(p[5]), y=float(p[6]), w=float(p[7]), h=float(p[8]), lbl=p[9], id=p[10]))

righe, orfaniF, orfaniK = [], [], []
for slug in sorted({f['slug'] for f in fig} | {r['pagina'] for r in kit}):
    if slug in FUORI: continue
    for banda, L in BANDA.items():
        F = [f for f in fig if f['slug'] == slug and f['banda'] == banda]
        K = [r for r in kit if r['pagina'] == slug and r['larghezza'] == L]
        if not F and not K: continue
        # accoppiamento greedy sul costo minimo
        coppie = sorted(((10*abs(f['y']-k['y']) + abs(f['x']-k['x']), i, j)
                         for i, f in enumerate(F) for j, k in enumerate(K)
                         if abs(f['y']-k['y']) <= 30), key=lambda t: t[0])
        usatiF, usatiK = set(), set()
        for c, i, j in coppie:
            if i in usatiF or j in usatiK: continue
            usatiF.add(i); usatiK.add(j)
            f, k = F[i], K[j]
            aS, aM = atteso(k)
            figPad = 24 if f['Size'] == 'default' else PADX.get(f['Margin'])
            righe.append(dict(slug=slug, banda=banda, costo=round(c, 2), lbl=f['lbl'],
                              kitCaso=caso(k), kitPadX=k['padX'], kitW=k['w'], kitH=k['h'],
                              figMargin=f['Margin'], figPadX=figPad, figW=f['w'], figH=f['h'],
                              figSize=f['Size'], fam=f['fam'], attesoSize=aS, attesoMargin=aM,
                              ok=(f['Size'] == aS and f['Margin'] == aM), id=f['id']))
        orfaniF += [dict(slug=slug, banda=banda, **{x: F[i][x] for x in ('x','y','w','lbl','Margin','fam')})
                    for i in range(len(F)) if i not in usatiF]
        orfaniK += [dict(slug=slug, banda=banda, x=K[j]['x'], y=K[j]['y'], w=K[j]['w'],
                         testo=K[j]['testo'], caso=caso(K[j])) for j in range(len(K)) if j not in usatiK]

json.dump(dict(righe=righe, orfaniFigma=orfaniF, orfaniKit=orfaniK),
          open('scratchpad/btn-default/join.json', 'w'), indent=1, ensure_ascii=False)

print(f'abbinati {len(righe)} | orfani Figma {len(orfaniF)} | orfani kit {len(orfaniK)}')
div = [r for r in righe if not r['ok']]
print(f'\nDIVERGENTI: {len(div)} su {len(righe)}')
per = collections.Counter((r['slug'], r['banda']) for r in div)
for (s, b), n in sorted(per.items()):
    print(f'  {s:26} {b:3} {n}')
print('\nper transizione (figma Size/Margin -> kit):')
for k, n in collections.Counter((f"{r['figSize']}/{r['figMargin']}", f"{r['attesoSize']}/{r['attesoMargin']}") for r in div).most_common():
    print(f'  {k[0]:20} -> {k[1]:20} {n}   (padX {"" if not n else ""})')
print('\ndettaglio:')
for r in sorted(div, key=lambda r: (r['slug'], r['banda'])):
    print(f"  {r['slug']:24} {r['banda']:3} «{r['lbl'][:22]:22}» kit padX={r['kitPadX']} h={r['kitH']} w={r['kitW']:7} | "
          f"figma {r['figSize']}/{r['figMargin']} padX={r['figPadX']} w={r['figW']:7} -> {r['attesoSize']}/{r['attesoMargin']}")
