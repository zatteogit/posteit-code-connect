# Ciclo per schermata — la base di misura, e come si sceglie la prossima

Direttiva dell'utente (08/08, ribadita il 12/08): **una schermata alla volta della page
«Pagine di esempio», la si rende perfetta agendo sul tier corretto, e solo allora si
prosegue.**

Questa cartella tiene le due misure che servono a *scegliere* e a *misurare* — non le
diagnosi, che stanno nei file `scratchpad/schermata-<nome>.md`.

| file | cos'è |
|---|---|
| `kit-altezze.tsv` | `pagina ⇥ larghezza ⇥ altezza` del documento, lato kit, protocollo `--fermo`. 210 righe: 50 pagine × 4 bande + le 10 pagine delle tre sezioni che tengono `lg` a **1200** |
| `figma-altezze.json` | altezza dei **200 frame di pagina** su «Pagine di esempio», nell'ordine `xs · sm · md · lg` |
| `tools/gate/classifica.py` | la differenza fra i due, ordinata. È il modo di **scegliere** la schermata successiva |

## ⚠ Il difetto che rendeva sbagliata metà della base precedente

`scatta_pagine.mjs` misurava l'altezza del documento con
`document.documentElement.scrollHeight`, e **`scrollHeight` si aggancia all'altezza del
viewport**: con la finestra alta 1000, ogni pagina più corta di 1000 misurava **1000**.
`banner` risultava `1008 · 1000 · 1000 · 1000` dove il kit rende `1008 · 793 · 866 · 866`.

Il numero sbagliato è **plausibile** (è un'altezza, è nell'ordine di grandezza giusto) ed è
**costante fra le bande**, cioè indistinguibile da una pagina che davvero non rifluisce.
Ora il fondo si misura come il bordo inferiore più basso fra i figli del `body`; il vecchio
valore resta nel dump come `docScroll`, così la differenza fra i due è leggibile.

Conseguenza da tenere presente: **`scratchpad/kit-forma.json` è la vecchia base ed è
affetta dallo stesso difetto** su tutte le pagine più corte di 1000 (oltre a scorrere la
pagina, che su questo kit inquina la misura). Non usarla.

## Le tre sezioni con `lg` a 1200

Assistenza, Cerca e Login disegnano il frame `lg` a **1200**, non a 1334. Confrontare il
loro frame con lo scatto del kit a 1334 dà un delta che non significa niente:
`classifica.py` tiene l'elenco e sceglie la larghezza dal **frame**, non dalla banda.

## Stato al 12/08

```
banner                             Σ0     +0/+0/+0/+0
login                              Σ1     -1/+0/+0/+0
form-01                            Σ60    +29/-16/-7/-8
form-02                            Σ62    -38/-16/-8/+0
approfondimento                    Σ132   +19/+58/+52/-3
form-esito-01                      Σ143   +75/-31/-6/-31
a01                                Σ151   +20/-20/-30/-81
```

in coda: `brand` Σ14143, `scheda-default` Σ12540, `home` Σ10957.

> **Un delta di altezza è un alibi, non un'accusa** — serve a decidere *dove* misurare, mai
> a emettere il verdetto. Qui serve solo a **ordinare le schermate**, che è l'uso per cui è
> onesto.
