#!/usr/bin/env python3
"""Monta `scratchpad/ciclo-schermate/figma-altezze.json` dal TSV grezzo
prodotto da `tools/gate/dump_altezze.js`.

Il JSON e' `{pagina: [xs, sm, md, lg]}` e le chiavi devono coincidere con
quelle di `kit-altezze.tsv`: e' su quel join che lavora classifica.py, e una
chiave che non combacia sparisce dalla classifica SENZA errore.

USO: python3 tools/gate/monta_altezze.py
"""
import json, os, re, sys

R = os.path.join(os.path.dirname(__file__), '..', '..')
D = os.path.join(R, 'scratchpad', 'ciclo-schermate')
GREZZO = os.path.join(D, 'grezzo', 'figma.tsv')

# Il nome del frame porta anche la descrizione ("a01 · Concept A (Elenco)"):
# la chiave e' il pezzo prima del ' · '. Tre pagine hanno un nome di frame che
# non coincide con quello del kit, e vanno tradotte a mano.
ALIAS = {'bpol/conti': 'conti', 'bpol/carte': 'carte', 'index': 'myposte-index'}
BANDE = ['xs', 'sm', 'md', 'lg']


def chiave(nome):
    k = nome.split(' · ')[0].strip()
    return ALIAS.get(k, k)


def main():
    if not os.path.exists(GREZZO):
        sys.exit('manca %s — esegui prima tools/gate/dump_altezze.js in use_figma' % GREZZO)
    alt = {}
    for riga in open(GREZZO):
        riga = riga.rstrip('\n')
        if not riga:
            continue
        nome, banda, larg, h = riga.split('\t')
        alt.setdefault(chiave(nome), {})[banda] = float(h)

    fuori = {p: sorted(v) for p, v in alt.items() if sorted(v) != sorted(BANDE)}
    if fuori:
        sys.exit('pagine senza tutte e quattro le bande: %s' % fuori)

    # il join con il kit e' la vera guardia: una chiave che non combacia non
    # fallisce, sparisce — ed e' esattamente il modo in cui una base invecchia.
    attese = set()
    for riga in open(os.path.join(D, 'kit-altezze.tsv')):
        if riga.strip():
            attese.add(riga.split('\t')[0])
    mancanti, in_piu = attese - set(alt), set(alt) - attese
    if mancanti or in_piu:
        sys.exit('chiavi non allineate col kit — mancanti: %s · in piu: %s'
                 % (sorted(mancanti), sorted(in_piu)))

    out = {p: [alt[p][b] for b in BANDE] for p in sorted(alt)}
    dest = os.path.join(D, 'figma-altezze.json')
    with open(dest, 'w') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('scritte %d pagine in %s' % (len(out), dest))


if __name__ == '__main__':
    main()
