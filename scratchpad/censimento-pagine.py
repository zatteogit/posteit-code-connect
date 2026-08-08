import re, os, json, sys
ROOT='kit_posteit_current'
pages=[]
for dirpath,_,files in os.walk(os.path.join(ROOT,'pages')):
    for f in sorted(files):
        if f.endswith('.shtml'): pages.append(os.path.join(dirpath,f))
pages.sort()
INC=re.compile(r'<!--#include\s+virtual="([^"]+)"')
out={}
for p in pages:
    src=open(p,encoding='utf-8',errors='replace').read()
    # strip HTML comments that are not SSI
    incs=INC.findall(src)
    # top-level content blocks
    blocks=re.findall(r'<(?:div|main|section|header|footer|aside)[^>]*\bid="([^"]+)"',src)
    classes=re.findall(r'class="([^"]*content-wrap[^"]*)"',src)
    out[os.path.relpath(p,ROOT)]={'includes':incs,'ids':blocks,'wraps':classes}
json.dump(out,open('scratchpad/pagine-kit.json','w'),indent=1,ensure_ascii=False)
print(len(out),'pagine')
for k,v in out.items():
    print('==',k,len(v['includes']),'include')
