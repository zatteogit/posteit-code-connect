"""Costruisce le due pagine di prova del campo boxed sul guscio di form-01.

    python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
    python3 scratchpad/campi-boxati/costruisci.py

Scrive in kit_posteit_current/ (servita da http.server sulla radice del kit):
    __boxed.css                 il foglio del prototipo
    __prova-boxed.html          campi vuoti (etichette a riposo)
    __prova-boxed-pieno.html    campi compilati (etichette alzate)
Sono artefatti `__*`: si cancellano a fine sonda (sonda.mjs lo fa nel finally).

Il guscio (header funnel, abstract, stepper, pannello xs-basic, bottoni,
footer) è quello di form-01 senza modifiche: cambia solo il contenuto del <form>.
"""
import os, re, shutil, sys

QUI = os.path.dirname(os.path.abspath(__file__))
KIT = os.path.join(QUI, "..", "..", "kit_posteit_current")
src = open(os.path.join(KIT, "__form01.html"), encoding="utf-8").read()

ICON = lambda nome, titolo: (
    f'<span class="icon"><svg focusable="false"><title>{titolo}</title>'
    f'<use xlink:href="/assets-da/core/img/iconset/sprite.svg#{nome}" '
    f'href="/assets-da/core/img/iconset/sprite.svg#{nome}"></use></svg></span>'
)


def campo(id_, label, valore, *, prima="", dopo="", nota=None, tipo="text"):
    v = f' value="{valore}"' if valore else ""
    ctl = f'<input type="{tipo}" class="form-control" id="{id_}" placeholder=""{v}>'
    if prima or dopo:
        ctl = f'<div class="input-group">{prima}{ctl}{dopo}</div>'
    n = f'<small class="note">{nota}</small>' if nota else ""
    return (f'<div class="form-group form-group-abs form-group-boxed">'
            f'<label class="control-label" for="{id_}">{label}</label>{ctl}{n}</div>')


def select(id_, label, scelto):
    opts = ['<option value="">Seleziona</option>',
            '<option value="r">Posta Raccomandata</option>',
            '<option value="p">Pacco ordinario</option>']
    if scelto:
        opts[1] = opts[1].replace('value="r"', 'value="r" selected')
    return (f'<div class="form-group form-group-abs form-group-boxed"><div class="select-wrapper" style="position:static">'
            f'<label for="{id_}" class="control-label stable">{label}</label>'
            f'<select class="form-control" id="{id_}">{"".join(opts)}</select></div></div>')


def form(pieno):
    V = (lambda x: x) if pieno else (lambda x: "")
    otp = "".join(
        f'<label class="sr-only" for="otp-{i}">Cifra {i} di 6</label>'
        f'<input type="text" class="form-control" id="otp-{i}" placeholder="-" maxlength="1"'
        f'{" value=" + chr(34) + c + chr(34) if pieno else ""}/>'
        for i, c in zip(range(1, 7), "267662"))
    return f'''
<form id="form-1" aria-labelledby="form-label-1">
 <div class="col-sm-12">
  <div class="main-pills main-pills-xs-basic">
   <div class="main-pills-wrap">
    <div class="row"><div class="col-sm-12">
      <h2 class="area-heading mt-sm-0">Lorem ipsum</h2>
      <p>Nunc magna lectus, lobortis vitae ligula, ullamcorper tincidunt ipsum vivamus euismod viverra nunc</p>
    </div></div>
    <fieldset>
     <legend class="sr-only">Dati</legend>
     <div class="row mt-2">
      <div class="col-sm-6">{select("b-tipo", "Tipo di prodotto", pieno)}</div>
      <div class="col-sm-6">{campo("b-qta", "Quantità", V("2"))}</div>
     </div>
     <div class="row">
      <div class="col-sm-6">{campo("b-imp", "Importo", V("45,60"), dopo='<div class="input-group-addon">&euro;</div>')}</div>
      <div class="col-sm-6">{campo("b-data", "Data", V("11/12/2026"), prima='<div class="input-group-addon">' + ICON("012a-calendar-month-m", "Calendario") + '</div>')}</div>
     </div>
     <div class="row">
      <div class="col-sm-6">{campo("b-nome", "Nome", V("Primo invio"), nota="Lorem ipsum si dolor amet")}</div>
     </div>
    </fieldset>
    <hr class="separator">
    <div class="form-inline">
     <fieldset><div class="form-group">
      <legend class="sr-only">Lorem ipsum</legend>
      <div class="form-check"><input name="b-sn" type="radio" id="b-si"{" checked" if pieno else ""}><label class="control-label" for="b-si">Sì</label></div>
      <div class="form-check"><input name="b-sn" type="radio" id="b-no"><label class="control-label" for="b-no">No</label></div>
     </div></fieldset>
    </div>
    <div class="row"><div class="col-sm-6">
    <div class="form-inline form-otp form-otp-boxed">
     <fieldset><div class="form-group">
      <legend class="label-like stable">Inserisci codice sms</legend>
      <div class="input-group input-group-otp" role="group">{otp}</div>
      <small class="note">Lorem ipsum si dolor amet</small>
     </div></fieldset>
    </div>
    </div></div>
   </div>
  </div>
 </div>
 <div class="col-sm-12">
  <div class="btn-container btn-container-xs-center btn-container-flow clearfix">
   <button type="submit" class="btn btn-primary btn-xs-expand"{"" if pieno else " disabled"}>Continua</button>
   <button type="button" class="btn btn-secondary btn-xs-expand">Indietro</button>
  </div>
 </div>
</form>'''


def pagina(pieno, corpo=None):
    s = src
    a = s.index('<form id="form-1"')
    b = s.index("</form>", a) + len("</form>")
    s = s[:a] + (corpo if corpo is not None else form(pieno)) + s[b:]
    # il messaggio d'errore in testa a form-01 non c'è nella bozza
    a = s.index('<div role="alert" class="box-advice')
    b = s.index('<div class="col-sm-12">', a)
    s = s[:a] + "</div>" + s[b:]
    # la bozza non ha il breadcrumb (in Figma: abstract-funnel has breadcrumb=false)
    a = s.index('<ol class="breadcrumb')
    b = s.index("</ol>", a) + len("</ol>")
    s = s[:a] + s[b:]
    s = s.replace("Registrazione account Poste.it</h1>", "Curabitur condimentum</h1>", 1)
    s = re.sub(r'(<span class="fs-large fw-bold">)1(</span>&nbsp;di&nbsp;<span>)5', r"\g<1>2\g<2>2", s, 1)
    s = s.replace("</head>", '<link rel="stylesheet" href="/__boxed.css">\n</head>', 1)
    return s


STATO = lambda nome: f'<span class="icon"><img src="/assets-da/app/generic/img/input-state-{nome}.svg" alt=""></span>'


def campo_stato(id_, label, valore, stato, **kw):
    """Come campo(), con la classe di stato del kit e l'icona nell'etichetta."""
    h = campo(id_, label, valore, **kw)
    h = h.replace("form-group form-group-abs form-group-boxed", f"form-group form-group-abs form-group-boxed has-{stato}", 1)
    icona = {"error": "error", "warning": "warning", "success": "success"}[stato]
    h = h.replace(f'for="{id_}">', f'for="{id_}">{STATO(icona)}', 1)
    if kw.get("prima") and "icon" not in kw["prima"]:
        h = h.replace('class="control-label"', 'class="control-label stable"', 1)   # come Telefono in form-01
    return h


def form_stati():
    """Gli stati che lo stress test VOL (05.02, 10.02, 09.03) chiede ai campi boxed."""
    otp = "".join(
        f'<label class="sr-only" for="s-otp-{i}">Cifra {i} di 8</label>'
        f'<input type="text" class="form-control" id="s-otp-{i}" placeholder="-" maxlength="1"/>'
        for i in range(1, 9))
    return f'''
<form id="form-1" aria-labelledby="form-label-1">
 <div class="col-sm-12"><div class="main-pills main-pills-xs-basic"><div class="main-pills-wrap">
  <div class="row"><div class="col-sm-12"><h2 class="area-heading mt-sm-0">Stati</h2></div></div>
  <div class="row mt-2">
   <div class="col-sm-6">{campo_stato("s-cf", "Codice fiscale", "BNCFNC21T51F839O", "error", nota="Testo di supporto")}</div>
   <div class="col-sm-6">{campo_stato("s-data", "Data di emissione", "20/12/2021", "success", dopo='<div class="input-group-addon"><a href="#" title="Apri il calendario">' + ICON("012a-calendar-month-m", "Calendario") + '</a></div>', nota="gg/mm/aaaa")}</div>
  </div>
  <div class="row">
   <div class="col-sm-6">{campo_stato("s-tel", "Numero cellulare", "1234567", "success", prima='<div class="input-group-addon">+39</div>')}</div>
   <div class="col-sm-6">{campo("s-nome", "Luogo di emissione", "Orvieto")}</div>
  </div>
  <div class="row"><div class="col-sm-6">
   <div class="form-inline form-otp form-otp-boxed"><fieldset><div class="form-group has-warning">
    <legend class="label-like stable">{STATO("warning")}Provincia di nascita</legend>
    <div class="input-group input-group-otp" role="group">{otp}</div>
    <small class="note">tentativo 1 di 3</small>
   </div></fieldset></div>
  </div>
  <div class="col-sm-6">{select("s-comune", "Comune di nascita", True)}</div></div>
 </div></div></div>
</form>'''


shutil.copy(os.path.join(QUI, "boxed.css"), os.path.join(KIT, "__boxed.css"))
open(os.path.join(KIT, "__prova-boxed-stati.html"), "w", encoding="utf-8").write(pagina(True, form_stati()))
print("ok __prova-boxed-stati.html")
for nome, pieno in (("__prova-boxed.html", False), ("__prova-boxed-pieno.html", True)):
    open(os.path.join(KIT, nome), "w", encoding="utf-8").write(pagina(pieno))
    print("ok", nome)
