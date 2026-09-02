<!-- Due giri, e stanno insieme di proposito.
     Il primo (25/08) ha chiuso i NUMERI: mancava la CTA secondaria, e la schermata e' andata
     da Sigma 12 a Sigma 0. Dichiarava anche «gate visivo passato», ma quel confronto non
     aveva trovato ne' la partizione dell'asset ne' la mezzaluna: la tavola infatti teneva
     `b01` fra le RIAPERTE_VISIVO. Il secondo (29/08) e' il cancello visivo ESEGUITO, e i due
     difetti che ha trovato sono di FAMIGLIA, non di questa schermata. -->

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

---

# Secondo giro — cancello visivo eseguito (29/08)

Σ era **0** dai numeri; mancava il gate. Chiusa: **2261 · 1809 · 1979,1875 · 2034**, il kit
alla cifra; blocchi 8×8 **13,93 / 14,28 / 16,28 / 8,49 % → 13,41 / 8,14 / 8,87 / 8,49 %**, e
le **200 altezze identiche alla cifra** (167 922,6424 · 130 124,0096 · 129 016,3335 ·
128 527,4197 = **555 590,4052**, zero stantie, zero sbordi) dopo entrambe le correzioni.

Nessuno dei due difetti era di questa schermata: valgono per **tutte e cinque le Concept B**
(più `menu`, che è `b01`).

## 1. La `<picture>` cambia file col breakpoint, e la partizione è `xs | sm-md | lg`

Il kit di `b01 b02 b03 b04 menu` dichiara tre sorgenti:

| banda | file | misura |
|---|---|---|
| xs | `content-abstract-limitless-xs-02.png` | 767×270 |
| **sm · md** | **`content-abstract-limitless-sm-02.png`** | **580×470** |
| lg | `content-abstract-limitless-02.png` | 580×470 |

Figma ne portava **due**: `limitless-xs-02` a xs e `limitless-02` da sm in su, cioè la
partizione `xs | sm-md-lg`. A sm e md dipingeva la fotografia di lg.

> **I due `-02` hanno la STESSA scatola e sono due fotografie diverse.** `580×470` entrambi,
> `ImageChops.difference` con bbox `(10, 0, 457, 470)`: nessuna misura di geometria e nessun
> censimento sulle scatole poteva vederlo. Si distingue solo **campionando il reso** —
> confrontando il ritaglio della banda foto con i due candidati, il kit a sm sta a 72,95 da
> `-sm-02` e 118,32 da `-02`, Figma esattamente al contrario (124,83 / 72,33).

Il carrier è la **main**: il set `hero/intro` ha varianti `md` e `lg` distinte, quindi la
banda la porta il componente e non serve nessun override. Corrette
`breakpoint=sm, concept=b` e `breakpoint=md, concept=b` → propagate a **24 frame su 24**
(6 pagine × 4 bande) senza muovere un pixel.

## 2. La mezzaluna a xs: `concept-b` porta gli stessi due pseudo di `concept-a.mode-promo`

`core.css:13012-13039` — il blocco è **condiviso** fra i due selettori:

```
#content-abstract.concept-a.mode-promo .picture-wrap::before, ::after,
#content-abstract.concept-b        .picture-wrap::before, ::after {
  content:""; width:110%; height:100px; border-radius:0 0 50% 50%; bottom:0; z-index:2 }
  .concept-a.mode-promo ...            { bottom: 24px }      ← l'unica differenza
  ::before  left:-10   box-shadow:  -90px 56px 0 0 #fff
  ::after   right:-10  box-shadow: +180px 56px 0 0 #fff
```

Cioè **la stessa sagoma di `a06`**, con `bottom: 0` invece di 24. Il blocco contenitore è
`.col-sm-5.abstract-wrap` (`position: relative`; `.picture-wrap` è `static`): a 414 misura
`x 0..414, y 562..832`, quindi `W = 414` e `YB = 832`.

Figma aveva un'approssimazione: un frame **375×120** con dentro un vettore piatto. Il profilo
misurato lo diceva — arco profondo **28** contro i **34** del kit e 3÷8px più in alto.

Ricostruita **dalla formula**, non dai vertici (il `d` ha 1410 punti e 19 937 caratteri, oltre
il limite di `use_figma`): frame `633,6 × 100` a `(−100,8, 226)` relativo a `col-picture`,
vincoli `SCALE/MAX`, con `KP = 351/390 = 0,9`. La sagoma **locale è identica a quella di
`a06`** — dipende solo da `W`, `Ws`, `RX`, `RY`, `ALT`, `DY`, e `YB` la trasla soltanto.

**Verifica**: il modello riproduce l'arco del kit entro **1,13px su 13 colonne**; dopo la
scrittura il reso combacia col kit **13 colonne su 13, |Δ| ≤ 1** (l'arrotondamento della riga
di antialiasing). E su `b02 b03 b04 b05`: **9 colonne su 9 ciascuna**, con al più una colonna
a 1px di scarto.

## Che cosa resta acceso, e perché non è un difetto

Le regioni residue minimizzano tutte a `(0,0)` o `(0,+1)` con diff 2,54 ÷ 17,08 — la firma
già nota dell'antialiasing **sub-pixel** del kit contro quello in **scala di grigi** di Figma.
La regione più calda a xs (`y 2120..2175`, x 128..279, picco 72,8) è il marchio «Crescere
sostenibili», grigio **deliberato**.

## ⚠ Aperta, con la misura: l'asset di `b05`

`b05` **non è della famiglia limitless**: il kit gli dà `content-abstract-promo-01.png`
(**940×471**) da sm in su e `content-abstract-promo-xs-01.jpg` (**767×271**) a xs. Figma
dipinge gli hash limitless su tutte e quattro le bande, con la scatola sbagliata:

| banda | kit (img) | Figma (photo) |
|---|---|---|
| xs | 764,16 × 270 @ x −175,1 | 767 × 270 @ x −177 |
| sm | **738,42** × 370 @ x 458 | **456,59** × 370 |
| md | **938** × 470 @ x 604,3 | **580** × 470 |
| lg | **938** × 470 @ x 679 | **580** × 470 |

L'altezza è il vincolo (270/370/470) e la larghezza segue il rapporto d'aspetto
dell'asset — il modello già scritto per Concept B.

> **La scatola non si scrive dall'istanza.** Prova controllata su `b05 — md`:
> `resizeWithoutConstraints(938, 470)` → **`err=nessuno`, rilettura `580`** — il no-op
> silenzioso già documentato per la struttura interna di un'istanza. Il fill invece è
> sovrascrivibile, quindi l'asset da solo si potrebbe correggere per istanza; la scatola no.

Le due schede sono già nella page `Asset` (`content-abstract-promo-01` `be40b698`,
`content-abstract-promo-xs-01` `3fcb96c8`): la cascata si chiude al **secondo gradino**.
Il carrier della scatola chiede una decisione — il kit marca `b05` **`concept-b mode-promo`**,
quindi il valore naturale è un `concept = b-promo` sul set, 4 varianti. Da fare nel giro di
`b05`.
