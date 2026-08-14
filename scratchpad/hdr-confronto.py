import json, os, sys
ALIAS = {'bpol/conti': 'conti', 'bpol/carte': 'carte', 'index': 'myposte-index'}
figma = {}
for r in open('scratchpad/hdr-figma-logo.tsv'):
    r = r.rstrip('\n')
    if not r: continue
    slug, banda, larg, x, w = r.split('\t')
    if banda != 'xs': continue
    figma[ALIAS.get(slug, slug)] = (float(x), float(w))
righe, ko = [], 0
for p in [l.split('\t')[0] for l in open('scratchpad/pagine.tsv') if l.strip()]:
    f = f'scratchpad/hdr-kit/{p}.json'
    d = json.load(open(f))
    br = d.get('414', {}).get('.navbar-brand', [])
    kx = br[0]['x'] if br else None
    kw = br[0]['w'] if br else None
    fx, fw = figma.get(p, (None, None))
    d_x = None if (kx is None or fx is None) else round(fx - kx, 2)
    if d_x != 0: ko += 1
    righe.append((p, kx, fx, d_x, kw, fw))
print(f"{'pagina':34s} {'kit x':>8s} {'figma x':>8s} {'Δ':>6s}  {'kit w':>6s} {'fig w':>6s}")
for p, kx, fx, dx, kw, fw in righe:
    flag = '' if dx == 0 else '   <<<'
    print(f"{p:34s} {str(kx):>8s} {str(fx):>8s} {str(dx):>6s}  {str(kw):>6s} {str(fw):>6s}{flag}")
print(f"\n50 pagine a xs — fuori tolleranza: {ko}")
