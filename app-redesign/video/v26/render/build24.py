# Assembla scene24.html = scene24_head.js (HTML+CSS+motore 3D) + dati JSON + module24.js + tl24.js.
# Va rilanciato dopo ogni modifica a scene24_head.js, module24.js, tl24.js o ai JSON.
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
h=open('scene24_head.js').read(); meta=json.load(open('sets16/meta.json')); rc=json.load(open('rowcol16s.json'))
h=h.replace('<script>\n','<script>\nconst META='+json.dumps(meta)+';\nconst RC12='+json.dumps(rc)+';\nwindow.SHTAB='+(open('shtab24.json').read() if os.path.exists('shtab24.json') else 'null')+';\nwindow.PGMETA='+json.dumps(json.load(open('pages23/meta.json')))+';\n',1)
open('scene24.html','w').write(h+open('module24.js').read()+open('tl24.js').read()+'\n</script></body></html>\n')
