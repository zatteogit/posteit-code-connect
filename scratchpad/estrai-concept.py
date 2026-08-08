import re,os,json,html
D='kit_posteit_current/pages/posteit'
pagine=sorted(f for f in os.listdir(D) if f.startswith('scheda-concept'))
def testo(s):
    s=re.sub(r'<[^>]+>',' ',s)
    return html.unescape(re.sub(r'\s+',' ',s)).strip()
out={}
for f in pagine:
    src=open(os.path.join(D,f),encoding='utf-8',errors='replace').read()
    m=re.search(r'<main.*?</main>',src,re.S); main=m.group(0)
    ab=re.search(r'<div class="([^"]*)" id="content-abstract">(.*?)\n        </div>',main,re.S)
    r={}
    r['abstractCls']=ab.group(1) if ab else None
    h1=re.search(r'<h1[^>]*>(.*?)</h1>',main,re.S); r['h1']=testo(h1.group(1)) if h1 else None
    sub=re.search(r'class="abstract-subtitle"[^>]*>(.*?)</span>',main,re.S); r['sub']=testo(sub.group(1)) if sub else None
    adv=re.search(r'<div class="abstract-advantage[^"]*"[^>]*>(.*?)\n                            </div>',main,re.S)
    blocco=adv.group(0) if adv else ''
    r['advCls']=re.search(r'<div class="(abstract-advantage[^"]*)"',main).group(1) if 'abstract-advantage' in main else None
    r['voci']=[testo(x) for x in re.findall(r'<li[^>]*>(.*?)</li>',blocco,re.S)] if blocco else []
    for k,pat in [('priceInfo',r'class="price-info"[^>]*>(.*?)</p>'),('priceValue',r'class="price-value"[^>]*>(.*?)</span>'),
                  ('priceSup',r'class="price-supvalue"[^>]*>(.*?)</span>'),('priceCur',r'class="price-currency"[^>]*>(.*?)</span>'),
                  ('priceSub',r'class="price-subinfo"[^>]*>(.*?)</p>')]:
        mm=re.search(pat,main,re.S); r[k]=testo(mm.group(1)) if mm else None
    cta=re.search(r'<a[^>]*class="btn[^"]*"[^>]*>(.*?)</a>',main,re.S); r['cta']=testo(cta.group(1)) if cta else None
    bc=[testo(x) for x in re.findall(r'<li[^>]*>\s*(?:<a[^>]*>)?\s*<span[^>]*>(.*?)</span>',main,re.S)]
    r['breadcrumb']=bc[:3]
    r['tabella']='<table' in main
    r['contenitori']=[c for c in re.findall(r'<div class="(content[^"]*)"(?: id="([^"]*)")?',main)]
    out[f]=r
json.dump(out,open('scratchpad/concept-contenuti.json','w'),indent=1,ensure_ascii=False)
for f,r in out.items():
    print('==',f)
    print('   cls',r['abstractCls'],'| adv',r['advCls'])
    print('   h1 ',r['h1'])
    print('   sub',(r['sub'] or '')[:80])
    print('   bc ',r['breadcrumb'])
    print('   voci',len(r['voci']),r['voci'][:1])
    print('   prezzo',r['priceInfo'],'|',r['priceValue'],r['priceSup'],r['priceCur'],'|',r['priceSub'])
    print('   cta',r['cta'],'| tabella',r['tabella'])
