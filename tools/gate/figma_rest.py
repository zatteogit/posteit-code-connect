#!/usr/bin/env python3
"""Letture del file Figma via REST, per risparmiare le chiamate al connettore MCP.

Direttiva utente del 26/09: il connettore ha un limite a finestra (600 al giorno, 20 al
minuto sul piano Enterprise), quindi LE LETTURE PASSANO DALLA REST e il connettore resta
per le SCRITTURE, accorpate. Il token si passa in ambiente (`FIGMA_TOKEN`), mai su file
tracciato.

    FIGMA_TOKEN=... python3 tools/gate/figma_rest.py altezze            # cancello delle 204 bande
    FIGMA_TOKEN=... python3 tools/gate/figma_rest.py altezze --pagina home
    FIGMA_TOKEN=... python3 tools/gate/figma_rest.py percorsi posteid    # convergenza fra bande
    FIGMA_TOKEN=... python3 tools/gate/figma_rest.py nodo 23463:126284 [--depth 3]

⚠ La REST legge lo stato SALVATO sul server: dopo una scrittura via connettore il file si
aggiorna in pochi secondi, ma non nella stessa frazione di secondo. Una lettura REST fatta
subito dopo una scrittura va ripetuta se il numero non torna, prima di concludere.

`altezze` riproduce ALLA CIFRA il cancello JS (tools/gate g0..g3): stesso ordine dei frame
(sezioni nell'ordine della page, frame nell'ordine della sezione), stesso interlacciamento
`i % 4`, stessa riga `nome\\tbanda\\tlarghezza\\taltezza` con l'altezza arrotondata a 4
decimali e scritta come la scriverebbe JavaScript, stessa impronta FNV-1a sulle righe
ordinate. Quindi le impronte si confrontano con quelle del diario.
"""
import json, math, os, re, sys, urllib.request

FILE_KEY = os.environ.get('FIGMA_FILE_KEY', 'h5vaYJomRGgEPKXR1LsfYu')
PAGE_BANDE = '11039:77203'
RX = re.compile(r'^(.*) — (xs|sm|md|lg)$')


def get(path):
    tok = os.environ.get('FIGMA_TOKEN')
    if not tok:
        sys.exit('FIGMA_TOKEN mancante (passalo in ambiente, non su file)')
    req = urllib.request.Request('https://api.figma.com/v1' + path, headers={'X-Figma-Token': tok})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.load(r)


def nodi(ids, depth=None):
    q = '/files/%s/nodes?ids=%s' % (FILE_KEY, ','.join(ids))
    if depth is not None:
        q += '&depth=%d' % depth
    return get(q)['nodes']


def num_js(x):
    """Come JavaScript scrive Math.round(x*1e4)/1e4: niente «.0» sugli interi, e il mezzo si
    arrotonda PER ECCESSO come Math.round — `round()` di Python arrotonda al pari, e su
    `hub-indice` xs (2611,28125) dava 2611,2812 invece di 2611,2813."""
    v = math.floor(x * 10000 + 0.5) / 10000
    return str(int(v)) if v == int(v) else repr(v)


def fnv(s):
    h = 0x811c9dc5
    for ch in s.encode('utf-16-le').decode('utf-16-le'):
        for cu in ([ord(ch)] if ord(ch) < 0x10000 else [0xD800 + ((ord(ch) - 0x10000) >> 10), 0xDC00 + ((ord(ch) - 0x10000) & 0x3FF)]):
            h ^= cu
            h = (h * 0x01000193) & 0xFFFFFFFF
    return h


def bande():
    doc = nodi([PAGE_BANDE], depth=2)[PAGE_BANDE]['document']
    out = []
    def cammina(n):
        m = RX.match(n.get('name', ''))
        bb = n.get('absoluteBoundingBox')
        if m and bb and bb['width'] and bb['height']:
            out.append((n, m.group(1), m.group(2)))
            return
        for c in n.get('children', []):
            cammina(c)
    cammina(doc)
    return out


def cmd_altezze(args):
    fr = bande()
    solo = args[args.index('--pagina') + 1] if '--pagina' in args else None
    if solo:
        for n, nome, b in fr:
            if nome.split(' · ')[0] == solo:
                print(nome, b, num_js(n['absoluteBoundingBox']['height']))
        return
    print('frame %d (attesi 204)' % len(fr))
    for parte in range(4):
        righe = []
        for i, (n, nome, b) in enumerate(fr):
            if i % 4 != parte:
                continue
            bb = n['absoluteBoundingBox']
            righe.append('%s\t%s\t%s\t%s' % (nome, b, num_js(bb['width']), num_js(bb['height'])))
        somma = sum(float(r.split('\t')[3]) for r in righe)
        print('parte %d  n %d  impronta %d  somma %s' % (parte, len(righe), fnv('\n'.join(sorted(righe))), num_js(somma)))


def percorsi(frame):
    """Insieme dei percorsi `nome#indice` come li conta «Select matching layers»:
    si entra in un'INSTANCE solo attraverso i suoi SLOT; i nodi spenti contano."""
    P = set()
    def w(x, path):
        cnt = {}
        for c in x.get('children', []):
            cnt[c['name']] = cnt.get(c['name'], 0) + 1
            q = '%s/%s#%d' % (path, c['name'], cnt[c['name']])
            P.add(q)
            if c['type'] == 'INSTANCE':
                def s(y, pp):
                    cc = {}
                    for d in y.get('children', []):
                        cc[d['name']] = cc.get(d['name'], 0) + 1
                        qq = '%s/%s#%d' % (pp, d['name'], cc[d['name']])
                        if d['type'] == 'SLOT':
                            P.add(qq)
                            w(d, qq)
                        elif d['type'] != 'INSTANCE':
                            s(d, qq)
                s(c, q)
            elif c['type'] != 'TEXT':
                w(c, q)
    w(frame, '')
    return P


def cmd_percorsi(args):
    slug = args[0]
    fr = [(n, b) for n, nome, b in bande() if nome.split(' · ')[0] == slug]
    if not fr:
        sys.exit('nessuna banda per ' + slug)
    full = nodi([n['id'] for n, b in fr])
    sets = {b: percorsi(full[n['id']]['document']) for n, b in fr}
    tutti = set().union(*sets.values())
    comuni = set.intersection(*sets.values())
    print('%s: %d%%  (%d percorsi, %d divergenti)' % (slug, round(100 * len(comuni) / len(tutti)), len(tutti), len(tutti) - len(comuni)))
    for b, s in sets.items():
        d = s - comuni
        radici = sorted(x for x in d if not any(y != x and x.startswith(y + '/') for y in d))
        for r in radici[:15]:
            print('  %s  %s' % (b, r.replace('/body#1/main#1', '')))


def sbordi_frame(doc, tol=0.5):
    """Nodi VISIBILI che escono in orizzontale dal primo antenato che ritaglia (o dalla banda).
    Un nodo spento e il suo sottoalbero non contano: non si vedono."""
    out = []
    def w(x, clip):
        if x.get('visible', True) is False:
            return
        bb = x.get('absoluteBoundingBox')
        if x['type'] == 'SLOT':
            # ⚠ La REST riporta per uno SLOT dentro un'istanza la scatola della MAIN (lo slot `header` largo 1200
            # su una banda da 414): non e' la resa. Lo slot si attraversa e si giudicano i figli.
            for c in x.get('children', []):
                w(c, clip)
            return
        if bb and clip and (bb['x'] < clip['x'] - tol or bb['x'] + bb['width'] > clip['x'] + clip['width'] + tol):
            out.append((x['name'], x['type'], round(bb['x'] - clip['x'], 1), round(clip['x'] + clip['width'] - bb['x'] - bb['width'], 1), x.get('layoutSizingHorizontal')))
            return
        nclip = bb if (x.get('clipsContent') and bb) else clip
        for c in x.get('children', []):
            w(c, nclip)
    bb = doc['absoluteBoundingBox']
    for c in doc.get('children', []):
        w(c, bb)
    return out


def cmd_sbordi(args):
    banda = args[0]
    fr = [(n, nome) for n, nome, b in bande() if b == banda]
    tot = 0
    for i in range(0, len(fr), 13):
        N = nodi([n['id'] for n, _ in fr[i:i + 13]])
        for fid, v in N.items():
            d = v['document']
            s = sbordi_frame(d)
            tot += len(s)
            print('%s\t%s\t%s\t%d' % (d['name'].split(' · ')[0].split(' ' + chr(8212))[0], num_js(d['absoluteBoundingBox']['width']), num_js(d['absoluteBoundingBox']['height']), len(s)))
            for x in s[:6]:
                print('    ', x)
    print('sbordi totali', tot)


def cmd_nodo(args):
    depth = int(args[args.index('--depth') + 1]) if '--depth' in args else None
    ids = [a for a in args if re.match(r'^[\w:;I-]+$', a) and ':' in a]
    print(json.dumps(nodi(ids, depth), ensure_ascii=False)[:20000])


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    {'altezze': cmd_altezze, 'percorsi': cmd_percorsi, 'nodo': cmd_nodo, 'sbordi': cmd_sbordi}[sys.argv[1]](sys.argv[2:])
