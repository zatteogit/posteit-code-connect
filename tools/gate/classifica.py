#!/usr/bin/env python3
"""Classifica le 50 schermate per distanza dal kit — e' il modo di SCEGLIERE
la prossima schermata del ciclo, che va scelta con la misura e non a intuito.

Confronta `scratchpad/ciclo-schermate/kit-altezze.tsv` (lato kit, protocollo
`--fermo`) con `figma-altezze.json` (altezze dei 200 frame di pagina).

ATTENZIONE alle tre sezioni che tengono `lg` a 1200 e non a 1334 (Assistenza,
Cerca, Login): il confronto va fatto alla larghezza del FRAME, non alla banda.
Un delta calcolato a 1334 su un frame da 1200 e' un numero senza significato.

PRIORITA' AI FORM (direttiva utente, 12/08): con `--form` le schermate che
contengono un form vengono PRIMA di tutte le altre, e dentro ciascuno dei due
gruppi vale sempre la distanza dal kit. Chi ha il form non si decide a occhio:
lo dice `scratchpad/censimento-form.json`, prodotto da
`scratchpad/censimento-form.py`, che risolve gli include SSI di ogni pagina e
conta i controlli DENTRO `<main>` — testata e piede hanno una form di ricerca su
tutte e 50 le pagine, quindi contarli fuori dal `main` avrebbe risposto «sono
tutte form». Al gruppo appartengono anche le pagine del funnel che di controlli
non ne hanno (`form-esito-01` e' l'esito di un form: e' il «o simili»).

USO: python3 tools/gate/classifica.py [--form]
"""
import json, sys, os
R = os.path.join(os.path.dirname(__file__), '..', '..')
D = os.path.join(R, 'scratchpad', 'ciclo-schermate')
LG1200 = {'assistenza-home', 'assistenza-chiamaci', 'assistenza-recupero-credenziali',
          'cerca', 'cerca-mappa', 'cerca-mappa-risultati', 'cerca-risultati',
          'cerca-risultati-luoghi', 'cerca-spedizioni', 'login'}
PER_FORM = '--form' in sys.argv


def form_set():
    """Le schermate del gruppo form. Il censimento e' la fonte; il prefisso del
    nome serve solo per il funnel senza controlli."""
    p = os.path.join(R, 'scratchpad', 'censimento-form.json')
    if not os.path.exists(p):
        print('⚠ manca scratchpad/censimento-form.json: '
              'python3 scratchpad/censimento-form.py > scratchpad/censimento-form.json')
        return set()
    d = [x for x in json.load(open(p)) if 'errore' not in x]
    return {x['nome'] for x in d
            if x['controlli'] or x['form'] or x['nome'].startswith('form-') or x['nome'] == 'login'}


FORM = form_set() if PER_FORM else set()

fig = json.load(open(os.path.join(D, 'figma-altezze.json')))
kit = {}
for r in open(os.path.join(D, 'kit-altezze.tsv')):
    n, w, h = r.split()
    kit.setdefault(n, {})[int(w)] = int(h)

righe, mancanti = [], []
for n, f in fig.items():
    lgw = 1200 if n in LG1200 else 1334
    k = kit.get(n, {})
    kv = [k.get(414), k.get(768), k.get(1024), k.get(lgw)]
    if any(v is None for v in kv):
        mancanti.append((n, kv)); continue
    d = [f[i] - kv[i] for i in range(4)]
    righe.append((sum(abs(x) for x in d), n, d, kv, f))
# 0 = gruppo form, 1 = il resto; dentro il gruppo, la distanza dal kit
righe.sort(key=lambda r: (0 if r[1] in FORM else 1, r[0]))
print('%-34s %-9s %-30s %s' % ('pagina', 'somma|Δ|', 'delta xs/sm/md/lg', 'kit xs/sm/md/lg'))
gruppo = None
for s, n, d, kv, f in righe:
    g = 0 if n in FORM else 1
    if PER_FORM and g != gruppo:
        print('— con form —' if g == 0 else '— senza form —')
        gruppo = g
    # le altezze Figma sono float (un wrap con bordo chiude su .03): si arrotonda
    # per la stampa, non per il conto — un delta di 0,2 deve restare visibile come 0,2
    fmt = lambda x: f'{x:+.0f}' if abs(x - round(x)) < 0.05 else f'{x:+.2f}'
    print('%-34s %-9s %-30s %s' % (n, f'{s:.0f}' if abs(s - round(s)) < 0.05 else f'{s:.2f}',
                                   '/'.join(fmt(x) for x in d), '/'.join(map(str, kv))))
if mancanti:
    print('\n⚠ senza misura kit (rendere prima gli scatti):')
    for n, kv in mancanti: print('  %-34s %s' % (n, kv))
