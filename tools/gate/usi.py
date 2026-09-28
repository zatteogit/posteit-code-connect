#!/usr/bin/env python3
"""Censimento d'USO delle famiglie sulle bande di pagina, via REST.

Per ogni COMPONENT_SET (o componente sciolto) dice in quali pagine e bande compare, e con
quale combinazione di varianti e property. Serve alle tavole guida (`guide · <famiglia>`):
il capitolo «Uso» si scrive su questi numeri, non a memoria.

    FIGMA_TOKEN=... python3 tools/gate/usi.py > scratchpad/uso/usi.json

Perimetro: la page delle bande (`Pages`), frame `slug · Titolo — banda`. Si conta un'istanza
solo se è AUTORATA: composta in pagina o messa in uno SLOT. Dentro un'INSTANCE si scende solo
per raggiungere i suoi SLOT (a qualunque profondità), come prescrive CLAUDE.md: il resto è il
riflesso della main e non è una scelta di chi compone.
"""
import json, os, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from figma_rest import get, nodi, PAGE_BANDE, RX, FILE_KEY  # noqa: E402

sez = nodi([PAGE_BANDE], depth=2)[PAGE_BANDE]['document']['children']
bande = [(f['id'], f['name']) for s in sez for f in s.get('children', []) if RX.match(f['name'])]
print('bande', len(bande), file=sys.stderr)

uso = collections.defaultdict(lambda: collections.defaultdict(set))  # set -> combinazione -> {pagina}
bandeper = collections.defaultdict(lambda: collections.defaultdict(set))  # set -> pagina -> {banda}
nomi_set = {}


def cam(n, dentro_slot, comps, sets, pagina, banda, radice):
    t = n.get('type')
    if t == 'INSTANCE':
        if dentro_slot or radice:
            cid = n.get('componentId')
            c = comps.get(cid, {})
            sid = c.get('componentSetId')
            nome = sets.get(sid, {}).get('name') if sid else c.get('name')
            if nome and not c.get('remote'):
                props = n.get('componentProperties', {})
                parti = []
                for k, v in sorted(props.items()):
                    if v.get('type') in ('VARIANT', 'BOOLEAN'):
                        parti.append('%s=%s' % (k.split('#')[0], v.get('value')))
                uso[nome][' · '.join(parti)].add(pagina)
                bandeper[nome][pagina].add(banda)
        for c in n.get('children', []):
            cam(c, False, comps, sets, pagina, banda, False)
        return
    if t == 'SLOT':
        for c in n.get('children', []):
            cam(c, True, comps, sets, pagina, banda, False)
        return
    for c in n.get('children', []):
        cam(c, dentro_slot, comps, sets, pagina, banda, radice)


LOTTO = 6
for i in range(0, len(bande), LOTTO):
    lotto = bande[i:i + LOTTO]
    r = get('/files/%s/nodes?ids=%s' % (FILE_KEY, ','.join(b[0] for b in lotto)))
    for bid, nome in lotto:
        nd = r['nodes'][bid]
        m = RX.match(nome)
        pagina, banda = m.group(1).split(' · ')[0], m.group(2)
        # radice=True: ciò che sta nel frame di pagina (fuori da ogni istanza) è autorato
        cam(nd['document'], False, nd.get('components', {}), nd.get('componentSets', {}), pagina, banda, True)
    print('.', end='', file=sys.stderr, flush=True)

out = {}
for s in sorted(uso):
    out[s] = {
        'pagine': len(bandeper[s]),
        'combinazioni': sorted(({'props': k, 'pagine': sorted(v)} for k, v in uso[s].items()), key=lambda x: -len(x['pagine'])),
    }
json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
print('\nfamiglie', len(out), file=sys.stderr)
