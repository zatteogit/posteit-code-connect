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

# Schermate temporaneamente FUORI dalla page «Pages» (id 11039:77203) (decisione
# dell'utente, 14/08 per `menu`). Il dump non le trova, e senza questa deroga
# il join col kit fallisce — giustamente, perche' una chiave che sparisce e'
# esattamente il modo in cui una base invecchia. La deroga porta avanti i
# valori dell'ultima base e li DICHIARA: un numero riportato senza dire da dove
# viene e' peggio di un numero mancante.
FUORI_PAGE = set()   # `menu` e' rientrata il 20/08: nessuna schermata fuori dalla page

# RITIRATE dal ciclo per scelta editoriale — diverse da FUORI_PAGE, che sono
# schermate ancora del ciclo che tengono i valori dell'ultima base. Queste il kit
# ce le ha (quindi restano in `kit-altezze.tsv`, che misura il KIT e non il ciclo)
# ma non sono piu' rappresentate in Figma, e il join col kit deve saperlo: senza
# questa riga `monta_altezze.py` si rifiuta per sempre, e chi lo rilegge fra un
# mese non sa se sia un ritiro voluto o una schermata persa.
#
# `banner` (03/09, decisione dell'utente): non dava valore aggiunto come esempio
# perche' e' un SOTTOINSIEME PROPRIO di `home`. Misurato su tutti e due i lati —
# nel kit 8 include, tutti gia' in `home` (che ne ha 33), zero esclusivi; in Figma
# 33 main contro i 65 di `home`, con l'insieme «solo in banner» VUOTO.
# ⚠ Le sue misure NON si buttano: `scratchpad/schermata-banner.md` porta i fatti
# dell'hero (`.content-wrap` 628·405·470·470, la costante 37, il carosello in
# autoplay da fissare) che servono a `home`, `landing`, `premium` e
# `milano-cortina`, che quell'hero lo condividono.
RITIRATE = {'banner'}

# DA COSTRUIRE — il kit le misura, Figma non le ha ANCORA. E' il terzo caso, e
# non va confuso con gli altri due: `FUORI_PAGE` sono schermate che i frame li
# hanno avuti e li riavranno (si riportano i valori), `RITIRATE` sono uscite dal
# ciclo per scelta (si escludono e basta). Queste sono ENTRATE nel ciclo e
# aspettano di essere costruite: escluderle in silenzio le farebbe sparire dalla
# classifica senza un errore, che e' il modo in cui una base invecchia.
# Per questo si STAMPANO a ogni corsa, e la riga sotto e' la lista dei lavori.
#
# ⚠ L'insieme e' VUOTO dal 05/09, e va tenuto tale: `ui-elements-form` — l'ultima
# entrata, per decisione dell'utente del 04/09 — ha i suoi quattro frame dal
# 05/09, quindi `ATTESI` e' salito a 204 in `dump_altezze.js` e in
# `unisci_altezze.py` e i baseline delle parti sono stati rigenerati. La riga
# resta perche' il terzo caso esiste: una schermata misurata nel kit e non
# ancora in Figma non e' ne' FUORI_PAGE (che ha i frame e li riavra') ne'
# RITIRATA (che e' uscita per scelta), e senza questo insieme sparirebbe dalla
# classifica senza un errore.
DA_COSTRUIRE = set()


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

    monche = {p: sorted(v) for p, v in alt.items() if sorted(v) != sorted(BANDE)}
    if monche:
        sys.exit('pagine senza tutte e quattro le bande: %s' % monche)

    # le schermate fuori dalla page tengono i valori dell'ultima base, e si
    # dichiarano. Se una NON e' piu' recuperabile, si fallisce: portare avanti
    # un buco in silenzio e' la classe di difetto che questo file esiste per
    # impedire.
    dest = os.path.join(D, 'figma-altezze.json')
    riportate = []
    for p in sorted(FUORI_PAGE - set(alt)):
        vecchia = json.load(open(dest)) if os.path.exists(dest) else {}
        if p not in vecchia:
            sys.exit('%s e\' dichiarata fuori dalla page ma non c\'e\' nemmeno '
                     'nella base precedente: non ho valori da riportare' % p)
        alt[p] = dict(zip(BANDE, vecchia[p]))
        riportate.append(p)

    # il join con il kit e' la vera guardia: una chiave che non combacia non
    # fallisce, sparisce — ed e' esattamente il modo in cui una base invecchia.
    attese = set()
    for riga in open(os.path.join(D, 'kit-altezze.tsv')):
        if riga.strip():
            attese.add(riga.split('\t')[0])
    mancanti, in_piu = attese - set(alt) - RITIRATE - DA_COSTRUIRE, set(alt) - attese
    if mancanti or in_piu:
        sys.exit('chiavi non allineate col kit — mancanti: %s · in piu: %s'
                 % (sorted(mancanti), sorted(in_piu)))

    out = {p: [alt[p][b] for b in BANDE] for p in sorted(alt)}
    with open(dest, 'w') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('scritte %d pagine in %s (%d dal dump)' % (len(out), dest, len(out) - len(riportate)))
    if riportate:
        print('⚠ valori RIPORTATI dalla base precedente (fuori dalla page): %s'
              % ', '.join(riportate))
    da_fare = sorted(DA_COSTRUIRE)
    if da_fare:
        print('⚠ misurate nel kit e NON ancora in Figma (da costruire): %s'
              % ', '.join(da_fare))


if __name__ == '__main__':
    main()
