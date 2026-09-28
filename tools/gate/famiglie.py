#!/usr/bin/env python3
"""Fotografia delle famiglie di libreria, page per page e sezione per sezione, via REST.

Per ogni sezione: i cartigli (`block — <TIER> · <nome>`), il set che ciascuno ospita con
descrizione e property (tipo, default, valori), e i testi delle anatomie. È la materia prima
delle tavole guida: chi scrive una guida parte da qui e dal censimento d'uso (`usi.py`).

    FIGMA_TOKEN=... python3 tools/gate/famiglie.py > scratchpad/uso/famiglie.json
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from figma_rest import get, FILE_KEY  # noqa: E402

SALTA = {'Cover', 'Indice', 'Foundations', 'Pages'}
RB = re.compile(r'^block — ([A-Z ]+) · (.+)$')

doc = get('/files/%s?depth=1' % FILE_KEY)['document']
out = {}
for p in doc['children']:
    if p['name'] in SALTA or p['name'].startswith('.') or p['name'] == '---':
        continue
    # ⚠ niente `depth`: la REST calcola i `variantOptions` di un set SOLO dalle varianti che rientrano nella profondità
    # letta (28/09: con depth=9 `footer.area` perdeva `funnel`, `link.Icon Position` perdeva `trailing`, e i set di
    # Abstract, più profondi dopo impagina.js, sparivano del tutto)
    r = get('/files/%s/nodes?ids=%s' % (FILE_KEY, p['id']))['nodes'][p['id']]['document']
    sezioni = []
    for s in r.get('children', []):
        if s['name'].startswith(('page-header', 'guide · ')):
            continue
        blocchi = []

        def cam(n, d):
            m = RB.match(n.get('name', ''))
            if m:
                b = {'tier': m.group(1), 'nome': m.group(2), 'id': n['id'], 'set': None, 'testi': []}

                def dentro(x):
                    t = x.get('type')
                    if t in ('COMPONENT_SET', 'COMPONENT') and not b['set']:
                        defs = x.get('componentPropertyDefinitions', {})
                        b['set'] = {'id': x['id'], 'nome': x['name'], 'descrizione': x.get('description', ''),
                                    'varianti': len(x.get('children', [])) if t == 'COMPONENT_SET' else 1,
                                    'property': {k.split('#')[0]: {'tipo': v.get('type'), 'default': v.get('defaultValue'),
                                                                   'valori': v.get('variantOptions')} for k, v in defs.items()}}
                        return
                    if t == 'TEXT' and x.get('characters', '').strip() and len(b['testi']) < 40:
                        b['testi'].append(x['characters'][:300])
                    if t == 'INSTANCE':
                        return
                    for c in x.get('children', []):
                        dentro(c)
                dentro(n)
                blocchi.append(b)
                return
            if n.get('type') in ('INSTANCE', 'COMPONENT_SET', 'COMPONENT') or d > 14:
                return
            for c in n.get('children', []):
                cam(c, d + 1)
        cam(s, 0)
        sezioni.append({'sezione': s['name'], 'id': s['id'], 'blocchi': blocchi})
    out[p['name']] = sezioni
    print(p['name'], len(sezioni), file=sys.stderr)
json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
