"""Sezione «Campi su fondi diversi» del modulo di prova (fra FONDI:INIZIO e FONDI:FINE, dopo gli stati).
I fondi vengono dal censimento del kit (tools/gate/sonda_fondi_campi.mjs: dove il kit mette davvero i campi) più i fondi
saturi del kit su cui oggi non ci sono campi (giallo, blu) e la proposta di tema scuro, che nel kit non esiste.
    python3 scratchpad/campi-boxati/genera-fondi.py"""
import os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
INC = os.path.join(R, 'consegna/nuova-ui-moduli/includes-da/object/pills-light-genericform-boxed.html')
ST = '/assets-da/app/generic/img/input-state-'

def campi(p):
    return f'''<div class="form-group form-group-abs form-group-boxed">
<label class="control-label" for="{p}-nome">Nome</label>
<input type="text" class="form-control" id="{p}-nome" placeholder="" value="Mario" aria-describedby="{p}-nome-nota">
<small class="note" id="{p}-nome-nota">Come sul documento</small>
</div>
<div class="form-group form-group-abs form-group-boxed has-error">
<label class="control-label" for="{p}-cf"><span class="icon"><img src="{ST}error.svg" alt="Errore:"></span> Codice fiscale</label>
<input type="text" class="form-control" id="{p}-cf" placeholder="" value="RSSMRA80A01" aria-invalid="true" aria-describedby="{p}-cf-esito {p}-cf-nota">
<span class="help-block" id="{p}-cf-esito">Il codice fiscale deve avere 16 caratteri</span>
<small class="note" id="{p}-cf-nota">Lo trovi sulla tessera sanitaria</small>
</div>
<div class="form-group form-group-abs form-group-boxed">
<div class="select-wrapper">
<label for="{p}-prov" class="control-label stable">Provincia</label>
<select class="form-control" id="{p}-prov"><option value="">Scegli</option><option value="RI" selected>Rieti</option><option value="RM">Roma</option></select>
</div>
</div>
<fieldset class="form-choices">
<legend>Consensi</legend>
<div class="form-check"><input type="checkbox" id="{p}-ok" checked><label class="control-label" for="{p}-ok">Accetto le condizioni</label></div>
</fieldset>'''

FONDI = [
    ('bianco', 'Pannello bianco · #FFFFFF', 'Nel kit: 128 campi su 5 pagine. Bordo dei box 3,15:1 sul bianco.', False),
    ('pagina', 'Fondo pagina · #FDFDFD', 'Nel kit: 26 campi su 9 pagine (bacheca, conti, carte…). Bordo 3,1:1.', False),
    ('motivo', 'Fondo a motivo', 'Nel kit: la ricerca di documentale, glossario e cerca. Il motivo è chiaro: valgono i numeri del fondo pagina.', False),
    ('azzurro', 'Azzurro · #F2F8FF', 'Nel kit: la scelta consigliata. Il bordo #909194 qui fa 2,95:1, sotto il 3:1: proposta, bordo #8A8B8E (3,2:1).', False),
    ('giallo', 'Giallo · #EEDC00', 'Nel kit non ci sono campi su questo fondo. Diretto, il bordo farebbe 2,2:1: i campi stanno nel pannello bianco.', True),
    ('blu', 'Blu · #0047BB', 'Nel kit non ci sono campi su questo fondo. Il box si legge (7,5:1), legenda e note grigie no (1,2:1): i campi stanno nel pannello bianco.', True),
]

def sezione():
    out = ['<!-- FONDI:INIZIO — generato da scratchpad/campi-boxati/genera-fondi.py, non modificare a mano -->',
           '<!-- ===================== 9. Campi su fondi diversi (chiaro, fondi colorati, scuro) ===================== -->',
           '<div class="main-pills main-pills-xs-basic separator fondi-campi">', '<div class="main-pills-wrap">',
           '<div class="row"><div class="col-sm-12"><h2 class="area-heading mt-sm-0">Campi su fondi diversi</h2>',
           '<p class="stati-intro">Prima i fondi su cui il kit mette davvero i campi (censimento di 51 pagine), poi i fondi saturi del kit, dove i campi vanno nel pannello bianco, e infine una proposta di tema scuro, che nel kit non esiste.</p></div></div>',
           '<div class="row fondi-griglia">']
    for k, tit, desc, pannello in FONDI:
        corpo = campi('fo-' + k)
        if pannello: corpo = f'<div class="fondo-pannello">\n{corpo}\n</div>'
        out.append(f'<div class="col-sm-6 col-lg-4">\n<p class="prova-titolo">{tit}</p>\n<p class="fondo-desc">{desc}</p>\n<div class="fondo-prova fondo-{k} tema-chiaro">\n{corpo}\n</div>\n</div>')
    out.append(f'<div class="col-sm-6 col-lg-4">\n<p class="prova-titolo">Tema scuro · proposta</p>\n<p class="fondo-desc">Nel kit il tema scuro non esiste. Proposta sui colori del kit dell’app: superficie #252628, box #313335 col bordo #989B9F (4,5:1 sul box), testo #FFFFFF, etichette e note #989B9F, errore #F2A6A6, scelte e focus #EEDC00. Vale anche per tutta la pagina: classe «tema-scuro» su html.</p>\n<div class="fondo-prova fondo-scuro tema-scuro">\n{campi("fo-scuro")}\n</div>\n</div>')
    out += ['</div>', '</div>', '</div>', '<!-- FONDI:FINE -->']
    return '\n'.join(out)

s = open(INC, encoding='utf8').read(); b = sezione()
if '<!-- FONDI:INIZIO' in s:
    i = s.index('<!-- FONDI:INIZIO'); j = s.index('<!-- FONDI:FINE -->') + len('<!-- FONDI:FINE -->'); s = s[:i] + b + s[j:]
else:
    j = s.index('<!-- STATI:FINE -->') + len('<!-- STATI:FINE -->'); s = s[:j] + '\n\n' + b + s[j:]
open(INC, 'w', encoding='utf8').write(s); print('sezione fondi:', len(FONDI) + 1, 'fondi')
