#!/usr/bin/env python3
"""Deriva la lista «da togliere» dalla FORZA DELL'ANCORA, non dai nomi.

Ora che ogni famiglia dichiara classe + riga + markup, la domanda «esiste nel kit?»
si puo' fare bene: non «somiglia a una classe» ma **dove vive il markup che la rende**.

Esiti:
  viva        il markup e' una pagina di produzione o un include vivo      -> tenere
  solo-demo   il markup e' solo ui-elements-* o un include solo-demo       -> decisione
  morta       il markup e' solo un include che nessuna pagina include      -> candidato
  classe-morta la classe esiste nel CSS ma nessun markup la usa            -> candidato forte
  sotto-parte non ha classe propria: modella un pezzo di un'altra          -> tenere
"""
import csv, re, glob, os
from collections import defaultdict

BASE = os.path.dirname(os.path.abspath(__file__)) + "/"

def load(p, delim='\t'):
    with open(p, encoding='utf-8') as f:
        return list(csv.DictReader(f, delimiter=delim))

# --- stato degli include/pagine dal censimento del kit
kit = load(BASE + "kit-inventario.tsv")
stato = {}
for r in kit:
    p = r['percorso']
    stato[p] = r['stato']
    stato[os.path.basename(p)] = r['stato']

fig = {r['nome']: r for r in load(BASE + "figma-inventario.tsv")}

RE_FILE = re.compile(r'([\w./-]+\.(?:shtml|html))')
SOTTOPARTE = re.compile(r'nessuna classe|parte di|sotto-parte|costrutto figma', re.I)
CLASSEMORTA = re.compile(r'dead code|codice morto|nessun markup', re.I)

righe = []
for f in sorted(glob.glob(BASE + "ancore-*.tsv")):
    for r in load(f):
        r['_lotto'] = os.path.basename(f).replace('ancore-', '').replace('.tsv', '')
        righe.append(r)

esiti = defaultdict(list)
for r in righe:
    nome = r['famiglia']
    testo = ' '.join([(r.get(k) or '') for k in ('classe','markup','note')])
    files = RE_FILE.findall((r.get('markup') or '') + ' ' + (r.get('note') or ''))

    prod = demo = morti = 0
    for fp in files:
        b = os.path.basename(fp)
        if b.startswith('ui-elements'):
            demo += 1
        elif fp.startswith('pages/') or b.endswith('.shtml'):
            prod += 1
        else:
            s = stato.get(fp) or stato.get(b)
            if s == 'vivo':
                prod += 1
            elif s == 'solo-demo':
                demo += 1
            elif s == 'morto':
                morti += 1
            else:
                prod += 1          # include non censito: prudenza, non lo condanno

    # ⚠ classe-morta SOLO se non c'e' markup di produzione: `.atom/tag` diceva
    # «tag-recommended e tag-evidence nel CSS ma nessun markup li usa» — parlava di
    # due TONI, non della classe, e citava tre pagine di produzione. Una regex sul
    # testo della nota non basta: va incrociata col markup.
    if CLASSEMORTA.search(testo) and not prod:
        e = 'classe-morta'
    elif SOTTOPARTE.search(testo):
        e = 'sotto-parte'
    elif prod:
        e = 'viva'
    elif demo:
        e = 'solo-demo'
    elif morti:
        e = 'morta'
    else:
        e = 'da-leggere'

    inf = fig.get(nome, {})
    esiti[e].append({
        'nome': nome, 'lotto': r['_lotto'], 'conf': r.get('confidenza', ''),
        'ist': inf.get('istanze_diretta', '?'), 'tier': inf.get('tier', '?'),
        'classe': (r.get('classe', '') or '')[:60],
        'markup': (r.get('markup', '') or '')[:70],
    })

ORD = ['classe-morta', 'morta', 'solo-demo', 'da-leggere', 'sotto-parte', 'viva']
print(f"{len(righe)} famiglie ancorate\n")
for e in ORD:
    v = esiti[e]
    if not v:
        continue
    print(f"=== {e.upper()}  ({len(v)}) ===")
    if e in ('viva', 'sotto-parte'):
        print(f"    (elenco omesso: {len(v)} famiglie, nessuna azione)")
        print()
        continue
    for x in sorted(v, key=lambda y: (y['ist'] != '0', y['nome'])):
        print(f"  {x['nome']:<48} ist={x['ist']:<4} {x['conf']:<10} {x['classe']}")
        print(f"      markup: {x['markup']}")
    print()
