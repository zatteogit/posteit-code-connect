#!/usr/bin/env python3
"""Tabella nome -> componentKey della library esterna di icone e illustrazioni
(`wh4cIS4loTocyflgpCl1ce`), che e' l'unica sorgente ammessa per icone e
illustrazioni (regola non negoziabile, CLAUDE.md).

PERCHE' ESISTE. Per mettere un'icona in un componente serve la sua
`componentKey`, e l'unico modo che avevo era `search_design_system`, che per
ogni interrogazione restituisce anche decine di variabili e stili non richiesti:
~15k token per sapere una stringa di 40 caratteri. Con questa tabella la stessa
domanda costa un `grep`. Il 26/08, riempiendo i gusci di `bacheca-messaggio`,
tre icone sarebbero costate tre ricerche.

La tabella e' un CACHE, non una verita': si rigenera con `--rifai` (serve
FIGMA_TOKEN nell'ambiente, MAI scritto su file). Una library che cambia rende
la cache stale in silenzio — quindi chi non trova un nome ricarica, non
conclude che l'icona non esista.

USO
  python3 tools/gate/chiavi_icone.py 047a-inventory        # cerca (sottostringa)
  python3 tools/gate/chiavi_icone.py --rifai               # riscarica la cache
"""
import json, os, sys, subprocess

R = os.path.join(os.path.dirname(__file__), '..', '..')
CACHE = os.path.join(R, 'scratchpad', 'ciclo-schermate', 'chiavi-icone.tsv')
FILEKEY = 'wh4cIS4loTocyflgpCl1ce'


def rifai():
    tok = os.environ.get('FIGMA_TOKEN')
    if not tok:
        sys.exit('serve FIGMA_TOKEN nell\'ambiente (non scriverlo su file)')
    out = subprocess.run(
        ['curl', '-s', '-H', 'X-Figma-Token: ' + tok,
         'https://api.figma.com/v1/files/%s/components' % FILEKEY],
        capture_output=True, text=True).stdout
    d = json.loads(out)
    comps = d.get('meta', {}).get('components')
    if not comps:
        sys.exit('risposta senza componenti: %s' % out[:200])
    righe = sorted((c['name'], c['key']) for c in comps)
    with open(CACHE, 'w') as f:
        for n, k in righe:
            f.write('%s\t%s\n' % (n, k))
    print('scritti %d componenti in %s' % (len(righe), CACHE))


def cerca(ago):
    if not os.path.exists(CACHE):
        sys.exit('cache assente: esegui --rifai')
    trovati = [r.rstrip('\n').split('\t') for r in open(CACHE) if ago.lower() in r.lower()]
    if not trovati:
        sys.exit('nessun nome contiene %r — la cache puo\' essere vecchia: --rifai' % ago)
    for n, k in trovati:
        print('%-52s %s' % (n, k))


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    if sys.argv[1] == '--rifai':
        rifai()
    else:
        cerca(sys.argv[1])
