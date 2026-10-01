#!/usr/bin/env python3
"""Prepara `pillole.js` per use_figma: sostituisce `__CASI__` e `__SOLO__`.

CASI = { '<id blocco anatomy>': [ {prop: valore} per caso ] }, letto da scratchpad/comportamento/*.json:
- `valori` del caso (property del set dell'esemplare);
- `annidati` ({layer: {prop: valore}}): le property dell'istanza annidata, che pillole.js riconosce dagli
  `exposedInstances` e rende col glifo «Nested instances» (01/10);
- nei casi `asset` la `sorgente.variante` («asse=valore, …»), tenendo solo gli assi che CAMBIANO fra i casi
  asset del blocco: quelli costanti (lo stesso asset, la stessa anteprima) non dicono niente del caso.

Uso: pillole_prep.py [id_blocco …] > pillole_run.js   (senza id: tutti i blocchi)
"""
import glob, json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
casi = {}
for f in sorted(glob.glob(str(ROOT / 'scratchpad/comportamento/*.json'))):
    d = json.load(open(f))
    if 'block' not in d:
        continue
    sorg = [dict(kv.split('=', 1) for kv in c['sorgente']['variante'].split(', '))
            if c.get('tipo') == 'asset' and c.get('sorgente') else None for c in d.get('casi', [])]
    varia = {k for s in sorg if s for k in s if len({t.get(k) for t in sorg if t}) > 1}
    righe = []
    for c, s in zip(d.get('casi', []), sorg):
        v = dict(c.get('valori') or {})
        for props in (c.get('annidati') or {}).values():
            v.update(props)
        if s:
            v.update({k: x for k, x in s.items() if k in varia})
        righe.append(v)
    casi[d['block']] = righe

solo = sys.argv[1:] or None
src = (ROOT / 'tools/gate/pillole.js').read_text()
for segnaposto, valore in (('const CASI = __CASI__', casi), ('const SOLO = __SOLO__', solo)):
    if segnaposto not in src:
        sys.exit('segnaposto assente: ' + segnaposto)
    src = src.replace(segnaposto, segnaposto.split('__')[0] + json.dumps(valore, ensure_ascii=False))
if solo:   # con SOLO i blocchi si risolvono per id: niente camminata su tutte le page
    src = src.replace("for (const p of figma.root.children) { if (p.isPageDivider",
                      "if (SOLO) for (const id of SOLO) { const b = await figma.getNodeByIdAsync(id); if (b) blocchi.push(b) }\n"
                      "else for (const p of figma.root.children) { if (p.isPageDivider", 1)
sys.stdout.write(src)
