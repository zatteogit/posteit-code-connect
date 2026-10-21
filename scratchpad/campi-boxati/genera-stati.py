"""Genera la sezione «Stati dei campi» in fondo al modulo boxed (fra i marcatori STATI:INIZIO / STATI:FINE).
Ogni pezzo nei suoi stati affiancati: prima e dopo la compilazione, esiti, disabilitato, sola lettura.
Uso: python3 scratchpad/campi-boxati/genera-stati.py   (riscrive la sezione, idempotente)"""
import json, os, re
QUI = os.path.dirname(os.path.abspath(__file__))
INC = os.path.join(QUI, '..', '..', 'consegna/nuova-ui-moduli/includes-da/object/pills-light-genericform-boxed.html')
SP = '/assets-da/core/img/iconset/sprite.svg#'
ST = '/assets-da/app/generic/img/input-state-'
ICO = {'errore': ('error', 'Errore:'), 'attenzione': ('warning', 'Attenzione:'), 'valido': ('success', 'Valido:')}
CLS = {'errore': ' has-error', 'attenzione': ' has-warning', 'valido': ' has-success', None: ''}

def icona(nome):
    return f'<span class="icon" aria-hidden="true"><svg focusable="false"><use xlink:href="{SP}{nome}" href="{SP}{nome}"></use></svg></span>'

def etichetta(id_, testo, esito=None, stable=False, tag='label'):
    st = ' stable' if stable else ''
    ico = ''
    if esito:
        f, alt = ICO[esito]
        ico = f'<span class="icon"><img src="{ST}{f}.svg" alt="{alt}"></span> '
    if tag == 'label':
        return f'<label class="control-label{st}" for="{id_}">{ico}{testo}</label>'
    return f'<span class="label-like control-label{st}" id="{id_}-etichetta">{ico}{testo}</span>'

def sotto(id_, esito, msg, nota):
    out, ids = [], []
    if esito and msg:
        c = ' help-block-success' if esito == 'valido' else ''
        out.append(f'<span class="help-block{c}" id="{id_}-esito">{msg}</span>'); ids.append(f'{id_}-esito')
    if nota:
        out.append(f'<small class="note" id="{id_}-nota">{nota}</small>'); ids.append(f'{id_}-nota')
    return '\n'.join(out), ' '.join(ids)

def gruppo(extra, corpo):
    return f'<div class="form-group form-group-abs form-group-boxed{extra}">\n{corpo}\n</div>'

def testo(id_, lab, val='', esito=None, msg='', nota='', dis=False, ro=False):
    if ro:
        return gruppo('', f'<span class="label-like control-label stable" id="{id_}-etichetta">{lab}</span>\n'
                      f'<p class="form-control-static" aria-describedby="{id_}-etichetta {id_}-nota">{val}</p>\n<small class="note" id="{id_}-nota">{nota}</small>')
    s, ids = sotto(id_, esito, msg, nota)
    attr = (' disabled' if dis else '') + (' aria-invalid="true"' if esito == 'errore' else '') + (f' aria-describedby="{ids}"' if ids else '')
    return gruppo(CLS[esito] + (' disabled' if dis else ''), f'{etichetta(id_, lab, esito)}\n<input type="text" class="form-control" id="{id_}" placeholder="" value="{val}"{attr}>\n{s}')

def tendina_sistema(id_, lab, val='', esito=None, msg='', nota='', dis=False):
    opz = ['<option value="">Scegli la provincia</option>'] + [f'<option value="{k}"{" selected" if k == val else ""}>{v}</option>' for k, v in [('RI', 'Rieti'), ('RM', 'Roma'), ('TR', 'Terni')]]
    s, ids = sotto(id_, esito, msg, nota)
    attr = (' disabled' if dis else '') + (' aria-invalid="true"' if esito == 'errore' else '') + (f' aria-describedby="{ids}"' if ids else '')
    return gruppo(CLS[esito] + (' disabled' if dis else ''), f'<div class="select-wrapper">\n{etichetta(id_, lab, esito, stable=True)}\n'
                  f'<select class="form-control" id="{id_}"{attr}>\n' + '\n'.join(opz) + f'\n</select>\n</div>\n{s}')

def area(id_, lab, val=''):
    return gruppo('', f'{etichetta(id_, lab)}\n<textarea class="form-control" rows="4" id="{id_}" aria-describedby="{id_}-nota" data-contatore="200" data-contatore-nota="{id_}-nota">{val}</textarea>\n'
                  f'<small class="note" id="{id_}-nota">Al massimo 200 caratteri</small>')

def data(id_, lab, val='', esito=None, msg=''):
    s, ids = sotto(id_, esito, msg, 'Dal 2 al 30 ottobre')
    attr = (' aria-invalid="true"' if esito == 'errore' else '')
    return gruppo(CLS[esito], f'{etichetta(id_, lab, esito, stable=True)}\n<div class="input-group">\n<div class="input-group-addon" aria-hidden="true">{icona("012a-calendar-month-m")}</div>\n'
                  f'<input type="date" class="form-control" id="{id_}" value="{val}" min="2026-10-02" max="2026-10-30" aria-describedby="{ids}"{attr}>\n</div>\n{s}')

def ricerca(id_, lab, val=''):
    return gruppo('', f'{etichetta(id_, lab)}\n<div class="input-group">\n<div class="input-group-addon" aria-hidden="true">{icona("025a-search-m")}</div>\n'
                  f'<input type="search" class="form-control" id="{id_}" placeholder="" value="{val}" data-autocomplete="uffici-rieti" data-autocomplete-attesa="700" data-autocomplete-attesa-testo="Cerco gli uffici…" aria-describedby="{id_}-nota">\n'
                  f'<div class="input-group-addon"><button type="button" class="btn btn-addon" data-cancella aria-label="Cancella la ricerca" hidden>{icona("009a-close-m")}</button></div>\n</div>\n'
                  f'<small class="note" id="{id_}-nota">Scrivi via, comune o CAP e scegli fra gli uffici suggeriti</small>')

def misto(id_, lab, val=''):
    return gruppo('', f'{etichetta(id_, lab)}\n<div class="input-group">\n<input type="text" class="form-control" id="{id_}" placeholder="" value="{val}" data-autocomplete="motivi" data-autocomplete-filtro="no" aria-describedby="{id_}-nota">\n'
                  f'<div class="input-group-addon"><button type="button" class="btn btn-addon btn-addon-elenco" data-apri-elenco tabindex="-1"><span class="apri-elenco-testo">Elenco</span><span class="sr-only"> dei motivi più frequenti</span>{icona("007a-expand-more-m")}</button></div>\n</div>\n'
                  f'<small class="note" id="{id_}-nota">Scrivi il motivo o scegli dall’elenco</small>')

def ricca(id_, lab, val=''):
    return gruppo('', f'{etichetta(id_, lab)}\n<div class="input-group">\n<input type="text" class="form-control" id="{id_}" placeholder="" value="{val}" data-autocomplete="conti-ricchi" data-autocomplete-tutte aria-describedby="{id_}-nota">\n'
                  f'<div class="input-group-addon"><button type="button" class="btn btn-addon btn-addon-elenco" data-apri-elenco tabindex="-1"><span class="apri-elenco-testo">Elenco</span><span class="sr-only"> dei conti</span>{icona("007a-expand-more-m")}</button></div>\n</div>\n'
                  f'<small class="note" id="{id_}-nota">Scrivi il nome o le cifre dell’IBAN</small>')

def tendina_carta(id_, lab, val=''):
    return gruppo(' form-group-tendina', f'<label class="control-label stable" id="{id_}-etichetta">{lab}</label>\n'
                  f'<div class="form-control tendina-custom" role="combobox" tabindex="0" id="{id_}" aria-labelledby="{id_}-etichetta {id_}" aria-haspopup="listbox" aria-expanded="false" aria-describedby="{id_}-nota" '
                  f'data-tendina="pagamento-voci" data-valore="{val}" data-segnaposto="Scegli la carta"></div>\n<input type="hidden" name="{id_}" value="{val}">\n<small class="note" id="{id_}-nota">Le carte che accettiamo</small>')

def file_(id_, lab, nome=''):
    pieno = ' is-pieno' if nome else ''
    return gruppo(pieno, f'<div class="input-upload">\n<label class="control-label stable" for="{id_}"><span>{lab}</span></label>\n<div class="input-group">\n'
                  f'<div class="input-group-addon" aria-hidden="true">{icona("022a-folder-open-m")}</div>\n'
                  f'<input type="text" value="{nome}" aria-label="Seleziona il file" placeholder="Seleziona il file" id="{id_}-nome" class="form-control" tabindex="-1" aria-hidden="true">\n'
                  f'<div class="input-group-addon input-upload-togli"><button type="button" class="btn btn-addon" data-togli-file="{id_}" aria-label="Togli il file">{icona("036a-delete-m")}</button></div>\n</div>\n'
                  f'<input type="file" class="form-control" id="{id_}" accept=".pdf,.jpg,.png" aria-describedby="{id_}-nota">\n</div>\n<small class="note" id="{id_}-nota">PDF, JPG o PNG, al massimo 5 MB</small>')

def otp(id_, cifre='', esito=None, msg='', nota='Ti è arrivato un SMS con 6 cifre'):
    # doppio messaggio come gli altri campi: esito colorato sopra, nota grigia che resta sotto; l'esito va sulla .form-group, come nel kit
    ins = []
    for i in range(6):
        v = cifre[i] if i < len(cifre) else ''
        ins.append(f'<label class="sr-only" for="{id_}-{i+1}">Cifra {i+1} di 6</label><input type="text" class="form-control" id="{id_}-{i+1}" placeholder="" maxlength="1" inputmode="numeric" value="{v}"' + (' aria-invalid="true"' if esito == 'errore' else '') + '>')
    ico = ''
    if esito:
        f, alt = ICO[esito]; ico = f'<span class="icon"><img src="{ST}{f}.svg" alt="{alt}"></span>'
    sot, _ = sotto(id_, esito, msg, nota)
    return (f'<div class="form-inline form-otp form-otp-boxed"><fieldset><div class="form-group{CLS[esito]}">\n<legend class="label-like stable" id="{id_}-legenda">{ico}Codice ricevuto via SMS</legend>\n'
            f'<div class="input-group input-group-otp" role="group" aria-labelledby="{id_}-legenda" data-otp>\n' + '\n'.join(ins) + f'\n</div>\n{sot}\n</div></fieldset></div>')

CONTI = [{"testo": "Conto BancoPosta Click", "dettaglio": "IT60 X054 2811 1010 0000 0123 456"},
         {"testo": "Conto BancoPosta Più", "dettaglio": "IT02 L076 0103 2000 0101 0987 812"},
         {"testo": "Libretto Smart", "dettaglio": "Libretto nominativo ordinario · 0045"},
         {"testo": "Postepay Evolution", "dettaglio": "IT11 Z360 8105 1382 0000 0000 001"}]

RIGHE = [
    ('Campo di testo', [
        ('vuoto', testo('st-t1', 'Nome')),
        ('compilato', testo('st-t2', 'Nome', 'Mario')),
        ('errore · messaggio + nota', testo('st-t3', 'Codice fiscale', 'RSSMRA80A01H50', 'errore', 'Il codice fiscale deve avere 16 caratteri', 'Puoi scrivere anche in minuscolo')),
        ('attenzione · messaggio + nota', testo('st-t4', 'Telefono fisso', '0746 12', 'attenzione', 'Il numero sembra incompleto: controllalo', 'Con il prefisso della città')),
        ('valido · conferma + nota', testo('st-t5', 'Email', 'mario.rossi@esempio.it', 'valido', 'Indirizzo verificato', 'Ti mandiamo qui le ricevute')),
        ('disabilitato', testo('st-t6', 'Codice cliente', '', nota='Lo assegniamo noi dopo l’invio', dis=True)),
        ('sola lettura', testo('st-t7', 'Cittadinanza', 'Italiana', nota='Dal tuo profilo', ro=True)),
    ]),
    ('Tendina di sistema', [
        ('vuota', tendina_sistema('st-s1', 'Provincia')),
        ('compilata', tendina_sistema('st-s2', 'Provincia', 'RI')),
        ('errore', tendina_sistema('st-s3', 'Provincia', '', 'errore', 'Scegli la provincia', '')),
        ('disabilitata', tendina_sistema('st-s4', 'Provincia', 'RI', dis=True)),
    ]),
    ('Tendina custom (con la carta)', [
        ('vuota', tendina_carta('st-c1', 'Come vuoi pagare', '')),
        ('compilata', tendina_carta('st-c2', 'Come vuoi pagare', 'visa')),
    ]),
    ('Tendina ricca con autocomplete', [
        ('vuota · filtra su nome e IBAN', ricca('st-r1', 'Conto da accreditare')),
        ('compilata', ricca('st-r2', 'Conto da accreditare', 'Conto BancoPosta Più')),
    ]),
    ('Campo misto (scrivi o scegli)', [
        ('vuoto', misto('st-m1', 'Motivo della richiesta')),
        ('compilato', misto('st-m2', 'Motivo della richiesta', 'Rinnovo')),
    ]),
    ('Ricerca con suggerimenti', [
        ('vuota', ricerca('st-q1', 'Ufficio postale')),
        ('compilata', ricerca('st-q2', 'Ufficio postale', 'Rieti Centro, via Garibaldi 1')),
    ]),
    ('Data', [
        ('vuota', data('st-d1', 'Data di ritiro')),
        ('compilata', data('st-d2', 'Data di ritiro', '2026-10-06')),
        ('errore', data('st-d3', 'Data di ritiro', '2026-11-12', 'errore', 'Scegli una data entro il 30 ottobre')),
    ]),
    ('Area di testo', [
        ('vuota', area('st-a1', 'Note per l’ufficio')),
        ('compilata', area('st-a2', 'Note per l’ufficio', 'Passo dopo le 17, grazie.')),
    ]),
    ('Caricamento file', [
        ('vuoto', file_('st-f1', 'Documento d’identità')),
        ('con il file · cestino per toglierlo', file_('st-f2', 'Documento d’identità', 'carta-identita.pdf')),
    ]),
    ('Codice usa e getta', [
        ('vuoto', otp('st-o1')),
        ('compilato', otp('st-o2', '482913')),
        ('valido · conferma + nota', otp('st-o4', '482913', 'valido', 'Codice verificato')),
        ('attenzione · ultimo tentativo', otp('st-o5', '', 'attenzione', 'Ti resta un ultimo tentativo', 'Se sbagli ancora, ti mandiamo un nuovo codice')),
        ('errore · esito + nota', otp('st-o3', '482910', 'errore', 'Il codice non è corretto: controlla l’SMS', 'Tentativo 2 di 3')),
    ]),
]

def sezione():
    out = ['<!-- STATI:INIZIO — generato da scratchpad/campi-boxati/genera-stati.py, non modificare a mano -->',
           '<!-- ===================== 8. Stati dei campi: prima e dopo la compilazione ===================== -->',
           '<div class="main-pills main-pills-xs-basic separator stati-campi">', '<div class="main-pills-wrap">',
           '<div class="row"><div class="col-sm-12"><h2 class="area-heading mt-sm-0">Stati dei campi</h2>',
           '<p class="stati-intro">Ogni pezzo nei suoi stati: vuoto e compilato, gli esiti (ognuno col suo messaggio e la nota che resta), disabilitato e sola lettura dove servono. Il focus, l’hover e l’attesa si provano nel modulo sopra.</p></div></div>']
    out.append(f'<script type="application/json" id="conti-ricchi">{json.dumps(CONTI, ensure_ascii=False)}</script>')
    for titolo, celle in RIGHE:
        out.append(f'<h3 class="stati-titolo">{titolo}</h3>')
        out.append('<div class="row">')
        for cap, html in celle:
            out.append(f'<div class="col-sm-6 col-lg-4">\n<p class="prova-titolo">{cap}</p>\n{html}\n</div>')
        out.append('</div>')
    out += ['</div>', '</div>', '<!-- STATI:FINE -->']
    return '\n'.join(out)

s = open(INC, encoding='utf8').read()
blocco = sezione()
if '<!-- STATI:INIZIO' in s:
    s = re.sub(r'<!-- STATI:INIZIO.*?<!-- STATI:FINE -->', lambda m: blocco, s, flags=re.S)
else:
    s = s.rstrip('\n') + '\n\n' + blocco + '\n'
open(INC, 'w', encoding='utf8').write(s)
print('sezione stati:', sum(len(c) for _, c in RIGHE), 'celle in', len(RIGHE), 'righe')
