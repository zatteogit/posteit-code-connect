#!/usr/bin/env python3
"""Verifica automatica di guide (`guide · <x>`), anatomie (`block — DOCUMENTATION · <x> anatomy`) e, per il solo
taglio, di tutti gli altri blocchi `block — …`, via REST.

Non sostituisce lo sguardo: trova le classi di difetto che si misurano senza guardare, e dice DOVE guardare.

    FIGMA_TOKEN=... python3 tools/gate/verifica_doc.py [--json out.json]

Controlli (ognuno stampa il perimetro visitato accanto al risultato):
  taglio      un TEXT la cui scatola esce da un antenato che ritaglia (clipsContent)
  sborda      un TEXT che esce di più di 1 px dalla scatola del genitore (in larghezza), senza ritaglio
  sovrappone  due fratelli visibili che si sovrappongono dentro un frame SENZA auto-layout (esclusi gli ABSOLUTE,
              che sono sovrapposizioni volute: richiami, misure, riquadri)
  segnaposto  testi di default di un componente (Button, Label, Value, Link, Lorem…) — i lorem del kit sono ammessi
  apostrofo   prosa con l'apostrofo al posto dell'accento (e' · puo' · perche' · piu' …): CLAUDE.md, «la prosa che
              finisce in Figma non è la prosa dei file di lavoro»
Le istanze non si attraversano per i controlli di layout (sono il riflesso delle main), sì per i testi.
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from figma_rest import get, FILE_KEY  # noqa: E402

SALTA = {'Cover', 'Indice', 'Foundations', 'Pages'}
PH = re.compile(r'^(Button|Label|Value|Link|Lorem ipsum( dolet| dolor)?|Lorem ipsium dolor sit amet|Title|Text)$')
KIT_LOREM = ('mea examine', 'consectetur adipiscing elit.', 'sit amet consectetur', 'Error aspernatur')
APO = re.compile(r"\b(e|E|puo|perche|piu|gia|cosi|pero|finche|poiche|ne|affinche|sara|verra|avra|citta|qualita|attivita|funzionalita|novita)'(?=\s|$|[.,;:])")

def bb(n, k='absoluteBoundingBox'):
    b = n.get(k)
    return (b['x'], b['y'], b['x'] + b['width'], b['y'] + b['height']) if b else None

doc = get('/files/%s?depth=1' % FILE_KEY)['document']
risultati = {k: [] for k in ('taglio', 'sborda', 'sovrappone', 'segnaposto', 'apostrofo')}
visti = {'guide': 0, 'anatomie': 0, 'blocchi': 0, 'testi': 0, 'page': 0}
for p in doc['children']:
    if p['name'] in SALTA or p['name'].startswith('.') or p['name'] == '---':
        continue
    r = get('/files/%s/nodes?ids=%s' % (FILE_KEY, p['id']))['nodes'][p['id']]['document']
    visti['page'] += 1

    def cam(n, radice, clip, vis, in_inst, solo_taglio=False, in_prop=False, chi=''):
        # le pillole `.doc-prop` scrivono NOMI di property (Title, Label…): non sono segnaposto
        in_prop = in_prop or n.get('name', '').startswith(('.doc-prop', 'prop · '))
        vis = vis and n.get('visible', True)
        if not vis:
            return
        t = n.get('type')
        if t == 'TEXT':
            visti['testi'] += 1
            s = n.get('characters', '')
            # ⚠ la scatola NON ritagliata: la REST restituisce `absoluteRenderBounds` già ritagliati dagli antenati, quindi
            # confrontarli col ritaglio non scatta mai (controllo positivo su figure-table, 28/09: zero con i render bounds)
            rb = bb(n)
            if rb and clip and s.strip():
                c = clip
                if rb[0] < c[0] - 1 or rb[2] > c[2] + 1 or rb[1] < c[1] - 1 or rb[3] > c[3] + 1:
                    risultati['taglio'].append((p['name'], radice, chi, s[:50]))
            if solo_taglio:
                return
            if PH.match(s.strip()) and not any(k in s for k in KIT_LOREM) and not in_prop:
                risultati['segnaposto'].append((p['name'], radice, s[:40]))
            if APO.search(s):
                risultati['apostrofo'].append((p['name'], radice, APO.search(s).group(0), s[:60]))
            return
        if n.get('clipsContent') and bb(n):
            chi = n.get('name', '')[:30]
            clip = bb(n) if not clip else tuple(max(a, b) if i < 2 else min(a, b) for i, (a, b) in enumerate(zip(clip, bb(n))))
        kids = [c for c in n.get('children', []) if c.get('visible', True)]
        if not solo_taglio and not in_inst and t in ('FRAME', 'GROUP') and n.get('layoutMode') in (None, 'NONE'):
            flow = [c for c in kids if c.get('layoutPositioning') != 'ABSOLUTE' and bb(c)]
            for i, a in enumerate(flow):
                A = bb(a)
                for b in flow[i + 1:]:
                    B = bb(b)
                    if A[0] < B[2] - 1 and B[0] < A[2] - 1 and A[1] < B[3] - 1 and B[1] < A[3] - 1:
                        risultati['sovrappone'].append((p['name'], radice, n['name'][:30], a['name'][:25], b['name'][:25]))
        if not solo_taglio and not in_inst and t == 'FRAME':
            P = bb(n)
            for c in kids:
                if c.get('type') == 'TEXT' and c.get('layoutPositioning') != 'ABSOLUTE' and bb(c) and P and not n.get('clipsContent'):
                    C = bb(c)
                    if C[2] > P[2] + 1 or C[0] < P[0] - 1:
                        risultati['sborda'].append((p['name'], radice, n['name'][:30], c.get('characters', '')[:40], round(C[2] - P[2], 1)))
        for c in kids:
            cam(c, radice, clip, vis, in_inst or t == 'INSTANCE', solo_taglio, in_prop, chi)

    def trova(n):
        nm = n.get('name', '')
        if nm.startswith('guide · '):
            visti['guide'] += 1; cam(n, nm, None, True, False); return
        if nm.startswith('block — DOCUMENTATION · ') and nm.endswith(' anatomy'):
            visti['anatomie'] += 1; cam(n, nm, None, True, False); return
        if nm.startswith('block — '):   # vetrine dei componenti: solo il taglio (i testi di default lì sono legittimi)
            visti['blocchi'] += 1; cam(n, nm, None, True, False, True); return
        if n.get('type') in ('INSTANCE', 'COMPONENT_SET', 'COMPONENT'):
            return
        for c in n.get('children', []):
            trova(c)
    trova(r)
    print(p['name'], file=sys.stderr)

print('perimetro:', visti)
for k, v in risultati.items():
    print('\n== %s: %d' % (k, len(v)))
    for x in v[:60]:
        print('  ', ' | '.join(str(y) for y in x))
if '--json' in sys.argv:
    json.dump({'perimetro': visti, 'risultati': risultati}, open(sys.argv[sys.argv.index('--json') + 1], 'w'), ensure_ascii=False, indent=1)
