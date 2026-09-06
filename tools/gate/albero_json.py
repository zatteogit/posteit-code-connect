"""Stampa l'albero di una sonda DOM (scratchpad/uiform-fs*.json) in forma leggibile.

    python3 tools/gate/albero_json.py scratchpad/uiform-fs3.json 414 5

Il terzo argomento e' la profondita'. Senza, scende tutto.
"""
import json, sys

f = sys.argv[1]
bande = sys.argv[2].split(',') if len(sys.argv) > 2 else ['414', '768', '1024', '1334']
dmax = int(sys.argv[3]) if len(sys.argv) > 3 else 99
d = json.load(open(f))

def dump(n, ind):
    cls = n.get('cls') or ''
    if not isinstance(cls, str):
        cls = ''
    s = (f"{'  '*ind}{n['tag']}.{cls[:40]} y={n['y']} x={n['x']} {n['w']}×{n['h']}"
         f" m{n['mar']} p{n['pad']} {n['disp'][:12]} {n['fs']}/{n['lh']} fw={n['fw']}")
    if n.get('txt'):
        s += f" «{n['txt'][:60]}»"
    print(s)
    if ind < dmax:
        for c in (n.get('figli') or []):
            dump(c, ind + 1)

for W in bande:
    print('=========', W, 'h =', d[W]['h'])
    dump(d[W], 0)
