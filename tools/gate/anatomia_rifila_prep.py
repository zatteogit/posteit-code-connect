#!/usr/bin/env python3
"""Prepara tools/gate/anatomia_rifila.js per use_figma.

    python3 tools/gate/anatomia_rifila_prep.py <id|chiave>...   # oppure --page <Page>

I testi vengono da scratchpad/anatomie/testi-nuovi.json (id per id); i commenti di testa non viaggiano."""
import json, os, sys
R = os.path.join(os.path.dirname(__file__), '..', '..')
T = json.load(open(os.path.join(R, 'scratchpad/anatomie/testi-nuovi.json')))
a = sys.argv[1:]
if a and a[0] == '--page':
    sel = [r for r in T if r['page'] in a[1:]]
else:
    sel = [r for r in T if r['id'] in a or r['key'] in a]
ids = [r['id'] for r in sel]
# un id che testi-nuovi.json non conosce (anatomia nuova) si rifila lo stesso, senza riscrivere testi
ids += [x for x in a if ':' in x and x not in ids and not (a and a[0] == '--page')]
testi = {r['id']: {'desc': r['desc'], 'parts': [{k: p[k] for k in ('tid', 'titolo', 'xid', 'testo')} for p in r['parts']]} for r in sel}
c = open(os.path.join(R, 'tools/gate/anatomia_rifila.js')).read()
c = '\n'.join(l for l in c.split('\n') if not l.startswith('//'))
print(c.replace('__BLOCCHI__', json.dumps(ids)).replace('__TESTI__', json.dumps(testi, ensure_ascii=False)))
print('// %d blocchi' % len(ids), file=sys.stderr)
