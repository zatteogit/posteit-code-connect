#!/usr/bin/env python3
"""Sagoma dei due pseudo di `#content-abstract.concept-a.mode-promo .picture-wrap` a xs.

Stessa forma di `calcola-mode-reverse.py` (il bianco visibile e' l'OMBRA meno la
FIGURA, perche' una box-shadow esterna e' ritagliata fuori dal border-box di chi
la getta), con i valori di questo selettore:

  core.css:13008-13032  width 110%  height 100  border-radius 0 0 50% 50%  bottom 24
    ::before  left:-10   box-shadow  -90px 56px 0 0 #fff
    ::after   right:-10  box-shadow  180px 56px 0 0 #fff

Il blocco contenitore e' `.abstract-wrap` (l'unico antenato posizionato):
a 414 misura x 0..414, y 120..380 -> fondo dello pseudo a y 356.
"""
import math, json

W   = 414.0          # larghezza del blocco contenitore (.abstract-wrap)
YB  = 356.0          # fondo degli pseudo in coordinate di pagina (380 - bottom:24)
Ws  = 1.1 * W
RX, RY = Ws / 2, 50.0
ALT = 100.0
DY  = 56.0
PASSO = 1.0

FIGURE = [
    {'nome': 'before', 'x0': -10.0,         'dx': -90.0},
    {'nome': 'after',  'x0': W + 10.0 - Ws, 'dx': 180.0},
]
for f in FIGURE:
    f['x1'] = f['x0'] + Ws
    f['cx'] = f['x0'] + RX
    f['cy'] = YB - RY

def arco(f, x):
    if not (f['x0'] <= x <= f['x1']):
        return None
    t = max(-1.0, min(1.0, (x - f['cx']) / RX))
    return f['cy'] + RY * math.sqrt(1.0 - t * t)

def bordi(x):
    sopra, sotto = [], []
    for f in FIGURE:
        if not (f['x0'] + f['dx'] <= x <= f['x1'] + f['dx']):
            continue
        giu_ombra = arco(f, x - f['dx'])
        if giu_ombra is None:
            continue
        sotto.append(giu_ombra + DY)
        cima_ombra = YB - ALT + DY
        giu_fig = arco(f, x)
        sopra.append(max(cima_ombra, giu_fig if giu_fig is not None else cima_ombra))
    if not sotto:
        return None
    return min(sopra), max(sotto)

xs = [(-200 + i) * PASSO for i in range(int((W + 500) / PASSO))]
ps, pg = [], []
for x in xs:
    b = bordi(x)
    if b is None:
        continue
    ps.append((x, b[0])); pg.append((x, b[1]))

minX = min(p[0] for p in ps); maxX = max(p[0] for p in ps)
minY = min(p[1] for p in ps); maxY = max(p[1] for p in pg)

poly = ps + list(reversed(pg))
loc = [(round(x - minX, 3), round(y - minY, 3)) for x, y in poly]
d = 'M ' + ' L '.join(f'{x} {y}' for x, y in loc) + ' Z'

print(f'scatola: {round(maxX-minX,3)} x {round(maxY-minY,3)}')
print(f'origine di pagina: x={round(minX,3)}  y={round(minY,3)}')
print(f'vertici: {len(loc)}')
print()
print('controllo contro i pixel del kit (arco superiore, x da 4 a 412 passo 34):')
att = [324,337,345,350,354,356,356,355,353,350,344,336,323]
for i, x in enumerate(range(4, 413, 34)):
    b = bordi(float(x))
    s = round(b[0], 1) if b else None
    g = round(b[1], 1) if b else None
    print(f'  x={x:4d}  sopra={s}  (kit {att[i]})   sotto={g}')


# --- coordinate della MAIN -------------------------------------------------
# La sagoma sta dentro `col-picture`, 390 sull'istanza di pagina e 351 sulla
# main, con vincolo SCALE in orizzontale: x e larghezza vanno divise per
# 390/351 perche' lo SCALE le riporti ai valori di pagina.
K = 351.0 / 390.0
locM = [(round(x * K, 3), y) for x, y in loc]
dM = 'M ' + ' L '.join(f'{x} {y}' for x, y in locM) + ' Z'
json.dump({'pagina': {'x': round(minX, 3), 'y': round(minY, 3),
                      'w': round(maxX - minX, 3), 'h': round(maxY - minY, 3), 'd': d},
           'main':   {'x': round((minX - 12.0) * K, 3), 'y': round(minY - 120.0, 3),
                      'w': round((maxX - minX) * K, 3), 'h': round(maxY - minY, 3), 'd': dM}},
          open('/home/user/posteit-code-connect/scratchpad/mode-promo-path.json', 'w'))
print('main: x=%.3f y=%.3f w=%.3f h=%.3f' % ((minX-12.0)*K, minY-120.0, (maxX-minX)*K, maxY-minY))

print('\nscritto scratchpad/mode-promo-path.json')
