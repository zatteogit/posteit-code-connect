#!/usr/bin/env python3
"""Classifica le 50 schermate per distanza dal kit — e' il modo di SCEGLIERE
la prossima schermata del ciclo, che va scelta con la misura e non a intuito.

Confronta `scratchpad/ciclo-schermate/kit-altezze.tsv` (lato kit, protocollo
`--fermo`) con `figma-altezze.json` (altezze dei 200 frame di pagina).

ATTENZIONE alle tre sezioni che tengono `lg` a 1200 e non a 1334 (Assistenza,
Cerca, Login): il confronto va fatto alla larghezza del FRAME, non alla banda.
Un delta calcolato a 1334 su un frame da 1200 e' un numero senza significato.

PRIORITA' (direttive utente, 12/08): con `--form` l'ordine e' a tre fasce —
prima le schermate con un **form**, poi le attivita' **post login**, poi il
resto — e dentro ogni fascia vale sempre la distanza dal kit.

Nessuna delle due appartenenze si decide a occhio: le dice
`scratchpad/censimento-form.json`, prodotto da `scratchpad/censimento-form.py`.

- **form**: conta i controlli DENTRO `<main>` sugli include SSI risolti. Fuori
  dal `main` la risposta sarebbe «sono tutte form», perche' testata e piede
  portano una form di ricerca su tutte e 50. Al gruppo appartengono anche le
  pagine del funnel senza controlli (`form-esito-01` e' l'esito di un form: e'
  il «o simili» della direttiva).
- **post login**: e' la TESTATA a dirlo, non il percorso del file. Il kit ha
  include distinti per lo stato loggato (`navbar-content-default-logged`,
  `header-content-fedbar-logged`), e vanno cercati nel SORGENTE: `ssi_inline`
  risolve gli include e nel file prodotto quel percorso non esiste piu'.

USO: python3 tools/gate/classifica.py [--form]
"""
import json, sys, os
R = os.path.join(os.path.dirname(__file__), '..', '..')
D = os.path.join(R, 'scratchpad', 'ciclo-schermate')
LG1200 = {'assistenza-home', 'assistenza-chiamaci', 'assistenza-recupero-credenziali',
          'cerca', 'cerca-mappa', 'cerca-mappa-risultati', 'cerca-risultati',
          'cerca-risultati-luoghi', 'cerca-spedizioni', 'login'}
PER_FORM = '--form' in sys.argv


def gruppi():
    """(form, post-login). Il censimento e' la fonte; il prefisso del nome serve
    solo per il funnel senza controlli."""
    p = os.path.join(R, 'scratchpad', 'censimento-form.json')
    if not os.path.exists(p):
        print('⚠ manca scratchpad/censimento-form.json: '
              'python3 scratchpad/censimento-form.py > scratchpad/censimento-form.json')
        return set(), set()
    d = [x for x in json.load(open(p)) if 'errore' not in x]
    f = {x['nome'] for x in d
         if x['controlli'] or x['form'] or x['nome'].startswith('form-') or x['nome'] == 'login'}
    pl = {x['nome'] for x in d if x.get('postLogin')}
    return f, pl


FORM, POSTLOGIN = gruppi() if PER_FORM else (set(), set())
fascia = lambda n: 0 if n in FORM else (1 if n in POSTLOGIN else 2)
ETICHETTA = {0: '— con form —', 1: '— post login —', 2: '— il resto —'}

fig = json.load(open(os.path.join(D, 'figma-altezze.json')))
kit = {}
for r in open(os.path.join(D, 'kit-altezze.tsv')):
    n, w, h = r.split()
    # ⚠ float, non int: il kit produce fondi frazionari (approfondimento a 1024
    # misura 2297,1875) e troncarli inventa un residuo di 1px che nessuna
    # correzione puo' chiudere.
    kit.setdefault(n, {})[int(w)] = float(h)

righe, mancanti = [], []
for n, f in fig.items():
    lgw = 1200 if n in LG1200 else 1334
    k = kit.get(n, {})
    kv = [k.get(414), k.get(768), k.get(1024), k.get(lgw)]
    if any(v is None for v in kv):
        mancanti.append((n, kv)); continue
    d = [f[i] - kv[i] for i in range(4)]
    righe.append((sum(abs(x) for x in d), n, d, kv, f))
# fascia (form → post login → resto), poi la distanza dal kit
righe.sort(key=lambda r: (fascia(r[1]), r[0]))
print('%-34s %-9s %-30s %s' % ('pagina', 'somma|Δ|', 'delta xs/sm/md/lg', 'kit xs/sm/md/lg'))
gruppo = None
for s, n, d, kv, f in righe:
    g = fascia(n)
    if PER_FORM and g != gruppo:
        print(ETICHETTA[g])
        gruppo = g
    # le altezze Figma sono float (un wrap con bordo chiude su .03): si arrotonda
    # per la stampa, non per il conto — un delta di 0,2 deve restare visibile come 0,2
    fmt = lambda x: f'{x:+.0f}' if abs(x - round(x)) < 0.05 else f'{x:+.2f}'
    print('%-34s %-9s %-30s %s' % (n, f'{s:.0f}' if abs(s - round(s)) < 0.05 else f'{s:.2f}',
                                   '/'.join(fmt(x) for x in d), '/'.join(map(str, kv))))
if mancanti:
    print('\n⚠ senza misura kit (rendere prima gli scatti):')
    for n, kv in mancanti: print('  %-34s %s' % (n, kv))
