# Confronto fra i raggi che il kit RENDE e la scala dichiarata su Foundations.
# La scala primitiva del file: 0 4 8 16 24 32 999. I letterali di componente
# dichiarati nelle descrizioni: 10 (button/text, cart), 12 (card/service),
# 13,2 (carousel/dot), 128 (panel/lead da sm).
import json, sys, collections
d = json.load(open('scratchpad/radius/censimento-kit.json'))
SCALA = {0.0, 4.0, 8.0, 16.0, 24.0, 32.0, 999.0}
COMP  = {10.0, 12.0, 13.2, 128.0}
righe = d['valori']
print('pagine=%d larghezze=%s saltate=%d' % (d['pagine'], d['larghezze'], len(d['saltate'])))
for cat in ('px', 'pillola', 'percentuale'):
    sel = [r for r in righe if r['cat'] == cat]
    print('\n== %s == (%d firme)' % (cat, len(sel)))
    for r in sorted(sel, key=lambda r: (-r['n'],)):
        v = r['val']
        try: fv = float(v)
        except Exception: fv = None
        dove = 'scala' if fv in SCALA else ('componente' if fv in COMP else 'FUORI')
        print('%9s %s n=%6d pagine=%2d %-11s larg=%s  %s' % (
            v, 'DIPINGE' if r['dipinge'] else 'inerte ', r['n'], r['pagine'], dove,
            ','.join(sorted(r['larghezze'], key=int)), ' '.join(r['esempi'][:2])))
# gradini dichiarati e mai resi
resi = {float(r['val']) for r in righe if r['cat'] in ('px','pillola') and r['dipinge']}
print('\n== gradini dichiarati che il kit NON rende (su nodi che dipingono) ==')
for v in sorted(SCALA | COMP):
    if v not in resi: print('  %s' % v)
