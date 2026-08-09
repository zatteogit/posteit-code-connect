#!/usr/bin/env python3
"""Censimento delle ricette di colonna Bootstrap nel kit.

Domanda a cui risponde: *quante* variabili di soglia servono davvero per
modellare il wrap delle righe in Figma, e quante righe invece non si possono
fare con FILL perche' hanno figli di larghezza diversa.

Non misura il DOM: legge il markup. E' legittimo perche' `col-*` e' una classe
statica — quello che il DOM aggiunge (equalizzazione, JS) non cambia quante
colonne stanno su una riga a una data banda.

Uso:  python3 tools/gate/censimento_ricette.py [radice_kit]
"""
import os
import re
import sys
from collections import Counter
from html.parser import HTMLParser

BANDE = ("xs", "sm", "md", "lg")
VUOTI = {"img", "br", "hr", "input", "meta", "link", "source", "area", "base", "col"}
COL = re.compile(r"\bcol-(xs|sm|md|lg)-(\d+)\b")


class Nodo:
    __slots__ = ("tag", "classi", "figli")

    def __init__(self, tag, classi):
        self.tag = tag
        self.classi = classi
        self.figli = []


class Albero(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.radice = Nodo("#root", "")
        self.pila = [self.radice]

    def handle_starttag(self, tag, attrs):
        classi = ""
        for k, v in attrs:
            if k == "class" and v:
                classi = v
        n = Nodo(tag, classi)
        self.pila[-1].figli.append(n)
        if tag not in VUOTI:
            self.pila.append(n)

    def handle_endtag(self, tag):
        if tag in VUOTI:
            return
        for i in range(len(self.pila) - 1, 0, -1):
            if self.pila[i].tag == tag:
                del self.pila[i:]
                return


def larghezze(classi):
    """Larghezza della cella a xs/sm/md/lg, con la cascata di Bootstrap.

    Un figlio senza nessuna `col-*` e' un blocco: occupa la riga intera, cioe' 12.
    """
    dichiarate = {}
    for banda, n in COL.findall(classi):
        dichiarate[banda] = int(n)
    if not dichiarate:
        return [12, 12, 12, 12]
    fuori = []
    corrente = None
    for banda in BANDE:
        if banda in dichiarate:
            corrente = dichiarate[banda]
        fuori.append(corrente if corrente is not None else 12)
    return fuori


def per_riga(pesi):
    """Quante celle stanno sulla prima riga visiva, date le loro larghezze."""
    somma = 0
    n = 0
    for p in pesi:
        if somma + p > 12:
            break
        somma += p
        n += 1
    return max(n, 1)


def righe_del_file(percorso):
    with open(percorso, encoding="utf-8", errors="replace") as f:
        testo = f.read()
    a = Albero()
    try:
        a.feed(testo)
    except Exception:
        return []
    fuori = []

    def visita(n):
        if "row" in n.classi.split():
            # una cella e' un figlio DIRETTO che dichiara una `col-*`: e' l'unico
            # criterio non ambiguo. I figli senza `col-*` (clearfix, wrapper) non
            # sono colonne e non vanno contati come blocchi da 12.
            celle = [f for f in n.figli if COL.search(f.classi)]
            if len(celle) >= 2:
                fuori.append([larghezze(c.classi) for c in celle])
        for f in n.figli:
            visita(f)

    visita(a.radice)
    return fuori


def main():
    radice = sys.argv[1] if len(sys.argv) > 1 else "kit_posteit_current"
    file_shtml = []
    for cartella, _, nomi in os.walk(radice):
        for nome in nomi:
            if nome.endswith((".shtml", ".html")):
                file_shtml.append(os.path.join(cartella, nome))

    righe = []
    for p in sorted(file_shtml):
        righe.extend(righe_del_file(p))

    stabili = 0
    miste = 0
    cambiano = 0
    transizioni = Counter()
    ricette = Counter()
    larghezze_miste = Counter()
    forme_miste = Counter()

    for riga in righe:
        # ricetta = la firma delle larghezze dichiarate, per confronto grezzo
        ricette["|".join("/".join(str(x) for x in c) for c in riga)] += 1

        mista = False
        conteggi = []
        for i, _ in enumerate(BANDE):
            pesi = [c[i] for c in riga]
            if len(set(pesi)) > 1:
                mista = True
            conteggi.append(per_riga(pesi))

        if mista:
            miste += 1
            forme = []
            for i, banda in enumerate(BANDE):
                pesi = [c[i] for c in riga]
                if len(set(pesi)) > 1:
                    for p in set(pesi):
                        larghezze_miste[p] += 1
                forme.append("+".join(str(p) for p in pesi))
            forme_miste[" · ".join(forme)] += 1
        elif len(set(conteggi)) == 1:
            stabili += 1
        else:
            cambiano += 1
            transizioni["/".join(str(c) for c in conteggi)] += 1

    print(f"file letti            : {len(file_shtml)}")
    print(f"ricette distinte      : {len(ricette)}")
    print(f"righe con >=2 colonne : {len(righe)}")
    print(f"  stabili (stesso n. di colonne a ogni banda) : {stabili:4d}  -> nessuna variabile")
    print(f"  MISTE  (figli di larghezza diversa)         : {miste:4d}  -> FILL non basta, servono larghezze")
    print(f"  che CAMBIANO n. colonne, figli uguali       : {cambiano:4d}  -> variabile di wrap")
    print()
    print("le transizioni che servono, per frequenza:")
    cumulata = 0
    for t, n in transizioni.most_common():
        cumulata += n
        print(f"        {t:>10}  {n:4d} righe   [{100 * cumulata / max(cambiano, 1):5.1f}%]")

    print()
    print("righe MISTE — quali col-N servono come larghezza esplicita:")
    for p, n in sorted(larghezze_miste.items()):
        print(f"        col-{p:<3d} {n:4d} celle")
    print()
    print("righe MISTE — le dieci forme piu' frequenti (xs · sm · md · lg):")
    for f, n in forme_miste.most_common(10):
        print(f"        {n:4d} ×  {f}")


if __name__ == "__main__":
    main()
