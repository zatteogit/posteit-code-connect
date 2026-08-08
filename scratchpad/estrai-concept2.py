import re,os,json,html
D='kit_posteit_current/pages/posteit'
pagine=sorted(f for f in os.listdir(D) if f.startswith('scheda-concept'))
def T(s):
    s=re.sub(r'<[^>]+>',' ',s); return html.unescape(re.sub(r'\s+',' ',s)).strip()
out={}
for f in pagine:
    src=open(os.path.join(D,f),encoding='utf-8',errors='replace').read()
    main=re.search(r'<main.*?</main>',src,re.S).group(0)
    r={}
    cls=re.search(r'<div class="([^"]*)" id="content-abstract"',main).group(1)
    r['concept']='b' if 'concept-b' in cls else 'a'
    r['promo']='mode-promo' in cls
    bg=re.search(r'bg-color-custom-(\d+)',cls); r['bg']=bg.group(1) if bg else None
    r['tema']='dark' if 'mode-dark' in cls else ('light' if 'mode-light' in cls else None)
    r['h1']=T(re.search(r'<h1[^>]*>(.*?)</h1>',main,re.S).group(1))
    s=re.search(r'class="abstract-subtitle"[^>]*>(.*?)</span>',main,re.S); r['sub']=T(s.group(1)) if s else None
    r['breadcrumb']=[T(x) for x in re.findall(r'<li[^>]*>\s*(?:<a[^>]*>\s*)?<span[^>]*>(.*?)</span>',main,re.S)][:3]
    # blocco advantage completo
    i=main.find('abstract-advantage')
    adv=''
    if i>=0:
        j=main.find('<div class="abstract-wrap',i)
        adv=main[main.rfind('<div',0,i):(j if j>0 else i+9000)]
    advcls=re.search(r'<div class="(abstract-advantage[^"]*)"',main)
    r['advCls']=advcls.group(1) if advcls else None
    r['template']=('tabella' if 'abstract-advantage-list' in (r['advCls'] or '') else
                   'boxed' if 'advantage-detail-boxed' in adv or 'box-rack' in adv else
                   'elenco' if 'list-check' in adv else 'base')
    if 'list-check' in adv and 'advantage-detail-spec' not in adv: r['template']='elenco-np'
    r['voci']=[T(x) for x in re.findall(r'<li[^>]*>(.*?)</li>',adv,re.S)]
    for k,pat in [('priceInfo',r'class="price-info"[^>]*>(.*?)</p>'),('priceValue',r'class="price-value"[^>]*>(.*?)</span>'),
                  ('priceSup',r'class="price-supvalue"[^>]*>(.*?)</span>'),('priceCur',r'class="price-currency"[^>]*>(.*?)</span>'),
                  ('priceSub',r'class="price-subinfo"[^>]*>(.*?)</p>')]:
        mm=re.search(pat,adv,re.S); r[k]=T(mm.group(1)) if mm else None
    c=re.search(r'<a[^>]*class="btn[^"]*"[^>]*>(.*?)</a>',adv,re.S); r['cta']=T(c.group(1)) if c else None
    # blocchi del corpo
    blocchi=[]
    for m in re.finditer(r'<div class="(content(?: [^"]*)?)"(?: id="([^"]*)")?>',main):
        blocchi.append({'cls':m.group(1),'id':m.group(2)})
    r['blocchi']=blocchi
    r['include']=re.findall(r'includes-da/object/([\w.-]+)\.html',src)
    out[f]=r
json.dump(out,open('scratchpad/concept-contenuti.json','w'),indent=1,ensure_ascii=False)
for f,r in out.items():
    print('%-34s concept=%s promo=%-5s bg=%-4s tema=%-5s template=%-9s voci=%d cta=%s'%(f.replace('scheda-concept-','').replace('.shtml',''),r['concept'],r['promo'],r['bg'],r['tema'],r['template'],len(r['voci']),r['cta']))
    print('      h1: %s | sub: %s'%(r['h1'],(r['sub'] or '')[:60]))
    print('      bc: %s | prezzo: %s %s%s%s %s'%(r['breadcrumb'],r['priceInfo'],r['priceValue'],r['priceSup'],r['priceCur'],r['priceSub']))
    print('      include: %s'%[i for i in r['include'] if not i.startswith('head') and not i.startswith('footer')])
