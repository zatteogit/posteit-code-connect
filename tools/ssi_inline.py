"""Risolve gli include SSI di una pagina del kit e scrive il file da servire.

    python3 tools/ssi_inline.py /pages/posteit/home.shtml __home.html

⚠ LA PAGINA DI PARTENZA DEVE ESISTERE, E LO SCRIPT LO PRETENDE.
Fino all'08/08 stampava `ok` anche quando il path era sbagliato: scriveva un file
di 36 byte con dentro `<!-- MISSING … -->` e usciva 0. Il costo non e' teorico —
Playwright poi serviva quel file, la sonda misurava una pagina vuota e restituiva
numeri puliti, piccoli e plausibili. E' la stessa classe del `.catch(() => {})`
che riportava «0 casi» quando il server era giu': **un difetto che produce un
numero credibile invece di un errore**. `scratchpad/kit-misure-footer.md` cita
`posteit/home.shtml` invece di `/pages/posteit/home.shtml`, ed e' passato.

Gli include MANCANTI restano invece un commento nel documento e non fermano
niente: sono un difetto del kit (`milano-cortina.shtml:48` include un file che
non esiste), e la pagina va misurata lo stesso. La differenza e' che quelli
vengono ELENCATI su stderr, quindi non passano inosservati.
"""
import html, re, sys, os

ROOT = os.environ.get(
    "KIT_ROOT",
    os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "kit_posteit_current"),
)
mancanti = []
tagli = []

# TAGLI DICHIARATI — blocchi che una pagina del kit contiene e che la sua
# controparte in Figma non deve modellare.
#
# ⚠ IL TAGLIO VA FATTO QUI, LATO KIT, NON NASCONDENDO UN NODO IN FIGMA. Uno
# scatto del kit che contiene lo sprite e un frame Figma che non ce l'ha non
# sono confrontabili: ogni misura di altezza e ogni diff a blocchi
# risponderebbero un numero plausibile e falso.
#
# La guardia sotto si RIFIUTA se un taglio dichiarato per una pagina non
# aggancia: un taglio che non combacia e' un no-op silenzioso, cioe' la classe
# di difetti che questo repo paga piu' spesso — il file resta valido, la pagina
# rende, e la differenza si attribuisce a Figma.
TAGLI = [
    # `ui-elements-form.shtml` chiude con la vetrina dello sprite di 146 icone
    # (decisione dell'utente, 04/09: la pagina entra nel ciclo, l'Iconset no).
    # Si taglia il `.main-pills` che lo AVVOLGE, non il solo include: un
    # pannello vuoto renderebbe comunque bordo, fondo e padding.
    ("/pages/ui-elements-form.shtml",
     re.compile(r'[ \t]*<!--\s*Icon sprite\s*-->\s*'
                r'<div class="main-pills">\s*'
                r'<!--#include\s+virtual="/assets-da/core/img/iconset/sprite-viewer\.html"\s*-->\s*'
                r'</div>\s*\n', re.I)),
    # Le pillole «Modal» e «popover» (decisione dell'utente, 05/09): nella
    # vetrina non mostrano il modale ne' il popover — mostrano i BOTTONI che li
    # aprono, e il pannello vero vive fuori dal flusso (`position: fixed`),
    # quindi la pillola documenta un innesco, non un componente. Le due famiglie
    # Figma esistono gia' e hanno la loro sezione su Overlay.
    ("/pages/ui-elements-form.shtml",
     re.compile(r'[ \t]*<!--\s*Modal\s*-->\s*'
                r'<div class="main-pills">\s*'
                r'<!--#include\s+virtual="/includes-da/object/pills-light-genericform-modal\.html"\s*-->\s*'
                r'</div>\s*\n', re.I)),
    ("/pages/ui-elements-form.shtml",
     re.compile(r'[ \t]*<!--\s*popover\s*-->\s*'
                r'<div class="main-pills">\s*'
                r'<!--#include\s+virtual="/includes-da/object/pills-light-popover\.html"\s*-->\s*'
                r'</div>\s*\n', re.I)),
]

def inline(path, depth=0):
    if depth > 10:
        mancanti.append(f"{path} (oltre 10 livelli di annidamento)")
        return ""
    full = os.path.join(ROOT, path.lstrip("/"))
    if not os.path.exists(full):
        mancanti.append(path)
        return f"<!-- MISSING {path} -->"
    txt = open(full, encoding="utf-8", errors="replace").read()
    for pag, rx in TAGLI:
        # ⚠ Il confronto si fa sul percorso NORMALIZZATO: chiamato con `pages/…` invece di `/pages/…` il taglio
        # veniva saltato in silenzio, e una sonda misurava blocchi che la pagina dichiara tagliati (27/09).
        if "/" + path.strip("/") == pag:
            txt, n = rx.subn("", txt)
            if n == 0:
                sys.exit(f"ssi_inline: il taglio dichiarato per {pag} non aggancia piu'. "
                         f"Il kit e' cambiato: ri-misurare il blocco prima di proseguire.")
            tagli.append(f"{pag} ({n})")
    txt = re.sub(r'<!--#include\s+virtual="([^"]+)"\s*-->', lambda m: inline(m.group(1), depth + 1), txt)
    return txt


def variabili(txt):
    """Risolve `#set` / `#echo` in ORDINE DI DOCUMENTO, poi butta il resto.

    ⚠ Non e' una direttiva «innocua». Fino al 12/08 questa funzione non
    esisteva e una sola riga — `re.sub(r'<!--#[^>]*-->', '', txt)` — cancellava
    anche i `#set`/`#echo`. Costo misurato: `pills-campaign-alfa-*.html` emette
    il proprio titolo come `<!--#echo var="h-opn" -->Poste Guidare
    Sicuri<!--#echo var="h-cls" -->`, dove la PAGINA che include decide se e'
    un `<h2>` o un `<h3>`. Senza risoluzione il titolo perde il tag e rende
    come testo corrente **16/24 invece di 24/36**: 20px di altezza in meno, e
    un carattere sbagliato in un confronto visivo che si dichiara «a scala 1».

    Il difetto e' della classe peggiore — **produce una pagina valida**: il
    render riesce, le altezze sono plausibili, e l'errore si attribuisce a
    Figma. Qui e' successo: `cerca` a xs risultava +45 e la meta' del delta era
    la sonda.

    La scansione e' sequenziale sul documento GIA' assemblato perche' e' cosi'
    che lavora mod_include: la pagina fa `#set` e subito dopo `#include`, e lo
    stesso include puo' essere usato due volte con valori diversi.
    """
    val, fuori, i = {}, [], 0
    # ⚠ `[^>]*?` NON va bene: il valore che serve qui e' proprio `value="<h2>"`,
    # cioe' contiene un `>`. Con la classe negata la direttiva non combacia, e
    # `#echo` risponde «var mai impostata» — che sembra un difetto del kit.
    DIRETTIVA = re.compile(r'<!--#(\w+)(.*?)-->', re.S)
    # ⚠ E la classe negata non basta nemmeno DENTRO le virgolette: mod_include
    # accetta `\"` come virgoletta ESCAPED, e il kit se ne serve una volta sola —
    # `home.shtml:296`, `value="<h3 class=\"h2\">"`. Con `[^"]*` la cattura si
    # ferma alla prima `\"`: h-opn diventa `<h3 class=\`, cioe' un tag ROTTO — il
    # browser ci fa un `<h3>` con attributi spazzatura, il titolo sparisce dentro
    # l'attributo e i due `<p>` finiscono DENTRO l'h3.
    # Costo misurato (20/08): il blocco campagna di `home` a xs rendeva 490,97
    # invece di 534,99, cioe' i 44px che stavo per addebitare a Figma. Stessa
    # classe del difetto del 12/08 — **la pagina resta valida**, le altezze sono
    # plausibili, e la differenza si attribuisce al file di design.
    ATTR = re.compile(r'(\w[\w-]*)\s*=\s*"((?:\\.|[^"\\])*)"')
    SCAPPO = re.compile(r'\\(.)')
    while True:
        m = DIRETTIVA.search(txt, i)
        if not m:
            break
        cmd, attr = m.group(1), {k: SCAPPO.sub(r'\1', v) for k, v in ATTR.findall(m.group(2))}
        if cmd == 'set' and 'var' in attr:
            val[attr['var']] = attr.get('value', '')
            sost = ''
        elif cmd == 'echo' and 'var' in attr:
            sost = val.get(attr['var'], '')
            if attr['var'] not in val:
                fuori.append(attr['var'])
        else:
            sost = ''
        txt = txt[:m.start()] + sost + txt[m.end():]
        i = m.start() + len(sost)
    return txt, fuori

if len(sys.argv) < 3:
    sys.exit("uso: ssi_inline.py <pagina-del-kit> <file-di-uscita>\nes: /pages/posteit/home.shtml __home.html")
page, out = sys.argv[1], sys.argv[2]

sorgente = os.path.join(ROOT, page.lstrip("/"))
if not os.path.exists(sorgente):
    sys.exit(f"ssi_inline: la pagina non esiste: {sorgente}\n"
             f"(i path del kit partono da /pages/… — «posteit/home.shtml» non e' «/pages/posteit/home.shtml»)")

testo, senzavalore = variabili(inline(page))

# Il file assemblato viene scritto nella root del kit, ma il browser deve
# continuare a risolvere le risorse relative dalla directory della pagina
# originale. Senza questa base, per esempio `posteid.shtml` chiede
# `css/posteid.css`: servendo `__gate_pag_posteid.html` dalla root la richiesta
# diventa `/css/posteid.css` (404) invece di
# `/pages/posteit-area/iniziative/posteid/css/posteid.css`. La pagina resta
# valida e produce misure plausibili, ma senza il proprio CSS locale.
#
# È la semantica del documento SSI originale: gli include sono espansi dentro
# la pagina, quindi anche i loro URL relativi si risolvono rispetto alla URL
# della pagina chiamante, non rispetto al file incluso né al file temporaneo.
base = os.path.dirname('/' + page.lstrip('/')).rstrip('/') + '/'
tag_base = f'<base href="{html.escape(base, quote=True)}">'
testo, n_head = re.subn(r'(<head\b[^>]*>)', rf'\1\n  {tag_base}', testo, count=1, flags=re.I)
if n_head != 1:
    sys.exit(f"ssi_inline: <head> non trovato o ambiguo in {page}")

open(os.path.join(ROOT, out), "w", encoding="utf-8").write(testo)
for m in mancanti:
    print(f"ssi_inline: include mancante nel kit: {m}", file=sys.stderr)
for v in sorted(set(senzavalore)):
    print(f"ssi_inline: #echo su una var mai impostata: {v}", file=sys.stderr)
print(f"ok {out} ({len(testo)} byte, {len(mancanti)} include mancanti, "
      f"{len(set(senzavalore))} var non impostate"
      + (f", tagli: {', '.join(tagli)}" if tagli else "") + ")")
