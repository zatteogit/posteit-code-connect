#!/usr/bin/env python3
"""Quali blocchi `main > .content` del kit portano `display-pop`, pagina per pagina.

E' il lato KIT dell'invariante che ha retto il giro del 15/08: `display-pop` e' una
classe del BLOCCO, mai del `<body>`, e in Figma dev'essere un pin di
`Typography Variant` sul frame del blocco — non sul frame di pagina.

USO
    python3 tools/gate/censimento_display_pop.py
Scrive `scratchpad/display-pop-per-blocco.json` (`{pagina: [bool, ...]}`) e stampa
la tabella con la stringa `P`/`.` da confrontare con il dump dei pin lato Figma.

⚠ DUE TRAPPOLE, pagate tutte e due.

1. **`.content` sta anche FUORI da `<main>`**: veste la testata e il piede. Contando
   tutto il documento, `banner` dava 7 blocchi invece di 2. Si conta solo dentro
   `<main>`.
2. **Il kit COMMENTA VIA interi blocchi, e un blocco commentato non e' un blocco.**
   `home`, `landing` e `premium` ne hanno uno ciascuno dentro `<!-- ... -->`: contandoli
   il censimento dava 213 blocchi invece di 210, e su quelle tre pagine la mappa degli
   indici usciva sfasata di uno — cioe' esattamente il modo di accendere il pin sul
   blocco sbagliato. Il primo sintomo e' stato «Figma ha 10 blocchi e il kit 11»: era
   il censimento a sbagliare, non Figma.

   ⚠ Nel togliere i commenti va risparmiata la direttiva SSI, che E' un commento
   (`<!--#include ... -->`): la classe negata e' `<!--(?!#)`.
"""
import json
import os
import re

R = os.path.join(os.path.dirname(__file__), '..', '..')
KIT = os.path.join(R, 'kit_posteit_current')
DEST = os.path.join(R, 'scratchpad', 'display-pop-per-blocco.json')

# un blocco commentato non si rende: via i commenti HTML, ma NON le direttive SSI
COMMENTO = re.compile(r'<!--(?!#)(?:(?!-->).)*?-->', re.S)
MAIN = re.compile(r'<main\b.*?</main>', re.S)
BLOCCO = re.compile(r'<div class="(content(?:\s[^"]*)?)"')


def main():
    righe = [r.split('\t') for r in
             open(os.path.join(R, 'scratchpad', 'pagine.tsv')).read().strip().split('\n')]
    out, tot, pop = {}, 0, 0
    for nome, path in righe:
        txt = open(os.path.join(KIT, path.lstrip('/')), errors='replace').read()
        m = MAIN.search(txt)
        if not m:
            raise SystemExit('%s: nessun <main>' % nome)
        blocchi = BLOCCO.findall(COMMENTO.sub('', m.group(0)))
        pops = ['display-pop' in b for b in blocchi]
        out[nome] = pops
        tot += len(pops)
        pop += sum(pops)
        stato = 'TUTTI' if pops and all(pops) else ('NESSUNO' if not any(pops) else 'MISTO')
        print('%-32s %2d blocchi  pop %2d  %-7s %s'
              % (nome, len(pops), sum(pops), stato,
                 ''.join('P' if p else '.' for p in pops)))
    print('\ntotale %d blocchi `main > .content`, di cui %d pop' % (tot, pop))
    with open(DEST, 'w') as f:
        json.dump(out, f, indent=1)
        f.write('\n')
    print('scritto %s' % DEST)


if __name__ == '__main__':
    main()
