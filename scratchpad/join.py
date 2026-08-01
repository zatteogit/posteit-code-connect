#!/usr/bin/env python3
"""Unisce l'inventario del kit e quello di Figma e produce i candidati per le tre liste.

Chiavi di join, in ordine di forza:
  1. classe citata nella descrizione Figma  -> match certo
  2. nome Figma normalizzato == classe kit  -> match forte
  3. nome Figma normalizzato contenuto in una classe kit (o viceversa) -> match debole

Non decide: propone. I verdetti li mette una persona (o il coordinatore) applicando
la regola dell'ancora.
"""
import csv, re, sys, json

# --- classi del kit citate --------------------------------------------------
# ⚠ La prima versione pretendeva ALMENO UN TRATTINO. Sottostimava in silenzio:
# .breadcrumb, .progress, .lever, .toggles, .switch, .media, .table, .kind non ne
# hanno. Il segnale affidabile e' il PUNTO iniziale o l'attributo class="...",
# non la forma della parola.
RE_CLASSE = re.compile(r'\.([a-z][a-z0-9]*(?:-[a-z0-9]+)*)\b|class="([^"]+)"')
from collections import defaultdict

BASE = "/home/user/posteit-code-connect/scratchpad/"

def load(path):
    with open(path, encoding="utf-8") as f:
        return list(csv.DictReader(f, delimiter="\t"))

def norm(s):
    s = s.lower().strip()
    s = re.sub(r'^\.?(atom|atoms|building-blocks|pattern|legacy)/', '', s)
    s = s.split('/')[-1]                    # ultima foglia del percorso
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s

STOP = {'', 'default', 'base', 'item', 'container', 'wrap', 'content', 'main'}

kit = load(BASE + "kit-inventario.tsv")
fig = load(BASE + "figma-inventario.tsv")

# --- indice delle classi del kit -> voci che le emettono
classe2kit = defaultdict(list)
for r in kit:
    for c in (r.get('classi') or '').split():
        c = c.strip().lstrip('.')
        if len(c) > 3:
            classe2kit[c].append(r)

kit_names = {norm(r['nome']): r for r in kit}

matched, solo_figma, solo_kit = [], [], []
kit_visti = set()

for f in fig:
    nome = f['nome']
    n = norm(nome)
    prova, come = None, None

    # 1. classe citata nella descrizione
    for c in (f.get('classi_citate') or '').split():
        c = c.strip().lstrip('.')
        if c in classe2kit:
            prova, come = c, 'citazione'
            break
    # 2. nome == classe
    if not prova and n in classe2kit:
        prova, come = n, 'nome=classe'
    # 3. contenimento
    if not prova and n not in STOP:
        for c in classe2kit:
            if (n in c or c in n) and abs(len(n) - len(c)) <= 8:
                prova, come = c, 'contenimento'
                break

    if prova:
        voci = classe2kit[prova]
        stati = sorted({v['stato'] for v in voci})
        for v in voci:
            kit_visti.add(v['nome'])
        matched.append({**f, '_classe': prova, '_come': come,
                        '_ancora': '+'.join(stati),
                        '_file': ';'.join(v['percorso'] for v in voci[:3])})
    else:
        solo_figma.append(f)

for r in kit:
    if r['tipo'] == 'include' and r['nome'] not in kit_visti:
        solo_kit.append(r)

def w(path, rows, cols):
    with open(BASE + path, 'w', encoding='utf-8') as f:
        f.write('\t'.join(cols) + '\n')
        for r in rows:
            f.write('\t'.join(str(r.get(c, '')).replace('\t', ' ') for c in cols) + '\n')

w("join-abbinati.tsv", matched,
  ['page', 'nome', 'tier', 'varianti', 'istanze_diretta', 'ghost', '_classe', '_come', '_ancora', '_file'])
w("join-solo-figma.tsv", solo_figma,
  ['page', 'nome', 'tipo', 'tier', 'varianti', 'istanze_diretta', 'istanze_annidate', 'ghost', 'ha_descrizione'])
w("join-solo-kit.tsv", solo_kit,
  ['nome', 'percorso', 'stato', 'usato_da', 'classi'])

print(f"Figma: {len(fig)} famiglie")
print(f"  abbinate           : {len(matched)}")
print(f"  senza riscontro kit: {len(solo_figma)}   -> candidate DA TOGLIERE/verificare")
print(f"kit include senza componente Figma: {len(solo_kit)}  -> candidate DA AGGIUNGERE")
print()
print("abbinate per forza dell'ancora nel kit:")
per = defaultdict(int)
for m in matched:
    per[m['_ancora']] += 1
for k, v in sorted(per.items(), key=lambda x: -x[1]):
    print(f"  {k:24s} {v}")
print()
print("abbinate per come:")
per = defaultdict(int)
for m in matched:
    per[m['_come']] += 1
for k, v in sorted(per.items(), key=lambda x: -x[1]):
    print(f"  {k:16s} {v}")
print()
print("solo-Figma per tier:")
per = defaultdict(int)
for r in solo_figma:
    per[r.get('tier', '?')] += 1
for k, v in sorted(per.items(), key=lambda x: -x[1]):
    print(f"  {k:16s} {v}")
