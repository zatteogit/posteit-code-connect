#!/usr/bin/env python3
"""Confronto dello stress test di larghezza: base contro stato, per una banda.

    python3 tools/gate/stress_confronto.py <base.json> <stato.json> <kit.json> <larghezza_base> <larghezza_stato>

- SBORDI NUOVI: percorsi presenti nello stato e assenti nella base (le decorazioni volute ci sono in tutte e due).
- ALTEZZE: crescita della banda Figma contro crescita del documento nel kit, fra le stesse due larghezze.
"""
import json, sys, collections, re
base, stato, kit = (json.load(open(a)) for a in sys.argv[1:4])
lb, ls = sys.argv[4], sys.argv[5]
ALIAS = {'index': 'myposte-index', 'bpol/conti': 'conti', 'bpol/carte': 'carte'}
def slug(n):
    return re.split(r' · | — ', n)[0]
nuovi = collections.Counter(); es = {}
righe = []
for nome, s in stato.items():
    b = base.get(nome)
    if not b:
        continue
    pb = {x[0] for x in b['sbordi']}
    for x in s['sbordi']:
        if x[0] not in pb:
            k = (x[0].split('/')[-1].split('#')[0][:40], x[1])
            nuovi[k] += 1; es.setdefault(k, (slug(nome), x[0][-110:], x[2], x[3], x[4]))
    sl = slug(nome); k = kit['ris'].get(ALIAS.get(sl, sl))
    df = s['h'] - b['h']
    dk = (k[ls]['doc'] - k[lb]['doc']) if k and ls in k and lb in k else None
    righe.append((sl, round(df, 2), dk, None if dk is None else round(df - dk, 2)))
print('SBORDI NUOVI: %d' % sum(nuovi.values()))
for k, n in nuovi.most_common(40):
    print('  %3d  %-42s %s' % (n, '%s (%s)' % k, es[k]))
print('\nALTEZZE (figma Δ, kit Δ, scarto):')
ok = sum(1 for r in righe if r[3] is not None and abs(r[3]) <= 1)
print('  entro 1px: %d su %d' % (ok, len(righe)))
for r in sorted(righe, key=lambda r: -abs(r[3] or 0))[:25]:
    print('  %-32s figma %9s  kit %9s  scarto %9s' % r)
