#!/usr/bin/env python3
"""Classifica le 50 schermate per distanza dal kit — e' il modo di SCEGLIERE
la prossima schermata del ciclo, che va scelta con la misura e non a intuito.

Confronta `scratchpad/ciclo-schermate/kit-altezze.tsv` (lato kit, protocollo
`--fermo`) con `figma-altezze.json` (altezze dei 200 frame di pagina).

ATTENZIONE alle tre sezioni che tengono `lg` a 1200 e non a 1334 (Assistenza,
Cerca, Login): il confronto va fatto alla larghezza del FRAME, non alla banda.
Un delta calcolato a 1334 su un frame da 1200 e' un numero senza significato.

PRIORITA'. Due direttive, e la seconda sostituisce la prima.

- 12/08, `--form`: tre fasce — prima le schermate con un **form**, poi le
  attivita' **post login**, poi il resto — e dentro ogni fascia la distanza dal
  kit.
- 20/08, `--grappolo`: l'ordine e' per **grappolo di condivisione**, partendo
  dal MOZZO. Le aperte non sono casi indipendenti: correggere
  `cards-comparison-01` su `scheda-default` chiude lo stesso blocco su `a02`, e
  con l'ordine a fasce quella parentela non si vede. Il grappolo lo misura
  `tools/gate/condivisione.py` sugli include SSI del `main`; qui si ordina.

I due flag si escludono: `--grappolo` vince, e l'appartenenza alle fasce resta
STAMPATA (il marcatore ▸ / ●) perche' e' un'informazione, non piu' un ordine.

Nessuna delle due appartenenze si decide a occhio: le dice
`scratchpad/censimento-form.json`, prodotto da `scratchpad/censimento-form.py`.

- **form**: conta i controlli DENTRO `<main>` sugli include SSI risolti. Fuori
  dal `main` la risposta sarebbe «sono tutte form», perche' header e footer
  portano una form di ricerca su tutte e 50. Al gruppo appartengono anche le
  pagine del funnel senza controlli (`form-esito-01` e' l'esito di un form: e'
  il «o simili» della direttiva).
- **post login**: e' la HEADER a dirlo, non il percorso del file. Il kit ha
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
# SCHERMATE TAGLIATE DI PROPOSITO (decisione dell'utente, 26/08). `menu` rende il
# drilldown, che nel kit e' `position: fixed` e copre dal fondo dell'header al
# fondo del VIEWPORT: sotto, la pagina continua e resta scoperta. Su una tavola
# statica le due cose non stanno insieme — «o copri tutto col bianco o va
# tagliato» — e la scelta e' stata il taglio, con `primaryAxisSizingMode: FIXED`
# all'altezza del viewport e `clipsContent`.
#
# Il confronto col kit misura il DOCUMENTO, quindi su una schermata tagliata da'
# un delta enorme che non e' un difetto. Va escluso dalla classifica e DETTO: il
# 26/08 il taglio e' stato scambiato per il difetto «frame di pagina FIXED» gia'
# censito il 19/08 e disfatto. Un valore deliberato che non si dichiara viene
# ripristinato dal primo cancello che passa.
TAGLIATE = {
    'menu': 'drilldown a tutto schermo: il frame e\' tagliato al viewport',
    # `menu-detail` e' la STESSA pagina col drilldown aperto al livello 2, quindi vale la
    # stessa decisione: il frame e' tagliato al viewport (736 / 1194 / 1024 / 1334) e le sue
    # righe nel kit sono quelle di `menu`, cioe' di `b01`. Senza questa voce la classifica la
    # riporta a Sigma 3795 come se fosse la schermata piu' lontana del ciclo, quando invece e'
    # la differenza fra un frame tagliato e una pagina intera. `dump_altezze.js` lo sapeva gia'
    # (`TAGLIATE = /^menu(-detail)? · /`); qui mancava, ed e' il posto dove si legge.
    'menu-detail': 'drilldown al livello 2: il frame e\' tagliato al viewport, come `menu`',
}

PER_FORM = '--form' in sys.argv
PER_GRAPPOLO = '--grappolo' in sys.argv
# `--grappolo` ha bisogno delle fasce per STAMPARLE, quindi accende il censimento
if PER_GRAPPOLO:
    PER_FORM = True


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

righe, mancanti, tagliate = [], [], []
for n, f in fig.items():
    lgw = 1200 if n in LG1200 else 1334
    k = kit.get(n, {})
    kv = [k.get(414), k.get(768), k.get(1024), k.get(lgw)]
    if any(v is None for v in kv):
        mancanti.append((n, kv)); continue
    if n in TAGLIATE:
        tagliate.append((n, TAGLIATE[n], f)); continue
    d = [f[i] - kv[i] for i in range(4)]
    righe.append((sum(abs(x) for x in d), n, d, kv, f))
if PER_GRAPPOLO:
    # ordine per grappolo: le CHIUSE non entrano nel calcolo — un grappolo si
    # misura su cio' che resta da fare, altrimenti il mozzo lo detta chi ha gia'
    # finito. «Chiusa» e' un GIUDIZIO (numeri + cancello visivo), non una soglia:
    # si legge dall'unico posto che lo tiene, `tavola_stato.CHIUSE`. Una soglia
    # numerica qui sarebbe un secondo elenco che diverge in silenzio dal primo —
    # l'errore gia' pagato il 19/08 con la copia locale delle fasce.
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from condivisione import mappa as _mappa, ordine as _ordine
    from tavola_stato import CHIUSE as _CHIUSE
    _sig = {r[1]: r[0] for r in righe}
    _aperte = [n for n in _sig if n not in _CHIUSE]
    _ord = _ordine(_mappa(), _aperte, _sig)
    _pos = {n: i for i, n in enumerate(_ord)}
    # chiuse in coda, per distanza; aperte nell'ordine del grappolo
    righe.sort(key=lambda r: (0, _pos[r[1]]) if r[1] in _pos else (1, r[0]))
else:
    # fascia (form → post login → resto), poi la distanza dal kit
    righe.sort(key=lambda r: (fascia(r[1]), r[0]))
print('%-34s %-9s %-30s %s' % ('pagina', 'somma|Δ|', 'delta xs/sm/md/lg', 'kit xs/sm/md/lg'))
gruppo = None
if PER_GRAPPOLO:
    print('— da fare, per GRAPPOLO (dal mozzo) —')
for s, n, d, kv, f in righe:
    g = fascia(n)
    if PER_GRAPPOLO:
        if (n in _pos) != (gruppo != 'chiuse') and gruppo is not None:
            pass
        if n not in _pos and gruppo != 'chiuse':
            print('— chiuse (giudizio: numeri + cancello visivo), per distanza —')
            gruppo = 'chiuse'
        print('%-34s %-9s %-30s %s' % (
            ('▸ ' if n in FORM else ('● ' if n in POSTLOGIN else '  ')) + n,
            f'{s:.0f}' if abs(s - round(s)) < 0.05 else f'{s:.2f}',
            '/'.join((f'{x:+.0f}' if abs(x - round(x)) < 0.05 else f'{x:+.2f}') for x in d),
            '/'.join(map(str, kv))))
        continue
    if PER_FORM and g != gruppo:
        print(ETICHETTA[g])
        gruppo = g
    # le altezze Figma sono float (un wrap con bordo chiude su .03): si arrotonda
    # per la stampa, non per il conto — un delta di 0,2 deve restare visibile come 0,2
    fmt = lambda x: f'{x:+.0f}' if abs(x - round(x)) < 0.05 else f'{x:+.2f}'
    print('%-34s %-9s %-30s %s' % (n, f'{s:.0f}' if abs(s - round(s)) < 0.05 else f'{s:.2f}',
                                   '/'.join(fmt(x) for x in d), '/'.join(map(str, kv))))
if tagliate:
    print('\n— tagliate di proposito, fuori classifica —')
    for n, perche, f in tagliate:
        print('  %-32s %-52s %s' % (n, perche, '/'.join(str(x) for x in f)))
if mancanti:
    print('\n— senza misura kit (rendere prima gli scatti) —')
    for n, kv in mancanti: print('  %-34s %s' % (n, kv))

# Il rilevatore SIMMETRICO di `mancanti`: quelle sono schermate che Figma ha e il
# kit no, queste il contrario — misurate nel kit e non ancora costruite. Senza
# questa riga sparirebbero, perche' il ciclo sopra itera sulle pagine FIGMA: una
# pagina entrata nel ciclo e mai costruita non produrrebbe ne' una riga ne' un
# errore. Si DERIVA dai due lati invece di dichiararla, cosi' non puo' invecchiare.
# ⚠ Il predicato «kit meno Figma» accusa anche le RITIRATE, che il kit continua a
# misurare (`kit-altezze.tsv` misura il KIT, non il ciclo) e che in Figma non ci
# sono per SCELTA: `banner` usciva qui come lavoro da fare. Si legge dall'unico
# posto che lo sa, invece di ridichiararle — due liste della stessa cosa divergono.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from monta_altezze import RITIRATE as _RITIRATE
da_costruire = sorted(set(kit) - set(fig) - TAGLIATE.keys() - _RITIRATE)
if da_costruire:
    print('\n— misurate nel kit e NON ancora in Figma (da costruire) —')
    for n in da_costruire:
        k = kit[n]
        lgw = 1200 if n in LG1200 else 1334
        print('  %-34s kit %s' % (n, '/'.join(str(k.get(w, '?')) for w in (414, 768, 1024, lgw))))
