# Baseline del 10/09, rigenerato prima di ogni scrittura

`p0..p3` sono il dump altezze **misurato dal file vivo** il 10/09 prima del giro sulle
variabili, non una copia di `../parti/`.

**Impronte**: 1451243761 · 3716707128 · 1553767267 · 3976820568 — 204 frame, zero stantie,
zero sbordi. Sono anche le impronte con cui il giro si è chiuso.

⚠ **Perché esiste**: `../parti/` divergeva di **−16 su p0 (xs) e −16 su p1 (sm)** — p2 e p3
identiche — *prima* che il giro toccasse qualsiasi cosa. Un baseline in repo è una fotografia
con una data: si rigenera, non si cita. La differenza si riproduce con
`python3 tools/gate/impronta_altezze.py` sulle due cartelle.
