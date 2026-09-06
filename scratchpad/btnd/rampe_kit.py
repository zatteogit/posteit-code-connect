# Censisce le RAMPE di spaziatura usate dal kit: per ogni elemento, raggruppa le
# utility m*/p*/gap-* per proprieta'+lato e ricostruisce la rampa `N-sm-M-md-K`,
# che e' esattamente il nome dei token `utility/spacing/*`.
#
# Serve a decidere la voce 7 di RESIDUI: le 31 rampe senza un legame vanno
# COLLEGATE (se il kit le usa) o TOLTE (se non le usa). Le due letture dello
# stesso zero si distinguono solo guardando il kit.
import re, subprocess, sys, os, collections
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
KIT = os.path.join(ROOT, 'kit_posteit_current')
pag = [l.split('\t') for l in open(os.path.join(ROOT, 'scratchpad', 'pagine.tsv')).read().strip().split('\n')]
pag = list(dict.fromkeys([(a, b) for a, b in pag]))

# `mt-2`, `mt-sm-3`, `p-0`, `px-md-4`, `mt-n3`, `gap-3`
RE_UT = re.compile(r'\b([mp][txybles]?|gap)-(?:(xs|sm|md|lg)-)?(n?\d+)\b')
RE_CLASS = re.compile(r'class="([^"]*)"')
BANDE = ['xs', 'sm', 'md', 'lg']

conta = collections.Counter()
esempi = {}
saltate = []
for slug, path in pag:
    out = f'__r_{re.sub(r"[^a-z0-9]", "_", slug)}.html'
    try:
        subprocess.run(['python3', os.path.join(ROOT, 'tools', 'ssi_inline.py'), path, out],
                       cwd=ROOT, check=True, capture_output=True)
    except Exception as e:
        saltate.append(slug); continue
    txt = open(os.path.join(KIT, out), encoding='utf-8', errors='replace').read()
    for cl in RE_CLASS.findall(txt):
        per = collections.defaultdict(dict)
        for prop, banda, val in RE_UT.findall(cl):
            per[prop][banda or 'base'] = val
        for prop, m in per.items():
            # la rampa: valore base + gli scatti dichiarati, in ordine di banda
            pezzi = []
            if 'base' in m: pezzi.append(m['base'])
            for b in BANDE:
                if b in m: pezzi.append(b + '-' + m[b])
            nome = '-'.join(pezzi)
            if not nome: continue
            conta[nome] += 1
            esempi.setdefault(nome, []).append(prop + ' | ' + cl[:70])
    os.remove(os.path.join(KIT, out))

print('saltate:', saltate)
print('rampe distinte nel kit:', len(conta))
for nome, n in conta.most_common():
    print(f'{n:6d}  {nome}')
