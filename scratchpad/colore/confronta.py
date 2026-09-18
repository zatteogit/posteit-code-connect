# Il JOIN fra la palette DICHIARATA (321 variabili COLOR -> 114 firme esadecimali,
# risolte per modo) e le tinte che il kit RENDE, per RUOLO.
# ⚠ Il join e' sull'ESADECIMALE: l'alfa e' riportata ma non confrontata, perche'
# la palette del file e' tutta opaca e le alfa del kit stanno sulle ombre e sui
# velari — la direttiva 08/08 dice che conta la tinta dichiarata dal kit.
import json, collections
kit = json.load(open('scratchpad/colore/censimento-kit.json'))
dich = json.load(open('scratchpad/colore/dichiarati.json'))
v = kit['valori']
print('pagine=%d larghezze=%s saltate=%d firme=%d occorrenze=%d' % (
    kit['pagine'], kit['larghezze'], len(kit['saltate']), len(v), sum(r['n'] for r in v)))
for ruolo in ('testo','fondo','bordo','svg-fill','svg-stroke','ombra'):
    sel=[r for r in v if r['ruolo']==ruolo]
    ok=[r for r in sel if r['hex'] in dich]; ko=[r for r in sel if r['hex'] not in dich]
    print('\n== %-10s firme=%2d (%6d occ) · nella palette %2d (%6d) · FUORI %2d (%5d)' % (
        ruolo, len(sel), sum(r['n'] for r in sel), len(ok), sum(r['n'] for r in ok), len(ko), sum(r['n'] for r in ko)))
    for r in sorted(ko, key=lambda r:-r['n'])[:10]:
        print('     FUORI %s a=%-5s n=%6d pag=%2d  %s' % (r['hex'], r['alfa'], r['n'], r['pagine'], ' '.join(r['esempi'][:3])))
# il verso opposto: le tinte dichiarate che il kit non rende (escluse quelle di documentazione)
rese={r['hex'] for r in v}
print('\n== tinte dichiarate che il kit NON rende ==')
prod=[h for h,n in dich.items() if not any('[doc]' in x for x in n)]
mai=[h for h in prod if h not in rese]
print('   di prodotto: %d su %d' % (len(mai), len(prod)))
for h in sorted(mai): print('     %s  %s' % (h, ', '.join(dich[h])))
doc=[h for h,n in dich.items() if any('[doc]' in x for x in n)]
print('   di documentazione: %d su %d (attese: la tavola non e una pagina del kit)' % (len([h for h in doc if h not in rese]), len(doc)))
