"""Estrae, da una pagina .shtml del kit, ciò che serve per ricostruirla in Figma.

Non sostituisce la misura dal DOM (SHOWCASE.md §2 e la ricetta §4-ter): dice
COSA c'è e in che ordine, non quanto misura. Uso:
    python3 tools/estrai_pagina.py pages/posteit/gamma.shtml
    python3 tools/estrai_pagina.py --tutte > scratchpad/pagine-contenuti.json
"""
import re,os,sys,json,html
ROOT=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'kit_posteit_current')
def T(s):
    return html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',s))).strip()
def estrai(rel):
    src=open(os.path.join(ROOT,rel.lstrip('/')),encoding='utf-8',errors='replace').read()
    m=re.search(r'<main.*?</main>',src,re.S)
    main=m.group(0) if m else ''
    r={'pagina':rel}
    r['bodyId']=(re.search(r'<body[^>]*id="([^"]+)"',src) or [None,None])[1]
    h=re.search(r'<header[^>]*class="([^"]*)"',src)
    # ⚠ la fedbar può stare nel markup e NON essere resa: landing.shtml la porta su
    # `class="content hide"`. Un controllo sulla stringa direbbe «c'è» e sarebbe falso.
    fb=re.search(r'class="(content[^"]*)" id="content-fedbar"',src)
    r['header']={'classe':h.group(1) if h else None,
                 'fedbarNelMarkup':bool(fb),
                 'fedbarResa':bool(fb) and 'hide' not in fb.group(1).split(),
                 'sitesMenu':'content-sites-menu' in src,
                 'navbar':(re.search(r'navbar-content-([\w-]+)\.html',src) or [None,None])[1]}
    r['footer']=re.findall(r'footer-content-([\w-]+)\.html',src)
    r['skipLink']=[T(x) for x in re.findall(r'class="skip-link[^"]*"[^>]*>(.*?)</[ab]',src,re.S)]
    h1=re.search(r'<h1[^>]*>(.*?)</h1>',main,re.S); r['h1']=T(h1.group(1)) if h1 else None
    s=re.search(r'class="abstract-subtitle"[^>]*>(.*?)</span>',main,re.S); r['sottotitolo']=T(s.group(1)) if s else None
    r['breadcrumb']=[T(x) for x in re.findall(r'<li[^>]*>\s*(?:<a[^>]*>\s*)?<span[^>]*>(.*?)</span>',main,re.S)][:4]
    r['h2']=[T(x) for x in re.findall(r'<h2[^>]*>(.*?)</h2>',main,re.S)]
    blocchi=[]
    for mm in re.finditer(r'<div class="(content(?: [^"]*)?)"(?: id="([^"]*)")?\s*>',main):
        blocchi.append({'classe':mm.group(1),'id':mm.group(2)})
    r['blocchi']=blocchi
    r['include']=re.findall(r'includes-da/object/([\w. -]+)\.html',src)
    r['cta']=[T(x) for x in re.findall(r'<a[^>]*class="btn[^"]*"[^>]*>(.*?)</a>',main,re.S)][:8]
    return r
if __name__=='__main__':
    if '--tutte' in sys.argv:
        out={}
        for dp,_,fs in os.walk(os.path.join(ROOT,'pages')):
            for f in sorted(fs):
                if not f.endswith('.shtml'): continue
                rel='/'+os.path.relpath(os.path.join(dp,f),ROOT).replace(os.sep,'/')
                out[rel]=estrai(rel)
        print(json.dumps(out,indent=1,ensure_ascii=False))
    else:
        print(json.dumps(estrai(sys.argv[1]),indent=1,ensure_ascii=False))
