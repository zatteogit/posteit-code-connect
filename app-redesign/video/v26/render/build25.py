# Assembla scene25.html = scene25_head.js (HTML+CSS+motore 3D) + dati JSON + module25.js + tl25.js.
# Va rilanciato dopo ogni modifica a scene25_head.js, module25.js, tl25.js o ai JSON.
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
h=open('scene25_head.js').read(); meta=json.load(open('sets16/meta.json')); rc=json.load(open('rowcol16s.json'))
h=h.replace('<script>\n','<script>\nconst META='+json.dumps(meta)+';\nconst RC12='+json.dumps(rc)+';\nwindow.SHTAB='+(open('shtab25.json').read() if os.path.exists('shtab25.json') else 'null')+';\nwindow.PGMETA='+json.dumps(json.load(open('pages23/meta.json')))+';\n',1)
open('scene25.html','w').write(h+open('module25.js').read()+open('tl25.js').read()+'\n</script></body></html>\n')
