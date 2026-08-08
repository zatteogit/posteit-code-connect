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
import re, sys, os

ROOT = os.environ.get(
    "KIT_ROOT",
    os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "kit_posteit_current"),
)
mancanti = []

def inline(path, depth=0):
    if depth > 10:
        mancanti.append(f"{path} (oltre 10 livelli di annidamento)")
        return ""
    full = os.path.join(ROOT, path.lstrip("/"))
    if not os.path.exists(full):
        mancanti.append(path)
        return f"<!-- MISSING {path} -->"
    txt = open(full, encoding="utf-8", errors="replace").read()
    txt = re.sub(r'<!--#include\s+virtual="([^"]+)"\s*-->', lambda m: inline(m.group(1), depth + 1), txt)
    # anche le direttive echo/config innocue via
    txt = re.sub(r'<!--#[^>]*-->', '', txt)
    return txt

if len(sys.argv) < 3:
    sys.exit("uso: ssi_inline.py <pagina-del-kit> <file-di-uscita>\nes: /pages/posteit/home.shtml __home.html")
page, out = sys.argv[1], sys.argv[2]

sorgente = os.path.join(ROOT, page.lstrip("/"))
if not os.path.exists(sorgente):
    sys.exit(f"ssi_inline: la pagina non esiste: {sorgente}\n"
             f"(i path del kit partono da /pages/… — «posteit/home.shtml» non e' «/pages/posteit/home.shtml»)")

testo = inline(page)
open(os.path.join(ROOT, out), "w", encoding="utf-8").write(testo)
for m in mancanti:
    print(f"ssi_inline: include mancante nel kit: {m}", file=sys.stderr)
print(f"ok {out} ({len(testo)} byte, {len(mancanti)} include mancanti)")
