# Il JOIN fra gli stili di testo DICHIARATI (prodotto, non documentazione) e le
# combinazioni che il kit RENDE. L'unita' e' la COMBINAZIONE (corpo, interlinea,
# peso, spaziatura): uno stile lega tutti e quattro, quindi un join sui soli
# corpi risponde a una domanda che il sistema non pone.
import json, io
kit = json.load(open('scratchpad/typo/censimento-kit.json'))
dich = []
for r in io.open('scratchpad/typo/dichiarati.tsv', encoding='utf-8').read().strip().split('\n'):
    n, w, s, lh, ls = r.split('\t')
    dich.append({'nome': n, 'w': w, 's': float(s), 'lh': float(lh), 'ls': float(ls)})

TOLL = 0.06   # float32 + rem: 0,05 basta a coprire 37,143 e 22,857
def accoppia(r):
    """trova gli stili dichiarati compatibili con una firma del kit."""
    out = []
    for d in dich:
        if abs(d['s'] - r['size']) > TOLL: continue
        if d['w'].rstrip('i') != str(r['peso']): continue
        if r['lh'] == 'normal':
            continue                      # AUTO: nessuno stile dichiarato lo usa sul prodotto
        if abs(d['lh'] - float(r['lh'])) > TOLL: continue
        if abs(d['ls'] - r['ls']) > 0.11: continue   # il DOM arrotonda a 2 cifre
        out.append(d['nome'])
    return out

vis = [r for r in kit['valori'] if r['cat'] == 'visibile']
sr  = [r for r in kit['valori'] if r['cat'] == 'sr-only']
print('pagine=%d larghezze=%s saltate=%d' % (kit['pagine'], kit['larghezze'], len(kit['saltate'])))
print('firme visibili=%d (%d elementi) · sr-only=%d (%d elementi)' % (
    len(vis), sum(r['n'] for r in vis), len(sr), sum(r['n'] for r in sr)))

norm = [r for r in vis if r['lh'] == 'normal']
print('\n== line-height: normal (AUTO) == %d firme, %d elementi' % (len(norm), sum(r['n'] for r in norm)))
for r in sorted(norm, key=lambda r: -r['n'])[:6]:
    print('   %5s/%-7s w=%s ls=%-4s n=%5d pagine=%2d  %s' % (r['size'], r['lh'], r['peso'], r['ls'], r['n'], r['pagine'], ' '.join(r['esempi'][:2])))

ok, ko = [], []
for r in vis:
    if r['lh'] == 'normal': continue
    m = accoppia(r)
    (ok if m else ko).append((r, m))
print('\n== firme del kit CON uno stile dichiarato == %d firme, %d elementi' % (len(ok), sum(r['n'] for r, _ in ok)))
for r, m in sorted(ok, key=lambda t: -t[0]['n'])[:12]:
    print('   %5s/%-7s w=%s ls=%-4s n=%5d pag=%2d  -> %s' % (r['size'], r['lh'], r['peso'], r['ls'], r['n'], r['pagine'], m[0] + (' (+%d)' % (len(m)-1) if len(m) > 1 else '')))
print('\n== firme del kit SENZA stile dichiarato == %d firme, %d elementi' % (len(ko), sum(r['n'] for r, _ in ko)))
for r, _ in sorted(ko, key=lambda t: -t[0]['n']):
    print('   %6s/%-7s w=%s ls=%-5s n=%5d pag=%2d  %s' % (r['size'], r['lh'], r['peso'], r['ls'], r['n'], r['pagine'], ' '.join(r['esempi'][:3])))

# e il verso opposto: stili dichiarati che nessuna firma del kit realizza
usati = set()
for r, m in ok:
    for x in m: usati.add(x)
print('\n== stili DICHIARATI che nessuna firma visibile del kit realizza == %d su %d' % (len(dich) - len(usati), len(dich)))
for d in dich:
    if d['nome'] not in usati:
        print('   %-46s w=%-4s %s/%s ls=%s' % (d['nome'], d['w'], d['s'], d['lh'], d['ls']))
