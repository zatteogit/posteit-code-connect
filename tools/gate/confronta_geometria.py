#!/usr/bin/env python3
"""Confronta due fotografie di `dump_geometria_nodi.js` e dice CHE COSA si e' mosso.

    python3 tools/gate/confronta_geometria.py prima dopo

Le due cartelle stanno sotto scratchpad/ciclo-schermate/geometria/ e contengono
p0..p3.txt. NON sotto scratchpad/tmp/, che e' gitignored: questa fotografia e'
l'UNDO di una conversione irreversibile, e un undo che muore col container non
e' un undo.

Il verdetto non e' un totale: e' l'elenco dei frame il cui HASH e' cambiato,
con il delta di conteggio nodi e di somma larghezze/altezze. Un frame che non
compare non si e' mosso di un centesimo.

⚠ La guardia si RIFIUTA se manca una parte o se il totale dei frame non e' 200:
un dump incompleto e' TSV valido, si apre e risponde a tutto — la lezione dei
dump troncati del 06/08.
"""
import sys, os, collections

def carica(cartella):
    base = os.path.join('scratchpad', 'ciclo-schermate', 'geometria', cartella)
    righe = {}
    for p in range(4):
        f = os.path.join(base, 'p%d.txt' % p)
        if not os.path.exists(f):
            sys.exit('manca %s — il taglio interlacciato non e\' completo' % f)
        for r in open(f, encoding='utf-8'):
            r = r.rstrip('\n')
            if not r: continue
            nome, n, sw, sh, h = r.split('\t')
            if nome in righe: sys.exit('frame duplicato fra le parti: %s' % nome)
            righe[nome] = (int(n), float(sw), float(sh), h)
    if len(righe) != 200:
        sys.exit('%s: %d frame invece di 200' % (cartella, len(righe)))
    return righe

def main():
    if len(sys.argv) != 3: sys.exit(__doc__)
    a, b = carica(sys.argv[1]), carica(sys.argv[2])
    if set(a) != set(b):
        solo_a = sorted(set(a) - set(b)); solo_b = sorted(set(b) - set(a))
        sys.exit('i due dump non hanno gli stessi frame\n  solo in %s: %s\n  solo in %s: %s'
                 % (sys.argv[1], solo_a, sys.argv[2], solo_b))
    mossi = []
    for nome in sorted(a):
        (na, swa, sha, ha) = a[nome]; (nb, swb, shb, hb) = b[nome]
        if ha != hb:
            mossi.append((nome, nb - na, round(swb - swa, 2), round(shb - sha, 2)))
    print('frame confrontati: %d' % len(a))
    print('frame IDENTICI al centesimo: %d' % (len(a) - len(mossi)))
    print('frame MOSSI: %d' % len(mossi))
    if mossi:
        print()
        print('%-46s %7s %12s %12s' % ('frame', 'Δnodi', 'Δsomma w', 'Δsomma h'))
        for nome, dn, dw, dh in sorted(mossi, key=lambda r: -abs(r[3])):
            print('%-46s %7d %12.2f %12.2f' % (nome[:46], dn, dw, dh))
        print()
        per = collections.Counter(n.rsplit(' — ', 1)[0] for n, *_ in mossi)
        print('per schermata:', dict(per.most_common()))

main()
