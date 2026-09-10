#!/usr/bin/env python3
"""Censimento delle fasce `.content` che contengono una `main-pills`.

Risponde alla domanda del passo 3 della voce 65 di RESIDUI.md: quante ricette di
CONTENUTO servono per le fasce a pillola, e se l'heading di fascia sia davvero
una property opzionale.

Legge il MARKUP delle 51 pagine assemblate (`tools/ssi_inline.py`), non il DOM:
e' legittimo perche' `col-*`, `main-pills-*` e le classi di heading sono statiche
— quello che il DOM aggiunge (equalizzazione, JS) non cambia quale colonna
contiene la pill ne' se la fascia ha un titolo.

Uso:  python3 scratchpad/censimento_fasce_pill.py
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections import Counter, defaultdict

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RADICE, "tools", "gate"))
from censimento_ricette import Albero, larghezze  # noqa: E402

HEAD = {"h1", "h2", "h3", "h4", "h5", "h6"}
PUSH = re.compile(r"\bcol-(xs|sm|md|lg)-push-(\d+)\b")


def classi(n):
    return set((n.classi or "").split())


def push(c):
    d = {b: int(x) for b, x in PUSH.findall(c or "")}
    if not d:
        return [0, 0, 0, 0]
    out, cur = [], 0
    for b in ("xs", "sm", "md", "lg"):
        if b in d:
            cur = d[b]
        out.append(cur)
    return out


def componi(catena):
    """La rampa della pill in dodicesimi del `.container`, e il suo push.

    ⚠ NON e' la larghezza di UNA colonna. In Bootstrap ogni colonna si ridivide
    in 12 e una riga annidata vale il box della colonna madre, quindi la larghezza
    della pill e' il PRODOTTO di tutta la catena di `col-*` che la contiene — e
    su `a01` la colonna che decide sta IN MEZZO:
        col-sm-12 > row > col-md-10 col-md-push-1 > #main > row > col-xs-12 > pill
    Registrando la prima si legge `12/12/12/12`; registrando l'ultima anche. Le
    due letture sbagliate sono indistinguibili proprio dove il difetto e' piu'
    grosso, ed e' per questo che vanno composte.
    """
    larg = [12.0, 12.0, 12.0, 12.0]      # dodicesimi del container
    pu = [0.0, 0.0, 0.0, 0.0]            # push, in dodicesimi del container
    for c in catena:
        l, p = larghezze(c), push(c)
        for i in range(4):
            pu[i] += larg[i] * p[i] / 12.0
            larg[i] = larg[i] * l[i] / 12.0
    return larg, pu


def firma(catena):
    """La rampa composta, come stringa confrontabile."""
    if not catena:
        return "nessuna"
    larg, pu = componi(catena)
    def n(x):
        return str(int(round(x))) if abs(x - round(x)) < 0.01 else f"{x:.2f}"
    r = "/".join(n(x) for x in larg)
    return r + ("" if not any(pu) else " push" + "/".join(n(x) for x in pu))


def assembla(dest):
    """Risolve gli include SSI delle 51 pagine del ciclo dentro `dest`."""
    tsv = os.path.join(RADICE, "scratchpad", "pagine.tsv")
    inline = os.path.join(RADICE, "tools", "ssi_inline.py")
    n = 0
    with open(tsv, encoding="utf-8") as f:
        for riga in f:
            riga = riga.strip()
            if not riga:
                continue
            slug, percorso = riga.split("\t")[:2]
            subprocess.run(
                [sys.executable, inline, percorso, os.path.join(dest, slug + ".html")],
                check=True, cwd=RADICE, stdout=subprocess.DEVNULL,
            )
            n += 1
    if n == 0:
        raise SystemExit("nessuna pagina assemblata: pagine.tsv e' vuoto?")
    return n


def leggi(asm):
    fasce = []
    for nome in sorted(os.listdir(asm)):
        if not nome.endswith(".html"):
            continue
        testo = open(os.path.join(asm, nome), encoding="utf-8", errors="replace").read()
        # i commenti HTML sono materiale che il kit NON rende: via prima di leggere
        testo = re.sub(r"<!--.*?-->", "", testo, flags=re.S)
        a = Albero()
        a.feed(testo)

        def trova_main(n):
            if n.tag == "main":
                return n
            for f in n.figli:
                r = trova_main(f)
                if r:
                    return r
            return None

        m = trova_main(a.radice)
        if not m:
            continue
        i_content = -1
        for i_figlio, blocco in enumerate(m.figli):
            c = classi(blocco)
            if "content" not in c:
                continue
            i_content += 1
            pills, heads = [], []
            wraps = [w for w in blocco.figli if "content-wrap" in classi(w)]

            def cammina(n, catena):
                cc = classi(n)
                if "main-pills" in cc:
                    tone = " ".join(sorted(
                        x for x in cc if x.startswith("main-pills") and x != "main-pills"
                    )) or "base"
                    # dentro la pill non si cerca l'heading DI FASCIA
                    pills.append((catena, tone))
                    return
                if n.tag in HEAD and ("content-heading" in cc or "area-heading" in cc):
                    heads.append(n.tag + "." + " ".join(sorted(cc)))
                # si accumula TUTTA la catena di colonne: la larghezza della pill
                # e' il loro prodotto (v. `componi`), non una delle due estremita'.
                pc = catena
                if any(x.startswith("col-") for x in cc):
                    pc = catena + [n.classi]
                for f in n.figli:
                    cammina(f, pc)

            cammina(blocco, [])
            if not pills:
                continue
            fasce.append(dict(
                pagina=nome[:-5], i_figlio=i_figlio, i_content=i_content,
                classi=blocco.classi or "", pills=pills, heads=heads,
                multiwrap="content-multiwrap" in c, nwrap=len(wraps),
                bg=sorted({x for wp in wraps for x in classi(wp) if x.startswith("bg-")}),
            ))
    return fasce


def dettaglio(sem):
    """Una riga per fascia candidata: e' la lista di lavoro della migrazione.

    slug · indice del blocco fra i .content di <main> · rampa della colonna · tone
    """
    print("slug\ti_content\ti_figlio\tcolonna\ttone\tclassi_blocco")
    for f in sorted(sem, key=lambda f: (f["pagina"], f["i_content"])):
        print("\t".join([
            f["pagina"], str(f["i_content"]), str(f["i_figlio"]),
            firma(f["pills"][0][0]), f["pills"][0][1], f["classi"],
        ]))


def main():
    asm = tempfile.mkdtemp(prefix="fasce-pill-")
    try:
        n = assembla(asm)
        fasce = leggi(asm)
    finally:
        shutil.rmtree(asm, ignore_errors=True)

    uno = [f for f in fasce if len(f["pills"]) == 1]
    pill = sum(len(f["pills"]) for f in fasce)
    if "--dettaglio" in sys.argv:
        dettaglio([f for f in uno if not f["multiwrap"]])
        return
    print(f"pagine assemblate : {n}")
    print(f"fasce con pill    : {len(fasce)}  su {len({f['pagina'] for f in fasce})} pagine")
    print(f"pill totali       : {pill}")
    print(f"fasce a pill SOLA : {len(uno)}")
    print()
    print("--- multiwrap x heading (tutte le fasce con pill) ---")
    for k, v in Counter(
        ("MULTIWRAP" if f["multiwrap"] else "content", f"{f['nwrap']} wrap",
         "H" if f["heads"] else "-") for f in fasce
    ).most_common():
        print(f"  {v:4}  {k}")
    print()
    sem = [f for f in uno if not f["multiwrap"]]
    mw = [f for f in uno if f["multiwrap"]]
    print("--- fasce a pill sola, per tipo ---")
    print(f"  .content semplici : {len(sem):4}   con heading: {sum(1 for f in sem if f['heads'])}")
    print(f"  .content-multiwrap: {len(mw):4}   con heading: {sum(1 for f in mw if f['heads'])}")
    print()
    print("--- le 68 semplici: colonna x tone ---")
    for k, v in Counter((firma(f["pills"][0][0]), f["pills"][0][1]) for f in sem).most_common():
        print(f"  {v:4}  {k}")
    print()
    print("--- le 68 semplici: pagine per colonna ---")
    d = defaultdict(list)
    for f in sem:
        d[firma(f["pills"][0][0])].append(f["pagina"])
    for k, v in sorted(d.items(), key=lambda kv: -len(kv[1])):
        print(f"  {len(v):3}  {k:26} {len(set(v))} pagine")
    print()
    print("--- fondo dei wrap nelle multiwrap con pill ---")
    for k, v in Counter(tuple(f["bg"]) for f in fasce if f["multiwrap"]).most_common():
        print(f"  {v:4}  {k}")


if __name__ == "__main__":
    main()
