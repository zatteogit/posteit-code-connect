# Il JOIN fra la scala DICHIARATA su Foundations e cio' che il kit RENDE.
# Non e' un inventario: 199 firme e 133 881 lati non si elencano. La domanda e'
# nei due versi — un gradino dichiarato che il kit non rende, e un valore che il
# kit rende spesso e la scala non ha.
import json
d = json.load(open('scratchpad/spacing/censimento-kit.json'))
# ⚠ IL LATO SINISTRO DEL JOIN E' L'INSIEME DICHIARATO, NON UNA FAMIGLIA DI PRIMITIVE.
# La prima stesura elencava i soli `spacing/*` e dichiarava «fuori scala» il 3 (2552
# lati su 49 pagine) e il 10 (1259 su 50) — che sono dichiarati da due semantici che
# aliasano un'ALTRA famiglia primitiva: `spacing/padding/compact-block -> measure/3` e
# `compact-inline -> measure/10`. Un join con il lato sinistro incompleto non risponde
# «non so»: accusa.
SCALA = {0:'spacing/0',2:'spacing/1-4',4:'spacing/1-2',8:'spacing/1',12:'spacing/3-2',16:'spacing/2',
         24:'spacing/3',32:'spacing/4',40:'spacing/5',48:'spacing/6',64:'spacing/8',80:'spacing/10',
         96:'spacing/12',112:'spacing/14',
         20:'spacing/padding/pill-inline',
         3:'spacing/padding/compact-block -> measure/3',
         10:'spacing/padding/compact-inline -> measure/10',
         11:'spacing/gap/media -> measure/11'}
v = d['valori']
print('pagine=%d larghezze=%s saltate=%d firme=%d lati=%d' % (d['pagine'], d['larghezze'], len(d['saltate']), len(v), sum(r['n'] for r in v)))
for cat in ('griglia','griglia-gx','centratura','negativo'):
    sel = [r for r in v if r['cat']==cat]
    print('\n== %s == %d firme, %d lati' % (cat, len(sel), sum(r['n'] for r in sel)))
    for r in sorted(sel, key=lambda r:-r['n'])[:6]:
        print('  %-8s %8s n=%6d pagine=%2d  %s' % (r['fam'], r['val'], r['n'], r['pagine'], ' '.join(r['esempi'][:2])))

sc = [r for r in v if r['cat']=='scala']
print('\n== la scala: gradino per gradino (solo cat=scala) ==')
for val in sorted(SCALA):
    righe = [r for r in sc if abs(r['val']-val) < 0.001]
    n = sum(r['n'] for r in righe)
    fam = ' '.join('%s=%d' % (r['fam'], r['n']) for r in sorted(righe, key=lambda r:-r['n']))
    pag = max([r['pagine'] for r in righe], default=0)
    ut  = sum(r['conUtility'] for r in righe)
    print('  %5s %-30s n=%6d pagine=%2d utility=%5d  %s' % (val, SCALA[val], n, pag, ut, fam))

print('\n== i valori che il kit rende e la scala NON ha (cat=scala, >=200 lati) ==')
fuori = [r for r in sc if not any(abs(r['val']-s)<0.001 for s in SCALA)]
for r in sorted(fuori, key=lambda r:-r['n']):
    if r['n'] < 200: continue
    print('  %-8s %8s n=%6d pagine=%2d utility=%4d  %s' % (r['fam'], r['val'], r['n'], r['pagine'], r['conUtility'], ' '.join(r['esempi'][:3])))
print('  ... e altre %d firme sotto 200 lati, per %d lati in tutto' % (
    len([r for r in fuori if r['n']<200]), sum(r['n'] for r in fuori if r['n']<200)))
