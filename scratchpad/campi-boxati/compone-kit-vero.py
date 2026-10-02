"""Compone lo scatto «KIT HTML attuale» di ogni sezione: impila gli scatti dei pezzi veri del kit
(scatti/confronto/kit-pezzi/<sezione>-<k>.png, fatti da confronto-kit-vero.mjs) con una didascalia piccola
per pezzo («Nome — pagina del kit»). Scrive scatti/confronto/kit-1024-<sezione>.png.
Una sezione senza pezzi non ha scatto (il vecchio file si cancella).
    python3 scratchpad/campi-boxati/compone-kit-vero.py"""
import json, os, glob
from PIL import Image, ImageDraw, ImageFont
QUI = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(QUI, 'scatti/confronto/kit-pezzi'); OUT = os.path.join(QUI, 'scatti/confronto')
M = json.load(open(os.path.join(P, 'misure.json'), encoding='utf8'))
FONT = next((f for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'] + glob.glob('/usr/share/fonts/**/*.ttf', recursive=True) if os.path.exists(f)), None)
font = ImageFont.truetype(FONT, 13) if FONT else ImageFont.load_default()
LARGO, MARG, STACCO = 940, 12, 20
sezioni = sorted({int(k.split('-')[0]) for k in M})
for f in glob.glob(os.path.join(OUT, 'kit-1024-*.png')):
    if int(f.rsplit('-', 1)[1][:-4]) not in sezioni: os.remove(f)
for s in sezioni:
    pezzi = sorted((k for k in M if int(k.split('-')[0]) == s), key=lambda k: int(k.split('-')[1]))
    blocchi = []
    for k in pezzi:
        im = Image.open(os.path.join(P, M[k]['file'])).convert('RGB')
        if im.width > LARGO - 2 * MARG: im = im.resize((LARGO - 2 * MARG, round(im.height * (LARGO - 2 * MARG) / im.width)), Image.LANCZOS)
        blocchi.append((M[k]['didascalia'] + ' — ' + M[k]['pagina'], im))
    h = MARG + sum(18 + 4 + im.height + STACCO for _, im in blocchi)
    tela = Image.new('RGB', (LARGO, h), '#ffffff'); d = ImageDraw.Draw(tela); y = MARG
    for t, im in blocchi:
        d.text((MARG, y), t, fill='#5d5e61', font=font); y += 22
        tela.paste(im, (MARG, y)); d.rectangle([MARG - 1, y - 1, MARG + im.width, y + im.height], outline='#e2e2e6'); y += im.height + STACCO
    tela.save(os.path.join(OUT, 'kit-1024-%d.png' % s)); print(s, len(blocchi), 'pezzi', tela.size)
