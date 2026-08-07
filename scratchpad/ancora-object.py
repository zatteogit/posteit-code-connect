import os,re,json,collections
D='kit_posteit_current/includes-da/object'
d=json.load(open('scratchpad/pagine-kit.json'))
pagesof=collections.defaultdict(set)
for p,v in d.items():
    for i in v['includes']:
        if '/object/' in i: pagesof[i.split('/')[-1]].add(p)
rows=[]
for f in sorted(os.listdir(D)):
    src=open(os.path.join(D,f),encoding='utf-8',errors='replace').read()
    # first non-comment tag with class
    m=re.search(r'<(\w+)[^>]*class="([^"]+)"',src)
    root=m.group(2) if m else ''
    # collect distinct classes mentioned
    cls=set()
    for c in re.findall(r'class="([^"]+)"',src):
        for t in c.split(): cls.add(t)
    pages=sorted(pagesof.get(f,[]))
    prod=[p for p in pages if 'ui-elements' not in p]
    forza='morto' if not pages else ('produzione' if prod else 'solo-demo')
    rows.append((f,forza,len(pages),root[:90],len(src.splitlines())))
print('file\tforza\tn_pagine\tclasse_radice\trighe')
for r in rows: print('\t'.join(str(x) for x in r))
