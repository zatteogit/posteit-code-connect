# b01 — chiusura per schermata

Data: 25/08/2026

Esito: **chiusa**

## Misura iniziale

| viewport | Figma | kit | delta |
|---|---:|---:|---:|
| xs · 414 | 2251 | 2261 | -10 |
| sm · 768 | 1807 | 1809 | -2 |
| md · 1024 | 1979,1875 | 1979,1875 | 0 |
| lg · 1334 | 2034 | 2034 | 0 |

Sigma iniziale: **12**.

## Causa e correzione

`b01` ha due CTA (`Acquista online` e `Scopri di più`), mentre la gemella `a01`
ne ha una sola. Nel consumer Figma mancava la CTA secondaria. La correzione resta
nel livello più basso che descrive davvero la pagina:

- consumer `building-blocks/abstract-advantage`, senza modificare globalmente `a01`;
- `button-group/default` in variante `layout=stacked` su xs/sm;
- CTA impilate con gap 16 e altezza 36 su xs/sm;
- CTA affiancate con gap 4 e altezza 52 su md/lg;
- allineamento a sinistra su sm e centrato su xs;
- freccia della CTA secondaria collegata a `base/001b-arrow-forward-m`.

Il `mode dark` dell'istanza è la correzione manuale effettuata da Matteo ed è stato
preservato come sorgente, senza riscriverlo.

## Misura finale

| viewport | Figma | kit | delta |
|---|---:|---:|---:|
| xs · 414 | 2261 | 2261 | 0 |
| sm · 768 | 1809 | 1809 | 0 |
| md · 1024 | 1979,1875 | 1979,1875 | 0 |
| lg · 1334 | 2034 | 2034 | 0 |

Sigma finale: **0**. Il dump globale copre **200/200 frame** e non contiene frame
stale, sovrascritti o incompleti; somma globale: **564823,47**.

## Gate visivo

`b01` passa il confronto alle quattro larghezze. Restano solo residui già noti della
libreria: posa statica del pattern animato, link testuali non ancora blu nel contenuto
e placeholder dell'asset sustainability nel footer.

`menu` condivide ora le stesse altezze esatte (Sigma 0), ma **non è chiusa**: il frame
Figma mostra il drilldown radice “Il mondo Poste”, mentre il kit live mostra il layer
“Operazioni” con back-link e un elenco diverso. È quindi un blocco di contenuto
visivo, non di geometria.
