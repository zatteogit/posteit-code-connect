# Fotografia dei testi delle anatomie (desc e parti) con le property del set, dalla REST.
# Uso: FIGMA_TOKEN=… python3 esporta.py blocchi.txt > testi.json
import sys, json
sys.path.insert(0, 'tools/gate')
import figma_rest as fr
righe = [r.split('|') for r in open(sys.argv[1]).read().strip().split(';')]
def conbacktick(t):
    ch = t.get('characters', ''); ov = t.get('characterStyleOverrides') or []; tab = t.get('styleOverrideTable') or {}
    base = t.get('style', {}).get('fontWeight', 400)
    def w(i):
        k = ov[i] if i < len(ov) else 0
        return (tab.get(str(k)) or {}).get('fontWeight', base) if k else base
    out, dentro = [], False
    for i, c in enumerate(ch):
        b = w(i) >= 600 and base < 600
        if b != dentro: out.append('`'); dentro = b
        out.append(c)
    if dentro: out.append('`')
    return ''.join(out).replace(' ', ' ')
def trova(n, pred, acc):
    if pred(n): acc.append(n)
    for c in n.get('children', []): trova(c, pred, acc)
    return acc
res = []
for i in range(0, len(righe), 20):
    lotto = righe[i:i + 20]
    ids = [r[0] for r in lotto] + [r[2] for r in lotto if r[2]]
    d = fr.nodi(ids)
    for bid, page, sid in lotto:
        b = d[bid]['document']
        key = b['name'].replace('block — DOCUMENTATION · ', '').replace(' anatomy', '')
        desc = trova(b, lambda n: n['name'] == 'desc', [])
        dt = trova(desc[0], lambda n: n['type'] == 'TEXT', [])[0] if desc else None
        parts = []
        for pn in trova(b, lambda n: n['name'] == 'part', []):
            ts = [c for c in pn.get('children', []) if c['type'] == 'TEXT']
            if len(ts) >= 2: parts.append({'tid': ts[0]['id'], 'titolo': ts[0]['characters'], 'xid': ts[1]['id'], 'testo': conbacktick(ts[1])})
        props = []
        if sid and sid in d:
            for k, v in (d[sid]['document'].get('componentPropertyDefinitions') or {}).items():
                props.append(k.split('#')[0] + ' : ' + v['type'] + (' [' + '|'.join(v.get('variantOptions', [])) + ']' if v['type'] == 'VARIANT' else ''))
        res.append({'id': bid, 'page': page, 'key': key, 'set': sid, 'desc': {'id': dt['id'], 't': conbacktick(dt)} if dt else None, 'parts': parts, 'props': props})
print(json.dumps(res, ensure_ascii=False, indent=1))
