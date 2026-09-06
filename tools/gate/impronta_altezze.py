#!/usr/bin/env python3
"""Impronta FNV-1a a 32 bit di una parte del dump altezze — il gate in un numero.

PERCHE' ESISTE. Confrontare le SOMME di parte non basta: due errori di segno
opposto dentro la stessa parte la lasciano identica alla cifra (03/09: `landing`
+24, `premium` +24 e `bacheca-messaggio` -48, tutti in `p1`). Il confronto riga
per riga e' la regola, e questo strumento lo riduce a un intero che
`dump_altezze.js` calcola dall'altro lato con la STESSA funzione — `Math.imul`,
che e' esatta a 32 bit; `h * 0x01000193` sfonda i 2^53 del double e non e'
confrontabile.

USO
  python3 tools/gate/impronta_altezze.py [parti/p0.txt ...]
"""
import sys, pathlib

def fnv(s: str) -> int:
    h = 0x811c9dc5
    for ch in s:
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return h

base = pathlib.Path(__file__).resolve().parents[2] / 'scratchpad/ciclo-schermate/grezzo/parti'
files = [pathlib.Path(a) for a in sys.argv[1:]] or sorted(base.glob('p*.txt'))
for f in files:
    righe = [r for r in f.read_text().rstrip('\n').split('\n') if r]
    somma = sum(float(r.split('\t')[3]) for r in righe)
    print(f'{f.name}\tn={len(righe)}\tsomma={round(somma,4)}\timpronta={fnv(chr(10).join(sorted(righe)))}')
