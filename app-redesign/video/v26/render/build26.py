# Assembla scene26.html = scene26_head.js (HTML+CSS+motore 3D) + dati JSON + module26.js + tl26.js.
# Va rilanciato dopo ogni modifica a scene26_head.js, module26.js, tl26.js o ai JSON.
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
h=open('scene26_head.js').read(); meta=json.load(open('sets16/meta.json')); rc=json.load(open('rowcol16s.json'))
h=h.replace('<script>\n','<script>\nconst META='+json.dumps(meta)+';\nconst RC12='+json.dumps(rc)+';\nwindow.SHTAB='+(open('shtab26.json').read() if os.path.exists('shtab26.json') else 'null')+';\nwindow.PGMETA='+json.dumps(json.load(open('pages23/meta.json')))+';\n',1)
open('scene26.html','w').write(h+open('module26.js').read()+open('tl26.js').read()+'\n</script></body></html>\n')
