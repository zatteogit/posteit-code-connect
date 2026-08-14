#!/usr/bin/env python3
"""Calcola la sagoma VISIBILE dei due pseudo-elementi di
`#content-abstract.concept-app.mode-reverse.content-pattern` a xs.

PERCHE' UN CALCOLO E NON UN CAMPIONAMENTO: quello che si vede non e' la figura
ma la sua OMBRA, e una `box-shadow` esterna e' ritagliata FUORI dal border-box
dell'elemento che la getta. Il bianco visibile e' quindi

    (P traslata di (dx, 56))  MENO  P

per ciascuno dei due pseudo, e l'unione dei due risultati. Campionare i pixel
del reso non basta: sotto la fascia c'e' contenuto di pagina (testi e bottoni
blu) che spezza qualunque regola del tipo «ultimo pixel bianco». Il modello e'
stato validato sulle colonne pulite (x = 0, 127, 413): bordo superiore e
inferiore combaciano al pixel.

Geometria, da `core.css:12901-12920` e dai valori USATI letti dal DOM a 414:
  width 110%, height 100, bottom 0, border-radius 0 0 50% 50%
  ::before  left: -10    box-shadow  -90px 56px 0 0 #fff
  ::after   right: -10   box-shadow  180px 56px 0 0 #fff
"""
import math, json

W = 414.0                 # larghezza della banda xs (il blocco e' fluido)
Ws = 1.1 * W              # width: 110%
RX, RY = Ws / 2, 50.0     # border-radius 0 0 50% 50% su una scatola alta 100
ALT = 100.0
DY = 56.0
PASSO = 1.0

# le due figure, in coordinate col fondo del blocco a y = 0 (quindi y negative sopra)
#   scatola: y da -ALT a 0
FIGURE = [
    {'nome': 'before', 'x0': -10.0,          'dx': -90.0},
    {'nome': 'after',  'x0': W + 10.0 - Ws,  'dx': 180.0},
]
for f in FIGURE:
    f['x1'] = f['x0'] + Ws
    f['cx'] = f['x0'] + RX
    f['cy'] = -RY                      # centro dell'ellisse: 50 sopra il fondo


def arco(f, x):
    """Bordo INFERIORE della figura f alla ascissa x (None se fuori)."""
    if not (f['x0'] <= x <= f['x1']):
        return None
    t = (x - f['cx']) / RX
    t = max(-1.0, min(1.0, t))
    return f['cy'] + RY * math.sqrt(1.0 - t * t)


def dentro_ombra(f, x):
    return f['x0'] + f['dx'] <= x <= f['x1'] + f['dx']


def bordi(x):
    """(sopra, sotto) del bianco visibile alla ascissa x, o None."""
    sopra, sotto = [], []
    for f in FIGURE:
        if not dentro_ombra(f, x):
            continue
        giu_ombra = arco(f, x - f['dx'])          # bordo inferiore dell'OMBRA
        if giu_ombra is None:
            continue
        sotto.append(giu_ombra + DY)
        # l'ombra e' ritagliata fuori dal border-box della PROPRIA figura:
        # il bianco comincia sotto il bordo inferiore della figura, se x la tocca
        giu_fig = arco(f, x)
        cima_ombra = -ALT + DY
        sopra.append(max(cima_ombra, giu_fig if giu_fig is not None else cima_ombra))
    if not sotto:
        return None
    return min(sopra), max(sotto)


xs = [x * PASSO for x in range(int(-100), int(W + 200) + 1)]
punti_sopra, punti_sotto = [], []
for x in xs:
    b = bordi(x)
    if b is None:
        continue
    punti_sopra.append((x, b[0]))
    punti_sotto.append((x, b[1]))

minX = min(p[0] for p in punti_sopra)
maxX = max(p[0] for p in punti_sopra)
minY = min(p[1] for p in punti_sopra)
maxY = max(p[1] for p in punti_sotto)

# poligono chiuso: sopra da sinistra a destra, sotto da destra a sinistra
poly = punti_sopra + list(reversed(punti_sotto))
loc = [(round(x - minX, 3), round(y - minY, 3)) for x, y in poly]
d = 'M ' + ' L '.join(f'{x} {y}' for x, y in loc) + ' Z'

print(f'scatola locale: {round(maxX-minX,3)} x {round(maxY-minY,3)}')
print(f'origine rispetto al fondo del blocco: x={round(minX,3)}  y={round(minY,3)}')
print(f'vertici: {len(loc)}')
print()
print('controllo contro i pixel del kit (pagina: blocco a y=52, alto 276 -> fondo 328):')
for x, att_sopra, att_sotto in [(0, 292.7, 375.4), (127, None, 384.0), (216, 327.8, None), (413, 293.4, 383.4)]:
    b = bordi(float(x))
    s = round(b[0] + 328, 2); g = round(b[1] + 328, 2)
    print(f'  x={x:4d}  sopra={s:7.2f} (atteso {att_sopra})   sotto={g:7.2f} (atteso {att_sotto})')

json.dump({'width': round(maxX - minX, 3), 'height': round(maxY - minY, 3),
           'offsetX': round(minX, 3), 'offsetY': round(minY, 3), 'data': d},
          open('scratchpad/mode-reverse-path.json', 'w'))
print('\nscritto scratchpad/mode-reverse-path.json')
