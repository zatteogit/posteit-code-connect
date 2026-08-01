#!/usr/bin/env python3
"""Ricalcola `classi_citate` / `righe_citate` nell'inventario Figma a partire da un
dump aggiornato delle descrizioni, poi si puo' rieseguire join.py per misurare
quante righe si sono spostate da «senza riscontro» ad «abbinata».

Uso:
  1. produci `descrizioni-aggiornate.tsv`  (colonne: nome<TAB>descrizione)
  2. python3 riconta.py
  3. python3 join.py

Il senso: **il join e' la metrica**. Ogni descrizione scritta bene sposta una riga.
"""
import csv, re, sys

# --- classi del kit citate --------------------------------------------------
# ⚠ La prima versione pretendeva ALMENO UN TRATTINO. Sottostimava in silenzio:
# .breadcrumb, .progress, .lever, .toggles, .switch, .media, .table, .kind non ne
# hanno. Il segnale affidabile e' il PUNTO iniziale o l'attributo class="...",
# non la forma della parola.
RE_CLASSE = re.compile(r'\.([a-z][a-z0-9]*(?:-[a-z0-9]+)*)\b|class="([^"]+)"')

BASE = "/home/user/posteit-code-connect/scratchpad/"

# stessa estrazione usata nell'inventario: classi con almeno un trattino,
# scartando token, proprieta' CSS e parole italiane con trattino
PROP_CSS = {
    'font-size', 'line-height', 'letter-spacing', 'font-weight', 'font-family',
    'border-radius', 'box-sizing', 'min-width', 'max-width', 'min-height',
    'max-height', 'margin-bottom', 'margin-top', 'margin-left', 'margin-right',
    'padding-left', 'padding-right', 'padding-top', 'padding-bottom',
    'background-color', 'text-decoration', 'border-color', 'box-shadow',
    'background-image', 'background-size', 'background-position', 'z-index',
}
SCARTA = re.compile(r'^(core|myp|bootstrap|utilita|start-script)\.css', re.I)

def classi(desc):
    if not desc:
        return [], []
    righe = re.findall(r'(?:core\.css|myp\.css|bootstrap\.css)?:(\d{3,5})', desc)
    fuori = set()
    # non estrarre "classi" dai percorsi di token (color/..., spacing/..., component/...)
    ripulita = re.sub(r'\b[a-zA-Z.]+:[a-z]+(?:/[a-z0-9-]+)+', ' ', desc)
    ripulita = re.sub(r'\b[a-z]+(?:/[a-z0-9-]+)+', ' ', ripulita)
    out = []
    for m in re.finditer(r'\.?\b([a-z][a-z0-9]*(?:-[a-z0-9]+)+)\b', ripulita):
        c = m.group(1)
        if c in PROP_CSS or SCARTA.match(c) or c in fuori:
            continue
        if len(c) < 5:
            continue
        out.append(c)
    return sorted(set(out)), sorted(set(righe))

try:
    nuove = {r['nome']: r['descrizione']
             for r in csv.DictReader(open(BASE + "descrizioni-aggiornate.tsv",
                                          encoding='utf-8'), delimiter='\t')}
except FileNotFoundError:
    print("manca descrizioni-aggiornate.tsv — produci prima il dump")
    sys.exit(1)

rows = list(csv.DictReader(open(BASE + "figma-inventario.tsv", encoding='utf-8'),
                           delimiter='\t'))
cols = list(rows[0].keys())
mossi = 0
for r in rows:
    d = nuove.get(r['nome'])
    if d is None:
        continue
    c, l = classi(d)
    prima = bool((r.get('classi_citate') or '').strip())
    r['classi_citate'] = ' '.join(c)
    r['righe_citate'] = ' '.join(l)
    r['ha_descrizione'] = 'si' if d.strip() else 'no'
    if not prima and c:
        mossi += 1

with open(BASE + "figma-inventario.tsv", 'w', encoding='utf-8') as f:
    f.write('\t'.join(cols) + '\n')
    for r in rows:
        f.write('\t'.join(str(r.get(c, '')).replace('\t', ' ') for c in cols) + '\n')

senza = sum(1 for r in rows if not (r.get('classi_citate') or '').strip())
nodesc = sum(1 for r in rows if r.get('ha_descrizione') != 'si')
print(f"descrizioni aggiornate lette : {len(nuove)}")
print(f"righe passate a «cita il kit» : {mossi}")
print(f"famiglie che ancora non citano: {senza} su {len(rows)}")
print(f"famiglie ancora senza descriz.: {nodesc} su {len(rows)}")
print()
print("ora: python3 join.py")
