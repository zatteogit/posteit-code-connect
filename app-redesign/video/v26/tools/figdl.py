# Scarica nodi Figma via REST /v1/images a scala 2 (PNG), a lotti. Il token si passa con la variabile FIGMA_TOKEN
# (solo nell'ambiente del comando, mai scritto su file).  uso: FIGMA_TOKEN=... python3 -I figdl.py <cartella_out> id1,id2,...
import json,os,sys,urllib.request,time
key='S0ylugrYCEhHT8Y7YB0bu0'; out=sys.argv[1]; ids=sys.argv[2].split(','); tok=os.environ['FIGMA_TOKEN']; os.makedirs(out,exist_ok=True)
for i in range(0,len(ids),3):
  b=[x for x in ids[i:i+3] if not os.path.exists(os.path.join(out,x.replace(':','_')+'.png'))]
  if not b: continue
  for att in range(4):
    try:
      rq=urllib.request.Request('https://api.figma.com/v1/images/%s?ids=%s&scale=2&format=png'%(key,','.join(b)),headers={'X-Figma-Token':tok})
      d=json.load(urllib.request.urlopen(rq,timeout=280))
      for k,u in d['images'].items():
        if u: urllib.request.urlretrieve(u,os.path.join(out,k.replace(':','_')+'.png')); print('ok',k,flush=True)
        else: print('vuoto',k,flush=True)
      break
    except Exception as e: print('ritento',b,e,flush=True); time.sleep(5)
