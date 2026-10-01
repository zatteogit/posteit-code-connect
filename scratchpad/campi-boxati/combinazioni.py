"""Matrice delle COMBINAZIONI del campo boxed, nel contesto vero del kit.

Prende la vetrina (__uiform.html, con header, JS e CSS del kit) e inserisce in
testa a <main> un form con tutte le combinazioni:
  addon in testa  × addon in coda × stato × etichetta × valore
  4               × 4             × 4     × 2         × 2      = 256 campi
Poi stress-vetrina.mjs la misura con gli stessi controlli (SRC=__combo.html).

  python3 tools/ssi_inline.py /pages/ui-elements-form.shtml __uiform.html
  python3 scratchpad/campi-boxati/combinazioni.py
"""
import itertools, os
KIT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'kit_posteit_current')
ICONA = lambda n: f'<span class="icon"><svg focusable="false"><use href="/assets-da/core/img/iconset/sprite.svg#{n}"></use></svg></span>'
TESTA = {
    'nessuno': '',
    'icona': f'<div class="input-group-addon">{ICONA("012a-calendar-month-m")}</div>',
    'testo': '<div class="input-group-addon">+39</div>',
    'tendina': '<div class="input-group-addon input-group-addon-prefix"><select class="form-control" aria-label="Prefisso"><option>+39</option><option>+3940</option></select></div>',
}
CODA = {
    'nessuno': '',
    'icona': f'<div class="input-group-addon"><a href="#" title="Azione">{ICONA("016b-visibility-on-m")}</a></div>',
    'testo': '<div class="input-group-addon">€</div>',
    'centesimi': '<div class="input-group-addon input-group-addon-decimals"><input type="text" maxlength="2" value="30" class="form-control" aria-label="centesimi"></div>',
}
STATO = {'': '', 'has-error': 'input-state-error', 'has-success': 'input-state-success', 'disabled': None}
LABEL = {'corta': 'Importo', 'lunga': 'Indirizzo di residenza fiscale completo del minore'}
VALORE = {'vuoto': '', 'pieno': '1234567890 valore lungo che supera la larghezza del campo'}

campi = []
for n, (t, c, s, l, v) in enumerate(itertools.product(TESTA, CODA, STATO, LABEL, VALORE)):
    id_ = f'cmb{n:03d}'
    dis = ' disabled' if s == 'disabled' else ''
    icona = f'<span class="icon"><img src="/assets-da/app/generic/img/{STATO[s]}.svg" alt=""></span>' if STATO[s] else ''
    inp = f'<input type="text" class="form-control" id="{id_}" placeholder="" value="{VALORE[v]}"{dis}>'
    gruppo = inp if t == c == 'nessuno' else f'<div class="input-group">{TESTA[t]}{inp}{CODA[c]}</div>'
    campi.append(f'<div class="col-sm-6"><!-- {t}/{c}/{s or "default"}/{l}/{v} --><div class="form-group form-group-abs form-group-boxed {s}" data-combo="{t}/{c}/{s or "default"}/{l}/{v}"><label class="control-label" for="{id_}">{icona}{LABEL[l]}</label>{gruppo}<small class="note">Nota</small></div></div>')
blocco = '<div class="container"><form id="form-combo"><div class="row">' + ''.join(campi) + '</div></form></div>'
src = open(os.path.join(KIT, '__uiform.html'), encoding='utf-8').read()
i = src.index('>', src.index('<main')) + 1
open(os.path.join(KIT, '__combo.html'), 'w', encoding='utf-8').write(src[:i] + blocco + src[i:])
print(len(campi), 'campi in __combo.html')
