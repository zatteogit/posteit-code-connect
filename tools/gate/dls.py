#!/usr/bin/env python3
"""La classificazione del kit: «Design language system» → le quattro pagine
`ui-elements-*`, dove ogni `<h2>` NOMINA un elemento e l'include sotto lo RENDE.

PERCHE' ESISTE (indicazione utente, 20/08). Il kit ha DUE vocabolari per lo
stesso oggetto e non coincidono sempre:

  - il nome UMANO, nella vetrina: «Cards Picture (Stretch mode)»;
  - il nome di CODICE, nella cascata: `.panel-cards-picture.mode-stretch`.

Finora le famiglie Figma portavano in descrizione solo il secondo. Servono
tutti e due: il primo e' come l'autore chiama la cosa (ed e' il nome con cui un
designer la cerca), il secondo e' cio' che si misura. Dove divergono, la
divergenza E' il dato — non si sceglie, si scrivono entrambi.

Serve anche alla regola bidirezionale: un elemento che sta nella vetrina e non
in Figma va creato, uno che sta in Figma e in nessuna delle due vetrine e' un
candidato al ritiro (previa regola dell'ancora — la vetrina non e' l'unico
posto in cui il kit rende una cosa).

USO: python3 tools/gate/dls.py [--json]
"""
import json
import os
import re
import sys

RADICE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
KIT = os.path.join(RADICE, 'kit_posteit_current')
PAGINE = ['ui-elements-cards', 'ui-elements-components',
          'ui-elements-form', 'ui-elements-applicative-components']

RE_TOK = re.compile(
    r'<h([234])[^>]*>(?P<tit>.*?)</h[234]>'
    r'|<!--#include\s+virtual="(?P<inc>[^"]+)"'
    r'|class="(?P<cls>[^"]*)"', re.S)
# classi di impaginazione: non nominano un elemento
GRIGLIA = re.compile(r'^(container|row|col-|clearfix|content|main-|pull-|hidden-|visible-|mt-|mb-|pt-|pb-|px-|py-|p-|m-|ms-|me-|w-100|text-|d-|flex|align|justify|gap-)')


def voci():
    out = []
    for nome in PAGINE:
        p = os.path.join(KIT, 'pages', nome + '.shtml')
        txt = open(p, encoding='utf-8', errors='replace').read()
        m = re.search(r'<main\b.*?</main>', txt, re.S)
        if m:
            txt = m.group(0)
        cur = None
        for t in RE_TOK.finditer(txt):
            if t.group('tit') is not None:
                tit = re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', t.group('tit'))).strip()
                if not tit:
                    continue
                cur = {'pagina': nome, 'titolo': tit, 'include': [], 'classi': []}
                out.append(cur)
            elif t.group('inc') and cur is not None:
                cur['include'].append(t.group('inc').split('/')[-1][:-5])
    # Le classi si prendono dall'INCLUDE, non dalla pagina: la pagina ci mette
    # attorno la propria impalcatura di vetrina (`bg-cyan`, `box-editable-area`,
    # `equalize-wrap-N`) e leggerla da li' descriverebbe la demo, non l'elemento.
    for x in out:
        for inc in x['include']:
            f = os.path.join(KIT, 'includes-da', 'object', inc + '.html')
            if not os.path.exists(f):
                continue
            txt = open(f, encoding='utf-8', errors='replace').read()
            for c in re.findall(r'class="([^"]*)"', txt):
                for cl in c.split():
                    if not GRIGLIA.match(cl) and cl not in x['classi']:
                        x['classi'].append(cl)
    return out


if __name__ == '__main__':
    v = voci()
    if '--json' in sys.argv:
        print(json.dumps(v, ensure_ascii=False, indent=1))
    else:
        pag = None
        for x in v:
            if x['pagina'] != pag:
                pag = x['pagina']
                print('\n===== %s' % pag)
            print('  %-46s  include: %-30s' % (x['titolo'][:46], ', '.join(x['include'])[:30]))
            if x['classi']:
                print('      classi: %s' % ', '.join(x['classi'][:8]))
        print('\n%d voci su %d pagine' % (len(v), len(PAGINE)))
