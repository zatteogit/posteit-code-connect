#!/usr/bin/env python3
"""Per ogni rampa di colonna, QUALI classi con l'infisso di banda la producono.

Perche' serve: il nome del nodo Figma dice `col-12 col-6` e non a quale
breakpoint scatta il 6. Dedurlo e' l'errore gia' pagato su `col-md-10`, che a sm
rendeva 596 invece di 720 su 19 pagine. La rampa `12/6/6/6` puo' venire da
`col-sm-6` (scatta a 768) come da niente altro; `12/12/6/6` viene da `col-md-6`.
Sono due token diversi, e il nome Figma non li distingue.

Perimetro: le 51 pagine del ciclo ASSEMBLATE (gli include risolti), che e' lo
stesso perimetro dei frame grezzi contati lato Figma. Un censimento sul kit
sorgente conterebbe anche include morti e pagine di galleria.

Uso:  python3 tools/gate/infissi_colonna.py <cartella con le pagine assemblate>
"""
import os, re, sys
from collections import Counter, defaultdict
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import censimento_ricette as cr

COLQ = re.compile(r"\bcol-(xs|sm|md|lg)-(push-|offset-|pull-)?(\d+)\b")

def firma_classi(classi):
    """Le sole `col-*` letterali, ordinate per banda: la forma che il token deve avere."""
    ordine = {b: i for i, b in enumerate(cr.BANDE)}
    trovate = []
    for tok in classi.split():
        m = COLQ.fullmatch(tok)
        if m:
            trovate.append((ordine[m.group(1)], m.group(2) or '', tok))
    trovate.sort()
    return ' '.join(t[2] for t in trovate)

def rampa_push(classi):
    d = {}
    for b, kind, n in COLQ.findall(classi):
        if kind == 'push-':
            d[b] = int(n)
    if not d:
        return [0, 0, 0, 0]
    out, cur = [], None
    for b in cr.BANDE:
        if b in d:
            cur = d[b]
        out.append(cur if cur is not None else 0)
    return out

def main():
    cartella = sys.argv[1]
    file_html = sorted(os.path.join(cartella, n) for n in os.listdir(cartella)
                       if n.endswith('.html'))
    if not file_html:
        sys.exit(f'nessuna pagina in {cartella}')

    rampe = Counter()
    per_rampa = defaultdict(Counter)      # rampa -> Counter(firma di classi)
    pagine = defaultdict(set)

    for p in file_html:
        with open(p, encoding='utf-8', errors='replace') as f:
            testo = f.read()
        a = cr.Albero()
        try:
            a.feed(testo)
        except Exception:
            continue

        def visita(n):
            if 'row' in n.classi.split():
                for c in n.figli:
                    if not cr.COL.search(c.classi):
                        continue
                    w = cr.larghezze(c.classi)
                    ps = rampa_push(c.classi)
                    k = '/'.join(str(x) for x in w)
                    if any(ps):
                        k += ' push ' + '/'.join(str(x) for x in ps)
                    rampe[k] += 1
                    per_rampa[k][firma_classi(c.classi)] += 1
                    pagine[k].add(os.path.basename(p))
            for f2 in n.figli:
                visita(f2)
        visita(a.radice)

    tot = sum(rampe.values())
    print(f'pagine assemblate : {len(file_html)}')
    print(f'celle totali      : {tot}')
    print(f'rampe distinte    : {len(rampe)}')
    print()
    print('rampa xs/sm/md/lg          n   cum    file  <- classi con l\'infisso che la producono')
    cum = 0
    for k, n in rampe.most_common(20):
        cum += n
        firme = per_rampa[k].most_common()
        prima = firme[0]
        print(f'{k:26s} {n:4d} {100*cum/tot:5.1f}%  {len(pagine[k]):3d}   {prima[0] or "(nessuna col-*)":42s} ×{prima[1]}')
        for f, c in firme[1:]:
            print(f'{"":26s} {"":4s} {"":5s}  {"":3s}   {f:42s} ×{c}')
    print()
    ambigue = [k for k in rampe if len(per_rampa[k]) > 1]
    print(f'rampe prodotte da PIU di una combinazione di classi: {len(ambigue)}')
    for k in sorted(ambigue, key=lambda x: -rampe[x])[:10]:
        print(f'  {k:26s} {rampe[k]:4d} celle, {len(per_rampa[k])} forme')

if __name__ == '__main__':
    main()
