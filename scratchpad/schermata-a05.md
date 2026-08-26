# Schermata `a05` — CTA boxed, 25/08

`a05` era la prima schermata aperta della classifica per grappolo: Σ **24**, con
delta **+0 / +8 / +8 / +8**. Il residuo era interamente nell'hero e, dentro
l'hero, interamente nel `btn-container` del template `boxed`.

## Diagnosi

Il kit usa `mt-3` sulla CTA: il suo contributo verticale è **76px a xs**,
**68px a sm** e **84px a md·lg**. Figma rendeva invece **76 / 76 / 92 / 92**.
Box, nota e `pt-2 pt-sm-3` erano già esatti.

La causa stava nelle tre varianti condivise
`.building-blocks/abstract-advantage`, `template=boxed`: il
`btn-container` portava `paddingTop: 32` da sm in su. Corretto a **24**,
lasciando invariati `paddingBottom: 8`, il gruppo di bottoni e le taglie.
La variante xs resta **24/16**, che modella correttamente i margini collassati
della banda mobile.

Le istanze già presenti nelle pagine conservavano la geometria precedente.
Un round-trip mirato sull'asse verticale del gruppo CTA ha riconciliato le
istanze bottom-up, senza cambiare altri valori.

## Esito

| banda | kit | Figma | delta |
|---|---:|---:|---:|
| xs · 414 | 2179 | 2179 | 0 |
| sm · 768 | 1761 | 1761 | 0 |
| md · 1024 | 1959,1875 | 1959,1875 | 0 |
| lg · 1334 | 2006 | 2006 | 0 |

La correzione condivisa ha anche riconciliato `b04`, che torna esatta a
**2135 · 1743 · 1919,1875 · 1960**.

## Cancello

- confronto visivo eseguito a 414, 768, 1024 e 1334: struttura, riflusso,
  spaziatura CTA e ritmo verticale coincidono;
- restano solo divergenze di contenuto già dichiarate dalla libreria: testi
  segnaposto nelle tre pillole e nella nota, asset remoto del logo
  sostenibilità e controlli runtime;
- dump globale: **200/200** frame, 50 pagine, nessuna pagina monca, nessuno
  sbordo e nessuna geometria stantia;
- `a05` è chiusa a Σ **0**.
