#!/usr/bin/env python3
"""Unisce le parti di `dump_altezze.js` in `grezzo/figma.tsv`, e si RIFIUTA se
il taglio non torna.

PERCHE' ESISTE. La camminata sui 200 frame con il ricalcolo forzato fino alle
foglie non sta in una `use_figma`: va spezzata (taglio interlacciato,
`PARTE`/`PARTI`). Spezzare la chiamata e' legittimo; **ricucire due risposte a
mano no** — e' gia' costato una diagnosi, il 13/08, quando una riga ri-digitata
dentro un TSV prodotto dalla macchina accusava 23px su una banda che non li
aveva. Un taglio dichiarato si ricontrolla: qui le guardie sono il TOTALE, la
copertura delle quattro bande per ogni schermata e l'assenza di duplicati.
"""
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
PARTI = RADICE / 'scratchpad/ciclo-schermate/grezzo/parti'
USCITA = RADICE / 'scratchpad/ciclo-schermate/grezzo/figma.tsv'
ATTESI, BANDE = 204, {'xs', 'sm', 'md', 'lg'}   # 204 da quando `ui-elements-form` e' entrata
# (05/09): e' l'unica delle schermate a venire dal gruppo «Design language system» di
# `index.shtml` invece che da «Pagine esemplificative», quindi sta in una sezione sua.
# Prima 200, da quando `banner` e' uscita (03/09):
# era un SOTTOINSIEME PROPRIO di `home` — 8 include tutti gia' in home, e in Figma 33 main
# contro 65, con l'insieme «solo in banner» vuoto — quindi come esempio non aggiungeva nulla.
# Prima 200 (49 schermate del kit senza `banner`, piu' `menu` e `menu-detail`), 200 da `menu`
# il 20/08, 196 mentre `menu` stava fuori. 204 dal 06/09, quando la page ha guadagnato
# `ui-elements-form · UI Forms Elements`: una VETRINA del kit che non e' fra le 50 pagine di
# `pagine.tsv`, quindi entra nel dump ma non nel ciclo per schermata — `monta_altezze.py` la
# elenca fra le `in_piu`, ed e' corretto che ci stia.

righe = []
for i in range(4):
    p = PARTI / f'p{i}.txt'
    if not p.exists():
        sys.exit(f'manca la parte {i} ({p}) — il taglio e\' incompleto')
    n = 0
    for r in p.read_text().splitlines():
        if not r.strip():
            continue
        righe.append(r.replace('\\t', '\t'))
        n += 1
    if n != ATTESI // 4:
        sys.exit(f'parte {i}: {n} righe, attese {ATTESI // 4}')

if len(righe) != ATTESI:
    sys.exit(f'{len(righe)} righe in tutto, attese {ATTESI}')

per = {}
for r in righe:
    c = r.split('\t')
    if len(c) != 4:
        sys.exit(f'riga malformata: {r!r}')
    per.setdefault(c[0], set()).add(c[1])

monche = {k: sorted(v) for k, v in per.items() if v != BANDE}
if monche:
    sys.exit(f'schermate senza tutte e quattro le bande: {monche}')
if len(righe) != len(set(righe)):
    sys.exit('righe duplicate: due parti si sovrappongono')

somma = sum(float(r.split('\t')[3]) for r in righe)
USCITA.write_text('\n'.join(righe) + '\n')
print(f'{len(righe)} righe, {len(per)} schermate, checksum {somma:.4f} → {USCITA}')
