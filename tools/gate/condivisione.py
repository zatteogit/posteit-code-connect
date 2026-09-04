#!/usr/bin/env python3
"""Chi condivide che cosa, fra le 50 schermate — dal lato KIT.

PERCHE' ESISTE (direttiva utente, 20/08). Le schermate aperte non sono casi
indipendenti: correggere `cards-comparison-01` su `scheda-default` chiude lo
stesso blocco su `a02`, e il ciclo per schermata non lo sapeva. L'ordine di
lavoro va quindi deciso sul GRAPPOLO — si parte dal mozzo, cioe' dalla pagina
che condivide con piu' altre — e non sulla sola distanza dal kit.

L'unita' di condivisione e' l'**include SSI del `main`**: e' cio' che in Figma
diventa un blocco, quindi due pagine che includono lo stesso file hanno per
forza lo stesso blocco. Gli include di header e footer sono esclusi: ci sono su
tutte e 50 e quindi non discriminano niente — un predicato vero per tutti non
partiziona.

⚠ LIMITE DICHIARATO. La misura e' un LIMITE INFERIORE della condivisione vera:
le pagine concept (a01-a06, b01-b05) non condividono nessun include — il loro
advantage e' markup inline — eppure condividono le famiglie Figma `hero/intro`
e `.building-blocks/abstract-advantage`. Chi legge questo censimento sappia che
«nessun include in comune» non vuol dire «niente in comune».

USO
    from condivisione import mappa, grappoli
    python3 tools/gate/condivisione.py        # stampa il censimento
"""
import os
import re

RADICE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
KIT = os.path.join(RADICE, 'kit_posteit_current')
RE_INC = re.compile(r'<!--#include\s+virtual="([^"]+)"')
# header, footer e navigazione: presenti ovunque, non discriminano
ESCLUSI = ('header', 'footer', 'fedbar', 'navbar', 'menu-', 'includes-da/head', 'script', 'meta')


def _includes(path, prof=0, visti=None):
    if visti is None:
        visti = set()
    p = os.path.join(KIT, path.lstrip('/'))
    if not os.path.exists(p) or p in visti:
        return []
    visti.add(p)
    txt = open(p, encoding='utf-8', errors='replace').read()
    # al primo livello si guarda SOLO il <main>: fuori ci sono header e footer
    if prof == 0:
        m = re.search(r'<main\b.*?</main>', txt, re.S)
        if m:
            txt = m.group(0)
    fuori = []
    for inc in RE_INC.findall(txt):
        fuori.append(inc)
        fuori += _includes(inc, prof + 1, visti)
    return fuori


def mappa():
    """{slug: [include del main, ordinati]}"""
    lista = os.path.join(RADICE, 'scratchpad', 'pagine.tsv')
    out = {}
    for riga in open(lista).read().strip().split('\n'):
        nome, path = riga.split('\t')
        out[nome] = sorted({i for i in _includes(path)
                            if not any(e in i for e in ESCLUSI)})
    return out


def condivisi(m, a, b):
    return set(m[a]) & set(m[b])


def grappoli(m, quali):
    """Componenti connesse (condivisione >= 1 include) fra `quali`, piu' grandi prima."""
    quali = [q for q in quali if q in m]
    adj = {q: set() for q in quali}
    for i, a in enumerate(quali):
        for b in quali[i + 1:]:
            if condivisi(m, a, b):
                adj[a].add(b)
                adj[b].add(a)
    visti, comp = set(), []
    for a in quali:
        if a in visti:
            continue
        coda, gr = [a], []
        while coda:
            x = coda.pop()
            if x in visti:
                continue
            visti.add(x)
            gr.append(x)
            coda += [y for y in adj[x] if y not in visti]
        comp.append(sorted(gr))
    comp.sort(key=len, reverse=True)
    return comp, adj


def ordine(m, quali, sigma):
    """L'ordine di lavoro: grappoli per Σ totale decrescente; DENTRO il grappolo
    si parte dal MOZZO (grado piu' alto) e poi si sceglie ogni volta la pagina che
    condivide di piu' con quelle gia' scelte, a parita' quella piu' vicina al kit.

    Il tie-break sulla distanza non e' cosmetico: fra due pagine che condividono
    lo stesso numero di include, chiudere prima quella vicina costa meno e paga
    subito la correzione per l'altra."""
    comp, adj = grappoli(m, quali)
    comp.sort(key=lambda g: -sum(sigma.get(n, 0) for n in g))
    fuori = []
    for gr in comp:
        if len(gr) == 1:
            fuori.append(gr[0])
            continue
        resto = set(gr)
        mozzo = max(resto, key=lambda n: (len(adj[n]), -sigma.get(n, 0)))
        scelti = [mozzo]
        resto.discard(mozzo)
        while resto:
            def peso(n):
                return (sum(len(condivisi(m, n, s)) for s in scelti), -sigma.get(n, 0))
            n = max(resto, key=peso)
            scelti.append(n)
            resto.discard(n)
        fuori += scelti
    return fuori


if __name__ == '__main__':
    m = mappa()
    comp, adj = grappoli(m, sorted(m))
    print('%d schermate, %d include distinti' % (len(m), len({i for v in m.values() for i in v})))
    for gr in comp:
        if len(gr) == 1:
            continue
        print('\n== grappolo di %d ==' % len(gr))
        for n in sorted(gr, key=lambda x: -len(adj[x])):
            print('   %-34s grado %2d' % (n, len(adj[n])))
    soli = [g[0] for g in comp if len(g) == 1]
    print('\n== senza include in comune (%d) ==\n   %s' % (len(soli), ', '.join(sorted(soli))))
